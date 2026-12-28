# Digesto de medición, datos y perímetro para el Tablero

Fuentes: carpeta `2026-11-10-moneda-anexos/` (abreviada «anexos/») y las dos síntesis en `v2/docs/specs/`. Dos archivos fuera de la lista pedida aportan lo que se pidió en C y en E: `regla-6-fraude.md` (catálogo de vías) y `panel4-6-fraude.md`; van marcados «(fuera de lista)». Las marcas `[V] [L] [P] [E] [S]` son las de cada fuente; `[M]` es memoria sin verificar de un revisor. No uso el error sobre el art. 30, ni el del DNU 70/2023 sobre los arts. 7 y 10, ni la «circularidad» de la canasta (hostil-3 A7) como hallazgo de medición.

## A. Qué datos existen

| Fuente | Qué es / quién / frecuencia / rezago | Revisión | Acceso | Uso en el Tablero |
|---|---|---|---|---|
| IPC nacional (INDEC) | Mensual, rezago ~2 semanas (panel4-3, tabla h). Septiembre 2026 salió el 13/10: 1,9% mensual, 33,4% interanual (contexto-2026 §1, [prensa]). Octubre sale el 12/11 | «No se revisa»; error de nivel por canasta de 1 a 3% acumulado en años [E] (regla-3, comparación con meta de inflación) | Datos abiertos con series, ponderadores y metodología (herramientas-externas A2). Sin microdatos de precios individuales [M] (A2; hostil-3, datos de partida) | Medir por sí mismo, total y sin regulados |
| Categorías del IPC | Regulados ~20% [M] (panel4-3 A1) / ~20% [E] (hostil-4 nudo 3) / 20-25% [E] (panel4-6-fraude, fuera de lista). Vivienda 10 a 15% [E] (hostil-3, desarrollo 3). Ningún archivo da el peso de núcleo ni de estacionales; hostil-3 trata frescos y estacionales como ruido y los saca de su núcleo | — | — | Base del índice sin regulados |
| Canasta | Ponderadores 2004/05; cambio a la ENGHo 2017/18 anunciado en octubre de 2025 y postergado tras la renuncia del titular (2/2/2026) (panel4-3 «verificado»; contexto-2026 §14); Economía evaluó archivarlo y hacer una encuesta nueva (panel4-3). Argumento oficial: las tarifas están aplanadas y pesarían más (panel4-3) | Equilibra: 32,1% para 2025 con la canasta nueva, 0,6 pp sobre lo oficial; otro informe, hasta +16% para 2024 [E, M] (panel4-3 A1) | — | Fecha del empalme como hecho sí/no |
| IPC-CABA | Metodología propia (herramientas A3 [V]); datos abiertos de la Ciudad [M] | — | Portal de datos abiertos [M] | Contraste. Hostil-3 A11 pide índices por quintil del IPC-CABA frente al nacional |
| Provinciales | Córdoba actualiza su IPC para alinearlo con INDEC y CABA [V]. Santa Fe (IPEC), Mendoza (DEIE), San Luis: sin datos 2026 hallados [M] (herramientas A3) | — | — | Contraste. camino-corto §4.1 propone la mediana de CABA, Córdoba, San Luis y uno académico |
| Privados/online | Consultoras, observatorios, PriceStats/Alphacast [M], sin verificar (herramientas A3). Prisma y Payway, trimestrales [S] (vara-datos A7) | — | Licencias variables | Contraste, no insumo (herramientas A3) |
| SEPA / Precios Claros | Precios diarios de supermercados grandes; ~12 millones de precios y ~3.600 sucursales (prensa 2024) (herramientas A1 [V parcial]) | — | CSV/XLS/JSON en datos.gob.ar; vigencia en 2026 sin confirmar | Contraste; solo grandes cadenas y precio de góndola |
| Salarios | RIPTE: SIPA, solo trabajadores con 13 meses o más (regla-3, «verificado»); se revisa al alza [E]. Índice de salarios INDEC: componente no registrado con 5 a 6 meses de atraso [S] (regla-3). Mediana SIPA: mensual, 2 a 3 meses, sin microdatos, solo RIPTE agregado (panel4-3, tabla h). Cobertura SIPA ~55% | Ver celda | — | Contexto; no es objeto de medición propia |
| Gasto primario / resultado fiscal | Mensual, ~2 semanas (septiembre salió el 16/10) (panel4-3 tabla h). Acumulado enero-septiembre 2026: primario ≈1,2% del PBI, financiero ≈0,3% (contexto-2026 §3 [prensa]) | Caja vs devengado: «a medias» auditable | Partidas publicadas | Medir por sí mismo |
| Recaudación | ARCA mensual, primeros días del mes siguiente [M]; coparticipación diaria de la DNAP [S], detalle diario público sin confirmar (vara-datos A3). Impuesto a créditos y débitos con exenciones nuevas (Decreto 475/2026, RG 5869/2026 [S]) | — | — | Solo alarma o proxy, no gasto (vara-3 ataque 9) |
| Balance del BCRA | Semanal con «Cuentas Analíticas»: títulos públicos en cartera propia a valor de mercado, adelantos transitorios aparte (panel4-3 «verificado»). Rezago «días» [M]. Series diarias de base y pasivos desde 2003 en Series.xlsm, API, TXT, XLS (vara-datos A2 [V]) | — | Catálogo de datos y api.bcra.gob.ar; id exacto de billetes en poder del público sin confirmar | Medir por sí mismo (parcial) |
| Series monetarias | Base proyectada de 4,2% a 4,8% del PBI a fin de 2026 [prensa]; dato efectivo y pasivos remunerados «no encontrado» (contexto-2026 §4) | — | — | — |
| Bancos públicos | Balances mensuales o trimestrales, rezago de 1 a 3 meses [M] (panel4-3, tabla h); la tenencia de bonos mezcla cartera y deuda | — | — | Insumo del perímetro |
| FGS (cartera ANSES) | Composición trimestral con meses de rezago; el informe mensual da solo el total (panel4-3 «verificado», pedido de informes 0747-D-2025) | — | — | Insumo del perímetro |
| Deuda pública por tenedor | Deuda del Tesoro con el BCRA: Hacienda, todos los meses (panel4-3 desarrollo 2). Stock CER, UVA y FCI: «no encontrado» (contexto-2026 §10). Tenencia del FGS y del Banco Nación: ningún archivo da la fuente (panel4-2 P6 la pide como evidencia) | — | — | Insumo del perímetro |
| PIB corriente / EMAE | PIB trimestral, ~79 días (17/9/2026 para el 2.º trimestre, «verificado», regla-3). EMAE: real, a precios de 2004, 50 a 60 días | PIB: 1 a 3% de nivel, hasta 5% con revisión anual [E] (regla-3 #1). EMAE desestacionalizado revisado; se concilia con el PIB al cerrar el trimestre (panel4-3, verificado) | — | Poco útil: no hay gasto nominal mensual oficial (vara-datos A4) |
| Pagos | BCRA, Informe de Pagos Minoristas, mensual, PDF con series. Agosto 2026: 779 millones de transferencias inmediatas (+20,3%), QR 118 millones (+65,6%) (contexto-2026 §8). Sin dato abierto semanal ni diario (vara-datos A1) | — | — | No para el Tablero actual |
| Otros | Proyecciones de población; el censo 2022 dio ~2,7% menos que la proyección [M] (vara-3 ataque 13). QR de comprobantes ARCA: trae total, no ítems [M] (herramientas A4). API de Series de Tiempo de datos.gob.ar, tope de 20 series por consulta [V débil] (herramientas H) | — | — | — |

## B. Qué mide un tercero y qué solo repite

- **panel4-3, «punto h»:** sin microdatos, el Tablero mide de verdad el IPC (se contrasta con góndola, aunque no se ven ponderadores), el gasto primario (partidas publicadas) y parte del balance del BCRA. «Todo lo demás solo lo repite del propio Estado.» El balance del BCRA es auditable «a medias»: falta el precio de venta de dólares y los pases por contraparte. Los bancos públicos y el FGS, no.
- **hostil-4, §8:** misma lista (índice total y sin regulados, gasto primario, balance semanal), y lo demás «tiene que decirlo» como repetido.
- **regla-3, ataque 4:** una subestimación se detecta solo con una diferencia sostenida mayor a 2% entre fuentes (IVA, masa salarial SIPA, pagos electrónicos), «no lo ve un ciudadano con un índice». Las tres son del mismo Estado; hace falta una con control no estatal, como cámaras de pago privadas. Un ciudadano no verifica un PIB como un precio de góndola.
- **vara-datos, §A y lección 5:** BCRA, ARCA, INDEC y DNAP son organismos estatales, y los privados dependen del BCRA como regulador. Con datos públicos hoy, un valor semanal no es verificable por terceros: lo público es mensual y lo diario es interno.
- **herramientas-externas, A2 y trampa 2:** el INDEC publica índices por región y capítulo, no precios por producto; una canasta propia solo puede compararse con el IPC. SEPA es «un tubo estatal» sin garantía de continuidad, y mide grandes cadenas.
- **regla-1, R9:** la serie mensual SIPA más IVA deja afuera al 45% informal y se mueve con blanqueos; hay que auditarla con espejos privados, «o sea el Tablero».
- **hostil-3, «lo más sólido»:** lista y metodología públicas y abiertas, con varios productores que se vigilan: la manipulación deja huella aunque no se impida. **vara-3, comparación:** un índice de 30 a 60 bienes tiene benchmark claro (INDEC, CABA); una medida de pagos no tiene benchmark en la semana.

## C. Las vías de financiar al Tesoro sin «prestarle»

Fuente de la lista: regla-6-fraude, «Punto (a): catálogo de vías indirectas» (fuera de lista; marcas [M]). hostil-3 (la síntesis `moneda-analisis-hostil-3.md`, nudo 5) dice «al menos doce» y destaca cinco. La columna «dónde aparece» sigue lo que dice la fuente en «cómo se detecta».

| # | Vía | Cómo funciona | Dato público | ¿Balance del BCRA o solo consolidado? |
|---|---|---|---|---|
| 1 | Compra de títulos en secundario | La cuenta de títulos sube sin licitación primaria | Balance BCRA «títulos públicos» | BCRA |
| 2 | La misma compra por banco público o FGS | El BCRA da liquidez al banco a la vez | Balances del BNA y del FGS | Solo consolidado |
| 3 | Utilidades contables o por diferencias de cambio | Se giran utilidades sin respaldo en flujos | Resultado del ejercicio BCRA | BCRA |
| 4 | Letras intransferibles | Valoradas a la par, sin mercado | Cuenta «letras intransferibles» en activos del BCRA | BCRA |
| 5 | Adelantos transitorios | Préstamo directo con tope | Rubro propio | BCRA |
| 6 | Pases y encajes remunerados dirigidos a bancos que compran deuda | El costo aparece como pérdida del BCRA, no como déficit | Pasivos remunerados | BCRA (visible en el semanal, no en el balance de cada banco: panel4-3 A3) |
| 7 | Redescuentos a bancos que compran deuda | Sube «adelantos a entidades» con correlato en tenencia de títulos | Balance BCRA más tenencias bancarias | BCRA, con cruce |
| 8 | Entes descentralizados y fideicomisos | Transferencias vía fondos sin balance consolidado | No hay serie única | Solo consolidado |
| 9 | Venta de dólares baratos al Tesoro | La diferencia no aparece en el déficit | El balance «no separa precio de venta» (panel4-3 A2) | Parcial: falta el precio |
| 10 | Intereses de pasivos remunerados | Pérdida cuasifiscal; sube con la tasa | Resultado del BCRA; 2-3 pp del PBI en Leliq [M] | BCRA |
| 11 | Garantías del BCRA | Nota al pie; no se emite hasta que se ejecuta | Notas del balance | BCRA (nota) |
| 12 | Swaps que el Tesoro usa | La cuenta del Tesoro en el BCRA sube | Cuenta del Tesoro | BCRA |
| 13 | Compra de activos a entes del Tesoro | Compras con ganancia | «No encontrado» | — |

Además, panel4-6-fraude (fuera de lista): circuito del banco privado (1 a 3% del PBI por año [E]), deuda flotante (0,5 a 2% [E]) e intervención disfrazada con derivados de bancos públicos. regla-4-litigante (fuera de lista) agrega los arts. 17 b), 18 a), 28 y 38 de la Carta Orgánica como fundamento de las vías 1, 7 y de las utilidades. regla-3 #11 nombra cuatro: secundario, pases y letras remuneradas, giro de utilidades, dólares al Tesoro, y propone «siete partidas del balance diario del BCRA y de la cuenta del Tesoro».

## D. El perímetro consolidado

- **Entidades.** BCRA, bancos públicos y fondos estatales (hostil-3, nudo 5). panel4-2 P6 (fuera de lista) propone solo nacional: BCRA, Banco Nación, FGS, BICE, con provincias publicadas sin tope. Quedan afuera: deuda flotante con proveedores, empresas públicas, fideicomisos y bancos provinciales (panel4-3 §2).
- **Valuación.** BCRA a mercado; letras intransferibles a la par; bancos con balance mensual o trimestral; FGS trimestral. Mezclar tres criterios y fechas hace que el tope se cumpla o no según el criterio; error de la suma 0,3 a 0,6% del PBI mensual [E] (panel4-3 A4). Emisión sin deuda (dólares vendidos bajo el precio, utilidades contables): error potencial 0,5 a 1% del PBI por año [E] (A2).
- **Límite de una medida de stock.** El texto decía que la definición «cierra» las vías; «es falso para una medida de stock de deuda» (panel4-3 §2). panel4-3 A2 propone medir también el flujo: variación de base explicada por operaciones con el Tesoro.
- **Los dos agujeros (hostil-4, nudo 5).** (1) Circuito del banco privado: el BCRA da liquidez, los bancos compran letras del Tesoro y el perímetro dice «cumple». (2) Deuda flotante: pagar tarde a proveedores, contratistas y provincias. **Arreglo:** medir el crédito neto del BCRA a los bancos contra su tenencia de deuda del Tesoro, y el gasto por devengado con los atrasos a la vista. Reparos de panel4-6-fraude: «el que decide qué es contra tenencia decide el perímetro»; la relación es discrecional en el margen y la correlación se ve tras un trimestre [E]; un devengado auditado exige otro organismo.
- **Varios perímetros y valuaciones.** panel4-3 (A4 y «h»): tres perímetros publicados (estricto, ampliado, con FGS), dos criterios de valuación, lado a lado y con una regla de cuál manda. hostil-4 §8: «rangos, no márgenes de error».
- **Rezago.** panel4-3 pide bancos públicos y FGS mensuales y a 30 días (cambio de opinión nº 2). panel4-1 B12 pide el patrimonio del BCRA dentro del consolidado.
- **Backtest.** hostil-4 §9: armarlo con datos de 2018 a 2023 «y ver si habría detectado lo que pasó».
- **Valor del perímetro.** Publicado partida por partida es «lo más sólido» para panel4-1 y panel4-7; hostil-4 nudo 4: dejar de publicarlo sale caro, único costo de salida que no se vuelve contra la gente.

## E. El índice de precios como punto débil

- **Tarifas.** Cada punto de atraso tarifario baja el IPC 0,2 pp; con pauta 20% e inflación 33%, retrasar regulados baja ~2,6 pp (0,2×13) [E] (panel4-3 A1). Parte del 2% mensual es normalización tarifaria [E] (panel4-1 B8). El atraso es subsidio y la corrección posterior reaparece como inflación (panel4-3). panel4-6-fraude: tarifa +18% con costo +40% baja el índice 4-5 pp en el año [E]; precios cuidados funcionan igual.
- **Canasta.** Postergada; actualizarla subiría el índice y el éxito parecería fracaso (panel4-3; hostil-4 nudo 3). Con ponderadores viejos, sesgo de 1 a 3 pp por año en años de cambio de precios relativos [E] (regla-3 #9).
- **Empalme.** La ley dice «un tercero» sin nombrarlo (panel4-3 A1); hostil-4 nudo 5: «un empalme pagado por el Estado».
- **Fuentes.** hostil-3 A10: congelar tarifas antes de una revisión o cortar la fuente; A2: lista fija, sesgo de sustitución y de calidad; A9: mover 10 a 20 productos de la lista en cadenas concentradas. INDEC: renuncia del titular y canasta postergada (contexto-2026 §14).
- **Escenario completo (hostil-4 nudo 5):** pauta reanunciada, tarifas sostenidas pagando tarde, banco central que presta a bancos, canasta cambiada con empalme estatal y shock certificado. El Tablero muestra todo en verde con la inflación sin regulados en 28% [E].
- **«Dos números».** hostil-4 nudo 3: publicar siempre el total y el sin regulados, canasta nueva con fecha en la ley, tarifas por costo. panel4-3 A1: «doble meta». panel4-6-fraude: publicar también el núcleo, la brecha entre tarifa y costo, y canasta y empalme preinscriptos.
- **Objeciones.** panel4-3: el costo es que la pieza 7.2 deja de ser un compromiso verificable. panel4-6-fraude: «más series = más disputa sobre cuál vale»; el Estado desestima el índice paralelo como «metodología distinta» [M] (2007-2015). hostil-3 usa otros «dos números»: estimación provisoria diaria y definitivo mensual (A3, A6).

## F. Errores de medición y lenguaje

- **Margen de error.** «A un balance contable no se le pone intervalo muestral; se inventa uno» (panel4-3 A11); lo honesto es un rango por definición (varios perímetros y valuaciones). hostil-4 §5 lo marca como error del documento atacado.
- **Veredictos.** regla-3 #10: con σ=2% y banda ±2% hay 32% de falsa alarma por lectura; propone tres estados (dentro, indeterminado, fuera) y «fuera» solo si excede dos σ. hostil-4 §8: ni colores ni veredictos antes de dos meses de series en paralelo; compromisos solo como sí/no con cita del Boletín Oficial.
- **Revisiones y rezagos.** PIB 1 a 3% (hasta 5%); EMAE y RIPTE se revisan; el IPC no. Con 1,9% mensual, un rezago de 1,5 a 2 meses desvía 3 a 4% [E] (hostil-3 A6). hostil-3 A1: un error sin revisión es una transferencia.
- **Lo que el Tablero no debe afirmar:** que la definición por efecto «cierra» las vías en una medida de stock (panel4-3); que repite del Estado lo que mide por sí mismo (panel4-3 «h»); que el QR de ARCA mide precios pagados (herramientas A4, trampa 1); que el precio de venta de dólares o los pases por contraparte se ven en el balance semanal (panel4-3).
- **Publicar en vivo.** panel4-7 (b.3.iv): el Tablero publica el desvío en vivo y «es coordinación del ataque».

## G. Contradicciones y puntos sin verificar

| Tema | Lo que dicen |
|---|---|
| Base del IPC | «Base 2004» (contexto-2026 §14), ponderadores 2004/05 (panel4-3, regla-3), «base dic-2016… verificar» (herramientas A2) |
| Peso de regulados | ~20% [M] (panel4-3), ~20% [E] (hostil-4), 20-25% [E] (panel4-6-fraude) |
| Rezago del PIB trimestral | ~79 días (regla-3, verificado), 84 días [S] (vara-datos A4), ~70 días [E] (regla-7), ~80 [M] (regla-1) |
| Cupón PIB (Londres) | ~US$1.300 millones [M] (vara-3); ~US$1.500 millones, verificado (regla-3); US$1.750 millones [V] (vara-datos) |
| Alícuota del impuesto a créditos y débitos | 0,6% por lado [S] (vara-3); «incierta», un blog dice 0,5% y 0,25% (vara-datos A3) |
| BCRA: frecuencia | Balance semanal (panel4-3), «balance diario» (regla-3 #11), base y pasivos diarios (vara-datos) |
| Reservas netas | −US$5.321 millones (contexto-2026 §4); ≈−US$5.000 millones [S, débil] (panel4-1); ≈US$6.000 millones netos de intervención en 2025 (panel4-7) |
| Gravedad del financiamiento indirecto | MANEJABLE (regla-3 #11), GRAVE (panel4-3), FATAL en el circuito del banco privado (panel4-6-fraude) |
| Valor de publicar | «Estable, útil» (regla-1 §5); mayor costo de salida (hostil-4); coordina ataques (panel4-7) |
| Perímetro mensual | «Se puede calcular, con error» (panel4-3); «si se puede calcular todos los meses» sigue abierto (hostil-4 §9) |

Sin verificar de lo que el plan usaría: peso de regulados [M]; vigencia de SEPA; rezago del balance del BCRA «días» [M]; rezago de bancos públicos [M]; publicación de ARCA [M]; detalle diario de coparticipación; todos los datos de 2026 vienen de prensa (contexto-2026, método); la reforma de la Carta Orgánica no tiene sanción confirmada (sesión prevista el 12/11) ni se sabe si cierra el secundario y el circuito de bancos privados (regla-antecedentes A6; hostil-4 §9).

## H. Evidencia pendiente

- **Perímetro:** armarlo con 2018-2023 (hostil-4 §9); balances de bancos públicos y FGS mensuales a 30 días y perímetro con pases y flujo de base (panel4-3, 3 cosas); tenencias del FGS y del Banco Nación y balance del BCRA 2018-23 (panel4-1 B12; panel4-2 P6).
- **Índice:** reconstrucción histórica del sin regulados contra el total cuando se atrasan tarifas (hostil-4 §9); ponderadores de regulados en la ENGHo 2017/18 frente a 2004/05 (panel4-3 A1); incidencia de regulados 2025-26 (panel4-1 B8); SEPA 2022-26, Laspeyres contra Fisher/Törnqvist y concentración por empresa (hostil-3 A2, A9); cortes históricos de SEPA o tarifas (A10); IPC-CABA por quintil frente al nacional (A11); deriva diaria contra multilateral (A3).
- **Revisiones y fuentes:** tabla de revisiones de INDEC 2005-2025 (regla-3 #1); error de la serie SIPA+IVA contra el producto revisado 2016-25, menor a 1 punto (regla-1, cambio de opinión nº 3); acceso público a pagos y recaudación diaria con fuente no estatal (regla-3); serie semanal 2017-2026 de transferencias contra consumo (vara-3 ataque 1).
- **Operativo:** descargar y probar SEPA, verificar las bases INDEC, CABA y BCRA por API (herramientas, «imprescindibles» 1-2); lo no verificado de vara-datos («Qué no pude verificar»); leer el texto sancionado de la reforma (hostil-4 §9).
