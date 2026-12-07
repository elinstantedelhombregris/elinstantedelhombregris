import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Espejo } from './Espejo';

function camara(resultado: 'ok' | 'negada') {
  const stop = vi.fn();
  const stream = { getTracks: () => [{ stop }] } as unknown as MediaStream;
  const getUserMedia = vi.fn(() =>
    resultado === 'ok'
      ? Promise.resolve(stream)
      : Promise.reject(new DOMException('Permiso denegado', 'NotAllowedError')),
  );
  Object.defineProperty(navigator, 'mediaDevices', {
    configurable: true,
    value: { getUserMedia },
  });
  return { stop, getUserMedia };
}

async function mirarse() {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Mirate al espejo' }));
    await Promise.resolve();
  });
}

// jsdom solo acepta un MediaStream real en `srcObject`; acá alcanza con guardarlo.
const srcObject = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'srcObject');
beforeEach(() => {
  Object.defineProperty(HTMLMediaElement.prototype, 'srcObject', {
    configurable: true,
    get(this: { _src?: unknown }) {
      return this._src ?? null;
    },
    set(this: { _src?: unknown }, value: unknown) {
      this._src = value;
    },
  });
});

afterEach(() => {
  if (srcObject) Object.defineProperty(HTMLMediaElement.prototype, 'srcObject', srcObject);
  Reflect.deleteProperty(navigator, 'mediaDevices');
  vi.restoreAllMocks();
});

describe('Espejo', () => {
  it('no abre la cámara hasta que la persona lo pide', () => {
    const { getUserMedia } = camara('ok');
    render(<Espejo />);
    expect(getUserMedia).not.toHaveBeenCalled();
    expect(screen.getByText(/no se graba ni se envía/)).toBeVisible();
  });

  it('muestra el reflejo, sin audio, y lo apaga cortando la cámara', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const { stop, getUserMedia } = camara('ok');
    render(<Espejo />);
    await mirarse();
    expect(getUserMedia).toHaveBeenCalledWith(expect.objectContaining({ audio: false }));
    expect(screen.getByLabelText('Tu reflejo, en gris.')).toBeInTheDocument();
    expect(screen.getByText('Ese sos vos. Ahora leé la frase.')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Apagar el espejo' }));
    expect(stop).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Mirate al espejo' })).toBeVisible();
  });

  it('corta la cámara al cerrar la bienvenida', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const { stop } = camara('ok');
    const { unmount } = render(<Espejo />);
    await mirarse();
    unmount();
    expect(stop).toHaveBeenCalledOnce();
  });

  it('si la persona niega el permiso, lo dice y deja volver a intentar', async () => {
    camara('negada');
    render(<Espejo />);
    await mirarse();
    expect(screen.getByRole('status')).toHaveTextContent(/No pudimos abrir la cámara/);
    expect(screen.getByRole('button', { name: 'Mirate al espejo' })).toBeEnabled();
  });

  it('sin cámara en el navegador no ofrece el botón', () => {
    render(<Espejo />);
    expect(screen.queryByRole('button', { name: 'Mirate al espejo' })).not.toBeInTheDocument();
    expect(screen.getByText(/Este navegador no abre la cámara/)).toBeVisible();
  });
});
