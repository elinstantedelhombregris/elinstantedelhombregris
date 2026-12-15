import { useQueryClient } from '@tanstack/react-query';
import { diaArgentino, type CampanaPublica } from '@v2/shared';
import { useState } from 'react';

import { esEdicionAnterior, esEjemploLocal, fechaCampana } from './presentacion';

import { CAMPO } from '~/components/participacion/constantes';
import { BotonAccion, ErrorOperacion } from '~/components/participacion/Elementos';
import { escribir } from '~/lib/queries/participacion';

export function DevolucionPendiente({ campana: c }: { campana: CampanaPublica }) {
  const hoy = diaArgentino();
  const plazo = c.contrato.fechaDevolucion;
  if (esEjemploLocal(c)) return <p className="mt-4">Todavía no hay una devolución publicada.</p>;
  if (hoy <= plazo) {
    return (
      <p className="mt-4">
        La devolución está prevista para el {fechaCampana(plazo)}. Todavía no fue publicada.
      </p>
    );
  }
  const aviso = c.historial.find((h) => h.edicion === c.edicion && h.nuevaFechaDevolucion);
  return (
    <div className="mt-4 space-y-3 leading-relaxed">
      <p>
        Devolución pendiente. El plazo venció el {fechaCampana(plazo)}. El equipo todavía no publicó
        su lectura.
      </p>
      <p>La devolución está a cargo de {c.contrato.responsable}.</p>
      {aviso?.nuevaFechaDevolucion ? (
        <p>
          {aviso.motivo}{' '}
          <strong>
            {aviso.nuevaFechaDevolucion < hoy
              ? 'También venció el nuevo plazo del'
              : 'El equipo se comprometió a publicar el'}{' '}
            {fechaCampana(aviso.nuevaFechaDevolucion)}.
          </strong>
        </p>
      ) : (
        <p>El equipo aún no informó el motivo ni una nueva fecha.</p>
      )}
      {c.puedoEditar &&
        !esEdicionAnterior(c) &&
        (c.estado === 'en_devolucion' ? (
          <AvisarDemora campana={c} />
        ) : (
          <p>Pasá la campaña a devolución para informar la demora y publicar tu lectura.</p>
        ))}
    </div>
  );
}

function AvisarDemora({ campana }: { campana: CampanaPublica }) {
  const qc = useQueryClient();
  const [motivo, setMotivo] = useState('');
  const [nuevaFecha, setNuevaFecha] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [publicado, setPublicado] = useState(false);
  async function avisar() {
    if (enviando) return;
    setPublicado(false);
    if (motivo.trim().length < 15 || nuevaFecha <= diaArgentino()) {
      setError('Explicá la demora en al menos 15 caracteres y elegí una fecha futura.');
      return;
    }
    setEnviando(true);
    setError('');
    try {
      await escribir('post', `/api/v1/campanas/${campana.id}/demora`, {
        revision: campana.revision,
        motivo,
        nuevaFecha,
      });
      void qc.invalidateQueries({ queryKey: ['campanas'] });
      setPublicado(true);
      setMotivo('');
      setNuevaFecha('');
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'No se pudo confirmar la publicación. Revisá el historial antes de reintentar.',
      );
    } finally {
      setEnviando(false);
    }
  }
  return (
    <details className="border p-4">
      <summary className="cursor-pointer font-semibold">Informar una demora</summary>
      <p className="mt-3">
        El aviso se publica en el historial. El compromiso original y la devolución pendiente siguen
        visibles.
      </p>
      <label className="mt-3 block">
        Motivo público de la demora
        <textarea
          className={CAMPO}
          maxLength={1000}
          value={motivo}
          onChange={(e) => {
            setMotivo(e.target.value);
          }}
        />
      </label>
      <label className="my-3 block">
        Nueva fecha de devolución
        <input
          className={CAMPO}
          type="date"
          value={nuevaFecha}
          onChange={(e) => {
            setNuevaFecha(e.target.value);
          }}
        />
      </label>
      <ErrorOperacion mensaje={error} />
      <BotonAccion
        ocupado={enviando}
        onClick={() => {
          void avisar();
        }}
      >
        Publicar aviso de demora
      </BotonAccion>
      {publicado && <p role="status">El aviso de demora quedó publicado.</p>}
    </details>
  );
}
