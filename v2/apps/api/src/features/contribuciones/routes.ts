import { randomBytes } from 'node:crypto';

import { claseDe } from '@v2/civic-core';
import {
  ContribucionesRepository,
  MiEspacioRepository,
  PilaGestionRepository,
  getDb,
  temas,
  eq,
} from '@v2/db';
import {
  NOMBRE_DEL_DATO,
  SLUG_CAMPANA_NACIONAL,
  buscarDatosPersonales,
  contribucionSchema,
  corregirAporteSchema,
  type ContribucionInput,
} from '@v2/shared';
import { Router, type Router as RouterType } from 'express';
import { z } from 'zod';

import { getConfig } from '../../lib/config.js';
import { optionalAuthenticate } from '../../middleware/auth.js';
import { HttpError } from '../../middleware/error-handler.js';
import { demoActiva } from '../../middleware/pausa-participacion.js';
import { aportarRateLimit } from '../../middleware/rate-limit.js';
import { acreditarParticipacion } from '../impulso/acreditar.js';
import { actorDelNavegador, ponerCookieDeActor, resolverActor } from '../senales/actor.js';
import { VERSION_DE_CESION, ingerirSenal } from '../senales/service.js';

const router: RouterType = Router();
router.use(optionalAuthenticate);
router.get('/contexto', async (req, res, next) => {
  try {
    const cookies: unknown = req.cookies;
    const previa =
      typeof cookies === 'object' && cookies !== null
        ? (cookies as Record<string, unknown>).eihg_csrf
        : undefined;
    const csrfToken =
      typeof previa === 'string' && previa.length >= 20 ? previa : randomBytes(24).toString('hex');
    res.cookie('eihg_csrf', csrfToken, {
      httpOnly: false,
      sameSite: 'lax',
      secure: getConfig().auth.cookieSecure,
      path: '/',
      maxAge: 86400000,
    });
    res.set('Cache-Control', 'no-store').json({
      data: {
        csrfToken,
        temas: await getDb()
          .select({ clave: temas.clave, etiqueta: temas.etiqueta })
          .from(temas)
          .orderBy(temas.orden),
      },
    });
  } catch (e) {
    next(e);
  }
});
/**
 * Lo que parece un dato de una persona, en un deseo (plan de Mi Argentina ideal,
 * tarea 8). Protege datos personales, no juzga el contenido: corre acá, sin
 * modelo y sin proveedor, y vale sólo para los deseos, porque un recurso puede
 * llevar con razón el teléfono público de una cooperativa. No devuelve el
 * fragmento: el cliente ya lo tiene.
 */
function frenarDatosPersonales(v: ContribucionInput): void {
  if (claseDe(v.senal.tipo) !== 'deseo') return;
  frenarDatosEn([v.senal.texto, ...v.fragmentos.map((f) => f.respuesta)]);
}
/** El filtro sobre los textos de un deseo. Lo usan publicar y corregir (D-170). */
function frenarDatosEn(textos: readonly string[]): void {
  const hallazgos = textos.flatMap((t) => buscarDatosPersonales(t));
  const primero = hallazgos[0];
  if (!primero) return;
  throw new HttpError(
    422,
    'DATOS_PERSONALES',
    `Tu aporte tiene lo que parece ${NOMBRE_DEL_DATO[primero.tipo]}. Sacalo antes de publicar: el aporte se ve en público.`,
    { hallazgos: hallazgos.map((h) => ({ tipo: h.tipo })) },
  );
}
router.post('/', aportarRateLimit(), async (req, res, next) => {
  try {
    const entrada = contribucionSchema.parse(req.body);
    if (getConfig().miArgentinaDemo) {
      // Los enlaces viejos pueden enviar un sueño sin campaña. Comprobar también el
      // identificador nacional sin depender de la etapa, el tipo o la edición.
      if (entrada.campanaId === null) {
        if (entrada.senal.tipo === 'sueño') throw demoActiva();
      } else {
        const nacional = await new PilaGestionRepository(getDb()).campanaPorSlug(
          SLUG_CAMPANA_NACIONAL,
        );
        if (entrada.campanaId.toLowerCase() === nacional) throw demoActiva();
      }
    }
    frenarDatosPersonales(entrada);
    // Los clientes anteriores adjuntaban el borrador de Imaginar sin mostrarlo
    // en la revisión. No conservarlo ni siquiera en la huella de reintento.
    const v =
      entrada.modo === 'personal' && entrada.senal.tipo === 'sueño'
        ? { ...entrada, fragmentos: [] }
        : entrada;
    if (v.senal.tema) {
      const [tema] = await getDb()
        .select({ clave: temas.clave })
        .from(temas)
        .where(eq(temas.clave, v.senal.tema));
      if (!tema)
        throw new HttpError(
          400,
          'TEMA_NO_DISPONIBLE',
          'Elegí uno de los temas del registro o dejá el tema abierto.',
        );
    }
    const repo = new ContribucionesRepository(getDb());
    const previo = await repo.propietarioDeReintento(v, req.user?.id, await actorDelNavegador(req));
    if (!previo && v.cuentaEsperada !== undefined && v.cuentaEsperada !== (req.user?.id ?? null))
      throw new HttpError(
        409,
        'CUENTA_CAMBIADA',
        'La cuenta cambió desde que revisaste el envío. Tu texto sigue con vos: ingresá con esa cuenta o volvé a revisar antes de compartir.',
      );
    const actor = previo ? { actorId: previo.actorId, claveNueva: null } : await resolverActor(req);
    const recibo = await ingerirSenal(v.senal, {
      origen: 'web',
      actorId: actor.actorId,
      userId: previo ? previo.userId : (req.user?.id ?? null),
      persistir: (fila) => repo.crear(fila, v),
    });
    ponerCookieDeActor(res, actor.claveNueva);
    if (!recibo.yaExistia)
      await acreditarParticipacion(req, {
        actorId: actor.actorId,
        userId: previo ? previo.userId : (req.user?.id ?? null),
        como: 'aporte',
        senalIdPublico: recibo.idPublico,
      });
    res
      .status(201)
      .set('Cache-Control', 'no-store')
      .json({ data: { ...recibo, contexto: await repo.contexto(recibo.idPublico) } });
  } catch (e) {
    const mensaje = e instanceof Error ? e.message : '';
    if (mensaje.includes('contribucion_contexto_chk')) {
      next(
        new HttpError(
          409,
          'CAMPANA_CAMBIADA',
          'La campaña cambió. Tu borrador sigue con vos; revisá la edición antes de compartir.',
        ),
      );
      return;
    }
    if (mensaje === 'AUTORIA_AJENA' || mensaje === 'REINTENTO_DISTINTO') {
      next(
        new HttpError(
          409,
          'ENVIO_DISTINTO',
          'Ese identificador ya tiene otro aporte. Conservá el recibo o comenzá un envío nuevo.',
        ),
      );
      return;
    }
    next(e);
  }
});
router.get('/:id/privado', async (req, res, next) => {
  try {
    const id = z.string().uuid().parse(req.params.id);
    const aporte = await new MiEspacioRepository(getDb()).aportePrivado(
      id,
      req.user?.id,
      await actorDelNavegador(req),
    );
    if (!aporte)
      throw new HttpError(
        403,
        'AUTORIA_NO_DISPONIBLE',
        'El texto reservado se muestra solo a quien conserva su autoría.',
      );
    res.set('Cache-Control', 'no-store').json({ data: aporte });
  } catch (e) {
    next(e);
  }
});
router.patch('/:id', async (req, res, next) => {
  try {
    const id = z.string().uuid().parse(req.params.id);
    const v = corregirAporteSchema.parse(req.body);
    const repo = new MiEspacioRepository(getDb());
    if (!(await repo.esPropio(id, req.user?.id, await actorDelNavegador(req))))
      throw new HttpError(
        403,
        'AUTORIA_NO_DISPONIBLE',
        'Ingresá con la cuenta vinculada o usá el navegador que publicó el aporte.',
      );
    const propia = await repo.aportePrivado(id, req.user?.id, await actorDelNavegador(req));
    if (propia?.textoProtegido && propia.texto !== v.texto)
      throw new HttpError(
        409,
        'TEXTO_CON_HISTORIA',
        'Este aporte ya tiene respuestas o adhesiones de otras personas, o conserva evidencia de un hecho o una acción. Compartí un aporte nuevo para corregirlo; así nadie queda respondiendo a palabras que no leyó.',
      );
    // Lo que vale al publicar un deseo vale al corregirlo: sin datos de una persona, y si era
    // una línea, sigue siéndolo. Antes una corrección podía agregar un teléfono o alargar el
    // texto hasta sacarlo de Mirar y de Ver sin que nadie se enterara (D-170).
    if (propia?.esDeseo && propia.texto !== v.texto) {
      frenarDatosEn([v.texto]);
      if (v.texto.length > propia.largoMaximo)
        throw new HttpError(
          422,
          'LINEA_LARGA',
          `En Mi Argentina ideal tu aporte es una línea de hasta ${String(propia.largoMaximo)} letras. Acortalo para que siga en Mirar.`,
        );
    }
    if (
      !(await repo.corregir(
        id,
        v.revision,
        v.texto,
        v.cedeLicencia,
        VERSION_DE_CESION,
        req.user?.id,
        await actorDelNavegador(req),
      ))
    )
      throw new HttpError(
        409,
        'REVISION_CAMBIADA',
        'El aporte cambió o fue retirado. Conservá tu texto y revisá la versión actual.',
      );
    res.json({ data: { corregido: true } });
  } catch (e) {
    next(e);
  }
});
router.delete('/:id', async (req, res, next) => {
  try {
    const id = z.string().uuid().parse(req.params.id);
    const repo = new MiEspacioRepository(getDb());
    if (!(await repo.esPropio(id, req.user?.id, await actorDelNavegador(req))))
      throw new HttpError(
        403,
        'AUTORIA_NO_DISPONIBLE',
        'La autoría se comprueba antes de retirar. Ingresá con tu cuenta o usá el navegador original.',
      );
    await repo.retirar(id, req.user?.id, await actorDelNavegador(req));
    res.json({ data: { retirada: true } });
  } catch (e) {
    next(e);
  }
});
export { router as contribucionesRouter };
