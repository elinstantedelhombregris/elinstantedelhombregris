# Panel hostil (Vara) 1: el banquero central

**Sobre:** `2026-11-10-moneda-unidad-sin-moneda.md` (v0), 10/11/2026.
**Marcas:** [S] cierto (aritmética o lógica del diseño), [E] estimado, [M] memoria sin verificar.
**Supuestos [E]:** base monetaria 4,2-4,8% del PBI (ficha de contexto); inflación 1,9% mensual y 33% interanual; informalidad 45%.

## Tabla de ataques

| # | Ataque | Clase | Cadena (1 → 2 → 3) | Arreglo | Evidencia |
|---|---|---|---|---|---|
| V1 | Sin ancla del peso la Vara no tiene nivel: la respuesta a la circularidad (sección 2) es falsa | **FATAL** para la premisa «sin moneda» | Sueldos (≈ la mitad del gasto) siguen al gasto → los precios siguen a los costos → el gasto sigue a los precios; con un BCRA que acomoda, M es endógena → raíz unitaria: cada shock nominal queda para siempre en el nivel | Solo fuera del diseño: un BCRA con meta de nivel de gasto nominal. Ya no es «unidad sin moneda» sino «unidad + banco central con regla» | Modelo con fijación de precios por costos y tasa de interés como instrumento; ¿hay determinación con la regla actual del BCRA? |
| V2 | En pesos, la huida de capitales SUBE el gasto: la fila 3 de la tabla está invertida | GRAVE | Corrida → devaluación, traslado a precios, huida hacia bienes y compras de dólares contadas como pagos → la Vara sube → todos los contratos suben → más presión sobre el peso | Medir solo pagos a comercios inscriptos (adquirencia con rubro), excluir P2P, cambio, financiero y entre empresas | Reconstruir la Vara de 2018, 2019 y 2023 con datos de pagos |
| V3 | Dominancia fiscal: la base del impuesto inflacionario se encoge hasta no alcanzar | GRAVE | El Estado no puede licuar → todo el déficit va a señoreaje sobre ~4,5% del PBI, que se achica → no hay inflación estacionaria que lo financie → hiperinflación del peso | Paso 6 condicionado a resultado financiero ≥ 0 por ley y a que la deuda en Varas tenga tope | Curva de Cagan 2023-26 con semielasticidad más alta |
| V4 | La Vara ≈ UVA con ruido en la Argentina: en pesos, la varianza la pone la inflación, no el producto | GRAVE (de redundancia) | Con π de 30-200% y crecimiento de ±5%, Vara y CPI se separan 2-8 puntos por año → la gente la lee como «otro índice» → hereda la inercia y la pelea política del CER | Ninguno barato: es un hecho de la Argentina hoy; la Vara solo se distingue cuando la inflación ya bajó | Serie PBI nominal per cápita contra IPC 2002-2025 |
| V5 | Procíclica en los auges y neutraliza la devaluación nominal | GRAVE | Entra capital → el gasto en pesos sube más que los precios → los costos en dólares suben más que con UVA → apreciación real reforzada → parada súbita; luego la devaluación se traslada al gasto y la Vara la deshace en 2-3 meses | Tope de suba real: la Vara no puede crecer más que IPC + 1% trimestral; lo que excede se acumula y se libera solo si se sostiene 4 trimestres | Simulación de un auge tipo 2017 |
| V6 | El rezago y el suavizado reponen arrastre y despidos en la ventana | MANEJABLE | Anuncio previo + promedio de 8-13 semanas = índice hacia atrás con rezago de 6-10 semanas → al dejar de emitir quedan 1,5-2 meses de suba; al caer la demanda, 2-3 meses con costos por encima de las ventas | Promedio de 4 semanas, anuncio a una semana; ajuste por velocidad del último dato | Simulación con rezago L = 4, 8, 13 |
| V7 | Ahorro y crédito largo: nadie es acreedor natural de la Vara a 20 años, y «calzado» prohíbe la hipoteca | GRAVE | El acreedor pierde en los años malos, cuando él también pierde → pide prima → sin AFJP no hay demanda larga → el calce a plazo impide transformar → no hay hipoteca | Tramo largo comprado por el FGS de ANSES (sus pasivos ya son jubilaciones en Varas: calce natural) | Demanda del FGS; encuesta a aseguradoras de retiro |
| V8 | El Estado mueve la Vara con su propio gasto | GRAVE | Estado paga o atrasa pagos en la ventana de medición → la Vara se mueve → sus propios pasivos indexados se mueven → incentivo a atrasar proveedores antes del cálculo y a gastar antes de elecciones | Excluir los pagos del sector público de la base; medir solo gasto privado | Peso del gasto público en los pagos a comercios |
| V9 | El piso se expande y vuelve la rigidez real en el peor año | MANEJABLE | Año malo: mínimas y planes al piso → presión para extenderlo a todas las jubilaciones, salario mínimo, estatales → el déficit sube cuando cae la recaudación → V3 | Piso con tope de masa (p. ej. 0,5% del PBI) y canasta medida por otro organismo que la Vara | Simulación de la masa a cubrir con caída de 8% |
| V10 | Adopción parcial: el Estado indexado y lo privado nominal | GRAVE (para el camino) | Paso 6 para deuda y jubilaciones antes que para sueldos privados → shock: el Estado protegido, el privado absorbe → déficit → emisión → licúa a los privados → presión por indexar todo | Orden inverso: impuestos en Varas primero, deuda y gasto después | Tabla de pasivos e ingresos estatales por unidad |
| V11 | El éxito mata al peso y la Vara pasa a ser «gasto en dólares × tipo de cambio» | GRAVE (a diez años) | Nadie defiende el peso → se paga en dólares → el gasto en pesos es gasto en dólares por el tipo de cambio → la Vara salta con el dólar | Fijar en la ley el tipo de cambio de conversión (promedio de 4 semanas) y prever la medición directa en dólares | Participación del dólar en pagos a comercios |
| V12 | La regla capturada: el factor de corrección por digitalización | GRAVE | Los pagos electrónicos crecen 2-5% más que el gasto real [E] → hace falta un factor → quien lo fija decide el salario real → el antecedente del cupón PBI | Factor fijado por ley a 5 años, revisable solo hacia adelante, auditado por espejos | Comparar pagos con PBI nominal 2019-2026 |

## Los cinco más graves

### V1. La Vara no tiene nivel propio (FATAL para la premisa)

La sección 2 resuelve la circularidad diciendo que el gasto total «lo determinan la cantidad de dinero que hay y la velocidad con que circula, no lo que dicen los contratos». Es falso en dos lugares.

1. **La velocidad no es independiente de los contratos.** Si los sueldos (aproximadamente la mitad del ingreso) se fijan como k × Vara(t − L), las empresas fijan precios sobre costos laborales y el gasto es precios por cantidades, entonces gasto(t) ≈ f(gasto(t − L)) con coeficiente cercano a uno [S]. Eso es una raíz unitaria: no hay nivel al que volver.
2. **La cantidad de dinero tampoco.** El BCRA no fija M; fija tasas y bandas, y la oferta de pesos acomoda la demanda. Con M endógena, MV = PY es una identidad sin ancla [S]. Cualquier expectativa de más gasto se valida: los contratos suben, los bancos prestan, el BCRA provee.
3. **¿Y después?** (1) Un shock nominal (una paritaria estatal, un salto del dólar) entra en la Vara. (2) Nadie tiene motivo para revertirlo: todos quedan iguales en Varas. (3) El nivel deriva como una caminata al azar con tendencia; con cualquier ganancia mayor que uno (V2, V8) se vuelve explosivo.

La Vara reparte bien, pero **no ancla**. El ancla tiene que ponerla el peso, es decir el BCRA, que la propuesta dice que no hace falta tocar. Con un BCRA que fije una meta de nivel de gasto nominal, la Vara funciona; sin él, es indexación general con mejor índice. El arreglo existe, pero no está dentro del diseño: lo convierte en «unidad + banco central con regla». Por eso lo marco fatal para la premisa, no para la idea.

### V2. En pesos, el pánico sube la Vara

La fila 3 («huida de capitales → la Vara baja») piensa en una economía con moneda fuerte. En la Argentina, una corrida es una suba del gasto en pesos: se devalúa, se trasladan los precios, la gente huye hacia bienes, y las compras de dólares con transferencias y QR cuentan como pagos. Cae el gasto **real**; el nominal sube. El PBI nominal subió en 2002 (≈ +16% con caída real de ~11%) [M], en 2018 (≈ +40% con −2,6% real) [M] y en 2019 [M].

**¿Y después?** (1) La Vara sube en el pánico. (2) Todos los sueldos y alquileres suben en pesos en las semanas siguientes, con el peso cayendo: se acelera la huida. (3) Si los pagos de dólares y entre personas están en la base, la ganancia del lazo supera a uno: espiral. Lo que sí se salva: medida en precios, la Vara cae más o menos lo que cae el producto per cápita, así que la «pérdida repartida» es aproximadamente cierta en términos reales. Pero la empresa no «paga menos»: paga más pesos, como con la UVA.

**Arreglo:** base estrecha, solo pagos a comercios inscriptos con rubro, sin P2P, cambio, financiero ni entre empresas. **¿Y después?** (1) El lazo con el dólar se corta. (2) Queda una medida de consumo nominal, más suave que el ingreso (el consumo se alisa), así que en un año malo la Vara baja menos que el ingreso: menos reparto, más parecido a precios. (3) Se gana estabilidad y se pierde la promesa central a medias. Es el precio.

### V3. Dominancia fiscal: de la disciplina a la hiperinflación hay una inecuación

Con sueldos, jubilaciones, deuda e impuestos en Varas, el déficit es real y fijo. Lo único que queda para financiarlo es el señoreaje sobre los pesos que la gente guarda: hoy ~4,5% del PBI [E]. Señoreaje = π/(1+π) × b.

1. Un déficit de 2% del PBI con b = 4,5% pide π ≈ 80% anual [S, aritmética].
2. Pero b cae con π (Cagan), y cae más porque ahora la gente puede pagar en dólares y sus contratos ya no están en pesos: la semielasticidad sube. Si b baja a 2,5%, el señoreaje máximo de Laffer queda en 1-1,5% del PBI [E].
3. Un déficit mayor que ese máximo no tiene inflación estacionaria que lo financie: hiperinflación del peso en dos o tres años (Argentina 1989, Brasil 1990 [M]).

**Qué decide entre hiper y disciplina:** una sola inecuación, déficit ≤ señoreaje máximo a la nueva demanda de pesos. La Vara elimina Olivera-Tanzi para impuestos en Varas (bien) y elimina la licuación (bien para la gente), pero baja el techo. Hoy con superávit primario de 1,2% [prensa], el riesgo está dormido, no ausente. Lo agrava A10 del informe anterior: la hiper la pagan los informales que cobran en efectivo.

**Arreglo:** el paso 6 exige por ley resultado financiero ≥ 0 en promedio de tres años y una válvula escrita (la de A7 anterior). **¿Y después?** (1) El Estado no pasa a Varas sin ajustar antes. (2) El paso 6 se demora, posiblemente años. (3) Se queda en el paso 5, que es estable (ver V10).

### V5. Prociclicidad y la muerte de la devaluación nominal

Entra capital: el gasto en pesos sube más que los precios (la entrada aprecia y los precios suben menos). Con UVA los contratos subirían por precios; con la Vara suben por gasto: **más**. Los costos en dólares suben más rápido, la apreciación real se refuerza, la cuenta corriente se abre. La parada súbita llega con contratos más altos que con UVA. A la vuelta, la devaluación se traslada al gasto y en 2-3 meses la Vara la incorpora. La devaluación nominal deja de servir como herramienta, como con cualquier indexación completa; la Vara deja un poco más de devaluación real que la UVA (porque el gasto sube menos que los precios en la caída), y mucho menos que salarios nominales rígidos.

Encima, la Vara reparte el golpe **parejo**, y un shock de términos de intercambio pide lo contrario: que caiga más el salario en dólares de lo no transable. Eso no lo da.

**Arreglo:** tope de suba real (Vara ≤ IPC + 1% trimestral), con el exceso acumulado y liberado solo si se sostiene cuatro trimestres. **¿Y después?** (1) El auge financiero no se traslada entero a los contratos. (2) El crecimiento real permanente sí entra, con un año de demora. (3) Aparece una regla asimétrica que alguien va a querer mover: sube la importancia de V12.

### V7. Nadie quiere ser acreedor a veinte años en Varas

El acreedor en Varas cobra el crecimiento nominal per cápita más una tasa. Pierde en los años malos, cuando él también pierde y cuando el dólar gana: es un activo de beta alta contra su propio ingreso. Pide prima. Shiller propuso deuda atada al PBI justo por eso: es seguro para el **deudor** [S]. La UF chilena funciona porque las AFP necesitan activos largos en precios [M]; la Argentina no tiene AFJP desde 2008 [S].

La sección 4 manda calzar plazos. Calzado a un año, no hay hipoteca a veinte. Respecto de la UVA de 2018 la Vara es mejor: la cuota sigue al ingreso promedio y no se dispara cuando la devaluación sube los precios antes que los sueldos [S]. Pero sigue al ingreso **promedio**: el deudor que pierde el empleo no tiene alivio (Chile 1982, Islandia 2008 con hipotecas indexadas a precios [M]). Y en un país que crece 3% real, el capital adeudado crece 3% real: la hipoteca se encarece en bienes.

**Arreglo:** el FGS de ANSES compra el tramo largo, porque sus pasivos (jubilaciones en Varas) están en la misma unidad: calce natural. **¿Y después?** (1) Aparece el acreedor largo. (2) El FGS concentra el riesgo hipotecario y se vuelve botín político. (3) Hace falta un tope de cartera y criterios automáticos, o es el Banco Hipotecario de los ochenta.

## Las cinco afirmaciones de la tabla

| Afirmación | Veredicto | Condición |
|---|---|---|
| Emite de más → nadie pierde salvo quien guarda pesos | Cierta, con rezago | Pierde también quien cobra en el rezago y el informal (A10) |
| Deja de emitir → sin arrastre | Casi cierta, por otra razón | Arrastre de 1,5-2 meses (V6), y solo si el BCRA tiene ancla (V1) |
| Derrumbe de demanda → no hace falta despedir | Falsa en pesos, cierta en lo agregado real | Ver V2; despidos en la ventana y en los sectores golpeados más que el promedio |
| Sequía → la pérdida se reparte | Cierta | La Vara no queda quieta: baja en precios lo que cae el producto |
| El país crece → el ahorrista participa | Cierta | Y el deudor hipotecario paga ese crecimiento |

**Con 20% de los contratos** la Vara es un índice: no mueve la macro y asegura a quien la usa. **Con 50%** la mitad nominal absorbe los shocks por los dos y la política monetaria pierde la mitad de su efecto real. **Con 80%** la curva de Phillips se vuelve casi vertical: desinflar es barato (bueno), pero cualquier shock nominal se propaga en semanas y V1 manda.

## ¿Redundante?

En la Argentina de hoy, sí en gran parte (V4): la inflación pone casi toda la varianza del gasto en pesos, así que la Vara es una UVA con un ruido de ±3-8 puntos por año. Frente a un BCRA con meta de nivel de gasto nominal, agrega algo real: los contratos ya ajustados hacen que la meta se cumpla sin recesión. Quita la capacidad contracíclica nominal: la sorpresa inflacionaria deja de bajar salarios reales, así que el ajuste tiene que ser fiscal o real. La señal de precios relativos no la toca, porque los precios al mostrador quedan libres: bien.

## Mi mejor definición de la unidad, y su ataque

**Vara =** consumo nominal per cápita (adultos) medido por adquirencia de comercios inscriptos, sin P2P, cambio, financiero, entre empresas ni pagos del sector público; promedio de 4 semanas; factor de digitalización fijado por ley a 5 años; tope de suba real IPC + 1% trimestral; **y un BCRA con meta pública de nivel de esa misma serie**.

**Mi ataque:** (1) el consumo es más suave que el ingreso, así que reparte menos de lo prometido; (2) el factor de digitalización y el tope son dos perillas que alguien va a capturar; (3) depende de un BCRA creíble, que es justo lo que la Argentina no tuvo: si existiera, la Vara sería útil pero no imprescindible.

## Estabilidad de cada paso si queda trabado

| Paso | ¿Peor que hoy? |
|---|---|
| 1-3 (publicar, recibos, alquileres) | No. Estable e inofensivo |
| 4 (normas) | No |
| 5 (crédito a plazo) | No, pero chico: sin acreedor largo no cambia el crédito |
| 6 parcial (deuda y jubilaciones en Varas, sueldos privados en pesos) | **Sí** (V10): el Estado queda protegido y lo privado absorbe; el déficit va a emisión y la emisión licúa a los privados |
| 6 completo sin regla fiscal | **Sí**, si déficit > señoreaje máximo (V3) |

## El éxito a diez años

Suponé que funciona. (1) Todos los contratos en Varas, nadie sufre la inflación del peso, desaparece la presión política contra ella. (2) El peso se emite sin costo visible, la gente paga en dólares; el gasto en pesos pasa a ser gasto en dólares por tipo de cambio, y la Vara salta con el dólar (V11). (3) Estado estable: una dolarización de hecho con contratos ajustados por gasto real; la Vara es útil como unidad, pero el ancla es la Reserva Federal y el organismo que mide pasa a ser el más poderoso del país. Goodhart: el índice que es blanco deja de medir.

## Punto 6: el informe anterior de mi rol

| Ataque anterior | Estado |
|---|---|
| A1 Brasil por trabarse en la etapa 5 | **MUDA** a V1 y V3: la doble unidad es permanente por diseño; menos inercia (rezago corto) pero sin ancla |
| A2 Meta de precios ante shock de oferta | **RESUELVE** |
| A3 Sin velo nominal → despido | **RESUELVE** en lo agregado; IGUAL en lo sectorial; MUDA a la ventana del rezago (V6) |
| A4 Canje anticipable | **RESUELVE**: no hay canje |
| A5 Reservas y crédito | Reservas RESUELVE; crédito **MUDA** a V7 (calce sin acreedor largo) |
| A6 Cámara sin prestamista | **RESUELVE**: el BCRA sigue de prestamista en pesos |
| A7 Estado sin válvula | **MUDA** a V3: la válvula es el impuesto inflacionario sobre una base que se encoge |
| A8 Apreciación real contra la cobertura | **MUDA** a V5 |
| A9 Capital caliente | **IGUAL**, por otra vía (V5) |
| A10 Impuesto inflacionario al informal | **IGUAL y agravado** |
| A11-A12 Señoreaje y costo de reservas | RESUELVE el segundo; el primero MUDA a V3 |
| A13 El índice es el ancla | **IGUAL y agravado** (V12): medir gasto es más difícil que medir precios |
| A14 Lazo Estado-casas | IGUAL si las entidades calzan Varas con deuda estatal en Varas |

## Cierre

**Me harían cambiar de opinión:**
1. Un modelo con fijación de precios por costos y BCRA con tasa donde, con 80% de contratos en Varas, el nivel quede determinado sin meta de gasto nominal.
2. Una reconstrucción de la Vara con base estrecha para 2018-2019 y 2023 donde baje (o suba claramente menos que el IPC) en las corridas.
3. Un acreedor largo identificado, distinto del Estado, que diga por escrito que compra Varas a 10 años a una tasa real menor que 5%.

**Lo más sólido:** sacar del medio el canje, las reservas y la moneda propia, y dejar que el ingreso del país, no los precios, defina los contratos: corrige de raíz los fatales de rigidez real de la versión anterior.
