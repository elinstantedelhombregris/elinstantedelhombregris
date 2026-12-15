import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { MirarDemo } from '../MirarDemo';

const boton = (name: string | RegExp) => screen.getByRole('button', { name });
const elegir = (name: string | RegExp) => fireEvent.click(boton(name));
const titulo = () => screen.getByRole('heading', { level: 1 });
const totales = () => screen.getAllByRole('definition').map((d) => d.textContent);

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Mirar en la demostración pública', () => {
  it('separa los ejemplos del mapa y descarta las respuestas al salir', () => {
    const red = vi.fn();
    vi.stubGlobal('fetch', red);
    const guardar = vi.spyOn(Storage.prototype, 'setItem');
    const { unmount } = render(<MirarDemo />);
    expect(titulo()).toHaveFocus();
    expect(screen.getByRole('link', { name: /Mirar/ })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('article')).toHaveTextContent('Ejemplo ficticio');
    expect(screen.queryByText(/Alguien de/)).not.toBeInTheDocument();
    expect(screen.getByText('1 de 3')).toBeVisible();
    expect(screen.getByText(/último colectivo pase más tarde/)).toBeVisible();
    expect(
      within(screen.getByRole('group', { name: 'Tu respuesta' })).getAllByRole('button'),
    ).toHaveLength(3);
    elegir('Yo también');
    expect(screen.getByText(/terminar mi turno/)).toBeVisible();
    elegir('Yo no');
    expect(screen.getByText(/volver a casa sin quedarnos a pie/)).toBeVisible();
    elegir('Paso');
    expect(titulo()).toHaveTextContent('Tus respuestas de prueba');
    expect(totales()).toEqual(['1', '1', '1']);
    expect(screen.getByText(/No se envían al mapa/)).toBeVisible();
    expect(screen.getByText(/horario publicado del último colectivo/)).toBeVisible();
    expect(screen.getByRole('link', { name: 'Escribir una idea de prueba' })).toHaveAttribute(
      'href',
      '/mi-argentina-ideal/imaginar',
    );
    expect(screen.getByRole('link', { name: 'Ver los aportes reales' })).toHaveAttribute(
      'href',
      '/mi-argentina-ideal',
    );
    unmount();
    render(<MirarDemo />);
    expect(screen.getByText('1 de 3')).toBeVisible();
    expect(boton('Yo también')).toHaveAttribute('aria-pressed', 'false');
    expect(red).not.toHaveBeenCalled();
    expect(guardar).not.toHaveBeenCalled();
  });
  it('permite revisar, corregir sin duplicar y reiniciar al terminar', () => {
    render(<MirarDemo />);
    elegir('Paso');
    elegir('Yo no');
    elegir('Yo también');
    elegir(/Volver al ejemplo anterior/);
    expect(boton('Yo también')).toHaveAttribute('aria-pressed', 'true');
    elegir(/Volver al ejemplo anterior/);
    expect(boton('Yo no')).toHaveAttribute('aria-pressed', 'true');
    elegir('Paso');
    expect(boton('Yo también')).toHaveAttribute('aria-pressed', 'true');
    elegir('Paso');
    expect(totales()).toEqual(['0', '3', '0']);
    elegir('Volver a empezar');
    expect(screen.getByText('1 de 3')).toBeVisible();
    expect(boton('Paso')).toHaveAttribute('aria-pressed', 'false');
  });
  it('responde con las flechas, conserva el foco e ignora combinaciones y repeticiones', () => {
    render(<MirarDemo />);
    fireEvent.keyDown(titulo(), { key: 'ArrowLeft', altKey: true });
    fireEvent.keyDown(titulo(), { key: 'ArrowDown', repeat: true });
    expect(screen.getByText('1 de 3')).toBeVisible();
    fireEvent.keyDown(titulo(), { key: 'ArrowRight' });
    expect(screen.getByText('2 de 3')).toBeVisible();
    expect(boton('Yo también')).toHaveAttribute('aria-keyshortcuts', 'ArrowRight');
    boton('Paso').focus();
    fireEvent.keyDown(boton('Paso'), { key: 'ArrowDown' });
    expect(titulo()).toHaveFocus();
    expect(screen.getByText('3 de 3')).toBeVisible();
    fireEvent.keyDown(titulo(), { key: 'ArrowLeft' });
    expect(totales()).toEqual(['1', '1', '1']);
    fireEvent.keyDown(titulo(), { key: 'ArrowRight' });
    expect(totales()).toEqual(['1', '1', '1']);
  });
});
