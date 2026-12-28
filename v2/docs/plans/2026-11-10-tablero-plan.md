# El Tablero: plan de trabajo

> **Spec:** `../specs/2026-11-10-moneda-consolidado.md`, sección 10.
> **Estado:** versión 4. De sus tres piezas, la tercera se empezó: el análisis se escribió y se atacó el 10/11/2026 (sección 3). Los pedidos y las capturas, sin empezar.
> **Qué pasó con las anteriores:** el plan se escribió tres veces y se atacó tres veces. No pasó ninguna. Esta versión es lo que quedó en pie las tres veces. Casi no tiene nada que construir.
> **Producción:** no toca `v2/`.

**Marcas.** `[V]` leído por un revisor en la fuente primaria el 10 de noviembre de 2026; dice cómo. `[C]` consultado ese día: el archivo o el servicio respondió como se describe. `[P]` página oficial o prensa, sin comprobar. `[E]` estimación o memoria de un revisor. `[?]` no se pudo determinar. *En cursiva y con «propuesta mía»* va lo que no salió de ninguna revisión.

**Quiénes revisaron.** Modelos de lenguaje con un rol asignado. Ninguna persona.

---

## La conclusión

**No hay un Tablero que una persona sola pueda sostener.** Diez revisores en tres rondas fueron sacando piezas, y lo que quedó no es una publicación ni una infraestructura. Son dos acciones chicas y una decisión:

1. **Pedirle al Estado, por la ley de acceso a la información, los datos que hoy no publica.** Es lo único que produce información nueva. Ninguna ronda lo sacó.
2. **Hacer que un archivo público de terceros guarde los pocos archivos oficiales que hoy nadie guarda.** Son unos cinco.
3. **Decidir si el proyecto dice lo que piensa con su firma.** Un revisor lo propuso en lugar de todo lo demás. Después se escribió y se atacó: la primera versión no pasó, y de ella quedó un núcleo que se puede comprobar con fecha (sección 3).

**Lo que las rondas separaron.** El plan mezclaba dos cosas que no conviven en una persona:

- **Un instrumento** que se presenta como neutral. No puede opinar ni calcular, y entonces no le queda nada que una persona pueda sostener ni que alguien necesite.
- **Una voz** que firma lo que piensa. Puede calcular y concluir, porque responde con su nombre.

El proyecto ya tiene la voz. El instrumento pide una institución. *La formulación es mía; sale de cruzar los cuatro informes de la tercera ronda.*

---

## Lo que cayó en la tercera ronda

Los cuatro revisores marcaron diez ataques como fatales.

| Pieza de la versión 3 | Qué la mató |
|---|---|
| **El archivo propio como prueba** | Un archivo con su huella prueba que el autor lo tiene. No prueba que el Estado lo publicó. Si el instituto dice «nunca publicamos eso», queda la palabra del autor, que tiene un programa monetario propio, contra la del instituto. La cadena de huellas la arma el mismo que captura |
| **El archivo propio como necesidad** | El Estado ya guarda casi todo. El instituto sigue sirviendo sus planillas fechadas desde 2018 `[C]`. El banco central sirve la historia de sus series, incluso de las que cortó `[C]`. Bajarlo a diario es guardar lo mismo 365 veces |
| **La justificación** | «Series que se cortan y archivos que se reescriben»: de la serie cortada se sigue sirviendo todo lo anterior, y el archivo que se reescribe tiene sus versiones fechadas. En todo este trabajo no hay un solo caso documentado de un número cambiado cuyo valor anterior no se pudiera recuperar |
| **La lista de eventos** | El archivo de precios se reescribe cada mes por diseño y la interfaz del banco central «publica» unos 250 días por año `[E]`. Un detector por bytes da cientos de avisos falsos por mes, porque las planillas y los PDF llevan fechas adentro `[E]`. Nadie lee esa lista |
| **«Discontinuó»** | Un bloqueo también hace faltar el período. La regla terminaba diciendo «el Estado no publicó», justo lo que el plan juraba no decir |
| **El registro mecánico** | InfoLEG no marca «cambios de regla». Marca «normas que modifican y/o complementan», sin distinguir `[V]`. Para la ley de administración financiera son 1.946 entradas, unas 1.100 de ellas resoluciones de deuda `[V]`. Para la Carta Orgánica son 96, con circularizaciones de saldos y designaciones `[V]`. Y lo que movió metas y métodos en estos años vino de otros actos: comunicaciones del banco, notas del instituto, resoluciones `[E]` |
| **El registro, además** | InfoLEG ya publica esa lista en la página de cada ley `[V]`. Eran cinco enlaces |
| **El informe anual** | En un año tranquilo dice «se publicó lo previsto». En uno movido, la prensa lo contó antes. Y es la única prosa: ahí se rompe el «sin adjetivos» |
| **Publicar valores del banco central con el nombre del proyecto** | El banco prohíbe el uso «de campaña» sin autorización, y quien decide qué es campaña es el banco. El sitio que lo enlazaría tiene campañas, y el archivo se presenta como paso 1 de un programa monetario |
| **La imagen del fiscal de mesa** | El acta vale porque la firma también el fiscal del otro partido. Acá no hay nadie del otro lado de la mesa |
| **La llave** | Nadie firma a mano un archivo diario. Enchufada al servidor, firma cualquier cosa. Le da un aire de prueba que no tiene |
| **«Sus errores están en revisión», en PLANMON** | Anunciarlo la semana en que se abre un archivo monetario regala el titular. Los errores de hecho se corrigen con fe de erratas; no se anuncian |
| **Quien revisa, con nombre** | Si es un simpatizante, su nombre no suma. Si es alguien de peso, su nombre es el blanco |

Los informes están en `../specs/2026-11-10-moneda-anexos/`, con el prefijo `tablero-v3-hostil-`. La versión 3 del plan quedó guardada ahí como `tablero-plan-version-3.md`.

---

## Lo que ninguna de las tres rondas sacó

- **El pedido al Estado.** Cambió de destinatario y de forma, pero estuvo en las tres versiones y ningún revisor propuso sacarlo.
- **Sin colores, estados ni adjetivos** en lo que se presente como instrumento.
- **Sin plata ajena, sin datos de personas, sin fondos públicos.**
- **La fe de erratas a la vista.**
- **Fuera de la plataforma.**

---

## 1. Los pedidos

### Lo que dice la ley

Ley 27.275, leída en InfoLEG `[V]`:

- **Pide cualquier persona,** sin decir para qué y sin abogado (art. 4). Tiene que identificarse (art. 9).
- **El banco central está obligado** (art. 7, inciso o).
- **Es gratis** (art. 6).
- **Se entrega lo que existe.** No hay obligación de procesarlo ni de armar un cuadro (art. 5).
- **Quince días hábiles,** prorrogables otros quince por acto fundado (art. 11).
- **El silencio vale como negativa injustificada.** La negativa la firma la máxima autoridad (art. 13).
- **Hay dos vías contra una negativa:** el amparo (art. 14) o el reclamo ante la Agencia de Acceso a la Información Pública (art. 15). Las dos vencen a los cuarenta días hábiles.
- **La excepción que más importa acá:** lo que ponga en peligro el funcionamiento del sistema financiero o bancario (art. 8, inciso b). No hay una excepción cambiaria ni monetaria. Lo que se pueda separar se entrega con tachas (art. 12).

### Cómo se piden

El revisor que leyó la ley cambió cuatro cosas de la versión 3.

- **Documentos, no series.** «Los pases mes por mes» se contesta con «no existe en esa forma». Un documento concreto no deja ese margen.
- **Antes de pedir, leer a mano lo que ya está publicado.** Un pedido de algo que ya es público cuesta crédito.
- **Se publica cada pedido el día en que se presenta.**
- **El silencio se informa con una frase fija:** «venció el plazo; la ley lo trata como negativa sin fundamento; no se reclamó».

| A quién | Qué | Qué puede pasar `[E]` |
|---|---|---|
| Al banco central | El documento que registra a qué precio le vendió dólares al Tesoro | Que conteste «el de referencia del día», que no informa |
| Al banco central | Los pases, en agregados por tipo de contraparte | Negativa por el inciso b |
| A la Tesorería | Un reporte existente sobre lo devengado y no pagado | «No existe en esa forma». Se puede aproximar con Presupuesto Abierto, que publica lo devengado y lo pagado `[C]` |
| A Hacienda | Cuándo y por qué reescribe sus planillas mensuales | Sin antecedente |

**Lo que el análisis cambió en esta tabla** (10/11/2026, sección 3). Al hacer la cuenta apareció un pedido mejor que los cuatro, y dos se achicaron:

- **El pedido nuevo, y el primero:** las compras y ventas de títulos del Tesoro por el banco central en el mercado secundario, por plazo. Ese documento existe: el banco se lo entrega al FMI por el acuerdo vigente `[V]` (memorando técnico, sección de datos). Hoy se publica solo el neto, mezclado con gastos y futuros.
- **El precio de los dólares** ya no es una incógnita entera. En siete de las nueve compras de 2026, los datos publicados dan el tipo de cambio mayorista del día anterior `[C]`. Quedan dos, del 5 de febrero y el 30 de marzo, que dan entre 3% y 6% menos y no se explican. El pedido se reduce a esas dos fechas.
- **Los pases** estuvieron en cero todo 2026 `[C]`. Lo que el banco usa desde julio de 2025 son operaciones de corto plazo que sí publica en saldo. El pedido por contraparte pierde casi todo su objeto.
- **Otro pedido posible:** cuáles son las «ganancias realizadas» que quedaron en la cuenta del Tesoro. El FMI dice que lo son; el banco no publica cuáles `[C]`.

**El pedido al fondo previsional espera.** Según la prensa ya publica su cartera cada mes `[P]`. Su sitio bloquea el acceso automático `[V]`: hay que leerlo a mano antes de pedir.

### Lo que «no se litiga» no cubría

La versión 3 decía que una negativa también es un documento, y que no se litiga. El revisor mostró el costo: si nunca se reclama, el fundamento de la negativa nunca se prueba, y la plantilla de negativa se vuelve costumbre para el que venga después.

- **El reclamo ante la Agencia no es litigar.** Se usa cuando el fundamento de la negativa es formal.
- **Los pases no se reclaman sin un abogado.** Si la Agencia confirma una negativa sobre secreto financiero, el precedente perjudica a otros.

### Lo que hay que aceptar

Quien pide es el fundador de un proyecto con programa monetario, y se identifica. Los dos titulares posibles son «pidió lo que ya era público» y «el banco central le negó datos a un dirigente». El segundo es un hecho del proyecto, no de un instrumento neutral. Si ese costo no se acepta, no se pide nada.

---

## 2. Las capturas

**Qué.** Pedirle una vez por mes a un archivo web público que capture las direcciones oficiales que hoy nadie guarda, y llevar una lista de esas capturas.

**Por qué un tercero.** La copia de una parte interesada no prueba nada frente al Estado. La de un archivo neutral, sí.

**Cuáles.** Lo que la comprobación encontró sin dueño:

| Dirección | Qué se encontró |
|---|---|
| Las planillas mensuales de cuentas públicas de Hacienda | Se reescriben en la misma dirección: enero y febrero de 2026 se modificaron el 16 de abril, y diciembre de 2025 el 19 de febrero. El archivo público no tiene ninguna captura `[C]` |
| El PDF del balance semanal del banco central | Ninguna captura en su dirección actual `[C]` |
| El archivo de precios del instituto, de dirección fija | 13 capturas en tres años, con huecos de hasta cinco meses `[C]`. El instituto conserva aparte sus planillas fechadas |

**Lo que no se sabe.** Si el archivo público captura planillas y PDF de esos sitios cuando se le pide `[E]`. Es lo primero que hay que probar. Si no los captura, esta pieza no existe: un punto de captura propio vuelve a poner al autor en el lugar del testigo.

**De qué depende.** De un solo tercero, que estuvo semanas caído en 2024 y que retira dominios cuando su dueño lo pide `[E]`. Es el mismo riesgo que corre todo el periodismo de datos.

**Si un día importa de verdad:** un acta notarial ese mismo día `[E]`.

---

## 3. La decisión: si el proyecto firma lo que piensa

**La propuesta de un revisor.** Las rondas mataron publicar series recurrentes bajo controles que una persona no puede cumplir. No mataron firmar un análisis, que es lo que hace cualquier economista o periodista. La regla «sin veredictos ni cálculos», aplicada a todo, dejaba al proyecto mudo sobre su propia pregunta: si el Tesoro se financia con el banco central.

**Qué sería.** Un texto firmado y fechado, en la bitácora, como opinión:

- Con las fuentes y la cuenta a la vista.
- Con la lista de las vías que **no** se ven, cada una al lado de su pedido. Sin esa lista, «por lo visible no hay financiamiento» se lee como aval.
- Leído por un economista de afuera antes de salir.
- Con fe de erratas en cinco días hábiles.

**Lo que tiene en contra.**

- **No fue atacado.** En este trabajo, cada pieza que agregó un revisor cayó en la ronda siguiente.
- **Cita números del banco central,** y sigue en pie la duda de qué entiende el banco por «campaña». Citar cifras con su fuente en una nota es lo que hace toda la prensa, pero quien califica es el banco.
- **Se va a leer como la línea del proyecto.** Y la conclusión de todo este trabajo, «primero las cuentas en orden», no está adoptada: el corpus propone mucho gasto. Publicar el análisis la vuelve pública antes de decidirlo.
- **PLANMON.** Es lo primero que le van a contestar.

*Mi recomendación:* uno solo, no una serie. Escribirlo, atacarlo como texto con el mismo método y recién entonces decidir si sale. Un texto se puede atacar entero; un plan de textos, no.

### Qué pasó cuando se lo escribió y se lo atacó (10/11/2026)

El autor eligió escribirlo. Se hizo la cuenta de 2026 con la API pública del banco central, se escribió una versión 1 de unas 3.000 palabras y la atacaron cuatro revisores: cuentas y fuentes, economista monetario, «inútil o ya existe», y firma y poder.

**La versión 1 no pasó.** Los cuatro dijeron que así no se publica: 8 ataques marcados como fatales, 35 graves y 39 manejables. Lo que cayó:

- **La tesis.** «Que el Tesoro reciba plata del banco es que le dio, y a eso lo llamo financiamiento» dice que sí por definición, y vale igual para cualquier banco central que gire utilidades.
- **Doce errores de hecho míos.** Los más graves: dije que no le prestó, y las planillas de la Tesorería muestran 2,28 billones de adelantos renovados; dije que las compras de bonos no se publican, y la hoja de notas del propio banco, que no leí, dice dónde están; dije que el Tesoro no puso un peso en la calle, y en junio puso 4,76 billones.
- **La novedad.** El dato central (24,4 billones = 18,4 que volvieron al banco + 6 que quedaron) se publicó en mayo, con las dos posturas. El texto no citaba a nadie.
- **El momento.** La reforma de la Carta Orgánica puede votarse el 18/11 y el número oficial del FMI llega en diciembre.

**Lo que quedó.** Esta vez la pieza no desapareció. Los cuatro coinciden en un núcleo:

- Seguir la plata día por día después de mayo, con datos del banco.
- **El precio de la recompra de letras.** El Tesoro pagó 64% del valor nominal `[V]` (resoluciones 27 y 30/2026) y el banco las tenía anotadas a alrededor de 40% `[E]`. La diferencia, unos 7 billones `[E]`, es ganancia del banco en 2026 y puede girarse en 2027. Lo propuso el revisor economista.
- El decreto 594/2026, que anotó esa plata como recurso del presupuesto `[V]`.
- Una prueba con fecha: mayo de 2027, cuando el banco publique su resultado de 2026.

**La versión 2** está en `../editorial/2026-11-10-tesoro-banco-central-borrador.md`: una cuarta parte más corta (unas 2.100 palabras de cuerpo contra 2.900; un revisor pedía 1.200), sin la discusión por la palabra, con los errores corregidos. **No fue atacada.** Su encabezado lista seis condiciones antes de salir; las juntaron los revisores:

1. Que lo lea un economista de carne y hueso, con el encargo de atacarlo. Era condición de este plan y la versión 1 no la cumplía.
2. Que el autor corra el programa y abra cada fuente.
3. Que antes salga la fe de erratas del plan monetario (D3).
4. Que D4 esté decidida al menos en su versión angosta: que el Estado no debe financiarse con el banco central.
5. Que pase la sesión de Diputados y, si llega antes del 15/12/2026, el informe del FMI.
6. Que se decida la firma y si se presentan los pedidos (D1).

El registro completo, con la tabla de mis errores, está en `../specs/2026-11-10-moneda-anexos/analisis-tesoro-bcra/LEEME.md`.

---

## Decisiones del autor

| # | Decisión | Lo que dijeron las rondas |
|---|---|---|
| D1 | **Si se presentan los pedidos** | Es lo único que todos dejaron en pie. Tiene costo político y lleva nombre y documento |
| D2 | **Si se publica el análisis** | Se escribió y se atacó. La versión 1 no pasó; hay una versión 2 sin atacar, con seis condiciones. Sección 3 |
| D3 | **Qué se hace con los errores de hecho de PLANMON** (D-153) | Corregirlos con fe de erratas: el texto viejo de los arts. 765 y 766 y la cascada que lo ubica en el año 2. No anunciar una «revisión». El registro de deudas, que se publica entero, ya los nombra |
| D4 | **Si el proyecto adopta la conclusión del consolidado** | Es la decisión 1 de su sección 11. Un revisor mostró que cualquier cosa que se publique sobre este tema la vuelve pública antes de tomarla |

---

## Tareas

- [ ] **1** `[autor]` Resolver D1 a D4.
- [ ] **2** Leer a mano qué publican hoy el fondo previsional, la Tesorería y el banco central sobre los cuatro puntos de la tabla.
- [ ] **3** Redactar cada pedido como pedido de un documento. Que un abogado lea el de los pases.
- [ ] **4** `[autor]` Presentarlos, y publicar cada uno ese día.
- [ ] **5** Anotar la fecha en que vence cada plazo y la fecha en que vence el reclamo.
- [ ] **6** Probar si el archivo público captura las tres direcciones de la sección 2.
- [ ] **7** Si las captura: un recordatorio mensual y una lista de capturas en un archivo de texto. Sin servidor, sin base, sin llave.
- [x] **8** Solo si D2 es sí: escribir un análisis y atacarlo antes de publicarlo. *Hecho el 10/11/2026: la versión 1 no pasó; quedó una versión 2.*
- [ ] **9** `[autor]` Correr `analisis-tesoro-bcra/cuenta.py` y abrir cada fuente que cita la versión 2. Resolver sus siete marcas entre corchetes (todas en las notas al pie) y el enlace pendiente al programa.
- [ ] **10** `[autor]` Dársela a leer a un economista de afuera, con el encargo de atacarla.
- [ ] **11** Después de la sesión de Diputados y del informe del FMI: actualizar la versión 2 con el texto sancionado y el número oficial. Fecha tope para decidir: 15/12/2026.
- [ ] **12** En mayo de 2027, mirar el resultado de 2026 del banco central: si trae una ganancia por recompra de letras del orden de 7 billones y si se gira.

---

## Lo que no se construye

Un archivo propio, un descargador diario, una cadena de huellas, una lista de eventos, un registro de normas, una página con tablas, un informe anual, una llave de firma, un repositorio aparte. En lugar del registro, cinco enlaces a las páginas de InfoLEG.

**Lo que queda del otro lado de una institución.** Cualquier publicación recurrente que sume, reste o clasifique: el financiamiento por su efecto, lo devengado menos lo pagado, el índice sin regulados. Las condiciones que juntaron las tres rondas siguen valiendo para quien lo haga: la regla registrada antes de ver los datos, el cálculo repetido por alguien de afuera, dos firmas con recuperación de llaves, una prueba de lectura con gente reclutada afuera, y una entidad. No son para una persona.

---

## Lo que este plan no resuelve

- **No muestra si el Estado se financia con el banco central.** Ninguna versión del Tablero llegó a mostrarlo. El análisis lo contesta en parte, para 2026 y hasta el 2 de noviembre, y deja dicho qué no se ve.
- **Los pedidos pueden volver con cuatro negativas.** Eso también informa, pero poco.
- **Las capturas pueden no funcionar.** No se probó.
- **La versión 2 del análisis no fue atacada.** La versión 1 sí, y no pasó.
- **Los revisores son modelos.** Sobre los pedidos conviene un abogado de verdad antes de presentar nada.
- **Esta versión tampoco fue atacada.** Pero ya casi no agrega nada: de sus tres piezas, la primera estuvo en todas las versiones y la segunda reemplaza un sistema por un recordatorio. La tercera es la única nueva, y por eso va como decisión y no como tarea.

---

## Registro

- **10/11/2026.** Versión 1. Ocho etapas, diecinueve herramientas, doce series, dos firmas sobre tres, entidad y seguro.
- **10/11/2026.** Versión 2. Dos revisiones hostiles. Un fatal: la lista de firmantes vivía en el repositorio del autor. Quedaron cinco series mensuales.
- **10/11/2026.** Versión 3. Cuatro revisiones hostiles y una comprobación de fuentes. Seis ataques marcados como fatales, entre ellos la serie del Tesoro y la justificación. Quedaron un archivo, un registro, cuatro pedidos y un informe anual.
- **10/11/2026.** Versión 4. Cuatro revisiones hostiles, dos de ellas con lectura de las fuentes en vivo. Diez ataques marcados como fatales. Quedaron los pedidos, las capturas por un tercero y una decisión.
- **10/11/2026.** El análisis firmado (D2). Versión 1 escrita y atacada por cuatro revisores: 8 fatales, 35 graves y 39 manejables; no pasó. Quedó un núcleo comprobable (el precio de la recompra de letras y lo que pase en mayo de 2027) y una versión 2 sin atacar, con seis condiciones. Las tres deudas de este trabajo se renumeraron a D-153, D-154 y D-155 porque otra sesión ya había publicado una D-152.
- **10/11/2026, noche.** Fuera del plan: se escribió «El banco mínimo» (`../specs/2026-11-10-moneda-banco-minimo.md`), por la pregunta de si haría falta volver a armar el Banco Central, y se lo atacó dos veces. Ronda 1, seis revisores: 3 fatales, 30 graves y 37 manejables. Ronda 2, cuatro revisores: 1 fatal, 24 graves y 23 manejables. Ninguna versión pasó como estaba; la versión 3 es lo que quedó. Pesa sobre D4: la respuesta depende de si la moneda sigue siendo el peso, y la dolarización nunca tuvo ronda hostil. Refuerza el primer pedido de la sección 2: el proyecto de reforma, leído, no trae ningún deber de publicar cada operación. Suma un pedido posible: la composición, título por título, de la cartera de títulos del Tesoro que tiene el banco.

Todos los informes están en `../specs/2026-11-10-moneda-anexos/`. Las versiones 1 y 2 no se guardaron como archivo; lo que cambió entre una y otra está en los informes `tablero-hostil-*` y `tablero-v2-hostil-*`.
