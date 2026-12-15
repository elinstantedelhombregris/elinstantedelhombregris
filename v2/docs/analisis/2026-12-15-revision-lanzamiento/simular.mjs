// Desde v2, con Node 22 y las dependencias del proyecto instaladas.
// node --import tsx docs/analisis/2026-12-15-revision-lanzamiento/simular.mjs
// Sólo usa las funciones puras de la copia local. No lee datos de usuarios.
import { armarTanda } from '../../../packages/civic-core/src/pila/tanda.ts';
import { regionDe } from '../../../packages/civic-core/src/regiones.ts';
import { leerAporte } from '../../../packages/civic-core/src/vision/leer.ts';

const temas = ['salud', 'trabajo', 'movilidad', 'vivienda', 'educación'];
const ensayos = 100;

function simular(
  { autores = 20, modo = 'previos', tope = 10, unaRegion = false, paso = 0.15, rondas = 1 },
  semilla,
) {
  if (modo === 'simultáneo' && rondas !== 1)
    throw new Error('El escenario simultáneo admite una sola tanda por actor.');
  const azar = () => (semilla = (Math.imul(semilla, 1664525) + 1013904223) >>> 0) / 4294967296;
  const iso = (i) => (unaRegion || i % 2 === 0 ? 'AR-M' : 'AR-X');
  const ideas = Array.from({ length: autores }, (_, i) => ({
    id: String(i),
    respuestas: 0,
    publicadaEn: new Date(Math.floor(azar() * 10000000)).toISOString(),
    tema: temas[Math.floor(azar() * temas.length)],
    provinciaIso: iso(i),
    porRegion: {},
    sinRegion: { opiniones: 0, acuerdos: 0 },
    pasos: 0,
    comparaciones: 0,
    primero: 0,
  }));
  const orden = Array.from({ length: 60 }, (_, i) => i);
  for (let i = orden.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }

  const publicadas = modo === 'al llegar' ? [] : ideas;
  const pendientes = [];
  for (const [turno, actor] of orden.entries()) {
    if (modo === 'al llegar' && actor < autores) {
      ideas[actor].publicadaEn = new Date(turno * 1000).toISOString();
      publicadas.push(ideas[actor]);
    }
    const region = regionDe(iso(actor));
    const vistos = new Set([String(actor)]);
    for (let ronda = 0; ronda < rondas; ronda++) {
      const candidatos = publicadas
        .filter((a) => !vistos.has(a.id))
        .map((a) => ({
          ...a,
          opinionesDeMiRegion: a.porRegion[region]?.opiniones ?? 0,
        }));
      // Quien sólo mira declara la provincia después de recibir la primera tanda.
      const provinciaIso = actor < autores || ronda > 0 ? iso(actor) : null;
      const ids = armarTanda(candidatos, { provinciaIso }).slice(0, tope);
      const responder = () => {
        for (const id of ids) {
          vistos.add(id);
          const idea = ideas[Number(id)];
          idea.respuestas++;
          if (azar() < paso) {
            idea.pasos++;
            continue;
          }
          const cuenta = (idea.porRegion[region] ??= { opiniones: 0, acuerdos: 0 });
          cuenta.opiniones++;
          // El sentido de la opinión no modifica la elegibilidad. No se estima apoyo.
          if ((actor + Number(id)) % 3 !== 0) cuenta.acuerdos++;
        }
      };
      if (modo === 'simultáneo') pendientes.push(responder);
      else responder();
    }
  }
  for (const responder of pendientes) responder();
  const resultados = ideas.map(leerAporte);
  return [
    resultados.filter((r) => r.enDiscusion).length,
    resultados.filter((r) => !r.opiniones).length,
    resultados.reduce((n, r) => n + r.opiniones, 0),
  ];
}

const escenarios = [
  ['60 escriben, sin pasos', { autores: 60, paso: 0 }],
  ['60 escriben', { autores: 60 }],
  ['60 escriben, dos tandas', { autores: 60, rondas: 2 }],
  ['20 escriben antes', {}],
  ['20 escriben al llegar', { modo: 'al llegar' }],
  ['20 escriben, hasta seis tarjetas', { tope: 6 }],
  ['20 escriben, todos piden a la vez', { modo: 'simultáneo' }],
  ['60 escriben, todos piden a la vez', { autores: 60, modo: 'simultáneo' }],
  ['20 escriben, una región', { unaRegion: true, paso: 0 }],
];
console.table(
  escenarios.map(([caso, opciones]) => {
    const muestras = Array.from({ length: ensayos }, (_, i) => simular(opciones, i + 1));
    const promedio = (columna) => muestras.reduce((s, fila) => s + fila[columna], 0) / ensayos;
    return {
      caso,
      ideas: opciones.autores ?? 20,
      enDiscusion: promedio(0),
      sinOpinion: promedio(1),
      opiniones: promedio(2),
    };
  }),
);

const borde = leerAporte({
  id: 'ejemplo',
  tema: null,
  publicadaEn: '2026-12-15',
  pasos: 0,
  comparaciones: 0,
  primero: 0,
  porRegion: { Cuyo: { opiniones: 5, acuerdos: 4 }, Centro: { opiniones: 5, acuerdos: 4 } },
  sinRegion: { opiniones: 10, acuerdos: 0 },
});
console.log('Caso de ocho sí sobre veinte', {
  acuerdo: borde.acuerdo,
  une: borde.une,
  divide: borde.divide,
});
