// Un evento de día completo, sin texto del aporte, nombre, ubicación ni cookies.
export function calendario(fecha: string, ruta: string, ahora: Date) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
    !/^\/campanas\/[a-z0-9-]+\/devolucion\?edicion=\d+$/.test(ruta)
  )
    return null;
  const dia = new Date(fecha + 'T00:00:00Z');
  if (!Number.isFinite(dia.getTime()) || dia.toISOString().slice(0, 10) !== fecha) return null;
  const url = new URL(ruta, window.location.origin);
  const sello = ahora
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
  const slug = url.pathname.split('/')[2];
  const edicion = url.searchParams.get('edicion');
  if (!slug || !edicion) return null;
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BASTA//Campanas//ES',
    'BEGIN:VEVENT',
    `UID:${slug}-${edicion}@${url.hostname}`,
    `DTSTAMP:${sello}`,
    `DTSTART;VALUE=DATE:${fecha.replaceAll('-', '')}`,
    'SUMMARY:Devolución de la campaña de ¡BASTA!',
    `URL:${url.href}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ];
  return lineas.map((l) => l.replace(/(.{70})(?=.)/g, '$1\r\n ')).join('\r\n');
}
