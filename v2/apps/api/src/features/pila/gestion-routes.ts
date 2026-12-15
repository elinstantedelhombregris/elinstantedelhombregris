/**
 * Gestión de Mirar, sólo para la administración (plan de Mi Argentina ideal,
 * entrega 1, tarea 7). Montado en `/api/v1/gestion/pila`.
 *
 *   GET    /                        ?campana&desde        → PaginaGestionPila
 *   POST   /:idPublico/retencion    { motivo }            → retener ahora
 *   DELETE /:idPublico/retencion    → otra persona devuelve el aporte
 *   POST   /:idPublico/revision     → confirmar la retención o descartar el reporte
 *
 * Quien administra ve el texto entero aunque esté reservado, porque lo está
 * juzgando; la lista no se exporta ni se cachea. Cada decisión queda en
 * `pila_decisiones` con quién la tomó y por qué.
 */
import { PilaGestionRepository, getDb } from '@v2/db';
import { consultaGestionPilaSchema, retencionSchema, type PaginaGestionPila } from '@v2/shared';
import { Router, type Request, type Router as RouterType } from 'express';
import { z } from 'zod';

import { authenticate, exigirAdmin, usuarioAutenticado } from '../../middleware/auth.js';
import { HttpError } from '../../middleware/error-handler.js';

const router: RouterType = Router();
router.use(authenticate, exigirAdmin);

const NO_ESTA = () =>
  new HttpError(404, 'NO_ESTA', 'Ese aporte no está entre los que se miran en una campaña.');

function idDelAporte(req: Request): string {
  const r = z.string().uuid().safeParse(req.params.idPublico);
  if (!r.success) throw NO_ESTA();
  return r.data;
}

router.get('/', async (req, res, next) => {
  try {
    const q = consultaGestionPilaSchema.parse(req.query);
    const repo = new PilaGestionRepository(getDb());
    let campanaId: string | undefined;
    if (q.campana !== undefined) {
      const id = await repo.campanaPorSlug(q.campana);
      if (id === null)
        throw new HttpError(404, 'CAMPANA_NO_DISPONIBLE', 'No encontramos esa campaña.');
      campanaId = id;
    }
    const pagina: PaginaGestionPila = await repo.paraGestion({
      adminId: usuarioAutenticado(req).id,
      ...(campanaId === undefined ? {} : { campanaId }),
      ...(q.desde === undefined ? {} : { desde: q.desde }),
    });
    res.set('Cache-Control', 'no-store').json({ data: pagina });
  } catch (err) {
    next(err);
  }
});

router.post('/:idPublico/retencion', async (req, res, next) => {
  try {
    const id = idDelAporte(req);
    const { motivo } = retencionSchema.parse(req.body);
    const r = await new PilaGestionRepository(getDb()).retener(
      id,
      usuarioAutenticado(req).id,
      motivo,
    );
    if (r === 'no_esta') throw NO_ESTA();
    if (r === 'sin_cambio')
      throw new HttpError(409, 'YA_RETENIDO', 'Ese aporte ya está fuera de Mirar.');
    res.json({ data: { retenido: true } });
  } catch (err) {
    next(err);
  }
});

const revisionSchema = retencionSchema.extend({
  sinConflicto: z.literal(true),
  revision: z.string().min(1).max(64),
});
const resolverSchema = revisionSchema.extend({ decision: z.enum(['confirmar', 'descartar']) });

async function revisar(req: Request) {
  const id = idDelAporte(req);
  const { motivo, revision, decision } =
    req.method === 'DELETE'
      ? { ...revisionSchema.parse(req.body), decision: 'devolver' as const }
      : resolverSchema.parse(req.body);
  const r = await new PilaGestionRepository(getDb()).revisar(
    id,
    usuarioAutenticado(req).id,
    motivo,
    decision,
    revision,
  );
  if (r === 'no_esta') throw NO_ESTA();
  if (r === 'conflicto')
    throw new HttpError(
      403,
      'REVISION_INDEPENDIENTE',
      'Otra persona sin conflicto de interés debe revisar este caso.',
    );
  if (r === 'desactualizado')
    throw new HttpError(
      409,
      'CASO_DESACTUALIZADO',
      'El aporte o los reportes cambiaron. Revisá el caso actualizado antes de decidir.',
    );
  if (r === 'sin_cambio')
    throw new HttpError(409, 'SIN_CAMBIO', 'Esa decisión ya no corresponde al estado del aporte.');
  return { retenido: decision === 'confirmar' };
}

for (const [metodo, ruta] of [
  ['delete', '/:idPublico/retencion'],
  ['post', '/:idPublico/revision'],
] as const) {
  router[metodo](ruta, async (req, res, next) => {
    try {
      res.json({ data: await revisar(req) });
    } catch (err) {
      next(err);
    }
  });
}

export { router as gestionPilaRouter };
