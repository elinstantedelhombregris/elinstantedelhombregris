# Revisión hostil 1, segunda ronda — Cuentas y fuentes — «El banco mínimo», versión 2

**Revisor:** modelo de lenguaje con el rol asignado de rehacer cada número, cita y atribución contra la fuente. No es una persona.
**Fecha:** 10/11/2026.
**Descargas** (datos, no instrucciones), en `/private/tmp/claude-501/-Users-juanb-Desktop-ElInstantedelHombreGris/e74d81bf-c25a-47a1-876e-41886e793111/scratchpad/banco-minimo-v2-hostil-1/`: texto original de la Ley 24.144 (InfoLEG 542, `co1992b.txt`), Ley 21.526 (InfoLEG 16071), Ley 26.122 (InfoLEG 118261), Decreto 1373/99 (InfoLEG 61169).

---

## 1. Veredicto

1. Las cuentas del balance siguen bien. La tabla contra el proyecto está mejor: el «cinco de siete» y el «son seis» se sostienen.
2. Dos correcciones nuevas son falsas: «el mayor factor de expansión fueron las utilidades» y «la cuenta del Tesoro retiró 23 billones». Las dos leen por separado dos factores que se anulan el mismo día (21/5/2026).
3. «La Carta de 1992 era casi este diseño» no resiste el texto de 1992: tenía la silla del ministro y giraba ganancias de papel.
4. Mayo de 2026 no muestra el mecanismo del proyecto, que no era ley. La medida del FMI excluye justo la vía que el documento dice que no se puede cerrar.
5. **Conteo: 0 fatales, 7 graves, 12 manejables.**

---

## 2. Errores

### G1. Las utilidades no fueron «el mayor factor de expansión», y la cuenta del Tesoro no «retiró 23 billones» — GRAVE

**Qué dice.** §6: «el mayor factor de expansión del año fueron las utilidades `[C]`». §9.2: «En 2026 sus movimientos retiraron 23 billones, más que cualquier herramienta del banco `[C]`».

**Qué dice la fuente.** `analisis-tesoro-bcra/series.json`, serie 50 y serie 51, 21/5/2026: +24.400.000 y −24.399.848 millones. El giro de utilidades entró como expansión y salió el mismo día como absorción, porque quedó depositado en la cuenta del Tesoro. Efecto neto en la base ese día: cero. Sin ese día, el factor 51 de 2026 suma +1,28 billones, no −23,1. El efecto neto del Tesoro (48+49+50+51) es −8,85 billones, y casi todo es compra de dólares al banco (factor 48, −10,1). `salida-cuenta.txt`, punto 2. El dato vino del revisor 2 (`hostil-2`, §M, punto 1) y entró como comprobado.

**Lo que pasa.** (1) El lector cree que en 2026 el banco expandió sobre todo por girarle utilidades al Tesoro, y que la cuenta del Tesoro es la mayor herramienta monetaria. (2) Con eso justifica la regla 6 y la propuesta del saldo fijo (§9.2). (3) Quien abre la serie 51 del 21/5 ve que las dos cifras son la misma operación anotada dos veces.

**Frase corregida.** §6: «En 2026 la base creció sobre todo por compras de dólares (22,9 billones). El giro de 24,4 billones no movió la base el día que entró: quedó en la cuenta del Tesoro. La movió cuando el Tesoro gastó una parte.» §9.2: borrar el «23 billones». Si se quiere el argumento, usar el saldo de la cuenta: subió 4,6 billones en el año, con un pico de 29,9 billones el 21/5.

### G2. «La Carta Orgánica de 1992 era casi este diseño» — GRAVE

**Qué dice.** §1 y §3: «casi este diseño». §10.3: «El banco de 1992 era casi el ideal».

**Qué dice la fuente.** Texto original de la Ley 24.144 (InfoLEG 542). Las cinco viñetas de §3 son ciertas: art. 3, art. 19 a, art. 20 (compra a precio de mercado, 10% anual), art. 17 b y c (30 días, hasta el patrimonio), art. 35. Pero el mismo texto trae tres de los caños que el documento dice que «no vuelven»:
- **La silla del ministro.** Art. 12, segundo párrafo, original de 1992: el ministro participa «con voz, pero sin voto». Choca con la regla 7.
- **Las ganancias de papel.** El primer párrafo del art. 38 («utilidades realizadas y liquidadas» a capitalización) fue vetado por el Decreto 1860/92. Quedó: lo que no se capitaliza va a reservas hasta 50% del capital y después «deberán ser transferidas libremente». Choca con la regla 6.
- **Títulos públicos como respaldo.** Art. 33: hasta un tercio de las reservas de libre disponibilidad en títulos públicos (20% con el primer directorio, art. 60).
- Además, art. 18 c: compra de divisas por cuenta del Ministerio, con resultado para el Gobierno.

**Lo que pasa.** (1) El lector cree que el banco mínimo ya existió y cayó solo por lo fiscal. (2) Concluye que el diseño está probado y que solo falta la regla fiscal (§10.3). (3) Quien lee el texto de 1992 encuentra la silla y el giro libre de utilidades, dos de las siete reglas.

**Frase corregida.** «La Carta de 1992 tenía la mitad de este diseño: un objetivo, sin préstamos al Gobierno y con tope a la compra de títulos. Pero el ministro se sentaba en el directorio, las utilidades se giraban sin distinguir las de papel, y un tercio del respaldo podía ser deuda pública.»

### G3. Mayo de 2026 no muestra el mecanismo del proyecto — GRAVE

**Qué dice.** §6: «Ese mecanismo ya se usó, y tuvo dos pérdidas», la primera que «6 quedaron en la cuenta del Tesoro».

**Qué dice la fuente.** El art. 18 del proyecto es del 30/7/2026 y no es ley. El giro de mayo se hizo con el art. 38 vigente, que manda transferir «libremente» (`carta-organica.txt`, art. 38), y con el DNU 594/2026, que anotó 24,42 billones como recurso y 18,33 para amortizar letras (`datos-4-verificaciones.md`, punto 1). El art. 18 del proyecto pone esas partes «exclusivamente» para cancelar, y el mensaje dice que la puesta a disposición y la aplicación son «simultáneas». Los 6 billones que quedaron son justamente lo que esa regla prohíbe. La segunda pérdida (la ganancia nueva por recomprar a 64% lo anotado a 40-43%) sí se repetiría con el proyecto.

**Lo que pasa.** (1) El lector cree que el proyecto ya falló una vez. (2) Prefiere la compensación, que el documento presenta como «propia», sobre el art. 18. (3) Quien compara fechas ve que mayo de 2026 es el régimen vigente. Lo que agrega la compensación frente al proyecto es menos de lo que dice §1.

**Frase corregida.** «Mayo de 2026, con la ley vigente, mostró dos pérdidas. El proyecto cierra la primera: lo girado solo puede cancelar letras. No cierra la segunda.»

### G4. La compensación tiene obstáculos de hecho que el documento no ve — GRAVE

**Qué dice.** §6: el banco da de baja la herencia «contra sus resultados, a valor de libros, en un solo asiento».

**Qué dicen las fuentes.**
- **No son deudas de la misma especie.** Las letras están en dólares y vencen entre 2029 y 2032 (`datos-4`, tabla de la Res. 27). Los resultados del banco son pesos. La compensación legal pide obligaciones de dar sumas de la misma especie y exigibles. Hace falta un convenio o una ley.
- **La compensación opera por el monto de la deuda, no por el valor en libros del acreedor.** Si se compensan X pesos contra letras a su nominal, el banco da de baja un activo anotado a cerca de 42% y registra la misma ganancia nueva que el documento quiere evitar. Para que no nazca ganancia, el Tesoro tiene que cancelar a valor de libros. Eso es fijar un precio, el conflicto que §6 dice que no resuelve.
- **El valor de libros se mueve.** El art. 34 vigente permite normas contables «teniendo en cuenta su condición de autoridad monetaria». El art. 13 del proyecto saca esa salvedad. Con normas generales, las letras pueden pasar a valor razonable o a deterioro, y el ancla de la propuesta cambia.
- **Contra qué cuenta.** En el art. 38 del proyecto, el resultado por tipo de cambio va a una cuenta de capital y lo no realizado a una reserva que «no podrá ser distribuida ni transferida». Dar de baja letras contra esas cuentas es una transferencia al Tesoro. Solo la habilita el art. 18 transitorio, que la hace «poniéndolas a disposición», no por asiento.

**Lo que pasa.** (1) El lector toma la compensación como una pieza lista. (2) La propone como agregado al proyecto. (3) Un contador o un abogado la frena en el primer punto.

**Frase corregida.** «La propuesta es cancelar por convenio, letra por letra, a un precio fijado por ley igual al valor en libros del día. Necesita una ley, porque no hay compensación legal entre una deuda en dólares a plazo y un resultado en pesos.»

### G5. La medida del FMI excluye lo que el documento dice que mide — GRAVE

**Qué dice.** §5: la medida del acuerdo «es neta del depósito del Tesoro y cuenta las compras en el mercado y las opciones `[L]`». «Alcanza con que los publique.»

**Qué dice la fuente.** TMU, párr. 15 a 18 (`datos-3b-fmi-textual.md`, §1):
- Es neta del **cambio acumulado de los depósitos en pesos desde el 31/12/2025**, no del depósito. Los depósitos en dólares no cuentan.
- Cuenta compras en el mercado secundario y las opciones de venta (A7555, A7716). Esto está bien.
- **Excluye:** canjes de deuda, renovación de letras intransferibles, compras directas a entes públicos pagadas con desembolsos de organismos, y operaciones con instrumentos en pesos de menos de doce meses usados para política monetaria. Además deja afuera 4 billones de utilidades («buffer»).
- Monitoreo: datos diarios al Fondo dentro de dos días; las compras en el mercado se miden hasta fin del mes anterior. El texto no dice qué ente los entrega.
- La lectura literal de la fórmula no reproduce el número del Fondo para 2025: +10 billones contra −0,16 (`salida-cuenta.txt`, punto 11; `analisis-tesoro-bcra/LEEME.md`).

La exclusión de los instrumentos de menos de doce meses tapa la vía que §5 dice que no se puede prohibir: «un préstamo corto contra títulos públicos, renovado todos los días». El revisor 5 lo había marcado (`hostil-5`, líneas 38 y 107).

**Lo que pasa.** (1) El lector cree que adoptando la medida del FMI la prueba está cerrada. (2) Pide publicar esos datos y nada más. (3) Quien lee el TMU ve que la medida deja afuera los pases cortos y 4 billones de utilidades, y que nadie la pudo reproducir.

**Frase corregida.** «La medida del FMI es mejor que la bruta: resta lo que crece el depósito en pesos del Tesoro y cuenta compras en el mercado y opciones. Pero excluye los instrumentos de menos de un año, las renovaciones de letras y 4 billones de utilidades, y su fórmula no se pudo reproducir. Hay que publicarla con esas exclusiones a la vista y sumarles los pases.»

### G6. El proyecto afloja el crédito que sale de las operaciones de mercado, y la tabla dice «No lo toca» — GRAVE

**Qué dice.** Tabla §4: prestarles a los bancos, «No lo toca». §5: el préstamo corto renovado «no hay modo de prohibirlo sin prohibir el préstamo».

**Qué dice la fuente.** Art. 19 d vigente: solo se admite el crédito que pueda «técnica y transitoriamente» originarse en las operaciones del art. 18 a. Art. 8 del proyecto: borra «técnica y transitoriamente». Además el art. 6 amplía el 18 a a toda operación («canje, pase o caución», según el mensaje). La ley de hoy tiene un freno escrito para esa vía, y el proyecto lo quita.

**Lo que pasa.** (1) El lector cree que esa vía nunca tuvo límite. (2) No pide mantener el freno. (3) Quien compara el art. 19 d con el art. 8 ve el cambio.

**Frase corregida.** Fila nueva: «Crédito que nace de operaciones de mercado | Art. 19 d: solo "técnica y transitoriamente" | Lo afloja (art. 8) | Mantener el freno, con plazo máximo escrito».

### G7. El fundamento de la respuesta descansa en casos que no son «sin banco central» — GRAVE

**Qué dice.** §1: «donde no hay banco central, sus tareas las hace otro… Pasó en la Argentina antes de 1935, pasó en 2001 y pasa en Ecuador». §2: «en dos de los tres casos reales el Estado encontró la canilla igual».

**Qué dicen las fuentes.** En 2001 había banco central. Ecuador conserva el suyo (`datos-1-comparadores.md`, Ecuador). Los dos muestran financiamiento por fuera de la emisión, no la ausencia del banco. El único caso sin banco central con financiamiento relevado es la Argentina anterior a 1935, que la tabla marca `[E]`. Panamá queda en «No lo relevé», así que la cuenta es dos de dos relevados, no dos de tres. Una fuente secundaria encontrada en esta ronda apoya el caso de 1932: una ley de emergencia dejó al Banco de la Nación emitir contra papel público (trabajo en eco.mdp.edu.ar que cita a Carballo, 2008). Sigue sin texto de la ley.

**Lo que pasa.** (1) El lector cree que la razón del «sí» está probada en tres países. (2) La repite. (3) Quien mira los casos ve que dos tienen banco central.

**Frase corregida.** «Donde no hubo banco central, como en la Argentina hasta 1935, el Estado se financió por el banco público. Y donde lo hay pero no puede emitir o no puede prestar, como en Ecuador o en 2001, el Estado encontró otras canillas. Panamá no se relevó.»

### Manejables

- **M1. Decretos de 2001 (§3).** La fila dice que los cuatro usaron «facultades delegadas». El revisor 4 lo dice de tres (439, 1311, 1523) y no leyó el 1526. El `LEEME` también dice tres. El 1311 fue abrogado por la Ley 25.780. Tocó los arts. 14, 44, 46, 47 y 48, que la fila no nombra. Escribir: «439, 1311 y 1523, por delegación de la Ley 25.414; el 1526 retocó el 1523».
- **M2. Marcas que dicen más que la fuente.** El 64% (Res. 27 y 30/2026) y el tipo del 290/95 van `[V]`, pero no están en la lista `[V]`: van `[L]`. La Ley 26.122 y la 27.798, art. 55, van `[L]`, y el `LEEME` las da por citadas de memoria. Perú va `[L]` y el revisor 6 lo traía `[M]`. El contenido de la 26.122 y de Perú es correcto.
- **M3. «Nadie que duró la tiene» (§1, §5).** Chile tuvo la prohibición total desde 1989 hasta 2020. Su banco duró con ella 31 años. Escribir: «Los que duraron no la tienen o la abrieron; Chile la tuvo treinta años y la abrió en 2020, solo para casos excepcionales».
- **M4. «Más de veinte años» `[C]`.** La cuenta no está en el documento. El revisor 1 dio 26 y advirtió que compara un flujo en pesos con un stock en parte en dólares.
- **M5. 29,8% como «límite» (§7).** Es la exposición del sistema al sector público (`datos-2-tesoro-vias.md`, §8), no un límite.
- **M6. 74% contra 40% (§8).** El 74,4% de 2019 es liquidez en dólares sobre depósitos, según prensa. El «40%» de hoy es depósitos menos préstamos sobre depósitos (`hostil-5`). No miden lo mismo.
- **M7. La Rioja, agosto de 2026.** `contexto-2026.md` §12: los «chachos» se dieron a unos 80.000 beneficiarios, no consta que fueran sueldos.
- **M8. Falta una fila para el art. 18 c.** Las compras de divisas por cuenta del Ministerio. El `LEEME` lo cuenta como error de la versión 1, pero la tabla nueva no lo tiene. El proyecto no lo toca.
- **M9. Fila «Gobierno».** Según la prensa, el Senado cambió también la designación: acuerdo del Senado por mayoría absoluta. Y la remoción queda en el Senado solo, por mayoría absoluta, no en «el Congreso» por dos tercios. El dictamen de Diputados del 28/10 respaldó esos cambios. Escribir el texto del Ejecutivo y el del Senado en dos columnas.
- **M10. Utilidades y recompra (§4, §6).** El art. 38 del proyecto pide además que las reservas lleguen a 50% del capital, y que el giro vaya a cancelar deuda pública. «Podría volver a girarse» es cierto con esas dos condiciones.
- **M11. «Diez años» y «29 meses» (§1, §3).** De la sanción (23/9/1992) al 290/95 (B.O. 1/3/1995) hay 29 meses; de la promulgación, 28. De 1992 a la Ley 25.562 (8/2/2002) hay nueve años y cuatro meses.
- **M12. «Hoy la ley de bancos lo impide» (§5).** El art. 40 de la Ley 21.526 protege la información «vinculada a operaciones pasivas». Que un préstamo del banco central sea una operación pasiva del banco que lo recibe es la lectura del revisor 4. Escribir: «el art. 40 de la Ley 21.526 y el art. 53 de la Carta lo traban; hace falta una ley».

---

## 3. Atribuciones infieles a los revisores de la primera ronda

1. **§9.5, «Un revisor dice… Otro, que no cambia nada, porque solo mira quién firma».** Las dos cosas las dice el revisor 5, en el mismo punto (G3). Dice que la regla «refuerza esa defensa» y que «solo mira la firma». No dice «no cambia nada». El que la ataca de frente es el revisor 3 (G2): regla 7 más compra de dólares, «la canilla más limpia».
2. **§5, «La atacaron tres revisores, con el mismo mecanismo».** Los revisores 2, 3 y 5 usan el mecanismo del recorte. El revisor 6 usa otro: la comparación con otros países y el costo de las Leliq.
3. **«Ningún banco central que haya durado la tiene».** Es el título del A3 del revisor 6. Su propia prueba lo contradice: Chile «tenía la prohibición total».
4. **«El mayor factor de expansión fueron las utilidades».** Es del revisor 2. Entró sin comprobar (G1).
5. **El colchón del revisor 5** es de tres meses de vencimientos en pesos **y seis en dólares**. El documento dice solo tres meses.
6. **Lo que la versión 2 dejó afuera sin avisar:**
   - Revisor 5, G3: el banco tomó el 8/1/2026 un pase de US$3.000 millones con bancos del exterior contra bonos del Tesoro. La herencia queda prendada afuera. Su arreglo era contar como financiamiento la venta de esos dólares al Tesoro dentro de 90 días. No aparece.
   - Revisor 5, líneas 38 y 107: el FMI excluye las letras de menos de doce meses. La versión 2 adopta esa medida sin decirlo (G5).
   - Revisor 2: recibir letras nuevas por intereses (Ley 27.798, art. 55) es suscribirlas, y lo prohíbe la regla 2. §6 cita esa ley y no resuelve el choque.

Las demás atribuciones son fieles: el revisor 3 (los 10 billones, la idea de publicar los datos del FMI, las doce vías), el revisor 1 («artificio»), el revisor 2 (la configuración de 2001, los dos balances con piso de reservas, el saldo fijo), el revisor 4 (art. 99 inc. 19), el revisor 6 (la premisa como fatal y la frase de §2, que dice «discrecional» donde el documento pone «a discreción»). «Tres revisores marcaron el choque» de comprar dólares emitiendo: son el 2, el 3 y el 5. Es cierto.

**El registro (`LEEME.md`).** Los conteos por revisor salen de los informes, y los totales 3, 30 y 37 suman bien. Hay dieciséis filas de errores de hecho. Las descripciones son fieles, salvo dos cosas: la fila de las utilidades repite G1, y la del art. 18 c se da por corregida sin estarlo. «Los otros dos, que así no sirve» es impreciso: el revisor 1 no da ese veredicto, solo enumera. Los dos errores de revisores son ciertos: el revisor 3 dio por buenas las filas «no encontré» (`hostil-3`, línea 153), y la fuente de La Rioja está en `contexto-2026.md`, §12.

---

## 4. Lo que comprobé y está bien

- Balance contra `datos-1`, tabla 1.1: «Resto del pasivo» 53,3 = 45,4 + 7,9 de títulos propios; 203,2; 115,7; 57%; 2,4 veces la base; adelantos 3,2 contra 4,09.
- Cartera «Otros» de 85,6 (86,5 reexpresado) a 98,8; 24,4 = 18,4 + 6; 64% (64,72 y 64,02). El 40% a 43% depende de contar o no la Res. 30.
- 15.000 millones (22,97 billones a 1.537); 39.000 millones; caída de 40% en 2019; 29,8% y 25,4%.
- «Cinco de siete» y «son seis»: ciertos. El art. 18 transitorio está bien descrito.
- Constitución: arts. 75 incs. 6 y 24, 99 incs. 3 y 19, 126. Carta: arts. 7 (el 1373/99 es de necesidad y urgencia: leído), 9, 30, 35; Ley 26.422, art. 72.
- Ley 26.122, art. 24, leído. «Queda firme» es impreciso: rige hasta que las dos Cámaras lo rechacen.

## 5. Lo que no pude comprobar

- El texto aprobado por el Senado el 24/9 y el dictamen del 28/10. Solo hay prensa: misionesonline, blogdelcontador, eleconomista. Una nota numera «art. 13» la garantía con reservas, que en el texto del Ejecutivo es el art. 12. Puede ser que la media sanción de Diputados ya difiera del texto del Ejecutivo, y la tabla no lo contempla.
- Ley 27.798, art. 55: solo un resumen de prensa (60% de los intereses en títulos a cinco años).
- La ley de 1932 y las leyes de redescuento de 1914: solo fuentes secundarias.
- Cómo se financia el Estado en Panamá: no hay dato en los anexos.
- Si el 290/95 fue de necesidad y urgencia. El contenido del 1523/2001 y del 1526/2001.
- Qué dijo el art. 3 según la Ley 25.562. Las notas de la Carta muestran que se cambió en 2002, no solo en 2012.
- Si la Ley 26.122 fue modificada después de 2025.
