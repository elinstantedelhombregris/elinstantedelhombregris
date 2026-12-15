import { TEXTO_RESERVADO } from '@v2/shared';
import { useState } from 'react';

import { Papelito } from '../comun/Papelito';

import { ENLACE_VOLVER, ROTULO, TituloDePantalla } from './piezas';

import type { AporteEnCurso } from './datos';
import type { ErrorDePublicar } from './usePublicarIdeal';
import type { ReactNode } from 'react';

import { BotonAccion, ErrorOperacion } from '~/components/participacion/Elementos';
import { useAuth } from '~/lib/auth/use-auth';

/**
 * La tercera pantalla: la vista previa, quién puede leerlo, un solo consentimiento y un
 * solo botón (spec §3). La elección de quién puede leerlo no viene marcada (P1): ceder
 * el texto es de la persona.
 */
export function PantallaPublicar({
  aporte,
  cambiar,
  volver,
  publicar,
  enviando,
  error,
  bloqueo,
  destino,
  entraAMirar,
  nombreCampana,
  provincia,
  tema,
}: {
  aporte: AporteEnCurso;
  cambiar: (parcial: Partial<AporteEnCurso>) => void;
  volver: () => void;
  publicar: () => void;
  enviando: boolean;
  error: ErrorDePublicar | null;
  /** Por qué la campaña no recibe aportes ahora, si no los recibe. */
  bloqueo: string | null;
  /** A dónde va el aporte, dicho antes de publicar. */
  destino: ReactNode;
  /** El aporte entra en la campaña nacional, que es la que alimenta Mirar. */
  entraAMirar: boolean;
  /** «Mi Argentina ideal» o «la campaña «…»». */
  nombreCampana: string;
  provincia: string | null;
  tema: string | null;
}) {
  const [falta, setFalta] = useState('');
  // Al volver atrás o cambiar de campaña la vista previa se monta de nuevo.
  const [aceptacion, setAceptacion] = useState<number | null | undefined>(undefined);
  const reservado = aporte.lectura === 'reservado';
  const auth = useAuth();
  const cuenta = auth.user?.id ?? null;
  const acepta = aceptacion === cuenta;

  const alPublicar = () => {
    if (aporte.lectura === null) {
      setFalta('Elegí quién puede leerlo. Las dos opciones publican tu aporte.');
      return;
    }
    if (!acepta) {
      setFalta('Marcá que querés publicarlo.');
      return;
    }
    setFalta('');
    publicar();
  };

  const OPCIONES = [
    {
      valor: 'libre',
      titulo: 'Que cualquiera lo pueda leer y citar, sin tu nombre.',
      detalle: entraAMirar ? 'Entra a Mirar.' : 'Se lee en el sitio.',
    },
    {
      valor: 'reservado',
      titulo: 'Que cuente, pero que el texto quede reservado.',
      detalle: entraAMirar ? 'No entra a Mirar.' : 'El texto no se muestra en público.',
    },
  ] as const;

  return (
    <>
      <button type="button" className={ENLACE_VOLVER} disabled={enviando} onClick={volver}>
        ← Volver a tu aporte
      </button>
      <p className={ROTULO}>Imaginar · 3 de 3</p>
      <TituloDePantalla nivel={2}>Así lo van a ver</TituloDePantalla>
      <p aria-live="polite" className="text-tinta-75 text-[15px] leading-relaxed">
        {reservado
          ? 'Tu aporte cuenta. El tema y la provincia que elegiste pueden verse, pero tu frase queda reservada.'
          : aporte.lectura === 'libre'
            ? 'Esta es la frase que se va a publicar y que otras personas podrán copiar.'
            : 'Si elegís que cualquiera pueda leerlo, se verá esta frase. Podés reservar el texto.'}
      </p>
      <Papelito
        id="propio"
        texto={reservado ? TEXTO_RESERVADO : aporte.linea.trim()}
        provincia={provincia}
        tema={tema}
        quieto
        propio
      />
      {reservado ? (
        <p className="text-tinta-75 break-words text-sm leading-relaxed">
          <strong>Frase que se guardará en el servidor, fuera de la vista pública</strong>
          <br />«{aporte.linea.trim()}»
        </p>
      ) : null}
      <fieldset disabled={enviando} className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className={`${ROTULO} mb-2.5`}>¿Quién puede leerlo?</legend>
        {OPCIONES.map((o) => (
          <label
            key={o.valor}
            className="border-papel-borde bg-papel-crudo has-[:checked]:border-tinta grid cursor-pointer grid-cols-[22px_1fr] items-start gap-2.5 border-[1.5px] p-3.5 has-[:checked]:shadow-[inset_4px_0_0_#5227CC]"
          >
            <input
              type="radio"
              name="imaginar-lectura"
              value={o.valor}
              checked={aporte.lectura === o.valor}
              onChange={() => {
                cambiar({ lectura: o.valor });
                setAceptacion(undefined);
                setFalta('');
              }}
              className="accent-violeta mt-0.5 h-[18px] w-[18px]"
            />
            <span>
              <strong className="block font-semibold">{o.titulo}</strong>{' '}
              <span className="text-tinta-50 text-[13.5px]">{o.detalle}</span>
            </span>
          </label>
        ))}
        {!reservado && (
          <p className="text-tinta-75 text-sm leading-relaxed">
            Si permitís que se lea y cite, cualquiera puede copiar y adaptar la frase, incluso para
            usos comerciales, con atribución según la licencia{' '}
            <a
              className="underline"
              href="https://creativecommons.org/licenses/by/4.0/deed.es"
              target="_blank"
              rel="noreferrer"
            >
              CC BY 4.0
            </a>
            . Si retirás el aporte, no podemos recuperar copias que ya circulan.
          </p>
        )}
      </fieldset>
      <p className="text-tinta-75 text-sm leading-relaxed">
        {auth.user
          ? 'Podés consultar y retirar el aporte desde Mi espacio con tu cuenta.'
          : 'Sin cuenta, una cookie conserva el acceso hasta un año en este navegador. Si compartís el dispositivo, otras personas podrían leerlo y retirarlo, aunque reserves la frase. Si borrás los datos del navegador, perdés ese acceso.'}
      </p>
      <p className="text-tinta-75 text-sm leading-relaxed">
        El servidor guarda la frase, incluso si la reservás. Usamos servicios en Estados Unidos.{' '}
        <a className="underline" href="/politica-privacidad" target="_blank" rel="noreferrer">
          Leer la política de privacidad
        </a>
      </p>
      <label className="grid cursor-pointer grid-cols-[22px_1fr] items-start gap-2.5 text-[15px]">
        <input
          type="checkbox"
          disabled={enviando}
          checked={acepta}
          onChange={(e) => {
            setAceptacion(e.target.checked ? cuenta : undefined);
            setFalta('');
          }}
          className="accent-violeta mt-0.5 h-[18px] w-[18px]"
        />
        <span>
          Tengo 18 años o más y participo voluntariamente con un ejemplo ficticio. Publicá mi aporte
          en {nombreCampana}
          {reservado ? ' con la frase reservada' : ''}. Se ve sin mi nombre
          {provincia ? ', con mi provincia.' : ' y sin mi provincia.'}
        </span>
      </label>
      {destino}
      <p className="text-tinta-50 text-[13.5px] leading-relaxed">
        Podés retirar tu aporte cuando quieras. Una vez que alguien lo responda o apoye, ya no
        podrás cambiar la frase.
      </p>
      <ErrorOperacion mensaje={falta || error?.mensaje} className="my-0" />
      {error?.codigo === 'DATOS_PERSONALES' ? (
        <button type="button" className={ENLACE_VOLVER} onClick={volver}>
          Volver a tu aporte para sacarlo
        </button>
      ) : null}
      <BotonAccion
        type="button"
        className="w-full justify-center"
        motivo={bloqueo}
        ocupado={enviando}
        onClick={alPublicar}
      >
        {enviando ? 'Publicando tu aporte…' : 'Publicar mi aporte'}
      </BotonAccion>
    </>
  );
}
