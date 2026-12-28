# Vara, análisis hostil 3: ¿se puede medir y se puede torcer «el gasto por persona»?

Rol: estadístico de cuentas nacionales y pagos de alta frecuencia. Marcas: [S] cierto, [E] estimado, [M] memoria sin verificar. Lo que leí en prensa sobre pagos (QR +65 a 75% interanual en 2026, según informes del BCRA citados por los medios [S de segunda mano]) lo uso como dato de contexto.

## Tabla de ataques

| # | Ataque | Clase | Cadena (efecto → reacción → estado nuevo) | Arreglo más barato | Error (pp/año) | Evidencia que lo resolvería |
|---|---|---|---|---|---|---|
| 1 | «Todo lo que se paga» no es consumo: incluye insumos, activos, dólares, rolleo financiero | FATAL tal como está escrito | Corrida al dólar: las transferencias para comprar divisas se disparan → la Vara SUBE en plena crisis → quienes pactan en Varas cobran más cuando el país gasta menos; el que paga (empresa) despide → la Vara deja de ser «la parte del país» | Definir solo consumo final: pagos a comercios con CUIT de consumo, sin P2P, B2B, Estado ni financieras | Nivel: 3x a 15x el consumo [E]. Variación: hasta +20 a 40 pp en un mes de corrida [E] | Serie semanal 2017-2026 de transferencias vs consumo privado de cuentas nacionales; signo en agosto 2019 y diciembre 2023 |
| 2 | Reflexividad: los contratos en Varas financian el gasto que mide la Vara | FATAL para el argumento «no es circular»; GRAVE como diseño | Sube la Vara → suben sueldos y cuotas → suben ingresos → sube el gasto → sube la Vara; cualquier shock nominal se amplifica y no se disipa; el nivel nominal pierde ancla en la práctica | Ajustar solo una fracción (50%) del contrato a la Vara; tope de pasaje por período | Multiplicador 1/(1-g), g≈0,4 a 0,8 con adopción masiva: amplifica 1,7x a 5x [E] | Simulación de lazo con cuota real de contratos indexados y pasaje del ingreso al gasto |
| 3 | Deriva por digitalización | GRAVE | Cada año más pagos pasan al canal medido → crece la medición sin crecer el gasto → contratos suben de más → sin revisión el error se acumula: 5 pp/año por 10 años = 63% | Panel cerrado + ancla anual al consumo privado nominal de cuentas nacionales con corrección hacia adelante | +4 a +8 pp/año sin corregir; 2 a 4 pp con panel [E] | Comparar 2018-2026 panel vs cuentas nacionales |
| 4 | Informalidad y efectivo invisibles, y se mueven en crisis | GRAVE | En pánico la gente retiene efectivo y compra dólar billete → el gasto medido cae más que el real → la Vara baja de más justo en la crisis → sueldos en Varas caen por un error de medición | Panel cuya cobertura no depende del canal (cuentas que ya usan ambos) + banda de variación máxima semanal | Fracción no vista: 30 a 45% del gasto [E]. Error en crisis: ±5 a 15 pp [E] | Encuesta de gastos (ENGHo) por medio de pago; episodios 2001, 2019, 2020, 2023 |
| 5 | Dolarización de pagos | GRAVE | El gasto en dólares billete sale del numerador → si el contrato se paga en dólares, su valor cae por la devaluación y por la pérdida de medición | Estimar el gasto en dólares con tarjetas y compras de divisas para consumo y sumarlo | 3 a 6% del consumo en calma, 10 a 15% en crisis [E] | Datos de tarjetas en dólares, ventas de divisas a personas |
| 6 | Calendario y estacionalidad (aguinaldo, feriados puente, cobro de haberes por terminación de DNI) | MANEJABLE | Factores fijos fallan con feriados móviles → saltos semanales de ±3 a 6% [E] → se suaviza → rezago | Factores de calendario publicados una vez por año con regresores de feriados | ±3 a 6% semanal; ±1 mensual [E] | X-13 sobre cinco años de datos de procesadoras |
| 7 | Rezago de suavizado y de publicación | GRAVE | Datos (1 a 2 semanas) + promedio de 13 semanas (6 de rezago) + anuncio por adelantado (2 a 4) = 10 a 13 semanas → en una devaluación los contratos reaccionan tarde; en la estabilización siguen subiendo → sobreajuste que es la «inflación de arrastre» que el documento dice evitar | Ventana corta (6 a 8 semanas) más tope y piso de variación; no anunciar a más de un mes | A 33% anual, 10 semanas = 6 pp de desvío; en 2023-24, 15 a 30 pp en el cruce [E] | Retrospectiva sobre diciembre 2023 |
| 8 | Fuentes concentradas y cortables | GRAVE | Cambia metodología, cobra o cierra una red → la serie tiene un quiebre → sin revisión retroactiva el quiebre queda fijo | Varias fuentes con contrato de replicación y regla de empalme por superposición de 3 meses | Quiebre 2 a 10% de nivel [E] | Contratos con al menos tres procesadoras; dato de cada una por separado |
| 9 | Fuentes del Estado | GRAVE | El efectivo en circulación lo emite el deudor; la recaudación depende de alícuotas, moratorias, blanqueos y de que el impuesto a los débitos y créditos exista (hay intención pública de eliminarlo) → control cruzado ciego | Excluir el efectivo como componente; usar recaudación solo como alarma, no como valor | Efectivo: ±3 a 5 pp [E] | Historia de alícuotas 2017-2026 |
| 10 | Manipulación con operaciones ficticias | GRAVE | Mover 1% cuesta 1,2% del 1% movido si ambas cuentas pagan el impuesto: 0,012% del total anual. Beneficio: 1% de lo indexado. Relación beneficio/costo de 4 a 8 a 1 [E], infinito con exenciones o billeteras | Cuentas pagadoras secretas y rotantes; recortar extremos por cuenta; excluir P2P | Ver cálculo abajo | Prueba de ataque con 1% de cuentas falsas |
| 11 | Manipulación por el Estado y dueños de datos | GRAVE | El Estado mueve el calendario de pagos a proveedores y transferencias a provincias (25 a 30% del PIB, lumpy) a costo cero → mueve ±2 a 3% la semana → el mayor deudor del país influye en su propia deuda | Excluir pagos del Estado; ponderar por comercio con tope | ±2 a 3% por semana [E] | Calendario histórico de pagos del Tesoro |
| 12 | Plutocracia del gasto | GRAVE | El gasto está concentrado: el decil superior concentra cerca de un tercio [E]; paga más con tarjeta → la Vara sigue el gasto de los ricos, que se mueve con el dólar y el crédito, no el de la masa de asalariados | Medir gasto por cuenta (promedio simple) con recorte de extremos y no gasto total | 2 a 5 pp [E] | Distribución del gasto por cuenta en datos de procesadoras |
| 13 | Población | MANEJABLE | Proyección vs censo: en 2022 el censo dio cerca de 2,7% menos que la proyección [M] → salto al reemplazar | Denominador con trayectoria fijada por regla ex ante | 0,3 a 0,6 por año; salto único de 2 a 3 | Censo 2022 vs proyección |
| 14 | Éxito: contratos masivos | FATAL político | Millones dependen del número → incentivo creciente a torcerlo (ataque 10) → litigio sobre cada quiebre (cupones PBI) → el juez o el Congreso reescriben la unidad | Fondo de compensación, corrección hacia adelante, auditoría de la fuente | — | Antecedentes (sección k) |

## Desarrollo de los cinco más graves

**1. Se mide lo que no corresponde (ataque 1) y la lógica del diseño lo contradice.** La idea es «misma parte de lo que el país gasta». Eso es consumo final (o, en el límite, producto o ingreso nominal). La redacción de la sección 3 («todo lo que se paga, por cualquier medio») es la ecuación de intercambio, MV, no PY: incluye compras de dólares por transferencia, rolleo de plazos fijos, compraventa de inmuebles, insumos entre empresas y sueldos que pasan por varias cuentas. En nivel eso es entre 3 y 15 veces el consumo [E]; en variación, el componente financiero se mueve 20 a 40% por mes y el consumo 2 a 5% [E]. ¿Y después qué? (1) En una corrida cambiaria la Vara sube; (2) los acreedores en Varas cobran más y las empresas, con ventas reales en caída, despiden o dejan de pagar; (3) los contratos se renegocian a mano y la unidad queda desacreditada con el primer episodio. Es el signo equivocado en el momento más importante. El arreglo cuesta poco y es mi definición operativa: consumo final en comercios.

**2. Reflexividad (ataque 2).** El documento dice que el salario no puede definir la unidad por circular, pero que el gasto no tiene ese problema porque lo determinan cantidad de dinero y velocidad. Es falso para el mundo que el propio diseño busca: si sueldos, alquileres, cuotas y jubilaciones (60 a 80% del ingreso nacional) se pactan en Varas, el gasto de mañana depende de lo que la Vara de hoy puso en esos ingresos. Con propensión a gastar el ingreso cercana a 0,9 y 50 a 80% del ingreso indexado, la ganancia del lazo es de 0,45 a 0,7 y el multiplicador de cualquier shock de 1,8 a 3,3 [E]. ¿Y después qué? (1) Un shock de velocidad o de tipo de cambio se amplifica y llega a todos los contratos; (2) las empresas, sabiendo que el sueldo sube con el gasto, suben precios antes (el costo de pasarlo es cero); (3) el nivel nominal pasa a ser casi un paseo aleatorio, con inflación que depende de las expectativas sobre la propia Vara: la «inflación de arrastre» de Brasil con otro nombre. Éxito: cuanto más contratos, peor. Es el único ataque que creo FATAL para la premisa teórica; el arreglo (ajustar 50% del contrato, pasaje máximo por período) la vuelve GRAVE pero a costa de la promesa de «misma parte».

**3. Deriva, informalidad y dólar sin revisión (ataques 3 a 5).** Si el numerador es lo que ven las redes, crece con la digitalización: si el canal pasa de 50 a 54% del consumo en un año, el medido crece 8% más que el real [E]. Un panel de cuentas estables saca el ingreso de nuevos usuarios, pero no la intensificación dentro del panel (la misma persona paga más con QR). El efectivo en circulación no arregla nada: es un stock que sirve también para atesorar, y su velocidad no se observa. Residual: 2 a 4 pp por año [E]. En crisis la deriva cambia de signo: en 2001 el corralito empujó al canal electrónico (la Vara sube); en el pánico de 2019 o de 2023 la gente retira efectivo y compra billete (la Vara baja de más). ¿Y después qué? (1) Con una corrección prospectiva anual contra cuentas nacionales el error queda en ±3 pp; (2) pero cuentas nacionales ya es lo que el INDEC mide con rezago y revisión: la Vara pasa a depender de ellas; (3) si no se corrige, 5 pp por año son 63% a diez años y la deriva se vuelve el principal reparto de riqueza entre deudores y acreedores. Doble efecto con el dólar: si el contrato se paga en dólares, su valor es Vara en pesos dividida por el tipo de cambio; en una devaluación con huida a billete, cae por las dos vías.

**4. Rezago y suavizado (ataque 7).** El cuadro de la sección 2 dice que cuando el Estado deja de emitir la Vara «deja de subir ese mismo mes». Con un promedio de 13 semanas y datos con una a dos semanas de demora, el rezago medio es de 8 a 10 semanas, más 2 a 4 por el anuncio por adelantado: 10 a 13 semanas, unos 2,5 meses [E]. A 33% anual (2,4% mensual) eso es 6 pp de desvío en estado estable. En un salto, como diciembre de 2023 (25% mensual de inflación y luego 20% y 13%), los contratos pierden 30% de poder de compra en la subida y ganan de más al bajar. ¿Y después qué? (1) Los sueldos siguen subiendo después de estabilizar: arrastre; (2) las empresas lo anticipan y suben precios; (3) el ancla antiinflacionaria que prometía la unidad falla justo cuando hacía falta. No hay arreglo gratuito: cortar el promedio a 6 semanas baja el rezago a 6 a 8 pero sube el ruido a ±1,5 pp mensual [E].

**5. Manipulación y dueños de datos (ataques 8 a 11).** El costo de torcer: mover 1% el total cuesta 1,2% del 1% movido (alícuota general de 0,6% por débito y por crédito [S]) si ambos lados pagan el impuesto. Con total anual de gasto medido T y contratos indexados F (0,5 del PIB), el beneficio anual es 0,01F y el costo 0,00012T; relación 83 F/T, de 4 a 8 a 1 si T es de 5 a 10 veces el PIB [E]. Eso para quien juega con plata propia. Para el Estado, la tasa es un traspaso a sí mismo, las cuentas del Tesoro están exentas [M] y, además, puede mover calendario de pagos sin costo. Los dueños de los datos (billeteras, procesadoras) pueden empujar canal con cashback: es un instrumento legal para mover la serie. ¿Y después qué? (1) El atacante corre el beneficio contra el costo y entra al mercado de la distorsión; (2) los contratos en sentido contrario compran protección o dejan la Vara; (3) la unidad queda para quien puede torcerla. El arreglo (cuentas pagadoras secretas y rotantes, recorte de extremos, exclusión del Estado y de P2P) sube el costo a un orden de magnitud mayor sin llegar al de un precio de góndola.

## Punto 6: ¿qué pasó con los graves del informe anterior?

| Informe anterior (A#) | Esta forma | Dónde |
|---|---|---|
| A1 error sin revisión = transferencia | IGUAL, peor: no hay referencia externa «verdadera» | Sin benchmark, el error es indistinguible de la unidad |
| A2 sustitución y lista fija | RESUELVE | No hay lista ni calidad |
| A3 deriva de alta frecuencia | MUDA | De promociones a digitalización (ataque 3) |
| A4 alquiler circular | MUDA | De alquiler en la canasta a todos los ingresos en el gasto (ataque 2), más grave |
| A5 tres productores y mediana | IGUAL | Dos a tres redes y la mediana vuelve |
| A6 rezago | IGUAL, peor | 10 a 13 semanas (ataque 7) |
| A7 circularidad con el dólar | RESUELVE | No hay canje; pero ver ataque 5 (dólar en la conversión) |
| A8 datos ficticios | MUDA | Compras ficticias → transferencias ficticias, más baratas |
| A9 formadores de precios | MUDA | A los dueños de datos y al Estado |
| A10 Estado | IGUAL, peor | Controla efectivo, recaudación y calendario |
| A11 representatividad | MUDA | De canasta a plutocracia del gasto |
| A13 éxito | IGUAL | |

## Comparación con un índice de 30 a 60 bienes (punto j)

Un índice de pocos bienes está más cerca de ser medible y menos de ser torcible: error anual contra el IPC pleno ±1 a 2 pp [E], cuesta mover 10 a 20 precios en cadenas concentradas, y hay un benchmark claro (INDEC, CABA). La Vara tiene error contra el consumo nominal de cuentas nacionales de ±4 a 8 pp en calma y de ±15 a 30 pp en crisis [E], su manipulación es más barata (impuesto y exenciones, calendario del Estado) y no hay benchmark en la semana. Lo que gana: sin sesgo de sustitución ni de calidad y sin canasta que discutir.

## Antecedentes (punto k)

- Cupones atados al PBI de la Argentina: litigio por la revisión del producto de 2013 [M] (juicio en Londres, ~US$1.300 millones, 2023-24 [M]). Es el caso exacto: un agregado revisado dispara plata.
- Unidad Reajustable de Uruguay: atada a salarios con rezago de meses; protege al deudor y desplaza el riesgo al acreedor (BHU) [M].
- Movilidad jubilatoria 2020 (Ley 27.609 [M]): 50% recaudación por beneficiario, 50% salarios, trimestral. Sufrió rezago frente a la inflación, distorsión por medidas fiscales y fue reemplazada [M]. Es lo más parecido a la Vara en la Argentina.
- UPAC de Colombia, declarada inconstitucional en 1999 [M]: ajuste ligado a la tasa de interés, no al ingreso del deudor.
- UVA hipotecario 2018: el CER corrió 47% y los ingresos 26 a 30%; se pasó al CVS, es decir a salarios [M].

## Mi mejor definición operativa

**Gasto de consumo por cuenta activa, con panel secreto y encadenado, valor mensual no anunciado a más de un mes.**

1. **Numerador:** pagos con tarjeta de débito y crédito, QR y transferencias a comercios de CUIT de consumo final. Se excluyen P2P, B2B, financieras, divisas, inmuebles y pagos del Estado.
2. **Panel:** cuentas de personas humanas con 24 meses de antigüedad y actividad mínima, sorteadas y secretas (compromiso con hash publicado); renovación de un doceavo por mes empalmada por superposición.
3. **Promedio:** por cuenta, con recorte de extremos al 99,5%; media de 6 a 8 semanas cerradas.
4. **Estacionalidad:** factores de calendario con feriados móviles, fijados una vez al año.
5. **Valor:** un escalón por mes, calculado con datos hasta cuatro semanas antes; nunca por adelantado más de un mes.
6. **Ancla:** cada trimestre se compara la variación del panel con el consumo privado nominal per cápita de cuentas nacionales; la diferencia se corrige hacia adelante en los cuatro trimestres siguientes, con tope de ±3 pp por año.
7. **Fuentes:** al menos tres procesadoras con contrato de replicación; el efectivo y la recaudación solo como alarma.
8. **Pasaje:** los contratos ajustan 50% por la Vara; el resto por un índice de precios de núcleo.
9. **Denominador:** trayectoria de población fijada ex ante.

Error residual esperado: ±3 a 4 pp por año [E]. Si no se acepta el punto 8 ni el 6, no hay definición que yo firme, y usaría el CVS o el RIPTE mezclado con un núcleo de precios, como propuso mi colega.

## Las tres cosas que me harían cambiar de opinión

1. Una retrospectiva 2017-2026 del panel contra cuentas nacionales con error anual menor a 3 pp y signo correcto en agosto de 2019, 2020 y diciembre de 2023.
2. Una simulación del lazo de reflexividad con ganancia menor a 0,4 con adopción plena, o un amortiguador demostrado.
3. Contratos con al menos tres redes de pago, con réplica independiente y empalme acordado, firmados antes del primer contrato en Varas.

## Lo más sólido

Los pagos con tarjeta y QR a comercios son el dato de consumo de mayor frecuencia y menor rezago que existe en el país, y no hay que elegir una canasta.
