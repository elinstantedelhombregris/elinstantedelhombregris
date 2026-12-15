import { PREGUNTA_MI_ARGENTINA_IDEAL } from '@v2/shared';

import { Compartir } from '../comun/Compartir';

const PREGUNTA = {
  kicker: 'Mi Argentina ideal',
  texto: PREGUNTA_MI_ARGENTINA_IDEAL,
  pie: 'Participación voluntaria',
  llamado: '¿Y vos?',
  bajada: 'Podés opinar o escribir',
};

/** La invitación nunca atribuye a la campaña la frase de una persona. */
export function CompartirVision() {
  return (
    <section aria-label="Compartir la pregunta" className="flex flex-col gap-3">
      <Compartir
        contenido={PREGUNTA}
        enlace="/mi-argentina-ideal"
        texto={PREGUNTA_MI_ARGENTINA_IDEAL}
        rotulo="Compartir la pregunta"
        nombreDeArchivo="mi-argentina-ideal-pregunta.png"
      />
    </section>
  );
}
