import { CORREO_REPORTES } from '~/lib/contacto';

/** Un encuentro se puede hacer sin crear una cuenta, dejar datos ni pedir permiso. */
export function ProbarEnPareja() {
  return (
    <details className="border-papel-borde border-y py-2 text-base leading-relaxed">
      <summary className="text-violeta min-h-11 cursor-pointer py-2 font-semibold">
        ¿Y si lo probás con alguien que piensa distinto?
      </summary>
      <p>
        En veinte minutos, dos personas pueden descubrir qué quieren cuidar. Pueden parar cuando
        quieran. No hace falta subir nada.
      </p>
      <ol className="my-3 list-decimal space-y-2 pl-5">
        <li>Elijan algo cotidiano. ¿Qué tendría que cambiar para que mañana sea un poco mejor?</li>
        <li>
          Por turnos, contá qué entendiste de la otra persona. Preguntale si la entendiste bien y
          dejá que te corrija.
        </li>
        <li>
          Anoten en privado qué comparten, en qué difieren y quién podría pagar el costo. Vale
          terminar sin acuerdo.
        </li>
        <li>
          Si quieren, elijan algo para comprobar juntos esta semana. Por ejemplo, comparar el
          horario publicado de un colectivo con el que pasa. Acuerden cuándo volver a hablar y
          cambien quién coordina.
        </li>
      </ol>
      <p>
        Para publicar palabras ajenas o presentar un pedido hace falta un permiso aparte.
        ¿Interpretamos mal algo?{' '}
        <a
          className="text-violeta underline"
          href={`mailto:${CORREO_REPORTES}?subject=Revisi%C3%B3n%20de%20la%20lectura`}
        >
          Pedí una revisión privada
        </a>
        .
      </p>
    </details>
  );
}
