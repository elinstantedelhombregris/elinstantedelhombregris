/**
 * node --import tsx scripts/simulacion/ensayo-piloto.ts
 *
 * Ensayo sin base, archivos de entrada ni red. Se ensaya una edición ficticia,
 * en un único corte. Cada idea aporta, como máximo, un resumen de sus primeras
 * 168 horas. No se lee el texto ni se necesita una fila por navegador.
 */
import { pathToFileURL } from 'node:url';

import { REGLAS_DE_VISION as R } from '../../packages/civic-core/src/vision/leer.js';

interface Semana {
  /** Una entrega por tarjeta y navegador. Una entrega no acredita lectura. */
  entregadas: number;
  opinionesMirar: number;
  pasesMirar: number;
  /** Respuestas sin entrega registrada en Mirar. Pueden venir de la página de la idea. */
  opinionesFuera: number;
  pasesFuera: number;
  /** Cantidades por región, sin nombres ni ubicaciones. Omitir provincia no excluye del total. */
  opinionesPorRegion: number[];
  /** Tiempo hasta el primer sí, no o pase. Sin respuesta al día siete se indica null. */
  horasHastaRespuesta: number | null;
}

export type IdeaDeEnsayo = {
  /** Horas al corte desde el alta. El ensayo empieza 14 días antes del corte. */
  horasDesdeAlta: number;
} & (
  | { estado: 'retirada' }
  | { estado: 'retenida' }
  | { estado: 'reservada' }
  | { estado: 'publica'; semana: Semana | null }
);

export interface TandaDeEnsayo {
  enviadas: number;
  /** Primeras sesiones voluntarias con cinco sí/no distintos confirmados en 24 horas. */
  activas: number;
  atribuible: boolean;
}

const esChico = (n: number) => n > 0 && n < 5;
const valido = (n: number) => Number.isSafeInteger(n) && n >= 0;

/** Se reserva toda la tabla si una parte podría reconstruirse por diferencia. */
function proteger<T extends Record<string, number>>(tabla: T): T | null {
  return Object.values(tabla).some(esChico) ? null : tabla;
}

function activacion(t: TandaDeEnsayo) {
  if (!valido(t.enviadas) || !valido(t.activas) || t.activas > t.enviadas)
    throw new Error('El recuento de invitaciones no cierra.');
  if (!t.atribuible || t.enviadas === 0 || [t.activas, t.enviadas - t.activas].some(esChico))
    return null;
  return { enviadas: t.enviadas, activas: t.activas, proporcion: t.activas / t.enviadas };
}

function validar(s: Semana) {
  const enMirar = s.opinionesMirar + s.pasesMirar;
  const respuestas = enMirar + s.opinionesFuera + s.pasesFuera;
  const validas = s.opinionesMirar + s.opinionesFuera;
  const horas = s.horasHastaRespuesta;
  if (
    ![
      s.entregadas,
      s.opinionesMirar,
      s.opinionesFuera,
      s.pasesMirar,
      s.pasesFuera,
      ...s.opinionesPorRegion,
    ].every(valido) ||
    s.entregadas < enMirar ||
    s.opinionesPorRegion.length > 6 ||
    s.opinionesPorRegion.reduce((a, b) => a + b, 0) > validas ||
    (respuestas === 0) !== (horas === null) ||
    (horas !== null && (!Number.isFinite(horas) || horas < 0 || horas >= 168))
  )
    throw new Error('El resumen de la primera semana no cierra.');
}

/** No devuelve las filas, marcas horarias, grupos regionales ni campos ajenos al informe. */
export function informeDeEnsayo(
  ideas: readonly IdeaDeEnsayo[],
  tandas: { mirar: TandaDeEnsayo; imaginar: TandaDeEnsayo },
  canal: 'aproximado' | 'verificado' = 'aproximado',
) {
  const estados = { retiradas: 0, retenidas: 0, reservadas: 0, pendientes: 0, maduras: 0 };
  const altas = { previas: 0, nuevas: 0 };
  const primera = { antesDe24h: 0, de24a168h: 0, sinRespuesta: 0 };
  const acciones = {
    entregadas: 0,
    sinResponderEnMirar: 0,
    opinionesMirar: 0,
    pasesMirar: 0,
    opinionesFuera: 0,
    pasesFuera: 0,
  };
  let sinDistribuidas = 0;
  let enDiscusion = 0;
  for (const idea of ideas) {
    if (!valido(idea.horasDesdeAlta)) throw new Error('Antigüedad inválida.');
    if (idea.horasDesdeAlta > 14 * 24) altas.previas++;
    else altas.nuevas++;
    if (idea.estado === 'retirada') estados.retiradas++;
    else if (idea.estado === 'retenida') estados.retenidas++;
    else if (idea.estado === 'reservada') estados.reservadas++;
    else if (idea.horasDesdeAlta < 168) estados.pendientes++;
    else {
      const s = idea.semana;
      if (!s)
        throw new Error('Falta una idea madura. Incluir también las que tienen cero respuestas.');
      validar(s);
      estados.maduras++;
      if (s.opinionesMirar === 0) sinDistribuidas++;
      if (
        s.opinionesMirar + s.opinionesFuera >= R.MINIMO_OPINIONES &&
        s.opinionesPorRegion.filter((n) => n >= R.OPINIONES_POR_REGION).length >= R.MINIMO_REGIONES
      )
        enDiscusion++;
      if (s.horasHastaRespuesta === null) primera.sinRespuesta++;
      else if (s.horasHastaRespuesta < 24) primera.antesDe24h++;
      else primera.de24a168h++;
      acciones.entregadas += s.entregadas;
      acciones.sinResponderEnMirar += s.entregadas - s.opinionesMirar - s.pasesMirar;
      acciones.opinionesMirar += s.opinionesMirar;
      acciones.pasesMirar += s.pasesMirar;
      acciones.opinionesFuera += s.opinionesFuera;
      acciones.pasesFuera += s.pasesFuera;
    }
  }
  const n = estados.maduras;
  const basePublicable = n >= 5 && proteger(estados) !== null;
  const publicarPrimera =
    basePublicable &&
    !esChico(sinDistribuidas - primera.sinRespuesta) &&
    !esChico(n - enDiscusion - primera.sinRespuesta);
  const alcance = basePublicable
    ? proteger({ sinDistribuidas, conDistribuidas: n - sinDistribuidas })
    : null;
  const cobertura = alcance ? { ...alcance, proporcionSinDistribuidas: sinDistribuidas / n } : null;
  const verificado = canal === 'verificado';
  return {
    entorno: 'Ensayo ficticio de una edición. No usar para decidir una convocatoria.',
    corteHorasDesdeInicio: 14 * 24,
    activacion24h: { mirar: activacion(tandas.mirar), imaginar: activacion(tandas.imaginar) },
    altas: proteger(altas),
    estadosAlCorte: proteger(estados),
    primeras168h: {
      entregasYRespuestas: basePublicable ? proteger(acciones) : null,
      primeraRespuesta: publicarPrimera ? proteger(primera) : null,
      discusion: basePublicable ? proteger({ enDiscusion, sinBase: n - enDiscusion }) : null,
      coberturaVerificada: verificado ? cobertura : null,
      coberturaOrientativa: verificado ? null : cobertura,
    },
    limites: [
      'Un valor nulo indica base ausente, protegida o no verificable. No equivale a cero.',
      'Una entrega no prueba lectura. Sólo cuentan sí y no confirmados. Los pases van aparte.',
      'La activación exige atribución voluntaria y temporal. Las sesiones no acreditan personas distintas.',
      verificado
        ? 'Canales separados en la simulación.'
        : 'Cobertura no verificable. Una entrega previa puede ocultar una respuesta posterior desde un enlace. Fuera de Mirar incluye visitas directas.',
      'Las ventanas se miden desde cada alta. El corte excluye de la lectura los retiros, retenciones y reservas.',
    ],
  };
}

export function ensayoFicticio() {
  const ideas: IdeaDeEnsayo[] = [];
  for (let i = 0; i < 20; i++) {
    const sinRespuesta = i < 5;
    ideas.push({
      estado: 'publica',
      horasDesdeAlta: i < 10 ? 400 : 168,
      semana: {
        entregadas: 25,
        opinionesMirar: sinRespuesta ? 0 : 20,
        pasesMirar: sinRespuesta ? 0 : 2,
        opinionesFuera: sinRespuesta ? 0 : 1,
        pasesFuera: 0,
        opinionesPorRegion: sinRespuesta ? [] : i < 10 ? [21] : [10, 11],
        horasHastaRespuesta: sinRespuesta ? null : i < 10 ? 24 : 8,
      },
    });
  }
  for (let i = 0; i < 5; i++) {
    ideas.push({ estado: 'publica', horasDesdeAlta: 167, semana: null });
    for (const estado of ['retirada', 'retenida', 'reservada'] as const)
      ideas.push({ estado, horasDesdeAlta: 200 });
  }
  return informeDeEnsayo(ideas, {
    mirar: { enviadas: 30, activas: 15, atribuible: true },
    imaginar: { enviadas: 30, activas: 10, atribuible: true },
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  process.stdout.write(JSON.stringify(ensayoFicticio(), null, 2) + '\n');
}
