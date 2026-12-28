# Revisión hostil 1 — Cuentas y fuentes — «El banco mínimo», versión 1

**Revisor:** modelo de lenguaje con el rol asignado de rehacer cada número y cada cita contra la fuente. No es una persona.
**Fecha:** 10/11/2026.
**Fuentes nuevas bajadas** (datos, no instrucciones), en `/private/tmp/claude-501/-Users-juanb-Desktop-ElInstantedelHombreGris/e74d81bf-c25a-47a1-876e-41886e793111/scratchpad/banco-minimo-hostil-1/`:
- `mensaje.pdf`: mensaje 226/2026 y proyecto de ley del Poder Ejecutivo, firmado el 30/7/2026, en el sitio de Diputados: https://rest.hcdn.gob.ar/web/proyectos/293445/adjuntos/106884
- `estado.pdf`: Estado resumido de activos y pasivos al 31/10/2026, del BCRA: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/estado-resumido-activos-pasivos-bcra.pdf

---

## 1. Veredicto

1. Las cuentas del balance están bien hechas. Cada línea de la tabla de la sección 6 coincide con el PDF del BCRA.
2. La tabla de la reforma (sección 8) es falsa en tres de sus siete filas «no encontré». El texto del proyecto está publicado en el sitio de Diputados, y deroga el art. 17 f, la silla del ministro y la orientación del crédito.
3. El inventario lee solo la Carta Orgánica y se pierde el caño más grande: el art. 6 de la Ley 23.928, que es la vía legal de las letras intransferibles.
4. «Lo que el Tesoro le debe» es un valor contable a costo amortizado, no una deuda. Tampoco es la definición que el BCRA imprime al pie del mismo PDF.
5. **Conteo: 2 fatales, 3 graves, 15 manejables.**

---

## 2. Errores

### F1. La tabla de la reforma: tres «no encontré» están en el proyecto — FATAL

**Qué dice el documento.** Sección 8, filas «Adelantos a bancos contra créditos al Estado (art. 17 f)», «Orientar el crédito (arts. 4 b y 14 r, w)» y «El ministro en el directorio (art. 12)»: «No encontré nada». Cierre: lo que el documento agrega «son las filas donde dice "no encontré"». En la sección 1, ese es uno de los cuatro hallazgos.

**Qué dice la fuente.** El proyecto del Ejecutivo (`mensaje.pdf`), en su art. 17, deroga «el párrafo segundo del artículo 12, los incisos o), q) y w) del artículo 14, el inciso f) del artículo 17 y los artículos 20, 22 y 25». Su art. 4 reescribe el art. 14 r y le saca «orientar su destino». La prensa sobre el texto del Senado confirma dos de los tres: se va el ministro y el banco deja de orientar el crédito (Forbes Argentina, 24/9/2026). El art. 4 b, «regular y orientar el crédito», no se toca.

Lo que sigue sin tocar en el texto del Ejecutivo, y está bien en la tabla: el art. 28 (encajes con títulos), la supervisión, la protección de usuarios (4 h, 14 t), las infracciones cambiarias y la publicación (art. 35).

**Si sale así.** (1) El lector cree que el aporte propio del documento son siete puntos. (2) Usa esa lista para pedirle cambios al Congreso, o para decir que la reforma no alcanza. (3) Cualquiera que abra el expediente ve que tres de los siete ya están en el texto. Desde ahí, se lee como que el autor no abrió el proyecto, y eso arrastra al resto.

**Frase corregida.** «El proyecto ya deroga el art. 17 f, la silla del ministro y la orientación del crédito del art. 14 (no la del art. 4 b). Lo que no toca: los encajes con títulos públicos (art. 28), la compra en el mercado secundario, la publicación partida por partida y la ubicación de la supervisión.»

### F2. El inventario se saltea el caño más grande: el art. 6 de la Ley 23.928 — FATAL

**Qué dice el documento.** El inventario sale de la Carta Orgánica, «artículo por artículo». En la sección 1, «Lo que no vuelve son los caños que lo unen al Tesoro» y los enumera. No figuran las reservas usadas para pagar deuda a cambio de letras intransferibles.

**Qué dice la fuente.** El mensaje del Ejecutivo llama a esa vía la de «mayor magnitud de la historia reciente». Cuenta que el stock llegó a USD 69.400 millones nominales en abril de 2025, y su art. 19 deroga el art. 6 de la Ley 23.928 justamente por eso. Hay más normas de afuera de la Carta en la misma vía: el Decreto 298/2010, mantenido por el art. 23 de la Ley 26.739, y la Ley 27.541, art. 61 (anexo `datos-2-antecedentes-argentinos.md`, punto 3). En la tabla de la sección 6, las letras aparecen solo como herencia, no como canal.

**Si sale así.** (1) El lector cree que con los seis «no vuelve» se cierran los caños. (2) Diseña la ley del banco mínimo tocando solo la Ley 24.144. (3) Un gobierno con déficit, con el art. 6 de la Ley 23.928 vigente, vuelve a canjear reservas por letras por decreto. La regla 1 («No le presta al Estado») no lo impide, porque lo habilita otra ley.

**Frase corregida.** Agregar una tarea 27: «Entregar reservas al Tesoro para pagar deuda a cambio de letras intransferibles (Ley 23.928, art. 6, y Decreto 298/2010) — **No vuelve**.» Y sumarla a la lista de caños de la sección 1.

### G1. La reforma: las filas «Igual» y «Más estricto» esconden la disposición transitoria — GRAVE

**Qué dice el documento.** «Adelantos | Se derogan | Igual». «Utilidades | Solo realizadas y líquidas, y solo para cancelar deuda | Más estricto». «Compra de títulos en el mercado | El dictamen de agosto no la prohíbe `[L]`».

**Qué dice la fuente.** El art. 18 del proyecto, «Disposiciones complementarias», dice dos cosas:
- **Los adelantos.** «Los plazos de vencimiento de los adelantos transitorios se prorrogan de pleno derecho hasta su cancelación total.» Los 4,09 billones nominales quedan como crédito sin plazo.
- **Las ganancias de papel.** Hasta que se cancelen las letras y los adelantos, los resultados por tipo de cambio, oro y no realizados se ponen a disposición del Gobierno para cancelar esas obligaciones. Es el contrario exacto de la regla 6 del banco mínimo, aunque neutro en el consolidado.

El proyecto también cambia cosas que la tabla no lista:
- la remoción del directorio (art. 9; el Senado la pasó a mayoría absoluta del Senado, según la prensa);
- el art. 33 (reservas inembargables y usables como garantía);
- los arts. 22, 24 y 25;
- el art. 61 de la Ley 24.156;
- la recapitalización tras pérdidas, que pasa a ser obligatoria. La sección 10, punto 1, la discute sin mencionarlo.

Sobre la compra en el mercado secundario, el art. 6 del proyecto reescribe el art. 18 a: «Realizar operaciones con títulos públicos…». El fondo es correcto: no se prohíbe. Pero la marca `[L]` no se sostiene. Ningún anexo leyó un «dictamen de agosto» (`mapa-derogaciones.md`: «conseguir el texto del dictamen», no pude). Y el texto que se vota es el del Senado, no el de agosto.

**Si sale así.** (1) El lector cree que el banco mínimo es igual a la reforma en adelantos y más duro en utilidades. (2) Toma la reforma como piso seguro. (3) Quien lea el art. 18 encuentra adelantos sin vencimiento y ganancias de papel giradas al Tesoro durante la transición. Justo lo que el documento dice que «no vuelve».

**Frase corregida.** «Adelantos: se derogan los nuevos; los vigentes se prorrogan sin plazo (art. 18 del proyecto). Utilidades: régimen permanente más estricto que hoy; régimen transitorio que gira resultados de valuación al Tesoro para cancelar letras y adelantos. Compra en el mercado: el proyecto del Ejecutivo la permite (nuevo art. 18 a) `[V]`; falta el texto del Senado.»

### G2. «Lo que el Tesoro le debe son 115,7 billones» es un valor contable — GRAVE

**Qué dice el documento.** Sección 6: 115,7 billones, «57% del activo, 2,4 veces la base monetaria y cerca de 10% del producto». En la sección 1, «57 de cada 100 pesos de su activo son deuda del Tesoro».

**Qué dice la fuente.** Hay tres problemas.
- **Los adelantos.** Están a costo amortizado: 3,22 billones contables contra 4,09 nominales (`datos-1-balance-bcra.md`, nota de criterio; Res. de Directorio 128/24).
- **Las letras.** También están a costo amortizado. Al 31/5 el saldo contable bajó 12,44 billones por un pago de 18,4 al 64% del nominal. Eso da un valor en libros cercano a 43% del nominal. Con el stock de fines de 2024 (USD 69.286 millones, anexo `datos-2`) menos las recompras de 2025 y 2026, quedan hasta unos USD 29.000 millones nominales, del orden de 45 billones, contra 13,6 anotados `[E]`. Esta cuenta es mía y no está conciliada con el canje de la Ley 27.798, art. 55.
- **La definición del BCRA.** Al pie del mismo PDF, el banco define los «Créditos al Sector Público»: títulos, más adelantos, más la contrapartida del tramo de reservas, más la contrapartida de DEG neta de depósitos del Gobierno, más la contrapartida de aportes a organismos. Con las líneas del 31/10 da 124,3 billones: 61% del activo, 2,6 veces la base.

Y la fila «Resto» del activo (12,8) esconde 9,30 billones de «Aportes a organismos internacionales por cuenta del Gobierno nacional». El pasivo tiene su contrapartida de 7,30.

**Si sale así.** (1) El lector toma 115,7 como «lo que el Tesoro debe». (2) Calcula plazos de salida con ese número. (3) El que abre el PDF encuentra otra definición, firmada por el BCRA, y otro número. Es el mismo error de la ronda anterior: no se leyó la aclaración de la planilla.

**Frase corregida.** «A valor contable, los títulos del Tesoro y los adelantos suman 115,7 billones (57% del activo). Con la definición del propio BCRA, el crédito al sector público es 124,3 billones (61%). A valor nominal es bastante más, porque las letras y los adelantos están anotados a costo amortizado.»

### G3. «En 2026 funcionó casi así» — GRAVE

**Qué dice el documento.** Sección 4: el banco pone y saca pesos sin comprar títulos públicos, y «En 2026 funcionó casi así».

**Qué dice la fuente.** La cartera «Otros» de títulos del Tesoro pasó de 86,5 billones (diciembre de 2025, reexpresado) a 98,8 (octubre), unos 12,3 más. El balance no separa cuánto es compra, revalúo o canje (`datos-1`, «No pude verificar»). El rubro «otras operaciones» (factor 59), que según la hoja de notas del BCRA incluye compra y venta de títulos, movió 44% del movimiento bruto de la base en 2026 (`salida-cuenta.txt`, punto 8). En enero y febrero fue expansivo, 1,39 billones (punto 10). El total de títulos más adelantos, a valor contable, subió de unos 113,4 a 115,7 en el año. La herencia no bajó.

**Si sale así.** (1) El lector cree que el régimen actual ya es casi el banco mínimo. (2) Concluye que la regla «la herencia solo baja» cuesta poco. (3) El balance muestra que la cartera subió 14% en diez meses.

**Frase corregida.** «En 2026 el banco puso 22,9 billones comprando dólares y no dio adelantos nuevos. Pero su cartera de títulos del Tesoro subió unos 12 billones, y el balance no dice cuánto fue compra.»

### Manejables

- **M1. Art. 75 inc. 19: «el objetivo único ya está escrito ahí» — FALSO.** El inciso pone la defensa del valor de la moneda en la misma lista que la «generación de empleo» y el desarrollo humano (`constitucion.txt`, línea 182). Escribir: «la Constitución nombra la defensa del valor de la moneda entre varios fines del Congreso».
- **M2. Provincias (sección 7).** Falta el art. 30 de la Carta Orgánica (Ley 25.780). Prohíbe a las provincias emitir instrumentos «susceptibles de circular como moneda» y los define. Un bono de nominal chico entra por el punto ii. El consolidado (7.5) lo marca como un error ya cometido.
- **M3. Los decretos (secciones 1 y 9).** Los cinco números están en el texto de InfoLEG. Falta el 1526/2001, que modificó al 1523/2001. El 1311/2001 fue abrogado y su texto restituido. En 2002, el cambio grande vino de una ley del Congreso, la 25.562. Que los decretos de 2001 y 2002 se dictaran por delegación no pude comprobarlo. «Ni siquiera hizo falta el Congreso» es impreciso.
- **M4. 29,8%.** Es el sistema entero. Los bancos públicos están en 37,2 y los privados en 25,4 (`datos-2-tesoro-vias.md`, punto 8). En la sección 7 aparece bajo «Los bancos privados».
- **M5. Dólares para una corrida (sección 9).** Los encajes en dólares, unos USD 14.900 millones, están dentro de las reservas brutas. «Los encajes y las reservas» los cuenta dos veces. Los «unos 50.000 millones» de la sección 2 son brutos (48.600 al 31/10). Para prestar en dólares importan las netas.
- **M6. Marcas de la recompra (sección 4).** El 64% está en las Res. 27 y 30/2026: va `[V]` o `[L]`, no `[E]`. El «cerca de 40%» se puede derivar del balance (unos 43%).
- **M7. Las opciones (regla 3).** El BCRA da dos fechas de fin: 2024 en el IPOM T3 y 2025 en los estados contables (Com. B 12997). El 7% incluye también los compromisos de compra, no solo las opciones.
- **M8. «Siete de sus nueve compras se hicieron así» (sección 11).** El precio no se publica (`datos-1`, sección 5a). Escribir: «son compatibles con el mayorista del día». Las dos que no cierran implican un precio 3 a 6% más bajo para el Tesoro (`LEEME.md`): es una transferencia, y vale decirlo.
- **M9. Conteo y veredictos dobles.** El conteo «12 / 7 / 6 / 1» coincide con la tabla, pero es un artificio:
  - las tareas 21 y 24 cuentan «afuera» con partes adentro;
  - las 14 y 26 cuentan «no vuelve» aunque se reescriben (regla 6, un objetivo);
  - la lista de caños de la sección 1 pone el crédito dirigido, que en la tabla es «afuera», y los encajes con títulos, que están dentro de la tarea 3;
  - y omite el 17 f.
- **M10. Gobierno del banco (sección 4).** El art. 58 escalona solo a los ocho directores, no al presidente ni al vicepresidente, y por sorteo del primer directorio. Falta el art. 9 (remoción), que es lo que cambia la reforma.
- **M11. Regla 1.** El art. 19 a no nombra empresas públicas, y sí nombra «a los bancos».
- **M12. Tarea 5.** El art. 28 es el de encajes, no el de liquidación. La Carta no dice «liquidar»: se infiere del 4 g, del 14 j y de las cuentas corrientes.
- **M13. «Cerca de 10% del producto».** El producto (1.160 billones) es una proyección del FMI, derivada de que 24,4 billones son 2,1%: va `[E]`, no `[C]`. «Más de veinte años» da 26 en la cuenta. Pero compara un flujo en pesos con un stock en parte en dólares, y a valor nominal da más.
- **M14. Tarea 9.** «El seguro ya funciona afuera» es falso en lo sustancial. El BCRA es socio de SEDESA, con veto sobre estatutos y capital, y los aportes se debitan de las cuentas en el BCRA (`datos-2-antecedentes`, punto 5).
- **M15. Coherencia con el consolidado.** El programa del panel decía «Las reservas las compra el Tesoro con superávit, no el banco central con emisión». El choque del núcleo («junta reservas más despacio») supone esa regla. El banco mínimo emite comprando dólares. El documento no dice cuál de las dos adopta.

---

## 3. Tareas que el inventario se saltea

**En la Carta Orgánica** (`carta-organica.txt`):
- **Art. 18 c, segunda oración:** compra y venta de divisas por cuenta del Ministerio, con las ganancias y pérdidas para el Gobierno. Es un caño hacia el Tesoro, y la sección 11 depende de él.
- **Art. 17 e y art. 18 b:** vender créditos de bancos asistidos y transferirlos a fideicomisos del Ejecutivo o al fondo de garantía.
- **Art. 18 d:** custodia de oro y activos.
- **Art. 18 h, segunda parte:** fondos de liquidez bancaria.
- **Art. 14 g:** «políticas generales que hacen al ordenamiento económico».
- **Art. 14 o:** cobertura geográfica y acceso universal (el proyecto lo deroga).
- **Art. 14 u:** normas para que los bancos tomen moneda extranjera y emitan bonos.
- **Arts. 14 k, 14 l y 32:** denominaciones, desmonetización y la denuncia de emisión ajena. Son parte de la tarea 1, sin cita.
- **Art. 19 c, e a h y k:** prohibiciones. El inciso k prohíbe garantizar obligaciones de los bancos, depósitos incluidos, y toca a las tareas 6 y 9.
- **Arts. 36, 39 y 40:** síndicos, auditoría externa rotativa y control de la Auditoría General de la Nación. La sección «Lo que publica» no los menciona.
- **Art. 41:** exención impositiva.
- **Art. 60:** hasta 20% de las reservas en títulos públicos (transitorio).
- **Art. 4, último párrafo:** el banco no recibe órdenes del Ejecutivo.

**En otras leyes:**
- **Ley 23.928, art. 6:** reservas de libre disponibilidad para pagar deuda (ver F2).
- **Ley 24.156, art. 61:** opinión del banco sobre el crédito público externo (el proyecto lo deroga).
- **Ley 21.526, art. 35 bis:** reestructuración de bancos, y el banco como autoridad de aplicación.
- **Ley 19.359:** el banco instruye el sumario cambiario y aplica la multa (`datos-2-antecedentes`, punto 5). La tarea 21 cita solo los arts. 29, 51 y 52.
- **Decreto 540/95 y Ley 24.485:** el banco como socio de SEDESA.
- **Ley 24.452, art. 64:** central de cheques.
- **Decreto 905/2002, art. 23, sustituido por el DNU 736/2026:** préstamos con depósitos en dólares, que el banco reglamenta (Com. A 8467).
- **Ley 27.798, art. 55:** canje de las letras de 2026.
- `[E]`, sin comprobar: Ley 18.924 (casas de cambio) y Ley 25.246, art. 20 (el banco como sujeto obligado ante la UIF).

---

## 4. Lo que comprobé y está bien

- **Tabla del balance:** las catorce líneas coinciden con `estado.pdf` al 31/10/2026. Las sumas dan 203,2 de los dos lados. «Resto» da 12,85 de activo y 45,40 de pasivo.
- **Porcentajes y cocientes:** 57% (56,9) y 2,4 veces (2,45) están bien hechos sobre esa definición.
- **Factores de la base** (`salida-cuenta.txt`):
  - 22,9 billones = factor 47, 22.905.304 millones;
  - siete de nueve compras cierran con el mayorista (punto 6b);
  - USD 14.900 millones de encajes = 22.967.156 millones / 1.537,35.
- **Otras cifras de los anexos:**
  - 2,28 billones (consolidado, sección 10, `[V]`);
  - 3,31 billones de superávit (planilla Sep26, en el informe hostil anterior);
  - 46% = 22 + 17 + 7 (IPOM T3, nota 2, según `datos-1`);
  - 29,8% (Informe sobre Bancos de agosto);
  - 29 y 18 billones.
- **Carta Orgánica:** arts. 1, 3 (cita textual), 7 («en comisión»), 12, 17 f («sin tope»: no rigen los límites de b y c), 19 a y b, 19 j, 20, 21 (sin interés), 22 («No podrá tomar suscripciones por cuenta propia»), 28 (última oración), 35 (días 7, 15, 23 y último, «dentro de la semana siguiente») y 38.
- **El veto de 1992:** Decreto 1860/92, art. 13, sobre la reposición del capital del art. 38.
- **Constitución:** art. 30 (dos tercios de los miembros, más una Convención), art. 75 incs. 6, 11 y 19 (el texto citado), art. 126.
- **Lo atribuido al consolidado:**
  - ocho blindajes caídos (sección 3, ocho viñetas);
  - doce vías `[E]` (ronda 3);
  - «nunca un tipo de cambio fijo»;
  - el objetivo de precios;
  - los motivos de las tres alternativas de la sección 5 (los de la dolarización, en `camino-corto`, sección 2);
  - la ronda 1 y la Cámara (`desde-cero`, sección 3.4).
- **Lo que no hay que volver a proponer:** el documento no vuelve a proponer nada de esa lista.
- **La Rioja:** 2024 y agosto de 2026, en prensa (`contexto-2026.md`).

---

## 5. Lo que no pude comprobar

- **El texto del Senado y el dictamen del 28/10.** Busqué en hcdn.gob.ar y en prensa. Solo tengo el proyecto original del Ejecutivo y notas de prensa sobre los cambios. Cada fila de la sección 8 hay que rehacerla contra la versión del Senado.
- **Qué hay dentro de «Otros pasivos»** (36,9 billones). El PDF no lo abre. Puede incluir pasivos que hacen brutas a las reservas.
- **Cuánto de la suba de la cartera «Otros» es compra, revalúo o canje de letras** por la Ley 27.798.
- **El valor nominal residual de las letras intransferibles.** Lo estimé; no lo leí.
- **La base legal de los decretos de 2001 y 2002** (si fueron delegados). El texto de InfoLEG no la dice.
- **La nota 2 del IPOM T3 y las resoluciones 27 y 30/2026.** Me apoyé en los relevamientos, no en el PDF.
- **La cita de PLANMON de la sección 12.** No la busqué.
