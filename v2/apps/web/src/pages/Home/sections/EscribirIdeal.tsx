import { PREGUNTA_MI_ARGENTINA_IDEAL, recibeAportes } from '@v2/shared';
import { useId, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'wouter';

import type { CampanaPublica } from '@v2/shared';
import type { EstadoPiloto } from '~/lib/queries/estado-piloto';

import { IMAGINAR_HREF, MIRAR_HREF } from '~/components/papel/papel-nav';
import { Kicker } from '~/components/papel/primitives';
import { CAMPO } from '~/components/participacion/constantes';
import { despertar } from '~/lib/despertar';
import { LIMITE_APORTE } from '~/lib/participacion/texto-aporte';
import { guardarTextoEnCurso } from '~/lib/participacion/texto-en-curso';
import { useAutoAltura } from '~/lib/participacion/useAutoAltura';
import { cn } from '~/lib/utils';
import { ProximoAvance } from '~/pages/Campanas/Avances';
import { fechaCampana } from '~/pages/Campanas/presentacion';

const AVISO_VACIO = 'Escribí aunque sea una frase para seguir.';

export interface EntradaPiloto {
  campana?: CampanaPublica | undefined;
  estado?: EstadoPiloto | undefined;
  sinConexion?: boolean;
}
const ACCION =
  'inline-flex min-h-12 items-center justify-center border border-violeta bg-violeta px-2 py-2 text-center text-base font-bold text-white hover:bg-tinta focus-visible:outline-offset-4';

export function EscribirIdeal({ campana, estado, sinConexion }: EntradaPiloto) {
  const pausa = estado?.pausa === true;
  const demo = estado?.demo === true;
  const cerrada = !demo && campana && !recibeAportes(campana);
  const avance = campana
    ? `/campanas/${campana.slug}/devolucion?edicion=${campana.edicion ?? campana.revision}`
    : '/mi-argentina-ideal';
  const id = useId();
  const [, navegar] = useLocation();
  const [texto, setTexto] = useState('');
  const [aviso, setAviso] = useState(false);
  const campo = useRef<HTMLTextAreaElement>(null);
  useAutoAltura(campo, texto);

  const idCampo = `${id}-campo`;
  const idPista = `${id}-pista`;
  const idAviso = `${id}-aviso`;

  const seguir = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    if (pausa || cerrada) return;
    if (texto.trim() === '') {
      setAviso(true);
      campo.current?.focus();
      return;
    }
    guardarTextoEnCurso(texto.trim());
    // Escribir y seguir es la primera acción de verdad: el sitio se enciende acá (§10.7).
    despertar();
    navegar(IMAGINAR_HREF);
  };

  return (
    <form noValidate onSubmit={seguir} aria-labelledby={`${id}-titulo`}>
      <Kicker className="mb-4">Mi Argentina ideal · {demo ? 'Demo' : 'Ensayo'} 18+</Kicker>
      <h2
        id={`${id}-titulo`}
        className="font-anton max-w-[450px] text-[clamp(27px,2.7vw,38px)] leading-[1.12]"
      >
        <label htmlFor={idCampo}>{PREGUNTA_MI_ARGENTINA_IDEAL}</label>
      </h2>
      <p id={idPista} className="text-tinta-75 mt-3 max-w-[410px] text-pretty text-base">
        Podés disentir. Participar no implica adherir a ¡BASTA! ni apoyar sus PLANes.
      </p>
      <p className="mt-2 text-sm leading-relaxed">
        {pausa
          ? 'Pausamos la participación. Seguís pudiendo retirar o reportar un aporte.'
          : cerrada
            ? 'Esta edición ya no recibe aportes.'
            : null}{' '}
        {demo && !pausa ? (
          <strong>
            Probalo sin publicar. Tu ejemplo queda en esta pantalla y no entra al mapa.
          </strong>
        ) : campana ? (
          <>
            {campana.contrato.responsable} tiene a cargo la devolución del{' '}
            {fechaCampana(campana.contrato.fechaDevolucion)}. <ProximoAvance campana={campana} />
            <Link href={avance} className="underline">
              Ver avance y próximos pasos
            </Link>
          </>
        ) : sinConexion ? (
          'No pudimos verificar las fechas de la campaña. Confirmalas antes de publicar.'
        ) : (
          'Consultando quién coordina y cuándo responde…'
        )}
      </p>
      {!pausa && !cerrada && (
        <textarea
          ref={campo}
          id={idCampo}
          name="ideal"
          rows={3}
          maxLength={LIMITE_APORTE}
          autoComplete="off"
          placeholder="En mi Argentina ideal…"
          value={texto}
          aria-invalid={aviso || undefined}
          aria-describedby={aviso ? `${idPista} ${idAviso}` : idPista}
          onChange={(evento) => {
            setTexto(evento.target.value);
            if (aviso) setAviso(false);
          }}
          className={cn(
            CAMPO,
            'placeholder:text-tinta-50 mt-4 max-h-[50vh] min-h-24 resize-none text-[17px]',
            aviso && 'border-sello',
          )}
        />
      )}
      {aviso ? (
        <p id={idAviso} role="alert" className="text-sello mt-2 text-sm">
          {AVISO_VACIO}
        </p>
      ) : null}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {!pausa && !cerrada && (
          <button type="submit" className={ACCION}>
            Escribir una idea
          </button>
        )}
        {!pausa && (demo || estado?.hayTarjetas !== false) && (
          <Link href={MIRAR_HREF} className={ACCION}>
            Opinar sobre ideas
          </Link>
        )}
        {!pausa && !demo && !sinConexion && estado?.hayTarjetas === false && (
          <p className="self-center text-sm">Todavía no hay ideas disponibles para opinar.</p>
        )}
      </div>
      <p className="font-space text-tinta-75 mt-3 text-xs">No hace falta cuenta.</p>
      <p className="text-tinta-75 mt-2 text-sm">
        {demo
          ? 'Las tarjetas son ficticias. Podés probar las tres respuestas sin que se cuenten.'
          : 'Al mirar ideas se guarda un identificador del navegador para evitar respuestas repetidas.'}{' '}
        <Link href="/politica-privacidad" className="underline">
          Privacidad
        </Link>
      </p>
    </form>
  );
}
