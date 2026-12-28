# Análisis hostil 3: el índice de precios como unidad de cuenta

Rol: estadístico de índices de precios. Objetivo: demostrar que «la canasta» no sirve como unidad de un país. Marcas: [S] cierto, [E] estimado, [M] memoria sin verificar. Lo que dicen los documentos del proyecto lo cito como tal; no lo marco [S] porque es afirmación suya.

Datos de partida que uso (del anexo `contexto-2026.md`, prensa): inflación de 1,9% mensual y 33,4% interanual en septiembre de 2026; el INDEC sigue con la base vieja y el cambio de canasta fue postergado tras la renuncia de su director; 45% de informalidad; el INDEC no publica microdatos de precios individuales.

## Tabla de ataques

| # | Ataque | Clase | Cadena de tres pasos | Arreglo más barato | Evidencia que lo resolvería |
|---|---|---|---|---|---|
| A1 | Error sin revisión = transferencia | FATAL si hay contratos masivos; GRAVE antes | (1) Un error de medición se liquida en cuotas ya cobradas. (2) Deudores y acreedores litigan al primer salto; el productor es demandado. (3) El índice se vuelve cuestión judicial y político; los jueces eligen el índice «correcto» y la unidad deja de ser unidad. | Regla de no retroactividad + fondo de compensación + índice con pocos componentes auditables | Simulación de errores tipo sobre cartera hipotética; precedente de la UVA/CER 2018 [M] |
| A2 | Lista fija 5 años: sesgo de sustitución y de calidad | GRAVE | (1) La unidad sube más que el costo de vida del hogar que sustituye. (2) Los deudores en canastas pagan de más; los acreedores ganan. (3) A la revisión quinquenal hay un salto de base que reparte plata otra vez. | Pesos móviles encadenados anualmente, o ponderación geométrica | Comparar Laspeyres fijo contra Fisher/Törnqvist con datos SEPA 2022-26 |
| A3 | Alta frecuencia: deriva y ruido de escáner | GRAVE | (1) El encadenamiento diario con precios de góndola con promociones acumula deriva hacia abajo o arriba. (2) Se corrige con parches ad hoc. (3) Cada parche es discrecional y es la puerta de la manipulación. | Índice diario como estimación provisoria; valor contractual mensual, con método multilateral (GEKS/RYGEKS) sobre ventana móvil | Prueba de deriva con SEPA: diaria encadenada vs mensual multilateral |
| A4 | Vivienda: alquiler indexado a la canasta e incluido en ella | FATAL para el diseño actual si el alquiler pesa; MANEJABLE si se saca | (1) El alquiler observado ya está ajustado por la canasta. (2) La canasta absorbe el ajuste y lo vuelve a subir. (3) Retroalimentación positiva, auge o espiral según la dinámica. | Sacar el alquiler del índice contractual; medirlo aparte y solo con contratos nuevos | Serie de alquileres nuevos (no los vigentes) en CABA/GBA |
| A5 | Tres productores y mediana | GRAVE | (1) Difieren por método, no por fraude. (2) La mediana salta de productor y crea discontinuidades. (3) Quien financia al productor mediano gobierna la unidad. | Un solo índice oficial de la unidad con metodología publicada; los otros dos como auditoría, no como mediana | Dos productores reales con datos ciegos y varianza entre ellos |
| A6 | Rezago de publicación por adelantado | GRAVE | (1) Con 1,9% mensual, un rezago de 1,5 a 2 meses desvía la unidad del nivel de precios 3 a 4% [E]. (2) El que sabe la trayectoria arbitra. (3) Si el ritmo cambia, el desvío es sistemático y a favor del que está del lado correcto. | Publicar adelantado solo el nivel provisional; liquidar contra el definitivo con corrección en el período siguiente | Distribución del error de predicción mensual |
| A7 | Circularidad del valor de la canasta en dólares | FATAL (conceptual) | (1) Si los precios están en canastas, el valor de la canasta en canastas es 1 por definición. (2) El canje exige un precio externo. (3) Ese precio externo es el dólar: el sistema ancla en el dólar sin decirlo, y el índice sirve de pretexto. | Declarar la ancla externa y medir la canasta en dólares como en una caja de conversión | Formalización del canje y de qué precio rige |
| A8 | Manipulación por quien carga datos | GRAVE | (1) Compras ficticias y vinculados en regiones con pocos datos. (2) Peso por comprador verificado mueve el problema a la verificación. (3) Quien controla la verificación controla la unidad. | Pesos por celda con mínimo de comprobantes independientes; bajar la ponderación de datos ciudadanos | Prueba de ataque con 1% de cuentas falsas |
| A9 | Manipulación por formadores de precios | GRAVE | (1) Pocas cadenas concentran la mayor parte de la lista. (2) Mover 10 a 20 productos de la lista en dos semanas cuesta poco frente al monto contratado. (3) La unidad se vuelve instrumento de la cadena. | Muestra rotante no anunciada de productos; tope de peso por empresa | Concentración de la lista por empresa (SEPA) |
| A10 | Manipulación del Estado | GRAVE | (1) El Estado es el mayor deudor en canastas y fija tarifas y fuentes. (2) Congela tarifas antes de una revisión o corta la fuente. (3) El índice baja por decreto y la plata cambia de manos. | Excluir regulados del valor contractual o usarlos con rezago; espejo de fuentes | Cortes de SEPA o tarifas históricas |
| A11 | Representatividad: una sola canasta | GRAVE | (1) Jubilado del conurbano, hogar jujeño y profesional de Palermo tienen pesos de gasto muy distintos. (2) Los de menores ingresos gastan más en alimentos, que varían más. (3) La unidad les sube más y se endeudan en una unidad que los castiga. | Pagar el ajuste de salarios y alquileres con núcleo no alimentario y alimentos ponderados, o con salarios | Índices por quintil del IPC-CABA vs nacional |
| A12 | Privacidad y fuentes cortables | MANEJABLE a GRAVE | (1) Tickets de millones identifican compras. (2) Filtración o corte de SEPA. (3) Pérdida de confianza o parálisis. | Agregar en el dispositivo, minimizar datos, tener espejo | Auditoría de privacidad; plan de continuidad |
| A13 | Éxito: la unidad más creíble que el oficial | FATAL político | (1) Los contratos migran. (2) El Estado reacciona: multa, ley, absorción. (3) La unidad queda dependiendo de quien legisle sobre ella. | Gobierno de la unidad como bien común con ley que la proteja, antes de que sea grande | Casos de índices privados perseguidos [M] |

## Desarrollo de los cinco más graves

### 1. A1 y el índice como unidad de cuenta (monto, error, responsable)

**Premisa.** Un índice informativo se puede revisar: si se equivoca, se corrige el dato. Una unidad de cuenta no, porque los pagos ya se hicieron con el valor equivocado. Un error de 1% sobre un stock indexado de X es 0,01 X que cambia de manos. El diseño publica de una vez el valor de un tramo y ese valor rige.

**¿Y después qué?**
1. Efecto inmediato: un error o una discrepancia de método entre productores se traduce en plata, no en una nota al pie.
2. Reacción: quien pierde litiga y busca al responsable; quien gana presiona para que no se corrija. Tienen incentivo en torcer el índice proporcional al monto contratado, y el costo de torcerlo es el de unas pocas compras o de un par de personas en un productor.
3. Estado nuevo: o el índice queda blindado por una regla de no retroactividad (y entonces los errores se acumulan como injusticia), o lo revisa un juez (y entonces el juez, no el índice, es la unidad). Ninguno es estable.

**Éxito.** Si millones de contratos dependen, A1 se vuelve más grave: cuanto más grande el monto, mayor el incentivo a corromper, y más ruinosa la responsabilidad del productor. Con montos cercanos al PBI nadie asegura el riesgo; el productor quiebra o se vuelve estatal.

**Cuándo es indefendible.** No hay un monto exacto, pero la regla es simple: el índice es defendible mientras el valor en juego en un mes sea menor que lo que el atacante más hábil puede ganar torciéndolo menos su costo, y mientras el error esperado sea menor que el fondo de compensación. Con un desvío típico de 1,5 a 2,2% que ya declara la simulación del propio diseño [S, del proyecto], un stock indexado de 10.000 millones de dólares mueve 150 a 220 millones por desvío. Eso paga muchos fraudes. [E]

**Arreglo (GRAVE).** (i) Que el valor contractual de un tramo se pueda corregir en el tramo siguiente, no hacia atrás, con una regla pública de corrección. (ii) Un fondo de compensación financiado con una comisión sobre el volumen, dimensionado por el error esperado. (iii) Responsabilidad nombrada: un productor principal con balance y póliza, y los otros como auditores. ¿Y después qué? (1) Los contratos incluyen la regla de corrección, (2) los acreedores prefieren la certeza y aceptan una pequeña pérdida esperada, (3) estado estable: el fondo se capitaliza y el error se vuelve un costo asegurable, no un litigio.

### 2. A2: lista fija durante cinco años

**Premisa.** Un índice de Laspeyres con canasta fija ignora que los hogares cambian lo que compran cuando cambian los precios relativos. Con inflación de 33% anual y precios relativos que se mueven fuerte (tarifas, carne, alimentos frente a servicios), la sustitución es mayor que en países con inflación baja. En economías desarrolladas el sesgo de sustitución ronda 0,3 a 0,5 puntos por año [M, Boskin 1996]; con relativos más volátiles uso 1 a 2 puntos [E].

**¿Y después qué?**
1. La unidad sube de 1 a 2 puntos por año más que el costo de vida del hogar real. Acumulado a 20 años: 1,01^20 = 1,22 y 1,02^20 = 1,49. Un crédito a 20 años en canastas termina pagando entre 22% y 49% más que si siguiera el costo de vida [E, aritmética sobre supuesto].
2. Los deudores (familias hipotecadas) pierden, los acreedores (quien presta en canastas) ganan. Los deudores se dan cuenta, piden revisar la lista, y el panel sorteado queda bajo presión política.
3. Cada revisión quinquenal produce un salto de base: se re-pondera de golpe, y quien sabía qué productos entraban se ubicó antes. Estado nuevo: el sesgo se vuelve un conflicto repetido cada cinco años.

**Quién gana.** Quien presta en canastas y quien produce los bienes que entran en la lista con peso viejo y salen del consumo.

**Productos que desaparecen y calidad.** Si un producto de la lista deja de existir, hay que sustituirlo; la sustitución sin ajuste de calidad es un aumento oculto. En ropa, electrónica y servicios, la rotación es alta. Sin método de enlace, el índice sube por lo que se reemplaza.

**Arreglo (GRAVE).** Pesos móviles: reponderar cada año con los gastos del año anterior (encadenamiento anual) y sustituir con regla fija de enlace por solapamiento. Prueba: con SEPA, calcular la diferencia entre Laspeyres fijo y Fisher a 5 años. ¿Y después qué? (1) Baja el sesgo, (2) pero la lista cambia cada año y el contrato necesita una regla de qué se considera «la misma canasta», (3) estable si el contrato adopta el índice entero, no la lista, como la unidad.

### 3. A4 y A7: circularidad (vivienda y precios en canastas)

**Alquiler.** Si el alquiler pesa en la canasta y los alquileres están indexados a la canasta (la etapa 1 ofrece justo esa cláusula), el componente alquiler no mide el mercado: mide la propia indexación. Con un peso de vivienda del orden de 10 a 15% [E], un alquiler que sube con la canasta incorpora ese aumento y lo transmite otra vez. En un régimen de inflación alta el lazo se amplifica. Además, el alquiler vigente cambia una vez al año (o cada pocos meses): el índice diario de alquiler no existe. Y los alquileres informales y los propios (imputación) no se pueden medir a diario.

**Arreglo.** Sacar la vivienda del valor contractual de la unidad o medirla solo con contratos nuevos, de forma mensual y con rezago. Con ello el índice pierde un 10 a 15% de cobertura, y se declara.

**Precios en canastas.** En el mundo ideal los precios se expresan en canastas. Entonces el valor de la canasta en canastas es 1 por definición y no hay forma de verificar nada. El canje exige «un activo de reserva que ese día alcance para comprar la lista»: el precio de la lista en dólares. Eso se mide con precios en dólares que solo existen si algunos siguen cotizando en dólares. Si todos cotizan en canastas, el único precio en dólares es el de la propia canasta, que es la variable a medir. Las dos cosas se determinan entre sí. Resultado: o hay un numerario externo declarado (el dólar) y el sistema es una caja de conversión con un índice cosmético, o no hay numerario y el canje es indeterminado.

**¿Y después qué?** (1) Se elige el dólar como numerario implícito. (2) El valor de la canasta en dólares se vuelve el precio relevante, y su manipulación mueve el derecho a retirar reservas. (3) El índice se convierte en un detonador de corridas: un sesgo de 1% sobre un saldo canjeable es una opción gratis contra las reservas. [E]

### 4. A3 y A6: alta frecuencia y rezago

**Frecuencia.** Qué NO se mide a diario: alquileres y servicios personales (salud, educación, transporte, reparaciones), que se facturan mensual o por contrato; precios de ferias y puestos informales; productos frescos con estacionalidad fuerte (frutas y verduras suben y bajan según la época; su variación diaria es ruido que se confunde con inflación); ropa por temporada y liquidaciones; tarifas reguladas que saltan en un día (energía, agua, transporte) y que un índice diario trata como un salto único. Eso es aproximadamente la mitad del gasto de un hogar [E]. El índice diario cubre sobre todo alimentos envasados y bienes durables de grandes comercios, que es la parte que los precios de escáner miden bien.

**Deriva.** Un índice diario encadenado con datos de escáner acumula deriva por promociones (el volumen se concentra en el precio rebajado) y por faltantes (el producto sin stock no tiene precio). El efecto de esto en los métodos multilaterales es conocido: se evitan con GEKS o RYGEKS sobre una ventana, que son revisables [M]. Pero «revisable» choca con la unidad que no se puede revisar.

**Rezago.** El esquema «como la UF» publica el valor de los días de un tramo con el índice de un mes anterior. En Chile se lo hace con rezago de un mes y medio [M]. Con 1,9% mensual el rezago de 1,5 mes es 2,9%. Si la inflación cambia, el desvío cambia.

**¿Y después qué?**
1. La unidad se aparta del nivel de precios de hoy en un orden de 3% con la inflación actual [E].
2. Quien conoce el rezago (cualquiera con el calendario) convierte activos a canastas cuando espera inflación y hace el contrario cuando espera deflación; el diseño dice que el cambio se hace «a precio de mercado del momento» para impedirlo, pero entonces el valor «adelantado» no rige para el canje, y el contrato y el canje se separan.
3. Con inflación alta y volátil, la brecha entre contrato y canje es un diferencial constante que se explota: quien tiene saldo en canastas retira cuando la unidad contractual va por detrás del mercado, y la casa pierde reservas. Estado nuevo: la casa se protege subiendo el spread, y la «unidad única» tiene dos valores.

**Arreglo.** Publicar una estimación provisoria diaria y liquidar contra el valor definitivo mensual; el contrato usa el definitivo, el canje usa el provisorio con un margen. Eso dice, de frente, que hay dos números.

### 5. A5 y A13: tres productores y el éxito

**Tres productores.** Si difieren por método: el ruido entre productores es el del método. Una mediana de tres no es un índice: es un estadístico de orden que salta de un productor a otro cuando se cruzan, y cada cruce es una discontinuidad en la serie. Un productor puede inclinar el resultado ubicándose del lado que decide. El que financia al productor decide el sesgo: universidades y organismos dependen de fondos; el productor «fuera del país» depende de un tercero extranjero y puede cerrar. Si uno cierra, la mediana pasa a ser el promedio de dos o el valor del restante, y la unidad cambia de definición sin aviso.

**¿Y después qué?** (1) La mediana funciona mientras difieren poco. (2) En el primer episodio donde difieren (feriados, shocks de alimentos, tarifas) los contratos quedan colgados del orden. (3) Se sustituye la mediana por regla discrecional, o se nombra un productor oficial: queda la autoridad única que el diseño decía evitar.

**Éxito.** Suponer que el índice es más creíble que el oficial. (1) Los contratos migran; el INDEC pierde su función de referencia. (2) El Estado, que es el mayor deudor, reacciona: o prohíbe (el proyecto ya reconoce multas previas a índices propios), o lo absorbe, o lo desacredita con una investigación sobre los datos. (3) La unidad queda como un bien cuyo valor depende de quien controle la ley, y el Estado tiene incentivo para mover la unidad o su fuente. La única defensa duradera es que el índice no sea de nadie y sea, a la vez, de alguien responsable: un fideicomiso con regla pública y un productor con balance.

## Mejor unidad posible

Mi juicio: **no es un IPC nacional de canasta completa.** Para un objetivo de «simple, difícil de manipular, cercano al costo de vida», la mejor unidad es una **canasta reducida de bienes muy medibles, a pesos móviles y encadenada**, tratada como unidad contractual, combinada con un **componente salarial** para lo que no se mide a diario:

1. Núcleo de 30 a 60 bienes con precio observable a diario en varias cadenas y en el mercado mayorista (alimentos envasados, combustibles, higiene, algunos durables). Cada producto con tope de peso por empresa.
2. Pesos actualizados cada año con encadenamiento (Fisher o Törnqvist), con método multilateral para el valor definitivo mensual.
3. Fuera del núcleo contractual: vivienda, regulados y frescos; se publican aparte como informativos.
4. Para contratos largos (hipotecas, previsión), una **mezcla 50/50 con el índice de salarios** (RIPTE o equivalente): protege al deudor de que la unidad se escape del ingreso. Es lo que hizo el Uruguay con la UR y la Argentina con el CVS [M]: acoplar la cuota al salario.
5. Pagos de corto plazo (alquiler anual, precios) en el núcleo; pagos de largo plazo en el mix con salarios.

Se pierde cobertura (se mide menos del hogar real) y se gana en robustez: pocos componentes, auditables, con alta frecuencia real. Y se admite que «unidad de cuenta» y «medida del costo de vida» son dos objetivos distintos: la primera necesita ser difícil de torcer, la segunda necesita ser amplia, y no se pueden maximizar con el mismo número.

## Las tres cosas que me harían cambiar de opinión

1. Una prueba retrospectiva con datos reales (SEPA 2022-2026, más relevamiento de calle) que muestre que el índice del proyecto, con lista fija y sin ajuste, no se aparta del Fisher encadenado más de 0,5 puntos por año, y que un productor independiente replica la serie con menos de 0,3 puntos mensuales de diferencia.
2. Un diseño formal del canje en el que quede declarado el numerario externo y se demuestre que el índice no es ejecutable por quien lo manipula (que el canje use el precio de mercado de reservas y no el índice).
3. Un fondo de compensación y un responsable nombrado financiados antes del primer contrato, con una regla de corrección prospectiva aceptada por contrato.

## Lo más sólido del diseño

Dejar la lista y la metodología públicas y abiertas, con varios productores que se vigilan: eso hace que cualquier manipulación deje huella aunque no la impida.
