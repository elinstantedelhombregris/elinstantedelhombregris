import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { PROVINCIAS_CANONICAS, regionDe } from '@v2/civic-core';
import { PREGUNTA_MI_ARGENTINA_IDEAL } from '@v2/shared';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { dibujarPapelito } from '../comun/imagen-para-compartir';
import { Ver } from '../Ver';

import type * as Imagen from '../comun/imagen-para-compartir';
import type { AporteEnVision, RegionEnAporte, VisionCampana } from '@v2/shared';

vi.mock('../comun/imagen-para-compartir', async (importar) => {
  const real = await importar<typeof Imagen>();
  return { ...real, dibujarPapelito: vi.fn(() => Promise.resolve()) };
});

const CAMPANA = '3718dc73-9774-4d3b-b23d-8bf290ffec30';
const UNE = '0b7c6a52-3f5e-4f47-9d8a-1c2b3a4d5e6f';
const DIVIDE = '7e1d2c3b-4a59-4687-b6c5-d4e3f2a1b0c9';
const TUYO = '5a4b3c2d-1e0f-4a9b-8c7d-6e5f4a3b2c1d';

const regiones = (valores: Partial<Record<string, number>>): RegionEnAporte[] =>
  ['NOA', 'NEA', 'Cuyo', 'Centro', 'Buenos Aires', 'Patagonia'].map((region) => {
    const v = valores[region];
    return v === undefined
      ? { region, acuerdo: null, cuenta: false }
      : { region, acuerdo: v, cuenta: true };
  });

const aporte = (p: Partial<AporteEnVision> & Pick<AporteEnVision, 'id' | 'texto'>) =>
  ({
    provincia: 'Salta',
    tema: { clave: 'salud', etiqueta: 'Salud' },
    opiniones: 120,
    pasos: 5,
    acuerdo: 0.82,
    peor: 0.71,
    fueraDeMirar: null,
    regiones: regiones({}),
    ...p,
  }) satisfies AporteEnVision;

const TEMAS = [
  'alimento',
  'vivienda',
  'trabajo',
  'cuidado',
  'salud',
  'educación',
  'ambiente',
  'movilidad',
  'seguridad',
  'cultura',
  'democracia',
  'justicia',
  'economía',
];
const etiqueta = (clave: string) => clave.charAt(0).toUpperCase() + clave.slice(1);

const queNosUne = aporte({
  id: UNE,
  texto: 'Que un turno en el hospital no tarde tres meses',
  regiones: regiones({ NOA: 0.9, NEA: 0.8, Cuyo: 0.76, Centro: 0.71, 'Buenos Aires': 0.86 }),
  miOpinion: 'acuerdo',
  fueraDeMirar: 0.35,
});
const queDivide = aporte({
  id: DIVIDE,
  texto: 'Que el tren vuelva a cada pueblo',
  tema: { clave: 'movilidad', etiqueta: 'Movilidad' },
  acuerdo: 0.55,
  peor: 0.4,
  regiones: regiones({ NEA: 0.8, 'Buenos Aires': 0.4 }),
});

function conDatos(): VisionCampana {
  return {
    campana: {
      id: CAMPANA,
      slug: 'mi-argentina-ideal',
      titulo: 'Mi Argentina ideal',
      edicion: 1,
      // Un día suelto, como lo manda la API: es la fecha de la primera fase del contrato (D-158).
      recibeHasta: '2027-02-28',
      recibeAportes: true,
      devolucion: '2027-03-15',
    },
    cifras: { personas: 1234, opiniones: 5678, pasos: 410, provincias: 18 },
    enDiscusion: 40,
    enLectura: [queNosUne],
    une: [queNosUne],
    primero: [{ ...queNosUne, comparaciones: 23, puntaje: 0.72 }],
    divide: [queDivide],
    temas: TEMAS.map((clave) => ({
      clave,
      etiqueta: etiqueta(clave),
      aporte: clave === 'salud' ? queNosUne : null,
    })),
    regiones: [
      { region: 'NOA', personas: 300, cuentaEn: 12 },
      { region: 'NEA', personas: 200, cuentaEn: 9 },
      { region: 'Cuyo', personas: 150, cuentaEn: 8 },
      { region: 'Centro', personas: 250, cuentaEn: 30 },
      { region: 'Buenos Aires', personas: 330, cuentaEn: 40 },
      { region: 'Patagonia', personas: null, cuentaEn: 0 },
    ],
    provincias: PROVINCIAS_CANONICAS.map((p, i) => ({
      id: i + 1,
      nombre: p.name,
      iso: p.isoCode,
      region: regionDe(p.isoCode) ?? 'NOA',
      nivel: p.name === 'Santa Cruz' ? 0 : p.name === 'Tierra del Fuego' ? 1 : 3,
      personas: p.name === 'Santa Cruz' ? 0 : p.name === 'Tierra del Fuego' ? null : 23,
    })),
    recien: [
      aporte({
        id: 'r1',
        texto: 'Que el agua de la canilla se pueda tomar',
        opiniones: null,
        acuerdo: null,
        pasos: null,
      }),
    ],
    tuyo: {
      id: TUYO,
      texto: 'Que mi hija pueda estudiar sin irse',
      provincia: 'Salta',
      tema: { clave: 'educación', etiqueta: 'Educación' },
      opiniones: 41,
      acuerdos: 29,
      pasos: 5,
    },
    miRegion: 'NOA',
    calculadaEn: '2026-10-20T12:00:00-03:00',
  };
}

function enCero(): VisionCampana {
  const v = conDatos();
  return {
    ...v,
    cifras: { personas: 0, opiniones: 0, pasos: 0, provincias: 0 },
    enDiscusion: 0,
    enLectura: [],
    une: [],
    primero: [],
    divide: [],
    temas: v.temas.map((t) => ({ ...t, aporte: null })),
    regiones: v.regiones.map((r) => ({ ...r, personas: 0, cuentaEn: 0 })),
    provincias: v.provincias.map((p) => ({ ...p, nivel: 0, personas: 0 })),
    recien: [],
    tuyo: null,
    miRegion: null,
  };
}

interface Respuesta {
  status: number;
  cuerpo: unknown;
}
const llamadas: string[] = [];
let respuesta: Respuesta;

function responder(r: Respuesta) {
  respuesta = r;
}

beforeEach(() => {
  llamadas.length = 0;
  responder({ status: 200, cuerpo: { data: conDatos() } });
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-10-20T12:00:00-03:00'));
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string) => {
      llamadas.push(url);
      if (url === '/api/v1/pila/estado')
        return Promise.resolve(
          new Response(JSON.stringify({ data: { pausa: false, hayTarjetas: true, demo: true } }), {
            headers: { 'Content-Type': 'application/json' },
          }),
        );
      return Promise.resolve(
        new Response(JSON.stringify(respuesta.cuerpo), {
          status: respuesta.status,
          headers: { 'Content-Type': 'application/json' },
        }),
      );
    }),
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.mocked(dibujarPapelito).mockClear();
});

function montar() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <Ver />
    </QueryClientProvider>,
  );
}

const titulo = (nombre: string) => screen.getByRole('heading', { level: 2, name: nombre });
const seccion = (nombre: string) => {
  const s = titulo(nombre).closest('section');
  if (!s) throw new Error(`falta la sección «${nombre}»`);
  return s;
};
const cifras = () =>
  screen
    .getAllByRole('definition')
    .slice(0, 4)
    .map((d) => d.textContent);

describe('Ver durante el piloto', () => {
  it('pide la edición nacional y dice qué representan las cifras', async () => {
    montar();
    await screen.findByRole('heading', { level: 1, name: 'Qué se dijo hasta ahora' });
    expect(llamadas).toEqual(['/api/v1/vision?campana=mi-argentina-ideal', '/api/v1/pila/estado']);
    expect(await screen.findByText('Demo interactiva.')).toBeInTheDocument();
    const pasos = screen.getByRole('navigation', { name: 'Momentos de Mi Argentina ideal' });
    expect(within(pasos).getByRole('link', { name: /Ver/ })).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(screen.getByText('Mi Argentina ideal · edición 1 · faltan 132 días')).toBeVisible();
    expect(screen.getByText(/No es una encuesta del país/)).toBeVisible();
    expect(screen.getByText(/Una persona puede usar varios/)).toBeVisible();
    expect(screen.getByText(/Corte del/)).toHaveTextContent('hora argentina');
    expect(cifras()).toEqual(['1.234', '5.678', '410', '18 de 24']);
  });

  it('muestra disensos, otras voces y necesidades locales sin podios ni destacados', async () => {
    montar();
    await screen.findByRole('heading', { level: 1 });
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Tu aporte',
      'Donde no coincidimos',
      'Otros aportes en discusión',
      'Aportes sin suficiente cobertura',
      'Cobertura por región',
    ]);
    const disenso = seccion('Donde no coincidimos');
    expect(disenso).toHaveTextContent('Que el tren vuelva a cada pueblo');
    expect(disenso).toHaveTextContent('120 opiniones · 66 a favor · 54 en contra · 5 pases');
    const otros = seccion('Otros aportes en discusión');
    expect(otros).toHaveTextContent('78 en Mirar · 42 fuera de Mirar');
    expect(otros).toHaveTextContent('yo también');
    expect(seccion('Aportes sin suficiente cobertura')).toHaveTextContent(
      'Opiniones sin cifra pública · pases sin cifra pública',
    );
    expect(screen.queryByText(/Lo que nos une|Lo que va primero/)).not.toBeInTheDocument();
    expect(screen.getByText('Compartir un deseo no significa apoyar una solución.')).toBeVisible();
    fireEvent.click(screen.getByText('Cómo se cuenta'));
    expect(screen.getByText(/El origen es aproximado/)).toBeVisible();
  });

  it('distingue un total protegido del cero y separa Mirar de los enlaces', async () => {
    const v = conDatos();
    v.cifras.pasos = null;
    v.locales = [{ ...queNosUne, fueraDeMirar: 1 }];
    v.enLectura = [];
    responder({ status: 200, cuerpo: { data: v } });
    montar();
    await screen.findByRole('heading', { level: 1 });
    expect(cifras()[2]).toBe('—');
    expect(screen.getByText(/El guion protege/)).toBeVisible();
    expect(
      within(seccion('Sin contraste entre regiones')).getByText(
        /Todas quedaron registradas fuera de Mirar/,
      ),
    ).toBeVisible();
  });

  it('el aporte propio se abre a pedido en este dispositivo', async () => {
    montar();
    await screen.findByRole('heading', { level: 1 });
    const propio = within(seccion('Tu aporte'));
    expect(propio.getByText(/29 de 41 opiniones a favor/)).not.toBeVisible();
    fireEvent.click(propio.getByText(/Ver mi aporte/));
    expect(propio.getByText(/29 de 41 opiniones a favor/)).toBeVisible();
    expect(propio.getByText(/Si compartís el navegador/)).toBeVisible();
  });

  it('la región de quien mira tiene su botón para completar, y sólo ella', async () => {
    montar();
    await screen.findByRole('heading', { level: 1 });
    const falta = seccion('Cobertura por región');
    expect(within(falta).getByText('· tu región')).toBeInTheDocument();
    const completar = within(falta).getAllByRole('link', { name: /^Completar los/ });
    expect(completar).toHaveLength(1);
    expect(completar[0]).toHaveTextContent('Completar los del NOA');
    expect(completar[0]).toHaveAttribute('href', '/mi-argentina-ideal/mirar?region=NOA');
    expect(
      within(falta).getByText('Ya cuenta en 12 de los 40 aportes que se están discutiendo.'),
    ).toBeInTheDocument();
    expect(within(falta).getByText('sin cifra pública')).toBeInTheDocument();
  });

  it('sin región conocida, invita a decirla en Mirar y no ofrece completar', async () => {
    responder({ status: 200, cuerpo: { data: { ...conDatos(), miRegion: null } } });
    montar();
    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByRole('link', { name: /^Completar los/ })).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Contá de qué provincia sos en Mirar/ }),
    ).toHaveAttribute('href', '/mi-argentina-ideal/mirar?provincia=elegir');
  });

  it.each([
    ['Donde no coincidimos', DIVIDE],
    ['Otros aportes en discusión', UNE],
    ['Aportes sin suficiente cobertura', 'r1'],
  ])('permite investigar y armar una propuesta desde %s', async (nombre, id) => {
    montar();
    await screen.findByRole('heading', { level: 1 });
    const bloque = within(seccion(nombre));
    fireEvent.click(bloque.getByText('Investigar esto'));
    expect(bloque.getByRole('link', { name: 'Contá cómo está hoy en tu lugar' })).toHaveAttribute(
      'href',
      '/el-mapa?participar=directo#instrumento',
    );
    expect(
      bloque.getByRole('link', { name: 'Armá una propuesta con otras personas' }),
    ).toHaveAttribute('href', `/fichas/nueva?senal=${id}`);
    expect(bloque.getByRole('link', { name: '¿Quién ya lo hace?' })).toHaveAttribute(
      'href',
      '/capacidades',
    );
  });

  it('enlaza la devolución de esa edición por separado de la síntesis nacional', async () => {
    montar();
    await screen.findByRole('heading', { level: 1 });
    expect(screen.getByRole('link', { name: /Devolución de la campaña/ })).toHaveAttribute(
      'href',
      '/campanas/mi-argentina-ideal/devolucion?edicion=1',
    );
    expect(screen.getByRole('link', { name: /Síntesis nacional/ })).toHaveAttribute(
      'href',
      '/sintesis-nacional',
    );
    expect(screen.getByRole('link', { name: /Mirarlo con lupa/ })).toHaveAttribute(
      'href',
      `/la-radiografia?campana=${CAMPANA}&edicion=1`,
    );
    expect(screen.getByText(/Una respuesta oficial se acredita por separado/)).toBeVisible();
  });

  it('solo comparte la pregunta, incluso si una API anterior trae destacados', async () => {
    montar();
    await screen.findByRole('button', { name: 'Compartir la pregunta' });
    await waitFor(() => {
      expect(dibujarPapelito).toHaveBeenCalled();
    });
    expect(vi.mocked(dibujarPapelito).mock.calls[0]?.[1]).toMatchObject({
      texto: PREGUNTA_MI_ARGENTINA_IDEAL,
      pie: 'Participación voluntaria',
    });
  });

  it('tiene 24 provincias accesibles y protege territorios sin cifra pública', async () => {
    montar();
    const mapa = await screen.findByRole('group', { name: /Mapa de la Argentina/ });
    const provincias = within(mapa).getAllByRole('button');
    expect(provincias).toHaveLength(24);
    for (const p of provincias) expect(p).toHaveAttribute('tabindex', '0');
    const santaCruz = within(mapa).getByRole('button', { name: /^Santa Cruz/ });
    expect(santaCruz).toHaveAttribute('stroke-dasharray', '2 2');
    fireEvent.keyDown(santaCruz, { key: 'Enter' });
    const cobertura = within(seccion('Cobertura por región'));
    expect(cobertura.getByRole('status')).toHaveTextContent('sin cifra pública');
    expect(santaCruz).toHaveAttribute('aria-pressed', 'true');
    fireEvent.keyDown(within(mapa).getByRole('button', { name: /^Salta/ }), { key: ' ' });
    expect(cobertura.getByRole('status')).toHaveTextContent('23 navegadores');
  });

  it('con aportes esperando opiniones invita a opinar', async () => {
    const v = enCero();
    v.recien = conDatos().recien;
    responder({ status: 200, cuerpo: { data: v } });
    montar();
    expect(await screen.findByRole('link', { name: /Opinar sobre otras ideas/ })).toHaveAttribute(
      'href',
      '/mi-argentina-ideal/mirar',
    );
    expect(screen.queryByRole('link', { name: /Escribir una idea/ })).not.toBeInTheDocument();
  });

  it('con la campaña recién abierta dice cero y ofrece escribir', async () => {
    responder({ status: 200, cuerpo: { data: enCero() } });
    montar();
    expect(await screen.findByRole('link', { name: /Escribir una idea/ })).toHaveAttribute(
      'href',
      '/mi-argentina-ideal/imaginar',
    );
    expect(cifras()).toEqual(['0', '0', '0', '0 de 24']);
    expect(screen.getByText(/Todavía no hay ideas públicas/)).toBeVisible();
  });

  it.each([true, false])(
    'con recepción cerrada o vencida no invita a participar (API abierta %s)',
    async (recibeAportes) => {
      const v = conDatos();
      v.campana.recibeAportes = recibeAportes;
      if (recibeAportes) vi.setSystemTime(new Date('2027-03-01T03:00:00Z'));
      responder({ status: 200, cuerpo: { data: v } });
      montar();
      await screen.findByRole('heading', { level: 1 });
      expect(screen.queryByRole('navigation', { name: /Momentos/ })).not.toBeInTheDocument();
      expect(
        screen.queryByRole('link', {
          name: /Completar los|Opinar sobre otras ideas|Escribir una idea/,
        }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: /Compartir la pregunta/ }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Devolución de la campaña/ })).toBeVisible();
    },
  );
});

describe('Ver: cuando la visión no llega', () => {
  it('si la campaña no existe, no invita a escribir', async () => {
    responder({
      status: 404,
      cuerpo: { error: { code: 'NOT_FOUND', message: 'No existe esa campaña.' } },
    });
    montar();
    expect(await screen.findByText(/todavía no abrió su primera edición/)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Escribir una idea/ })).not.toBeInTheDocument();
  });

  it('si falla la red, dice qué pasó y deja reintentar', async () => {
    responder({ status: 500, cuerpo: { error: { code: 'X', message: 'falló' } } });
    montar();
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos traer la visión');
    responder({ status: 200, cuerpo: { data: conDatos() } });
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Qué se dijo hasta ahora' }),
    ).toBeInTheDocument();
  });
});
