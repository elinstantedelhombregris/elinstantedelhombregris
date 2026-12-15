import { and, eq, gte, lte, sql } from 'drizzle-orm';

import { campanas } from '../schema/campanas.js';
import { geographicLocations } from '../schema/geographic.js';
import { senales } from '../schema/senales.js';

import type { ConsultaParticipacion, ContratoCampana, EstadoCampana } from '@v2/shared';
import type { SQL } from 'drizzle-orm';

/** Un enlace anterior a 0045 puede citar cualquier revisión de la misma edición. */
export function edicionDelEnlace(campanaId: string, numero: number) {
  return sql<number>`coalesce((select h.edicion from campana_ediciones h
      join campanas k on k.id=h.campana_id
      where h.campana_id=${campanaId}::uuid and h.revision=${numero}
      and h.revision<=k.ultima_revision_anterior),${numero})`;
}

/** Alcance compartido de lectura: nunca se calcula a partir del dibujo. */
export function condicionesParticipacion(q: Partial<ConsultaParticipacion>, corte?: Date): SQL[] {
  const c: SQL[] = [sql`${senales.retenidaEn} is null`, sql`${senales.estado}<>'retirada'`];
  if (corte) c.push(lte(senales.creadaEn, corte));
  if (q.territorio)
    c.push(
      sql`(${senales.provinceId}=${q.territorio} or ${senales.cityId}=${q.territorio} or ${senales.departmentId}=${q.territorio} or ${senales.cityId} in (select ${geographicLocations.id} from ${geographicLocations} where ${geographicLocations.municipalityId}=${q.territorio} or ${geographicLocations.parentId}=${q.territorio}))`,
    );
  if (q.tema) c.push(eq(senales.tema, q.tema));
  if (q.tipo) c.push(eq(senales.tipo, q.tipo));
  if (q.estado) c.push(eq(senales.estado, q.estado));
  if (q.desde) c.push(gte(senales.creadaEn, new Date(q.desde)));
  if (q.hasta) c.push(lte(senales.creadaEn, new Date(q.hasta)));
  if (q.campana)
    c.push(
      sql`exists(select 1 from contribuciones c where c.senal_id=${senales.idPublico} and c.campana_id=${q.campana}::uuid ${q.edicion ? sql`and c.edicion=${edicionDelEnlace(q.campana, q.edicion)}` : sql``})`,
    );
  return c;
}
export function alcanceParticipacion(q: Partial<ConsultaParticipacion>) {
  const resultado = and(...condicionesParticipacion(q));
  if (!resultado) throw new Error('El alcance público requiere condiciones.');
  return resultado;
}

/**
 * Una edición en preparación no borra el contrato que ya fue publicado. Una propuesta que se
 * retiró mientras juntaba gente o esperaba revisión, en cambio, vuelve a ser sólo de su
 * equipo: sus ediciones `reuniendo` y `por_revisar` no cuentan como publicadas (spec
 * 2026-10-19-mi-argentina-ideal-la-pila.md §11).
 */
export const ESTADOS_SIN_PUBLICAR: EstadoCampana[] = ['borrador', 'reuniendo', 'por_revisar'];
const EDICION_PUBLICADA = sql.raw(
  `h.campana_id="campanas"."id" and h.estado not in ('borrador','reuniendo','por_revisar')`,
);
export const campanaPublicada = sql`(${campanas.estado}<>'borrador' or exists(select 1 from campana_ediciones h where ${EDICION_PUBLICADA}))`;
export const contratoPublicoCampana = sql<ContratoCampana>`case when ${campanas.estado}='borrador' then (select h.contrato from campana_ediciones h where ${EDICION_PUBLICADA} order by revision desc limit 1) else ${campanas.contrato} end`;
export const revisionPublicaCampana = sql<number>`case when ${campanas.estado}='borrador' then (select h.revision from campana_ediciones h where ${EDICION_PUBLICADA} order by revision desc limit 1) else ${campanas.revision} end`;
export const edicionPublicaCampana = sql<number>`case when ${campanas.estado}='borrador' then (select h.edicion from campana_ediciones h where ${EDICION_PUBLICADA} order by revision desc limit 1) else ${campanas.edicion} end`;
export const estadoPublicoCampana = sql<EstadoCampana>`case when ${campanas.estado}='borrador' then
  case when (select h.estado from campana_ediciones h where ${EDICION_PUBLICADA} order by revision desc limit 1)='cerrada'
  then 'cerrada' else 'pausada' end else ${campanas.estado} end`;
