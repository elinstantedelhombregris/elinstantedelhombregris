/** Lectura descriptiva del piloto. La supresión se aplica antes de servir la API. */
import {
  esRegion,
  leerVision,
  nivelDeLuzPorHabitante,
  PROVINCIAS_CANONICAS,
  PROVINCIAS_REF,
  REGIONES,
  REGLAS_DE_VISION,
  regionDe,
  type ConteoDeAporte,
  type ConteoRegional,
  type LecturaDeAporte,
  type Region,
} from '@v2/civic-core';
import { diaArgentino, recibeAportes } from '@v2/shared';

import type { CampanaDeVision, DatosDeVision } from '@v2/db';
import type {
  AporteEnVision,
  ProvinciaEnVision,
  RegionEnVision,
  ValorDeOpinion,
  VisionCampana,
} from '@v2/shared';

/** Debajo de esto, una cantidad de personas no se muestra (D-088). */
export const MINIMO_PERSONAS = 5;
/** «Lo que recién llega»: los que todavía no entran, en orden de publicación inverso. */
export const TOPE_RECIEN = 10;

const ISO_POR_NOMBRE = new Map(PROVINCIAS_CANONICAS.map((p) => [p.name, p.isoCode] as const));

const chico = (n: number) => n > 0 && n < MINIMO_PERSONAS;
const suprimir = (n: number) => (chico(n) ? null : n);

// Si una sola celda quedó oculta, el total exacto permitiría recuperarla por resta.
function totalProtegido(valores: number[]): number | null {
  if (valores.some(chico)) return null;
  return valores.reduce((s, n) => s + n, 0);
}

function parPublicable(n: number, parte: number): boolean {
  return n >= MINIMO_PERSONAS && !chico(parte) && !chico(n - parte);
}

/** La luz de una provincia, calculada sobre el número ya suprimido. */
function nivelDeProvincia(personas: number, nombre: string): number {
  if (personas < MINIMO_PERSONAS) return 0;
  const ref = PROVINCIAS_REF[nombre];
  return ref ? nivelDeLuzPorHabitante(personas, ref.pob * 1000) : 1;
}

/** Los conteos crudos del repositorio, con la forma que leen las reglas. */
function conteosDeAportes(datos: DatosDeVision): ConteoDeAporte[] {
  const porRegion = new Map<string, Partial<Record<Region, ConteoRegional>>>();
  const sinRegion = new Map<string, ConteoRegional>();
  const pasos = new Map<string, number>();
  const fuera = new Map<string, number>();
  for (const c of datos.conteos) {
    pasos.set(c.id, (pasos.get(c.id) ?? 0) + c.pasos);
    fuera.set(c.id, (fuera.get(c.id) ?? 0) + c.fueraDeMirar);
    const conteo = { opiniones: c.opiniones, acuerdos: c.acuerdos };
    if (esRegion(c.region)) {
      const regiones = porRegion.get(c.id) ?? {};
      regiones[c.region] = conteo;
      porRegion.set(c.id, regiones);
    } else {
      const previo = sinRegion.get(c.id) ?? { opiniones: 0, acuerdos: 0 };
      sinRegion.set(c.id, {
        opiniones: previo.opiniones + conteo.opiniones,
        acuerdos: previo.acuerdos + conteo.acuerdos,
      });
    }
  }
  const duelos = new Map(datos.duelos.map((d) => [d.id, d] as const));
  return datos.aportes.map((a) => ({
    id: a.id,
    tema: a.tema,
    publicadaEn: a.publicadaEn,
    porRegion: porRegion.get(a.id) ?? {},
    sinRegion: sinRegion.get(a.id) ?? { opiniones: 0, acuerdos: 0 },
    pasos: pasos.get(a.id) ?? 0,
    fueraDeMirar: fuera.get(a.id) ?? 0,
    comparaciones: duelos.get(a.id)?.comparaciones ?? 0,
    primero: duelos.get(a.id)?.primero ?? 0,
  }));
}

function provinciasYRegiones(
  datos: DatosDeVision,
  cuentaPorRegion: Readonly<Record<Region, number>>,
): { provincias: ProvinciaEnVision[]; regiones: RegionEnVision[]; conAlguien: number } {
  const personas = new Map(datos.personas.map((p) => [p.provinciaId, p.personas] as const));
  const enRegion = new Map<Region, number[]>();
  const provincias: ProvinciaEnVision[] = [];
  for (const p of datos.provincias) {
    const iso = p.iso ?? ISO_POR_NOMBRE.get(p.nombre) ?? null;
    const region = regionDe(iso);
    if (iso === null || region === null) continue;
    const n = personas.get(p.id) ?? 0;
    enRegion.set(region, [...(enRegion.get(region) ?? []), n]);
    provincias.push({
      id: p.id,
      nombre: p.nombre,
      iso,
      region,
      nivel: nivelDeProvincia(n, p.nombre),
      personas: n >= MINIMO_PERSONAS ? n : null,
    });
  }
  const regiones = REGIONES.map((region): RegionEnVision => {
    const total = totalProtegido(enRegion.get(region) ?? []);
    return { region, personas: total === 0 ? null : total, cuentaEn: cuentaPorRegion[region] };
  });
  const conAlguien = provincias.filter((p) => p.nivel > 0).length;
  return { provincias, regiones, conAlguien };
}

export function armarVision(
  campana: CampanaDeVision,
  datos: DatosDeVision,
  ahora: Date,
): VisionCampana {
  const conteos = conteosDeAportes(datos);
  const vision = leerVision(conteos);
  const temas = new Map(datos.temas.map((t) => [t.clave, t] as const));
  const aportes = new Map(datos.aportes.map((a) => [a.id, a] as const));
  const misOpiniones = new Map<string, ValorDeOpinion>(
    datos.propia.opiniones.map((o) => [o.id, o.valor] as const),
  );

  const enVision = (id: string): AporteEnVision | null => {
    const a = aportes.get(id);
    const l: LecturaDeAporte | undefined = vision.lecturas.get(id);
    if (!a || !l) return null;
    const conBase = l.opiniones >= REGLAS_DE_VISION.MINIMO_OPINIONES;
    const tema = a.tema === null ? undefined : temas.get(a.tema);
    return {
      id,
      texto: a.texto,
      provincia: a.provincia,
      tema: tema ? { clave: tema.clave, etiqueta: tema.etiqueta } : null,
      opiniones: suprimir(l.opiniones),
      pasos: suprimir(l.pasos),
      acuerdo: conBase && parPublicable(l.opiniones, l.acuerdos) ? l.acuerdo : null,
      // No se publica la matriz local por aporte ni sus extremos durante el piloto.
      peor: null,
      fueraDeMirar:
        conBase && parPublicable(l.opiniones, l.fueraDeMirar) ? l.fueraDeMirar / l.opiniones : null,
      regiones: [],
      miOpinion: misOpiniones.get(id) ?? null,
    };
  };
  const lista = (ids: readonly string[]): AporteEnVision[] =>
    ids.flatMap((id) => {
      const a = enVision(id);
      return a ? [a] : [];
    });
  // Evitar revelar por el orden quién tuvo más apoyo o cuántos respondieron a un grupo pequeño.
  const recientes = [...datos.aportes].sort(
    (a, b) => b.publicadaEn.localeCompare(a.publicadaEn) || a.id.localeCompare(b.id),
  );
  const conBase: string[] = [],
    diferencias: string[] = [],
    locales: string[] = [],
    esperando: string[] = [];
  for (const a of recientes) {
    const l = vision.lecturas.get(a.id);
    if (!l || l.opiniones < REGLAS_DE_VISION.MINIMO_OPINIONES) esperando.push(a.id);
    else if (!l.enDiscusion) locales.push(a.id);
    else if (l.divide && parPublicable(l.opiniones, l.acuerdos)) diferencias.push(a.id);
    else conBase.push(a.id);
  }
  const propio = datos.propia.tuyo;
  const tuyo = propio && {
    ...propio,
    opiniones: suprimir(propio.opiniones),
    acuerdos: parPublicable(propio.opiniones, propio.acuerdos) ? propio.acuerdos : null,
    pasos: suprimir(propio.pasos),
  };

  const { provincias, regiones, conAlguien } = provinciasYRegiones(datos, vision.cuentaPorRegion);
  const regionPropia = datos.propia.regionDeOpinion;
  const fases = campana.contrato.fases;

  return {
    campana: {
      id: campana.id,
      slug: campana.slug,
      titulo: campana.contrato.titulo,
      edicion: campana.edicion,
      recibeHasta: fases[0]?.fecha ?? campana.contrato.fechaDevolucion,
      recibeAportes: recibeAportes(campana, diaArgentino(ahora)),
      devolucion: campana.contrato.fechaDevolucion,
    },
    cifras: {
      personas: totalProtegido(datos.personas.map((p) => p.personas)),
      opiniones: totalProtegido([...vision.lecturas.values()].map((l) => l.opiniones)),
      pasos: totalProtegido([...vision.lecturas.values()].map((l) => l.pasos)),
      provincias: conAlguien,
    },
    enDiscusion: vision.enDiscusion,
    enLectura: lista(conBase),
    locales: lista(locales),
    // Clientes viejos no deben volver a armar una placa de consenso ni un podio.
    une: [],
    primero: [],
    divide: lista(diferencias),
    temas: datos.temas.map((t) => ({ clave: t.clave, etiqueta: t.etiqueta, aporte: null })),
    regiones,
    provincias,
    recien: lista(esperando.slice(0, TOPE_RECIEN)),
    tuyo,
    miRegion: esRegion(regionPropia) ? regionPropia : regionDe(datos.propia.isoDeAporte),
    calculadaEn: ahora.toISOString(),
  };
}
