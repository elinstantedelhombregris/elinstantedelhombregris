import { useEffect, useRef, useState } from 'react';

import { Papelito } from '../comun/Papelito';
import { Pasos } from '../comun/Pasos';
import { ProbarEnPareja } from '../comun/ProbarEnPareja';
import { BotonesRespuesta } from '../mirar/BotonesRespuesta';

import type { ValorDeOpinion } from '@v2/shared';
import type { KeyboardEvent } from 'react';

import { ACCION_DE_PILA, ENLACE_DE_TEXTO } from '~/components/participacion/constantes';
import { EnlaceAccion } from '~/components/participacion/Elementos';

const EJEMPLOS = [
  'Que el último colectivo pase más tarde para que pueda alcanzarlo al salir del trabajo.',
  'Que pueda terminar mi turno un rato antes y tomar el colectivo en su horario de siempre.',
  'Que quienes trabajamos de noche podamos volver a casa sin quedarnos a pie.',
] as const;

const OPCIONES = [
  ['desacuerdo', 'Yo no'],
  ['paso', 'Paso'],
  ['acuerdo', 'Yo también'],
] as const;

/** La práctica termina al salir de esta vista. No usa el actor ni la cola de Mirar. */
export function MirarDemo() {
  const [indice, irA] = useState(0);
  const [respuestas, cambiar] = useState<ValorDeOpinion[]>([]);
  const titulo = useRef<HTMLHeadingElement>(null);
  const frase = EJEMPLOS[indice];
  const total = EJEMPLOS.length;

  useEffect(() => {
    titulo.current?.focus();
  }, [indice]);

  const responder = (valor: ValorDeOpinion) => {
    const siguientes = [...respuestas];
    siguientes[indice] = valor;
    cambiar(siguientes);
    irA(indice + 1);
  };

  const alTeclado = (evento: KeyboardEvent<HTMLElement>) => {
    if (!frase || evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    const valor =
      evento.key === 'ArrowLeft'
        ? 'desacuerdo'
        : evento.key === 'ArrowDown'
          ? 'paso'
          : evento.key === 'ArrowRight'
            ? 'acuerdo'
            : null;
    if (valor) {
      evento.preventDefault();
      if (!evento.repeat) responder(valor);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[560px] px-4 pb-16 pt-6 min-[561px]:px-6">
      <Pasos actual="mirar" />
      <section
        className="mt-6 flex flex-col gap-4"
        aria-labelledby="demo-mirar"
        onKeyDown={alTeclado}
      >
        <p className="font-space text-violeta text-xs font-bold uppercase tracking-[.1em]">
          Mirar · Demostración
        </p>
        <h1
          key={indice}
          ref={titulo}
          tabIndex={-1}
          id="demo-mirar"
          aria-describedby={frase ? 'demo-tarjeta' : undefined}
          className="font-anton text-[clamp(30px,8vw,38px)] leading-[1.1]"
        >
          {frase ? '¿Vos también lo querés?' : 'Tus respuestas de prueba'}
        </h1>
        {frase ? (
          <>
            <div id="demo-tarjeta" className="my-1">
              <Papelito
                id={`demo-${indice}`}
                rotulo="Ejemplo ficticio"
                texto={frase}
                provincia={null}
                tema="Movilidad"
                pie={
                  <span>
                    {indice + 1} de {total}
                  </span>
                }
                className="min-h-[240px]"
              />
            </div>
            <BotonesRespuesta
              conAtajos
              marcada={respuestas[indice] ?? null}
              onResponder={responder}
            />
            <p className="text-tinta-75 text-sm leading-relaxed">
              Podés usar las flechas ← ↓ →. Pasar no suma a favor ni en contra.
            </p>
          </>
        ) : (
          <dl aria-label="Tus respuestas" className="grid grid-cols-3 gap-2 text-center">
            {OPCIONES.map(([valor, rotulo]) => (
              <div className="bg-papel-crudo border-papel-borde border py-3" key={valor}>
                <dt className="text-sm">{rotulo}</dt>
                <dd className="font-anton text-3xl">
                  {respuestas.filter((r) => r === valor).length}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <p className="text-tinta-75 border-papel-borde border-t pt-3 text-sm leading-relaxed">
          Estas respuestas se borran al salir. No se envían al mapa ni se cuentan en la campaña.
        </p>
      </section>
      <div className="mt-2 flex flex-wrap justify-between gap-x-4">
        {indice > 0 && (
          <button
            type="button"
            className={ENLACE_DE_TEXTO}
            onClick={() => {
              irA(indice - 1);
            }}
          >
            ← Volver al ejemplo anterior
          </button>
        )}
        {!frase && (
          <button
            type="button"
            className={ENLACE_DE_TEXTO}
            onClick={() => {
              cambiar([]);
              irA(0);
            }}
          >
            Volver a empezar
          </button>
        )}
      </div>
      {!frase && (
        <section className="mt-5 flex flex-col gap-4" aria-labelledby="demo-siguiente">
          <h2 id="demo-siguiente" className="font-anton text-3xl">
            ¿Qué hay en común?
          </h2>
          <p className="leading-relaxed">
            Cambiar el horario del colectivo o el del trabajo son dos propuestas distintas. En estos
            ejemplos las dos buscan que la gente pueda volver a casa.
          </p>
          <p className="leading-relaxed">
            ¿Qué podrían comprobar juntos? Comparar el horario publicado del último colectivo con la
            hora a la que pasa por la parada.
          </p>
          <ProbarEnPareja />
          <EnlaceAccion href="/mi-argentina-ideal/imaginar" className={ACCION_DE_PILA}>
            Escribir una idea de prueba
          </EnlaceAccion>
          <EnlaceAccion secundario href="/mi-argentina-ideal" className={ACCION_DE_PILA}>
            Ver los aportes reales
          </EnlaceAccion>
        </section>
      )}
    </main>
  );
}
