import { fechaCampana } from '../../Campanas/presentacion';

import { EnlaceVer } from './piezas';

import type { VisionCampana } from '@v2/shared';

export function SeguirAfuera({ campana }: Pick<VisionCampana, 'campana'>) {
  const edicion = String(campana.edicion);
  const enlace = `/campanas/${encodeURIComponent(campana.slug)}/devolucion?edicion=${edicion}`;
  return (
    <nav
      aria-label="Seguimiento de la edición"
      className="border-tinta flex flex-col border-t-2 pt-3"
    >
      <EnlaceVer href={enlace} className="text-violeta font-bold">
        Devolución de la campaña · edición {edicion} →
      </EnlaceVer>
      {campana.devolucion ? (
        <p className="text-tinta-75 text-sm">
          Fecha anunciada para la lectura del equipo · {fechaCampana(campana.devolucion)}. Una
          respuesta oficial se acredita por separado.
        </p>
      ) : null}
      <div className="flex flex-wrap gap-x-5">
        <EnlaceVer
          href={`/la-radiografia?${new URLSearchParams({ campana: campana.id, edicion }).toString()}`}
        >
          Mirarlo con lupa →
        </EnlaceVer>
        <EnlaceVer href="/sintesis-nacional">Síntesis nacional →</EnlaceVer>
        <EnlaceVer href="/campanas">Ver campañas →</EnlaceVer>
      </div>
    </nav>
  );
}
