import { randomUUID } from 'node:crypto';

import { getDb, sql } from '@v2/db';
import { limpiarFixturesIdeales } from '@v2/db/testing/limpiar-fixtures-ideales';
import { USO_DATOS_CONTRATO_ANTERIOR, METODO_LECTURA_CONTRATO_ANTERIOR } from '@v2/shared';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { createApp } from '../src/app.js';
import { signAccessToken } from '../src/features/auth/tokens.js';
import { VERSION_DE_CESION } from '../src/features/senales/service.js';
import { resetConfig } from '../src/lib/config.js';

import { clienteHttp } from './setup/cliente-http.js';

import type {
  CampanaPublica,
  ContratoCampana,
  EspacioPersonal,
  DevolucionCampanaInput,
} from '@v2/shared';

const habilitada = Boolean(process.env.DATABASE_URL_DESCARTABLE);
describe.skipIf(!habilitada)(
  'Diseñar juntos: campañas, publicación y continuidad con Postgres',
  () => {
    const app = createApp();
    const request = clienteHttp(app);
    const marca = randomUUID();
    const adminPrevio = process.env.ADMIN_USERNAMES;
    let usuario = 0;
    let otro = 0;
    const usuariosFixture: number[] = [];
    const idLocalesFixture = new Set<string>();
    const actoresFixture: number[] = [];
    let cookie = '';
    let cookieAjena = '';
    let invitado = '';
    let csrf = '';
    let campana = '';
    let revision = 1;
    let aporte = '';
    let aporteRevision = '';
    let seguimiento = '';
    let analisis = '';
    const devolucionId = randomUUID();
    let devolucionCuerpo: DevolucionCampanaInput;
    const contrato: ContratoCampana = {
      titulo: 'La vida que queremos poder vivir',
      pregunta: '¿Qué sería posible en nuestra comunidad ideal?',
      proposito:
        'Imaginar juntos y encontrar condiciones de vida que merezcan un diseño compartido.',
      territorios: [],
      temas: ['educación', 'cuidados'],
      participantes: 'Todas las personas que quieran imaginar con otros.',
      canales: ['web', 'encuentro'],
      responsable: 'Equipo de prueba autorizado',
      devolucion: 'Una lectura pública para revisar lo que entendimos y lo que sigue abierto.',
      fechaDevolucion: '2099-12-20',
      efecto: 'Futuros en elaboración; todavía sin compromiso institucional.',
      usoDatos:
        'Leeremos aportes autorizados para formular condiciones de vida, respetando sus permisos.',
      metodoLectura:
        'El equipo contrastará las fuentes y publicará diferencias, ausencias y una lectura corregible.',
      institucion: '',
      fases: [
        {
          nombre: 'Imaginar',
          salida: 'Relatos revisados por quienes participaron.',
          fecha: '2099-12-01',
        },
      ],
    };
    const cuerpo = (idLocal = randomUUID()) => {
      idLocalesFixture.add(idLocal);
      return {
        senal: {
          contrato: 'basta-senal/v1',
          idLocal,
          tipo: 'sueño',
          texto: 'Podría aprender cerca de mi familia sin renunciar a mis oportunidades.',
          cedeLicencia: true,
          casa: 'no',
        },
        campanaId: campana,
        edicion: 1,
        fragmentos: [
          { pregunta: '¿Qué sería posible?', respuesta: 'Aprender cerca de quienes quiero.' },
        ],
        interpretacionConfirmada: true,
        aceptaPublicar: true,
      };
    };
    const conCuenta = (metodo: 'post' | 'put' | 'delete' | 'patch', ruta: string, ajena = false) =>
      request[metodo](ruta)
        .set('Cookie', ajena ? cookieAjena : cookie)
        .set('X-CSRF-Token', 'ideal-prueba');
    beforeAll(async () => {
      const r = await getDb().execute<{ id: number }>(
        sql`insert into users(username,email,name,password_hash,email_verified) values (${marca},${marca + '@test.local'},'Prueba','no-login',true),(${marca + 'b'},${marca + 'b@test.local'},'Otra','no-login',true) returning id`,
      );
      usuariosFixture.push(...r.rows.map((u) => u.id));
      usuario = r.rows[0]!.id;
      otro = r.rows[1]!.id;
      // Solo la administración abre campañas: la cuenta que convoca figura en `ADMIN_USERNAMES`
      // por su nombre en la base (`marca`), y la ajena no.
      process.env.ADMIN_USERNAMES = marca;
      resetConfig();
      const sesion = (id: number) =>
        `eihg_access=${signAccessToken({ sub: id, username: 'prueba', email: 'prueba@test.local' })}; eihg_csrf=ideal-prueba`;
      cookie = sesion(usuario);
      cookieAjena = sesion(otro);
      const context = await request.get('/api/v1/contribuciones/contexto').expect(200);
      csrf = context.body.data.csrfToken as string;
      invitado = `eihg_csrf=${csrf}`;
    });
    afterAll(async () => {
      if (adminPrevio === undefined) delete process.env.ADMIN_USERNAMES;
      else process.env.ADMIN_USERNAMES = adminPrevio;
      resetConfig();
      await limpiarFixturesIdeales(getDb(), usuariosFixture, [...idLocalesFixture]);
      // Sus respuestas en Mirar cayeron con los aportes; el actor queda solo.
      for (const id of actoresFixture)
        await getDb().execute(sql`delete from actores where id = ${id}`);
    });
    it('la cuenta abre un borrador y nadie más puede verlo ni editarlo', async () => {
      const idLocal = randomUUID();
      const r = await conCuenta('post', '/api/v1/campanas').send({ idLocal, contrato }).expect(201);
      campana = r.body.data.id as string;
      await conCuenta('post', '/api/v1/campanas')
        .send({
          idLocal,
          contrato: { ...contrato, titulo: 'Un cambio de título antes de recuperar el recibo' },
        })
        .expect(409);
      await request.get(`/api/v1/campanas/${campana}`).expect(404);
      await request.get(`/api/v1/campanas/${campana}`).set('Cookie', cookie).expect(200);
      await conCuenta('put', `/api/v1/campanas/${campana}`, true)
        .send({ revision, contrato })
        .expect(403);
      await request.get('/api/v1/campanas?mias=1').expect(401);
      const propias = await request
        .get('/api/v1/campanas?mias=1')
        .set('Cookie', cookie)
        .expect(200);
      expect(propias.body.data.some((c: { id: string }) => c.id === campana)).toBe(true);
    });
    it('publicar exige CSRF, permiso, contrato y fecha vigente', async () => {
      await conCuenta('post', `/api/v1/campanas/${campana}/estado`)
        .send({ revision, estado: 'programada', motivo: 'Intento programar la apertura.' })
        .expect(409);
      await request
        .post(`/api/v1/campanas/${campana}/estado`)
        .set('Cookie', cookie)
        .send({ revision, estado: 'abierta', motivo: 'Abrimos el ejercicio para escuchar.' })
        .expect(403);
      await conCuenta('post', `/api/v1/campanas/${campana}/estado`, true)
        .send({ revision, estado: 'abierta', motivo: 'Abrimos el ejercicio para escuchar.' })
        .expect(403);
      await conCuenta('post', `/api/v1/campanas/${campana}/estado`)
        .send({ revision, estado: 'abierta', motivo: 'Abrimos el ejercicio para escuchar.' })
        .expect(200);
      revision++;
      const c = await request.get(`/api/v1/campanas/${campana}`).expect(200);
      expect((c.body.data as CampanaPublica).estado).toBe('abierta');
    });
    it('el aporte invitado tiene recibo, un reintento idéntico no duplica y uno distinto falla', async () => {
      const v = cuerpo();
      await request.post('/api/v1/contribuciones').send(v).expect(403);
      const r = await request
        .post('/api/v1/contribuciones')
        .set('Cookie', invitado)
        .set('X-CSRF-Token', csrf)
        .send(v)
        .expect(201);
      aporte = r.body.data.idPublico as string;
      expect(r.body.data.contexto.fragmentos).toEqual([]);
      expect(JSON.stringify(r.body)).not.toContain('Aprender cerca de quienes quiero.');
      const guardado = await getDb().execute<{ n: number }>(sql`
        select jsonb_array_length(fragmentos) as n from contribuciones where senal_id = ${aporte}::uuid`);
      expect(guardado.rows[0]?.n).toBe(0);
      await request.get(`/api/v1/contribuciones/${aporte}/privado`).expect(403);
      const actor = ((r.headers['set-cookie'] as unknown as string[]) ?? [])
        .find((c) => c.startsWith('basta_actor='))
        ?.split(';')[0];
      invitado += `; ${actor ?? ''}`;
      const retry = await request
        .post('/api/v1/contribuciones')
        .set('Cookie', invitado)
        .set('X-CSRF-Token', csrf)
        .send(v)
        .expect(201);
      expect(retry.body.data.idPublico).toBe(aporte);
      expect(retry.body.data.yaExistia).toBe(true);
      const privada = await request
        .get(`/api/v1/contribuciones/${aporte}/privado`)
        .set('Cookie', invitado)
        .expect(200);
      expect(privada.body.data.texto).toContain('mi familia');
      expect(privada.headers['cache-control']).toBe('no-store');
      await request
        .post('/api/v1/contribuciones')
        .set('Cookie', invitado)
        .set('X-CSRF-Token', csrf)
        .send({ ...v, senal: { ...v.senal, texto: 'Ahora envío algo completamente distinto.' } })
        .expect(409);
      const c = await request.get(`/api/v1/campanas/${campana}`);
      expect(c.body.data.aportes).toBe(1);
    });
    it('un cliente anterior tampoco conserva el borrador si reserva la frase', async () => {
      const envio = cuerpo();
      const r = await conCuenta('post', '/api/v1/contribuciones')
        .send({ ...envio, senal: { ...envio.senal, cedeLicencia: false } })
        .expect(201);
      const id = r.body.data.idPublico as string;
      expect(r.body.data.contexto.fragmentos).toEqual([]);
      const guardado = await getDb().execute<{ n: number }>(sql`
        select jsonb_array_length(fragmentos) as n from contribuciones where senal_id = ${id}::uuid`);
      expect(guardado.rows[0]?.n).toBe(0);
      const publica = await request.get(`/api/v1/civic/senales/${id}`).expect(200);
      expect(JSON.stringify(publica.body)).not.toContain(envio.senal.texto);
      expect(JSON.stringify(publica.body)).not.toContain('Aprender cerca de quienes quiero.');
      await conCuenta('delete', `/api/v1/contribuciones/${id}`).expect(200);
    });
    it('un deseo con lo que parece un teléfono responde 422; un recurso con teléfono pasa', async () => {
      const v = cuerpo();
      const conTelefono = await conCuenta('post', '/api/v1/contribuciones').send({
        ...v,
        senal: { ...v.senal, texto: 'Que en la huerta me puedan llamar al 11 1234-5678.' },
      });
      expect(conTelefono.status).toBe(422);
      expect(conTelefono.body.error.code).toBe('DATOS_PERSONALES');
      expect(conTelefono.body.error.message).toContain('un teléfono');
      expect(conTelefono.body.error.details).toEqual({ hallazgos: [{ tipo: 'telefono' }] });
      expect(JSON.stringify(conTelefono.body)).not.toContain('1234-5678');
      const enElOrigen = await conCuenta('post', '/api/v1/contribuciones').send({
        ...cuerpo(),
        fragmentos: [
          { pregunta: '¿Qué sería posible?', respuesta: 'Escribime a ana@ejemplo.com.' },
        ],
      });
      expect(enElOrigen.status).toBe(422);
      expect(enElOrigen.body.error.details.hallazgos).toEqual([{ tipo: 'mail' }]);
      const recurso = cuerpo();
      await conCuenta('post', '/api/v1/contribuciones')
        .send({
          ...recurso,
          campanaId: null,
          edicion: null,
          fragmentos: [],
          senal: {
            ...recurso.senal,
            tipo: 'recurso',
            texto: 'La cooperativa de la huerta atiende al 11 1234-5678.',
          },
        })
        .expect(201);
    });
    it('el envío asistido necesita revisión de su autor y un cambio de cuenta exige revisar de nuevo', async () => {
      const v = cuerpo();
      await conCuenta('post', '/api/v1/contribuciones')
        .send({ ...v, modo: 'asistido', autorConfirmo: false })
        .expect(400);
      await conCuenta('post', '/api/v1/contribuciones')
        .send({ ...v, cuentaEsperada: null })
        .expect(409);
      await conCuenta('post', '/api/v1/contribuciones')
        .send({ ...v, senal: { ...v.senal, tema: 'tema-que-no-existe' } })
        .expect(400);
    });
    it('asociar a cuenta exige control y selección, y la firma no se vuelve identidad pública', async () => {
      await conCuenta('post', '/api/v1/mi-espacio/vincular', true)
        .send({ senales: [aporte], confirmaControl: true })
        .expect(403);
      const candidatos = await request
        .get('/api/v1/mi-espacio/recuperables')
        .set('Cookie', cookie + '; ' + invitado)
        .expect(200);
      expect(candidatos.body.data.map((x: { id: string }) => x.id)).toContain(aporte);
      // D-107: sin sesión, la cookie de actor alcanza para ver lo propio; sin cookie, nada.
      const sinSesion = await request
        .get('/api/v1/mi-espacio/de-este-navegador')
        .set('Cookie', invitado)
        .expect(200);
      expect(sinSesion.body.data.map((x: { id: string }) => x.id)).toContain(aporte);
      const sinCookie = await request.get('/api/v1/mi-espacio/de-este-navegador').expect(200);
      expect(sinCookie.body.data).toEqual([]);
      await request
        .post('/api/v1/mi-espacio/vincular')
        .set('Cookie', cookie + '; ' + invitado)
        .set('X-CSRF-Token', 'ideal-prueba')
        .send({ senales: [aporte], confirmaControl: true })
        .expect(200);
      await request
        .post('/api/v1/mi-espacio/vincular')
        .set('Cookie', cookie + '; ' + invitado)
        .set('X-CSRF-Token', 'ideal-prueba')
        .send({ senales: [aporte], confirmaControl: true })
        .expect(200);
      const mio = await request.get('/api/v1/mi-espacio').set('Cookie', cookie).expect(200);
      const datos = mio.body.data as EspacioPersonal;
      const propio = datos.aportes.find((a) => a.id === aporte)!;
      aporteRevision = propio.revision;
      expect(propio.texto).toContain('mi familia');
      const ajeno = await request.get('/api/v1/mi-espacio').set('Cookie', cookieAjena).expect(200);
      expect(ajeno.body.data.aportes).toHaveLength(0);
      const publico = await request.get(`/api/v1/civic/senales/${aporte}`);
      expect(JSON.stringify(publico.body)).not.toContain(marca + '@test.local');
    });
    it('la corrección verifica revisión y titularidad en la escritura', async () => {
      const cambio = {
        revision: aporteRevision,
        texto: 'Podría estudiar y cuidar, con tiempo para vivir.',
        cedeLicencia: true,
        aceptaPublicar: true,
      };
      await request
        .get(`/api/v1/contribuciones/${aporte}/privado`)
        .set('Cookie', cookieAjena)
        .expect(403);
      await conCuenta('patch', `/api/v1/contribuciones/${aporte}`, true).send(cambio).expect(403);
      await conCuenta('patch', `/api/v1/contribuciones/${aporte}`).send(cambio).expect(200);
      await conCuenta('patch', `/api/v1/contribuciones/${aporte}`).send(cambio).expect(409);
      // D-106: corregir con cesión registra la versión vigente, no una fija.
      const fila = await getDb().execute<{ v: number | null }>(
        sql`select cesion_version as v from senales where id_publico=${aporte}::uuid`,
      );
      expect(fila.rows[0]?.v).toBe(VERSION_DE_CESION);
    });
    it('corregir un deseo pasa por el filtro de datos personales y no lo alarga más que una línea (D-170)', async () => {
      const v = cuerpo();
      const r = await conCuenta('post', '/api/v1/contribuciones').send(v).expect(201);
      const id = r.body.data.idPublico as string;
      const privado = await request
        .get(`/api/v1/contribuciones/${id}/privado`)
        .set('Cookie', cookie)
        .expect(200);
      expect(privado.body.data.largoMaximo).toBe(140);
      const cambio = (texto: string) =>
        conCuenta('patch', `/api/v1/contribuciones/${id}`).send({
          revision: privado.body.data.revision as string,
          texto,
          cedeLicencia: true,
          aceptaPublicar: true,
        });

      const conTelefono = await cambio('Que me puedan llamar al 11 1234-5678 si hace falta.');
      expect(conTelefono.status).toBe(422);
      expect(conTelefono.body.error.code).toBe('DATOS_PERSONALES');
      expect(JSON.stringify(conTelefono.body)).not.toContain('1234-5678');

      const larga = await cambio('Podría aprender cerca de mi familia. '.repeat(5));
      expect(larga.status).toBe(422);
      expect(larga.body.error.code).toBe('LINEA_LARGA');
      expect(larga.body.error.message).toContain('140');

      // Ninguno de los dos intentos tocó el texto, y una corrección sana sigue entrando.
      const despues = await request
        .get(`/api/v1/contribuciones/${id}/privado`)
        .set('Cookie', cookie)
        .expect(200);
      expect(despues.body.data.texto).toBe(v.senal.texto);
      await cambio('Podría aprender cerca de mi familia.').expect(200);
      // Lo retira: los casos que siguen cuentan los aportes de esta campaña.
      await conCuenta('delete', `/api/v1/contribuciones/${id}`).expect(200);
    });
    it('un aporte contestado en Mirar no se corrige, y Mi espacio muestra su retención', async () => {
      const v = cuerpo();
      const r = await conCuenta('post', '/api/v1/contribuciones').send(v).expect(201);
      const id = r.body.data.idPublico as string;
      const [actor] = (
        await getDb().execute<{ id: number }>(
          sql`insert into actores (actor_hash, origen) values (sha256(gen_random_uuid()::text::bytea), 'web') returning id::int as id`,
        )
      ).rows;
      actoresFixture.push(actor!.id);
      await getDb()
        .execute(sql`insert into pila_respuestas (senal_id, actor_id, valor, respondida_en)
        select id, ${actor!.id}::bigint, 'acuerdo', now() from senales where id_publico = ${id}::uuid`);
      const antes = (await request.get('/api/v1/mi-espacio').set('Cookie', cookie).expect(200)).body
        .data as EspacioPersonal;
      const propio = antes.aportes.find((a) => a.id === id)!;
      expect(propio.retenido).toBeNull();
      const cambio = await conCuenta('patch', `/api/v1/contribuciones/${id}`).send({
        revision: propio.revision,
        texto: 'Otra frase que nadie contestó.',
        cedeLicencia: true,
        aceptaPublicar: true,
      });
      expect(cambio.status).toBe(409);
      expect(cambio.body.error.code).toBe('TEXTO_CON_HISTORIA');
      const privado = await request
        .get(`/api/v1/contribuciones/${id}/privado`)
        .set('Cookie', cookie)
        .expect(200);
      expect(privado.body.data.textoProtegido).toBe(true);

      await conCuenta('post', `/api/v1/gestion/pila/${id}/retencion`)
        .send({ motivo: 'Lo retengo para revisarlo con calma.' })
        .expect(200);
      const despues = (await request.get('/api/v1/mi-espacio').set('Cookie', cookie).expect(200))
        .body.data as EspacioPersonal;
      expect(despues.aportes.find((a) => a.id === id)?.retenido).toEqual({
        origen: 'gestion',
        desde: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
      });
      expect(despues.aportes.find((a) => a.id === aporte)?.retenido).toBeNull();
      // Se retira para que el conteo de la campaña siga siendo el de los demás casos.
      await conCuenta('delete', `/api/v1/contribuciones/${id}`).expect(200);
    });
    it('seguir no suma apoyo y puede deshacerse; guardar análisis no guarda texto privado', async () => {
      await conCuenta('post', '/api/v1/mi-espacio/seguimientos')
        .send({ tipo: 'campana', objeto: campana })
        .expect(201);
      await conCuenta('post', '/api/v1/mi-espacio/seguimientos')
        .send({ tipo: 'campana', objeto: campana })
        .expect(201);
      const r = await request.get('/api/v1/mi-espacio').set('Cookie', cookie);
      expect(r.body.data.seguimientos).toHaveLength(1);
      seguimiento = r.body.data.seguimientos[0].id as string;
      const guardado = await conCuenta('post', '/api/v1/mi-espacio/analisis')
        .send({ nombre: 'Nuestra pregunta', consulta: { campana }, corte: null })
        .expect(201);
      analisis = guardado.body.data.id as string;
      await conCuenta('post', '/api/v1/mi-espacio/analisis')
        .send({
          nombre: 'Privado',
          consulta: { texto: 'Lo que no autoricé publicar' },
          corte: null,
        })
        .expect(400);
    });
    it('pausar y reabrir conserva la edición, el contrato y los aportes', async () => {
      const url = `/api/v1/campanas/${campana}`;
      for (const estado of ['pausada', 'abierta']) {
        await conCuenta('post', `${url}/estado`)
          .send({ revision, estado, motivo: 'Ajustamos la recepción de aportes.' })
          .expect(200);
        revision++;
        await conCuenta('put', url).send({ revision, contrato }).expect(409);
        const c = await request.get(`${url}?edicion=1`).expect(200);
        expect(c.body.data).toMatchObject({ estado, edicion: 1, revision, aportes: 1 });
      }
    });
    it('las fases generan avisos persistidos y cerrar exige devolución', async () => {
      await conCuenta('post', `/api/v1/campanas/${campana}/estado`)
        .send({ revision, estado: 'en_devolucion', motivo: 'Vamos a devolver lo que escuchamos.' })
        .expect(200);
      revision++;
      await conCuenta('post', `/api/v1/campanas/${campana}/estado`)
        .send({ revision, estado: 'cerrada', motivo: 'Cerramos esta ronda con una devolución.' })
        .expect(409);
      devolucionCuerpo = {
        idLocal: devolucionId,
        revision,
        texto:
          'Escuchamos el deseo de aprender cerca y conservar los vínculos. El diseño sigue abierto a otras miradas.',
        limites: 'Esta ronda es de prueba. No representa a una localidad ni al país.',
        senales: [aporte],
      };
      for (const senales of [[], [randomUUID()]]) {
        await conCuenta('post', `/api/v1/campanas/${campana}/devoluciones`)
          .send({ ...devolucionCuerpo, senales })
          .expect(409);
      }
      const simultaneas = await Promise.all(
        [1, 2].map(() =>
          conCuenta('post', `/api/v1/campanas/${campana}/devoluciones`)
            .send(devolucionCuerpo)
            .expect(201),
        ),
      );
      expect(simultaneas.map((r) => r.body.data.id)).toEqual([devolucionId, devolucionId]);
      await conCuenta('post', `/api/v1/campanas/${campana}/devoluciones`)
        .send({
          ...devolucionCuerpo,
          texto: 'Otro contenido que no corresponde al mismo intento de devolución.',
        })
        .expect(409);
      await conCuenta('post', `/api/v1/campanas/${campana}/devoluciones`, true)
        .send(devolucionCuerpo)
        .expect(403);
      const cuenta = await getDb().execute<{ n: number; avisos: number }>(
        sql`select (select count(*)::int from campana_devoluciones where id=${devolucionId}::uuid) n, (select count(*)::int from eventos_civicos where user_id=${usuario} and clave=${'devolucion:' + devolucionId}) avisos`,
      );
      expect(cuenta.rows[0]).toEqual({ n: 1, avisos: 1 });
      const aviso = await getDb().execute<{ href: string }>(
        sql`select href from eventos_civicos where user_id=${usuario} and clave=${'devolucion:' + devolucionId}`,
      );
      expect(aviso.rows[0]?.href).toMatch(/\/devolucion\?edicion=1$/);
      const avisos = await request
        .get('/api/v1/mi-espacio/avisos')
        .set('Cookie', cookie)
        .expect(200);
      expect(avisos.body.data.length).toBeGreaterThan(0);
      await conCuenta(
        'post',
        `/api/v1/mi-espacio/avisos/${avisos.body.data[0].id as string}/leido`,
      ).expect(200);
      await conCuenta('post', `/api/v1/campanas/${campana}/estado`)
        .send({
          revision,
          estado: 'cerrada',
          motivo: 'La devolución está publicada y abierta a revisión.',
        })
        .expect(200);
      revision++;
      await conCuenta('post', `/api/v1/campanas/${campana}/devoluciones`)
        .send(devolucionCuerpo)
        .expect(201);
      await request
        .post('/api/v1/contribuciones')
        .set('Cookie', invitado)
        .set('X-CSRF-Token', csrf)
        .send(cuerpo())
        .expect(409);
    });
    it('editar una nueva ronda conserva el contrato publicado y permite revisar su edición', async () => {
      const nuevo = {
        ...contrato,
        titulo: 'La nueva pregunta aún en preparación',
        temas: ['salud'],
      };
      await conCuenta('put', `/api/v1/campanas/${campana}`)
        .send({ revision, contrato: nuevo })
        .expect(200);
      const publico = await request.get(`/api/v1/campanas/${campana}`).expect(200);
      expect(publico.body.data.contrato.titulo).toBe(contrato.titulo);
      expect(publico.body.data.estado).toBe('cerrada');
      const catalogo = await request.get('/api/v1/campanas').expect(200);
      expect(catalogo.body.data.find((c: { id: string }) => c.id === campana).contrato.titulo).toBe(
        contrato.titulo,
      );
      const historico = await request.get(`/api/v1/campanas/${campana}?edicion=1`).expect(200);
      expect(historico.body.data.contrato.titulo).toBe(contrato.titulo);
      await request.get(`/api/v1/campanas/${campana}?edicion=${revision + 1}`).expect(404);
      const propio = await request
        .get(`/api/v1/campanas/${campana}`)
        .set('Cookie', cookie)
        .expect(200);
      expect(propio.body.data.contrato.titulo).toBe(nuevo.titulo);
      expect(propio.body.data.edicion).toBe(2);
      await conCuenta('post', `/api/v1/campanas/${campana}/devoluciones`)
        .send(devolucionCuerpo)
        .expect(201);
    });
    it('la devolución y las fuentes anteriores no sirven para cerrar otra edición', async () => {
      const url = `/api/v1/campanas/${campana}`;
      for (const estado of ['abierta', 'en_devolucion']) {
        revision++;
        await conCuenta('post', `${url}/estado`)
          .send({ revision, estado, motivo: 'Otra ronda de la consulta.' })
          .expect(200);
      }
      revision++;
      const actual = await request.get(url).expect(200);
      expect(actual.body.data).toMatchObject({ edicion: 2, aportes: 0, devoluciones: [] });
      const archivo = await request.get(`${url}?edicion=1`).expect(200);
      expect(archivo.body.data).toMatchObject({
        edicion: 1,
        estado: 'cerrada',
        aportes: 1,
        devoluciones: [{ edicion: 1, senales: [aporte] }],
      });
      const alcance = `campana=${campana}&edicion=1`;
      const metadatos = await request.get(`/api/v1/exportaciones/contexto?${alcance}`).expect(200);
      expect(metadatos.body.data.campanas).toMatchObject([
        { edicion: 1, estado: 'cerrada', temas: contrato.temas },
      ]);
      const datos = await request.get(`/api/v1/exportaciones/publica?${alcance}`).expect(200);
      expect(datos.body.data.registros).toMatchObject([{ edicion: 1, id: aporte }]);
      const revisiones = `/api/v1/equipo/campanas/${campana}/revisiones`;
      const pedido = {
        idLocal: randomUUID(),
        texto: 'Falta mencionar los recorridos a pie.',
        aceptaPublicar: true,
      };
      await conCuenta('post', `${revisiones}?edicion=1`).send(pedido).expect(201);
      const viejas = await request.get(`${revisiones}?edicion=1`).expect(200);
      expect(viejas.body.data).toMatchObject([{ texto: pedido.texto }]);
      const nuevas = await request.get(`${revisiones}?edicion=2`).expect(200);
      expect(nuevas.body.data).toEqual([]);
      const cierre = { revision, estado: 'cerrada', motivo: 'Cierre de la segunda edición.' };
      await conCuenta('post', `${url}/estado`).send(cierre).expect(409);
      const respuesta = { ...devolucionCuerpo, idLocal: randomUUID(), revision };
      await conCuenta('post', `${url}/devoluciones`).send(respuesta).expect(409);
      await conCuenta('post', `${url}/devoluciones`)
        .send({ ...respuesta, senales: [] })
        .expect(201);
      await conCuenta('post', `${url}/estado`).send(cierre).expect(200);
    });
    it('descargar datos propios y gestionar preferencias no permite leer o retirar lo ajeno', async () => {
      await request.get('/api/v1/mi-espacio/aportes').expect(401);
      const pagina = await request
        .get('/api/v1/mi-espacio/aportes?offset=0')
        .set('Cookie', cookie)
        .expect(200);
      expect(pagina.body.data.aportes.some((a: { id: string }) => a.id === aporte)).toBe(true);
      const otraPagina = await request
        .get('/api/v1/mi-espacio/aportes?offset=0')
        .set('Cookie', cookieAjena)
        .expect(200);
      expect(otraPagina.body.data.aportes).toHaveLength(0);
      await request.get('/api/v1/mi-espacio/mis-datos').expect(401);
      const datos = await request
        .get('/api/v1/mi-espacio/mis-datos')
        .set('Cookie', cookie)
        .expect(200);
      expect(datos.body.aportes.some((a: { id: string }) => a.id === aporte)).toBe(true);
      await conCuenta('delete', `/api/v1/mi-espacio/seguimientos/${seguimiento}`).expect(200);
      await conCuenta('delete', `/api/v1/mi-espacio/analisis/${analisis}`).expect(200);
      await conCuenta('delete', `/api/v1/contribuciones/${aporte}`, true).expect(403);
      await conCuenta('delete', `/api/v1/contribuciones/${aporte}`).expect(200);
      const anterior = await request.get(`/api/v1/campanas/${campana}?edicion=1`).expect(200);
      expect(anterior.body.data).toMatchObject({ aportes: 0, devoluciones: [{ senales: [] }] });
      const c = await request.get(`/api/v1/campanas/${campana}`);
      expect(c.body.data.aportes).toBe(0);
      const fuente = await request.get(`/api/v1/civic/senales/${aporte}`);
      expect(fuente.body.data.senal.texto).toBe('');
    });
    it('un contrato histórico recibe aclaraciones honestas sin reescribir su edición y recupera su reintento', async () => {
      const idLocal = randomUUID();
      const anterior: Partial<ContratoCampana> = { ...contrato };
      delete anterior.usoDatos;
      delete anterior.metodoLectura;
      delete anterior.institucion;
      const r = await getDb().execute<{ id: string }>(sql`with c as (
        insert into campanas(creador_id,id_local,slug,contrato) values (${usuario},${idLocal}::uuid,${'anterior-' + idLocal},${JSON.stringify(anterior)}::jsonb) returning *
      ), h as (insert into campana_ediciones(campana_id,revision,contrato,estado,motivo) select id,revision,contrato,estado,'Contrato anterior al nuevo formulario.' from c returning id)
      select id from c`);
      const id = r.rows[0]!.id;
      const recuperado = await conCuenta('post', '/api/v1/campanas')
        .send({ idLocal, contrato: anterior })
        .expect(201);
      expect(recuperado.body.data.id).toBe(id);
      await conCuenta('post', '/api/v1/campanas').send({ idLocal, contrato }).expect(409);
      await conCuenta('post', `/api/v1/campanas/${id}/estado`)
        .send({ revision: 1, estado: 'abierta', motivo: 'Abrimos la pregunta de prueba.' })
        .expect(200);
      const publico = await request.get(`/api/v1/campanas/${id}`).expect(200);
      expect(publico.body.data.contrato.usoDatos).toBe(USO_DATOS_CONTRATO_ANTERIOR);
      expect(publico.body.data.contrato.metodoLectura).toBe(METODO_LECTURA_CONTRATO_ANTERIOR);
      expect(publico.body.data.contrato.institucion).toBe('');
      const catalogo = await request.get('/api/v1/campanas').expect(200);
      expect(catalogo.body.data.find((c: { id: string }) => c.id === id).contrato.usoDatos).toBe(
        USO_DATOS_CONTRATO_ANTERIOR,
      );
      const almacenado = await getDb().execute<{ uso: boolean }>(
        sql`select contrato ? 'usoDatos' as uso from campana_ediciones where campana_id=${id}::uuid and revision=1`,
      );
      expect(almacenado.rows[0]?.uso).toBe(false);
      await getDb().execute(
        sql`update campanas set ultima_revision_anterior=revision where id=${id}::uuid`,
      );
      const enlaceViejo = await request.get(`/api/v1/campanas/${id}?edicion=2`).expect(200);
      expect(enlaceViejo.body.data).toMatchObject({ edicion: 1, revision: 2, estado: 'abierta' });
      await conCuenta('post', `/api/v1/campanas/${id}/devoluciones`)
        .send({ ...devolucionCuerpo, revision: 2, senales: [] })
        .expect(409);
    });
  },
);
