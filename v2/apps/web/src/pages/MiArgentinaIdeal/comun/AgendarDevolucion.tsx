import { calendario } from './calendario';

export function AgendarDevolucion({ fecha, ruta }: { fecha: string; ruta: string }) {
  function guardar() {
    const contenido = calendario(fecha, ruta, new Date());
    if (!contenido) return;
    const descarga = document.createElement('a');
    const url = URL.createObjectURL(new Blob([contenido], { type: 'text/calendar;charset=utf-8' }));
    descarga.href = url;
    descarga.download = 'devolucion.ics';
    descarga.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }
  return (
    <button type="button" onClick={guardar} className="text-violeta min-h-11 text-left underline">
      Agendar la devolución
    </button>
  );
}
