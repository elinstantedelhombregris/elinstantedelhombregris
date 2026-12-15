import { diasHasta, fraseDeFecha, numero } from './formato';

import type { VisionCampana } from '@v2/shared';

import { Kicker } from '~/components/papel/primitives';

function valor(n: number | null) {
  return typeof n === 'number' ? numero(n) : '—';
}

export function Cabecera({
  campana,
  cifras,
  ahora,
  calculadaEn,
}: Pick<VisionCampana, 'campana' | 'cifras' | 'calculadaEn'> & { ahora: number }) {
  const dias = diasHasta(campana.recibeHasta, ahora);
  const fecha = campana.recibeAportes ? fraseDeFecha(dias) : 'sin recepción de aportes';
  const corte = new Date(calculadaEn).toLocaleString('es-AR', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'America/Argentina/Buenos_Aires',
  });
  return (
    <header className="flex flex-col gap-3">
      <Kicker color="tinta" className="font-bold tabular-nums">
        {[campana.titulo, `edición ${numero(campana.edicion)}`, fecha].filter(Boolean).join(' · ')}
      </Kicker>
      <h1 className="font-anton text-[clamp(34px,9vw,52px)] font-normal leading-[1.02] [text-wrap:balance]">
        Qué se dijo hasta ahora
      </h1>
      <p className="text-tinta-75 text-[16px] leading-relaxed">
        Participó quien quiso. Esto describe lo que dijo ese grupo. No es una encuesta del país.
      </p>
      <p className="font-space text-tinta-50 text-[12px]">
        Corte del <time dateTime={calculadaEn}>{corte}</time> · hora argentina
      </p>
      <dl className="border-t-tinta border-b-papel-borde grid grid-cols-2 border-b border-t-2 sm:grid-cols-4">
        <Cifra valor={valor(cifras.personas)} rotulo="navegadores" />
        <Cifra valor={valor(cifras.opiniones)} rotulo="opiniones" />
        <Cifra valor={valor(cifras.pasos)} rotulo="pases" />
        <Cifra valor={numero(cifras.provincias)} extra=" de 24" rotulo="provincias con base" />
      </dl>
      <p className="text-tinta-75 text-sm">
        Contamos identificadores de navegador. Una persona puede usar varios o compartir uno. «Yo
        también» y «Yo no» son opiniones. Los pases se cuentan aparte.
      </p>
      {Object.values(cifras).includes(null) ? (
        <p className="text-tinta-75 text-sm">
          El guion protege un grupo chico o un total que permitiría deducirlo.
        </p>
      ) : null}
    </header>
  );
}

function Cifra({ valor, extra, rotulo }: { valor: string; extra?: string; rotulo: string }) {
  return (
    <div className="flex flex-col-reverse py-3 pr-2">
      <dt className="font-space text-tinta-50 text-[11px] font-bold uppercase tracking-[0.12em]">
        {rotulo}
      </dt>
      <dd className="font-anton text-[32px] tabular-nums leading-none">
        {valor}
        {extra ? <span className="text-[18px]">{extra}</span> : null}
      </dd>
    </div>
  );
}
