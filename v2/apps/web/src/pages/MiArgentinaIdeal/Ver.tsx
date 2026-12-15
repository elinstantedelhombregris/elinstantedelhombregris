import { useEffect, useState } from 'react';
import { Link } from 'wouter';

import { Pasos } from './comun/Pasos';
import { Cabecera } from './ver/Cabecera';
import { CompartirVision } from './ver/CompartirVision';
import { ElPaisQueFalta } from './ver/ElPaisQueFalta';
import { diasHasta } from './ver/formato';
import { PieHonesto } from './ver/PieHonesto';
import { Vacio } from './ver/piezas';
import { Resultados } from './ver/Resultados';
import { SeguirAfuera } from './ver/SeguirAfuera';
import { TuAporte } from './ver/TuAporte';

import type { VisionCampana } from '@v2/shared';

import { BotonAccion, ErrorOperacion } from '~/components/participacion/Elementos';
import { ApiError } from '~/lib/api';
import { useEstadoPiloto } from '~/lib/queries/estado-piloto';
import { useVision } from '~/lib/queries/vision';
import { useTituloDePagina } from '~/lib/titulo-de-pagina';

function enRecepcion(v: VisionCampana, ahora: number) {
  return v.campana.recibeAportes && diasHasta(v.campana.recibeHasta, ahora) !== 0;
}

/** La síntesis de participantes se mantiene separada de la respuesta de la campaña. */
export function Vision({ vision: v, ahora }: { vision: VisionCampana; ahora: number }) {
  const abierta = enRecepcion(v, ahora);
  return (
    <>
      <Cabecera campana={v.campana} cifras={v.cifras} calculadaEn={v.calculadaEn} ahora={ahora} />
      <SeguirAfuera campana={v.campana} />
      {v.tuyo ? <TuAporte tuyo={v.tuyo} /> : null}
      <Resultados vision={v} abierta={abierta} />
      <ElPaisQueFalta
        regiones={v.regiones}
        provincias={v.provincias}
        enDiscusion={v.enDiscusion}
        miRegion={v.miRegion}
        abierta={
          abierta && (v.recien.length > 0 || v.enDiscusion > 0 || (v.locales?.length ?? 0) > 0)
        }
      />
      <PieHonesto />
      {abierta ? <CompartirVision /> : null}
    </>
  );
}

function NoLlego({ error, reintentar }: { error: Error; reintentar: () => void }) {
  if (error instanceof ApiError && error.status === 404)
    return (
      <Vacio>
        Mi Argentina ideal todavía no abrió su primera edición. Volvé cuando abra la campaña.
      </Vacio>
    );
  return (
    <div className="flex flex-col items-start gap-3">
      <ErrorOperacion mensaje="No pudimos traer la visión. Puede ser la conexión: probá de nuevo." />
      <BotonAccion tono="papel" onClick={reintentar}>
        Reintentar
      </BotonAccion>
    </div>
  );
}

/** `/mi-argentina-ideal` — Ver: cómo se va armando el país que imaginamos (spec §5). */
export function Ver() {
  useTituloDePagina('Mi Argentina ideal');
  const vision = useVision();
  const estado = useEstadoPiloto();
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => {
      setAhora(Date.now());
    }, 60_000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);
  return (
    <main className="mx-auto flex w-full max-w-[680px] flex-col gap-9 px-4 pb-16 pt-6 min-[961px]:px-0">
      {vision.data && enRecepcion(vision.data, ahora) ? <Pasos actual="ver" /> : null}
      {estado.data?.demo && !estado.data.pausa && (
        <aside className="border-violeta bg-papel-crudo border-l-4 p-4 leading-relaxed">
          <strong>Demo interactiva.</strong> Las tarjetas de ejemplo y tus respuestas de prueba
          quedan fuera de estos resultados.{' '}
          <Link className="text-violeta underline" href="/mi-argentina-ideal/mirar">
            Probar con tres ejemplos
          </Link>
        </aside>
      )}
      {vision.data ? (
        <Vision vision={vision.data} ahora={ahora} />
      ) : vision.isError ? (
        <NoLlego error={vision.error} reintentar={() => void vision.refetch()} />
      ) : (
        <p role="status" className="font-space text-tinta-50 text-[13px]">
          Juntando lo que se dijo…
        </p>
      )}
    </main>
  );
}
