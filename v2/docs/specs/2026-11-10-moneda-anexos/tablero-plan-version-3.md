# El Tablero: plan de trabajo

> **Spec:** `../specs/2026-11-10-moneda-consolidado.md`, sección 10.
> **Estado:** versión 3, sin empezar. Nada de esto está construido.
> **Qué pasó con las anteriores:** la versión 1 fue atacada por dos revisores y la 2 por cuatro, más una comprobación en vivo de las fuentes. Ninguna de las dos pasó. Esta es lo que quedó en pie las dos veces. No fue atacada.
> **Producción:** este plan no toca `v2/` salvo un ADR y un enlace. No usa la base de datos.

**Después de dos rondas, lo que quedó no es un tablero. Es un archivo y un registro.** El nombre de trabajo se conserva para no romper las remisiones.

**Marcas.** `[C]` consultado el 10 de noviembre de 2026: el archivo o el servicio respondió como se describe. `[P]` lo dice una página oficial o la prensa, sin comprobar. `[?]` no se pudo determinar. `[E]` estimación o memoria de un revisor. *En cursiva y con «propuesta mía»* va lo que no salió de ninguna revisión.

**Quiénes revisaron.** Modelos de lenguaje con un rol asignado. Ninguna persona.

---

## Qué es

Cuatro piezas:

1. **El archivo.** Todos los días baja una lista fija de archivos y series oficiales. Guarda cada uno con su hora y su huella, y nunca pisa uno anterior. Deja anotado, con fecha, cada vez que el Estado publica un dato, lo reescribe, cambia su formato o deja de publicarlo.
2. **El registro de cambios de regla.** Toda norma que modificó una lista cerrada de leyes base, con su fecha y su cita, armado con una regla mecánica.
3. **Los pedidos de acceso a la información.** Uno por cada dato que hoy no se publica, al organismo que lo tiene. Cada respuesta y cada negativa se archiva.
4. **Un informe por año** con lo que el archivo registró.

**Lo que dice, y nada más:** qué publicó el Estado, cuándo, y cuándo lo cambió.

**Lo que no hace.**

- **No calcula.** No suma, no resta, no promedia. Copia.
- **No dice si un dato es verdadero.** Dice si es el mismo que ayer.
- **No opina.** Sin colores, sin estados, sin adjetivos, sin gráficos en la primera versión.
- **No toca plata ni junta datos de personas.**
- **No muestra el financiamiento indirecto del Tesoro.** Es lo que las cuatro rondas sobre la moneda más pedían, y queda detrás de una compuerta (etapa 6).

**Para qué sirve.** Hoy hay series oficiales que se cortan y archivos que se reescriben en la misma dirección `[C]`. El día que una serie cambie o desaparezca, esto es con qué mostrarlo. Y es la base de los pedidos.

**Una corrección a lo que este plan decía.** Las versiones 1 y 2 presentaban al Tablero como «el único costo de salida que no se vuelve contra la gente». Era una lectura equivocada mía. La ronda 4 dijo eso de otra cosa: de que **el Estado** publique el perímetro. Si el que publica es un proyecto ciudadano, el costo de dejar de publicar lo paga el proyecto. Por eso los pedidos son parte del producto y no un paso final.

---

## Lo que cayó en la segunda ronda

| Pieza de la versión 2 | Qué la mató | Clase |
|---|---|---|
| **«Cuánto de la base monetaria viene de operaciones con el Tesoro»** | En las series del banco central, «Tesoro» no incluye las compras en el mercado secundario, los pases ni lo que pasa por los bancos públicos `[E]`. Puede dar cero con esas vías funcionando: el proyecto certificaría lo contrario de lo que vino a mostrar. El 30 de octubre, el 91% de la variación de la base figuró como «otras operaciones» `[C]` | Fatal |
| **La edición mensual** | Llega una a tres semanas después que el Estado, con los mismos números. Nadie entra a enterarse | Fatal para la forma |
| **La justificación** | La corrección de arriba | Fatal |
| **La comprobación del firmante:** tres celdas al azar | Con un error cada doscientas celdas, lo detecta el 1,5% de las veces. Y correr el comando del autor prueba que el cálculo se repite, no que esté bien | Fatal como control |
| **Los comandos de «comprobalo vos» en la página** | Una página alterada cambia los comandos. El proyecto pasa de publicar números a hacerle ejecutar programas al lector | Fatal |
| **La firma de dos sobre tres** | Protege al que verifica, y el lector no verifica. Sin recuperación de llaves, dos voluntarios que se van dejan el proyecto bloqueado; un revisor estimó 41% de probabilidad en dos años `[E]`. Ese revisor la sacó; otro la conservó entera y un tercero la dejó solo para una edición anual | Disputada |
| **El gasto primario por lo pagado, solo** | Es la serie que mejora cuando el Estado paga tarde. Mostrarla sin lo devengado avala el atraso | Grave |
| **El índice de la Ciudad al lado del nacional** | Otra canasta y otra base. Se lee «el instituto subestima» y no se puede separar de la geografía | Grave |
| **Los puntos de inflación de los regulados** | El instituto publica esa incidencia por región y no para el total `[C]`. Calcularla exige pesos que no publica. Y «regulados» incluye salud, educación formal, teléfono y cigarrillos, además de la luz, el agua y el transporte `[C]`: no son «las tarifas que fija el Estado», como decía este plan. Los profesionales la tienen el mismo día por otras vías `[E]` | Grave para uno, fatal para otro |
| **La conciliación como control** | Para un número copiado es comparar el comunicado consigo mismo. No atrapa un mes corrido ni dos renglones cruzados | Grave |
| **La prueba hacia adelante** | Compara dos documentos del Estado que valúan distinto: se aprueba o se rechaza por construcción. Y trata sobre una serie que no se publica | Grave |
| **El dictamen como compuerta** | Un abogado prudente contesta «riesgo bajo, armá una entidad». No decide nada, y si dice que no, traba todo un papel que nadie puede discutir | Grave |
| **Nombre neutro con el origen declarado** | Paga el costo de las dos opciones: la primera nota dice «pantalla» | Grave |
| **Un firmante «de la otra orilla»** | No gana nada, los suyos lo llaman funcional y la exposición es suya | Grave |
| **El pedido a Economía y al Congreso** | Necesita un legislador que lo presente, y eso lo vuelve campaña | Grave |
| **El registro «desde 2016», elegido a mano** | Elegir qué entra y desde cuándo es clasificar. Sale «nueve cambios de un gobierno, tres del otro»: un veredicto sin colores | Grave |
| **Los hechos de sí o no** | Reescritos para no exponer, no dicen nada | Manejable |

---

## Lo que quedó en pie las dos veces

Ningún revisor atacó estas cosas en ninguna de las dos rondas, y varias figuran en sus listas de «lo que no hay que tocar». La excepción es el registro: dos lo atacaron por cómo elegía sus entradas, y los dos lo arreglaron igual, con una regla mecánica.

- **El archivo de originales con huella, que nunca se pisa.**
- **El registro de cambios de regla.**
- **Fuera de v2, sin base de datos.**
- **Sin colores, estados ni adjetivos.**
- **Sin lectores de PDF.**
- **Ediciones que no se reescriben, con la fe de erratas a la vista.**
- **Sin plata ajena, sin datos de personas, sin fondos públicos.**
- **Afuera el índice sin regulados como nivel, los bancos privados y el gasto «que ajusta por ley».**

Es el mismo patrón que en las rondas sobre la moneda: cada versión perdió lo que tenía de nuevo y quedó lo mismo.

---

## Decisiones del autor

| # | Decisión | Recomendación |
|---|---|---|
| D1 | **Bajo qué nombre sale** | Como propio del proyecto, con un nombre que diga qué es: un archivo de publicaciones oficiales. Los revisores de la primera ronda pidieron dominio neutro; el de poder de la segunda mostró que lo neutro sin una entidad detrás se lee como pantalla. Su imagen: el fiscal de mesa. Nadie lo cree neutral y no hace falta, porque el acta se comprueba |
| D2 | **Quién revisa** | Una persona con nombre, sin llave, elegida por oficio y no por color. Compara los valores nuevos de cada mes con la página del Estado y revisa el informe anual. Si un mes no revisa, se dice |
| D3 | **Dónde vive** | Fuera de v2: repositorio propio y público, página estática |
| D4 | **Qué dice PLANMON mientras tanto** | Si esto sale como propio, lo primero que le van a contestar es el plan monetario del proyecto, que tiene errores legales anotados (D-152). Antes de abrir, que PLANMON diga que su capítulo monetario está en revisión |
| D5 | **De qué vive** | Casi no cuesta. Si hay aportes: privados, con tope, nada del Estado ni de quien venda productos financieros |

**Lo que ya no hace falta decidir:** la entidad, el seguro y los firmantes. Vuelven con la etapa 6.

---

## Decisiones de diseño

**P1. Fuera de la plataforma, y sin base de datos.**
La plataforma se despliega sola con cada cambio en la rama principal, su administración es una lista con una cuenta y no tiene herramienta de firma. Lo que se guarda son archivos y unas pocas tablas de texto.

**P2. Nunca se pisa nada.**
Cada archivo bajado queda con su dirección, su hora y su huella. Si mañana la misma dirección devuelve otra cosa, se guardan los dos. Las huellas van encadenadas: cada día incluye la huella del anterior.

**P3. Copia, no calcula.**
Lo que se muestra es lo que dice el archivo oficial, con su línea de origen: archivo, fecha y huella. La versión 2 usaba tres etiquetas («repite», «recalcula», «contrasta»). Un revisor mostró que, en un teléfono, dos de las tres insinúan que el instituto miente. Sin recálculos, sobran.

**P4. Los eventos salen de una regla, no de un criterio.**

| Evento | Regla |
|---|---|
| **Publicó** | Apareció un período que ayer no estaba |
| **Reescribió** | La misma dirección devuelve otro contenido. Si el archivo se puede leer, se listan las celdas que cambiaron |
| **Cambió de formato o de dirección** | El lector falló, o la dirección redirige |
| **Discontinuó** | Pasaron tres fechas esperadas sin período nuevo |

Una descarga que falla **no** es un evento: puede ser la red. Se muestra solo «última descarga exitosa». El archivo nunca dice «el Estado no publicó».

Revisar una serie es normal y muchas veces obligatorio. El archivo no dice si una revisión está bien. Dice que ocurrió.

**P5. El registro es mecánico.**
Entra toda norma que la base de InfoLEG marca como modificatoria de una lista cerrada de normas base. La lista se fija antes de mirar el resultado, y se publica con la consulta exacta. Va desde que existe esa base, mayo de 1997 `[C]`: sin fecha de inicio elegida. No se suma por gobierno. Lo que queda afuera se dice: los cambios hechos sin norma, por comunicado o en conferencia.

**P6. Una firma, con nombre.**
El autor firma con una llave física que no está en su cuenta. La llave se anota una sola vez en un registro público de solo agregar, y vale la primera anotación. Si la llave se pierde, la cadena se corta a la vista y empieza otra.

Esto es menos que las dos firmas de la versión 2, y los revisores no coincidieron. *La decisión es mía.* Sigo el argumento del que las sacó: para datos copiados, un número falso se deshace en un minuto comparándolo con el del Estado, y esa comparación la hace cualquiera. Las dos firmas vuelven cuando se publique algo que no se pueda comparar así (etapa 6).

**P7. La página no hace ejecutar nada.**
Remite al repositorio y a su copia. No trae comandos.

**P8. Todo cambio de método se avisa un mes antes** y se anota en el propio registro del proyecto. Vale para la lista de fuentes, las reglas de los eventos y la lista de normas base.

**P9. Sin lectores de PDF.**
Los PDF se archivan como archivos. No se leen por programa.

**P10. Qué se republica.**

- Lo que tiene licencia abierta se guarda y se republica: datos.gob.ar, InfoLEG y Presupuesto Abierto `[C]`.
- El banco central permite reutilizar sus datos con fines informativos, educativos o académicos, citando la fuente y sin alterar el sentido. Prohíbe el uso comercial, publicitario o de campaña sin autorización `[C]`. Es la lectura de un revisor automático, no un dictamen.
- Del instituto y de Hacienda no se leyeron las condiciones `[?]`. Hasta leerlas: dirección, huella y valores copiados; el archivo original queda guardado sin publicar.

**Consecuencia:** nada del archivo se usa en piezas de campaña. Lo prohíbe el banco central, y además lo tiñe.

---

## Las fuentes: lo que se sabe hoy

| Fuente | Estado al 10/11/2026 |
|---|---|
| **Índice de precios nacional, con categorías** | El instituto lo publica en un archivo de texto de dirección fija que **reescribe cada mes** `[C]`. Tenía septiembre: nivel general 12.514,15; núcleo 12.654,43; regulados 13.238,18; estacional 10.389,77. La interfaz de datos.gob.ar iba un mes atrás. Octubre sale el 12 de noviembre `[C]` |
| **Pesos de las categorías** | El instituto no publica un peso nacional. Publica el de cada región a diciembre de 2016 y el peso de cada región `[C]`. De ahí sale, por cuenta propia: núcleo 67,9%, regulados 20,8%, estacional 11,3%. El 19,4% que usaba la versión 2 venía de una fuente secundaria y estaba mal |
| **Incidencia por categoría** | Publicada por región, en el informe mensual en PDF. No hay columna nacional `[C]` |
| **Canasta** | Sigue la de 2004/05, con cantidades fijas y pesos que se actualizan por precios `[C]`. El cambio a la de 2017/18 se postergó sin fecha en febrero de 2026 `[P]` |
| **Índice de la Ciudad de Buenos Aires** | En datos.gob.ar, base 2021 `[C]` |
| **Banco central, factores de la base monetaria** | Interfaz pública versión 4.0, sin clave. Trece factores diarios y su total, desde 2003, que suman exacto la variación de la base: se comprobó con seis días `[C]`. Cuatro son operaciones con el Tesoro. Hoy casi todo el movimiento figura en «otras operaciones» `[C]` |
| **Banco central, balance** | Cortes los días 7, 15, 23 y último. El último, en PDF; una planilla histórica desde 1998 que no se abrió `[?]` |
| **Cuentas del sector público, por lo pagado** | Una planilla por mes, en dirección previsible, unos 30 días después del cierre `[C]`. El «gasto primario» que trae es después de transferencias internas, con doble cuenta. El consolidado no es un renglón: hay que restar |
| **Gasto por lo devengado y por lo pagado** | Presupuesto Abierto publica un archivo mensual con las dos columnas, licencia abierta, actualizado el 6 de noviembre `[C]`. Cubre la administración nacional, no todo el sector público |
| **Deuda flotante, deuda por tenedor, cartera del fondo previsional** | Sin ubicar o sin confirmar `[?]` |
| **Normas** | InfoLEG publica su base completa una vez por mes, con las modificatorias marcadas y licencia abierta `[C]`. El Boletín Oficial no ofrece interfaz |
| **Series que ya se cortaron** | Tres variables de depósitos del sector público terminan en mayo de 2026, y la versión 3.0 de la interfaz del banco central ya no responde `[C]` |

Los dos relevamientos están en `../specs/2026-11-10-moneda-anexos/`: `tablero-fuentes-de-datos.md` y `tablero-v2-comprobaciones.md`.

---

## Qué se archiva y qué se muestra

**Se archiva** todo lo del cuadro de arriba que tenga dirección: archivos de texto, planillas, respuestas de las interfaces y PDF.

**Se muestra, copiado y en tablas:**

| Qué | Con qué advertencia fija |
|---|---|
| El índice nacional y sus tres categorías, tal como figuran | «Regulados» es una categoría del instituto: incluye salud, educación formal, teléfono y cigarrillos, además de la luz, el agua y el transporte |
| Los trece factores de la base monetaria y su total, completos y en montos | «No registra compras en el mercado secundario, pases ni operaciones de bancos públicos» |
| El estado de cada fuente: última descarga, último período, si cambió | — |
| La lista de eventos | «Revisar una serie es normal. Esto dice que ocurrió, no si está bien» |
| El registro de cambios de regla | «No incluye cambios hechos sin norma» |
| Cada pedido y su respuesta | — |

**No se muestra en la primera versión:** el índice de la Ciudad, el gasto por lo pagado y cualquier porcentaje que el Estado no haya publicado. Se archivan igual.

---

## Los pedidos

Se hacen por la ley de acceso a la información pública `[E]`, que cualquier persona puede usar. No pasan por ningún legislador. Piden información que ya existe, no que se arme un cuadro nuevo.

| A quién | Qué |
|---|---|
| Al banco central | A qué precio le vendió dólares al Tesoro, mes por mes |
| Al banco central | Los pases, por tipo de contraparte |
| Al organismo previsional | La cartera de su fondo, mes por mes |
| A la Tesorería | La deuda flotante, mes por mes |

Una negativa también es un documento con fecha, y entra al archivo. No se litiga.

*La lista es propuesta mía,* armada con los puntos ciegos que los revisores nombraron. Dos revisores discreparon sobre el pedido: uno lo llamó el verdadero producto y otro propuso sacar todo lo que necesite un padrino político. Esto toma las dos cosas.

---

## Los controles

| Control | Cómo | Pide otra persona |
|---|---|---|
| Fuera de la web del proyecto | P1 | No |
| Nada se pisa; huellas encadenadas | P2 | No |
| Copia en un segundo lugar | Otro servidor, y el repositorio depositado en un archivo público de código | No |
| Una llave física, anotada una vez | P6 | No |
| El mes del renglón coincide con el del archivo | Comprobación automática. Atrapa el mes corrido | No |
| Las unidades de cada fuente están escritas | El banco central usa millones en la interfaz y miles en el balance `[C]` | No |
| «Otros» se copia, nunca se calcula por diferencia | Así un signo invertido no queda escondido | No |
| Todos los valores nuevos del mes, comparados con la página del Estado | Son unos diez. Lo hace quien revisa | Sí |
| Treinta entradas del registro al azar, leídas contra el texto de la norma | Antes de publicarlo | Conviene |
| Cambios de método avisados | P8 | No |

---

## Tareas

Entre corchetes, quién puede hacerla: `[autor]` o `[construcción]`.

### Etapa 0 — Método

- [ ] **0.1** `[autor]` Resolver D1 a D5.
- [ ] **0.2** `[construcción]` Repositorio aparte y público, con el código y el método.
- [ ] **0.3** `[construcción]` Método, versión 0: la lista de fuentes; las cuatro reglas de evento; la lista cerrada de normas base y la regla para ampliarla; qué se muestra.
- [ ] **0.4** `[autor]` La llave, y su anotación.
- [ ] **0.5** `[construcción]` Leer las condiciones de uso del instituto y de Hacienda.
- [ ] **0.6** `[construcción]` **En v2:** un ADR (el próximo número libre es 0013) que deje escrito que esto vive fuera y no usa la base.

*Para la lista de normas base propongo cinco, a fijar en 0.3:* la Carta Orgánica del banco central (Ley 24.144), la Ley 23.928, la del sistema estadístico (Ley 17.622), la de administración financiera (Ley 24.156) y la de responsabilidad fiscal (Ley 25.917). Las tres últimas no se leyeron `[E]`.

### Etapa 1 — El archivo

- [ ] **1.1** `[construcción]` Catálogo: una entrada por fuente, con dirección, formato, día esperado de publicación y licencia.
- [ ] **1.2** `[construcción]` Descargador. Guarda cada archivo tal cual llegó, con hora y huella.
- [ ] **1.3** `[construcción]` El segundo lugar.
- [ ] **1.4** `[construcción]` Lectores, solo para lo que se muestra: el archivo de texto del índice y la interfaz del banco central.
- [ ] **1.5** `[construcción]` El detector de eventos, con las reglas de P4.
- [ ] **1.6** `[construcción]` Cuatro semanas de descarga sin tocar nada.

**Compuerta 1 — para que una fuente se muestre.** Se descargó sola cuatro semanas, y sus condiciones de uso se leyeron.

### Etapa 2 — El registro

- [ ] **2.1** `[construcción]` Bajar la base de InfoLEG y aplicar la regla de P5.
- [ ] **2.2** `[construcción]` Leer treinta entradas al azar contra el texto de la norma. Si la marca de InfoLEG no dice lo que la regla supone, el registro no sale hasta corregir la regla.
- [ ] **2.3** `[construcción]` Publicarlo con la consulta exacta, en orden de fecha y sin totales.

### Etapa 3 — Abrir

- [ ] **3.1** `[construcción]` La página: tablas, líneas de origen y advertencias fijas. Sin gráficos.
- [ ] **3.2** `[autor]` La persona que revisa.
- [ ] **3.3** `[autor]` Respuestas preparadas: de dónde viene; por qué no calcula; por qué no hay semáforo; qué pasa si se equivoca.
- [ ] **3.4** `[construcción]` Un ensayo: reconstruir el archivo entero desde el segundo lugar y comprobar la cadena.
- [ ] **3.5** `[construcción]` **En v2:** un enlace.

**Compuerta 2 — para abrir.** La compuerta 1 cumplida para al menos una fuente, el registro publicado, 3.4 hecho y D4 resuelta.

### Etapa 4 — Los pedidos

- [ ] **4.1** `[autor]` Redactar los cuatro.
- [ ] **4.2** `[autor]` Presentarlos.
- [ ] **4.3** `[construcción]` Archivar cada respuesta.

### Etapa 5 — El informe anual

- [ ] **5.1** `[autor]` Qué registró el archivo en el año: qué se reescribió, qué se cortó, qué normas cambiaron, qué contestaron los organismos. Lo lee quien revisa antes de salir.

### Etapa 6 — Lo que suma, resta o clasifica

Nada de esto está en la primera versión. Es lo que las rondas sobre la moneda pedían, y un revisor lo dijo sin vueltas: esta compuerta no es una condición, es el producto.

| Candidata | Qué mostraría | Por qué espera |
|---|---|---|
| Base monetaria más pasivos remunerados | El dinero creado, se haya esterilizado o no | Sumar o no ciertas letras es clasificar: habría que publicar las dos sumas |
| Devengado menos pagado, dentro de Presupuesto Abierto | Cuánto se debe y no se pagó | Cubre solo la administración nacional |
| Incidencia nacional de los regulados | Lo que el instituto publica solo por región | Exige pesos que el instituto no publica |
| Financiamiento al Tesoro por su efecto | Lo que hoy no se ve | Faltan datos: son los cuatro pedidos |

**Compuerta 3 — para publicar cualquiera.** Las cinco juntas:

1. La regla de cálculo, registrada antes de ver los datos.
2. El cálculo, repetido por alguien de afuera.
3. Dos firmas sobre tres, con la recuperación de llaves escrita.
4. Una prueba de lectura con gente reclutada afuera: dos grupos, diez segundos en el teléfono, y dos preguntas, «¿qué dice?» y «¿quién lo hizo y qué piensa?». Se cuentan los veredictos, los autores equivocados y las restas hechas de cabeza.
5. Una consulta a un abogado sobre el texto concreto, y la decisión sobre la entidad.

### Etapa 7 — Sostener

- [ ] **7.1** `[autor]` Sucesión escrita: quién recibe la llave y el dominio.
- [ ] **7.2** `[autor]` Ofrecer el método a cátedras y a la Oficina de Presupuesto del Congreso. Sin depender de que lo tomen.

---

## Herramientas

| # | Herramienta | Para qué | Etapa |
|---|---|---|---|
| T1 | Catálogo de fuentes | Qué se baja, de dónde, con qué licencia | 1 |
| T2 | Descargador con huella | Probar qué publicó el Estado y cuándo | 1 |
| T3 | Detector de eventos | Ver lo que se reescribió y lo que se cortó | 1 |
| T4 | Dos lectores | Mostrar el índice y los factores | 1 |
| T5 | Cadena de huellas y segundo lugar | Que la historia no dependa de un servidor | 1 |
| T6 | Regla del registro sobre la base de InfoLEG | El registro | 2 |
| T7 | Página estática | Mostrar | 3 |
| T8 | Llave física y su anotación | Que una cuenta robada no publique | 0 |
| T9 | Modelo de pedido de acceso | Los pedidos | 4 |

Ninguna existe hoy. Hay dos antecedentes en v2: `scripts/build/datos/publicar-fuentes.ts`, que escribe versiones que no se pueden pisar, y el atlas, una página estática que cumple la política de seguridad sin excepciones.

Con la versión 1 eran diecinueve herramientas y con la 2, quince.

---

## Reglas de funcionamiento

1. **Una fuente cortada no se rellena.**
2. **Un error propio tiene cinco días hábiles** para su fe de erratas. Lo errado queda a la vista.
3. **No hay cierre automático.** Si el descargador se detiene, la página lo muestra sola. Cierra el autor, por escrito. La versión 2 cerraba a los tres meses sin firmas: le daba a un voluntario, y a quien lo presionara, el botón de apagado.
4. **Un mes sin revisión se dice:** «sin revisión este mes».
5. **Un número mal citado se corrige con una línea fija:** «el archivo dice A; X no».
6. **Una carta no lo apaga.** Se consulta a un abogado sobre ese texto.
7. **Nada del archivo va a piezas de campaña.**

---

## Lo que este plan no resuelve

- **No muestra lo que las rondas pedían.** El financiamiento indirecto queda detrás de la compuerta 3, que pide gente y datos que hoy no hay.
- **No audita la verdad.** Si el Estado publica todos los meses el mismo número falso, el archivo lo guarda con su huella.
- **Casi nadie lo va a abrir.** Su valor aparece el día que una serie cambia o desaparece, y ese día puede tardar.
- **Es de un proyecto con programa propio,** y se va a leer así.
- **Con una sola llave,** si la roban sale algo falso con firma válida. Se detecta comparando con el Estado.
- **El registro vale lo que valga la marca de InfoLEG.** La tarea 2.2 la prueba con treinta casos, que es poco.
- **El Estado puede desgastarlo gratis:** cambiar formatos, pasar a PDF, mover direcciones. Cada cambio queda anotado, pero una fuente que pasa a PDF deja de leerse.
- **Esta versión no fue atacada.** Es más chica que las dos anteriores y agrega poco, pero lo poco que agrega no lo probó nadie: las reglas de evento, la lista de normas base y la lista de pedidos.

---

## Registro

- **10/11/2026.** Versión 1. Sale de las cuatro rondas sobre la moneda, de un relevamiento de v2 y de una consulta a las fuentes oficiales.
- **10/11/2026.** Versión 2. Dos revisiones hostiles. Un fatal: la lista de firmantes vivía en el repositorio que administra el autor. Y la conclusión de que el plan no publicaba nunca. Se achicó a cinco series mensuales con dos firmas. Informes: `tablero-hostil-1-fraude-operacion.md` y `tablero-hostil-2-medicion-legal-politica.md`.
- **10/11/2026.** Versión 3. Cuatro revisiones hostiles y una comprobación de fuentes. Los revisores marcaron seis ataques como fatales, entre ellos la serie del Tesoro y la justificación misma. Quedó un archivo, un registro y cuatro pedidos. Informes: `tablero-v2-hostil-1-llaves-operacion.md`, `tablero-v2-hostil-2-estadistica.md`, `tablero-v2-hostil-3-litigio-poder.md`, `tablero-v2-hostil-4-lector.md` y `tablero-v2-comprobaciones.md`. Todos en `../specs/2026-11-10-moneda-anexos/`.
