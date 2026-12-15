import { randomUUID } from 'node:crypto';

import { getDb, sql } from '@v2/db';
import { limpiarFixturesIdeales } from '@v2/db/testing/limpiar-fixtures-ideales';
import supertest from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { createApp } from '../src/app';
import { hashPassword } from '../src/features/auth/password';
import { signAccessToken } from '../src/features/auth/tokens';
import { resetConfig } from '../src/lib/config';
describe.skipIf(!process.env.DATABASE_URL_DESCARTABLE)('Equipo, revisión y cuenta', () => {
  const r = supertest(createApp());
  const usuariosFixture: number[] = [];
  const idLocalesFixture: string[] = [];
  let cuenta = '';
  let otra = '';
  let uid = 0;
  let campana = '';
  let ficha = '';
  let invitacion = '';
  let codigo = '';
  let revision = '';
  const password = 'una-frase-larga-para-pruebas-ideal';
  const adminPrevio = process.env.ADMIN_USERNAMES;
  const enviar = (
    method: 'post' | 'put' | 'delete',
    url: string,
    body: object = {},
    cookie = cuenta,
  ) => r[method](url).set('Cookie', cookie).set('X-CSRF-Token', 'equipo').send(body);
  afterAll(async () => {
    if (adminPrevio === undefined) delete process.env.ADMIN_USERNAMES;
    else process.env.ADMIN_USERNAMES = adminPrevio;
    resetConfig();
    await limpiarFixturesIdeales(getDb(), usuariosFixture, idLocalesFixture);
  });
  beforeAll(async () => {
    const m = randomUUID(),
      h = await hashPassword(password);
    const us = await getDb().execute<{ id: number }>(
      sql`insert into users(username,email,name,password_hash,email_verified) values(${m},${m + '@test.local'},'Cuenta',${h},true),(${m + 'b'},${m + 'b@test.local'},'Editor',${h},true) returning id`,
    );
    usuariosFixture.push(...us.rows.map((u) => u.id));
    uid = us.rows[0]!.id;
    // Solo la administración abre campañas: la cuenta que convoca figura en `ADMIN_USERNAMES`
    // por su nombre en la base (`m`). El token firma otro nombre a propósito.
    process.env.ADMIN_USERNAMES = m;
    resetConfig();
    const cookie = (id: number) =>
      `eihg_access=${signAccessToken({ sub: id, username: 'equipo', email: 'equipo@test.local' })}; eihg_csrf=equipo`;
    cuenta = cookie(uid);
    otra = cookie(us.rows[1]!.id);
    const f = await enviar('post', '/api/v1/fichas', {
      idLocal: randomUUID(),
      aceptaPublicar: true,
      contenido: {
        titulo: 'El tiempo de aprender juntos',
        territorioId: null,
        temas: [],
        situacion: '',
        futuro: 'Una vida con tiempo para aprender.',
        proximaTarea: '',
        vinculos: [],
      },
    }).expect(201);
    ficha = f.body.data.id as string;
    const contrato = {
      titulo: 'Conversación de prueba ideal',
      pregunta: '¿Qué vida queremos poder vivir?',
      proposito: 'Escuchar experiencias para imaginar condiciones compartidas.',
      territorios: [],
      temas: ['educación'],
      participantes: 'Quienes quieran participar en esta prueba.',
      canales: ['web'],
      responsable: 'Equipo de pruebas',
      devolucion: 'Una lectura pública revisable por quienes participaron.',
      fechaDevolucion: '2099-12-20',
      efecto: 'Ejercicio sin compromiso institucional.',
      fases: [
        { nombre: 'Imaginar', salida: 'Relatos revisados por sus autores.', fecha: '2099-12-01' },
      ],
    };
    campana = (
      await enviar('post', '/api/v1/campanas', { idLocal: randomUUID(), contrato }).expect(201)
    ).body.data.id as string;
    await enviar('post', `/api/v1/campanas/${campana}/estado`, {
      revision: 1,
      estado: 'abierta',
      motivo: 'Abrimos para probar el recorrido.',
    }).expect(200);
    const idLocalAporte = randomUUID();
    idLocalesFixture.push(idLocalAporte);
    const aporte = await enviar('post', '/api/v1/contribuciones', {
      senal: {
        contrato: 'basta-senal/v1',
        idLocal: idLocalAporte,
        tipo: 'sueño',
        texto: 'En el país que imagino podría seguir aprendiendo cerca de casa.',
        casa: 'no',
        cedeLicencia: true,
      },
      campanaId: campana,
      edicion: 1,
      fragmentos: [],
      interpretacionConfirmada: true,
      aceptaPublicar: true,
    }).expect(201);
    await enviar('post', `/api/v1/campanas/${campana}/estado`, {
      revision: 2,
      estado: 'en_devolucion',
      motivo: 'Leemos lo que se recibió en esta edición.',
    }).expect(200);
    await enviar('post', `/api/v1/campanas/${campana}/devoluciones`, {
      revision: 3,
      idLocal: randomUUID(),
      texto: 'Se pidió poder seguir aprendiendo sin tener que irse del barrio.',
      limites: 'Es una sola experiencia.',
      senales: [aporte.body.data.idPublico],
    }).expect(201);
  });
  it('la invitación solo la crea y consulta el propietario; el código no se publica', async () => {
    await enviar(
      'post',
      '/api/v1/equipo/invitaciones',
      { tipo: 'ficha', objeto: ficha, rol: 'editor' },
      otra,
    ).expect(403);
    const i = await enviar('post', '/api/v1/equipo/invitaciones', {
      tipo: 'ficha',
      objeto: ficha,
      rol: 'editor',
    }).expect(201);
    codigo = i.body.data.codigo as string;
    invitacion = i.body.data.id as string;
    const lista = await r
      .get(`/api/v1/equipo/invitaciones?tipo=ficha&objeto=${ficha}`)
      .set('Cookie', cuenta)
      .expect(200);
    expect(JSON.stringify(lista.body)).not.toContain(codigo);
    await r
      .get(`/api/v1/equipo/invitaciones?tipo=ficha&objeto=${ficha}`)
      .set('Cookie', otra)
      .expect(403);
  });
  it('aceptar habilita edición con CAS; revocar retira el permiso en el UPDATE', async () => {
    await enviar('post', '/api/v1/equipo/invitaciones/leer', { codigo }, otra).expect(200);
    await enviar('post', '/api/v1/equipo/invitaciones/aceptar', { codigo }, otra).expect(200);
    await enviar('post', '/api/v1/equipo/invitaciones/aceptar', { codigo }, otra).expect(200);
    const f = (await r.get(`/api/v1/fichas/${ficha}`).set('Cookie', otra)).body.data;
    expect(f.puedoEditar).toBe(true);
    await enviar(
      'put',
      `/api/v1/fichas/${ficha}`,
      {
        revisionEsperada: f.revision,
        contenido: { ...f.contenido, futuro: 'Aprendemos sin perder el tiempo de cuidar.' },
      },
      otra,
    ).expect(200);
    await enviar('delete', '/api/v1/equipo/invitaciones/' + invitacion, {}, otra).expect(403);
    await enviar('delete', '/api/v1/equipo/invitaciones/' + invitacion).expect(200);
    await enviar(
      'put',
      `/api/v1/fichas/${ficha}`,
      { revisionEsperada: 2, contenido: f.contenido },
      otra,
    ).expect(403);
  });
  it('una revisión requiere participación asociada y la respuesta corresponde al responsable', async () => {
    const v = {
      idLocal: randomUUID(),
      texto: 'Falta señalar que aprender cerca también necesita horarios compatibles.',
      aceptaPublicar: true,
    };
    await enviar('post', `/api/v1/equipo/campanas/${campana}/revisiones`, v, otra).expect(403);
    revision = (
      await enviar('post', `/api/v1/equipo/campanas/${campana}/revisiones`, v).expect(201)
    ).body.data.id as string;
    expect(
      (await enviar('post', `/api/v1/equipo/campanas/${campana}/revisiones`, v).expect(201)).body
        .data.id,
    ).toBe(revision);
    await enviar(
      'post',
      `/api/v1/equipo/campanas/${campana}/revisiones/${revision}/respuesta`,
      { texto: 'Incorporamos esta condición para comparar diseños.' },
      otra,
    ).expect(403);
    await enviar('post', `/api/v1/equipo/campanas/${campana}/revisiones/${revision}/respuesta`, {
      texto: 'Incorporamos esta condición para comparar diseños.',
    }).expect(200);
    const lectura = await r.get(`/api/v1/equipo/campanas/${campana}/revisiones`).expect(200);
    expect(lectura.body.data[0].respuesta).toContain('Incorporamos');
    expect(JSON.stringify(lectura.body)).not.toContain('autorId');
  });
  it('silenciar respeta seguimientos y evita nuevos avisos', async () => {
    await enviar('post', '/api/v1/mi-espacio/seguimientos', {
      tipo: 'campana',
      objeto: campana,
    }).expect(201);
    expect(
      (await r.get('/api/v1/mi-espacio/preferencias').set('Cookie', cuenta).expect(200)).body.data
        .avisos,
    ).toBe(true);
    await enviar('put', '/api/v1/mi-espacio/preferencias', { avisos: false }).expect(200);
    await enviar('post', `/api/v1/campanas/${campana}/estado`, {
      revision: 3,
      estado: 'abierta',
      motivo: 'No se reabre una edición ya devuelta.',
    }).expect(409);
    await enviar('post', `/api/v1/campanas/${campana}/estado`, {
      revision: 3,
      estado: 'cerrada',
      motivo: 'La devolución está disponible.',
    }).expect(200);
    expect((await r.get('/api/v1/mi-espacio/avisos').set('Cookie', cuenta)).body.data).toHaveLength(
      0,
    );
  });
  it('cerrar verifica contraseña, limpia identidad privada y revoca incluso el acceso anterior', async () => {
    await enviar('post', '/api/v1/mi-espacio/cerrar-cuenta', {
      password: 'equivocada',
      confirma: 'CERRAR MI CUENTA',
    }).expect(403);
    const detalle = await r.get(`/api/v1/campanas/${campana}`).expect(200);
    await enviar('put', `/api/v1/campanas/${campana}`, {
      revision: 4,
      contrato: detalle.body.data.contrato,
    }).expect(200);
    await enviar('post', `/api/v1/campanas/${campana}/estado`, {
      revision: 5,
      estado: 'abierta',
      motivo: 'Abrimos otra edición para comprobar el cierre responsable.',
    }).expect(200);
    await enviar('post', '/api/v1/mi-espacio/cerrar-cuenta', {
      password,
      confirma: 'CERRAR MI CUENTA',
    }).expect(200);
    await r.get('/api/v1/mi-espacio/mis-datos').set('Cookie', cuenta).expect(401);
    await r.get('/api/auth/me').set('Cookie', cuenta).expect(401);
    const [u] = (
      await getDb().execute<{ name: string; is_active: boolean }>(
        sql`select name,is_active from users where id=${uid}`,
      )
    ).rows;
    expect(u).toMatchObject({ name: 'Cuenta cerrada', is_active: false });
    const pausada = await r.get(`/api/v1/campanas/${campana}`).expect(200);
    expect(pausada.body.data).toMatchObject({ estado: 'pausada', edicion: 2 });
    const publico = await r.get(`/api/v1/fichas/${ficha}`).expect(200);
    expect(publico.body.data.contenido.titulo).toContain('aprender');
  });
});
