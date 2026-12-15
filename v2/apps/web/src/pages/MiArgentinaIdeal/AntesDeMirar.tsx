import { SLUG_CAMPANA_NACIONAL, recibeAportes } from '@v2/shared';
import { useState } from 'react';
import { Link } from 'wouter';

import { MirarDemo } from './demo/MirarDemo';
import { Mirar } from './Mirar';

import { BotonAccion } from '~/components/participacion/Elementos';
import { useEstadoPiloto } from '~/lib/queries/estado-piloto';
import { useCampana } from '~/lib/queries/participacion';
import { useTituloDePagina } from '~/lib/titulo-de-pagina';
import { fechaCampana } from '~/pages/Campanas/presentacion';

/** La lectura de esta pantalla no crea un actor ni solicita una tanda. */
export function AntesDeMirar() {
  useTituloDePagina('Mirar');
  const [acepto, aceptar] = useState<'demo' | 'campana' | null>(null);
  const { data: campana } = useCampana(SLUG_CAMPANA_NACIONAL);
  const { data: estado, isError, refetch } = useEstadoPiloto();
  const demo = estado?.demo === true;
  const modo = demo ? 'demo' : 'campana';
  if (acepto === modo && estado && !estado.pausa) return demo ? <MirarDemo /> : <Mirar />;
  return (
    <main className="mx-auto flex max-w-[560px] flex-col items-start gap-5 px-5 py-12 text-base leading-relaxed">
      <p className="font-space text-sm">Mi Argentina ideal · Ensayo con ejemplos ficticios · 18+</p>
      <h1 className="font-anton text-4xl">¿Qué te pasa cuando leés lo que quiere otra persona?</h1>
      {estado?.pausa ? (
        <p role="status">
          La participación está en pausa. Podés consultar tu recibo, retirar o reportar un aporte.
        </p>
      ) : !estado ? (
        isError ? (
          <>
            <p role="alert">No pudimos comprobar el modo de participación.</p>
            <button className="min-h-11 underline" onClick={() => void refetch()}>
              Reintentar
            </button>
          </>
        ) : (
          <p role="status">Consultando disponibilidad…</p>
        )
      ) : demo ? (
        <p>
          Vas a ver tres ejemplos ficticios. Probá coincidir, disentir o pasar. Tus respuestas
          quedan en esta pantalla, no se guardan en el sitio y no suman a los resultados.
        </p>
      ) : !estado.hayTarjetas ? (
        <p>Todavía no hay otras ideas para mostrarte.</p>
      ) : (
        <>
          <p>
            Podés coincidir, disentir o pasar. La provincia es opcional. Tu respuesta no es una
            firma ni una adhesión.
          </p>
          <p>
            Al empezar, guardamos un identificador en este navegador para evitar repeticiones. Si lo
            compartís, otra persona podría ver o cambiar respuestas.{' '}
            <Link href="/politica-privacidad" className="underline">
              Cómo cuidamos tus datos
            </Link>
          </p>
        </>
      )}
      {!demo && campana && (
        <p>
          {campana.contrato.responsable} tiene a cargo la devolución del{' '}
          {fechaCampana(campana.contrato.fechaDevolucion)}.{' '}
          <Link
            href={`/campanas/${campana.slug}/devolucion?edicion=${campana.edicion ?? campana.revision}`}
            className="underline"
          >
            Ver el avance
          </Link>
        </p>
      )}
      {estado && !estado.pausa && (demo || estado.hayTarjetas) && (
        <BotonAccion
          onClick={() => {
            aceptar(modo);
          }}
        >
          Tengo 18 años o más y quiero mirar
        </BotonAccion>
      )}
      {!estado?.pausa && (demo || !campana || recibeAportes(campana)) && (
        <Link className="min-h-11 underline" href="/mi-argentina-ideal/imaginar">
          Escribir una idea
        </Link>
      )}
      <Link className="min-h-11 underline" href="/mi-argentina-ideal">
        Ver qué se dijo hasta ahora
      </Link>
    </main>
  );
}
