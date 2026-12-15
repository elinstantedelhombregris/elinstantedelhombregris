import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getConfig, resetConfig } from '../config.js';

describe('Mi Argentina ideal en demostración', () => {
  beforeEach(() => {
    vi.stubEnv('DATABASE_URL', 'postgresql://postgres@127.0.0.1:1/descartable');
    vi.stubEnv('JWT_SECRET', 'x'.repeat(32));
    vi.stubEnv('SESSION_SECRET', 'y'.repeat(32));
    vi.stubEnv('VERCEL', undefined);
    vi.stubEnv('MI_ARGENTINA_DEMO', undefined);
    resetConfig();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    resetConfig();
  });
  it('en desarrollo la demo es opcional', () => {
    vi.stubEnv('NODE_ENV', 'development');
    expect(getConfig().miArgentinaDemo).toBe(false);
    vi.stubEnv('MI_ARGENTINA_DEMO', '1');
    resetConfig();
    expect(getConfig().miArgentinaDemo).toBe(true);
  });
  it('en Vercel la demo viene activada, aun sin NODE_ENV de producción', () => {
    vi.stubEnv('VERCEL', '1');
    expect(getConfig().miArgentinaDemo).toBe(true);
  });
  it.each([undefined, '  ', 'invalido', '1'])('en producción %s conserva la demo', (valor) => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('MI_ARGENTINA_DEMO', valor);
    expect(getConfig().miArgentinaDemo).toBe(true);
  });
  it('permite abrir por decisión explícita', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('MI_ARGENTINA_DEMO', '0');
    expect(getConfig().miArgentinaDemo).toBe(false);
  });
});
