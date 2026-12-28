# La moneda: análisis hostil, segunda ronda

> **Leer primero** `2026-11-10-moneda-consolidado.md`: ordena lo que quedó de todo este trabajo y manda donde se contradiga con este documento.

**Estado:** versión 1. Síntesis de ocho revisiones hostiles, una simulación y un relevamiento de datos y antecedentes. No modifica los otros documentos ni ningún PLAN.
**Fecha:** 10 de noviembre de 2026.
**Qué se atacó:** `2026-11-10-moneda-unidad-sin-moneda.md`: una unidad de cuenta pública, sin moneda propia, atada al gasto total por persona, para pactar sueldos, alquileres, deudas y jubilaciones.

**El método,** igual que en la primera ronda: solo ataques con lógica, tres pasos de «¿y después qué?» sobre cada ataque, cada éxito y cada arreglo. Cada revisor tenía que decir además si los fatales de la ronda anterior quedaban resueltos, iguales o mudados.

**Marcas.** `[S]` simulación de juguete. `[E]` estimación de un revisor. `[P]` fuente secundaria. `[L]` leído por un revisor en fuente primaria.

---

## 1. El veredicto

**La hipótesis no pasa.**

Resolvió casi todo lo que mataba a la versión anterior. Sin emisor, sin reservas y sin retiro de saldos, desaparecen la corrida, la casa estafadora, el corte de corresponsalía, la doble demanda de dólares, la captación sin licencia y el tramo que nadie votaba.

Pero los ocho revisores encontraron doce fatales nuevos, que se anudan en tres:

| Nudo | Quiénes | Juicio |
|---|---|---|
| **1. Sin un ancla en el peso, la unidad no tiene nivel** | Banquero central, estadístico, finanzas internacionales | Se sostiene. Mata la premisa «sin moneda» |
| **2. No se puede medir bien, y el Estado la mueve gratis** | Estadístico, fraude, relevamiento de datos | Se sostiene |
| **3. No puede bajar** | Litigante, conducta, operador de poder | Se sostiene. Convierte la unidad en un índice que solo sube |

Y un cuarto, menor: la distribución. El documento no decía quién fija cuántas unidades gana cada uno ni cómo se convierte.

**Lo que los ocho dijeron que no hay que tocar:**

- Que no haya emisor, reservas ni retiro: no queda nada que embargar, correr ni congelar. El peor caso es un índice ignorado.
- Que los ingresos del país, y no los precios, definan los contratos largos.
- Publicar un número con metodología abierta, que es prácticamente inatacable.
- Separar la unidad del medio de pago y publicar por adelantado.

---

## 2. Los tres nudos

### Nudo 1 — Sin ancla no hay nivel

**El ataque.** Escribí que el gasto total «lo determinan la cantidad de dinero y su velocidad, no los contratos». Es falso si el banco central acomoda.

**¿Y después qué?**

1. Los sueldos son cerca de la mitad del gasto y siguen a la unidad. Si la unidad sube, suben los sueldos.
2. Los precios siguen a los costos y el gasto sigue a los precios. La cantidad de dinero sale de la demanda. La unidad vuelve a subir.
3. Cada movimiento nominal queda para siempre en el nivel. Si el lazo amplifica, el sistema explota. El estadístico estima que amplifica entre 1,7 y 5 veces, errores de medición incluidos `[E]`.

**Dos consecuencias que invierten lo que prometía el documento.**

- **En las crisis argentinas el gasto en pesos sube.** Hay devaluación e inflación, así que la unidad sube también. La empresa paga más pesos, no menos.
- **La unidad copia la devaluación.** Tras una devaluación de 30% subiría 10 a 15% en un trimestre `[E]`: más rápido que un índice de precios. Deshace la ganancia de competitividad igual que indexar por precios.

**Y una tercera: hoy sería casi redundante.** Con 30% de inflación, el gasto nominal sigue sobre todo a los precios. La unidad sería una UVA con más ruido.

**El único arreglo está fuera del diseño:** un banco central con una meta pública sobre el nivel de gasto nominal. Con eso ya no es «una unidad sin moneda». Es un peso con regla.

### Nudo 2 — La medición

**El ataque.** «Todo lo que se paga en el país» no es consumo. Incluye compra de dólares, operaciones financieras que se renuevan, insumos entre empresas e inmuebles.

**¿Y después qué?**

1. En una corrida la gente mueve más plata. El gasto medido sube.
2. La unidad sube justo cuando tendría que bajar.
3. Los sueldos suben en plena corrida y la alimentan.

**Los otros problemas de medición.**

| Problema | Tamaño |
|---|---|
| Cada año más pagos pasan de efectivo a electrónico | Infla la medición 4 a 8 puntos por año sin corregir `[E]` |
| En las crisis la gente vuelve al efectivo y al dólar billete | El error se mueve 5 a 15 puntos, y la unidad cae de más `[E]` |
| Rezago entre datos, promedio y anuncio | 10 a 13 semanas `[E]`. Mi tabla decía «ese mismo mes» |
| Datos públicos disponibles hoy | Mensuales. Un valor semanal no es verificable por terceros `[P]` |

**Lo que encontró fraude.**

- **«Una fórmula que cualquiera puede repetir» no es verificable** si los insumos son privados. Los espejos usarían los mismos datos: repiten, no auditan.
- **El control cruzado con la recaudación no es independiente.** Un pago ficticio genera recaudación real.
- **Inflar cuesta y deprimir paga.** Sacar pagos de la red ahorra impuestos.
- **El Estado baja el número sin tocarlo:** una alícuota, su calendario de pagos, qué cuenta como cuenta propia. Costo casi nulo; ganancia de US$1.000 a 1.500 millones por cada 1% anual `[E]`. No tiene arreglo barato.

**La comparación con un índice de precios** `[E]`:

| | Índice de 30 a 60 bienes | Gasto por persona |
|---|---|---|
| Error en calma | 1 a 2 puntos por año | 4 a 8 |
| Error en crisis | — | 15 a 30 |
| Subirlo 1% desde afuera | Miles de dólares | Millones |
| Bajarlo 1% | Miles de dólares | Casi gratis, sobre todo para el Estado |

**El antecedente.** La Argentina emitió títulos atados al producto. Cambió la base de sus cuentas nacionales en 2014 y perdió el juicio en Londres en 2023, por unos €1.300 millones más intereses `[P]`. La serie que define un pago no puede estar en manos de una de las partes. Y una unidad calculada sobre pagos privados cambia de cobertura todos los años.

### Nudo 3 — No puede bajar

**El ataque.** El documento decía que en una crisis los sueldos, alquileres y jubilaciones bajan en pesos, juntos y a la vista.

**¿Y después qué?**

1. El recibo dice menos pesos que el mes anterior. El sindicato lo llama ajuste. El Estado, que paga a millones en la unidad, queda como beneficiado.
2. Hay amparo. Un salario básico o de convenio no puede bajar por fórmula: chocan la Constitución (art. 14 bis) y la ley laboral `[L]`. Una jubilación tampoco: la movilidad tiene protección constitucional `[P]`.
3. El juez no anula la cláusula: la recorta hacia abajo. Queda una unidad que sube con el gasto y no baja nunca. Es más inercia que indexar por precios.

**El matiz.** Con el peso flotando, el gasto nominal casi nunca cae. La baja visible solo aparecería en un ajuste monetario duro, y ahí sería la cara del programa.

**El diseño que sí sobreviviría, según el litigante:**

- **Salario:** un básico en pesos que nunca baja, más un adicional variable pactado por convenio. Eso es una participación, no una unidad de cuenta.
- **Jubilación:** la movilidad legal, con la unidad como suplemento cuando da más.

### El cuarto: la distribución

- **Congela el reparto.** El salario real pasa a ser una fracción fija del producto por persona, escrita el día de la conversión. La paritaria no desaparece, pero pierde el reloj de la inflación que hoy la obliga a reabrirse.
- **«No hace falta despedir» es falso.** Si las ventas caen 10% y la mano de obra es 35% de los costos, el margen cae de 10% a cerca de 3% aunque los sueldos bajen `[E]`. El resto de los costos no está en la unidad.
- **La sequía es regresiva.** La comida pesa mucho más en el hogar pobre.
- **Los informales siguen afuera.**

---

## 3. Lo que dijo la simulación

Comparó salarios nominales, indexados por precios e indexados por gasto `[S]`. La pérdida se mide como desempleo acumulado, en porcentaje de un año de producto.

| Afirmación del documento | Resultado |
|---|---|
| Cuando se deja de emitir no queda inflación de arrastre | Cierto, pero también para los salarios nominales comunes. No distingue |
| Ante un derrumbe de demanda no hace falta despedir | A medias. Sin emisión pierde 6,4 contra 19,6 de salarios nominales rígidos. Con emisión de 2% mensual la ventaja casi desaparece (1,4 contra 2,4). No le gana a salarios nominales que bajan rápido |
| Ante una caída de oferta la pérdida se reparte sin despidos | No distingue: el salario nominal común da lo mismo |
| Las deudas atadas al gasto tienen menos mora | Solo sin emisión. Con emisión, la deuda nominal se licúa y gana |

**Tres resultados más.**

- **Un sesgo de medición de 3% anual termina en 20% de desempleo** al final de la corrida, porque los salarios quedan desalineados y nada los recalibra.
- **Dos pruebas adversas que eligió el propio simulador.** Con la demanda oscilando cada 90 días, la unidad pierde 30,9 contra 12,2. Con una suba de márgenes empresarios, 18,6 contra 0,6. Sirve para un tipo de shock, no para cualquiera.
- **Indexar por precios es el peor régimen.** Ante una caída de oferta pierde 25,7, y con un reclamo salarial por encima del equilibrio entra en espiral. Es el resultado más firme de las tres rondas de simulación.

**Advertencia del simulador.** El modelo favorece a la propuesta por construcción en varios puntos, y no incluye el lazo del nudo 1. La realidad sería peor que estos números.

---

## 4. Errores del documento atacado

| Decía | Corresponde |
|---|---|
| El gasto lo determinan el dinero y la velocidad, no los contratos | Falso si el banco central acomoda |
| En un derrumbe de demanda la unidad baja | En pesos, en las crisis argentinas el gasto sube |
| «Deja de subir ese mismo mes» | El rezago real es de 10 a 13 semanas |
| El valor se anuncia antes de la semana que mide | O es un pronóstico o es un dato viejo |
| Jubilaciones e impuestos «se pactan» | Los fija la ley |
| Un fondo para compensar errores | Es plata ajena, lo que el diseño decía evitar |
| «Nadie pierde, salvo quien guardaba pesos» | Eso es casi todo el mundo |
| «Cada paso deja al país mejor que antes» | El último paso, aplicado a medias o sin regla fiscal, lo deja peor |
| La unidad se define «por rasgos objetivos» | Esos rasgos describen también a la UVA y al dólar: equivale a derogar la prohibición de indexar |

---

## 5. Tres rondas: qué murió y qué quedó en pie

### Lo que murió

| Diseño | Qué lo mató |
|---|---|
| El Pulso de PLANMON: moneda propia anclada a commodities | Choca con el art. 30; el ancla no sigue el costo de vida; el respaldo no es canje |
| «El freno»: una fórmula que topea el crédito | No ancla; ante shocks, 27% de pérdida de producto `[S]` |
| Moneda de casas con retiro contra reservas en dólares | Los dólares no vienen; la demora se lee como corralito; una casa corta a todas; nadie vota el último tramo |
| Unidad atada al consumo para sueldos | Sin velo nominal, el ajuste es el despido; indexar por precios es el peor régimen `[S]` |
| «Perdonar» la suba de precios durante un shock | La peor regla en la simulación |
| Unidad atada al gasto para todos los contratos | Sin ancla; no se mide bien; no puede bajar |

### Lo que sobrevivió a todo

Ocho cosas que ningún revisor hostil logró romper, en ninguna ronda:

1. **Separar la unidad del medio de pago,** con un valor público, por regla y anunciado por adelantado.
2. **Publicar y auditar medidas con metodología abierta.** Es inatacable y sirve de referencia en alquileres y paritarias aunque no obligue a nadie.
3. **Que nada de esto sea deuda de alguien.** Sin emisor ni reservas, no hay qué correr ni congelar.
4. **Que ningún peso ajeno pase por el proyecto.**
5. **Que el tipo de cambio flote.**
6. **Avanzar por condición, sin llamarlo moneda, con criterios de cierre publicados antes.**
7. **Ingresos y no precios para las deudas largas de los hogares.**
8. **El ancla tiene que estar en el dinero mismo, con una regla.** Lo dijo el primer macroeconomista en la primera revisión, y las dos rondas hostiles volvieron al mismo punto por caminos distintos.

### Lo que hay que evitar siempre

- **Indexar sueldos por precios.**
- **Prometer poder de compra constante a todos.**
- **Cualquier cosa que alguien pueda pedir de vuelta a la vista.**
- **Un número que rige contratos y que mide una de las partes.**

---

## 6. Qué sugiere

**Hipótesis mía, sin revisar. Es la tercera, y las dos anteriores no pasaron.**

Las tres rondas fueron sacando construcciones paralelas (una moneda propia, después una unidad propia) y cada vez el ataque más fuerte señaló lo mismo: el problema está en el peso, y nada que se arme al lado lo reemplaza.

**La regla va en el peso, no al lado.**

1. **El peso con una regla pública.** El banco central no le presta al Tesoro y está obligado a mantener el gasto total del país sobre una senda anunciada. Con eso, los contratos comunes en pesos reparten el riesgo solos: en un año malo los precios suben algo y todos pierden un poco, sin que nadie tenga que bajar un sueldo. Es lo que la unidad atada al gasto quería lograr, sin medir cada contrato contra un número.
2. **Los sueldos siguen en pesos y se negocian.**
3. **Unidades solo para lo largo.** Una atada a precios para quien ahorra, y una atada a salarios para quien se endeuda, como la que Uruguay usa desde 1968 `[P]`.
4. **El proyecto mide y audita.** Publica cada mes si la regla se cumple. No emite, no capta, no decide.

**¿Y después qué?**

1. La regla se sanciona. El banco central deja de decidir cuánto: decide solo cómo cumplir.
2. Un gobierno con déficit ya no tiene imprenta. Ajusta, se endeuda a la tasa que le pidan o intenta cambiar la regla. El tablero público hace que cambiarla se vea.
3. Si la regla dura varios años, la inflación baja a lo que diga la senda, y las unidades largas pasan a importar menos.

**Sus puntos débiles, a la vista.**

- **Es un banco central con otro mandato.** No es un sistema sin banco central. Es lo menos nuevo de todo lo que propuse.
- **Depende de que la regla se cumpla,** que es el problema argentino de siempre.
- **Medir el gasto sigue siendo difícil.** La diferencia es que un error ya no liquida millones de contratos: desvía la política un tiempo.
- **Ningún país adoptó formalmente una meta así** `[E]`, aunque hay economistas que la recomiendan para países exportadores de materias primas `[E]`.
- **Bajar desde 33% exige una senda de varios años.**
- **Los informales siguen sin una herramienta propia.**

---

## 7. Qué evidencia cerraría cada nudo

| Nudo | Evidencia | Cómo se consigue |
|---|---|---|
| 1 | Un modelo donde, con la mayoría de los contratos en la unidad y un banco central que fija tasas, el nivel quede determinado | Simulación con dinero endógeno |
| 1 | Si una medición estrecha del gasto baja, o sube menos que los precios, en 2018-19 y 2023 | Reconstrucción con datos históricos |
| 2 | Si una serie hecha solo con datos públicos sigue al producto nominal con error chico | Prueba hacia atrás, 2017-2026 |
| 2 | Dos fuentes de verdad independientes del circuito de redes e impuestos | Relevamiento y equipo rojo |
| 3 | Un convenio homologado con un adicional variable sobre un piso, que sobreviva dos meses de baja | Un sector piloto |
| 3 | Si un recorte presentado como «sin aumento» se percibe distinto | Experimento |
| 4 | Cómo llega una unidad al ingreso de quien no tiene recibo | Diseño con números |

---

## Anexo: los ocho revisores

| Revisor | Fatales | Lo más sólido, según él |
|---|---|---|
| Banquero central | Sin ancla no hay nivel | Sacar canje, reservas y moneda propia; ingresos y no precios |
| Operador de poder | No sobrevive a su primera baja | No hay nada que embargar, correr ni congelar |
| Estadístico | Mide lo que no es consumo; el lazo; el éxito | Los pagos a comercios son el dato de consumo más rápido del país |
| Litigante | Sueldos y jubilaciones no bajan por fórmula | Publicar un número es inatacable |
| Conducta | La baja a la vista (condicional) | Separar unidad y medio elimina la corrida |
| Fraude | El Estado la baja gratis; el valor falso de un viernes | Desaparecen corrida, estafa y lavado |
| Finanzas internacionales | Copia la devaluación | Se van las fatalidades anteriores |
| Trabajo | La conversión congela el reparto (condicional) | Una vara pública y sin dueño para medir el salario real |

Los informes completos, el relevamiento y el código de la simulación están en `2026-11-10-moneda-anexos/`.
