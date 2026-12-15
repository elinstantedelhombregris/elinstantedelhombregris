import { useState } from 'react';

import { IMAGINAR_HREF, MIRAR_HREF, fraseFueraDeMirar, fraseMiOpinion, numero } from './formato';
import { EnlaceVer, FilaAporte, Meta, Seccion, Vacio } from './piezas';
import { SeguiConstruyendo } from './SeguiConstruyendo';

import type { AporteEnVision, VisionCampana } from '@v2/shared';

const POR_PAGINA = 5;

function Fila({ aporte, conBase }: { aporte: AporteEnVision; conBase: boolean }) {
  const { opiniones, acuerdo, pasos } = aporte;
  const si = opiniones !== null && acuerdo !== null ? Math.round(opiniones * acuerdo) : null;
  const propia = fraseMiOpinion(aporte.miOpinion);

  return (
    <FilaAporte texto={aporte.texto}>
      {aporte.tema ? <Meta>{aporte.tema.etiqueta}</Meta> : null}
      <p className="text-tinta-75 text-sm tabular-nums">
        {opiniones === null ? 'Opiniones sin cifra pública' : `${numero(opiniones)} opiniones`}
        {conBase && si !== null && opiniones !== null
          ? ` · ${numero(si)} a favor · ${numero(opiniones - si)} en contra`
          : null}
        {pasos === null ? ' · pases sin cifra pública' : ` · ${numero(pasos)} pases`}
      </p>
      {conBase ? <Meta>{fraseFueraDeMirar(aporte)}</Meta> : null}
      {propia ? <Meta>{propia}</Meta> : null}
      <SeguiConstruyendo aporteId={aporte.id} />
    </FilaAporte>
  );
}

function Lista({
  titulo,
  bajada,
  aportes,
  conBase,
}: {
  titulo: string;
  bajada: string;
  aportes: AporteEnVision[];
  conBase: boolean;
}) {
  const [limite, mostrar] = useState(POR_PAGINA);
  if (aportes.length === 0) return null;
  return (
    <Seccion titulo={titulo} bajada={bajada}>
      <ul>
        {aportes.slice(0, limite).map((a) => (
          <Fila key={a.id} aporte={a} conBase={conBase} />
        ))}
      </ul>
      {aportes.length > limite ? (
        <button
          type="button"
          className="text-violeta min-h-11 self-start underline underline-offset-4"
          onClick={() => {
            mostrar(limite + POR_PAGINA);
          }}
        >
          Ver más de esta sección
        </button>
      ) : null}
    </Seccion>
  );
}

export function Resultados({ vision, abierta }: { vision: VisionCampana; abierta: boolean }) {
  const { enLectura, divide, recien, locales = [] } = vision;
  if (!enLectura.length && !divide.length && !recien.length && !locales.length)
    return (
      <Vacio>
        <p>Todavía no hay ideas públicas en esta edición.</p>
        {abierta ? <EnlaceVer href={IMAGINAR_HREF}>Escribir una idea →</EnlaceVer> : null}
      </Vacio>
    );
  return (
    <>
      <Lista
        titulo="Donde no coincidimos"
        bajada="Hay opiniones divididas o diferencias entre regiones. Todavía podemos investigar el problema en común."
        aportes={divide}
        conBase
      />
      <Lista
        titulo="Otros aportes en discusión"
        bajada="Hay respuestas de más de una región. El orden es por fecha de publicación."
        aportes={enLectura}
        conBase
      />
      <Lista
        titulo="Sin contraste entre regiones"
        bajada="Hay suficientes opiniones para leerlas en conjunto. Falta una segunda región con base o no se declaró provincia."
        aportes={locales}
        conBase
      />
      <Lista
        titulo="Aportes sin suficiente cobertura"
        bajada="Hasta diez ideas recientes. Pueden faltar opiniones o regiones. También podés investigar una necesidad local."
        aportes={recien}
        conBase={false}
      />
      {abierta ? (
        <EnlaceVer href={MIRAR_HREF} className="text-violeta font-bold">
          Opinar sobre otras ideas →
        </EnlaceVer>
      ) : null}
    </>
  );
}
