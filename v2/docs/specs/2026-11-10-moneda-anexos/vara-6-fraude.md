# Vara 6 — Fraude, manipulación del dato y seguridad operativa

Marcas: [S] cierto, [E] estimado, [M] memoria sin verificar. Escala: PBI 2026 ≈ $1,1e15 (superávit primario 2025 de $11,77 billones = 1,4% [S, prensa], más 33% de inflación) ≈ US$ 700 mil millones a ~$1.500 [E]. Gasto bruto medido G ≈ $1e15/año. Suavizado supuesto: 8 semanas.

## Cuatro hallazgos que ordenan todo

1. **«Fórmula que cualquiera puede repetir» es falso donde importa.** Se repite la fórmula, no los insumos. Los espejos usan los mismos datos de las mismas redes: repiten, no auditan.
2. **El cruce con impuestos no es independiente.** El impuesto a débitos y créditos (0,6% por lado) grava los mismos flujos de cuentas que miden las redes. Un pago ficticio entre titulares distintos genera recaudación real: el control lo confirma. Solo ve lo que no paga (cuentas propias, exentas).
3. **Asimetría.** Inflar cuesta 1,2% por vuelta. Deprimir paga: sacar volumen de la red ahorra ese 1,2%.
4. **Perillas escondidas:** población proyectada (±1% de revisión = ±1% de Vara), tipo de cambio de conversión de pagos en dólares (brecha mayorista-techo ~26% [S, prensa]) y qué es «cuenta propia».

## Tabla de ataques

| # | Ataque (paso) | Costo / ganancia / detección | Clase | Cadena (golpe → detección → después) | Control barato | Punto nuevo |
|---|---|---|---|---|---|---|
| V1 | Estado deprime sin tocar el número (4-6) | ~0 / US$ 1-1,5 mil millones por 1% anual / casi nula | **FATAL** | Desarrollo | Empalme por tercero y aviso de 90 días | El que empalma fija el nivel |
| V2 | Valor falso un viernes (1-6) | US$ 1 mil / 1-3% sobre todo lo atado / el lunes | **FATAL** | Desarrollo | 2 de 3 firmas en hardware; cómputo fuera de la web | Llaves perdidas o coludidas |
| V3 | Anillos de pagos entre titulares (3-6) | US$ 4-12 M por 1% / hasta US$ 300 M / media | GRAVE | Desarrollo | Descartar flujos circulares por grafo | Marca al que paga siempre al mismo proveedor |
| V4 | Redes torcen, cobran, callan (2-6) | Ya pagado / ver abajo / baja | GRAVE | Desarrollo | Contrato con penalidad, cuarta fuente (BCRA/Coelsa) | Sala limpia = otro control |
| V5 | Insider usa el dato antes (1-6) | 0 / US$ 0,5-1 M por señal / nula | GRAVE | Desarrollo | Embargo y registro de accesos | La lista es blanco de soborno |
| V6 | Consorcio: soborno, chantaje, error (1-6) | US$ 1-30 M / US$ 300 M al año / baja | GRAVE | Desarrollo | Parámetros congelados, recálculo ciego, rotación sorteada | Los equipos ciegos comparten dato |
| V7 | Pasar a dólares, cripto, efectivo (3-6) | Negativo / deudores / nula | GRAVE | Empleador paga parte en USDT → la red ve menos → la Vara cae en la crisis, cuando más se usa de ancla | Factor de dolarización publicado | Factor = discrecionalidad |
| V8 | Cuentas propias: ruido gratis en la serie de redes (2-4) | ~0 / +1% en la serie / solo el cruce con impuestos | MANEJABLE | Titular mueve entre sus CVU; sube la serie sin recaudación | Descartar mismo CUIT; alarma si divergen >0,3% | Define «mismo titular» |
| V9 | Adelantar/atrasar pagos con la trayectoria (3-6) | ~0 / 0,3-1% por trimestre del stock / nula | MANEJABLE | Ver (e) | Fecha de valor fija por contrato | Cierres de mes con filas |
| V10 | Estafas con la marca (1-5) | US$ 100 / lo que junten / media | GRAVE | Sin producto igual aparecen (abajo) | Marca registrada, sello firmado, aviso | El verificador es blanco de phishing |
| V11 | Reidentificación y cuota de mercado (2-5) | 0 / ventas de un rival / nula | MANEJABLE | Ver (i) | Solo total nacional | — |
| V12 | Error de insumo (doble conteo B2B, cambio de pantalla de una red) (1-6) | 0 / 1,5% mal ajustado / media | MANEJABLE | Una billetera cuenta rescates de FCI como pago: +1,5% | Salto máximo semanal; revisión ciega antes de ser firme | «Provisorio» que nadie respeta |

## (a) Quién gana moviendo el número (paso 6, por 1% al año, [E])

| Actor | Posición | Ganancia |
|---|---|---|
| Estado | Bajo | Pensiones y salarios en Varas ~US$ 90 mil M → 0,9 mil M; deuda en Varas 50 mil M → 0,5 mil M (una vez) |
| Grandes empleadores | Bajo | Nómina US$ 150 mil M; 20% grandes, 30% atada → ~90 M agregado; US$ 0,1-5 M por firma |
| Sindicatos | Alto (afiliados) | 30% de la nómina atada → US$ 450 M a afiliados; cuota ~10 M |
| Propietarios y acreedores | Alto | Alquileres US$ 4-8 mil M → 40-80 M |
| Bancos descalzados | Según lado | Préstamos ~US$ 80 mil M (12,3% PBI [S, prensa]); 10% en Varas, 20% descalzado → ~16 M: poco |
| Fondos con títulos | Alto | Cartera US$ 10 mil M → 100 M |

El Estado es el mayor interesado en el número bajo y el único que controla alícuotas, calendario, población y metodología del efectivo.

## (b) Cuenta del inflado y del desinflado

**Inflar 1% el promedio de 8 semanas:** volumen ficticio = 1% × 8/52 × G ≈ $1,5 billones (≈ US$ 1.000 M). Impuesto 6‰ + 6‰ = 1,2% → $1,8e10 ≈ **US$ 12 M** (transferencias entre billeteras sin comisión). Capital inmovilizado: 20 cuentas × 56 vueltas diarias ≈ US$ 18 M; con vueltas automáticas, mucho menos. Si el impuesto es computable a cuenta de Ganancias/IVA para empresas inscriptas [M, verificar], el costo neto es US$ 4-12 M.
**Ganancia:** la subida queda fijada en cada contrato que ajusta en la ventana. Equilibrio: S ≥ US$ 1.200 M atados. A 10% de adopción (~US$ 15 mil M) rinde 12 veces; en el paso 6 (US$ 30 mil M) rinde **25 veces**; antes del paso 4 (S ≈ US$ 0,5 mil M) no rinde.
**Deprimir 1%:** sacar los mismos $1,5 billones a efectivo, dólares o cuentas propias ahorra 1,2% = **+US$ 12 M**: costo negativo. Límite: los grandes no pueden pasar a efectivo; comercios chicos e informales (45% de los ocupados [S, prensa]) sí. Por decreto: +0,1 pp de alícuota con elasticidad supuesta 5-10% del volumen por pp [M] → −0,5 a −1% medido, y el Estado recauda.

## Desarrollo de los cinco más graves

### V1 — El Estado sin tocar el número (FATAL)

**Quién y con qué:** Economía y BCRA con herramientas ordinarias. **Palancas [E]:** alícuota (±0,5-1% por 0,1 pp); calendario de pagos (aguinaldo ≈ 1/12 de la nómina formal ≈ US$ 12 mil M; correrlo una semana fuera de la ventana mueve 1-3%, y los factores estacionales son fijos); feriados bancarios y límites a extracciones; redefinir «cuenta propia» (±0,5-2%); qué cuenta como efectivo en circulación (±0,3-1%); población proyectada (±0,5-1%); tipo de cambio de conversión.
**Cadena.** (1) Un decreto defendible por otra razón. (2) Nadie lo asocia: el consorcio «empalma» con una nota técnica, los espejos usan el mismo dato, y sindicatos y propietarios no distinguen economía de decreto. (3) Se repite cada año; el nivel «oficial» se va despegando de la economía y la confianza se erosiona como con el INDEC de 2007, pero sin funcionario al que denunciar. **Control:** tabla pública de eventos que alteran la medición, con empalme por tercero y 90 días de aviso. **Punto nuevo:** quien empalma decide el nivel.

### V2 — La llave: valor falso un viernes a la noche (FATAL)

**Quién y con qué:** (a) phishing o recuperación de la cuenta Google de un administrador (ingreso con cuenta de tercero); (b) token de GitHub/Vercel o dependencia comprometida: un commit a `main` despliega solo; (c) una prueba local que escribe en producción y pisa la serie; (d) el administrador de la lista.
**Cadena.** (1) 23:00: se publica el valor de la semana t+4, 3% más bajo; por ser anunciado y «no corregible hacia atrás», queda firme. (2) El lunes alguien nota la diferencia; los espejos, con los mismos datos, no la ven. Si se corrige, se rompe la promesa central; si no, hay ~US$ 900 M (3% de ~30 mil M) mal asignados. (3) El atacante cobra con una posición previa o destruye la credibilidad; un error honesto da el mismo resultado.
**Controles que valen:** valor firmado por 2 de 3 llaves de hardware (una fuera del proyecto, una fuera del país); cómputo en infraestructura separada de la web; dos implementaciones independientes deben coincidir; 48 h entre anuncio y obligatoriedad; base de pruebas separada. **Teatro:** «fórmula pública» sin datos públicos, «responsable con nombre» y «fondo para compensar» sin monto fondeado, auditoría anual, alertas sin autoridad para frenar. **Punto nuevo:** llaves perdidas o coludidas; escribir antes qué pasa si dos de tres no responden.

### V3 — Anillos de pagos y el éxito (GRAVE)

Un grupo con 20 SAS y billeteras arma el anillo de (b). **Cadena.** (1) Lo ejecuta en las 8 semanas previas al ajuste de alquileres y cuotas. (2) Detectarlo requiere el grafo de pagos, que ninguna red comparte; el cruce con recaudación lo confirma (paga impuesto); solo un periodista que compare con consumo físico (electricidad, supermercados) lo nota, con meses de rezago. (3) Repite; al descubrirse cae la reputación del número entero: «la Vara se compra», y pierden los honestos. **Con 10 veces más contratos:** rinde 10 veces más, aparece una industria («servicio de ajuste») y el soborno a la red pasa a ser más rentable que el anillo. **Control:** descartar flujos que vuelven al origen en ≤ 5 saltos y contar compradores únicos.

### V4 y V5 — Dueños de datos y el que sabe antes (GRAVE)

Hay 779 millones de transferencias inmediatas y 118 millones de pagos QR al mes [S, prensa], concentrados en pocos actores. **Qué pueden:** torcer sin mentir (una promoción o contar rescates de fondos como pago mueve su volumen 1-3%); cobrar por el acceso; dejar de informar (la serie baja hasta recalibrar); usar el dato antes. **Cadena.** (1) Un empleado vende el dato semanal a un fondo (US$ 100-500 mil por año); el gasto de hoy fija la Vara de 4-8 semanas y anticipa inflación: opera CER contra tasa fija o futuros. (2) No hay norma que lo prohíba y nadie lo detecta. (3) Gana 1-2% sobre US$ 50 M ≈ US$ 0,5-1 M por señal; si la red se retira, el proyecto queda sin insumo. **Control:** contrato con penalidad, cuarta fuente, embargo del dato y registro de accesos.

### V6 — El consorcio (GRAVE)

Con US$ 30 mil M atados, 1% = US$ 300 M al año. Un soborno del 10% de la ganancia a quien decide el recorte de atípicos, el factor estacional o la imputación de faltantes vale **US$ 30 M por punto**, contra un sueldo de US$ 60-100 mil: ratio 300 a 1. **Cadena.** (1) Cambia un umbral, 0,5-1%, defendible técnicamente. (2) Solo un recálculo ciego lo detecta. (3) El sobornador vuelve cada trimestre y el consorcio queda con un chantaje permanente. **Control:** parámetros congelados 12 meses, recálculo ciego por dos equipos, rotación sorteada y registro de cambios.

## Breves

- **(e) Calendario:** la trayectoria anunciada es un forward. Si la Vara sube 0,44% semanal (1,9% mensual [S]) y la tasa en pesos es ~0,33% semanal (17% TNA [S]), el deudor paga antes y el acreedor cobra tarde; 20.000 contratos de US$ 500 mensuales, adelantar 2 semanas, ≈ US$ 90 mil al mes. El mercado lo nivela salvo en giros, donde el rezago de 8 semanas da 1-2% al informado.
- **(h) Estafas:** aparecen aunque no haya nada que comprar. La gente consulta el valor cada semana (se compra el dominio, y «valor falso + CBU falso» por WhatsApp contra un alquiler), y «ahorro en Varas» antes del paso 5 es por definición falso. Un argentino de cada cinco usa cripto [S, prensa].
- **(i) Privacidad:** el total nacional semanal no reidentifica a nadie. Los desgloses sí: la cuota semanal de cada red revela ventas a los competidores, y una celda provincial por rubro con menos de ~20 comercios revela a uno (resta de dos publicaciones). Publicar solo el total.

## (j) Comparación con un índice de 30-60 bienes

| | Índice de precios | Vara |
|---|---|---|
| Inflar 1% (externo) | ~500 precios falsos en ítems de peso alto: US$ 5-20 mil [E, hostil-6] | US$ 4-12 M |
| Deprimir 1% (externo) | US$ 5-20 mil | ~0 o negativo |
| Desde el Estado | Instruir al organismo (INDEC 2007) | Cinco palancas administrativas sin instrucción visible |
| Detectabilidad | Cualquiera ve el precio de la leche | Nadie ve el insumo |
| Ganancia/costo con US$ 30 mil M | 300 M / 20 mil = 15.000 | 300 M / 12 M = 25 |

Para el externo que quiere **subir**, la Vara es 400-1.000 veces más cara de torcer. Para quien quiere **bajar**, y para el Estado, es más barata y menos detectable. El índice falla por puntos baratos; la Vara, por una perilla que casi nadie puede mirar.

## Punto 6: FATAL y GRAVE del informe anterior

| Ataque anterior | Esta forma |
|---|---|
| A1 casa-Ponzi (FATAL) | RESUELVE (no hay casas ni reservas); sobrevive como estafa de marca |
| A2 vales falsos | RESUELVE |
| A3 caída de la Cámara | MUDA: el punto único pasa a ser insumo y cómputo; una caída solo retrasa un valor ya anunciado |
| A4 envenenamiento del índice | MUDA: tickets baratos → anillos más caros y deprimir gratis; peor con el Estado como deudor |
| A5 llave (FATAL) | IGUAL y más grave: el valor obliga a más contratos y es firme por adelantado |
| A6 corrida y compra de saldos | RESUELVE |
| A7 compensación fantasma | MUDA: el anillo ya no saca crédito, infla la medición |
| A8 reidentificación | MUDA a menos: sin tickets ni fotos; quedan los desgloses |
| A10 estafas de marca | IGUAL |
| A11 lavado (FATAL) | RESUELVE casi todo (sin canje); un anillo reusa la mecánica |
| A12 expulsión injusta | RESUELVE |
| A14 chantaje a productores | MUDA al consorcio y a las redes |

## Controles ANTES de cada paso

- **Paso 1:** cómputo fuera de la plataforma web; valor firmado 2 de 3 en hardware; base de pruebas separada; despliegue con revisión de otra persona; cuentas con llave física; marca y dominio registrados; aviso «no hay nada que comprar»; protocolo de error y de qué hacer con un valor ya anunciado; parámetros congelados.
- **Paso 2:** contratos con tres redes más BCRA, con penalidad y aviso de 90 días ante cambio de definición de «pago»; tabla pública de eventos de medición; sala limpia, embargo y registro de accesos; solo total nacional; salto máximo semanal.
- **Paso 3:** detección de anillos por grafo; alarma redes/recaudación; fecha de valor fija por contrato; recálculo ciego por dos equipos.
- **Paso 4 (normas):** empalme por tercero ante cambios de alícuota, calendario de pagos, cuenta propia, población o efectivo. Sin esto la mayoría simple vuelve al Estado parte y juez.
- **Paso 5:** solo entidades con licencia; sanción a quien venda «Varas»; monitoreo de estafas.
- **Paso 6:** organismo autónomo con presupuesto fijado por ley y rotación sorteada; factor de dolarización publicado; derecho a recálculo ciego; deuda pública en Varas solo tras dos años de serie limpia.

## Tres cosas que me harían cambiar de opinión

1. Al menos dos fuentes verdaderamente independientes del circuito redes+impuestos (por ejemplo consumo físico), con costo de torcerlas medido por un equipo rojo pago.
2. Contrato público con las redes que prohíba cambiar la definición de «pago» sin 90 días de aviso, más empalme por tercero ante cada cambio estatal.
3. Un piloto de 12 meses con valor firmado por tres partes y dos implementaciones independientes donde un ataque real al cómputo y a las cuentas de administración fracase.

**Lo más sólido:** sin moneda, reservas ni saldos a la vista desaparecen la corrida, la casa-Ponzi, la caída de la Cámara y el lavado por canje.
