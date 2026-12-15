import { SLUG_CAMPANA_NACIONAL } from '@v2/shared';

import { fechaCampana } from './presentacion';
import { fechaDelAvance, seguimiento } from './seguimiento-publico';

import type { CampanaPublica } from '@v2/shared';

import { CORREO_REPORTES } from '~/lib/contacto';

export function ProximoAvance({ campana }: { campana: CampanaPublica }) {
  if (
    campana.slug !== SLUG_CAMPANA_NACIONAL ||
    (Array.isArray(campana.devoluciones) && campana.devoluciones.length > 0)
  )
    return null;
  const proximo = fechaDelAvance(campana);
  if (!proximo) return <>Próximo avance semanal por confirmar. </>;
  return (
    <>
      {proximo.vencido ? 'Quedó pendiente el avance del' : 'Próximo avance el'}{' '}
      {fechaCampana(proximo.fecha)}.{' '}
    </>
  );
}

export function Avances({ campana }: { campana: CampanaPublica }) {
  if (campana.slug !== SLUG_CAMPANA_NACIONAL) return null;
  const avances = seguimiento(campana)?.avances ?? [];
  return (
    <section
      aria-label="Seguimiento público"
      className="my-6 space-y-3 border-y py-5 leading-relaxed"
    >
      <h3 className="font-anton text-2xl">Qué hicimos con lo que escuchamos</h3>
      {!avances.length && <p>Todavía no hay informes semanales de esta edición.</p>}
      <p>
        <ProximoAvance campana={campana} />
        La devolución del equipo y una respuesta oficial se publican por separado.
      </p>
      {avances
        .slice()
        .reverse()
        .map((a) => (
          <article key={a.dia} className="bg-papel-crudo space-y-3 p-4">
            <h4 className="font-bold">
              {fechaCampana(a.dia)} · Revisó {a.reviso}
            </h4>
            <p>{a.lectura}</p>
            <p>
              <strong>En qué diferimos. </strong>
              {a.desacuerdo}
            </p>
            <p>
              <strong>A quiénes falta escuchar. </strong>
              {a.faltantes}
            </p>
            <p>
              <strong>Qué podemos hacer juntos. </strong>
              {a.tarea}
            </p>
            {a.pedido && (
              <div className="space-y-2 border-t pt-3">
                <h5 className="font-bold">
                  {a.pedido.organismo} · {a.pedido.estado}
                </h5>
                <p>{a.pedido.punto}</p>
                {a.pedido.constancia && (
                  <p>Recepción comprobada el {fechaCampana(a.pedido.constancia)}.</p>
                )}
                {a.pedido.plazo && <p>Plazo registrado hasta el {fechaCampana(a.pedido.plazo)}.</p>}
                <a className="underline" href={a.pedido.fuente} rel="noreferrer">
                  Fuente revisada el {fechaCampana(a.pedido.comprobado)}
                </a>
                <p>{a.pedido.siguiente}</p>
              </div>
            )}
          </article>
        ))}
      <p>
        ¿Qué nos faltó entender?{' '}
        <a href={`mailto:${CORREO_REPORTES}`} className="text-violeta underline">
          Pedí una corrección en privado
        </a>
        . Alcanza con el enlace y el motivo.
      </p>
    </section>
  );
}
