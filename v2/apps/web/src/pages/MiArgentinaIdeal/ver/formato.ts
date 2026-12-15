/**
 * Cómo se dicen los números de Ver. Todo lo que se calcula llega hecho del servidor
 * (`GET /api/v1/vision`); acá sólo se lo pone en palabras.
 */
import { REGION_CON_ARTICULO, esRegion, regionDe } from '@v2/civic-core';

import { nombreCorto } from '../comun/lugar';

import type { AporteEnVision, ProvinciaEnVision, ValorDeOpinion, VisionCampana } from '@v2/shared';

export const IMAGINAR_HREF = '/mi-argentina-ideal/imaginar';
export const MIRAR_HREF = '/mi-argentina-ideal/mirar';

export const numero = (n: number) => n.toLocaleString('es-AR');

const DIA = 86_400_000;
const DIA_SUELTO = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * El último instante en que `fecha` todavía vale, o `NaN` si no es una fecha.
 *
 * La API manda un día suelto (`2027-02-28`): la fecha de una fase del contrato, «hasta acá se
 * reciben aportes». Ese día vale entero, y entero en la Argentina. `Date.parse` lo leería como
 * medianoche UTC, que acá son las 21:00 del día anterior, y la campaña cerraría una noche antes
 * de lo que dice su contrato (D-158). La Argentina no cambia la hora: el corrimiento es fijo.
 */
function finDe(fecha: string): number {
  const dia = DIA_SUELTO.exec(fecha);
  if (!dia) return Date.parse(fecha);
  const [, anio, mes, diaDelMes] = dia;
  // `Date.parse` acepta un 30 de febrero y lo corre a marzo: se comprueba que el día exista.
  const existe = new Date(Date.UTC(Number(anio), Number(mes) - 1, Number(diaDelMes)));
  if (existe.toISOString().slice(0, 10) !== fecha) return Number.NaN;
  return Date.parse(`${fecha}T23:59:59.999-03:00`);
}

/**
 * Días que quedan para llegar a `fecha`, contando el de hoy y el último; `null` si no hay fecha
 * válida. El último día devuelve 1 a cualquier hora, y 0 recién cuando ese día terminó.
 */
export function diasHasta(fecha: string | null, ahora: number): number | null {
  if (!fecha) return null;
  const fin = finDe(fecha);
  if (Number.isNaN(fin)) return null;
  return Math.max(0, Math.ceil((fin + 1 - ahora) / DIA));
}

/** «faltan 132 días», «falta 1 día», «ya no recibe aportes»; `null` si la edición no tiene fecha. */
export function fraseDeFecha(dias: number | null): string | null {
  if (dias === null) return null;
  if (dias === 0) return 'ya no recibe aportes';
  return dias === 1 ? 'falta 1 día' : `faltan ${numero(dias)} días`;
}

const MI_OPINION: Readonly<Record<ValorDeOpinion, string>> = {
  acuerdo: 'yo también',
  desacuerdo: 'yo no',
  paso: 'pasaste',
};

export const fraseMiOpinion = (v: ValorDeOpinion | null | undefined) =>
  v ? `Vos: ${MI_OPINION[v]}` : null;

export function fraseDeTuAporte(t: NonNullable<VisionCampana['tuyo']>): string {
  const partes: string[] = [];
  if (t.opiniones === null) partes.push('Opiniones sin detalle público');
  else if (t.acuerdos === null || t.opiniones === 0)
    partes.push(`${numero(t.opiniones)} opiniones`);
  else partes.push(`${numero(t.acuerdos)} de ${numero(t.opiniones)} opiniones a favor`);
  partes.push(t.pasos === null ? 'Pases sin detalle público' : `${numero(t.pasos)} pases`);
  return partes.join(' · ');
}

export function frasePersonas(personas: number | null): string {
  return personas === null || personas < 5
    ? 'sin cifra pública'
    : `${numero(personas)} navegadores`;
}

export function fraseFueraDeMirar(a: AporteEnVision): string {
  if (a.fueraDeMirar === null || a.opiniones === null) return 'Origen sin desglose público.';
  const otras = Math.round(a.fueraDeMirar * a.opiniones);
  if (otras === a.opiniones)
    return 'Todas quedaron registradas fuera de Mirar. Falta contrastar con una tanda.';
  return `${numero(a.opiniones - otras)} en Mirar · ${numero(otras)} fuera de Mirar`;
}

/** Mirar con la prioridad puesta en una región: el servidor sólo la honra si es la de quien mira. */
export const completarHref = (region: string) =>
  `${MIRAR_HREF}?${new URLSearchParams({ region }).toString()}`;

/** No distinguimos ausencia de participación de una base menor a cinco. */
export function fraseDeProvincia(
  nombre: string,
  iso: string,
  p: ProvinciaEnVision | undefined,
): string {
  const personas = p ? p.personas : 0;
  const region = p?.region ?? regionDe(iso);
  const donde = region && esRegion(region) ? `, en ${REGION_CON_ARTICULO[region]}` : '';
  return `${nombreCorto(nombre)}${donde} · ${frasePersonas(personas)}.`;
}
