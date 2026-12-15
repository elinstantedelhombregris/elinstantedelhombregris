import { describe, expect, it } from 'vitest';

import { calendario } from '../comun/calendario';

describe('el calendario del recibo', () => {
  const ruta = '/campanas/mi-argentina-ideal/devolucion?edicion=3';
  const ahora = new Date('2026-12-15T23:50:00Z');
  it('usa la fecha local de día completo, la edición y ningún dato personal', () => {
    const archivo = calendario('2027-03-15', ruta, ahora);
    expect(archivo).toContain('DTSTART;VALUE=DATE:20270315');
    expect(archivo).toContain('DTSTAMP:20261215T235000Z');
    expect(archivo?.replaceAll('\r\n ', '')).toContain(ruta);
    expect(archivo).not.toMatch(/ATTENDEE|ORGANIZER|senal|aporte|identificador/i);
  });
  it('rechaza fechas inexistentes y rutas con campos adicionales', () => {
    expect(calendario('2027-02-29', ruta, ahora)).toBeNull();
    expect(calendario('2027-03-15', ruta + '\r\nATTENDEE:otro', ahora)).toBeNull();
  });
});
