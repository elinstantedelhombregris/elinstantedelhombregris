/**
 * Copy estático de La idea (spec docs/specs/2026-07-22-la-idea-papel-y-tinta.md).
 * Las únicas cifras de la página son PLAN_COUNT (registry MDX, real; vive en
 * `Planes/la-prueba-data`) y el conteo de voces del Cap III (useVocesCount,
 * API real).
 */

export interface RolRow {
  num: string;
  a: string;
  b: string;
  body: string;
}

export const ROLES: readonly RolRow[] = [
  {
    num: '01',
    a: 'La ciudadanía',
    b: 'diseña.',
    body: 'Vos sabés qué te hace falta. Alguien puede querer lo mismo y disentir con tu propuesta. Vamos a mostrar los acuerdos, las diferencias y lo que todavía no sabemos. Nadie firma en tu nombre.',
  },
  {
    num: '02',
    a: 'El Estado',
    b: 'administra.',
    body: 'Cada problema tiene una autoridad con facultades y límites. Antes de hacer un pedido, buscamos quién puede resolverlo y con qué recursos. Queremos saber a quién le mejora la vida y quién carga con el costo.',
  },
  {
    num: '03',
    a: 'La política',
    b: 'ejecuta.',
    body: 'Si presentamos un pedido autorizado, publicamos a quién llegó, la fecha y la respuesta. Si no consta una respuesta, decimos hasta cuándo consultamos. Podemos seguir por las vías cívicas y hacer juntos lo que esté a nuestro alcance.',
  },
];

export interface CicloPaso {
  label: string;
  acento?: 'violeta' | 'verde';
}

export const CICLO: readonly CicloPaso[] = [
  { label: 'tu aporte', acento: 'violeta' },
  { label: 'campañas' },
  { label: 'fichas' },
  { label: 'pruebas' },
  { label: 'revisión', acento: 'verde' },
];

export interface SinLiderCard {
  stamp: string;
  body: string;
}

export const SIN_LIDER: readonly SinLiderCard[] = [
  {
    stamp: 'Relevo',
    body: 'Queremos que otro equipo pueda continuar sin pedirle permiso a Juan. Hoy dependemos de personas que coordinan, moderan y mantienen el sitio. Nos falta probar el relevo.',
  },
  {
    stamp: 'Sin partido',
    body: 'Podés disentir con los PLANes y participar igual. Un aporte, una opinión, una firma y ofrecer tu tiempo son decisiones distintas. Cada una requiere tu propia elección.',
  },
  {
    stamp: 'Decisión propia',
    body: 'Tu silencio no firma nada. Si algo te preocupa, podés pasar, señalar un costo que se nos escapó o proponer una forma de comprobarlo. También podés cambiar de idea.',
  },
];
