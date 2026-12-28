# La moneda: análisis hostil

> **Leer primero** `2026-11-10-moneda-consolidado.md`: ordena lo que quedó de todo este trabajo y manda donde se contradiga con este documento.

**Estado:** versión 1. Síntesis de ocho revisiones hostiles y una tercera ronda de simulación. No modifica los otros documentos ni ningún PLAN.
**Fecha:** 10 de noviembre de 2026.
**Qué se atacó:** `2026-11-10-moneda-desde-cero.md` (el diseño ideal, versión 2) y `2026-11-10-moneda-transicion.md` (el camino, versión 1).

**El método.** Cada revisor tenía que demostrar que el diseño fracasa o hace daño. Solo valían ataques con lógica: premisa, mecanismo, consecuencia. No valían «nunca se hizo» ni «suena a locura». Cada ataque, y cada éxito, llevaba al menos tres pasos de «¿y después qué?». Cada ataque se clasificó como fatal, grave con arreglo o manejable.

**Marcas.** `[S]` simulación de juguete. `[E]` estimación de un revisor. `[P]` fuente secundaria. `[V]` leído en InfoLEG. Las cifras en dólares son órdenes de magnitud estimados.

---

## 1. El veredicto

**Nadie encontró una contradicción lógica en la idea de fondo:** separar la unidad de cuenta del medio de pago y sacarle a alguien la decisión de emitir.

**El diseño ideal tal como está escrito no pasa.** Los revisores clasificaron como fatales diecisiete ataques: dieciséis contra el diseño y uno contra el camino. Uno de los dieciséis no se sostiene (sección 2, nudo 2). No son diecisiete problemas: se anudan en cuatro.

| Nudo | Quiénes lo encontraron | Juicio |
|---|---|---|
| **1. La unidad no puede ser una canasta de consumo pura** | Banquero central, trabajo, estadístico, conducta, simulación | Se sostiene. Es el hallazgo más profundo |
| **2. El ancla por canje con reservas en dólares guardadas por las casas no aguanta a escala de un país** | Finanzas internacionales, conducta, banquero central, fraude, simulación | Se sostiene |
| **3. El último tramo no tiene quién lo vote, y el anteúltimo es una trampa si se entra sin él** | Operador de poder, banquero central | Se sostiene |
| **4. Los riesgos del primer día no son monetarios** | Fraude, litigante | Se sostiene, y tiene arreglo barato |

**Lo que ocho revisores hostiles dijeron que no hay que tocar:**

- Separar la unidad del medio de pago y publicar el valor por adelantado.
- Que el valor sea algo que cualquiera comprueba, y no una promesa del Estado.
- Que el tipo de cambio contra el dólar flote. Es lo que mató a la Convertibilidad, y acá está corregido.
- Avanzar por condición, sin llamarlo moneda y con los criterios de cierre publicados antes.
- Metodología abierta y varios productores que se vigilan.
- Que ningún peso ajeno pase jamás por el proyecto.
- Que el asalariado tenga una vara pública que no controla el Estado.

---

## 2. Los cuatro nudos y sus cadenas

### Nudo 1 — La unidad

**El ataque.** La versión 2 mide todo en una canasta de consumo: sueldos, deudas, ahorro. Eso le promete a todo el mundo poder de compra constante.

**¿Y después qué?**

1. Llega un año malo: sequía, caída de los precios de exportación, salida de capitales. El país es más pobre. Los sueldos y las deudas en la unidad no bajan.
2. La empresa en problemas ya no puede esperar que la inflación le baje el costo. Propone una rebaja que el sindicato rechaza, o despide a los de menor antigüedad. Los deudores no pueden pagar.
3. Las casas pierden capital por la mora y cortan el crédito, lo que trae más despidos. Es Chile en 1982 `[E]`.

**Por qué se sostiene.** Una unidad que promete que todos compran siempre lo mismo promete algo que el país no puede cumplir en un año malo. Alguien tiene que absorber el golpe. Con inflación lo absorbe el más lento en ajustar. Con una unidad real, lo absorbe el que pierde el empleo.

**Lo que agregó el estadístico.** Una unidad de cuenta y una medida del costo de vida son dos objetos distintos. La primera tiene que ser difícil de torcer y no se puede corregir hacia atrás, porque un error es plata ya liquidada. La segunda tiene que ser amplia. Además:

- El alquiler se ajusta por la canasta y está dentro de la canasta: se empuja a sí mismo.
- Una lista fija cinco años sesga la unidad entre 1 y 2 puntos por año `[E]`: de 22 a 49% en un contrato a veinte años.
- La mediana de tres productores no es un índice: salta de uno a otro.

**Lo que agregó conducta.** «Canasta» es la palabra de la línea de pobreza. Un sueldo de 0,7 canastas le dice a alguien todos los meses que no le alcanza.

**Lo que dijo la simulación** `[S]`, pérdida de producto en el peor trimestre:

| Shock | Sin ancla | Canje estricto sobre precios | Canje sobre ingreso nominal |
|---|---|---|---|
| Caída de oferta severa | 4% (y 11% de inflación) | 10% | 6% (y precios 16% arriba) |
| Parada súbita de capitales | Inflación | 50%, con insolvencia | 7% |
| La reserva pierde 30% de valor | — | 8% | 2% |

La regla que yo había imaginado como arreglo, «perdonar» la suba de precios mientras dure el shock, fue la peor: deja subir los precios y después no bajan. Queda descartada.

**Los arreglos propuestos, que convergen.** Tres revisores llegaron al mismo lugar por caminos distintos: que la unidad siga los ingresos y no los precios.

- Banquero central: atar la unidad a un índice de salarios.
- Estadístico: un núcleo de 30 a 60 bienes muy medibles, mezclado con salarios para contratos largos.
- Trabajo: reparto de riesgo atado a un indicador objetivo.

**¿Y después qué, con el arreglo?**

1. Llega el año malo. La unidad pierde algo de poder de compra para todos a la vez, por regla y a la vista.
2. Los deudores pagan menos y hay menos mora. Los ahorristas en la unidad también pierden, y algunos se van al dólar.
3. El ajuste se reparte y no cae en el despido. El costo: la promesa ya no es «compra siempre lo mismo» sino «vale siempre la misma parte de lo que el país gana».

**Lo que el arreglo no resuelve.** Medir ingresos con 45% de informalidad. Y quien fija los salarios públicos mueve el promedio. A los que no pueden compartir un golpe (jubilación mínima, planes) hay que garantizarles la canasta de consumo aparte, como piso explícito pagado por el Estado.

### Nudo 2 — El ancla

**El ataque.** La versión 2 ancla el valor en una regla: todo saldo se canjea por dólares que alcancen para comprar la lista. Para eso las casas guardan en reserva entre un tercio y la mitad de los saldos.

**Cadena A: los dólares no vienen.**

1. Hacen falta entre US$40.000 y 70.000 millones para las casas, y otros 50.000 a 60.000 para canjear los pesos que queden. Las reservas brutas del banco central rondan los US$48.500 millones `[P]`.
2. Tienen que salir del colchón. Quien guarda dólares en casa lo hace para no depender de nadie, y además la unidad lo protege peor que el dólar en una devaluación. Para convencerlo hay que pagarle 6 a 10% real, y eso lleva los préstamos a 15-18% real `[E]`.
3. El crédito queda igual que hoy (13 a 19% del PBI), o las reservas no alcanzan y el sistema es frágil.

**Cadena B: la demora es un corralito.**

1. Una casa usa la cláusula que le permite demorar el canje.
2. El balance público lo muestra en vivo. Es una corrida con tablero, y las demás casas demoran también.
3. Eso es un corralito de hecho. Sigue una ley de rescate, y con ella vuelven el seguro pagado por todos y la imprenta.

**Cadena C: una sola casa rompe a todas.**

1. Una casa de entrada libre se usa para lavar dinero.
2. El banco del exterior que opera los dólares corta la relación, o la reduce para todas.
3. El canje de todo el sistema queda en papel, porque la reserva es el dólar.

**Lo que dijo la simulación** `[S]`. Con reservas de 35%, una huida del dinero o una parada súbita derrumban el sistema: la mora se come el capital, el crédito se frena y no vuelve. Con 50% aguanta, pero solo si los precios bajan con facilidad. El modelo exagera ese derrumbe, pero la dirección coincide con los tres ataques.

**Lo que no se sostiene de este nudo.** El estadístico llamó fatal a una «circularidad»: si todo está en canastas, la canasta vale uno por definición. No es así. Lo que vale uno es el saldo; la lista puede costar más de un saldo, y esa diferencia es la que el canje corrige. El dólar hace falta como medio para canjear, no para definir la unidad. Sí es cierto lo que marcó el banquero central: escribí que todo cambio de activo se hace a precio de mercado y también que el canje se hace al valor del índice. Si el salto del índice se puede anticipar, eso es una ganancia gratis.

**Los arreglos propuestos.**

- Reserva total sobre la plata a la vista y casi nula sobre el ahorro a plazo calzado (banquero central).
- Que el dólar siga a nombre de su dueño y la casa solo lo custodie (conducta).
- No forzar ninguna conversión: que las reservas se formen solo con lo que entre voluntariamente (finanzas internacionales).
- Mezcla de activos de reserva con tope de 25% por tipo.

**¿Y después qué, con el arreglo?**

1. Con reserva total, la plata a la vista no puede sufrir una corrida.
2. El crédito sale solo del ahorro a plazo, así que crece más lento. Y la plata a la vista, si está medida en la unidad y respaldada en dólares, queda descalzada cada vez que la lista cambia de precio en dólares.
3. La salida lógica es que la plata para pagar no necesite estar en la unidad. Cada uno paga con lo que tiene.

Ese tercer paso es el que abre la sección 5.

### Nudo 3 — El camino

**El ataque del operador de poder.** Las etapas 0 a 5 llevan a una unidad indexada que convive con el peso y con un banco central que sigue decidiendo. Ahí todos los que tienen veto ya cobraron. Nadie que pueda votar la etapa de las casas y el canje gana con ella. El proyecto no muere: se detiene.

**El ataque del banquero central.** Si el proceso se traba con sueldos y precios indexados, el peso como medio de pago y sin ancla, la Argentina queda como Brasil entre 1964 y 1994. Y «nunca anunciar fecha» es lo contrario de lo que hizo funcionar a la URV, que fue corta y con fecha firme.

**El cruce.** Los dos tienen razón sobre cosas distintas.

- **Parada estable:** la unidad para ahorro, crédito, contratos largos y deuda pública, con un peso que tiene ancla. Es Chile.
- **Trampa:** sueldos y precios al mostrador indexados, con un peso sin ancla. Es Brasil.

La etapa 5 del camino mezcla las dos. Hay que partirla: deuda, impuestos y presupuesto por un lado; sueldos y precios por otro, y este último solo como operación final, corta y con fecha, con la ley siguiente ya sancionada.

**Otros ataques al camino que se sostienen.**

| Ataque | Cadena | Arreglo |
|---|---|---|
| El Tesoro se endeuda en el índice del proyecto | El índice pasa a ser lo más valioso de capturar del país; el Estado es deudor y controla tarifas y fuentes | Que el Estado indexe a un valor oficial o a una mediana institucional; el proyecto queda como auditor |
| Índice y sello en la misma mano | El auditor es parte interesada | Sacar el índice a un consorcio que no ofrezca productos |
| «Ante una intimación, se suspende» | Alcanza con que un fiscal le hable al socio licenciado | Un socio cuya supervivencia dependa del producto, y otro de respaldo |
| El abrazo del oso | Un gobierno amigo lo adopta, le da color partidario, y la alternancia lo deroga | Pedir normas y nunca actos; ley firmada por los dos bloques mayores |
| El primer ataque | A mediados de 2027 la vara se aparta hacia arriba del índice oficial, en plena campaña | Llegar con espejo externo, metodología abierta y vocería |

**Rutas que el camino no tenía** `[E]`: ampliar por decreto el artículo que hoy limita la UVA; colgarse de la prórroga del impuesto a los débitos, que vence a fines de 2027; iniciativa popular para la prohibición de indexar; empezar por la Ciudad de Buenos Aires.

### Nudo 4 — El primer día

**Lo que puede matar el proyecto antes de que exista** no tiene que ver con la moneda:

| Riesgo | Cadena | Control |
|---|---|---|
| **La llave del valor** | Un valor falso se publica un viernes a la noche; rige contratos; se rompe la promesa de «se publica y no se toca». Hoy la plataforma tiene administradores por lista, despliega sola y sus pruebas locales escriben en producción | Firma de dos sobre tres llaves para publicar; base de pruebas separada; revisión de otra persona antes de cada despliegue |
| **Datos personales** | Tickets con ubicación; alcanza una denuncia anónima | Leer el ticket en el teléfono y no guardar identificadores ni fotos |
| **Tocar plata ajena** | Es delito de intermediación no autorizada: prisión de 1 a 4 años `[P]` | Que la única boca de caja sea siempre un tercero con licencia |
| **El sello como consejo** | Puede leerse como asesoramiento sin registro o como promesa de rendimiento | Que certifique criterios y no recomiende ni prometa |
| **Una ley que nombre al proyecto** | Fijar el valor de la moneda no se delega en un privado | Que la ley defina la excepción por rasgos objetivos |

**La buena noticia.** Publicar un índice propio, solo, es prácticamente inatacable: las multas de 2011 a quienes publicaban inflación fueron anuladas por la justicia y la Corte rechazó los recursos del Estado `[P]`. El riesgo empieza cuando el índice se ata a contratos, plata o datos.

---

## 3. Lo que el análisis corrige de los documentos

| Dónde | Decía | Corresponde |
|---|---|---|
| Transición, etapa 1 | «Ya hubo multas a quienes publicaban índices» | Las hubo y la justicia las anuló `[P]` |
| Transición, etapa 5; ideal, 3.8 | La ley laboral ya admite pactar el salario en otra moneda | Admite otra moneda, pero una unidad no es una moneda: indexar el salario sigue prohibido |
| Camino corto y transición | Alquileres: cualquier índice | El texto está vigente `[V]`, pero depende de un decreto que el Senado rechazó y Diputados no trató: es precario |
| Transición, regla 2 | Nunca anunciar fecha | Vale para toda la construcción; la operación final necesita fecha firme |
| Transición, etapa 2 | Ante una intimación, se suspende | Le da el botón de apagado al adversario |
| Ideal, 3.1 y 3.3 | Cambio de activo a precio de mercado, y canje al valor del índice | Se contradicen |
| Ideal, 3.4 | La Cámara presta en última instancia | No puede crear ni dólares ni saldos: solo presta hasta donde lleguen las reservas |
| Anexo `mapa-derogaciones.md` | Los arts. 7 y 10 de la Ley 23.928 «ya fueron modificados» por el decreto de 2023 | No: ese decreto solo los excluye para los alquileres `[V]` |

---

## 4. Lo que sigue en disputa entre los revisores

1. **Si la etapa 5 es estable.** El operador dice que sí; el banquero, que es la trampa. Depende de si incluye sueldos y precios.
2. **Cuánto pesa la rigidez de precios.** En la simulación, casi todo depende de si los precios bajan con facilidad. No hay dato argentino en este trabajo.
3. **Si alguien llevaría sus dólares.** Tres revisores creen que no. Solo un piloto lo dice.
4. **Qué mide mejor los ingresos.** Salarios registrados, ingreso nominal o una mezcla.

---

## 5. Qué forma sugiere la lógica

**Esto es una hipótesis mía, armada cruzando los ataques. No pasó por ningún revisor ni por la simulación.**

Seguí la tercera pregunta de cada nudo y las tres terminan en el mismo lugar:

- **Nudo 1:** la unidad tiene que seguir los ingresos, y eso solo se logra con una regla pública.
- **Nudo 2:** la plata para pagar no necesita estar en la unidad.
- **Nudo 3:** lo que se puede conseguir es una unidad, no un sistema bancario nuevo.

Juntas describen otra cosa: **una unidad pública con regla, y ninguna moneda propia.**

- La unidad no es deuda de nadie. No se puede correr contra ella, no necesita reservas, no hay canje ni demora, y nadie puede congelarla.
- Se paga con lo que cada uno tenga: pesos, dólares, lo que venga. Los dólares del colchón no tienen que entregarse a nadie; se usan.
- Sueldos, alquileres, deudas y jubilaciones se pactan en la unidad. Cuando el país recibe un golpe, la regla baja la unidad y todo eso baja junto, sin que nadie tenga que despedir ni renegociar. Hace el trabajo de una devaluación sin que exista un emisor que devalúe.
- El ahorro y el crédito en la unidad son a plazo y calzados. Sin plata a la vista en la unidad no hay corrida posible.
- El peso y el banco central pueden seguir existiendo. Si el peso es bueno, se usa; si no, la gente paga con otra cosa y el Estado pierde el impuesto inflacionario sin que nadie le haya abolido nada.

**Qué necesita.** Dos normas, no quince: la excepción a la prohibición de indexar para contratos en una unidad definida por rasgos objetivos, y que la libertad de elegir el medio de pago esté en una ley y no en un decreto.

**Cómo le va frente a los fatales que se sostienen.**

| Fatal | ¿Sigue en pie? |
|---|---|
| El salario real rígido lleva al despido | No, si la regla sigue los ingresos |
| El alquiler se empuja a sí mismo | No, si la unidad no se mide con alquileres |
| La trampa de indexar sueldos sin ancla | Sigue como riesgo: depende de cómo se defina la regla |
| Los dólares no vienen | No: no hacen falta reservas |
| La demora se lee como corralito | No: no hay canje |
| Doble demanda de dólares | No: no hay conversión forzada |
| La casa estafadora | Se achica: no hay entrada libre para captar a la vista |
| Una casa lavadora rompe el canje | No: no hay canje |
| Captar sin licencia | No: el proyecto no capta |
| Nadie vota el último tramo | No: no hay último tramo |
| Una ley que nombre una unidad privada | Sigue: la ley tiene que definirla por rasgos objetivos |
| La llave del valor | Sigue, y pesa más: la regla es todo |
| El error no se puede corregir hacia atrás | Sigue |
| El éxito convierte al índice en blanco | Sigue |
| Los informales quedan afuera | Sigue en parte |
| El Estado sin regla de emergencia | Cambia: el Estado conserva el peso |

**¿Y después qué?**

1. Los contratos pasan a la unidad y los pagos siguen en pesos y dólares.
2. El poder se muda a la regla. Quien mide los ingresos decide el salario real del país. La pelea por capturar el índice es mayor que en cualquier versión anterior.
3. Si el peso se sigue emitiendo de más, la gente deja de tenerlo. El Estado reforma el peso para que compita, o intenta obligar a usarlo. Por eso la libertad de medio de pago tiene que estar en una ley antes.

**Sus puntos débiles, a la vista.**

- **La regla es el nuevo poder.** Sus insumos tienen que ser pocos, objetivos y difíciles de mover. Los salarios registrados dejan afuera a la mitad y el Estado mueve los públicos.
- **Hay un problema lógico sin resolver.** Si los sueldos se pactan en la unidad, el salario promedio no sirve para definirla: sería circular. La regla necesita un insumo que no dependa de los contratos que ella misma rige, como el gasto total, la recaudación o los precios. Cuál, no está decidido.
- **Promete menos.** «Vale la misma parte de lo que el país gana» es más difícil de vender que «compra siempre lo mismo».
- **La gente piensa en dólares.** Puede quedar, como la UF chilena, para contratos y no para la conversación.
- **Si la gente deja de sufrir la inflación del peso, baja la presión contra ella.**
- **Es menos nuevo de lo que parece.** Se parece más al primer documento que al diseño ideal. El análisis hostil empuja de vuelta hacia «ninguna moneda nueva», con otra unidad.
- **No está probada.** Ni por revisores ni por simulación.

---

## 6. Qué evidencia cerraría cada nudo

Sale de lo que cada revisor dijo que lo haría cambiar de opinión.

| Nudo | Evidencia | Cómo se consigue |
|---|---|---|
| 1 | Si el empleo cae menos con una unidad que sigue ingresos que con salarios nominales rígidos | Simulación con expectativas y quiebras; comparación histórica |
| 1 | Cuánto se aparta una lista fija de un índice de pesos móviles | Prueba hacia atrás con precios públicos de 2022 a 2026 |
| 2 | Si los dueños de dólares depositan y se quedan tras un mes malo | Piloto con tope |
| 2 | Si la gente lee como pérdida una baja contra el dólar | Encuesta con tres formas de mostrar el saldo |
| 3 | Un actor con veto que gane con cada ley y lo diga por escrito | Conversaciones |
| 3 | Si la ley puede salir firmada por los dos bloques mayores | Lo mismo |
| 4 | Si la publicación resiste un ataque real | Equipo rojo pago sobre la etapa 0 |
| 4 | Dictamen previo sobre el sello y la compensación | Consulta formal |

---

## Anexo: los ocho revisores

| Revisor | Fatales | Lo más sólido, según él |
|---|---|---|
| Banquero central | Ninguno contra el ideal; uno contra el camino | El tipo de cambio flota mientras se ancla el valor interno |
| Operador de poder | Nadie vota el último tramo | Avanzar por condición, sin llamarlo moneda |
| Estadístico | Circularidad (no se sostiene); alquiler; error no revisable; el éxito | Metodología abierta y varios productores |
| Litigante | Captar sin licencia; ley que nombre una unidad privada | Publicar un índice es inatacable; no tocar plata ajena |
| Conducta | Los dólares no vienen; la demora es corralito | Separar unidad y medio; publicar por adelantado |
| Fraude | Casa estafadora; la llave del valor; lavado | El canje no depende de que alguien diga la verdad |
| Finanzas internacionales | Doble demanda de dólares | El valor es comprobable, no una promesa |
| Trabajo | Despidos; informales afuera; sin regla de emergencia | El asalariado deja de perder mes a mes |

Los informes completos y el código de la simulación están en `2026-11-10-moneda-anexos/`.
