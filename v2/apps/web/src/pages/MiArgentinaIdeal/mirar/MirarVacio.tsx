import { ESCRIBIR_DESDE_MIRAR } from './TarjetaEscribir';

import { ACCION_DE_PILA, PILA_DE_ACCIONES } from '~/components/participacion/constantes';
import { EnlaceAccion } from '~/components/participacion/Elementos';

/**
 * Mirar sólo muestra aportes reales (decisión D1): si para esta persona no hay
 * ninguno, el momento no se finge. Dice qué falta para que haya algo y ofrece lo
 * que sí se puede hacer, sin pedir perdón. Se apaga solo cuando llegan aportes.
 *
 * Una tanda vacía quiere decir dos cosas distintas: que todavía no publicó nadie
 * más, o que esta persona ya miró todo lo que había. Antes las dos decían
 * «todavía nadie más publicó», que en el segundo caso es falso (D-171).
 */
export function MirarVacio({ yaAporto, yaOpino }: { yaAporto: boolean; yaOpino: boolean }) {
  return (
    <div
      data-foco
      tabIndex={-1}
      aria-labelledby="vacio-titulo"
      role="group"
      className="flex flex-col gap-4"
    >
      <h2 id="vacio-titulo" className="font-anton text-[clamp(28px,7.5vw,38px)] leading-[1.05]">
        {yaOpino
          ? 'Ya miraste todos los aportes que hay por ahora.'
          : 'Todavía no hay otras ideas para mostrarte.'}
      </h2>
      <p className="text-tinta-75 text-[16px] leading-relaxed">
        {yaOpino
          ? 'Cuando alguien publique uno nuevo, lo vas a encontrar acá.'
          : 'Podés volver más adelante para ver qué se sumó.'}
      </p>
      {yaAporto ? (
        <EnlaceAccion href="/mi-argentina-ideal">Ver el avance</EnlaceAccion>
      ) : (
        <div className={PILA_DE_ACCIONES}>
          <EnlaceAccion href={ESCRIBIR_DESDE_MIRAR} className={ACCION_DE_PILA}>
            Escribir el mío
          </EnlaceAccion>
        </div>
      )}
    </div>
  );
}
