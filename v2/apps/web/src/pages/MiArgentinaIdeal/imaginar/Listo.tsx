import { useMemo } from 'react';
import { Link } from 'wouter';

import { ProximoAvance } from '../../Campanas/Avances';
import { FraseCampana } from '../../Imaginar/FraseCampana';
import { AgendarDevolucion } from '../comun/AgendarDevolucion';
import { Compartir } from '../comun/Compartir';
import { deDonde } from '../comun/lugar';
import { ProbarEnPareja } from '../comun/ProbarEnPareja';

import { ROTULO, TituloDePantalla } from './piezas';

import type { Publicado } from './usePublicarIdeal';
import type { ContenidoDeImagen } from '../comun/imagen-para-compartir';

import { EnlaceAccion } from '~/components/participacion/Elementos';
import { useAuth } from '~/lib/auth/use-auth';

/** El recibo y el retiro quedan a la vista antes de ofrecer compartir. */
export function Listo({
  publicado,
  volverAMirar,
  entraAMirar,
  provincia,
  tema,
}: {
  publicado: Publicado;
  /** Se llegó desde la tarjeta de escribir de Mirar: se vuelve ahí. */
  volverAMirar: boolean;
  entraAMirar: boolean;
  provincia: string | null;
  tema: string | null;
}) {
  const auth = useAuth();
  const { recibo, campana, linea, cedio } = publicado;
  const contenido = useMemo<ContenidoDeImagen>(
    () => ({
      kicker: `Alguien de ${deDonde(provincia)} imagina`,
      texto: linea,
      pie: tema ?? 'Mi Argentina ideal',
      llamado: '¿Y vos?',
      bajada: 'Sumá el tuyo en Mi Argentina ideal',
    }),
    [provincia, linea, tema],
  );
  const edicion = recibo.contexto?.edicion ?? campana?.edicion ?? campana?.revision ?? null;
  const avance =
    campana && edicion ? `/campanas/${campana.slug}/devolucion?edicion=${edicion}` : null;

  return (
    <>
      <p className={ROTULO}>Listo</p>
      <TituloDePantalla nivel={2}>Tu aporte quedó publicado.</TituloDePantalla>
      {recibo.yaExistia ? (
        <p role="status" className="text-violeta text-sm">
          Ya habíamos recibido este aporte; no lo duplicamos.
        </p>
      ) : null}
      <p className="text-tinta-75 text-[15.5px] leading-relaxed">
        {!cedio
          ? !campana
            ? 'Quedó publicado con el texto reservado: no se muestra en público. Si cambiás de idea, lo podés abrir desde tu recibo.'
            : entraAMirar
              ? 'Cuenta en la campaña con el texto reservado, así que no entra a Mirar. Si cambiás de idea, lo podés abrir desde tu recibo.'
              : 'Cuenta en la campaña con el texto reservado: no se muestra en público. Si cambiás de idea, lo podés abrir desde tu recibo.'
          : entraAMirar
            ? 'Ya está en Mirar, donde otras personas lo ven de a uno y dicen si también lo quieren.'
            : 'Ya se puede leer en el sitio.'}
      </p>
      <section aria-labelledby="titulo-recibo">
        <h3 id="titulo-recibo" className="font-anton text-2xl">
          Tu recibo
        </h3>
        <div className="bg-papel-crudo border-papel-borde mt-2 flex flex-col gap-2 border px-4 py-3 text-[14.5px] leading-relaxed">
          <FraseCampana campana={campana} />
          {campana && edicion ? (
            <p>
              Edición {edicion}. <ProximoAvance campana={campana} />
            </p>
          ) : null}
          <p className="text-tinta-50 break-all text-sm">
            Identificador público: {recibo.idPublico}
          </p>
          <p className="text-tinta-50 text-sm">
            {cedio
              ? 'El texto se puede leer y citar sin tu nombre.'
              : 'El texto quedó reservado: el aporte cuenta sin mostrar tus palabras.'}{' '}
            Podés corregirlo hasta la primera respuesta. Podés retirarlo aun después. Las copias que
            otras personas ya guardaron pueden seguir circulando.
          </p>
          {!auth.user ? (
            <p className="text-tinta-50 text-sm">
              Este navegador conserva la autoría. Si lo compartís, alguien más podría gestionar tu
              aporte. Si borrás sus datos sin vincular una cuenta, perdés el acceso.
            </p>
          ) : null}
          <Link
            href={`/senal/${recibo.idPublico}`}
            className="text-violeta inline-flex min-h-11 items-center underline"
          >
            Ver o retirar mi aporte
          </Link>
          {avance && campana && (
            <>
              <Link
                className="text-violeta inline-flex min-h-11 items-center underline"
                href={avance}
              >
                Ver el avance
              </Link>
              <AgendarDevolucion fecha={campana.contrato.fechaDevolucion} ruta={avance} />
            </>
          )}
        </div>
      </section>
      {cedio ? (
        <Compartir
          contenido={contenido}
          // Al aporte, no a la portada: quien recibe el enlace lo puede contestar ahí (D-168).
          enlace={`/senal/${recibo.idPublico}`}
          texto={`«${linea}» ¿Vos también lo querés? Contestalo o sumá el tuyo en Mi Argentina ideal.`}
          rotulo="Compartir mi aporte"
        />
      ) : null}
      <EnlaceAccion
        href={
          volverAMirar ? '/mi-argentina-ideal/mirar' : '/mi-argentina-ideal/mirar?desde=imaginar'
        }
        className="w-full justify-center text-center"
      >
        {/* Espacio duro antes de la flecha: en el teléfono no queda sola en un renglón. */}
        {volverAMirar ? 'Seguir mirando →' : 'Ahora mirá lo que imaginan otros →'}
      </EnlaceAccion>
      <Link
        className="text-violeta inline-flex min-h-11 items-center underline"
        href="/el-mapa?participar=directo"
      >
        ¿Querés contar cómo es hoy en tu zona?
      </Link>
      <ProbarEnPareja />
    </>
  );
}
