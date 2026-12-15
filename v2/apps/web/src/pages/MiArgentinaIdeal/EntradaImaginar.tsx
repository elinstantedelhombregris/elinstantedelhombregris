import { Link } from 'wouter';

import { Imaginar } from './Imaginar';

import { useEstadoPiloto } from '~/lib/queries/estado-piloto';

export function EntradaImaginar() {
  const { data, isError, refetch } = useEstadoPiloto();
  if (data && !data.pausa)
    return <Imaginar key={data.demo ? 'demo' : 'campana'} demo={data.demo === true} />;
  return (
    <main className="mx-auto flex max-w-[480px] flex-col gap-4 px-5 py-12">
      <h1 className="font-anton text-4xl">Mi Argentina ideal</h1>
      {data?.pausa ? (
        <p role="status">
          Pausamos la participación. Todavía podés consultar tu recibo, retirar o reportar un
          aporte.
        </p>
      ) : isError ? (
        <>
          <p role="alert">No pudimos comprobar el modo de participación. Tu texto no se envió.</p>
          <button className="min-h-11 text-left underline" onClick={() => void refetch()}>
            Reintentar
          </button>
        </>
      ) : (
        <p role="status">Consultando disponibilidad…</p>
      )}
      <Link href="/mi-argentina-ideal" className="text-violeta min-h-11 underline">
        Ver qué se dijo hasta ahora
      </Link>
    </main>
  );
}
