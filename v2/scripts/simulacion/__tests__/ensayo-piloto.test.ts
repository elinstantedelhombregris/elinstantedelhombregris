import { describe, expect, it } from 'vitest';

import { ensayoFicticio, informeDeEnsayo, type IdeaDeEnsayo } from '../ensayo-piloto.js';

const tanda = { enviadas: 30, activas: 10, atribuible: true };
const tandas = { mirar: tanda, imaginar: tanda };
const semana = {
  entregadas: 10,
  opinionesMirar: 0,
  pasesMirar: 0,
  opinionesFuera: 0,
  pasesFuera: 0,
  opinionesPorRegion: [],
  horasHastaRespuesta: null,
};
const publica = { estado: 'publica', horasDesdeAlta: 168, semana } as const;
const varias = (n: number, idea: IdeaDeEnsayo = publica) => Array.from({ length: n }, () => idea);

describe('Ensayo sin datos personales', () => {
  it('incluye las ideas sin respuesta y separa estados, plazos y entrega de lectura', () => {
    const r = ensayoFicticio();
    expect(r.altas).toEqual({ previas: 10, nuevas: 30 });
    expect(r.estadosAlCorte).toEqual({
      maduras: 20,
      pendientes: 5,
      retiradas: 5,
      retenidas: 5,
      reservadas: 5,
    });
    expect(r.primeras168h.entregasYRespuestas).toEqual({
      entregadas: 500,
      sinResponderEnMirar: 170,
      opinionesMirar: 300,
      pasesMirar: 30,
      opinionesFuera: 15,
      pasesFuera: 0,
    });
    expect(r.primeras168h.primeraRespuesta).toEqual({
      antesDe24h: 10,
      de24a168h: 5,
      sinRespuesta: 5,
    });
    expect(r.primeras168h.discusion).toEqual({ enDiscusion: 10, sinBase: 10 });
    expect(r.primeras168h.coberturaVerificada).toBeNull();
    expect(r.primeras168h.coberturaOrientativa?.proporcionSinDistribuidas).toBe(0.25);
    expect(r.activacion24h.mirar?.proporcion).toBe(0.5);
  });
  it('una tanda sin toques, los pases y las respuestas por enlace no suman opinión distribuida', () => {
    const ideas = [
      ...varias(5),
      ...varias(5, { ...publica, semana: { ...semana, pasesMirar: 10, horasHastaRespuesta: 4 } }),
      ...varias(5, {
        ...publica,
        semana: {
          ...semana,
          opinionesFuera: 20,
          opinionesPorRegion: [10, 10],
          horasHastaRespuesta: 40,
        },
      }),
    ];
    const r = informeDeEnsayo(ideas, tandas, 'verificado').primeras168h;
    expect(r.coberturaVerificada).toEqual({
      sinDistribuidas: 15,
      conDistribuidas: 0,
      proporcionSinDistribuidas: 1,
    });
    expect(r.entregasYRespuestas).toMatchObject({
      entregadas: 150,
      opinionesMirar: 0,
      pasesMirar: 50,
      opinionesFuera: 100,
    });
    expect(r.discusion).toEqual({ enDiscusion: 5, sinBase: 10 });
  });
  it('no devuelve campos ajenos, celdas chicas ni totales para reconstruirlas', () => {
    const otra = {
      ...publica,
      semana: { ...semana, opinionesMirar: 1, horasHastaRespuesta: 2 },
      detalle: 'no-exportar',
    };
    const r = informeDeEnsayo([...varias(9), otra], {
      mirar: { ...tanda, atribuible: false },
      imaginar: { ...tanda, activas: 28 },
    });
    expect(JSON.stringify(r)).not.toMatch(/no-exportar|opinionesPorRegion|horasHastaRespuesta/);
    expect(r.activacion24h).toEqual({ mirar: null, imaginar: null });
    expect(r.primeras168h.entregasYRespuestas).toBeNull();
    expect(r.primeras168h.coberturaOrientativa).toBeNull();
    expect(r.primeras168h.primeraRespuesta).toBeNull();
    expect(informeDeEnsayo(varias(4), tandas).estadosAlCorte).toBeNull();
  });
  it('sin ideas maduras no divide por cero. No acepta huecos ni datos incompatibles', () => {
    expect(informeDeEnsayo([], tandas).primeras168h.coberturaOrientativa).toBeNull();
    expect(() => informeDeEnsayo([{ ...publica, semana: null }], tandas)).toThrow(/idea madura/);
    expect(() =>
      informeDeEnsayo(
        [{ ...publica, semana: { ...semana, opinionesMirar: 11, horasHastaRespuesta: 1 } }],
        tandas,
      ),
    ).toThrow(/no cierra/);
    expect(() =>
      informeDeEnsayo(
        [{ ...publica, semana: { ...semana, opinionesMirar: 5, horasHastaRespuesta: 168 } }],
        tandas,
      ),
    ).toThrow(/no cierra/);
    expect(() => informeDeEnsayo([], { ...tandas, mirar: { ...tanda, activas: 31 } })).toThrow(
      /no cierra/,
    );
  });
});
