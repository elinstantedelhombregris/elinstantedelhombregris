import { PROVINCIAS_CANONICAS } from '@v2/civic-core';
import { describe, expect, it } from 'vitest';

import { armarVision, TOPE_RECIEN } from '../service.js';

import type { CampanaDeVision, ConteoPorRegion, DatosDeVision } from '@v2/db';
import type { ContratoCampana } from '@v2/shared';

const contrato = {
  titulo: 'Mi Argentina ideal',
  fechaDevolucion: '2027-03-15',
  fases: [
    { nombre: 'Recibe aportes', salida: 'Se reciben aportes.', fecha: '2027-02-28' },
    { nombre: 'Lectura', salida: 'Se leen.', fecha: '2027-03-14' },
  ],
} as unknown as ContratoCampana;
const campana: CampanaDeVision = {
  id: 'c1',
  slug: 'mi-argentina-ideal',
  edicion: 1,
  estado: 'abierta',
  contrato,
};

const provincias = PROVINCIAS_CANONICAS.map((p, i) => ({
  id: i + 1,
  nombre: p.name,
  iso: p.isoCode,
}));
const idDe = (iso: string) => provincias.find((p) => p.iso === iso)?.id ?? 0;
const temas = [
  { clave: 'salud', etiqueta: 'Salud' },
  { clave: 'vivienda', etiqueta: 'Vivienda' },
];

function datos(over: Partial<DatosDeVision> = {}): DatosDeVision {
  return {
    aportes: [],
    conteos: [],
    duelos: [],
    personas: [],
    provincias,
    temas,
    propia: { regionDeOpinion: null, isoDeAporte: null, tuyo: null, opiniones: [] },
    ...over,
  };
}
const aporte = (id: string, tema: string | null = 'salud') => ({
  id,
  texto: `Aporte ${id}`,
  provincia: 'Salta',
  tema,
  publicadaEn: '2026-10-01T00:00:00.000Z',
});
const conteo = (
  id: string,
  region: string | null,
  opiniones: number,
  acuerdos: number,
  pasos = 0,
  fueraDeMirar = 0,
): ConteoPorRegion => ({ id, region, opiniones, acuerdos, pasos, fueraDeMirar });

const AHORA = new Date('2026-10-20T12:00:00.000Z');

describe('armarVision', () => {
  it('con la base en cero dice cero en todo y trae las 24 provincias y los temas', () => {
    const v = armarVision(campana, datos(), AHORA);
    expect(v.cifras).toEqual({ personas: 0, opiniones: 0, pasos: 0, provincias: 0 });
    expect(v.enDiscusion).toBe(0);
    expect(v.une).toEqual([]);
    expect(v.provincias).toHaveLength(24);
    expect(v.provincias.every((p) => p.nivel === 0 && p.personas === null)).toBe(true);
    expect(v.regiones.map((r) => r.region)).toEqual([
      'NOA',
      'NEA',
      'Cuyo',
      'Centro',
      'Buenos Aires',
      'Patagonia',
    ]);
    expect(v.temas).toEqual([
      { clave: 'salud', etiqueta: 'Salud', aporte: null },
      { clave: 'vivienda', etiqueta: 'Vivienda', aporte: null },
    ]);
    expect(v.campana).toEqual({
      id: 'c1',
      slug: 'mi-argentina-ideal',
      titulo: 'Mi Argentina ideal',
      edicion: 1,
      recibeHasta: '2027-02-28',
      recibeAportes: true,
      devolucion: '2027-03-15',
    });
    expect(v.tuyo).toBeNull();
    expect(v.miRegion).toBeNull();
    expect(v.calculadaEn).toBe(AHORA.toISOString());
  });

  it('suprime celdas chicas, su luz y los totales que las revelarían', () => {
    const v = armarVision(
      campana,
      datos({
        personas: [
          { provinciaId: idDe('AR-A'), personas: 3 },
          { provinciaId: idDe('AR-Y'), personas: 4 },
          { provinciaId: idDe('AR-B'), personas: 40 },
          { provinciaId: null, personas: 2 },
        ],
      }),
      AHORA,
    );
    const salta = v.provincias.find((p) => p.iso === 'AR-A');
    const bsas = v.provincias.find((p) => p.iso === 'AR-B');
    expect(salta).toMatchObject({ personas: null, nivel: 0, region: 'NOA' });
    expect(bsas?.personas).toBe(40);
    expect(bsas?.nivel).toBeGreaterThanOrEqual(1);
    expect(v.regiones.find((r) => r.region === 'NOA')?.personas).toBeNull();
    expect(v.regiones.find((r) => r.region === 'Cuyo')?.personas).toBeNull();
    expect(v.cifras).toEqual({ personas: null, opiniones: 0, pasos: 0, provincias: 1 });
  });

  it('aplica la regla federal y deja los pasos fuera del denominador', () => {
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('une'), aporte('parte', 'vivienda')],
        conteos: [
          conteo('une', 'NOA', 10, 7, 30),
          conteo('une', 'Buenos Aires', 10, 8),
          conteo('une', null, 2, 1),
          conteo('parte', 'NOA', 10, 5),
          conteo('parte', 'Buenos Aires', 10, 10),
        ],
      }),
      AHORA,
    );
    expect(v.enLectura.map((a) => a.id)).toEqual(['une']);
    const une = v.enLectura[0];
    expect(une?.opiniones).toBe(22);
    expect(une?.pasos).toBe(30);
    expect(une?.acuerdo).toBeCloseTo(16 / 22);
    expect(une?.peor).toBeNull();
    expect(une?.regiones).toEqual([]);
    expect(une?.tema).toEqual({ clave: 'salud', etiqueta: 'Salud' });
    expect(v.divide.map((a) => a.id)).toEqual(['parte']);
    expect(v.temas.find((t) => t.clave === 'salud')?.aporte).toBeNull();
    expect(v.temas.find((t) => t.clave === 'vivienda')?.aporte).toBeNull();
    expect(v.cifras.opiniones).toBe(42);
    expect(v.enDiscusion).toBe(2);
    expect(v.regiones.find((r) => r.region === 'NOA')?.cuentaEn).toBe(2);
  });

  it('un aporte que todavía no entra en la visión no muestra porcentajes', () => {
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('nuevo')],
        conteos: [conteo('nuevo', 'NOA', 12, 3)],
      }),
      AHORA,
    );
    expect(v.recien).toHaveLength(1);
    expect(v.recien[0]).toMatchObject({ id: 'nuevo', opiniones: 12, acuerdo: null, peor: null });
    expect(v.recien[0]?.regiones).toEqual([]);
  });

  it('dice qué parte de las opiniones llegó fuera de Mirar, y cuentan igual (D-168)', () => {
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('a'), aporte('nuevo')],
        conteos: [
          conteo('a', 'NOA', 10, 9, 0, 6),
          conteo('a', 'NEA', 10, 9, 0, 0),
          conteo('a', null, 5, 5, 0, 4),
          conteo('nuevo', 'NOA', 12, 3, 0, 12),
        ],
      }),
      AHORA,
    );
    expect(v.enLectura[0]).toMatchObject({ id: 'a', opiniones: 25, fueraDeMirar: 10 / 25 });
    // Mientras no entra en la visión, ningún porcentaje (D-088).
    expect(v.recien[0]).toMatchObject({ id: 'nuevo', fueraDeMirar: null });
  });

  it('«Lo que recién llega» tiene tope', () => {
    const muchos = Array.from({ length: TOPE_RECIEN + 5 }, (_, i) => aporte(`a${String(i)}`));
    expect(armarVision(campana, datos({ aportes: muchos }), AHORA).recien).toHaveLength(
      TOPE_RECIEN,
    );
  });

  it('pone la opinión propia, lo tuyo y la región de quien mira', () => {
    const tuyo = {
      provincia: 'Mendoza',
      tema: null,
      id: 'mio',
      texto: 'Lo mío',
      opiniones: 3,
      acuerdos: 2,
      pasos: 1,
    };
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('nuevo')],
        propia: {
          regionDeOpinion: null,
          isoDeAporte: 'AR-M',
          tuyo,
          opiniones: [{ id: 'nuevo', valor: 'acuerdo' }],
        },
      }),
      AHORA,
    );
    expect(v.recien[0]?.miOpinion).toBe('acuerdo');
    expect(v.tuyo).toEqual({ ...tuyo, acuerdos: null, opiniones: null, pasos: null });
    expect(v.miRegion).toBe('Cuyo');
    const conOpinion = armarVision(
      campana,
      datos({
        propia: { regionDeOpinion: 'NOA', isoDeAporte: 'AR-M', tuyo: null, opiniones: [] },
      }),
      AHORA,
    );
    expect(conOpinion.miRegion).toBe('NOA');
  });

  it('el piloto no publica rankings ni anuncia consensos', () => {
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('a')],
        conteos: [conteo('a', 'NOA', 20, 18), conteo('a', 'NEA', 20, 18)],
        duelos: [{ id: 'a', comparaciones: 10, primero: 8 }],
      }),
      AHORA,
    );
    expect(v.une).toEqual([]);
    expect(v.primero).toEqual([]);
    expect(v.enLectura[0]).toMatchObject({ id: 'a', acuerdo: null, opiniones: 40 });
  });

  it('20 de 20 desde una sola región por enlaces se leen sin sugerir contraste', () => {
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('a')],
        conteos: [conteo('a', 'NOA', 20, 20, 0, 20)],
      }),
      AHORA,
    );
    expect(v.enDiscusion).toBe(0);
    expect(v.divide).toEqual([]);
    expect(v.enLectura).toEqual([]);
    expect(v.une).toEqual([]);
    expect(v.locales?.[0]).toMatchObject({
      id: 'a',
      acuerdo: 1,
      opiniones: 20,
      fueraDeMirar: 1,
      regiones: [],
    });
  });

  it('8 de 20 es disenso aunque en dos regiones haya 4 de 5 acuerdos', () => {
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('a')],
        conteos: [conteo('a', 'NOA', 5, 4), conteo('a', 'NEA', 5, 4), conteo('a', null, 10, 0)],
      }),
      AHORA,
    );
    expect(v.divide[0]).toMatchObject({ id: 'a', acuerdo: 0.4, opiniones: 20 });
    expect(v.enLectura).toEqual([]);
    expect(v.une).toEqual([]);
  });

  it('protege los recuentos por aporte y los canales con menos de cinco respuestas', () => {
    const v = armarVision(
      campana,
      datos({
        aportes: [aporte('a'), aporte('b')],
        conteos: [
          conteo('a', 'NOA', 10, 7, 8, 1),
          conteo('a', 'NEA', 10, 7),
          conteo('b', null, 1, 1, 2),
        ],
      }),
      AHORA,
    );
    expect(v.enLectura[0]).toMatchObject({ id: 'a', acuerdo: 0.7, fueraDeMirar: null });
    expect(v.recien[0]).toMatchObject({ id: 'b', opiniones: null, pasos: null, acuerdo: null });
    expect(v.cifras).toMatchObject({ opiniones: null, pasos: null });
  });

  it('deja de invitar al terminar el último día de la primera fase en Argentina', () => {
    expect(
      armarVision(campana, datos(), new Date('2027-03-01T02:59:59Z')).campana.recibeAportes,
    ).toBe(true);
    expect(
      armarVision(campana, datos(), new Date('2027-03-01T03:00:00Z')).campana.recibeAportes,
    ).toBe(false);
    expect(
      armarVision({ ...campana, estado: 'cerrada' }, datos(), AHORA).campana.recibeAportes,
    ).toBe(false);
  });
});
