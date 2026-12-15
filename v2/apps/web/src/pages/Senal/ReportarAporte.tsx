import { MOTIVOS_DE_REPORTE } from '@v2/shared';
import { useState } from 'react';

import type { MotivoDeReporte } from '@v2/shared';

import { BotonAccion } from '~/components/participacion/Elementos';
import { CORREO_REPORTES } from '~/lib/contacto';
import { useReportar } from '~/lib/queries/pila';
import { TEXTO_DEL_MOTIVO } from '~/pages/MiArgentinaIdeal/mirar/motivos';

export function ReportarAporte({ id, enMirar }: { id: string; enMirar: boolean }) {
  const [motivo, elegir] = useState<MotivoDeReporte>('datos_personales');
  const reporte = useReportar();
  const asunto = encodeURIComponent(`Revisión privada de aporte ${id}`);
  return (
    <details className="border-papel-borde mt-5 max-w-[32rem] border-t pt-2 text-[15px] leading-relaxed">
      <summary className="text-sello inline-flex min-h-11 cursor-pointer items-center underline">
        Reportar o pedir una revisión
      </summary>
      <p>
        Podés avisar sin cuenta, aunque no hayas opinado. Si te mencionaron o querés apelar una
        decisión,{' '}
        <a
          href={`mailto:${CORREO_REPORTES}?subject=${asunto}`}
          className="text-violeta break-words underline"
        >
          escribí en privado a {CORREO_REPORTES}
        </a>
        . Indicá el enlace, sin repetir datos personales.
      </p>
      {enMirar &&
        (reporte.isSuccess ? (
          <p role="status" className="mt-3 font-bold">
            Recibimos tu reporte. No se registra como opinión.
          </p>
        ) : (
          <div className="mt-3 flex flex-col items-start gap-2">
            <label className="w-full">
              Motivo del reporte
              <select
                className="border-tinta bg-papel mt-1 block min-h-11 w-full border p-2 text-base"
                value={motivo}
                onChange={(e) => {
                  const opcion = MOTIVOS_DE_REPORTE.find((m) => m === e.target.value);
                  if (opcion) elegir(opcion);
                }}
              >
                {MOTIVOS_DE_REPORTE.map((m) => (
                  <option key={m} value={m}>
                    {TEXTO_DEL_MOTIVO[m]}
                  </option>
                ))}
              </select>
            </label>
            <p className="text-tinta-75 text-sm">
              Usamos un identificador de este navegador para evitar reportes repetidos.
            </p>
            <BotonAccion
              ocupado={reporte.isPending}
              onClick={() => {
                reporte.mutate({ id, motivo });
              }}
            >
              Enviar reporte
            </BotonAccion>
            {reporte.isError && (
              <p role="alert">
                No pudimos confirmar el reporte. Reintentá o usá el contacto privado.
              </p>
            )}
          </div>
        ))}
    </details>
  );
}
