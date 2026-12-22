// Modelo del análisis «Cuando el sueldo deje de alcanzar» (no adoptado).
// Node 22, sin dependencias, sin red, sin base de datos:
//   node docs/analisis/2026-12-22-economia-automatizada/modelo.mjs            (desde v2/)
//   Para regenerar la tabla publicada: agregar  > docs/analisis/2026-12-22-economia-automatizada/resultados.md
// Todo en dólares constantes de 2026. Cada dato con [F] tiene fuente en fuentes.md;
// cada [S] es un supuesto de este análisis: cambiarlo y volver a correr.

// ───────────────────────── Datos y supuestos ─────────────────────────
const PIB26 = 768.2; // [F] miles de M USD, FMI WEO oct-2026
const G = 0.025; // [S] crecimiento real anual
const ADULTOS = {
  2026: 34970989,
  2030: 36531875,
  2036: 38680292,
  2040: 39334638, // [F] INDEC, 18 y más
};
const MENORES = { 2026: 11495699, 2030: 10212514, 2036: 8519144, 2040: 8179478 }; // [F] INDEC, 0-17
const CUMPLEN18 = { 2026: 735909, 2036: 689413, 2040: 502225 }; // [F] INDEC
const AUH = 99; // [F] valor pleno mensual, dic-2026
const CBA = 154; // [F] canasta alimentaria por adulto equivalente, nov-2026
const CBT = 345; // [F] canasta total por adulto equivalente, nov-2026
const TC_NOV = 1592; // [F] BCRA, promedio nov-2026 (las canastas son de noviembre)
const TC = 1648.3; // [F] BCRA, promedio dic-2026
const SMVM = 406400 / TC; // [F] salario mínimo dic-2026; también es el tope del seguro de desempleo

const pib = (a) => PIB26 * (1 + G) ** (a - 2026);
const interp = (tabla) => (a) => {
  const k = Object.keys(tabla)
    .map(Number)
    .sort((x, y) => x - y);
  if (a >= k.at(-1)) return tabla[k.at(-1)]; // después de 2040 INDEC no proyecta: se deja fijo
  const i = k.findIndex((x) => x > a) - 1;
  const [x0, x1] = [k[i], k[i + 1]];
  return tabla[x0] + ((tabla[x1] - tabla[x0]) * (a - x0)) / (x1 - x0);
};
const adultos = interp(ADULTOS);
const menores = interp(MENORES);
// los montos por persona acompañan al PIB por adulto; si no, el piso «se abarata» sólo porque se atrasa
const idx = (a) => pib(a) / adultos(a) / (PIB26 / adultos(2026));

const f = (x, d = 0) =>
  x.toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d });
const p = (x, d = 1) => `${f(x * 100, d)}%`;
const tabla = (cab, filas) => {
  console.log(`| ${cab.join(' | ')} |`);
  console.log(`|${cab.map(() => '---').join('|')}|`);
  for (const r of filas) console.log(`| ${r.join(' | ')} |`);
  console.log('');
};
const h = (t) => console.log(`\n## ${t}\n`);

console.log('# Resultados del modelo\n');
console.log(
  'Generado por `modelo.mjs`. Dólares constantes de 2026. No editar a mano: cambiar un supuesto en el script y volver a correrlo.',
);
console.log(
  '\n**[S]** marca un supuesto de este análisis. Las fuentes de los datos están en `fuentes.md`.',
);

// ───────────────────────── 1. El hueco del dividendo de PLANREP ─────────────────────────
h('1. Qué haría falta para pagar el dividendo de PLANREP (Tabla 22)');
const REGLA = 0.04; // la regla más generosa que se defiende; la prudente es 0,03
tabla(
  [
    'Fase',
    'Año',
    'USD/mes',
    'Costo anual, sólo adultos (miles de M)',
    '% del PIB de ese año',
    'Capital necesario al 4%',
    'En PIB de ese año',
    'Al 3%',
  ],
  [
    ['Expansión', 2037, 150],
    ['Expansión', 2043, 300],
    ['Régimen', 2043, 400],
    ['Régimen', 2043, 800],
  ].map(([n, a, m]) => {
    const c = (m * 12 * adultos(a)) / 1e9;
    return [
      n,
      a,
      m,
      f(c),
      p(c / pib(a)),
      f(c / REGLA),
      `${f(c / REGLA / pib(a), 1)}×`,
      `${f(c / 0.03 / pib(a), 1)}×`,
    ];
  }),
);
const c400 = (400 * 12 * adultos(2043)) / 1e9;
console.log(
  `Techo absoluto de la Licencia Social: 7% de TODO el PIB de 2043 = USD ${f(0.07 * pib(2043))} mil M. El extremo bajo del dividendo cuesta ${f(c400)} mil M.`,
);
console.log(
  `O sea: cobrando la alícuota máxima sobre cada peso producido en el país, automatizado o no, la licencia pagaría USD ${f((0.07 * pib(2043) * 1e9) / adultos(2043) / 12)} por adulto y por mes.`,
);
console.log(
  `PIB 2043 supuesto: USD ${f(pib(2043))} mil M. Con crecimiento de 4% anual sería ${f(PIB26 * 1.04 ** 17)} mil M y el extremo bajo costaría ${p(c400 / (PIB26 * 1.04 ** 17))} del PIB.`,
);

// ───────────────────────── 2. El fondo ─────────────────────────
// aporte(a): fracción del PIB. pago: regla sobre el saldo inicial. desde: año en que empieza a pagar.
function fondo({ aporte, r, pago, desde = 2027, inicio = 2027, g = G }) {
  const P = (a) => PIB26 * (1 + g) ** (a - 2026);
  let s = 0;
  const out = {};
  for (let a = inicio; a <= 2061; a++) {
    const d = a >= desde ? s * pago : 0;
    s = (s - d) * (1 + r) + (typeof aporte === 'function' ? aporte(a, P) : aporte) * P(a);
    out[a] = { saldo: s, sostenible: s * pago };
  }
  return out;
}
const mes = (x, a) => (x * 1e9) / adultos(a) / 12;

h('2a. La estimación de partida: 1% del PIB por año desde 2027');
tabla(
  [
    'Retorno real',
    'Regla',
    'Retiros',
    'Año 10, USD/mes por adulto',
    'Año 20',
    'Año 30',
    'Saldo año 30, % PIB',
  ],
  [
    [0.04, 0.04, 2100],
    [0.05, 0.04, 2100],
    [0.04, 0.04, 2027],
    [0.05, 0.04, 2027],
    [0.044, 0.03, 2027],
  ].map(([r, pg, d]) => {
    const x = fondo({ aporte: 0.01, r, pago: pg, desde: d });
    return [
      p(r),
      p(pg),
      d === 2100 ? 'ninguno hasta ese año' : 'todos los años',
      ...[2036, 2046, 2056].map((a) => f(mes(x[a].sostenible, a), 1)),
      p(x[2056].saldo / pib(2056), 0),
    ];
  }),
);

h('2b. Fuentes que el fondo podría juntar (miles de M USD por año)');
// Regalías de hidrocarburos: 2,6 en 2025 [F] y ~3,6 anualizado en 2026 [F]. Sólo se aporta una parte del INCREMENTO sobre 3,6.
const FUENTES = {
  bajo: {
    regaliasHidro2036: 4.5,
    cuotaIncremento: 0.15,
    mineria2036: 0.4,
    cuotaMineria: 0.15,
    participaciones2036: 0.1,
    nacion: 0,
  },
  central: {
    regaliasHidro2036: 7,
    cuotaIncremento: 0.3,
    mineria2036: 0.8,
    cuotaMineria: 0.3,
    participaciones2036: 0.4,
    nacion: 0,
  },
  alto: {
    regaliasHidro2036: 11,
    cuotaIncremento: 0.5,
    mineria2036: 1.8,
    cuotaMineria: 0.5,
    participaciones2036: 1.2,
    nacion: 0.0025,
  },
}; // [S] todos. Sólo el alto suma presupuesto nacional: 0,25% del PIB por año, que hoy no tiene fuente
const BASE_H = 3.6; // [F] nivel de 2026
const BASE_M = 0.1; // [F] 2023, último dato
const COSTA_AFUERA = 0.1; // [F] 0,115 en 2025, de la Nación
const INICIO = 2031; // [F] el libro mayor del corpus (F08) no habilita regalías antes de la auditoría de 2031-2033
const NACION_DESDE = 2036; // [S] si alguna vez aporta la Nación, primero el piso
const rampa = (a) => Math.min(1, (a - 2026) / 10); // crecen hasta 2036 y después quedan fijas en términos reales
const partes = (q, a) => ({
  hid: Math.max(0, (q.regaliasHidro2036 - BASE_H) * rampa(a)) * q.cuotaIncremento,
  min: Math.max(0, (q.mineria2036 - BASE_M) * rampa(a)) * q.cuotaMineria,
  mar: COSTA_AFUERA,
  par: q.participaciones2036 * rampa(a),
});
const aporteDe =
  (q) =>
  (a, P = pib) => {
    const x = partes(q, a);
    return (x.hid + x.min + x.mar + x.par) / P(a) + (a >= NACION_DESDE ? q.nacion : 0);
  };
tabla(
  [
    'Escenario',
    'Hidrocarburos',
    'Minería',
    'Costa afuera',
    'Participaciones',
    'Presupuesto nacional',
    'Total 2036',
    '% del PIB 2036',
  ],
  Object.entries(FUENTES).map(([n, q]) => {
    const x = partes(q, 2036);
    return [
      n,
      f(x.hid, 2),
      f(x.min, 2),
      f(x.mar, 2),
      f(x.par, 2),
      f(q.nacion * pib(2036), 2),
      f(aporteDe(q)(2036) * pib(2036), 2),
      p(aporteDe(q)(2036), 2),
    ];
  }),
);

h('2c. Dividendo del fondo si se reparte igual entre todos los adultos del país');
console.log(
  'Primer aporte en 2031. Los años se cuentan desde ahí: 2040, 2050 y 2060. Paga desde el primer año.\n',
);
const HITOS = [2040, 2050, 2060];
tabla(
  [
    'Fuentes',
    'Retorno real',
    'Regla',
    'Crecimiento',
    ...HITOS.map((a) => `USD/mes, año ${a - 2030}`),
    ...HITOS.map((a) => `USD/año, año ${a - 2030}`),
    'Saldo año 30 (miles de M)',
    '% PIB',
  ],
  [
    ...['bajo', 'central', 'alto'].map((n) => [n, 0.044, 0.03, G]),
    ['central', 0.03, 0.03, G],
    ['central', 0.05, 0.04, G],
    ['central', 0.044, 0.03, 0.01],
  ].map(([n, r, pg, g]) => {
    const x = fondo({ aporte: aporteDe(FUENTES[n]), r, pago: pg, inicio: INICIO, g });
    return [
      n,
      p(r),
      p(pg),
      p(g),
      ...HITOS.map((a) => f(mes(x[a].sostenible, a), 1)),
      ...HITOS.map((a) => f(mes(x[a].sostenible, a) * 12)),
      f(x[2060].saldo),
      p(x[2060].saldo / (PIB26 * (1 + g) ** 34)),
    ];
  }),
);
const xc = fondo({ aporte: aporteDe(FUENTES.central), r: 0.044, pago: 0.03, inicio: INICIO });
// Con cuentas provinciales, al resto del país le llega la cuenta común: costa afuera, participaciones y 20% de lo provincial
const PROPIA = 0.8; // [S] de lo que rinde cada cuenta, 80% a los adultos de esa provincia y 20% a la cuenta común
const comunDe = (q) => (a, P) => {
  const x = partes(q, a);
  return (
    (x.mar + x.par + (x.hid + x.min) * (1 - PROPIA)) / P(a) + (a >= NACION_DESDE ? q.nacion : 0)
  );
};
console.log(
  'Con la regla de cuentas provinciales (2d), a quien vive en una provincia que no aporta le tocaría, en USD por año:\n',
);
tabla(
  ['Fuentes', '2040', '2043', '2050', '2060'],
  ['bajo', 'central', 'alto'].map((n) => {
    const x = fondo({ aporte: comunDe(FUENTES[n]), r: 0.044, pago: 0.03, inicio: INICIO });
    return [n, ...[2040, 2043, 2050, 2060].map((a) => f(mes(x[a].sostenible, a) * 12))];
  }),
);
const conNac = fondo({
  aporte: aporteDe({ ...FUENTES.central, nacion: 0.001 }),
  r: 0.044,
  pago: 0.03,
  inicio: INICIO,
});
console.log(
  `Si además la Nación pusiera 0,1% del PIB por año desde 2036, el reparto igual en el año 30 subiría a USD ${f(mes(conNac[2060].sostenible, 2060) * 12)}.`,
);
console.log(
  `Si cada año hubiera 5% de probabilidad de que un gobierno lo vacíe [S], llegaría entero al año 10 / 20 / 30 en ${[10, 20, 30].map((n) => p(0.95 ** n, 0)).join(' / ')} de los casos.`,
);
console.log(
  `Referencia: un fondo del tamaño del FGS (≈ USD 80 mil M) al 3% daría USD ${f((80 * 1e9 * 0.03) / adultos(2026))} por adulto y por año.`,
);

console.log(
  'Los adultos del país quedan fijos después de 2040, último año del INDEC: si siguen creciendo, los montos de 2050 y 2060 son algo menores.',
);

h('2d. Una cuenta provincial: Neuquén');
const NQN = { cuota: 0.639, adultos: { 2026: 530359, 2036: 611182, 2040: 630055 } }; // [F] Energía 2025; INDEC, 18 y más
// después de 2040 sigue al ritmo de 2036-2040 [S]
const adN = (a) =>
  a <= 2040 ? interp(NQN.adultos)(a) : 630055 + ((630055 - 611182) / 4) * (a - 2040);
tabla(
  [
    'Fuentes',
    'Aporte de Neuquén en 2036 (M USD)',
    'Aporta en 2040, USD por adulto',
    ...HITOS.map((a) => `USD/año por adulto neuquino, año ${a - 2030}`),
    'A la cuenta común, año 30 (M USD/año)',
  ],
  ['bajo', 'central', 'alto'].map((n) => {
    const x = fondo({
      aporte: (a, P) => (partes(FUENTES[n], a).hid * NQN.cuota) / P(a),
      r: 0.044,
      pago: 0.03,
      inicio: INICIO,
    });
    return [
      n,
      f(partes(FUENTES[n], 2036).hid * NQN.cuota * 1000),
      f((partes(FUENTES[n], 2040).hid * NQN.cuota * 1e9) / adN(2040)),
      ...HITOS.map((a) => f((x[a].sostenible * PROPIA * 1e9) / adN(a))),
      f(x[2060].sostenible * (1 - PROPIA) * 1000),
    ];
  }),
);
console.log(
  'La misma plata que repartida en todo el país no se nota, en la provincia que la produce sí. Pero es ahorro: repartir el aporte directamente pagaría más desde el primer día. Supone que Neuquén mantiene su parte de 2025.',
);

h('2e. El dividendo de PLANTER con las regalías que existen');
const reg = [
  ['2025, observado', 2.6 + 0.1],
  ['2026, anualizado', 3.6 + 0.15],
  ['Tabla 11.1 corregida, bajo', 4.2],
  ['Tabla 11.1 corregida, alto', 11.3],
  ['Tabla 11.1, extremo bajo', 16.5],
  ['Tabla 11.1, extremo alto', 31],
];
tabla(
  ['Ingreso anual del FSC', 'Miles de M USD', 'DCM (40%), USD/mes por adulto de 2026'],
  reg.map(([n, x]) => [n, f(x, 2), f(mes(x * 0.4, 2026), 2)]),
);
console.log(
  'Las cuatro primeras filas suponen que TODAS las provincias ceden TODAS sus regalías, que hoy ya gastan.\n',
);
const LITIO = { exp2025: 0.908, exp2035: 11.5 };
console.log(
  `Litio: la Tabla 11.1 espera regalías de USD 4,5–8,5 mil M. Exportación total de litio en 2025: ${f(LITIO.exp2025, 2)} mil M. En ene–oct 2026 el NOA ya exportó unos 1,86 mil M. Proyección oficial 2035: ${f(LITIO.exp2035, 1)} mil M; con 5% de regalía darían ${f(LITIO.exp2035 * 0.05, 2)}, con 8% (PLANEN) ${f(LITIO.exp2035 * 0.08, 2)}. Para llegar a 4,5 haría falta una regalía de ${p(4.5 / LITIO.exp2035, 0)} sobre la proyección oficial cumplida entera.`,
);

// ───────────────────────── 3. El piso, 2027-2036 ─────────────────────────
h('3a. Cuánto cuesta cada peldaño del piso (% del PIB)');
const uso = (mUSD, a) => mUSD / pib(a);
const HOY_NINEZ = 0.009; // [F] AUH + AUE + contributivas, % PIB 2026
const chicosSinNada = (a) => uso((0.09 * menores(a) * AUH * idx(a) * 12) / 1e9, a); // [F] 9% sin asignación (UCA)
const ninezUniversal = (a) =>
  uso(
    ((menores(a) * AUH * 12) / 1e9 - (HOY_NINEZ * PIB26 * menores(a)) / menores(2026)) * idx(a),
    a,
  );
const DESOCUPADOS = 1.224 / 0.637; // [F] millones, 31 aglomerados; llevado al país por población [S]
const MEDIO = SMVM * 0.75; // [S] mitad cobra el tope (un salario mínimo) y mitad, la mitad
const seguro = (a, cobertura = 0.25) =>
  uso((DESOCUPADOS * cobertura * MEDIO * idx(a) * 12) / 1e3, a);
// Vejez: la OPC costeó 462 mil altas en dos años (0,191%) más PUAM ampliada (0,2%). Acá se sostiene el ritmo, con 4% de bajas por año [S]
const vejez = (a) => 0.002 + (0.00191 * (231 * (1 - 0.96 ** (a - 2026)))) / 0.04 / 462;
const cuidado = () => 0.0081; // [F] OIT 2022, larga duración, escenario medio
const PELD = [
  ['1. Chicos sin ninguna asignación', chicosSinNada],
  ['2. Seguro de ingreso, si cobra 1 de cada 4 desocupados', (a) => seguro(a)],
  ['2. Seguro de ingreso, si cobra 1 de cada 2', (a) => seguro(a, 0.5)],
  ['2. Seguro de ingreso, si cobran todos', (a) => seguro(a, 1)],
  ['3. Asignación igual para todos los menores (incluye 1)', ninezUniversal],
  ['4. Vejez sin aportes', vejez],
  ['5. Cuidados de larga duración (OIT, medio): 497 mil empleos', cuidado],
];
tabla(
  ['Peldaño', '2027', '2030', '2036'],
  PELD.map(([n, g]) => [n, ...[2027, 2030, 2036].map((a) => p(g(a), 2))]),
);
const suma = (a, cob) => seguro(a, cob) + ninezUniversal(a) + vejez(a) + cuidado();
console.log(
  `Tope del seguro: un salario mínimo, USD ${f(SMVM)} por mes; la mitad, USD ${f(SMVM / 2)}. Montos indexados al PIB por adulto.`,
);
console.log(
  `Los dos primeros en 2028: ${p(chicosSinNada(2028) + seguro(2028), 2)} (1 de cada 4), ${p(chicosSinNada(2028) + seguro(2028, 0.5), 2)} (1 de cada 2).`,
);
console.log(`Los cinco en 2036: ${p(suma(2036, 0.25), 1)} a ${p(suma(2036, 0.5), 1)}.`);
console.log(
  'El IVA que Vuelve va aparte: PLANPACTO §5.4 lo costea en 0,56–0,94% de su PBI de referencia, como piso, y lo ata a su propia fuente (el IVA sin exenciones), con monto pendiente. No se suma ni se cuenta como ingreso.',
);
console.log(
  `Una canasta alimentaria para cada adulto en 2036: ${p(uso((adultos(2036) * CBA * idx(2036) * 12) / 1e9, 2036), 1)} del PIB. Una canasta total: ${p(uso((adultos(2036) * CBT * idx(2036) * 12) / 1e9, 2036), 1)}.`,
);

h('3b. De dónde sale (% del PIB por año, hacia 2036)');
const NAC = 0.4234; // [F] Ley 23.548, art. 3: parte de la Nación en la masa coparticipable
const FISCO = [
  // [concepto, prudente, exigente, parte que queda en la Nación, ancla]
  [
    'Ganancias: recuperar parte de la caída',
    0.003,
    0.007,
    NAC,
    '5,69 en 2022 (con anticipo extraordinario) y 4,36 en 2025',
  ],
  [
    'Regímenes de promoción y exenciones sin destinatario pobre',
    0.002,
    0.004,
    NAC,
    'promoción 0,44; jueces 0,14; parte con estabilidad legal',
  ],
  [
    'Bienes Personales',
    0,
    0.001,
    NAC,
    '0,51 en 2022 y 0,23 en 2025; adheridos al REIBP congelados hasta 2038',
  ],
  [
    'Amortización acelerada (dentro de Ganancias): corregir el sesgo',
    0,
    0.002,
    NAC,
    'sin costeo oficial',
  ],
]; // [S] las dos columnas de valores
tabla(
  ['Fuente', 'Prudente', 'Exigente', 'Queda en la Nación', 'Ancla'],
  FISCO.map(([n, a, b, c, d]) => [n, p(a, 2), p(b, 2), p(c, 0), d]),
);
const tot = (i, neto) => FISCO.reduce((s, r) => s + r[i] * (neto ? r[3] : 1), 0);
console.log(
  `Total que se recauda: ${p(tot(1), 2)} a ${p(tot(2), 2)}. Lo que le queda a la Nación por coparticipación: ${p(tot(1, true), 2)} a ${p(tot(2, true), 2)}.`,
);
console.log(
  `Contra los cinco peldaños de 2036: faltan ${p(suma(2036, 0.25) - tot(2, true), 1)} a ${p(suma(2036, 0.5) - tot(1, true), 1)} si paga sólo la Nación; ${p(suma(2036, 0.25) - tot(2), 1)} a ${p(suma(2036, 0.5) - tot(1), 1)} si las provincias ponen su parte.`,
);
console.log(
  'Aparte, el sendero del FMI pide subir el superávit primario 1,0 punto entre 2027 y 2030-31. Esa suma no está restada: si se cumple, el piso compite con ella.',
);

h('3c. La demografía ayuda y pesa a la vez');
const MAY65 = { 2026: 5922327, 2036: 7105814 }; // [F] INDEC
const baja = HOY_NINEZ * (1 - menores(2036) / adultos(2036) / (menores(2026) / adultos(2026)));
const JUB = 0.067; // [F] FMI, jubilaciones y pensiones 2026, % PIB
const sube = JUB * (MAY65[2036] / adultos(2036) / (MAY65[2026] / adultos(2026)) - 1);
console.log(
  `Si los montos por persona acompañan al PIB por adulto: las asignaciones por hijo bajan ${p(baja, 2)} del PIB hacia 2036 porque hay menos chicos; las jubilaciones suben ${p(sube, 2)} porque hay más mayores. Neto: ${p(sube - baja, 2)} más de gasto. Por eso el ahorro en niñez no figura como fuente.`,
);

// ───────────────────────── 4. Escenarios ─────────────────────────
h('4. Escenarios de trabajo e ingreso');
const VAB_PIB = 0.84; // [S] VAB a precios básicos sobre PIB
const RTA = 0.429,
  MIXTO = 0.132; // [F] CGI 2T26, % del VAB
const [REG, NOREG] = [10.88, 5.601]; // [F] millones de puestos 2T26
const [YREG, YNO] = [1433794, 706204]; // [F] EPH 2T26, ingreso medio con y sin descuento
const PATRONAL = 1.24; // [S] remuneración incluye contribuciones
const pesoReg = (REG * YREG * PATRONAL) / (REG * YREG * PATRONAL + NOREG * YNO);
const M = {
  formal: RTA * pesoReg * VAB_PIB,
  informal: RTA * (1 - pesoReg) * VAB_PIB,
  propia: MIXTO * VAB_PIB,
};
const APORTES = 0.0544; // [F] aportes + contribuciones 2025, % PIB
console.log(
  `Masas de partida, % del PIB: asalariados registrados ${p(M.formal)}, no registrados ${p(M.informal)}, cuenta propia (ingreso mixto) ${p(M.propia)}. Aportes y contribuciones: ${p(APORTES)}.\n`,
);
// d: fracción de la masa formal desplazada; re: fracción de esa gente que consigue otro ingreso; y: ese ingreso sobre el anterior;
// nr: caída del ingreso de asalariados no registrados; cp: caída del ingreso por cuenta propia
// (las dos incluyen el efecto de que los desplazados formales compitan por esas changas)
const ESC = {
  '0. La tesis falla': {
    2036: { d: 0.012, re: 1, y: 1, nr: 0, cp: 0 },
    2046: { d: 0.02, re: 1, y: 1, nr: 0, cp: 0 },
  },
  '1. Lento': {
    2036: { d: 0.04, re: 0.8, y: 0.75, nr: 0, cp: 0.01 },
    2046: { d: 0.1, re: 0.8, y: 0.75, nr: 0.02, cp: 0.03 },
  },
  '2. Medio': {
    2036: { d: 0.12, re: 0.6, y: 0.5, negro: true, nr: 0.03, cp: 0.05 },
    2046: { d: 0.25, re: 0.6, y: 0.5, negro: true, nr: 0.08, cp: 0.12 },
  },
  '3. Rápido': {
    2036: { d: 0.25, re: 0.4, y: 0.5, negro: true, nr: 0.08, cp: 0.15 },
    2046: { d: 0.5, re: 0.4, y: 0.5, negro: true, nr: 0.25, cp: 0.4 },
  },
}; // [S] todos
const EXT = 0.5,
  TK = 0.2,
  REPONE = 0.6,
  IMP = 0.1, // [S] impuestos que paga cada peso de ingreso laboral, sin contar aportes
  PRESION = 0.2675; // [S], salvo la presión tributaria neta 2025 [F]
const PUB = 3.706 / 10.88; // [F] parte de los puestos registrados que es del Estado, CGI 2T26
const calc = (q, ext = EXT, tk = TK) => {
  const neta = M.formal - APORTES; // sin aportes ni contribuciones, para no contarlos dos veces
  const reg = neta * q.d * (1 - q.re * q.y);
  const nr = M.informal * q.nr;
  const cp = M.propia * q.cp;
  const perdido = reg + nr + cp;
  // en el medio y el rápido, quien se recoloca lo hace sin aportes [S]
  const ap = APORTES * (q.negro ? q.d : q.d * (1 - q.re * q.y));
  const cap = (reg * (1 - PUB) + nr + cp) * (1 - ext) * tk;
  // el Estado también ahorra sueldos cuando se automatiza; una parte se le va en proveedores
  const estado = M.formal * PUB * q.d * (1 - q.re * q.y) * (1 - ext);
  const base = ap - cap - estado;
  const canasta = (REG * q.d * (1 - q.re) * CBT * 12) / 1e3 / PIB26;
  // IVA y Ganancias que dejan de pagar los ingresos perdidos y no repuestos
  const imp = (repuesto) => Math.max(0, perdido - repuesto) * IMP;
  return {
    reg,
    nr,
    cp,
    perdido,
    ap,
    cap,
    estado,
    h60: base + REPONE * perdido + imp(REPONE * perdido),
    hcan: base + canasta + imp(canasta),
  };
};
tabla(
  [
    'Escenario',
    'Año',
    'Desplazados del empleo registrado',
    '% de los registrados',
    'Caída del ingreso no registrado',
    'Caída del ingreso por cuenta propia',
  ],
  Object.entries(ESC).flatMap(([n, e]) =>
    [2036, 2046].map((a) => [
      n,
      a,
      `${f(REG * e[a].d, 1)} M`,
      p(e[a].d),
      p(e[a].nr, 0),
      p(e[a].cp, 0),
    ]),
  ),
);
console.log('Lo que eso significa en plata, en % del PIB:\n');
tabla(
  [
    'Escenario',
    'Año',
    'Pierden registrados',
    'Pierden no registrados',
    'Pierden cuentapropistas',
    'Total',
    'Aportes que dejan de entrar',
    'Ahorro del Estado en sueldos',
    'Cobrado a la ganancia nueva',
    'Hueco A: reponer 60% a todos',
    'Hueco B: una canasta total al registrado que no se recoloca',
    'PIB extra que cierra A, si paga la presión media',
    'Ídem, si paga 10%',
  ],
  Object.entries(ESC).flatMap(([n, e]) =>
    [2036, 2046].map((a) => {
      const c = calc(e[a]);
      return [
        n,
        a,
        p(c.reg),
        p(c.nr),
        p(c.cp),
        p(c.perdido),
        p(c.ap, 2),
        p(c.estado, 2),
        p(c.cap, 2),
        p(c.h60),
        p(c.hcan),
        p(c.h60 / PRESION, 0),
        p(c.h60 / 0.1, 0),
      ];
    }),
  ),
);
console.log(
  'Los huecos A y B son políticas distintas: A es permanente y sigue al sueldo perdido; B es un piso. Supuestos comunes [S]: el PIB no cambia (el salario perdido se vuelve ganancia peso por peso), la mitad de esa ganancia se va afuera (proveedores de modelos, licencias, casas matrices) y el fisco cobra 20% de lo que queda; el ingreso laboral perdido y no repuesto deja de pagar 10% de impuestos. B no les paga nada a informales ni cuentapropistas. Son cuentas de Nación y provincias juntas: si pagara sola la Nación, los huecos serían mayores, porque parte de esos impuestos y de ese ahorro es de las provincias. Las dos últimas columnas dicen cuánto más grande tendría que ser la economía para que A se cierre solo.\n',
);
for (const [n, a] of [
  ['2. Medio', 2046],
  ['3. Rápido', 2046],
])
  console.log(
    `- ${n}, ${a}: si toda la ganancia quedara en el país y se cobrara 35%, el hueco A pasaría de ${p(calc(ESC[n][a]).h60)} a ${p(calc(ESC[n][a], 0, 0.35).h60)} del PIB.`,
  );
const alReves = calc({ ...ESC['2. Medio'][2046], negro: false }),
  alReves3 = calc({ ...ESC['3. Rápido'][2046], negro: false });
console.log(
  `- Si los recolocados siguieran en blanco, B bajaría a ${p(alReves.hcan)} en el medio y ${p(alReves3.hcan)} en el rápido (2046).`,
);
const cent = xc[2050];
console.log(
  `- El fondo central podría pagar, en su año 20, ${p(cent.sostenible / pib(2050), 2)} del PIB. Hueco A medio en 2046: ${p(calc(ESC['2. Medio'][2046]).h60)}.`,
);

h('4b. La base que paga las jubilaciones ya se achicó sin robots');
const BASE = { 2013: 7.05, 2017: 6.88, 2019: 5.69, 2023: 5.02, 2024: 5.11, 2025: 5.58 }; // [F] DNIAF, aportes y contribuciones, incluye autónomos
tabla(Object.keys(BASE), [Object.values(BASE).map((x) => `${f(x, 2)}% del PIB`)]);
console.log(
  `2013 es el máximo de la serie. De 2013 a 2023 perdió ${f(BASE[2013] - BASE[2023], 1)} puntos del PIB. El escenario medio le saca ${p(calc(ESC['2. Medio'][2046]).ap, 1)} en veinte años.`,
);
console.log(
  `Pasar un quinto de los aportes a impuestos generales son ${p(APORTES / 5, 1)} del PIB; con Ganancias, que se coparticipa, habría que recaudar ${p(APORTES / 5 / NAC, 1)}.`,
);

h('5. Cuánto ingreso equivale a abaratar lo esencial');
const HOGAR = 1697128 / TC_NOV; // [F] CBT de un hogar de cuatro, nov-2026, en USD
const REBAJA = [
  // [rubro, % del gasto del quintil más pobre [F], rebaja prudente, rebaja exigente [S], plazo]
  ['Medicamentos', 0.023, 0.3, 0.6, '1 a 3 años'],
  ['Teléfono e internet', 0.044, 0.1, 0.25, '2 a 5 años'],
  ['Luz, gas y combustible (eficiencia y generación propia)', 0.084, 0.1, 0.25, '5 a 15 años'],
  ['Alimentos (compra conjunta, ferias, última milla)', 0.345, 0.02, 0.05, '1 a 5 años'],
  ['Transporte público', 0.04, 0, 0.1, 'depende de subsidio'],
];
tabla(
  [
    'Rubro',
    '% del gasto, quintil 1',
    'Rebaja',
    'Ahorro, % del gasto',
    'USD/mes, hogar de cuatro en la línea de pobreza',
    'Plazo',
  ],
  REBAJA.map(([n, w, a, b, t]) => [
    n,
    p(w),
    `${p(a, 0)} a ${p(b, 0)}`,
    `${p(w * a, 2)} a ${p(w * b, 2)}`,
    `${f(w * a * HOGAR)} a ${f(w * b * HOGAR)}`,
    t,
  ]),
);
const [ra, rb] = [2, 3].map((i) => REBAJA.reduce((s, r) => s + r[1] * r[i], 0));
console.log(
  `Todo junto: ${p(ra)} a ${p(rb)} del gasto, USD ${f(ra * HOGAR)} a ${f(rb * HOGAR)} por mes para ese hogar (canasta total: USD ${f(HOGAR)}).`,
);
const ALQ = 0.211;
console.log(
  `Inquilino del quintil 1 (12,5% de esos hogares): bajar el alquiler 22%, lo que logró Austria con décadas de stock, libera ${p(ALQ * 0.22)} del gasto.`,
);

// ───────────────────────── 6. La licencia y sus alternativas ─────────────────────────
h('6. Qué rinde cada instrumento');
tabla(
  ['Instrumento', 'Rinde, % del PIB', 'Base del número'],
  [
    [
      'Licencia Social tal como está',
      'sin base medible',
      'nadie definió «valor generado por automatización»',
    ],
    [
      'Licencia, si 10% del PIB quedara alcanzado al 5%',
      p(0.1 * 0.05, 2),
      '[S] ilustración; equivale a la mitad de la ganancia de una firma con margen de 10%',
    ],
    [
      'Impuesto a servicios digitales (2-3%)',
      '0,024 a 0,036%',
      'Reino Unido, Francia, Italia, España, 2025',
    ],
    ['Aporte Solidario 2021', '0,5%, una sola vez', 'IIEP-UBA'],
    [
      'Anticipo por «renta inesperada» 2022',
      '0,35%, adelantado del año siguiente',
      'prensa; era un pago a cuenta',
    ],
    ['Participación del fondo en proyectos nuevos (central, 2036)', p(0.4 / pib(2036), 2), '[S]'],
  ],
);
