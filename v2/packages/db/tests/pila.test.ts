/**
 * La pila contra Postgres de verdad (plan de Mi Argentina ideal, entrega 1, tarea 5).
 *
 * **Este archivo ESCRIBE filas.** Corre sólo con `DATABASE_URL_DESCARTABLE` —la
 * base local que levanta `pnpm test:integration:local`— y borra lo suyo al
 * terminar, de las hojas a la raíz. Cada caso arma su propia campaña, así los
 * conteos de un caso no se mezclan con los de otro.
 */
import { neon } from '@neondatabase/serverless';
import { sql, type SQL } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/neon-http';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { ContribucionesRepository } from '../src/repositories/contribuciones.js';
import { DatosParticipacionRepository } from '../src/repositories/datos-participacion.js';
import { ImpulsoRepository } from '../src/repositories/impulso.js';
import { MiEspacioRepository } from '../src/repositories/mi-espacio.js';
import { PilaGestionRepository } from '../src/repositories/pila-gestion.js';
import { PilaRepository } from '../src/repositories/pila.js';
import * as schema from '../src/schema/index.js';

import type { Db } from '../src/client.js';

const DSN = process.env.DATABASE_URL_DESCARTABLE;
const viva = DSN ? describe : describe.skip;

viva('PilaRepository', () => {
  let db: Db;
  let pila: PilaRepository;
  let gestion: PilaGestionRepository;
  const senalesCreadas: number[] = [];
  const actoresCreados: number[] = [];
  const campanasCreadas: string[] = [];
  const usuariosCreados: number[] = [];
  let creador = 0;
  let cuenta = 0;
  let revisor = 0;
  let salta = 0; // AR-A, NOA
  let jujuy = 0; // AR-Y, NOA
  let caba = 0; // AR-C, Buenos Aires
  let orden = 0;

  const filas = async <T extends Record<string, unknown>>(consulta: SQL) =>
    (await db.execute<T>(consulta)).rows;

  const actores = async (n: number): Promise<number[]> => {
    const r = await filas<{ id: number }>(sql`
      insert into actores (actor_hash, origen)
      select sha256(gen_random_uuid()::text::bytea), 'web' from generate_series(1, ${n})
      returning id::int as id`);
    const ids = r.map((f) => f.id);
    actoresCreados.push(...ids);
    return ids;
  };

  const nuevaCampana = async (): Promise<string> => {
    const [f] = await filas<{ id: string }>(sql`
      insert into campanas (creador_id, id_local, slug, contrato, estado)
      values (${creador}, gen_random_uuid(), ${'pila-prueba-' + crypto.randomUUID()},
        ${JSON.stringify({ titulo: 'Prueba de la pila' })}::jsonb, 'abierta')
      returning id`);
    campanasCreadas.push(f!.id);
    return f!.id;
  };

  interface Aporte {
    id: number;
    idPublico: string;
  }
  const aporte = async (
    campana: string | null,
    o: {
      texto?: string;
      cede?: boolean;
      actorId?: number | null;
      userId?: number | null;
      provinciaId?: number | null;
      tipo?: 'sueño' | 'basta';
      estado?: string;
      fragmentos?: { pregunta: string; respuesta: string }[];
    } = {},
  ): Promise<Aporte> => {
    const cede = o.cede ?? true;
    const tipo = o.tipo ?? 'sueño';
    orden += 1;
    const [f] = await filas<{ id: number; id_publico: string }>(sql`
      insert into senales (tipo, clase, origen, id_local, texto, cesion_licencia, cesion_en,
        cesion_version, actor_id, user_id, province_id, ubicacion_origen, estado, publicada_en)
      values (${tipo}, ${tipo === 'sueño' ? 'deseo' : 'hecho'}, 'web', gen_random_uuid(),
        ${o.texto ?? 'Que el turno en la salita no tarde tres meses.'}, ${cede},
        ${cede ? sql`now()` : sql`null`}, ${cede ? 1 : null}, ${o.actorId ?? null}::bigint,
        ${o.userId ?? null}::int, ${o.provinciaId ?? null}::int,
        ${o.provinciaId ? 'declarada' : 'ninguna'}, ${o.estado ?? 'enviada'},
        now() - make_interval(secs => ${10_000 - orden}))
      returning id::int as id, id_publico`);
    senalesCreadas.push(f!.id);
    if (campana !== null)
      await db.execute(sql`
        insert into contribuciones (huella, senal_id, campana_id, edicion, fragmentos)
        values ('prueba', ${f!.id_publico}::uuid, ${campana}::uuid, 1,
          ${JSON.stringify(o.fragmentos ?? [])}::jsonb)`);
    return { id: f!.id, idPublico: f!.id_publico };
  };

  /** Una respuesta escrita directo en la base, como la dejaría `opinar`. */
  const responder = async (
    s: Aporte,
    actorId: number,
    valor: 'acuerdo' | 'desacuerdo' | 'paso',
    lugar: { provinciaId: number; region: string } | null = null,
  ) => {
    await db.execute(sql`
      insert into pila_respuestas (senal_id, actor_id, valor, provincia_id, region, respondida_en)
      values (${s.id}, ${actorId}::bigint, ${valor}, ${lugar?.provinciaId ?? null}::int,
        ${lugar?.region ?? null}::text, now())`);
  };

  const ids = (c: { id: string }[]) => c.map((x) => x.id);

  beforeAll(async () => {
    db = drizzle(neon(DSN ?? ''), { schema });
    pila = new PilaRepository(db);
    gestion = new PilaGestionRepository(db);
    const marca = crypto.randomUUID();
    const us = await filas<{ id: number }>(sql`
      insert into users (username, email, name, password_hash)
      values (${'pila-c-' + marca.slice(0, 20)}, ${marca + '-c@test.local'}, 'Creadora', 'x'),
             (${'pila-u-' + marca.slice(0, 20)}, ${marca + '-u@test.local'}, 'Cuenta', 'x'),
             (${'pila-r-' + marca.slice(0, 20)}, ${marca + '-r@test.local'}, 'Revisión', 'x')
      returning id`);
    creador = us[0]!.id;
    cuenta = us[1]!.id;
    revisor = us[2]!.id;
    usuariosCreados.push(creador, cuenta, revisor);
    const prov = await filas<{ id: number; iso: string }>(sql`
      select id, iso_code as iso from geographic_locations
      where level = 'province' and iso_code in ('AR-A', 'AR-Y', 'AR-C')`);
    salta = prov.find((p) => p.iso === 'AR-A')?.id ?? 0;
    jujuy = prov.find((p) => p.iso === 'AR-Y')?.id ?? 0;
    caba = prov.find((p) => p.iso === 'AR-C')?.id ?? 0;
    expect([salta, jujuy, caba].every((p) => p > 0)).toBe(true);
  });

  afterAll(async () => {
    const lista = (xs: readonly (number | string)[], tipo: string) =>
      sql.raw(`'{${xs.join(',')}}'::${tipo}[]`);
    // Las filas de la pila y las contribuciones caen en cascada con su aporte.
    if (senalesCreadas.length)
      await db.execute(sql`delete from senales where id = any(${lista(senalesCreadas, 'bigint')})`);
    if (actoresCreados.length)
      await db.execute(sql`delete from actores where id = any(${lista(actoresCreados, 'bigint')})`);
    if (campanasCreadas.length)
      await db.execute(sql`delete from campanas where id = any(${lista(campanasCreadas, 'uuid')})`);
    if (usuariosCreados.length)
      await db.execute(sql`delete from users where id = any(${lista(usuariosCreados, 'int')})`);
  });

  describe('la tanda', () => {
    it('no trae los propios, ni los contestados, ni los reportados por quien mira', async () => {
      const campana = await nuevaCampana();
      const [yo, otra] = await actores(2);
      const propio = await aporte(campana, { actorId: yo! });
      const dePropiaCuenta = await aporte(campana, { userId: cuenta });
      const contestado = await aporte(campana, { actorId: otra! });
      const reportado = await aporte(campana, { actorId: otra! });
      const libre = await aporte(campana, { actorId: otra! });
      await responder(contestado, yo!, 'paso');
      await db.execute(sql`insert into pila_reportes (senal_id, actor_id, motivo, cuenta)
        values (${reportado.id}, ${yo!}::bigint, 'insulta', false)`);
      // Mostrado y sin contestar vuelve: no se contestó.
      await pila.registrarExposicion([libre.idPublico], yo!, null);
      const c = await pila.candidatos({
        campanaId: campana,
        actorId: yo!,
        userId: cuenta,
        region: null,
      });
      expect(ids(c)).toEqual([libre.idPublico]);
      expect(ids(c)).not.toContain(propio.idPublico);
      expect(ids(c)).not.toContain(dePropiaCuenta.idPublico);
    });

    it('no trae aportes sin cesión, retirados, retenidos, largos, hechos ni de otra campaña', async () => {
      const campana = await nuevaCampana();
      const otraCampana = await nuevaCampana();
      const [yo, autor] = await actores(2);
      const bueno = await aporte(campana, { actorId: autor! });
      await aporte(campana, { actorId: autor!, cede: false });
      await aporte(campana, { actorId: autor!, estado: 'retirada', texto: '' });
      const retenido = await aporte(campana, { actorId: autor! });
      await db.execute(sql`update senales set retenida_en = now() where id = ${retenido.id}`);
      await aporte(campana, { actorId: autor!, texto: 'a'.repeat(141) });
      await aporte(campana, { actorId: autor!, tipo: 'basta', estado: 'enviada' });
      await aporte(otraCampana, { actorId: autor! });
      await aporte(null, { actorId: autor! });
      const c = await pila.candidatos({
        campanaId: campana,
        actorId: yo!,
        userId: null,
        region: null,
      });
      expect(ids(c)).toEqual([bueno.idPublico]);
    });

    it('primero donde la región de quien mira no llega a cinco; sin región, menos respuestas', async () => {
      const campana = await nuevaCampana();
      const [yo, autor, ...otros] = await actores(8);
      const noa = { provinciaId: salta, region: 'NOA' };
      // `lleno` tiene cinco opiniones del NOA y ninguna respuesta más; `falta` tiene
      // seis respuestas, pero de Buenos Aires.
      const lleno = await aporte(campana, { actorId: autor! });
      const falta = await aporte(campana, { actorId: autor! });
      for (const a of otros.slice(0, 5)) await responder(lleno, a, 'acuerdo', noa);
      for (const a of otros.slice(0, 6))
        await responder(falta, a, 'desacuerdo', { provinciaId: caba, region: 'Buenos Aires' });
      const conRegion = await pila.candidatos({
        campanaId: campana,
        actorId: yo!,
        userId: null,
        region: 'NOA',
      });
      expect(ids(conRegion)).toEqual([falta.idPublico, lleno.idPublico]);
      expect(conRegion[0]?.opinionesDeMiRegion).toBe(0);
      expect(conRegion[1]?.opinionesDeMiRegion).toBe(5);
      const sinRegion = await pila.candidatos({
        campanaId: campana,
        actorId: yo!,
        userId: null,
        region: null,
      });
      expect(ids(sinRegion)).toEqual([lleno.idPublico, falta.idPublico]);
      expect(sinRegion[0]?.opinionesDeMiRegion).toBe(0);
    });

    it('«completar» trae primero lo que ya se discute y donde la región de quien mira no cuenta (D-166)', async () => {
      const campana = await nuevaCampana();
      const [yo, autor, ...otros] = await actores(22);
      const noa = { provinciaId: salta, region: 'NOA' };
      const bsas = { provinciaId: caba, region: 'Buenos Aires' };
      // `discutido` tiene 20 opiniones y dos regiones que cuentan: 15 de Buenos Aires y 5 de Cuyo.
      const discutido = await aporte(campana, { actorId: autor! });
      const nuevos = [
        await aporte(campana, { actorId: autor! }),
        await aporte(campana, { actorId: autor! }),
      ];
      const cuyo = await filas<{ id: number }>(sql`
        select id from geographic_locations where level = 'province' and iso_code = 'AR-M'`);
      const mendoza = { provinciaId: cuyo[0]!.id, region: 'Cuyo' };
      for (const a of otros.slice(0, 15)) await responder(discutido, a, 'acuerdo', bsas);
      for (const a of otros.slice(15, 20)) await responder(discutido, a, 'acuerdo', mendoza);
      const pedir = (completar: boolean) =>
        pila.candidatos({
          campanaId: campana,
          actorId: yo!,
          userId: null,
          region: 'NOA',
          completar,
        });

      const sin = await pedir(false);
      expect(ids(sin)).toEqual([...nuevos.map((n) => n.idPublico), discutido.idPublico]);
      expect(sin.find((c) => c.id === discutido.idPublico)?.enDiscusion).toBe(true);
      expect(sin.find((c) => c.id === nuevos[0]!.idPublico)?.enDiscusion).toBe(false);

      const con = await pedir(true);
      expect(ids(con)[0]).toBe(discutido.idPublico);

      // Cuando el NOA ya cuenta en ese aporte, deja de ir primero.
      for (const a of await actores(5)) await responder(discutido, a, 'acuerdo', noa);
      expect(ids(await pedir(true)).at(-1)).toBe(discutido.idPublico);
    });

    it('protege también borradores históricos aunque la frase publicada se pueda citar', async () => {
      const campana = await nuevaCampana();
      const [yo] = await actores(1);
      const { PREGUNTA_MI_ARGENTINA_IDEAL, consultaParticipacionSchema } =
        await import('@v2/shared');
      const largo = await aporte(campana, {
        texto: 'La frase que sí aprobé.',
        fragmentos: [
          { pregunta: PREGUNTA_MI_ARGENTINA_IDEAL, respuesta: 'Todo lo que escribí, más largo.' },
        ],
      });
      const reservado = await aporte(campana, {
        texto: 'Una frase que reservé.',
        cede: false,
        fragmentos: [
          { pregunta: PREGUNTA_MI_ARGENTINA_IDEAL, respuesta: 'El otro borrador histórico.' },
        ],
      });
      const c = await pila.candidatos({
        campanaId: campana,
        actorId: yo!,
        userId: null,
        region: null,
      });
      expect(c.find((x) => x.id === largo.idPublico)?.origen).toBeNull();
      expect(JSON.stringify(c)).not.toContain('Todo lo que escribí, más largo.');
      expect(ids(c)).not.toContain(reservado.idPublico);
      const repo = new ContribucionesRepository(db);
      const [publico, privado, datos] = await Promise.all([
        repo.contexto(largo.idPublico),
        repo.contexto(reservado.idPublico),
        new DatosParticipacionRepository(db).pagina(
          consultaParticipacionSchema.parse({ campana }),
          new Date(Date.now() + 60_000),
        ),
      ]);
      expect(publico?.fragmentos).toEqual([]);
      expect(privado?.fragmentos).toEqual([]);
      expect(datos.registros.find((a) => a.id === largo.idPublico)?.texto).toBe(
        'La frase que sí aprobé.',
      );
      expect(datos.registros.find((a) => a.id === reservado.idPublico)?.texto).toBeNull();
      expect(JSON.stringify(datos)).not.toMatch(
        /Todo lo que escribí|frase que reservé|borrador histórico/u,
      );
      const conservado = await db.execute<{
        n: number;
      }>(sql`select jsonb_array_length(fragmentos) as n
        from contribuciones where senal_id = ${largo.idPublico}::uuid`);
      expect(conservado.rows[0]?.n).toBe(1);
    });
  });

  describe('opinar', () => {
    it('marca la opinión que no pidió el reparto de Mirar (D-168)', async () => {
      const campana = await nuevaCampana();
      const [enMirar, porEnlace] = await actores(2);
      const s = await aporte(campana);
      const base = { idPublico: s.idPublico, userId: null, provinciaId: null, region: null };
      await pila.registrarExposicion([s.idPublico], enMirar!, null);
      await pila.opinar({
        textoVisto: 'Que el turno en la salita no tarde tres meses.',
        ...base,
        actorId: enMirar!,
        valor: 'acuerdo',
      });
      await pila.opinar({
        textoVisto: 'Que el turno en la salita no tarde tres meses.',
        ...base,
        actorId: porEnlace!,
        valor: 'acuerdo',
      });
      // Cambiarla no le borra la marca.
      await pila.opinar({
        textoVisto: 'Que el turno en la salita no tarde tres meses.',
        ...base,
        actorId: porEnlace!,
        valor: 'desacuerdo',
      });
      const filas = await db.execute<{ actor_id: string; fuera_de_mirar: boolean }>(sql`
        select actor_id::text, fuera_de_mirar from pila_respuestas where senal_id = ${s.id}
        order by actor_id`);
      expect(
        Object.fromEntries(filas.rows.map((f) => [Number(f.actor_id), f.fuera_de_mirar])),
      ).toEqual({ [enMirar!]: false, [porEnlace!]: true });
    });

    it('opinar dos veces cambia la opinión y no la duplica', async () => {
      const campana = await nuevaCampana();
      const [yo, otra] = await actores(2);
      const s = await aporte(campana);
      await responder(s, otra!, 'desacuerdo');
      const base = {
        idPublico: s.idPublico,
        actorId: yo!,
        userId: null,
        provinciaId: null,
        region: null,
      };
      expect(
        await pila.opinar({
          textoVisto: 'Que el turno en la salita no tarde tres meses.',
          ...base,
          valor: 'acuerdo',
        }),
      ).toMatchObject({ coinciden: 0 });
      expect(
        await pila.opinar({
          textoVisto: 'Que el turno en la salita no tarde tres meses.',
          ...base,
          valor: 'desacuerdo',
        }),
      ).toMatchObject({ coinciden: 1 });
      expect(
        await pila.opinar({
          textoVisto: 'Que el turno en la salita no tarde tres meses.',
          ...base,
          valor: 'paso',
        }),
      ).toMatchObject({ coinciden: null });
      const [n] = await filas<{ n: number; valor: string }>(sql`
        select count(*)::int as n, max(valor) as valor from pila_respuestas
        where senal_id = ${s.id} and actor_id = ${yo!}::bigint`);
      expect(n).toEqual({ n: 1, valor: 'paso' });
    });

    it('una cuenta en dos actores no opina doble', async () => {
      const campana = await nuevaCampana();
      const [chrome, telefono] = await actores(2);
      const s = await aporte(campana);
      const base = { idPublico: s.idPublico, userId: cuenta, provinciaId: null, region: null };
      await pila.opinar({
        textoVisto: 'Que el turno en la salita no tarde tres meses.',
        ...base,
        actorId: chrome!,
        valor: 'acuerdo',
      });
      await pila.opinar({
        textoVisto: 'Que el turno en la salita no tarde tres meses.',
        ...base,
        actorId: telefono!,
        valor: 'desacuerdo',
      });
      const r = await filas<{ valor: string }>(sql`
        select valor from pila_respuestas where senal_id = ${s.id}`);
      expect(r).toEqual([{ valor: 'desacuerdo' }]);
      // Y desde la cuenta, el aporte ya contestado no vuelve a la tanda en ningún navegador.
      const c = await pila.candidatos({
        campanaId: campana,
        actorId: telefono!,
        userId: cuenta,
        region: null,
      });
      expect(ids(c)).not.toContain(s.idPublico);
    });

    it('regionCompleta vale verdadero sólo con la quinta opinión de la región', async () => {
      const campana = await nuevaCampana();
      const opinantes = await actores(6);
      const s = await aporte(campana);
      const resultados: boolean[] = [];
      for (const a of opinantes) {
        const r = await pila.opinar({
          textoVisto: 'Que el turno en la salita no tarde tres meses.',
          idPublico: s.idPublico,
          actorId: a,
          userId: null,
          valor: 'acuerdo',
          provinciaId: jujuy,
          region: 'NOA',
        });
        resultados.push(r?.regionCompleta ?? false);
      }
      expect(resultados).toEqual([false, false, false, false, true, false]);
      // Cambiar la quinta no vuelve a completar la región.
      const cambio = await pila.opinar({
        textoVisto: 'Que el turno en la salita no tarde tres meses.',
        idPublico: s.idPublico,
        actorId: opinantes[4]!,
        userId: null,
        valor: 'desacuerdo',
        provinciaId: jujuy,
        region: 'NOA',
      });
      expect(cambio?.regionCompleta).toBe(false);
    });

    it('no se opina sobre lo propio ni sobre lo que no está en Mirar', async () => {
      const campana = await nuevaCampana();
      const [yo] = await actores(1);
      const propio = await aporte(campana, { actorId: yo! });
      const fuera = await aporte(null);
      for (const s of [propio, fuera])
        expect(
          await pila.opinar({
            textoVisto: 'Que el turno en la salita no tarde tres meses.',
            idPublico: s.idPublico,
            actorId: yo!,
            userId: null,
            valor: 'acuerdo',
            provinciaId: null,
            region: null,
          }),
        ).toBeNull();
    });
  });

  describe('comparar', () => {
    it('sin «yo también» a los dos, no hay duelo', async () => {
      const campana = await nuevaCampana();
      const [yo] = await actores(1);
      const a = await aporte(campana);
      const b = await aporte(campana);
      await responder(a, yo!, 'acuerdo');
      await responder(b, yo!, 'desacuerdo');
      expect(
        await pila.comparar({
          a: a.idPublico,
          b: b.idPublico,
          primero: null,
          actorId: yo!,
          userId: null,
        }),
      ).toBe(false);
    });

    it('el par se guarda una vez sin importar el orden, y se puede cambiar', async () => {
      const campana = await nuevaCampana();
      const [yo] = await actores(1);
      const a = await aporte(campana);
      const b = await aporte(campana);
      await responder(a, yo!, 'acuerdo', { provinciaId: salta, region: 'NOA' });
      await responder(b, yo!, 'acuerdo', { provinciaId: salta, region: 'NOA' });
      const e = { actorId: yo!, userId: null };
      expect(
        await pila.comparar({ ...e, a: a.idPublico, b: b.idPublico, primero: a.idPublico }),
      ).toBe(true);
      expect(
        await pila.comparar({ ...e, a: b.idPublico, b: a.idPublico, primero: b.idPublico }),
      ).toBe(true);
      const r = await filas<{ primero: number; region: string; a_id: number }>(sql`
        select primero_id::int as primero, region, a_id::int as a_id from pila_duelos
        where actor_id = ${yo!}::bigint`);
      expect(r).toEqual([{ primero: b.id, region: 'NOA', a_id: Math.min(a.id, b.id) }]);
      const estado = await pila.estadoDelActor(campana, yo!, null);
      const { clavePar } = await import('@v2/civic-core');
      expect(estado.paresComparados).toEqual([clavePar(a.idPublico, b.idPublico)]);
      expect(estado.acuerdos).toEqual([a.idPublico, b.idPublico]);
    });
  });

  describe('estado de quien mira', () => {
    it('la provincia sale de la última respuesta con provincia, y si no, del aporte propio', async () => {
      const campana = await nuevaCampana();
      const [yo] = await actores(1);
      const nuevo = await pila.estadoDelActor(campana, yo!, null);
      expect(nuevo).toMatchObject({
        provincia: null,
        yaPregunto: false,
        yaAporto: false,
        respuestasDadas: 0,
      });
      await aporte(campana, { actorId: yo!, provinciaId: caba });
      const conAporte = await pila.estadoDelActor(campana, yo!, null);
      expect(conAporte.provincia?.id).toBe(caba);
      expect(conAporte.yaAporto).toBe(true);
      await responder(await aporte(campana), yo!, 'paso', { provinciaId: salta, region: 'NOA' });
      const conRespuesta = await pila.estadoDelActor(campana, yo!, null);
      expect(conRespuesta).toMatchObject({ yaPregunto: true, respuestasDadas: 1 });
      expect(conRespuesta.provincia).toMatchObject({ id: salta, iso: 'AR-A' });
    });

    it('opinionDe dice si el aporte está en Mirar y qué contestó quien mira', async () => {
      const campana = await nuevaCampana();
      const [yo] = await actores(1);
      const s = await aporte(campana);
      expect(await pila.opinionDe(s.idPublico, yo!, null)).toEqual({
        enMirar: true,
        miOpinion: null,
      });
      await responder(s, yo!, 'desacuerdo');
      expect(await pila.opinionDe(s.idPublico, yo!, null)).toEqual({
        enMirar: true,
        miOpinion: 'desacuerdo',
      });
      const fuera = await aporte(null);
      expect(await pila.opinionDe(fuera.idPublico, null, null)).toEqual({
        enMirar: false,
        miOpinion: null,
      });
    });
  });

  describe('reportes', () => {
    /** Actores que ya contestaron `n` aportes de la campaña. */
    const habiles = async (campana: string, cuantos: number, n = 5) => {
      const gente = await actores(cuantos);
      const base = await Promise.all(Array.from({ length: n }, () => aporte(campana)));
      for (const a of gente) for (const s of base) await responder(s, a, 'paso');
      return gente;
    };

    it('el reporte de quien contestó cuatro aportes no cuenta', async () => {
      const campana = await nuevaCampana();
      const [novato] = await habiles(campana, 1, 4);
      const s = await aporte(campana);
      expect(
        await gestion.reportar({
          idPublico: s.idPublico,
          actorId: novato!,
          userId: null,
          motivo: 'insulta',
        }),
      ).toEqual({ retenido: false, primerReporteDeDatos: false, ultimaDevolucion: null });
      const [r] = await filas<{ cuenta: boolean }>(
        sql`select cuenta from pila_reportes where senal_id = ${s.id}`,
      );
      expect(r?.cuenta).toBe(false);
    });

    it('el reporte 12 que cuenta no retiene, el 13 sí, y después de devolver hacen falta 13 nuevos', async () => {
      const campana = await nuevaCampana();
      const gente = await habiles(campana, 27);
      const s = await aporte(campana);
      const reportar = (a: number) =>
        gestion.reportar({
          idPublico: s.idPublico,
          actorId: a,
          userId: null,
          motivo: 'fuera_de_tema',
        });
      for (const a of gente.slice(0, 12)) expect((await reportar(a))?.retenido).toBe(false);
      // El mismo actor reporta de nuevo: no suma.
      expect((await reportar(gente[0]!))?.retenido).toBe(false);
      expect((await reportar(gente[12]!))?.retenido).toBe(true);
      expect(await reportar(gente[13]!)).toBeNull(); // ya no está en Mirar
      const [retenida] = await filas<{ motivo: string; decisiones: number }>(sql`
        select retenida_motivo as motivo,
          (select count(*)::int from pila_decisiones where senal_id = ${s.id} and origen = 'reportes') as decisiones
        from senales where id = ${s.id}`);
      expect(retenida).toEqual({ motivo: 'reportes', decisiones: 1 });

      const revision =
        (await gestion.paraGestion({ campanaId: campana })).aportes[0]?.revision ?? '';
      expect(
        await gestion.revisar(s.idPublico, revisor, 'No insulta a nadie.', 'devolver', revision),
      ).toBe('ok');
      for (const a of gente.slice(13, 25)) expect((await reportar(a))?.retenido).toBe(false);
      expect((await reportar(gente[25]!))?.retenido).toBe(true);
    });

    it('no se puede reportar lo propio, y el primer reporte por datos personales se avisa una vez', async () => {
      const campana = await nuevaCampana();
      const [autor, x, y] = await actores(3);
      const s = await aporte(campana, { actorId: autor! });
      expect(
        await gestion.reportar({
          idPublico: s.idPublico,
          actorId: autor!,
          userId: null,
          motivo: 'insulta',
        }),
      ).toBeNull();
      const datos = (a: number) =>
        gestion.reportar({
          idPublico: s.idPublico,
          actorId: a,
          userId: null,
          motivo: 'datos_personales',
        });
      expect((await datos(x!))?.primerReporteDeDatos).toBe(true);
      expect((await datos(y!))?.primerReporteDeDatos).toBe(false);
      const impulso = new ImpulsoRepository(db);
      for (let i = 0; i < 2; i++)
        await impulso.avisar(
          [creador],
          `pila:datos:${s.idPublico}`,
          'Reportaron datos personales en un aporte',
          '/gestion/pila',
        );
      const [avisos] = await filas<{ n: number }>(sql`
        select count(*)::int as n from eventos_civicos where user_id = ${creador} and clave = ${'pila:datos:' + s.idPublico}`);
      expect(avisos?.n).toBe(1);
    });
  });

  describe('gestión', () => {
    it('prioriza la privacidad sin esconder críticas y permite resolver reportes sin retener', async () => {
      const campanaId = await nuevaCampana();
      const critica = await aporte(campanaId, {
        texto: 'El fundador debería publicar los gastos.',
      });
      const datos = await aporte(campanaId);
      const [uno, dos] = await actores(2);
      if (!uno || !dos) throw new Error('Faltan actores');
      await gestion.reportar({
        idPublico: critica.idPublico,
        actorId: uno,
        userId: null,
        motivo: 'insulta',
      });
      await gestion.reportar({
        idPublico: datos.idPublico,
        actorId: dos,
        userId: null,
        motivo: 'datos_personales',
      });
      const pendientes = await gestion.paraGestion({ campanaId, adminId: revisor });
      expect(ids(pendientes.aportes)).toEqual([datos.idPublico, critica.idPublico]);
      const revision = pendientes.aportes[1]?.revision ?? '';
      expect(
        await gestion.revisar(
          critica.idPublico,
          revisor,
          'Es una crítica legítima.',
          'descartar',
          revision,
        ),
      ).toBe('ok');
      expect(ids((await gestion.paraGestion({ campanaId })).aportes)).toEqual([datos.idPublico]);
      expect((await pila.opinionDe(critica.idPublico, null, null)).enMirar).toBe(true);
    });

    it('separa contención y revisión, aun si dos revisiones llegan juntas', async () => {
      const campanaId = await nuevaCampana();
      const s = await aporte(campanaId);
      await gestion.retener(s.idPublico, creador, 'Posibles datos de contacto.');
      const [fila] = (await gestion.paraGestion({ campanaId, adminId: revisor })).aportes;
      expect(fila?.puedeRevisar).toBe(true);
      expect(fila?.retenido?.revisada).toBe(false);
      const revision = fila?.revision ?? '';
      const resultados = await Promise.all(
        [revisor, cuenta].map((id) =>
          gestion.revisar(s.idPublico, id, 'Expone información privada.', 'confirmar', revision),
        ),
      );
      expect(resultados.sort()).toEqual(['desactualizado', 'ok']);
      const [despues] = (await gestion.paraGestion({ campanaId, adminId: creador })).aportes;
      expect(despues?.retenido?.revisada).toBe(true);
      expect(despues?.puedeRevisar).toBe(false);
      expect((await pila.opinionDe(s.idPublico, null, null)).enMirar).toBe(false);
    });

    it('retener y devolver dejan la decisión con quien la tomó, y la gestión lo lista', async () => {
      const campana = await nuevaCampana();
      const [yo, autor] = await actores(2);
      const s = await aporte(campana, {
        actorId: autor!,
        cede: false,
        texto: 'Texto reservado entero.',
      });
      const conCesion = await aporte(campana, { actorId: autor! });
      expect(await gestion.retener(conCesion.idPublico, creador, 'Tiene un nombre propio.')).toBe(
        'ok',
      );
      expect(await gestion.retener(conCesion.idPublico, creador, 'Otra vez.')).toBe('sin_cambio');
      expect(await gestion.retener(crypto.randomUUID(), creador, 'No existe.')).toBe('no_esta');
      const fuera = await pila.candidatos({
        campanaId: campana,
        actorId: yo!,
        userId: null,
        region: null,
      });
      expect(ids(fuera)).not.toContain(conCesion.idPublico);

      await gestion.retener(s.idPublico, creador, 'Probando con texto reservado.');
      const lista = await gestion.paraGestion({ campanaId: campana });
      const reservado = lista.aportes.find((a) => a.id === s.idPublico);
      expect(reservado?.texto).toBe('Texto reservado entero.');
      expect(reservado?.retenido).toMatchObject({
        origen: 'gestion',
        motivo: 'Probando con texto reservado.',
      });

      const espacio = new MiEspacioRepository(db);
      await db.execute(sql`update senales set user_id = ${cuenta} where id = ${conCesion.id}`);
      const propios = await espacio.propios(cuenta);
      expect(propios.aportes.find((a) => a.id === conCesion.idPublico)?.retenido).toMatchObject({
        origen: 'gestion',
      });

      const revision = lista.aportes.find((a) => a.id === conCesion.idPublico)?.revision ?? '';
      const devolver = (adminId: number) =>
        gestion.revisar(conCesion.idPublico, adminId, 'Ya lo corrigió.', 'devolver', revision);
      expect(await devolver(creador)).toBe('conflicto');
      expect(await devolver(cuenta)).toBe('conflicto');
      expect(await devolver(revisor)).toBe('ok');
      expect(await devolver(revisor)).toBe('desactualizado');
      const vuelta = await pila.candidatos({
        campanaId: campana,
        actorId: yo!,
        userId: null,
        region: null,
      });
      expect(ids(vuelta)).toContain(conCesion.idPublico);
      const decisiones = await filas<{ decision: string; admin: number }>(sql`
        select decision, admin_id as admin from pila_decisiones where senal_id = ${conCesion.id} order by creada_en`);
      expect(decisiones).toEqual([
        { decision: 'retener', admin: creador },
        { decision: 'devolver', admin: revisor },
      ]);
      expect(
        (await espacio.propios(cuenta)).aportes.find((a) => a.id === conCesion.idPublico)?.retenido,
      ).toBeNull();
    });

    it('un aporte contestado en Mirar queda con su texto protegido', async () => {
      const campana = await nuevaCampana();
      const [autor, otra] = await actores(2);
      const s = await aporte(campana, { actorId: autor! });
      const espacio = new MiEspacioRepository(db);
      expect((await espacio.aportePrivado(s.idPublico, undefined, autor))?.textoProtegido).toBe(
        false,
      );
      await pila.registrarExposicion([s.idPublico], otra!, null);
      expect((await espacio.aportePrivado(s.idPublico, undefined, autor))?.textoProtegido).toBe(
        false,
      );
      await db.execute(sql`update pila_respuestas set valor = 'paso', respondida_en = now()
        where senal_id = ${s.id} and actor_id = ${otra!}::bigint`);
      expect((await espacio.aportePrivado(s.idPublico, undefined, autor))?.textoProtegido).toBe(
        true,
      );
    });
  });

  it('cuenta la actividad reciente de un actor para los techos', async () => {
    const campana = await nuevaCampana();
    const [yo] = await actores(1);
    const a = await aporte(campana);
    const b = await aporte(campana);
    await pila.registrarExposicion([a.idPublico, b.idPublico], yo!, null);
    await responder(await aporte(campana), yo!, 'acuerdo');
    // La opinión que no vino de una tanda (la de `/senal/:id`) no cuenta como tanda.
    expect(await pila.actividadReciente(yo!)).toEqual({ opiniones: 1, tandas: 1, reportes: 0 });
  });
});
