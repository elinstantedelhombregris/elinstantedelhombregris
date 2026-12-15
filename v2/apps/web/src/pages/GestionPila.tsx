import { RESPUESTAS_PARA_REPORTAR, UMBRAL_REPORTES } from '@v2/shared';
import { useState } from 'react';
import { Link } from 'wouter';

import { TEXTO_DEL_MOTIVO } from './MiArgentinaIdeal/mirar/motivos';

import type { AporteEnGestion } from '@v2/shared';

import { BotonConMotivo } from '~/components/participacion/BotonConMotivo';
import { CAMPO } from '~/components/participacion/constantes';
import {
  BotonAccion,
  ErrorOperacion,
  MarcoParticipacion,
  Nota,
} from '~/components/participacion/Elementos';
import { useAuth } from '~/lib/auth/use-auth';
import { hrefIngresar } from '~/lib/auth/volver';
import { CORREO_REPORTES } from '~/lib/contacto';
import { useDecisionDeGestion, useGestionPila, type DecisionGestion } from '~/lib/queries/pila';
import { useTituloDePagina } from '~/lib/titulo-de-pagina';

const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Gestión de Mirar — sólo para la coordinación (spec §4, «Reportar»).
 *
 * Los aportes con reportes, los que salieron de Mirar y lo que se decidió con cada
 * uno. «Retener ahora» saca un aporte sin esperar los reportes; «Devolver» lo vuelve
 * a poner y los reportes cuentan desde cero. Las dos piden un motivo y quedan
 * registradas con quién las tomó. Acá se ve el texto aunque esté reservado, porque
 * se lo está juzgando; nada de esto se exporta.
 */
export function GestionPila() {
  useTituloDePagina('Gestión de Mirar');
  const auth = useAuth();
  return (
    <MarcoParticipacion
      titulo="Gestión de Mirar"
      entrada="Los aportes que otras personas reportaron, los que salieron de Mirar y lo que se decidió con cada uno."
      kicker="Coordinación"
    >
      <p className="mb-5 max-w-[70ch]">
        Para reportar o apelar sin cuenta,{' '}
        <a href={`mailto:${CORREO_REPORTES}`} className="text-violeta underline underline-offset-4">
          escribí en privado a la coordinación
        </a>
        . Indicá el enlace sin repetir datos personales.
      </p>
      {auth.isLoading ? (
        <p role="status">Un momento…</p>
      ) : !auth.user ? (
        <Nota>
          Ingresá para gestionar Mirar.{' '}
          <Link href={hrefIngresar()} className="text-violeta underline underline-offset-4">
            Ingresar
          </Link>
        </Nota>
      ) : !auth.user.esAdmin ? (
        <Nota>
          Esta página es de la coordinación de ¡BASTA!. También podés reportar desde el aporte.
        </Nota>
      ) : (
        <ListaDeGestion />
      )}
    </MarcoParticipacion>
  );
}

function ListaDeGestion() {
  const q = useGestionPila();
  const aportes = q.data?.pages.flatMap((p) => p.aportes) ?? [];
  return (
    <section aria-labelledby="gestion-pila-titulo">
      <h2 id="gestion-pila-titulo" className="font-anton text-3xl">
        Para revisar
      </h2>
      <p className="text-tinta-75 mt-3 max-w-[70ch] text-sm leading-relaxed">
        Primero revisá posibles exposiciones de datos, incluso si reportó alguien que recién llegó.
        Ante un riesgo, retené el aporte de forma preventiva. También se retiene automáticamente con{' '}
        {UMBRAL_REPORTES} reportes de identificadores que ya contestaron {RESPUESTAS_PARA_REPORTAR}{' '}
        aportes. La cantidad de reportes no prueba una infracción.
      </p>
      <p className="text-tinta-75 mt-3 max-w-[70ch] text-sm leading-relaxed">
        Una crítica al proyecto o a sus responsables es válida. La revisión y las apelaciones
        requieren otra persona sin conflicto de interés. Si nadie puede intervenir, dejá el caso
        pendiente y pedí revisión externa.
      </p>
      <ErrorOperacion mensaje={q.error?.message} />
      {q.isLoading ? <p role="status">Buscando aportes con reportes…</p> : null}
      {q.isSuccess && aportes.length === 0 ? (
        <p className="mt-6">Ningún aporte tiene reportes ni está retenido.</p>
      ) : null}
      <ul className="mt-6 space-y-5">
        {aportes.map((a) => (
          <FilaDeGestion key={a.id} aporte={a} />
        ))}
      </ul>
      {q.hasNextPage ? (
        <BotonAccion
          tono="papel"
          className="mt-6"
          ocupado={q.isFetchingNextPage}
          onClick={() => {
            void q.fetchNextPage();
          }}
        >
          Más aportes
        </BotonAccion>
      ) : null}
    </section>
  );
}

/** «1 que cuenta», «4 que cuentan». */
const queCuentan = (n: number, singular: string) => `${n} ${n === 1 ? singular : `${singular}n`}`;

function estadoDe(a: AporteEnGestion): string {
  if (!a.retenido) return 'En Mirar';
  const quien =
    a.retenido.origen === 'reportes'
      ? 'Fuera de Mirar por reportes'
      : 'Retenido por la coordinación';
  return `${quien} desde el ${fecha(a.retenido.desde)}`;
}

function FilaDeGestion({ aporte }: { aporte: AporteEnGestion }) {
  const noCuentan = aporte.reportes.reduce((n, r) => n + r.noCuentan, 0);
  const d = aporte.ultimaDecision;
  return (
    <li className="bg-papel-crudo border p-5">
      <p className="font-space text-violeta text-xs uppercase">
        {aporte.provincia ?? 'Sin provincia'} · publicado el {fecha(aporte.publicadoEn)}
      </p>
      <p className="mt-3 whitespace-pre-wrap break-words text-[17px] leading-relaxed">
        «{aporte.texto}»
      </p>
      <p className={`mt-3 text-sm font-bold ${aporte.retenido ? 'text-sello' : 'text-tinta-75'}`}>
        {estadoDe(aporte)}
      </p>
      {aporte.retenido ? (
        <p className="text-tinta-75 text-sm">Motivo: {aporte.retenido.motivo}</p>
      ) : null}
      {aporte.reportes.length ? (
        <ul className="text-tinta-75 mt-3 space-y-1 text-sm" aria-label="Reportes por motivo">
          {aporte.reportes.map((r) => (
            <li key={r.motivo}>
              {TEXTO_DEL_MOTIVO[r.motivo]}: {queCuentan(r.cuentan, 'que cuenta')}
              {r.noCuentan ? ` · ${queCuentan(r.noCuentan, 'que no cuenta')}` : ''}
            </li>
          ))}
        </ul>
      ) : null}
      {aporte.reportes.length ? (
        <p className="text-tinta-50 mt-2 text-sm">
          {noCuentan === 0
            ? 'Todos los reportes cuentan.'
            : `${noCuentan === 1 ? 'Un reporte no cuenta' : `${noCuentan} reportes no cuentan`}: vienen de quien contestó menos de ${RESPUESTAS_PARA_REPORTAR} aportes.`}
        </p>
      ) : (
        <p className="text-tinta-50 mt-2 text-sm">Sin reportes desde la última devolución.</p>
      )}
      {d ? (
        <p className="text-tinta-50 mt-2 text-sm">
          Última decisión: {d.decision === 'retener' ? 'se retuvo' : 'se devolvió'} el{' '}
          {fecha(d.fecha)}. «{d.motivo}»
        </p>
      ) : null}
      {aporte.reportes.some((r) => r.motivo === 'datos_personales') &&
      !aporte.retenido?.revisada ? (
        <p className="text-sello mt-2 font-bold">
          Prioridad por posible exposición de datos personales.
        </p>
      ) : null}
      {aporte.retenido ? (
        <p className="mt-2 text-sm">
          {aporte.retenido.revisada
            ? 'Retención confirmada en revisión. Admite apelación.'
            : 'Retención preventiva pendiente de revisión.'}
        </p>
      ) : null}
      {!aporte.puedeRevisar ? (
        <p className="mt-2 text-sm">Otra persona debe resolver este caso.</p>
      ) : null}
      <Decision aporte={aporte} />
    </li>
  );
}

const ACCIONES = {
  retener: ['Retener ahora', 'Por qué sale de Mirar'],
  devolver: ['Devolver', 'Por qué vuelve a Mirar'],
  confirmar: ['Confirmar retención', 'Por qué debe seguir fuera de circulación'],
  descartar: ['Descartar reporte', 'Por qué quedan cerrados los reportes'],
} as const;

function Decision({ aporte }: { aporte: AporteEnGestion }) {
  const [abierta, setAbierta] = useState<{ decision: DecisionGestion; revision: string } | null>(
    null,
  );
  const [motivo, setMotivo] = useState('');
  const [sinConflicto, setSinConflicto] = useState(false);
  const op = useDecisionDeGestion();
  const acciones: DecisionGestion[] = [];
  if (!aporte.retenido) acciones.push('retener');
  if (aporte.puedeRevisar) {
    acciones.push(aporte.retenido ? 'devolver' : 'descartar');
    if (aporte.retenido && !aporte.retenido.revisada) acciones.push('confirmar');
  }
  if (!abierta)
    return (
      <div className="mt-4 flex flex-wrap gap-3">
        {acciones.map((decision) => (
          <BotonAccion
            key={decision}
            tono={decision === 'retener' ? 'sello' : 'papel'}
            onClick={() => {
              op.reset();
              setMotivo('');
              setSinConflicto(false);
              setAbierta({ decision, revision: aporte.revision });
            }}
          >
            {ACCIONES[decision][0]}
          </BotonAccion>
        ))}
      </div>
    );
  const { decision, revision } = abierta;
  const [accion, etiqueta] = ACCIONES[decision];
  const limpio = motivo.trim();
  const bloqueo =
    revision !== aporte.revision || !acciones.includes(decision)
      ? 'El caso cambió. Cancelá y revisá la información actualizada.'
      : limpio.length < 3
        ? 'Escribí el motivo en pocas palabras.'
        : decision !== 'retener' && !sinConflicto
          ? 'Confirmá que podés revisar este caso.'
          : null;
  return (
    <div className="mt-4 flex flex-col gap-3">
      <label className="block text-sm">
        {etiqueta}
        <input
          className={CAMPO}
          value={motivo}
          maxLength={200}
          onChange={(e) => {
            setMotivo(e.target.value);
          }}
        />
      </label>
      <p className="text-sm">
        Explicá el motivo sin incluir nombres ni copiar información personal.
      </p>
      {decision !== 'retener' ? (
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={sinConflicto}
            onChange={(e) => {
              setSinConflicto(e.target.checked);
            }}
          />
          No intervine en la decisión que reviso y no tengo conflicto de interés.
        </label>
      ) : null}
      <ErrorOperacion mensaje={op.error?.message} className="my-0" />
      <div className="flex flex-wrap items-center gap-3">
        <BotonConMotivo
          motivo={bloqueo}
          ocupado={op.isPending}
          onClick={() => {
            if (bloqueo) return;
            const base = { id: aporte.id, motivo: limpio };
            op.mutate(
              decision === 'retener'
                ? { ...base, decision }
                : { ...base, decision, revision, sinConflicto: true },
              {
                onSuccess: () => {
                  setAbierta(null);
                },
              },
            );
          }}
        >
          {accion}
        </BotonConMotivo>
        <BotonAccion
          tono="papel"
          onClick={() => {
            setAbierta(null);
          }}
        >
          Cancelar
        </BotonAccion>
      </div>
    </div>
  );
}
