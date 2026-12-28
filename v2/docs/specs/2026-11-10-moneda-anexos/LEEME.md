# Anexos de los documentos de moneda (10/11/2026)

**Para leer el resultado no hace falta entrar acá.** Está en `../2026-11-10-moneda-consolidado.md`, y lo que sigue en `../../plans/2026-11-10-tablero-plan.md`.

Informes de trabajo que sostienen los documentos de `v2/docs/specs/2026-11-10-moneda-*.md`. Son insumos sin editar, escritos por revisores automáticos: tienen estimaciones, datos de prensa y afirmaciones sin verificar, marcadas así en cada uno. Nada de esto está listo para publicarse.

## Advertencia

`marco-legal.md` afirma en su punto 2 que el art. 30 de la Carta Orgánica del BCRA no define «instrumento susceptible de circular como moneda». **Es un error.** El texto vigente, sustituido por el art. 18 de la Ley 25.780, sí trae la definición con sus dos supuestos; se comprobó dos veces contra InfoLEG. `panel-3-operacion.md` y `panel-4-rojo.md` repiten ese error.

`mapa-derogaciones.md` dice en la fila 1 de su tabla y en su Parte 3 que los arts. 7 y 10 de la Ley 23.928 «ya fueron modificados por el DNU 70/2023» y que la indexación «hoy está habilitada» por ese decreto. **También es un error.** El art. 250 del decreto modifica el art. 765 del Código Civil y Comercial, no la Ley 23.928. Lo único que el decreto hace con esa ley es excluir el art. 10 para los alquileres (art. 257). La prohibición de indexar sigue vigente con el texto de la Ley 25.561.

`hostil-3-indice.md` llama fatal a una «circularidad» de la canasta que no se sostiene; el motivo está en el nudo 2 de `../2026-11-10-moneda-analisis-hostil.md`.

Los cuatro informes de fraude (`hostil-6`, `vara-6`, `regla-6`, `panel4-6`) dicen que las pruebas locales de la plataforma escriben en la base de producción. **Lo tomaron del encargo, no del código, y ya no es así:** las pruebas de integración corren contra una base descartable (D-014, resuelta). Lo que sigue abierto es D-122. El estado real está en la sección 10 del consolidado.

`tablero-fuentes-de-datos.md` da 19,4% como peso de los precios regulados, de una fuente secundaria. **Está mal.** El instituto no publica un peso nacional; de sus cuadros por región sale 20,8% a diciembre de 2016 (`tablero-v2-comprobaciones.md`, punto 1). `tablero-hostil-2-medicion-legal-politica.md` hizo una cuenta con el número equivocado.

Los informes `tablero-hostil-*` y la versión 1 y 2 del plan llaman al Tablero «el único costo de salida que no se vuelve contra la gente». **Es una lectura equivocada de la ronda 4,** que lo dijo del Estado publicando el perímetro. Lo marcó `tablero-v2-hostil-4-lector.md`.

Los informes escritos antes de la tarde del 10/11/2026 (entre ellos `tablero-plan-version-3.md` y `tablero-v3-hostil-4-firma-campana.md`) llaman **D-152, D-153 y D-154** a las deudas de este trabajo. **Se renumeraron a D-153, D-154 y D-155,** porque otra sesión publicó antes una D-152 distinta. `analisis-tesoro-bcra/hostil-4-firma-poder.md` afirma que esas deudas «ya están en `origin/main`»: **es un error;** lo que está publicado es la otra D-152.

`analisis-tesoro-bcra/borrador-version-1.md` tiene doce errores de hecho, listados en el `LEEME.md` de esa carpeta. **No citar cifras ni conclusiones de la versión 1.**

`banco-minimo/banco-minimo-version-1.md` y `banco-minimo-version-2.md` tienen dieciséis y catorce errores de hecho, listados en el `LEEME.md` de esa carpeta. **No citar esas versiones.** El texto vivo es `../2026-11-10-moneda-banco-minimo.md`, versión 3.

## Qué es cada archivo

| Archivo | Qué contiene |
|---|---|
| `corpus-planmon.md` | Digesto de lo que dice hoy PLANMON, con números de línea |
| `corpus-leyes.md` | Normas que cita el corpus y reformas que propone |
| `marco-legal.md` | Primer relevamiento del derecho vigente (ver advertencia) |
| `mapa-derogaciones.md` | Para cada norma: qué dice, qué acto la cambia, qué se puede hacer hoy |
| `contexto-2026.md` | Datos de la Argentina a noviembre de 2026, de prensa |
| `precedentes.md` | Casos internacionales |
| `herramientas-externas.md` | Inventario de herramientas existentes fuera del proyecto |
| `panel-1` a `panel-6` | Seis revisiones del documento «camino corto» |
| `ideal-1-monetario.md`, `ideal-2-rojo.md` | Dos revisiones del documento «desde cero» |
| `hostil-1` a `hostil-8` | Ocho revisiones hostiles del diseño ideal y del camino de transición |
| `vara-1` a `vara-8` | Ocho revisiones hostiles de la hipótesis «una unidad sin moneda» |
| `vara-datos-antecedentes.md` | Qué datos existen para medir el gasto con alta frecuencia, y antecedentes de unidades y títulos atados a ingresos o producto |
| `simulador-unidad/` | Simulación que compara salarios nominales, indexados por precios e indexados por gasto |
| `regla-1` a `regla-8` | Ocho revisiones hostiles de la hipótesis «la regla en el peso» |
| `regla-antecedentes.md` | Por qué cayó cada ancla argentina, qué bancos centrales discutieron una meta de gasto nominal, y el estado de la reforma de la Carta Orgánica al 10/11/2026 |
| `simulador-regla/` | Simulación que compara metas de nivel de gasto, de ritmo de gasto y de inflación, con inercia salarial, credibilidad y velocidad que responde a la inflación esperada |
| `panel4-1` a `panel4-8` | Ocho revisiones hostiles del programa de diez piezas («la versión del panel») |
| `panel4-antecedentes.md` | Antecedentes reales de cada pieza: bandas preanunciadas, pactos de ingresos, bonos con cupón que sube, hipotecas de doble índice, fondos fiduciarios |
| `simulador-programa/` | Simulación de veinte combinaciones de piezas del programa. Su informe advierte que casi todo el resultado lo explica un supuesto propio (el déficit financiado con emisión hace fallar lo demás) y que el efecto del costo de salida está supuesto, no derivado |
| `tablero-digesto-medicion.md` | Todo lo que los revisores dijeron sobre datos, medición y perímetro, juntado para el plan del Tablero: qué fuentes existen, las trece vías de financiar al Tesoro sin prestarle, y las contradicciones entre informes |
| `tablero-digesto-controles.md` | Lo mismo sobre controles, fraude, exposición legal, cómo lo lee la gente y uso político |
| `tablero-fuentes-de-datos.md` | Consulta del 10/11/2026 a las fuentes oficiales: qué responde, en qué formato y con cuánto atraso. Trae la lista de lo que no se pudo verificar |
| `tablero-hostil-1-fraude-operacion.md`, `tablero-hostil-2-medicion-legal-politica.md` | Las dos revisiones hostiles de la versión 1 del plan del Tablero |
| `tablero-v2-hostil-1-llaves-operacion.md`, `tablero-v2-hostil-2-estadistica.md`, `tablero-v2-hostil-3-litigio-poder.md`, `tablero-v2-hostil-4-lector.md` | Las cuatro revisiones hostiles de la versión 2. La cuarta es la primera que intentó mostrar que el Tablero es inútil y no peligroso |
| `tablero-v2-comprobaciones.md` | Segunda consulta a las fuentes, del 10/11/2026: los pesos de las categorías del índice, las planillas del instituto, los factores de la base monetaria, el aviso legal del banco central, las cuentas por lo pagado y Presupuesto Abierto |
| `tablero-v3-hostil-1-procedencia.md`, `tablero-v3-hostil-2-registro-pedidos.md`, `tablero-v3-hostil-3-ya-existe.md`, `tablero-v3-hostil-4-firma-campana.md` | Las cuatro revisiones hostiles de la versión 3. La segunda y la tercera leyeron las fuentes en vivo: la ley de acceso a la información, las páginas de InfoLEG y el índice de capturas de un archivo web público |
| `tablero-plan-version-3.md` | La versión 3 del plan, tal como se atacó. Las versiones 1 y 2 no se guardaron como archivo |
| `revision-consolidado.md` | Control del consolidado contra los diez documentos |
| `analisis-tesoro-bcra/` | El análisis firmado sobre si el Tesoro se financia con el banco central: el programa que hace la cuenta, cuatro relevamientos, la versión 1 del texto y los cuatro informes hostiles que no la dejaron pasar. Tiene su propio `LEEME.md`. El texto vivo (versión 2) está en `v2/docs/editorial/` |
| `banco-minimo/` | La pregunta de si haría falta volver a armar el Banco Central: las versiones 1 y 2 del texto, dos relevamientos (otros países, historia argentina), los diez informes hostiles de las dos rondas y el proyecto de reforma del Ejecutivo. Su `LEEME.md` tiene el resultado |

## Orden de lectura de los documentos principales

Los documentos de `v2/docs/specs/2026-11-10-moneda-*.md` se escribieron en este orden, y cada análisis hostil invalida en parte al diseño que ataca:

1. `camino-corto` — diseño bajo la ley vigente (revisado por un panel de seis).
2. `desde-cero` — diseño ideal sin leyes. **Cayó** en `analisis-hostil`.
3. `transicion` — camino hacia ese ideal. Su destino ya no vale; sus etapas 0 y 1 y parte del inventario de herramientas sí.
4. `analisis-hostil` — primera ronda.
5. `unidad-sin-moneda` — segunda hipótesis. **Cayó** en `analisis-hostil-2`.
6. `analisis-hostil-2` — segunda ronda.
7. `regla-en-el-peso` — tercera hipótesis. **No pasó como está escrita**; ver `analisis-hostil-3`.
8. `analisis-hostil-3` — tercera ronda. Su sección 5 es la versión en la que el panel coincidió.
9. `version-del-panel` — esa versión escrita como programa completo. **Como paquete no pasó**; ver `analisis-hostil-4`.
10. `analisis-hostil-4` — cuarta ronda. Su sección 6 es el núcleo que quedó, la 7 el mapa de lo que ninguna revisión rompió, y la 8 lo que sigue.
11. `consolidado` — **el que hay que leer.** Ordena lo que quedó de los diez anteriores y manda sobre ellos donde se contradigan.

El código y los resultados de la primera simulación de anclas están en `simulador/`.

## El simulador

`simulador/sim.py` (primera ronda: sin ancla, freno por cantidad, regla de tasa), `simulador/sim2.py` (segunda ronda: canje con reservas) y `simulador/sim3.py` (tercera ronda: producto que cae por falta de demanda, precios rígidos a la baja, mora y capital). Python puro, sin dependencias. Los resultados están en `simulador/resultados.md` y `simulador/resultados3.md`. En la tercera ronda el canal de mora está calibrado fuerte: con el ruido de base y precios muy rígidos, hasta el caso sin ancla quiebra siempre, así que conviene leer por separado las cifras con y sin ruido.

`simulador-regla/sim_regla.py` es el modelo de la tercera ronda. Su informe advierte que tuvo que suavizar la respuesta de la velocidad para que el modelo no explotara, que no hay canal de la deuda al resto de la economía, y que el orden de qué pesa más (régimen, credibilidad o inercia) cambia según los supuestos.

`simulador-unidad/sim_vara.py` es otro modelo, para la hipótesis de la unidad atada al gasto. Usa numpy. Su propio informe (`resultados_vara.md`) advierte que varios supuestos favorecen a la propuesta por construcción, que un control no dio lo esperado (la indexación por precios no generó inflación de arrastre hasta agregarle un reclamo salarial por encima del equilibrio) y que no modela el lazo entre contratos y gasto. Es un modelo agregado de juguete: no tiene expectativas, quiebras de empresas ni actores distintos.
