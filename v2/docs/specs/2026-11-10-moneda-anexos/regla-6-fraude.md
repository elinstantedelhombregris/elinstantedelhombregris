# Regla en el peso — Vara fraude (hostil 6, ronda 3)

Marcas: [S] cierto, [E] estimado, [M] memoria sin verificar. Pasos = sección 9 del documento. Escala: PBI ~US$ 700 mil M, gasto total ~$1e15 [E, de vara-6].

## Hallazgo central

La regla no liquida contratos (eso es real: mata el fatal de la Vara). Pero **traslada el fraude de los contratos a la política monetaria y fiscal**: quien tuerce la medición del gasto ya no le saca plata a una firma, le saca el mandato al banco central. Y el único agente con interés, acceso y herramientas para torcerlo es el mismo Estado que la regla dice contener. «No prestar al Tesoro» es una prohibición de forma jurídica sobre una sustancia (monetizar déficit) que la Argentina ya burló por ocho vías.

## Tabla de ataques

| # | Ataque (paso) | Costo / ganancia / detección | Clase | Cadena (golpe → detección/reacción → después) | Control más barato | Punto nuevo |
|---|---|---|---|---|---|---|
| R1 | Financiamiento indirecto, letra cumplida y espíritu violado (5-6) | ~0 / cientos de miles de millones de US$-equivalente de caja / baja, rezago meses | **FATAL** | Desarrollo 1 | Definición funcional: «todo activo en pesos sobre el Tesoro o sus entes, cualquiera sea el vehículo», con topes por balance consolidado | Quien consolida decide el perímetro |
| R2 | Medir el gasto de menos o cambiar el deflactor/base (4-6) | ~0 / el Estado gana porque la regla obliga a soltar / baja | **FATAL** | Desarrollo 2 | Empalme por tercero, aviso 90 días, serie «sin tocar» paralela | Quien empalma fija el nivel |
| R3 | Directorio de versión A fabrica el número que lo salva (5) | ~0 / el cargo / baja | GRAVE | Desarrollo 3 | Cese a partir de métrica de un tercero, no del INDEC solo; margen y rezago fijados | Se desplaza la presión al tercero |
| R4 | Atacar la fórmula B: mover la variable de entrada (6) | US$ 10-100 M / 1-5% sobre una posición de miles de M / media | GRAVE | Desarrollo 4 | Suavizado, topes por mes, variable difícil de mover (promedio de varias) | Más suavizado = más rezago |
| R5 | Ataque especulativo contra la regla previsible (5-6) | Capital propio / tipo de cambio, tasa / alta pero tarde | GRAVE | Antecedentes: tablita 1978-81, convertibilidad, bandas [M] | No hay arreglo de fondo: flota; el ataque pega en tasa | — |
| R6 | Fabricar el «hecho que no decide el gobierno» y estirar la válvula (5-6) | ~0 / financiamiento ilimitado / alta si es pública, nula si se reinterpreta | **FATAL** | Desarrollo 5 | Disparador por tercero (organismo + criterio numérico ex ante), tope en pesos, caducidad sin prórroga | El tercero es blanco de captura |
| R7 | Comprar activos externos a amigos, a precio y fecha elegidos (5-6) | ~0 / 0,5-3% sobre montos de US$ miles de M / baja | GRAVE | Cadena abajo | Subasta pública con calendario fijo y contrapartes abiertas, publicación del libro | Se pierde la capacidad de actuar rápido |
| R8 | Unidad de salarios manipulada por composición (4-6) | ~0 / el Estado empleador: 0,5-2% de nivel / baja | GRAVE | Cadena abajo | Índice con ponderadores fijos y salarios de convenio sin el sector público | Excluir el sector público lo sesga al otro lado |
| R9 | Veredicto falso del Tablero por intrusión o administrador (1-6) | US$ 1 mil / depende de si mueve mercado / el lunes | GRAVE | Cadena abajo | Firma 2 de 3 en hardware, cómputo fuera de la web, 48 h antes de publicar | Llaves perdidas |
| R10 | Falsa alarma inducida contra el Tablero (1-6) | Una nota técnica / desacreditar al medidor / media | GRAVE | Cadena abajo | Pre-registro de método; todo dato de entrada con hash público | Más formalismo = más superficie |
| R11 | Demanda o campaña contra el firmante (1-6) | US$ 50-300 mil / silencio / alta | GRAVE | Cadena abajo | Firma colectiva, defensa fondeada, citas solo de fuentes oficiales | Quien fondea la defensa influye |
| R12 | Información privilegiada: gasto, decisión del BCRA, veredicto (1-6) | 0 / 0,5-2% por señal sobre decenas de M US$ / nula | GRAVE | Cadena abajo | Embargo + registro de accesos; publicar a hora fija | La lista de acceso es blanco |
| R13 | Estafa con la marca (1-5) | US$ 100 / lo que junten / media | MANEJABLE | «Valor falso + CBU falso»; sin producto igual aparece | Dominio y marca registrados, aviso «no hay nada que comprar» | El verificador es blanco de phishing |
| R14 | Clonación del sitio con veredicto alterado (1-6) | US$ 100 / reputación o operación / media | MANEJABLE | Dominio parecido | Firma publicada y verificable, un solo dominio, DNSSEC | — |
| R15 | Captura por financiamiento o infiltración del equipo (1-6) | US$ 50-500 mil / el método / baja | GRAVE | Cadena abajo | Fondeo diversificado con tope por donante, rotación, método versionado | Más fuentes = más gestión |

## Punto (a): catálogo de vías indirectas (tabla reutilizable)

«Usó» = uso argentino conocido. Las marcas son memoria sin verificar [M] salvo que diga [S].

| Vía | Cómo se detecta en datos públicos | Cómo se cierra | ¿La Argentina? |
|---|---|---|---|
| Compra de títulos públicos en el mercado secundario | Balance BCRA: «títulos públicos»; la cuenta sube sin licitación primaria; coincide con vencimientos | Prohibir tenencia neta creciente; topes por saldo y no por operación | Sí [M]: compras en secundario en 2018-2020, en pandemia |
| Misma compra vía banco público o FGS-ANSES | Balance del BNA o del FGS: salto de títulos; el BCRA le da liquidez al banco a la vez | Consolidar BCRA + bancos públicos + fondos en una sola cuenta | Sí [M]: ANSES y BNA tenedores de deuda; BCRA liquidez al BNA |
| Utilidades contables o por diferencias de cambio transferidas al Tesoro | Resultado del ejercicio BCRA sin respaldo en flujos; sube con cada devaluación | Girar solo utilidades realizadas en efectivo y fuera de revaluación; reserva obligatoria | Sí [M]: transferencias de 2016-2020 con ganancias por revaluación |
| Letras intransferibles | Cuenta «letras intransferibles» en activos del BCRA, valoradas a la par, sin mercado | Prohibir instrumentos no valuables a mercado; cualquier título del Tesoro a precio de mercado | Sí [M]: Fondo del Desendeudamiento 2010 y adelantos |
| Adelantos transitorios | Rubro «adelantos transitorios», fáciles de ver | Tope y cancelación en el año ya está en la Carta; la regla es prohibirlos | Sí [S/M]: tope en la Carta, superado por prórrogas |
| Pases pasivos y encajes remunerados dirigidos a bancos que compran deuda | Pasivos remunerados suben; el costo aparece como pérdida del BCRA, no como déficit | Contar pasivos remunerados dentro de la meta de gasto y publicar su costo; límite de relación con tenencia bancaria de deuda | Sí [M]: Leliq, pases, 2018-2023 |
| Redescuentos a bancos que compran deuda pública | Aumento de «adelantos a entidades» con correlato en tenencia de títulos | Prohibir redescuento con garantía en títulos del propio Tesoro | Sí [M]: variantes en 2002 y 2018 |
| Operaciones con entes descentralizados y fondos fiduciarios | Fondos sin balance consolidado; transferencias vía fideicomisos | Consolidar perímetro por ley (lista abierta y por definición funcional) | Sí [M]: fideicomisos y BCRA con provincias |
| Venta de dólares baratos al Tesoro | El Tesoro compra dólares al BCRA con pesos por debajo del mercado; diferencia no aparece en el déficit | Precio de venta = mercado publicado; la diferencia se cuenta como financiamiento | Sí [M]: compras del Tesoro al BCRA a tipo oficial |
| Pago de intereses de pasivos remunerados | Intereses de pasivos como pérdida cuasifiscal; sube con la tasa | Meta de gasto incluye su costo; topes | Sí [M]: Leliq, costo 2-3 pp del PBI |
| Garantías (BCRA garantiza deuda del Tesoro o entes) | Nota al pie del balance; no se emite nada hasta que se ejecuta | Prohibir garantías contingentes; contarlas al valor nominal | Sí [M]: garantías y swaps [S: swap con EE.UU. 2025-26 existe, ver ficha] |
| Swaps con terceros que el Tesoro usa | Cuenta del Tesoro en el BCRA sube con dólares prestados al BCRA | Consolidar; contar como financiamiento si el Tesoro dispone | Sí [S, ficha] |
| Moneda en circulación para «pagar» al Tesoro vía compras de activos externos de empresas públicas | Compras a entes públicos con ganancia | Prohibir compra de activos a entes del Tesoro | No encontrado |

Lectura: **la prohibición solo cierra si es una prueba funcional sobre el balance consolidado**. «Prestar» es la palabra equivocada.

## Desarrollo de los cinco más graves

### R1 — Letra cumplida, espíritu violado (FATAL)
**Quién y con qué:** Economía y BCRA, con las vías de la tabla. **Cadena.** (1) Se compran títulos en el secundario por medio de un banco público y se gira una «utilidad por revaluación» después de una devaluación: el Tesoro recibe pesos sin que el BCRA «preste» nada. Costo ~0; ganancia: el déficit financiado sin tasa [E]. (2) El Tablero mira «préstamo directo»; si mide más amplio, necesita el balance consolidado, que el propio Estado publica con rezago y con perímetro propio. Las partes lo ven cuando el gasto sube sobre la senda y el BCRA, obligado a frenar, esteriliza con pasivos remunerados, que son otra vía. (3) El atacante repite con la siguiente vía y el Tablero pasa a denunciar «financiamiento» cada mes: se desacredita por exceso o se queda corto. **Éxito del control** (definición funcional): el Estado deja de financiarse con el BCRA y paga tasa de mercado, con default posible (punto débil 7); la regla sobrevive pero el costo político baja la tolerancia a la prohibición.

### R2 — Medir de menos y empalmar (FATAL)
**Quién:** Economía y organismo estadístico. **Perillas [E]:** deflactor del producto, base, revisión hacia atrás, qué entra en «gasto», población, calendario de publicación. **Cadena.** (1) Un cambio de base defendible técnicamente: el gasto medido cae 1-3% y la regla obliga a soltar, o el BCRA «sobrecumple». (2) Nadie lo asocia; el INDEC de 2007 [M] y la renuncia de Lavagna con el IPC postergado en febrero de 2026 [S, ficha] muestran que el Estado puede dar el número y que lo hace en silencio. (3) Se repite cada año; el nivel oficial se despega; el Tablero compara con la proyección del propio presupuesto y por lo tanto hereda la misma medición. **Quién gana midiendo de menos:** el gobierno (soltar), los deudores en pesos y el Tesoro. **Control:** tabla pública de cambios con empalme por tercero, y una serie paralela de gasto medido sin cambios de método (pagos + recaudación). **Punto nuevo:** el empalmador fija el nivel.

### R3 — Versión A: el directorio que se juega el cargo (GRAVE)
**Qué hace:** (1) presiona al organismo estadístico, influye en el calendario y elige el deflactor más favorable; (2) elige instrumentos que muevan la medición sin mover la economía (pases que bajan el agregado medido, compras a plazo); (3) si fracasa, hace el desvío «dentro del margen» durante tres trimestres y corrige el cuarto. Detección: media, pues el desvío es legal. **Después:** la regla se vuelve un calendario de trimestres limpios. **Control:** margen y rezago; cese por métrica externa y no solo oficial.

### R4 — Fórmula pública (B): ganarle al banco central (GRAVE)
**Quién:** un fondo grande o un actor con acceso a la variable que alimenta la fórmula (cantidad de dinero, velocidad). **Cadena.** (1) Conoce el próximo paso del banco central: opera tasa y tipo de cambio contra él; si es grande, mueve la variable (por ejemplo, retira o coloca depósitos en fin de mes para alterar el agregado) y fuerza una emisión o contracción que luego capitaliza. Costo US$ 10-100 M, ganancia 1-5% de una posición de miles de M [E]. (2) La detección es un patrón de fin de mes; los afectados reclaman a la regla y no al actor. (3) El atacante repite y el banco central cede: el suavizado que lo arregla es una discrecionalidad nueva. **Antecedentes [M]:** la tablita de 1978-81 se atacó con carry trade y la paridad deslizante anunciada fue un forward gratis; las bandas anunciadas son blanco previsible. **Éxito:** «cualquiera puede calcular lo que hace» es para todos, pero lo explota quien tiene capital y la variable.

### R6 — Válvula: fabricar el hecho y estirar el tope (FATAL)
**Quién:** el gobierno, con decretos y un organismo propio. **Cadena.** (1) Declara una «catástrofe» (inundación, sequía, un ataque, una corrida) cuyo hecho lo certifica un organismo propio; o encadena válvulas sucesivas con distinta causa. (2) La oposición lo denuncia; la ley dice «lo certifica quien corresponda» y el control es un juicio tarde. (3) Con la válvula abierta se emite contra el Tesoro, el gasto supera la senda y el BCRA queda sin poder frenar; la caducidad «vence sola» y se renueva con otra ley o decreto de necesidad. **Controles:** disparador numérico (por ejemplo, caída del producto de X% certificada por organismo distinto al que se beneficia), tope en pesos absolutos y no en porcentaje, prohibición expresa de segunda válvula en N años, impuesto votado de antemano con vigencia automática.

## Breves de los puntos e–j

- **(e) Activos externos.** Se compran a bancos, brokers o al Tesoro: la contraparte elige precio y fecha. Quien sabe cuándo y cuánto compra el BCRA gana 0,5-3% por operación [E]; a US$ 5 mil M/año son US$ 25-150 M. Puerta para favorecer: sí. Control: subasta con calendario fijo y libro público.
- **(f) Unidad de salarios.** El Estado es el mayor empleador y fija el mínimo: puede mover el índice por paritarias públicas, congelamientos o mezcla de composición (ponderar más sectores de aumento lento). Ganan deudores de hipotecas en la unidad si el índice sube menos que la inflación; pierden bancos públicos acreedores. Un cambio de 1% sobre un stock de ~US$ 3 mil M de originación anual [S, ficha] es ~US$ 30 M por año, bajo para atacar en serio; el riesgo real es que la unidad se use para tapar sueldos públicos.
- **(g) Tablero como blanco.** Con administradores por lista, ingreso con cuenta de tercero, despliegue a `main` y pruebas locales que escriben en producción, los controles previos al primer número son: firma 2 de 3 en hardware (una fuera del proyecto), cómputo y base separados de la web, revisión por otra persona, método versionado con hash de entradas, dominio y marca registrados, protocolo escrito de error. **Teatro:** «método abierto» sin datos abiertos, «responsable con nombre» sin defensa fondeada, auditoría anual, alertas sin autoridad para frenar. **¿Mueve mercado un veredicto «financió al Tesoro»?** Si el Tablero gana credibilidad, sí, en bonos CER y dólar futuro [E]; antes, no. Eso vuelve valioso el acceso previo.
- **(h) Información privilegiada.** Conocen el gasto antes: organismo estadístico, Economía, redes de pago. La decisión del BCRA: directorio y mesa de dinero. El veredicto: el equipo y los administradores de la plataforma. Valor: 0,5-2% por señal sobre posiciones de decenas de M US$ [E]. Control: embargo a hora fija y registro de accesos.
- **(i) Estafas.** Sin producto, igual aparecen: «valor falso + CBU falso», dominio clonado, «ahorrá en la unidad X» antes de que exista. Un argentino de cada cinco usa cripto [S, ficha], con alta tolerancia a promesas de estabilidad.
- **(j)** Ver tabla de comparación abajo.

## Punto 6: contra los fatales de las dos rondas anteriores

| Fatal anterior (mi rol) | Esta forma |
|---|---|
| A1 casa-Ponzi (reservas/canje) | RESUELVE: no hay moneda paralela ni canje |
| A5 / V2 llave: valor falso firme que liquida contratos | MUDA a menos: el veredicto falso no transfiere plata entre firmas; sí desacredita y puede mover mercado; la llave sigue valiendo para las unidades de precios y salarios |
| A11 lavado por canje | RESUELVE |
| V1 el Estado deprime la medición sin tocar el número | IGUAL y más grave: ahora el Estado también es el único que decide el instrumento, y el número gobierna la política |
| V2 llave | MUDA: pasa de contratos a veredicto |
| V3/V6 anillos y consorcio | RESUELVE casi todo (no hay contrato atado al gasto); queda el consorcio si el organismo se vuelve capturable |
| Nuevo fatal propio de esta forma | R1 (financiamiento indirecto), R6 (válvula) |

**Superficie de ataque:** menor en privados (no hay anillos ni valor que liquide contratos), mayor y concentrada en el Estado (medición, perímetro, válvula). El fraude externo baja; el fraude interno, que es el que hunde reglas en la Argentina, sube.

## Controles antes de cada paso

- **Paso 1 (Tablero):** cómputo y base separados de la web, firma 2 de 3 en hardware, revisión de otra persona antes de desplegar, base de pruebas aparte, hash público de entradas, método versionado y pre-registrado, definición funcional de «financiamiento» publicada antes del primer número, marca y dominio registrados, protocolo de error, aviso «no hay nada que comprar», defensa legal fondeada.
- **Paso 2 (espejos):** contrato público sobre qué fuente de precios y salarios, composición fija, aviso de cambios, salto máximo por período.
- **Paso 3 (debate):** serie paralela de gasto medido sin cambios de método; registro de cambios en la medición oficial.
- **Paso 4 (normas):** perímetro consolidado funcional (no por nombre de instrumento), empalme por tercero, autonomía y presupuesto fijo del organismo estadístico, disparador de la válvula por tercero con criterio numérico, tope absoluto y prohibición de reeditarla, cese del directorio por métrica externa.
- **Paso 5 (versión A):** publicación a hora fija con embargo, registro de accesos, subasta con libro público para activos externos.
- **Paso 6 (versión B):** variable de entrada promedio de varias fuentes, suavizado, tope mensual, simulaciones públicas de ataque con equipo rojo pago.

## Tres cosas que me harían cambiar de opinión

1. Una norma real con definición funcional de financiamiento sobre balance consolidado (BCRA + bancos públicos + fondos), con sanción probada.
2. Un organismo de medición autónomo con empalme por tercero y presupuesto por ley, y dos series independientes del mismo gasto que coincidan un año entero.
3. Un piloto de 12 meses del Tablero con firma 2 de 3, cómputo separado y un equipo rojo que intente un veredicto falso sin lograrlo.

**Lo más sólido:** ningún contrato de privados se liquida contra el número, así que desaparecen los anillos, el soborno por punto y el valor falso que transfiere plata entre firmas.
