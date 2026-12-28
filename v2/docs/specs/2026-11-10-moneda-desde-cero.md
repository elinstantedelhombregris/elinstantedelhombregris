# La moneda desde cero

> **Leer primero** `2026-11-10-moneda-consolidado.md`: ordena lo que quedó de todo este trabajo y manda donde se contradiga con este documento.

**Estado:** versión 2. Revisada por un teórico monetario y un equipo rojo, y probada con dos rondas de simulación. Es un diseño ideal: no modifica PLANMON ni ningún otro PLAN.
**Fecha:** 10 de noviembre de 2026.
**Documentos hermanos:** `2026-11-10-moneda-camino-corto.md` (bajo la ley vigente) y `2026-11-10-moneda-transicion.md` (el camino desde hoy hasta acá, con sus herramientas).

**La premisa.** Todo el conjunto de leyes y reglamentos monetarios se destruyó. Se construye desde cero, y en cada pieza queda dicho qué norma tuvo que caer para que esa pieza fuera posible.

**Marcas de verificación.** `[V]` leído en InfoLEG en esta sesión. `[L]` leído por un revisor legal, en parte en fuente primaria. `[P]` prensa o fuente secundaria. `[E]` memoria o estimación de un revisor. `[S]` resultado de la simulación, que es un modelo de juguete.

---

## 1. Lo que queda cuando no queda nada

Sin leyes sigue habiendo tres preguntas, y toda moneda las contesta bien o muere:

1. **¿Quién puede crearla?** Si alguien puede crearla gratis, la va a crear de más.
2. **¿Qué hay detrás?** Algo o alguien tiene que responder por cada unidad.
3. **¿Quién la acepta mañana?** Vale lo que valga para un desconocido.

La Argentina contestó mal siempre la primera: **el que puede crear dinero es el mismo que necesita plata.** El diseño no pone un emisor mejor. Saca la decisión de emitir.

---

## 2. Las cinco reglas

1. **La unidad es la canasta.** Todo se mide en lo que cuesta vivir acá.
2. **Nadie emite por decisión.** El dinero nace de un crédito a quien produce o trabaja, o de un depósito de reserva; muere cuando el crédito se paga o la reserva se retira.
3. **Todo saldo se canjea.** Quien tiene una canasta puede cambiarla, cuando quiera, por activo de reserva que ese día alcance para comprar la lista entera.
4. **Todo a la vista, verificado por otro.** Quien guarda canastas ajenas muestra su balance, y un tercero comprueba que sea cierto.
5. **Pagás con lo que tengas y salís cuando quieras.**

La consecuencia: **el Estado no tiene imprenta.**

**Qué cambió respecto de la versión 1.** La versión 1 no tenía la regla 3 y confiaba el valor de la canasta a una fórmula que frenaba el crédito («el freno»). La revisión mostró que eso dejaba el sistema sin ancla, y la simulación lo confirmó (sección 7).

---

## 3. Cómo funciona cada pieza

### 3.1 La canasta

**Qué es.** Una lista fija de bienes y servicios que representa lo que gasta un hogar. Una canasta (C) es esa lista.

**Cómo se mide.** Con un índice de precios de verdad, no con un promedio suelto: cada producto pesa según lo que pesa en el gasto. Lo producen al menos tres equipos independientes, uno de ellos fuera del país:

- Uno sobre compras verificadas, ponderadas por comprador para que nadie fabrique precios comprándose a sí mismo.
- Uno sobre relevamiento en la calle: ferias, almacenes de barrio, lo que no deja ticket. Sin esto, el índice mide solo la mitad formal.
- Uno sobre precios publicados en línea y por grandes comercios.

Si se apartan entre sí más de un margen fijo, salta una alerta pública. La regla de tres fuentes y alerta por desvío ya está en PLANMON.

**Cómo se publica.** Por adelantado, como la UF chilena: el valor de cada día de un tramo se conoce antes de que el tramo empiece `[P]`. Ese valor rige los contratos. El cambio de un activo por otro se hace siempre a precio de mercado del momento, para que nadie gane por saber el valor de mañana.

**Quién la cuida.** La lista se revisa cada cinco años, con ciudadanos sorteados y estadísticos, en un proceso lento y público. Las canastas por región y nivel de ingreso se publican como información; la unidad es una sola.

> **Se pudo porque cayó:** la prohibición de indexar (Ley 23.928, arts. 7 y 10, texto según Ley 25.561) `[V]`. Antes solo se podía pactar en una unidad ajustable en hipotecas, y en valores y contratos de obra a dos años o más (DNU 146/2017, art. 5) `[L]`.

### 3.2 Las casas

**Qué son.** Entidades de ahorro y crédito en canastas: cooperativas, mutuales, bancos, empresas. Entrar es libre. Quedarse exige:

- **Balance público, comprobado por un tercero.** Las reservas están en un custodio independiente que confirma el saldo todos los días.
- **Capital propio de 15 a 20% de lo prestado** `[E]`, que pierde primero, y responsabilidad ampliada de los dueños.
- **Reservas altas.** Entre un tercio y la mitad de los saldos, en activo de reserva (sección 3.3).
- **Calce de plazos.** La plata a la vista respalda reservas y crédito corto; el crédito largo se financia con ahorro largo.
- **Cláusula de opción.** Ante un pedido masivo de canje, la casa puede demorarlo un plazo fijo y corto pagando un interés de castigo. Está escrita de antemano, es igual para todos y vence sola. Así sobrevivió la banca libre escocesa `[E]`.

**Cómo nace una canasta.** De dos maneras. Una panadería pide 100 C para harina: la casa le acredita 100 C, que desaparecen cuando la panadería paga. O alguien deposita dólares: recibe canastas por lo que valen ese día, y los dólares pasan a ser reserva.

**Crédito cruzado.** Las empresas pueden darse crédito entre sí sin casa en el medio. También crea dinero, así que también lleva tope: una línea por empresa calculada sobre ventas verificadas y ciclos cortos de cancelación.

**Si una casa quiebra.** Pierden, en orden: los dueños, los ahorristas a plazo y al final quienes tenían plata a la vista. No hay seguro pagado por todos.

> **Se pudo porque cayó:** la exigencia de autorización previa para intermediar (Ley 21.526) y el delito de intermediación no autorizada (Código Penal, art. 310) `[L]`. Antes solo los bancos y las cajas de crédito cooperativas podían captar ahorro; las mutuales y cooperativas de crédito, no `[P]`.

### 3.3 El canje: el ancla

**El problema.** Si las casas dan demasiado crédito, hay demasiadas canastas y los precios en canastas suben.

**La regla.** Todo saldo se canjea por activo de reserva que ese día alcance para comprar la lista. Si la lista se encarece, cada saldo vale menos que eso en el mercado y conviene canjearlo. Los saldos canjeados desaparecen, la casa que prestó de más pierde reservas y tiene que dejar de prestar. Los precios vuelven. Nadie decide nada: lo hace el interés de cada tenedor.

**El activo de reserva.** Dólares y otros activos externos líquidos. La fuente natural existe: los argentinos tienen fuera del sistema entre US$255.000 y 262.000 millones `[P]`. Quien los deposita recibe canastas; no hace falta que el Estado junte reservas.

**Qué dice la simulación** `[S]`:

- Sin ancla, un auge de crédito multiplica los precios por 65 o más en diez años.
- Con canje, el desvío típico es de 1,5 a 2,2% y ante shocks grandes llega a entre 4 y 22%, y vuelve en 20 a 50 días.
- La pérdida de producto es de 0,1% o menos con reservas de la mitad de los saldos.
- **Las reservas mandan.** Con 20% de reservas el sistema quiebra ante shocks combinados; con 35% quiebra a veces; con 50% no quebró.
- Sobrevive a que la canasta se encarezca 30% en dólares y a un pánico que canjea 15% de los saldos en diez días.

> **Se pudo porque cayó:** el monopolio de emisión (Carta Orgánica del BCRA, art. 30) `[V]`, que prohibía todo instrumento privado capaz de circular como moneda. Y cayeron las restricciones para tener y mover activos externos (Ley 19.359 y normas cambiarias) `[L]`.

### 3.4 La Cámara

Las casas necesitan compensarse entre sí todos los días, y hace falta que alguien lo haga sin poder favorecer a nadie. Es un banco federal reducido a tres tareas:

1. **Liquidar** entre casas en activo de reserva. Sin esto, todas pueden expandirse juntas sin que ninguna quede debiendo.
2. **Publicar** la conciliación diaria de saldos y reservas de cada casa.
3. **Prestar en última instancia, por regla:** solo contra buena garantía, a tasa de castigo, por montos y plazos escritos.

No emite por decisión y no le presta al Estado. Es abierta, sin dueños dominantes, y solo puede expulsar a una casa por causales escritas.

> **Se pudo porque cayó:** el mandato amplio y discrecional del banco central (Carta Orgánica, art. 3) `[V]` y su facultad de prestarle al Tesoro (arts. 19 inc. a y 20) `[V]`. **No hizo falta que cayera la Constitución:** el art. 75 inc. 6 pide «un banco federal con facultad de emitir moneda» `[V]`, y la Cámara lo es, con una carta que no le deja decidir.

### 3.5 Pagar

- **Con cualquier cosa.** El precio está en canastas; el medio lo elige cada uno y el sistema convierte a precio de mercado.
- **De mano en mano.** Un saldo en canastas pasa de una persona a otra entre casas distintas.
- **Sin peaje.** Mover plata propia no paga nada.
- **Con papel.** Las casas emiten vales en fracciones de canasta, canjeables igual que un saldo, para quien no usa teléfono.

> **Se pudo porque cayó:** otra vez el art. 30 `[V]`. Y cayó el impuesto a los débitos y créditos (Ley 25.413), que cobraba seis por mil de cada lado y alcanzaba a las cuentas de pago `[L]`.

### 3.6 Guardar

- **Nadie tiene el interruptor.** Muchas casas, patrimonios separados, reservas en custodios distintos y la posibilidad de guardar con llave propia.
- **Embargo sí, corralito no.** Solo un juez, cuenta por cuenta.

> **No hizo falta que cayera nada.** Hoy no hay ninguna delegación vigente que permita congelar depósitos: las de 2019 y 2024 vencieron `[L]`. El peligro no es una norma en pie sino una ley nueva, y contra eso la defensa es la estructura.

### 3.7 El Estado sin imprenta

- Cobra y gasta en canastas, y se endeuda en canastas a la tasa que le pidan.
- No puede pagar con instrumentos propios ni obligar a las casas a comprarle deuda.
- Antes de quedarse sin imprenta junta un **fondo anticíclico de al menos 3% del PBI** `[E]`. La inflación era también la forma en que el Estado ajustaba en las crisis sin decirlo; sin ella necesita un ahorro explícito. En el corpus ese fondo ya existe.

> **Se pudo porque cayó:** la facultad de adelantarle fondos al Tesoro (Carta Orgánica, arts. 19 inc. a y 20) `[V]` y la obligación de determinar y pagar los tributos en pesos (Ley 11.683) `[L]`.

### 3.8 Los sueldos

En toda transición pierde quien queda cobrando en la moneda vieja. Los sueldos, jubilaciones y planes pasan a canastas antes que los precios, convertidos a su promedio real de los últimos cuatro a seis meses, como se hizo en Brasil `[E]`.

> **No hizo falta que cayera la ley laboral:** desde 2026 el salario ya puede pactarse «en moneda nacional o extranjera» (Ley de Contrato de Trabajo, art. 105, según Ley 27.802) `[L]`. Lo que tuvo que caer fue, otra vez, la prohibición de indexar.

---

## 4. Un día en ese país

| Quién | Qué le cambia |
|---|---|
| **Jorge, jubilado con la mínima** | Cobra en canastas: su jubilación compra lo mismo en diciembre que en marzo. No tiene que hacer nada |
| **Mabel, kiosquera** | Remarca cuando cambia el precio de una cosa, no cada semana por todas. Cobra con lo que el cliente tenga. Toma crédito corto medido en lo mismo que vende |
| **Una familia que alquila** | El alquiler y el sueldo están en la misma unidad. Su ahorro a plazo financia la hipoteca de otra familia |
| **Una PyME de 15 empleados** | Su deuda está en la unidad en que vende. No dedica horas a adivinar el tipo de cambio |
| **El Estado** | Sabe cuánto vale lo que prometió. Para gastar más tiene que convencer a alguien de que le preste |

---

## 5. Cuánto tarda

Aun sin ninguna ley en el camino, **entre tres y cinco años** `[E]`. Brasil tardó cerca de un año entre el arranque del plan (junio de 1993) y la moneda nueva (julio de 1994), y partía de un banco central que ya existía `[E]`. La etapa en que todo se expresó en la unidad duró cuatro meses, pero fue el final del recorrido, no el recorrido.

Lo que no se puede apurar: que el índice tenga historia, que las casas tengan reservas y que la gente haya visto quebrar una sin que se caiga el resto.

---

## 6. Lo que cayó y lo que eso permitió

Leída desde hoy, es la lista de lo que hay que cambiar. La última columna dice con qué acto se cambia.

| Lo que cayó | Qué permitió | Cómo se cambia hoy | Verif. |
|---|---|---|---|
| Ley 23.928, arts. 7 y 10 | La canasta como unidad de todo | Ley, mayoría simple | `[V]` |
| Carta Orgánica del BCRA, art. 30 | Saldos que se canjean y pasan de mano en mano; vales | Ley | `[V]` |
| Carta Orgánica, arts. 19 a) y 20 | El Estado sin imprenta | Ley; en trámite | `[V]` |
| Carta Orgánica, art. 3 | La Cámara sin discreción | Ley; en trámite | `[V]` |
| Ley 21.526 y Código Penal, art. 310 | Las casas con entrada libre | Ley (lo penal no admite decreto) | `[L]` |
| Ley 19.359 y normas cambiarias | Reservas en activos externos | Comunicación del BCRA | `[L]` |
| Com. «A» 7506 y 7759 del BCRA | Reservas y pagos con activos digitales | Comunicación del BCRA | `[L]` |
| Ley 25.413 | Mover plata propia sin peaje | Decreto para la alícuota; ley para eliminarlo | `[L]` |
| Ley 11.683 | Impuestos y presupuesto en canastas | Ley; los planes de pago, por resolución | `[L]` |
| Seguro de depósitos (Ley 24.485) | Que pierda primero quien presta mal | No hace falta tocarlo: las casas quedan afuera | `[L]` |

**Lo que no hizo falta que cayera.**

- **La Constitución.** Un banco federal que existe y no decide alcanza. La reforma constitucional (dos tercios del Congreso y una convención) solo haría falta para cerrarlo `[L]`.
- **La ley laboral.** Ya admite otra moneda `[L]`.
- **La exhibición de precios.** Ya admite otra moneda además del peso `[P]`.
- **La libertad de pactar la moneda de un contrato** (Código Civil y Comercial, arts. 765 y 766) `[V]`.
- **Las normas de emergencia.** No hay delegación vigente `[L]`.
- **El art. 126 de la Constitución**, que impide a las provincias emitir. Conviene que siga: es la puerta de las cuasimonedas.

**Lo que hubo que volver a levantar.** Ocho reglas:

1. El saldo es de su titular; solo un juez puede tocarlo, cuenta por cuenta.
2. Los contratos en canastas se cumplen en canastas.
3. Mentir en el balance es fraude, y el custodio que confirma en falso responde.
4. Toda casa cumple capital, reservas, calce y cláusula de opción.
5. Todo saldo se canjea por activo de reserva al valor de la lista.
6. La lista de la canasta y las reglas de la Cámara solo cambian por un proceso lento y público.
7. Los datos de compras alimentan el índice sin identificar a nadie.
8. El Estado no puede obligar a nadie a prestarle ni pagar con instrumentos propios.

---

## 7. Lo que mostró la revisión

**El teórico monetario: «no funciona como estaba escrito».** Sin canje, el nivel de precios queda indeterminado. El freno medía el tope contra un capital que sube con los precios. Faltaba un activo de liquidación entre casas. Las tres cosas están corregidas en las secciones 3.3 y 3.4.

**El equipo rojo: tres agujeros.** El crédito cruzado creaba dinero por fuera del ancla; había tres puntos únicos de captura (quien compensa, quien junta los datos y quien custodia); y publicar el valor de mañana con conversión inmediata regalaba una ganancia. Corregido en 3.1, 3.2 y 3.4.

**La simulación** `[S]`, comparando anclas ante los mismos shocks:

| Ancla | Desvío típico | Ante todos los shocks juntos | Pérdida de producto |
|---|---|---|---|
| Ninguna | — | Los precios se disparan | — |
| El freno (versión 1) | 2 a 4% | Se satura; 20 a 45% durante meses | 27% |
| Regla de tasa | 0,6% solo con ruido | Inestable | — |
| **Canje con reservas de la mitad** | 2,7 a 3,8% | 15 a 20%, sin quiebras | 0,1% o menos |

El freno queda como herramienta secundaria: sumado al canje baja las quiebras cuando las reservas son escasas, a costa de más pérdida de producto.

---

## 8. Lo que sigue sin probarse

1. **El canje al valor de una lista no tiene antecedente a escala de un país.** La idea es de economistas de los años 70 y 80 (Black, Fama, Hall, Greenfield y Yeager) y nunca se implementó `[E]`. La simulación es un modelo de juguete: no tiene expectativas, ni quiebras de empresas, ni dice quién arbitra y con qué capital.
2. **Reservas de la mitad es mucho.** Es casi una caja de conversión a medias. Menos reservas dan más crédito y más riesgo; el número hay que calibrarlo con un modelo mejor.
3. **El activo de reserva es el dólar**, con lo que el sistema depende de poder tenerlo y moverlo. Un corte de corresponsalía bancaria lo golpea.
4. **La transparencia acelera las corridas.** Un balance visible deja ver el problema antes, y también deja huir antes. La cláusula de opción existe para eso.
5. **El índice es el corazón y el blanco.**
6. **Lo destruido se puede volver a escribir.** La primera quiebra de una casa va a traer el pedido de un seguro pagado por todos. Lo que protege es que millones usen el sistema y hayan visto antes una quiebra ordenada.
