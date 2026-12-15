import { TEXTO_RESERVADO, type CampanaPublica } from '@v2/shared';
import { useState } from 'react';
import { Link } from 'wouter';

import { AgendarDevolucion } from '../comun/AgendarDevolucion';
import { Papelito } from '../comun/Papelito';
import { ENLACE_VOLVER, ROTULO, TituloDePantalla } from '../imaginar/piezas';

import type { AporteEnCurso } from '../imaginar/datos';

import { BotonAccion, EnlaceAccion } from '~/components/participacion/Elementos';
import { fechaCampana } from '~/pages/Campanas/presentacion';

interface Ejemplo {
  aporte: AporteEnCurso;
  tema: string | null;
  provincia: string | null;
}

function TarjetaDemo({ aporte, tema, provincia }: Ejemplo) {
  return (
    <Papelito
      id="ejemplo"
      rotulo={provincia ? `Ejemplo · ${provincia}` : 'Tu ejemplo'}
      texto={aporte.lectura === 'reservado' ? TEXTO_RESERVADO : aporte.linea.trim()}
      tema={tema}
      provincia={provincia}
      quieto
      propio
    />
  );
}

export function RevisionDemo({
  aporte,
  cambiar,
  tema,
  provincia,
  volver,
  confirmar,
}: Ejemplo & {
  cambiar: (p: Partial<AporteEnCurso>) => void;
  volver: () => void;
  confirmar: () => void;
}) {
  const [adulto, elegir] = useState(false);
  const [error, avisar] = useState('');
  return (
    <>
      <button type="button" className={ENLACE_VOLVER} onClick={volver}>
        ← Revisar mi frase
      </button>
      <p className={ROTULO}>Imaginar · 3 de 3</p>
      <TituloDePantalla nivel={2}>Así se vería tu idea</TituloDePantalla>
      <TarjetaDemo aporte={aporte} tema={tema} provincia={provincia} />
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-bold">Probá las dos opciones de lectura</legend>
        {(
          [
            ['libre', 'Mostrar mi frase', 'Otras personas podrían leerla, citarla y responder.'],
            [
              'reservado',
              'Reservar mi frase',
              'El aporte contaría sin mostrar la frase ni entrar a Mirar.',
            ],
          ] as const
        ).map(([valor, nombre, detalle]) => (
          <label
            key={valor}
            className="border-papel-borde flex cursor-pointer items-start gap-3 border p-3"
          >
            <input
              className="accent-violeta mt-1 size-5 shrink-0"
              type="radio"
              name="lectura-demo"
              checked={aporte.lectura === valor}
              onChange={() => {
                cambiar({ lectura: valor });
                avisar('');
              }}
            />
            <span>
              <strong>{nombre}</strong>
              <span className="text-tinta-75 mt-1 block text-sm">{detalle}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <label className="flex min-h-11 items-start gap-3">
        <input
          type="checkbox"
          className="accent-violeta mt-1 size-5 shrink-0"
          checked={adulto}
          onChange={(e) => {
            elegir(e.target.checked);
            avisar('');
          }}
        />
        Tengo 18 años o más y quiero probar sin publicar.
      </label>
      {error && (
        <p role="alert" className="text-sello">
          {error}
        </p>
      )}
      <BotonAccion
        className="w-full justify-center"
        onClick={() => {
          if (!aporte.lectura) avisar('Elegí una opción de lectura para probar.');
          else if (!adulto) avisar('Confirmá que tenés 18 años o más para continuar.');
          else confirmar();
        }}
      >
        Ver recibo de ejemplo
      </BotonAccion>
    </>
  );
}

export function ReciboDemo({
  aporte,
  tema,
  provincia,
  borrar,
  campana,
}: Ejemplo & { borrar: () => void; campana: CampanaPublica | null }) {
  const avance = campana
    ? `/campanas/${campana.slug}/devolucion?edicion=${campana.edicion ?? campana.revision}`
    : null;
  return (
    <>
      <TituloDePantalla nivel={2}>Tu recibo de ejemplo</TituloDePantalla>
      <p role="status">Nada se publicó. Al salir de este recorrido, tu ejemplo se borra.</p>
      <TarjetaDemo aporte={aporte} tema={tema} provincia={provincia} />
      <p>
        En una campaña real, el recibo te permite volver para revisar o retirar tu aporte.
        Participar no autoriza a nadie a firmar un pedido por vos.
      </p>
      {avance && campana && (
        <section className="border-papel-borde flex flex-col items-start border-y py-3">
          <h3 className="mb-2 font-bold">Seguimiento de la campaña real</h3>
          <p>
            {campana.contrato.responsable} tiene a cargo la devolución del{' '}
            {fechaCampana(campana.contrato.fechaDevolucion)}. Este ejemplo queda fuera del informe.
          </p>
          <Link className="text-violeta inline-flex min-h-11 items-center underline" href={avance}>
            Ver el avance
          </Link>
          <AgendarDevolucion fecha={campana.contrato.fechaDevolucion} ruta={avance} />
        </section>
      )}
      <EnlaceAccion href="/mi-argentina-ideal/mirar" className="w-full justify-center">
        Opinar sobre ideas
      </EnlaceAccion>
      <button className="text-sello min-h-11 self-start underline" type="button" onClick={borrar}>
        Borrar mi ejemplo
      </button>
    </>
  );
}
