import { ProbarEnPareja } from '../comun/ProbarEnPareja';

import { ESCRIBIR_DESDE_MIRAR } from './TarjetaEscribir';

import type { Visto } from './recorrido';
import type { OpinionPendiente } from '~/lib/queries/pila';

import { ACCION_DE_PILA, PILA_DE_ACCIONES } from '~/components/participacion/constantes';
import { BotonAccion, EnlaceAccion } from '~/components/participacion/Elementos';

export interface FinDeTandaProps {
  vistos: readonly Visto[];
  pendientes: number;
  sinGuardar: readonly OpinionPendiente[];
  yaAporto: boolean;
  /** Pedir otra: nunca empieza sola. */
  onOtra: () => void;
  pidiendo: boolean;
}

/**
 * La tanda tiene fin: ¡BASTA! no busca retener atención, y una pila infinita es
 * exactamente eso (spec §4, «Una tanda tiene fin»).
 */
export function FinDeTanda({
  vistos,
  pendientes,
  sinGuardar,
  yaAporto,
  onOtra,
  pidiendo,
}: FinDeTandaProps) {
  const miradas = vistos.length;
  const respuestas = vistos.filter((v) => v.valor !== 'reportado');
  const faltan =
    respuestas.filter((v) => sinGuardar.some((o) => o.id === v.tarjeta.id)).length + pendientes;
  const confirmadas = respuestas.filter((v) => !sinGuardar.some((o) => o.id === v.tarjeta.id));
  const tipos = [
    ['acuerdo', 'Yo también'],
    ['desacuerdo', 'Yo no'],
    ['paso', 'Paso'],
  ] as const;

  return (
    <div
      data-foco
      tabIndex={-1}
      aria-labelledby="fin-titulo"
      role="group"
      className="flex flex-col gap-4"
    >
      <h2 id="fin-titulo" className="font-anton text-[clamp(30px,8vw,40px)] leading-[1.05]">
        Listo. Miraste {miradas}.
      </h2>
      {pendientes > 0 ? (
        <p role="status">Esperando confirmación para mostrar el resumen.</p>
      ) : (
        <section aria-label="Respuestas confirmadas" className="border-tinta border-y py-4">
          <p className="mb-3 text-sm">
            Respuestas confirmadas: {confirmadas.length} de {respuestas.length}.
          </p>
          <dl className="grid grid-cols-3 gap-2 text-center">
            {tipos.map(([valor, rotulo]) => (
              <div key={valor} className="bg-papel-crudo py-2">
                <dt className="text-sm">{rotulo}</dt>
                <dd className="font-anton text-2xl">
                  {confirmadas.filter((v) => v.valor === valor).length}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm">
            Pasar no suma a favor ni en contra. Coincidir en un deseo no significa respaldar una
            medida.
          </p>
        </section>
      )}
      <a
        href="/el-mapa?participar=directo"
        className="text-violeta inline-flex min-h-11 items-center underline"
      >
        Investigar qué pasa en mi zona
      </a>
      <div className={PILA_DE_ACCIONES}>
        <EnlaceAccion href="/mi-argentina-ideal" className={ACCION_DE_PILA}>
          Ver cómo se va armando →
        </EnlaceAccion>
        <BotonAccion
          tono="papel"
          className={ACCION_DE_PILA}
          ocupado={pidiendo || faltan > 0}
          onClick={onOtra}
        >
          Otra tanda
        </BotonAccion>
        {yaAporto ? null : (
          <EnlaceAccion secundario href={ESCRIBIR_DESDE_MIRAR} className={ACCION_DE_PILA}>
            Escribir el mío
          </EnlaceAccion>
        )}
      </div>
      <ProbarEnPareja />
    </div>
  );
}
