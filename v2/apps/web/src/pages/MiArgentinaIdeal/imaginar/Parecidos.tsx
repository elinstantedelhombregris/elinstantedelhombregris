import { MINIMO_PARA_PARECIDOS } from '@v2/shared';
import { useState } from 'react';

import { deDonde } from '../comun/lugar';

import { BotonAccion } from '~/components/participacion/Elementos';
import { ApiError } from '~/lib/api';
import { useParecidos, useSumarmeAParecido } from '~/lib/queries/parecidos';

/**
 * «Otras personas imaginan algo parecido» (spec §3, entrega 2): hasta tres aportes
 * que ya existen y se parecen en las palabras a lo que la persona está escribiendo.
 * «Me sumo» cuenta como «Yo también» en Mirar, y no impide publicar el propio.
 *
 * Una respuesta tardía sólo aparece si sigue siendo la frase consultada.
 */
export function Parecidos({ texto, provinciaId }: { texto: string; provinciaId: number | null }) {
  const parecidos = useParecidos();
  const sumarme = useSumarmeAParecido();
  const [sumados, setSumados] = useState<ReadonlySet<string>>(() => new Set());
  const [fallo, setFallo] = useState<string | null>(null);
  const [desactualizada, setDesactualizada] = useState<string | null>(null);
  if (texto.replace(/[^\p{L}]/gu, '').length < MINIMO_PARA_PARECIDOS) return null;
  const vigente = texto === parecidos.variables;
  const lista = vigente ? (parecidos.data ?? []) : [];

  const sumar = (id: string, textoVisto: string) => {
    setFallo(null);
    sumarme.mutate(
      { id, provinciaId, textoVisto },
      {
        onSuccess: () => {
          setSumados((antes) => new Set(antes).add(id));
        },
        onError: (error) => {
          if (error instanceof ApiError && (error.status === 404 || error.status === 409)) {
            setDesactualizada(texto);
            parecidos.reset();
            return;
          }
          setFallo(id);
        },
      },
    );
  };

  return (
    <section
      aria-label="Buscar ideas parecidas"
      className="border-papel-borde flex flex-col gap-3 border-t pt-4"
    >
      <p id="parecidos-aviso" className="text-tinta-75 text-sm leading-relaxed">
        Si buscás, enviamos esta frase al servidor de ¡BASTA! para compararla con aportes públicos
        de Mi Argentina ideal. La búsqueda no publica tu frase. En este ensayo para personas adultas
        usá un ejemplo ficticio. Procesamos datos en Estados Unidos.{' '}
        <a className="underline" href="/politica-privacidad" target="_blank" rel="noreferrer">
          Política de privacidad
        </a>
      </p>
      <BotonAccion
        type="button"
        tono="papel"
        className="self-start"
        aria-describedby="parecidos-aviso"
        ocupado={parecidos.isPending}
        disabled={sumarme.isPending}
        onClick={() => {
          setFallo(null);
          setDesactualizada(null);
          parecidos.mutate(texto);
        }}
      >
        {parecidos.isPending ? 'Buscando…' : 'Buscar aportes parecidos'}
      </BotonAccion>
      {desactualizada === texto ? (
        <p role="alert" className="text-sello text-sm">
          El aporte cambió o ya no está disponible. No se guardó tu respuesta. Buscá de nuevo para
          revisar los aportes actuales.
        </p>
      ) : null}
      {vigente && parecidos.isError ? (
        <p role="status">No pudimos buscar. Podés reintentar o seguir sin buscar.</p>
      ) : null}
      {vigente && parecidos.isSuccess && lista.length === 0 ? (
        <p role="status">No encontramos aportes parecidos.</p>
      ) : null}
      {lista.length ? (
        <>
          <h3 id="parecidos-titulo" className="font-anton text-[22px] leading-tight">
            Otras personas imaginan algo parecido
          </h3>
          <p className="text-tinta-50 text-sm leading-relaxed">
            Se parecen en las palabras. Sumarte cuenta como «Yo también». Guardamos la respuesta y
            la provincia que elijas con tu cuenta o con una cookie de hasta un año en este
            navegador. Podés publicar tu propia frase por separado.
          </p>
          <ul className="flex flex-col gap-3">
            {lista.map((p) => (
              <li
                key={p.id}
                className="bg-papel-crudo border-papel-borde flex flex-col gap-3 border px-4 py-3"
              >
                <p className="font-space text-tinta-50 text-[11px] font-bold uppercase tracking-[0.12em]">
                  Alguien de {deDonde(p.provincia)} imagina
                </p>
                <p
                  id={`parecido-${p.id}`}
                  className="font-archivo text-tinta text-[17px] font-semibold leading-snug"
                >
                  «{p.texto}»
                </p>
                {sumados.has(p.id) ? (
                  <p
                    role="status"
                    className="font-space text-violeta text-xs font-bold uppercase tracking-[0.08em]"
                  >
                    Te sumaste
                  </p>
                ) : (
                  <BotonAccion
                    type="button"
                    tono="papel"
                    className="min-h-11 self-start px-5 py-3"
                    aria-describedby={`parecido-${p.id}`}
                    disabled={sumarme.isPending}
                    ocupado={sumarme.isPending && sumarme.variables.id === p.id}
                    onClick={() => {
                      sumar(p.id, p.texto);
                    }}
                  >
                    Me sumo
                  </BotonAccion>
                )}
                {fallo === p.id ? (
                  <p role="alert" className="text-sello text-sm">
                    No pudimos sumarte. Probá de nuevo.
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
