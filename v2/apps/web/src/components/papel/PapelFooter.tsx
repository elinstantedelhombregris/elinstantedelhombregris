import { Link, useLocation } from 'wouter';

import {
  FALTA_HREF,
  FALTA_LABEL,
  PAPEL_NAV_ALL,
  QUIEN_HREF,
  QUIEN_LABEL,
  SUMATE_LABEL,
} from './papel-nav';

import { APORTAR_HREF } from '~/lib/participacion/aportar';

const PRINCIPIOS = [
  'Abierto y auditable',
  'Anónimo si querés',
  'Sin fines de lucro',
  'Federal por diseño',
];

/**
 * Footer papel: wordmark gigante en outline, recorrido, principios y el
 * siguiente paso. Página oscura (#16130E) según el sistema.
 *
 * El recorrido es el mismo del header (`PAPEL_NAV_ALL`): las cuatro puertas y
 * «Sumate». El mapa y la Radiografía cuelgan de Mi Argentina ideal y no se
 * repiten acá.
 */
export function PapelFooter() {
  // Sólo el camino, sin la consulta: ahí viajan las llaves de un solo uso.
  const [ruta] = useLocation();
  return (
    <footer className="bg-tinta text-papel print:hidden">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 min-[961px]:px-10">
        <div
          aria-hidden
          className="font-anton select-none text-[clamp(70px,12vw,200px)] leading-[0.9] text-transparent [-webkit-text-stroke:1px_theme(colors.oscuro.borde)]"
        >
          ¡BASTA!
        </div>

        <div className="border-oscuro-borde grid grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-10 border-b py-11 max-[960px]:grid-cols-1">
          <div>
            <div className="font-anton mb-3.5 text-xl">El instante del hombre gris</div>
            <p className="text-oscuro-meta m-0 max-w-[300px] text-pretty text-sm leading-relaxed">
              ¿Qué podemos cuidar juntos, incluso cuando pensamos distinto? Participar es voluntario
              y no implica afiliación.
            </p>
          </div>

          <div>
            <div className="font-space text-oscuro-meta mb-4 text-[11px] font-bold uppercase tracking-[0.14em]">
              Recorrido
            </div>
            <div className="flex flex-col gap-2.5">
              {PAPEL_NAV_ALL.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-oscuro-secundario hover:text-papel text-sm transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-space text-oscuro-meta mb-4 text-[11px] font-bold uppercase tracking-[0.14em]">
              Principios
            </div>
            <div className="text-oscuro-meta flex flex-col gap-2.5 text-sm">
              {PRINCIPIOS.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>

          <div>
            <div className="font-space text-oscuro-meta mb-4 text-[11px] font-bold uppercase tracking-[0.14em]">
              El siguiente paso
            </div>
            <p className="text-oscuro-meta m-0 mb-4 text-sm leading-relaxed">
              Contanos qué querrías que fuera posible en tu vida.
            </p>
            <Link
              href={APORTAR_HREF}
              className="bg-violeta font-space text-papel hover:bg-papel hover:text-tinta block w-full px-4 py-[15px] text-center text-xs font-bold uppercase tracking-[0.1em] transition-colors"
            >
              {SUMATE_LABEL}
            </Link>
          </div>
        </div>

        <div className="font-space text-oscuro-meta flex flex-wrap justify-between gap-4 pt-6 text-[11px] max-[560px]:flex-col">
          <span className="flex flex-wrap items-center gap-2">
            <Link href="/datos-abiertos" className="hover:text-papel underline">
              Datos abiertos
            </Link>
            <span aria-hidden>·</span>
            <Link href="/fuentes" className="hover:text-papel underline">
              Fuentes y geografía
            </Link>
            <span aria-hidden>·</span>
            <Link href="/politica-privacidad" className="hover:text-papel underline">
              Privacidad
            </Link>
            <span aria-hidden>·</span>© 2026 ¡BASTA! — El instante del hombre gris
            <span aria-hidden>·</span>
            {/* Única puerta de entrada de toda la página: no está en el
                recorrido ni en el header, a propósito. */}
            <Link href={QUIEN_HREF} className="hover:text-papel underline transition-colors">
              {QUIEN_LABEL}
            </Link>
            <span aria-hidden>·</span>
            {/* La cuarta boca del canal de escucha, y la que está en todas las
                páginas (spec 2026-08-12-lo-que-falta.md §2.8). Va acá abajo y
                no en el recorrido: es una puerta que tiene que estar siempre y
                no pedir nada, no una sección que compita con las del header.
                Le pasa la página desde la que se sale, en el estado de la
                navegación: la spec lo pedía y el enlace no lo hacía (D-162). */}
            <Link
              href={FALTA_HREF}
              state={{ desde: ruta }}
              className="hover:text-papel underline transition-colors"
            >
              {FALTA_LABEL}
            </Link>
            {/* La simulación vivía acá, como tercera inquilina de la franja. Salió
                del recorrido (spec 2026-10-19 §7, D4): su dirección sigue andando
                como laboratorio del motor, pero ninguna puerta la ofrece. */}
          </span>
          <span>Diseño abierto · revisión continua</span>
        </div>
      </div>
    </footer>
  );
}
