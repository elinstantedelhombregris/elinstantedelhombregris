# Panel 4, ronda 3: análisis hostil de medición — «La versión del panel»

Rol: estadístico (precios, salarios, cuentas públicas, alta frecuencia, revisiones). Marcas: [S] cierto o aritmética propia, [E] estimado, [M] memoria sin verificar, «verificado» con URL. Límite: la búsqueda devuelve prensa y resúmenes, no series primarias; lo que no pude abrir va como [M].

Verificado en esta ronda: (1) el cambio de canasta del IPC sobre la ENGHo 2017/18 se anunció en octubre de 2025, se postergó tras la renuncia del titular del INDEC y el Ministerio de Economía evaluó archivarlo y hacer una encuesta nueva; el argumento oficial fue que las tarifas están aplanadas y pesarían más en la base nueva (https://www.iprofesional.com/economia/447499-ipc-e-inflacion-economia-frena-nueva-base-del-indec-y-evalua-una-nueva-encuesta-de-gastos). Una estimación de Equilibra da 32,1% para 2025 con la canasta nueva, 0,6 pp sobre lo oficial (https://www.cronica.com.ar/politica/indec-asi-funciona-el-nuevo-indice-de-precios-que-utilizara-el-gobierno/). (2) El BCRA publica el balance semanal con «Cuentas Analíticas» (https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/Cuentas-Analiticas.pdf): títulos públicos en cartera propia a valor de mercado, adelantos transitorios aparte. (3) El FGS publica composición trimestral con meses de rezago; el «informe mensual» solo da el total de la cartera (pedido de informes 0747-D-2025, https://www4.hcdn.gob.ar/dependencias/dsecretaria/Periodo2025/PDF2025/TP2025/0747-D-2025.pdf, y notas del Cronista). (4) El INDEC explicó revisiones del EMAE desestacionalizado, que se concilia con el PIB trimestral al cerrar cada trimestre (https://www.tiempoar.com.ar/ta_article/el-indec-debio-salir-a-responder-los-cuestionamientos-por-el-dato-economico-de-septiembre/). (5) Sequía: −2,5% del PIB en 2018 (Banco Mundial citado en prensa) y unos 3 pp del PBI en 2023 (Bolsa de Comercio de Rosario) (https://www.lagaceta.com.ar/nota/982986/economia/aseguran-sequia-consumio-tres-puntos-porcentuales-pbi.html). No pude verificar series de términos del intercambio.

## Tabla de ataques

| # | Ataque | Clase | Cadena | Arreglo más barato | Error / evidencia |
|---|---|---|---|---|---|
| A1 | Meta sobre un IPC con ponderadores 2004/05 y tarifas que fija el propio Estado | FATAL para la pieza 1 tal como está | Tarifas «impresas por la pauta» → si la inflación pasa la pauta, el Estado atrasa los regulados → el IPC medido baja sin que baje la inflación real → se «cumple» y la deuda tarifaria explota después | Doble meta: IPC total más IPC sin regulados; tarifas por costo, no por pauta; canasta nueva con fecha en la ley | Regulados ~20% del IPC [M]. Con pauta 20% e inflación 33%, retrasar regulados a la pauta baja el índice ~2,6 pp (0,2×13) [E]. Evidencia: ponderadores de regulados en ENGHo 2017/18 vs 2004/05 |
| A2 | Perímetro por deuda no captura emisión sin deuda | GRAVE | «Dólares vendidos por debajo del precio» y utilidades contables no son deuda → el stock de acreencias no crece → emisión libre → el tope se cumple sobre el papel | Medir por flujo: variación de base explicada por operaciones con el Tesoro, además del stock | Hoy el balance no separa precio de venta; error potencial 0,5 a 1% del PIB/año [E] |
| A3 | Intermediarios fuera del perímetro | GRAVE | Pases del BCRA con bancos privados respaldados en bonos → el banco compra deuda del Tesoro con plata del BCRA → no es deuda Tesoro-BCRA | Incluir pases y tenencias bancarias fondeadas por BCRA (neteo de pases) | Visible solo en el balance semanal del BCRA, no en el de cada banco |
| A4 | Valuación y rezago de bancos públicos y FGS | GRAVE | BCRA a mercado, intransferibles a nominal, bancos con balance mensual o trimestral, FGS trimestral → suma mensual con 3 criterios y fechas distintas → tope violado o respetado según el criterio | Tres perímetros publicados (estricto, ampliado, con FGS) y regla de cuál manda | Error de la suma 0,3 a 0,6% del PIB mensual [E] |
| A5 | Shock externo sin indicador | GRAVE | Umbral bajo dispara la cláusula la mitad de los años → es permanente; umbral alto no dispara en 2018 ni 2023 → el directorio incumple igual | Disparo por sequía medida por producción (cosecha) y no por precios, con tope de 6 meses | Ver ataque 3 abajo |
| A6 | Gatillo salarial es indexación con notch | GRAVE | Mediana nacional, cada empleador no la conoce → bunching justo por encima → los de abajo suben, la mediana sube → más sueldos «por debajo» | Gatillo en suma fija pareja (no %) para los de abajo, sobre convenio, no sobre persona | Cobertura SIPA ~55% [anexo] |
| A7 | Transferencia a informales por EMAE | GRAVE | EMAE con 50-60 días de rezago y revisado → dispara tarde en crisis, o de más en ruido → pago a quien no era; o falta a quien sí | Disparo por tres indicadores rápidos (recaudación de IVA, pagos, desempleo registrado) y padrón fijo ex ante | Revisión de signo del EMAE desestacionalizado verificada |
| A8 | Índice de salarios y hipoteca: plazo infinito | GRAVE | Cuota por salarios, saldo por precios → si el salario real cae más que (1+r)^-n la cuota no cubre intereses → plazo sin fin | Tope de plazo más fondo; cuota con piso real | Aritmética [S], abajo |
| A9 | Retribución y remoción por IPC fuera del margen cuatro trimestres | FATAL para la independencia | IPC movible vía tarifas → el directorio pide a Economía retrasar tarifas antes del cuarto trimestre → un trimestre dentro del margen reinicia el contador | Sacar la remoción; dejar retribución con media móvil de 8 trimestres | Mismo mecanismo que el fatal 2 del informe anterior |
| A10 | Choque entre cláusula (12 meses) y contador (4 trimestres) | MANEJABLE | La ley no dice si el contador se detiene durante la cláusula → discrecionalidad | Detener el contador mientras la cláusula rija, con fecha de fin | — |
| A11 | Tablero «con margen de error» | MANEJABLE | A un balance contable no se le pone intervalo muestral → se inventa uno | Rangos por definición (varios perímetros y valuaciones) | Ver tabla h |
| A12 | Éxito: todo cuelga del IPC | FATAL político | Ver desarrollo 5 | Pluralidad de medición | Caso 2007-15 [S] |

## Tabla del punto h: ¿qué puede medir el Tablero?

| Compromiso | Dato público que lo mide | Frecuencia | Rezago | Quién lo produce | ¿Auditable desde afuera? |
|---|---|---|---|---|---|
| Inflación vs pauta | IPC INDEC | Mensual | ~2 semanas | INDEC | A medias: se contrasta con precios de góndola, pero no se ven ponderadores |
| Shock externo (cláusula) | No hay indicador definido | — | — | «Un tercero» | No |
| Financiamiento al Tesoro: BCRA | Balance semanal, Cuentas Analíticas | Semanal | Días [M] | BCRA | A medias: sin precio de venta de dólares ni pases por contraparte |
| Financiamiento: bancos públicos | Balances de bancos | Mensual o trimestral | 1 a 3 meses [M] | Bancos / BCRA | No: la tenencia de bonos mezcla cartera y deuda |
| Financiamiento: FGS | Informe de cartera | Trimestral | Meses | ANSES | No |
| Válvula de catástrofe | Hecho certificado | — | — | Tercero | No |
| Gatillo salarial | Mediana SIPA | Mensual | 2 a 3 meses | ARCA / Trabajo | No: sin microdatos; solo RIPTE agregado |
| Regla de gasto primario | Resultado fiscal mensual | Mensual | ~2 semanas (septiembre salió el 16/10) | Economía | A medias: caja vs devengado |
| Transferencia a informales | EMAE | Mensual | 50 a 60 días | INDEC | A medias; el padrón, no |
| Retribución del directorio | Acta o decreto | Anual | — | BCRA | Sí |
| Hipoteca | Contratos privados | — | — | Bancos | No |

Lo que el Tablero mide de verdad sin microdatos: IPC (contra góndola), gasto primario (partidas publicadas) y parte del balance del BCRA. Todo lo demás solo lo repite del propio Estado. Margen de error de un balance contable: no existe margen muestral. Lo honesto es un rango por definición: tres perímetros y dos criterios de valuación, publicados lado a lado.

## Desarrollo de los cinco más graves

### 1. El termómetro lo mueve el que se mide (A1)

**Premisa.** La canasta vigente sigue con ponderadores 2004/05 y el cambio quedó en suspenso (verificado). Con las tarifas impresas, el Estado fija directamente los regulados.
**Mecanismo.** Si el peso de regulados es ~20% [M], cada punto de atraso tarifario baja el IPC 0,2 pp. Cuando se cambie la canasta, la meta se cumple o incumple por el método: Equilibra da +0,6 pp para 2025 y otro informe hasta +16% para 2024 [E, M]. Quién empalma: la ley dice «un tercero», sin nombrarlo.
**¿Y después qué?** (1) La pauta se cumple con tarifas atrasadas; (2) el atraso es un subsidio, pesa en la regla fiscal (choque ya anotado en la sección 9); (3) la corrección posterior de tarifas aparece como inflación justo cuando termina el período de protección, o la dispara el directorio incumpliendo.
**Éxito.** Si el programa funciona de verdad, la inflación baja y cambia la canasta; la ponderación mayor de regulados sube el índice y el éxito parece fracaso.
**Arreglo (GRAVE).** Doble meta (IPC total y sin regulados) y tarifas por costo. ¿Y después? (1) Se ve la brecha; (2) el Ministerio negocia el sendero tarifario y no lo imprime; (3) el costo es que la pieza 7.2 deja de ser un compromiso verificable.

### 2. El perímetro consolidado (A2 a A4)

Se puede calcular, con error. Lo que se puede obtener todos los meses: BCRA (balance semanal, verificado), deuda del Tesoro con el BCRA (Hacienda). Lo que no: bancos públicos con rezago de 1 a 3 meses [M] y FGS trimestral. Quedan afuera: deuda flotante con proveedores, empresas públicas, fideicomisos, bancos provinciales.
**¿Y después qué?** (1) El Tesoro cumple el tope y recurre a canales sin deuda (venta de dólares al Tesoro por debajo del precio, utilidades) o a intermediarios con pases; (2) la base crece igual; (3) la prohibición, que era el ancla, se convierte en una regla que se cumple en el papel mientras la inflación sube. El texto dice que la definición «cierra» esas vías: es falso para una medida de stock de deuda.
**Éxito.** Si anda, el Tesoro se financia en el mercado y el perímetro se contrae; la medición mensual queda sobredimensionada para el beneficio.

### 3. «Un tercero certifica» (A5)

**Candidatos.** Términos del intercambio (INDEC, mensual, ~6 semanas [M], serie que el propio INDEC elabora): caídas anuales >10% en 2 a 3 de 20 años [M, sin verificar]. Precio de exportación de soja: oscila ±15% en más de la mitad de los años [M]. Sequía: 2008/09, 2017/18 y 2022/23 son claras; verificados 2,5% y 3 pp del PIB en 2018 y 2023. Con ~3 de 20 años [M] el umbral dispararía pocas veces y justo las veces que importan.
**¿Y después qué?** (1) Con umbral por precios, la cláusula se activa casi cada año y no es excepción; (2) con umbral por cosecha, el 2018 y el 2023 sí disparan, pero el tercero certifica la causa y no el traspaso a precios; (3) el directorio atribuye todo el desvío al shock y gana doce meses; dos shocks seguidos, veinticuatro.

### 4. La hipoteca: el plazo se estira hasta el infinito (A8)

Con cuota atada a salarios y saldo a precios, el plazo se estira cuando el salario real cae. Break-even [S]: la cuota real cubre exactamente los intereses cuando la caída acumulada del salario real iguala (1+r)^-n. Para 30 años: r=5% → 23%; r=7% → 13%; r=8% → 10%. Divergencias de 15 a 25% en cuatro años [E, M] superan esos umbrales. Calculable para un banco (es un cronograma), no explicable al deudor: no sabe cuándo termina de pagar.
**¿Y después qué?** (1) Cae el salario real, el saldo crece y el deudor paga lo mismo en términos reales de salario; (2) se llega al tope de plazo con residuo; (3) el seguro «pagado por los propios créditos» absorbe el residuo en la misma recesión en que todos los créditos tienen residuo: no es seguro, es subsidio cruzado, y falla cuando más se necesita.
Efectos adicionales: composición (despidos de bajos sueldos suben el promedio), peso del empleo público (~20 a 25% del registrado [E]), cobertura (~55% registrados [anexo]).

### 5. Retribución, remoción y éxito (A9, A12)

**Mecanismo.** El directorio es juzgado por un IPC que el Ejecutivo puede mover con tarifas. El contador de cuatro trimestres se reinicia con un solo trimestre dentro del margen: alcanza con postergar un aumento de tarifas.
**¿Y después qué?** (1) El directorio negocia con Economía los aumentos de regulados por trimestre; (2) el IPC se vuelve un instrumento de calendario de tarifas; (3) INDEC queda como el organismo cuya cifra decide quién se queda en el BCRA, y quien lo dirige, el nombre más disputado del Estado. Es el antecedente 2007-15 [S].
**Éxito.** Cuando todo (meta, retribución, remoción, cupón del bono ancla ajustado por inflación, tarifas, hipoteca, gatillo salarial) depende del IPC, hay plata en ese número para todos los lados. El Tesoro, deudor en CER, gana si el índice sube menos. El instituto pasa a ser el árbitro más presionado, justo lo que el programa dice proteger.

## Comparación (punto i)

Régimen vigente: IPC, resultado fiscal y reservas, tres series rápidas. Meta de gasto nominal anterior: un dato trimestral con 11 semanas de rezago y revisión. Esta versión: el objetivo (IPC) es el más rápido y el que menos se revisa, pero agrega siete cargas más: perímetro de cuatro fuentes con rezagos distintos, mediana salarial, EMAE para transferencias, tercero certificador, índice de salarios, valuación del residuo hipotecario. Exige MENOS al objetivo que el anterior y MÁS al conjunto: el total de estadísticas de las que depende es más del doble que el vigente.

## Punto 6: ¿resuelve, deja igual o muda los fatales y graves del informe anterior?

| Del informe anterior | Esta forma |
|---|---|
| El objetivo se conoce tarde y se revisa | RESUELVE para el objetivo (IPC rápido). MUDA el rezago a los gatillos (A6, A7) |
| Cese por dato de otro organismo | IGUAL: la remoción por IPC es el mismo mecanismo |
| «Ningún contrato se liquida contra el gasto» | MUDA: ahora se liquida contra el IPC (cupón, hipoteca) |
| Incentivo a subestimar el nominal | MUDA a subestimar el IPC con tarifas: más directo |
| Velocidad no observada | RESUELVE: desaparece |
| Diferencia salarios/precios en el banco | MUDA: la lleva el plazo; falla donde (1+r)^-n |
| Composición, Estado mueve salario | IGUAL |
| Canasta vieja | IGUAL y peor: ahora es el objetivo único |
| Tablero cumple/no cumple | RESUELVE en forma (sin veredicto); falta el margen |
| Financiamiento indirecto (MANEJABLE antes) | MUDA a pieza central: sube a GRAVE |
| El instituto como árbitro | IGUAL o peor |

## Las 3 cosas que me harían cambiar de opinión

1. Una ley que fije un sendero tarifario por costo y la canasta nueva con fecha, con empalme hecho por un tercero con nombre.
2. Un perímetro que incluya pases y flujo de base, con balances de bancos públicos y FGS mensuales y a 30 días.
3. Una simulación con la divergencia real salarios/precios de 2015 a 2026 que muestre al esquema cuota/saldo/plazo sin residuo en la recesión.

**Lo más sólido:** poner como objetivo la variable que se mide en dos semanas, sin revisión, y que cualquiera puede contrastar en una góndola.
