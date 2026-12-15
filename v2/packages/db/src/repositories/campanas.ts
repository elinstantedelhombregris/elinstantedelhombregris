import {
  USO_DATOS_CONTRATO_ANTERIOR,
  METODO_LECTURA_CONTRATO_ANTERIOR,
  UMBRAL_IMPULSO,
} from '@v2/shared';
import { and, desc, eq, notInArray, or, sql, type SQL } from 'drizzle-orm';

import {
  campanas,
  campanaEdiciones,
  campanaDevoluciones,
  contribuciones,
} from '../schema/campanas.js';
import { geographicLocations } from '../schema/geographic.js';
import { senales } from '../schema/senales.js';

import { ColaboracionRepository } from './colaboracion.js';
import { ImpulsoRepository } from './impulso.js';
import {
  ESTADOS_SIN_PUBLICAR,
  campanaPublicada,
  contratoPublicoCampana,
  edicionPublicaCampana,
  estadoPublicoCampana,
  revisionPublicaCampana,
} from './participacion-consulta.js';

import type { Db } from '../client.js';
import type { CampanaEnCatalogo, CampanaPublica, ContratoCampana, EstadoCampana } from '@v2/shared';

/**
 * Adentro de una subconsulta, la columna va con su tabla a mano: en los campos de un `select`
 * de una sola tabla, drizzle escribe `${campanas.id}` como `"id"` a secas, y una subconsulta
 * sobre otra tabla lo lee como el `id` de ésa.
 */
const CAMPANA_ID = sql.raw('"campanas"."id"');
const CAMPANA_ESTADO = sql.raw('"campanas"."estado"');
const editora = (usuario: number) =>
  sql`exists(select 1 from colaboraciones col where col.tipo='campana' and col.objeto=${CAMPANA_ID} and col.usuario_id=${usuario} and col.aceptada_en is not null and col.revocada_en is null and col.rol='editor')`;
/** Mientras junta gente o espera revisión, la campaña muestra cuántas personas nuevas trajo. */
const conImpulso = (estado: EstadoCampana) => estado === 'reuniendo' || estado === 'por_revisar';

/** El estado real de una campaña, sin la máscara pública: para decidir un cambio de estado. */
export interface CampanaParaCambiar {
  id: string;
  slug: string;
  estado: EstadoCampana;
  revision: number;
  creadorId: number;
  fechaDevolucion: string;
  recibeHasta: string;
  devoluciones: number;
}

export class CampanasRepository {
  constructor(private readonly db: Db) {}
  async territoriosValidos(ids: number[]): Promise<boolean> {
    if (!ids.length) return true;
    const r = await this.db.execute<{ n: number }>(
      sql`select count(*)::int n from ${geographicLocations} where id in (${sql.join(
        ids.map((id) => sql`${id}`),
        sql`,`,
      )})`,
    );
    return r.rows[0]?.n === ids.length;
  }
  async listar(usuario?: number, propias = false): Promise<CampanaEnCatalogo[]> {
    const filas = await this.db
      .select({
        id: campanas.id,
        slug: campanas.slug,
        revision: propias ? campanas.revision : revisionPublicaCampana,
        edicion: propias ? campanas.edicion : edicionPublicaCampana,
        estado: propias ? campanas.estado : estadoPublicoCampana,
        contrato: propias ? campanas.contrato : contratoPublicoCampana,
        actualizadaEn: campanas.actualizadaEn,
        impulsadaPorMi: sql<boolean>`${campanas.creadorId}=${usuario ?? -1}`,
        motivo: propias
          ? sql<
              string | null
            >`(select h.motivo from campana_ediciones h where h.campana_id=${CAMPANA_ID} and h.estado=${CAMPANA_ESTADO} order by h.revision desc limit 1)`
          : sql<null>`null::text`,
      })
      .from(campanas)
      .where(
        propias && usuario
          ? or(eq(campanas.creadorId, usuario), editora(usuario))
          : campanaPublicada,
      )
      .orderBy(desc(campanas.actualizadaEn), campanas.id)
      .limit(100);
    const personas = await new ImpulsoRepository(this.db).personasDe(
      filas.filter((f) => conImpulso(f.estado)).map((f) => f.id),
    );
    return filas.map((f) => ({
      ...f,
      actualizadaEn: f.actualizadaEn.toISOString(),
      impulso: conImpulso(f.estado)
        ? { personas: personas.get(f.id) ?? 0, umbral: UMBRAL_IMPULSO }
        : null,
    }));
  }
  async porId(id: string, usuario?: number, edicion?: number): Promise<CampanaPublica | null> {
    const filtro = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
      ? eq(campanas.id, id)
      : eq(campanas.slug, id);
    let [fila] = await this.db
      .select()
      .from(campanas)
      .where(
        and(
          filtro,
          or(campanaPublicada, eq(campanas.creadorId, usuario ?? -1), editora(usuario ?? -1)),
        ),
      )
      .limit(1);
    if (!fila) return null;
    // Los enlaces antiguos nombraban la revisión técnica de una misma edición.
    // Nunca volver a usar esos números para una edición distinta.
    if (edicion !== undefined && edicion <= fila.ultimaRevisionAnterior) {
      const [anterior] = await this.db
        .select({ edicion: campanaEdiciones.edicion })
        .from(campanaEdiciones)
        .where(and(eq(campanaEdiciones.campanaId, fila.id), eq(campanaEdiciones.revision, edicion)))
        .limit(1);
      edicion = anterior?.edicion ?? edicion;
    }
    const editable =
      usuario !== undefined &&
      (await new ColaboracionRepository(this.db).puedeEditar('campana', fila.id, usuario));
    if (
      (fila.estado === 'borrador' && !editable) ||
      (edicion !== undefined && edicion !== fila.edicion)
    ) {
      const [publicada] = await this.db
        .select()
        .from(campanaEdiciones)
        .where(
          and(
            eq(campanaEdiciones.campanaId, fila.id),
            notInArray(campanaEdiciones.estado, ESTADOS_SIN_PUBLICAR),
            ...(edicion === undefined ? [] : [eq(campanaEdiciones.edicion, edicion)]),
          ),
        )
        .orderBy(desc(campanaEdiciones.revision))
        .limit(1);
      if (!publicada) return null;
      fila = {
        ...fila,
        contrato: publicada.contrato,
        revision: publicada.revision,
        edicion: publicada.edicion,
        estado: publicada.estado === 'cerrada' ? 'cerrada' : 'pausada',
      };
    }
    const [devoluciones, historial, cuenta, personas] = await Promise.all([
      this.db
        .select({
          id: campanaDevoluciones.id,
          edicion: campanaDevoluciones.edicion,
          texto: campanaDevoluciones.texto,
          limites: campanaDevoluciones.limites,
          senales: sql<string[]>`coalesce((select jsonb_agg(f.valor order by f.orden)
            from jsonb_array_elements_text("campana_devoluciones"."senal_ids") with ordinality as f(valor, orden)
            join senales s on s.id_publico::text=f.valor
            join contribuciones co on co.senal_id=s.id_publico
            where co.campana_id=${fila.id}::uuid and co.edicion=${fila.edicion}
              and s.estado<>'retirada' and s.retenida_en is null and s.cesion_licencia), '[]'::jsonb)`,
          fecha: campanaDevoluciones.fecha,
        })
        .from(campanaDevoluciones)
        .where(
          and(
            eq(campanaDevoluciones.campanaId, fila.id),
            eq(campanaDevoluciones.edicion, fila.edicion),
          ),
        )
        .orderBy(desc(campanaDevoluciones.fecha)),
      this.db
        .select({
          revision: campanaEdiciones.revision,
          edicion: campanaEdiciones.edicion,
          estado: campanaEdiciones.estado,
          motivo: campanaEdiciones.motivo,
          nuevaFechaDevolucion: campanaEdiciones.nuevaFechaDevolucion,
          fecha: campanaEdiciones.fecha,
        })
        .from(campanaEdiciones)
        .where(eq(campanaEdiciones.campanaId, fila.id))
        .orderBy(desc(campanaEdiciones.revision))
        .limit(100),
      this.db.execute<{ n: number }>(
        sql`select count(*)::int n from ${contribuciones} c join ${senales} s on s.id_publico=c.senal_id where c.campana_id=${fila.id}::uuid and c.edicion=${fila.edicion} and s.estado<>'retirada' and s.retenida_en is null`,
      ),
      conImpulso(fila.estado) ? new ImpulsoRepository(this.db).personas(fila.id) : null,
    ]);
    return {
      id: fila.id,
      slug: fila.slug,
      revision: fila.revision,
      edicion: fila.edicion,
      estado: fila.estado,
      contrato: fila.contrato,
      puedoEditar: fila.creadorId === usuario,
      puedoInvitar: fila.creadorId === usuario,
      puedoEditarContrato: editable,
      creadaEn: fila.creadaEn.toISOString(),
      actualizadaEn: fila.actualizadaEn.toISOString(),
      aportes: cuenta.rows[0]?.n ?? 0,
      devoluciones: devoluciones.map((d) => ({ ...d, fecha: d.fecha.toISOString() })),
      historial: historial
        .filter((h) => editable || h.estado !== 'borrador')
        .map((h) => ({ ...h, fecha: h.fecha.toISOString() })),
      impulso: personas === null ? null : { personas, umbral: UMBRAL_IMPULSO },
      impulsadaPorMi: fila.creadorId === usuario,
    };
  }
  /** Por id o por slug, sin máscara pública ni filtro de quién mira: lo decide quien llama. */
  async paraCambiar(idOSlug: string): Promise<CampanaParaCambiar | null> {
    const esId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOSlug);
    const [fila] = await this.db
      .select({
        id: campanas.id,
        slug: campanas.slug,
        estado: campanas.estado,
        revision: campanas.revision,
        creadorId: campanas.creadorId,
        fechaDevolucion: sql<string>`${campanas.contrato}->>'fechaDevolucion'`,
        recibeHasta: sql<string>`coalesce(${campanas.contrato}#>>'{fases,0,fecha}',${campanas.contrato}->>'fechaDevolucion')`,
        devoluciones: sql<number>`(select count(*)::int from campana_devoluciones d where d.campana_id=${CAMPANA_ID} and d.edicion="campanas"."edicion")`,
      })
      .from(campanas)
      .where(esId ? eq(campanas.id, idOSlug) : eq(campanas.slug, idOSlug))
      .limit(1);
    return fila ?? null;
  }
  async crear(uid: number, idLocal: string, contrato: ContratoCampana): Promise<string> {
    const valoresAnteriores = JSON.stringify({
      usoDatos: USO_DATOS_CONTRATO_ANTERIOR,
      metodoLectura: METODO_LECTURA_CONTRATO_ANTERIOR,
      institucion: '',
    });
    const r = await this.db.execute<{ id: string }>(sql`with nueva as (
      insert into ${campanas} (creador_id,id_local,slug,contrato) values (${uid},${idLocal}::uuid,${`campana-${idLocal}`},${JSON.stringify(contrato)}::jsonb)
      on conflict (creador_id,id_local) do nothing returning *
    ), historia as (insert into ${campanaEdiciones} (campana_id,revision,contrato,estado,motivo) select id,revision,contrato,estado,'Se abrió el borrador.' from nueva returning id)
    select id from nueva union all select id from ${campanas} where creador_id=${uid} and id_local=${idLocal}::uuid and exists(select 1 from campana_ediciones h where h.campana_id=campanas.id and h.revision=1 and (${valoresAnteriores}::jsonb || h.contrato)=${JSON.stringify(contrato)}::jsonb) limit 1`);
    const id = r.rows[0]?.id;
    if (!id) throw new Error('REINTENTO_DISTINTO');
    return id;
  }
  async revisar(
    id: string,
    uid: number,
    revision: number,
    contrato: ContratoCampana,
  ): Promise<boolean> {
    const r = await this.db.execute<{ id: string }>(sql`with cambio as (
      update ${campanas} set contrato=${JSON.stringify(contrato)}::jsonb,revision=revision+1,
        edicion=case when estado='cerrada' then greatest(edicion,ultima_revision_anterior)+1 else edicion end,
        estado='borrador',actualizada_en=now()
      where id=${id}::uuid and (creador_id=${uid} or exists(select 1 from colaboraciones col where col.tipo='campana' and col.objeto=${id}::uuid and col.usuario_id=${uid} and col.aceptada_en is not null and col.revocada_en is null and col.rol='editor')) and revision=${revision}
        and estado in ('borrador','cerrada','reuniendo','por_revisar') returning *
    ), historia as (insert into ${campanaEdiciones} (campana_id,revision,edicion,contrato,estado,motivo) select id,revision,edicion,contrato,estado,'Se revisaron las reglas antes de abrir la edición.' from cambio returning id)
    select id from cambio`);
    return r.rows.length === 1;
  }
  /** Quien la creó cambia el estado de su campaña. */
  async cambiarEstado(
    id: string,
    uid: number,
    revision: number,
    estado: EstadoCampana,
    motivo: string,
    nuevaFecha?: string,
  ): Promise<boolean> {
    return (
      (await this.cambiar(id, sql`creador_id=${uid}`, revision, estado, motivo, nuevaFecha)) !==
      null
    );
  }
  /**
   * La administración decide sobre una campaña ajena: sólo una propuesta revisada o una
   * campaña programada. La ruta valida antes quién mira; acá el filtro repite el límite para
   * que ningún otro estado ajeno se pueda tocar por este camino.
   */
  async decidirPropuesta(
    id: string,
    revision: number,
    estado: EstadoCampana,
    motivo: string,
  ): Promise<{ slug: string; creadorId: number; revision: number } | null> {
    return this.cambiar(id, sql`estado in ('por_revisar','programada')`, revision, estado, motivo);
  }
  private async cambiar(
    id: string,
    quien: SQL,
    revision: number,
    estado: EstadoCampana,
    motivo: string,
    nuevaFecha?: string,
  ): Promise<{ slug: string; creadorId: number; revision: number } | null> {
    const r = await this.db.execute<{
      slug: string;
      creador_id: number;
      revision: number;
    }>(sql`with cambio as (
      update ${campanas} set estado=${estado},revision=revision+1,actualizada_en=now()
      where id=${id}::uuid and ${quien} and revision=${revision}
        and (${nuevaFecha ?? null}::date is null or (estado='en_devolucion' and not exists (
          select 1 from campana_devoluciones d where d.campana_id=campanas.id and d.edicion=campanas.edicion
        )))
        and (${estado}::text <> 'abierta' or not exists (
          select 1 from campana_devoluciones d where d.campana_id=campanas.id and d.edicion=campanas.edicion
        ))
        and (${estado}::text <> 'cerrada' or exists (
          select 1 from campana_devoluciones d where d.campana_id=campanas.id and d.edicion=campanas.edicion
        )) returning *
    ), historia as (insert into ${campanaEdiciones} (campana_id,revision,edicion,contrato,estado,motivo,nueva_fecha_devolucion) select id,revision,edicion,contrato,estado,${motivo},${nuevaFecha ?? null}::date from cambio returning id),
    avisos as (insert into eventos_civicos(user_id,clave,titulo,href)
      select s.user_id,'campana:'||c.id||':'||c.revision,
        case when ${nuevaFecha ?? null}::date is null then 'La campaña que seguís cambió de etapa.' else 'El equipo informó una demora en la devolución.' end,
        '/campanas/'||c.slug||case when ${nuevaFecha ?? null}::date is null then '' else '/devolucion?edicion='||c.edicion end
      from cambio c join seguimientos s on s.tipo='campana' and s.objeto=c.id::text where not exists(select 1 from preferencias_civicas pref where pref.user_id=s.user_id and not pref.avisos) on conflict do nothing returning id)
    select slug, creador_id, revision from cambio`);
    const fila = r.rows[0];
    return fila ? { slug: fila.slug, creadorId: fila.creador_id, revision: fila.revision } : null;
  }
  async devolver(
    id: string,
    uid: number,
    idLocal: string,
    revision: number,
    texto: string,
    limites: string,
    ids: string[],
  ): Promise<boolean> {
    const r = await this.db.execute<{ id: string }>(sql`with actual as (
      select id, edicion, revision, estado from campanas
      where id=${id}::uuid and creador_id=${uid} for share
    ), fuentes as (
      select c.senal_id from contribuciones c join actual a on a.id=c.campana_id and a.edicion=c.edicion
      join senales s on s.id_publico=c.senal_id where s.estado<>'retirada' and s.retenida_en is null
        and s.cesion_licencia
    ), nueva as (
      insert into ${campanaDevoluciones} (id,campana_id,edicion,texto,limites,senal_ids)
      select ${idLocal}::uuid,a.id,coalesce(previa.edicion,a.edicion),${texto},${limites},${JSON.stringify(ids)}::jsonb
      from actual a left join campana_devoluciones previa on previa.campana_id=a.id and previa.id=${idLocal}::uuid
      where previa.id is not null or (
        a.revision=${revision} and a.estado='en_devolucion'
        and (${ids.length}::int > 0 or not exists(select 1 from fuentes))
        and not exists(select 1 from jsonb_array_elements_text(${JSON.stringify(ids)}::jsonb) fuente
          where not exists(select 1 from fuentes f where f.senal_id=fuente::uuid))
      )
      on conflict(id) do update set id=excluded.id where campana_devoluciones.campana_id=excluded.campana_id and campana_devoluciones.edicion=excluded.edicion and campana_devoluciones.texto=excluded.texto and campana_devoluciones.limites=excluded.limites and campana_devoluciones.senal_ids=excluded.senal_ids
      returning *
    ), avisos as (insert into eventos_civicos(user_id,clave,titulo,href)
      select s.user_id,'devolucion:'||d.id,'Hay una devolución para la campaña que seguís.','/campanas/'||c.slug||'/devolucion?edicion='||d.edicion
      from nueva d join ${campanas} c on c.id=d.campana_id join seguimientos s on s.tipo='campana' and s.objeto=c.id::text where not exists(select 1 from preferencias_civicas pref where pref.user_id=s.user_id and not pref.avisos) on conflict do nothing returning id)
    select id from nueva`);
    return r.rows.length === 1;
  }
}
