import type { OpinionPendiente } from '~/lib/queries/pila';

export function AvisoPendientes({
  pendientes,
  sinGuardar,
  onReintentar,
}: {
  pendientes: number;
  sinGuardar: readonly OpinionPendiente[];
  onReintentar: () => void;
}) {
  const viejas = sinGuardar.filter((o) => o.desactualizada);
  const perdidas = sinGuardar.length - viejas.length;
  if (!pendientes && !sinGuardar.length) return null;
  return (
    <aside className="border-tinta flex flex-col gap-2 border px-3 py-2.5 text-[14.5px] leading-snug">
      {pendientes > 0 && (
        <p role="status">
          Por confirmar: {pendientes}. Si cerrás o salís ahora, podés perder estas respuestas.
        </p>
      )}
      {perdidas > 0 && (
        <div role="alert" className="text-sello flex flex-wrap items-center gap-x-3">
          <span>
            {perdidas === 1
              ? 'Tu última respuesta no se guardó.'
              : `Tus últimas ${perdidas} respuestas no se guardaron.`}
          </span>
          <button
            type="button"
            onClick={onReintentar}
            className="font-space min-h-11 text-xs font-bold uppercase underline underline-offset-4"
          >
            Reintentar
          </button>
        </div>
      )}
      {viejas.map((o) => (
        <p key={o.id} role="alert">
          El aporte cambió o dejó de estar disponible. Tu respuesta no se guardó.{' '}
          <a
            href={`/senal/${o.id}`}
            className="text-violeta inline-flex min-h-11 items-center underline"
          >
            Volver a leer antes de opinar
          </a>
        </p>
      ))}
    </aside>
  );
}
