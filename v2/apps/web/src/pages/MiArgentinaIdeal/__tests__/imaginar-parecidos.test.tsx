import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Parecidos } from '../imaginar/Parecidos';

import type { AporteParecido } from '@v2/shared';
import type * as ApiModulo from '~/lib/api';

import { ApiError } from '~/lib/api';

const m = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
}));
vi.mock('~/lib/api', async (importar) => {
  const real = await importar<typeof ApiModulo>();
  return { ...real, api: { get: m.get, post: m.post, put: m.put, patch: vi.fn(), del: vi.fn() } };
});

const PARECIDOS: AporteParecido[] = [
  {
    id: 'a1f6b0b2-1c2d-4e3f-8a9b-0c1d2e3f4a01',
    texto: 'Que el hospital atienda de noche',
    provincia: 'Salta',
  },
  {
    id: 'a1f6b0b2-1c2d-4e3f-8a9b-0c1d2e3f4a02',
    texto: 'Turnos sin esperar meses',
    provincia: null,
  },
  {
    id: 'a1f6b0b2-1c2d-4e3f-8a9b-0c1d2e3f4a03',
    texto: 'Una salita en cada barrio',
    provincia: 'Córdoba',
  },
  {
    id: 'a1f6b0b2-1c2d-4e3f-8a9b-0c1d2e3f4a04',
    texto: 'Guardias con pediatras',
    provincia: 'Jujuy',
  },
];

function montar(texto: string, provinciaId: number | null = null) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <Parecidos texto={texto} provinciaId={provinciaId} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  m.get.mockImplementation(() => Promise.resolve({ csrfToken: 'token-de-prueba', temas: [] }));
  m.post.mockImplementation(() => Promise.resolve(PARECIDOS));
  m.put.mockImplementation(() => Promise.resolve({ coinciden: 2, regionCompleta: null }));
});

describe('Parecidos', () => {
  it('sólo al buscar muestra hasta tres y «Me sumo» registra acuerdo con el texto visto', async () => {
    montar('que el turno en el hospital no tarde', 66);
    const buscar = screen.getByRole('button', { name: 'Buscar aportes parecidos' });
    expect(buscar).toHaveAccessibleDescription(/enviamos esta frase al servidor/);
    expect(m.post).not.toHaveBeenCalled();
    fireEvent.click(buscar);
    expect(
      await screen.findByRole(
        'heading',
        { name: 'Otras personas imaginan algo parecido' },
        { timeout: 2000 },
      ),
    ).toBeInTheDocument();
    expect(m.post).toHaveBeenCalledWith(
      '/api/v1/vision/parecidos',
      { texto: 'que el turno en el hospital no tarde' },
      { csrfToken: 'token-de-prueba' },
    );
    expect(screen.getByText(/Se parecen en las palabras/)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Me sumo' })).toHaveLength(3);
    expect(screen.queryByText('«Guardias con pediatras»')).not.toBeInTheDocument();
    expect(screen.getByText('Alguien de Salta imagina')).toBeInTheDocument();
    expect(screen.getByText('Alguien de la Argentina imagina')).toBeInTheDocument();

    const [primero] = screen.getAllByRole('button', { name: 'Me sumo' });
    if (!primero) throw new Error('falta el botón');
    fireEvent.click(primero);
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Te sumaste');
    });
    expect(m.put).toHaveBeenCalledWith(
      '/api/v1/pila/opiniones/a1f6b0b2-1c2d-4e3f-8a9b-0c1d2e3f4a01',
      { valor: 'acuerdo', provinciaId: 66, textoVisto: 'Que el hospital atienda de noche' },
      { csrfToken: 'token-de-prueba' },
    );
    expect(screen.getAllByRole('button', { name: 'Me sumo' })).toHaveLength(2);
  });

  it('con pocas letras no pregunta nada', () => {
    montar('que haya');
    expect(screen.queryByRole('button', { name: 'Buscar aportes parecidos' })).toBeNull();
    expect(m.post).not.toHaveBeenCalled();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('distingue un error de una búsqueda sin resultados y permite reintentar', async () => {
    m.post.mockRejectedValueOnce(new Error('caída')).mockResolvedValueOnce([]);
    montar('que el turno en el hospital no tarde');
    const buscar = screen.getByRole('button', { name: 'Buscar aportes parecidos' });
    fireEvent.click(buscar);
    expect(await screen.findByText(/No pudimos buscar/)).toBeInTheDocument();
    expect(m.post).toHaveBeenCalledTimes(1);
    fireEvent.click(buscar);
    expect(await screen.findByText(/No encontramos aportes parecidos/)).toBeInTheDocument();
    expect(m.post).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('si el aporte cambió no repite el acuerdo ni busca sin permiso', async () => {
    m.put.mockRejectedValueOnce(new ApiError(404, 'NO_ESTA', 'Ya no está.'));
    montar('que el turno en el hospital no tarde');
    const buscar = screen.getByRole('button', { name: 'Buscar aportes parecidos' });
    fireEvent.click(buscar);
    const [primero] = await screen.findAllByRole('button', { name: 'Me sumo' });
    if (!primero) throw new Error('falta el botón');
    fireEvent.click(primero);
    expect(await screen.findByRole('alert')).toHaveTextContent('No se guardó tu respuesta.');
    expect(screen.queryByRole('button', { name: 'Me sumo' })).toBeNull();
    expect(m.post).toHaveBeenCalledTimes(1);
    fireEvent.click(buscar);
    expect(await screen.findAllByRole('button', { name: 'Me sumo' })).toHaveLength(3);
    expect(m.put).toHaveBeenCalledTimes(1);
  });

  it('si sumarse falla lo dice y deja volver a intentar', async () => {
    m.put.mockImplementationOnce(() => Promise.reject(new Error('caída')));
    montar('que el turno en el hospital no tarde');
    fireEvent.click(screen.getByRole('button', { name: 'Buscar aportes parecidos' }));
    const [primero] = await screen.findAllByRole('button', { name: 'Me sumo' }, { timeout: 2000 });
    if (!primero) throw new Error('falta el botón');
    fireEvent.click(primero);
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos sumarte');
    fireEvent.click(primero);
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Te sumaste');
    });
  });
});
