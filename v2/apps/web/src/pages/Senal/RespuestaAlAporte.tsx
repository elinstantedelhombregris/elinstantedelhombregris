import { useState } from 'react';
import { Link } from 'wouter';

import { BotonAdherir } from './BotonAdherir';
import { ReportarAporte } from './ReportarAporte';

import { useEstadoPiloto } from '~/lib/queries/estado-piloto';
import { provinciaRecordada, recordarProvincia, useOpinar, useOpinionDe } from '~/lib/queries/pila';
import { AvisoPendientes } from '~/pages/MiArgentinaIdeal/mirar/AvisoPendientes';
import { BotonesRespuesta } from '~/pages/MiArgentinaIdeal/mirar/BotonesRespuesta';
import { PreguntaProvincia } from '~/pages/MiArgentinaIdeal/mirar/PreguntaProvincia';

export interface RespuestaAlAporteProps {
  idPublico: string;
  textoVisto: string;
  /** Sólo un deseo puede estar en Mirar: para los hechos ni se pregunta. */
  esDeseo: boolean;
  esPropio: boolean;
  adhesiones: { total: number; mia: boolean };
}

/**
 * Un solo «yo también» por aporte (spec 2026-10-19 §7). Si el aporte está en Mirar,
 * acá se contesta lo mismo que en Mirar, con la respuesta propia marcada y la
 * posibilidad de cambiarla. Si no, sigue la adhesión de siempre.
 *
 * A esta página se llega por «Compartir mi aporte», muchas veces sin haber pasado por
 * Mirar: si no se sabe la provincia de quien mira, se pregunta antes de opinar, para que
 * la opinión cuente para su región (D-168, D-169).
 */
export function RespuestaAlAporte({
  idPublico,
  textoVisto,
  esDeseo,
  esPropio,
  adhesiones,
}: RespuestaAlAporteProps) {
  const q = useOpinionDe(esDeseo ? idPublico : undefined);
  const opinion = useOpinar();
  const estado = useEstadoPiloto(esDeseo && q.data?.enMirar === true);
  const [provincia, setProvincia] = useState(provinciaRecordada);

  const reportar = esDeseo && <ReportarAporte id={idPublico} enMirar={q.data?.enMirar === true} />;
  if (esDeseo && q.isError) {
    return (
      <>
        <p role="alert">No pudimos comprobar si este aporte admite opiniones.</p>
        <button
          type="button"
          className="text-violeta min-h-11 underline"
          onClick={() => void q.refetch()}
        >
          Reintentar
        </button>
        {reportar}
      </>
    );
  }
  if (esDeseo && q.isLoading) {
    return (
      <p role="status" className="font-space text-tinta-50 text-[13px]">
        Un momento…
      </p>
    );
  }

  if (q.data?.enMirar) {
    if (estado.data?.demo)
      return (
        <>
          <p>
            Mi Argentina ideal está en modo de prueba.{' '}
            <Link className="text-violeta underline" href="/mi-argentina-ideal/mirar">
              Opinar sobre ejemplos ficticios
            </Link>
          </p>
          {reportar}
        </>
      );
    const contexto = (
      <p className="text-tinta-75 mb-3 max-w-[32rem] text-sm leading-relaxed">
        Mi Argentina ideal · Ensayo con ejemplos ficticios · 18+. Podés pasar o disentir. Tu
        respuesta no es una firma. Guardamos un identificador del navegador al responder.{' '}
        <Link className="underline" href="/politica-privacidad">
          Privacidad
        </Link>{' '}
        ·{' '}
        <Link className="underline" href="/mi-argentina-ideal">
          Quién responde y qué se dijo
        </Link>
      </p>
    );
    if (esPropio)
      return (
        <p className="font-space text-tinta-75 text-[13px]">
          Es tu aporte: otras personas lo ven en Mirar y contestan si también lo quieren.
        </p>
      );
    if (provincia === undefined && q.data.miOpinion === null)
      return (
        <>
          {contexto}
          <PreguntaProvincia
            rotulo="Antes de opinar"
            accion="Seguir"
            onElegir={(id) => {
              recordarProvincia(id);
              setProvincia(id);
            }}
          />
          {reportar}
        </>
      );
    return (
      <section aria-labelledby="respuesta-titulo" className="flex max-w-[30rem] flex-col gap-3">
        <h2
          id="respuesta-titulo"
          className="font-space text-tinta-50 text-[11px] font-bold uppercase tracking-[0.14em]"
        >
          ¿Vos también lo querés?
        </h2>
        {contexto}
        <BotonesRespuesta
          marcada={q.data.miOpinion}
          ocupado={opinion.pendientes > 0}
          onResponder={(valor) => {
            void opinion.opinar({
              id: idPublico,
              textoVisto,
              valor,
              provinciaId: provincia ?? null,
            });
          }}
        />
        <AvisoPendientes
          pendientes={opinion.pendientes}
          sinGuardar={opinion.sinGuardar}
          onReintentar={() => {
            void opinion.reintentar();
          }}
        />
        <p className="font-space text-tinta-50 text-[11px] leading-relaxed">
          Es la misma respuesta que en Mirar. La podés cambiar cuando quieras.
        </p>
        {provincia != null && (
          <button
            type="button"
            className="min-h-11 self-start text-sm underline"
            onClick={() => {
              recordarProvincia(null);
              setProvincia(null);
            }}
          >
            Contestar sin indicar mi provincia
          </button>
        )}
        {reportar}
      </section>
    );
  }

  return (
    <>
      <BotonAdherir idPublico={idPublico} total={adhesiones.total} mia={adhesiones.mia} />
      {reportar}
    </>
  );
}
