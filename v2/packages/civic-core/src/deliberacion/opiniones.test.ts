import { describe, expect, it } from 'vitest';

import { analizarOpiniones, type RespuestaParaAnalisis } from './opiniones';
const matriz = (funcion: (p: number, f: number) => RespuestaParaAnalisis['valor'], n = 12) =>
  Array.from({ length: n }, (_, p) =>
    Array.from({ length: 4 }, (_, f) => ({
      participante: `p${p}`,
      afirmacion: `f${f}`,
      valor: funcion(p, f),
    })),
  ).flat();
describe('Respuestas explícitas y estructura exploratoria', () => {
  it('la exposición sin respuesta no se imputa como acuerdo ni permite formar grupos', () => {
    const a = analizarOpiniones(matriz(() => null));
    expect(a.estado).toBe('insuficiente');
    expect(a.incluidos).toBe(0);
    expect(a.grupos).toEqual([]);
  });
  it('todos de acuerdo o todos pasan no inventa divisiones', () => {
    expect(analizarOpiniones(matriz(() => 'acuerdo')).estado).toBe('sin_estructura');
    expect(analizarOpiniones(matriz(() => 'paso')).estado).toBe('insuficiente');
  });
  it('seis cuentas que sólo pasan y seis que acuerdan no fabrican dos grupos', () => {
    const a = analizarOpiniones(matriz((i) => (i < 6 ? 'acuerdo' : 'paso')));
    expect(a.incluidos).toBe(6);
    expect(a.grupos).toEqual([]);
    expect(a.condiciones).toEqual([]);
  });
  it('conserva condiciones comunes y diferencias, sin devolver identidad individual', () => {
    const a = analizarOpiniones(
      matriz((p, f) => (f === 0 ? 'acuerdo' : p < 6 ? 'acuerdo' : 'desacuerdo')),
    );
    expect(a.estado).toBe('exploratorio');
    expect(a.grupos.map((g) => g.cuentas)).toEqual([6, 6]);
    expect(a.grupos.map((g) => g.nombre)).toEqual(['Grupo A', 'Grupo B']);
    const comun = a.condiciones.find((x) => x.afirmacion === 'f0');
    if (!comun) throw new Error('Falta condición común');
    expect(comun.apoyo).toBeGreaterThan(0.7);
    expect(comun.grupos.map((g) => g.acuerdos)).toEqual([6, 6]);
    expect(comun.grupos.map((g) => g.nombre)).toEqual(['Grupo A', 'Grupo B']);
    expect(JSON.stringify(a)).not.toContain('p0');
  });
  it('los pases y las ausencias quedan fuera del denominador', () => {
    const a = analizarOpiniones(
      matriz((p, f) => {
        if (f !== 0) return p < 10 ? 'acuerdo' : 'desacuerdo';
        if (p < 5) return 'paso';
        if (p >= 15) return null;
        return 'acuerdo';
      }, 20),
    );
    expect(a.estado).toBe('exploratorio');
    const g = a.condiciones.find((x) => x.afirmacion === 'f0')?.grupos ?? [];
    expect(g.reduce((s, x) => s + (x.respuestas ?? 0), 0)).toBe(10);
    expect(g.reduce((s, x) => s + (x.acuerdos ?? 0), 0)).toBe(10);
  });

  it.each(['paso', 'desacuerdo', null] as const)(
    'evita deducir una sola respuesta o ausencia (%s) por resta',
    (valor) => {
      const a = analizarOpiniones(
        matriz((p, f) =>
          f === 0 ? (p === 0 ? valor : 'acuerdo') : p < 6 ? 'acuerdo' : 'desacuerdo',
        ),
      );
      const c = a.condiciones.find((x) => x.afirmacion === 'f0');
      expect(c?.apoyo).toBeNull();
      expect(c?.grupos.every((g) => g.respuestas === null && g.acuerdos === null)).toBe(true);
    },
  );

  it('el orden de llegada no cambia el resultado y conjuntos grandes quedan declarados', () => {
    const m = matriz((p, f) => (f === 0 ? 'acuerdo' : p < 6 ? 'acuerdo' : 'desacuerdo'));
    expect(analizarOpiniones(m)).toEqual(analizarOpiniones([...m].reverse()));
    expect(
      analizarOpiniones(
        Array.from({ length: 401 }, (_, p) => ({
          participante: String(p),
          afirmacion: 'a',
          valor: 'acuerdo' as const,
        })),
      ).motivo,
    ).toContain('desacoplado');
  });
});
