# Marco contable de las Empresas Bastardas (LMV-06)

**Estado:** borrador 3, sin adoptar. No modifica PLANEB ni ningún otro documento.
**Fecha:** 24 de diciembre de 2026.
**Qué es:** el texto que PLANEB exige tener publicado antes de la primera Bastarda (`PLANEB:16`, `KILL_SCALE_GATES.md:165-166`) y que hasta hoy solo estaba nombrado.
**Quién lo revisó:** ningún abogado ni contador. Lo escribió un modelo de lenguaje y lo revisaron otros dos. Uno hizo de auditor forense, encontró doce maneras de romper el borrador 1 y no lo habría firmado. El otro controló unas cien afirmaciones y encontró nueve errores. El auditor leyó también el borrador 2: encontró ocho puntos más, varios creados por los arreglos, y dijo que corrigiéndolos está para mostrárselo a un contador y a un abogado, no para firmarlo. Este borrador los corrige. Nadie volvió a atacarlo después.
**Los números propuestos** (plazos, topes, porcentajes) están en la sección 4. Son decisiones de diseño, no mediciones.

---

## 1. Qué tiene que resolver

Una empresa común reparte ganancias. Una Bastarda no, así que a quien quiera vaciarla le queda otro camino: los costos, los sueldos y las cosas que salen sin figurar como gasto.

| Por dónde se va la plata | Cómo se ve en los libros | Reglas |
|---|---|---|
| Factura por algo que nunca llegó | Un gasto normal, con factura legal | 4 a 6 |
| Compra cara a un amigo, con dos ofertas de relleno | Un concurso con tres ofertas | 8, 11, 13 |
| El margen lo cobra el laboratorio que fabrica | «Compra de medicamentos» | 9 |
| Parientes y ñoquis en la nómina | Sueldos con recibo | 15 |
| Honorarios altos del fiduciario | «Administración» | 16 |
| Un bien vendido barato, un aval, una venta que nunca se cobra | No figura como gasto | 17, 18 |
| Préstamo con cargos escondidos | «Intereses y gastos» | 19, 20 |
| La misma máquina cobrada dos veces | Desgaste por un lado, cuota por el otro | 21 |
| Reserva que crece sin tope | «Aporte a reservas» | 23 |
| Mercadería anotada como vencida y vendida afuera | «Vencidos» | 27 |
| Los bienes, el día que se termina | No se ve hasta el final | 38 |

Ninguna de estas salidas exige alterar un registro. Por eso un registro inalterable no alcanza: guarda la factura falsa igual de bien que la verdadera. El marco pone el control en la entrada del dato, y deja el sello para lo que sirve, que es probar que nadie lo cambió después.

---

## 2. Contrato o ley

`CASCADA_LEGAL_BASTA.md:34` clasifica LMV-06 como ley ordinaria. Para el piloto no parece hacer falta.

- El Código Civil y Comercial ya obliga al fiduciario a rendir cuentas, al menos una vez por año (art. 1675), y el contrato no lo puede dispensar (art. 1676).
- Esa rendición tiene que estar documentada y coincidir con los libros (art. 859).
- No encontré nada en esos artículos que impida pactar más: cuentas mensuales, públicas y con este detalle.

**Propuesta:** partir LMV-06 en dos.

| Pieza | Qué es | Cuándo |
|---|---|---|
| **LMV-06a** | Este marco, como anexo obligatorio del contrato de fideicomiso. El Ministerio lo aprueba como condición para habilitar el piloto | Antes de la primera Bastarda |
| **LMV-06b** | Una ley corta, solo para obligar a terceros | Después, con un piloto que mostrar |

La ley haría falta para que cualquiera pueda consultar quién es dueño de un proveedor y para que el Estado prefiera comprarle a quien abre sus cuentas. Si una persona cualquiera puede exigir la publicación sin ley es una pregunta para el abogado (sección 8).

**Un camino que conviene evaluar.** La ley 27.275 obliga a dar información pública a los fideicomisos constituidos «total o parcialmente con recursos o bienes del Estado nacional» (art. 7, inc. m). Si el Estado aporta algo al constituir la Bastarda, cualquier persona gana el derecho legal de pedir información. Tiene dos límites: quedan exceptuados los secretos comerciales y los datos confidenciales de terceros (art. 8, incs. c y d), y el Estado queda adentro. No lo recomiendo ni lo descarto: es una decisión política.

---

## 3. Las reglas

Escritas para copiarse en el contrato. El porqué va en cursiva cuando la regla no se explica sola.

### A. A quién y a qué alcanza

**1.** Este marco alcanza a la Bastarda, a su fiduciario en todo lo que hace para ella, y a cualquier entidad que la administre o que ella controle. Un gasto no sale de estas reglas por pasar por otra entidad.

**2.** Toda la plata pasa por cuentas bancarias a nombre del fideicomiso, separadas de las del fiduciario. La lista de cuentas es pública. Lo que se cobra en efectivo se deposita entero al día hábil siguiente. Los pagos en efectivo se limitan a una caja chica con tope, que nunca se alimenta de la cobranza.

**3.** El fideicomiso lleva libros propios, separados de los del fiduciario, según los artículos 320 a 331 del Código. Lo que se publica sale de esos libros, y la auditoría certifica en cada cierre que coinciden. *Si no, habría una contabilidad para mostrar y otra para usar.*

### B. Cómo se hace un gasto

**4.** Ningún gasto se paga sin tres piezas que coincidan. Una cuarta lo cierra.

| Pieza | En una compra | En otros gastos |
|---|---|---|
| **Pedido** | Qué, para qué, quién lo decidió y qué ofertas había | Contrato de trabajo, de préstamo o de servicio, o norma que obliga |
| **Recepción** | Quién lo recibió, cuándo y cuánto | Período trabajado, período cubierto |
| **Comprobante** | Factura autorizada por ARCA, de un proveedor que no figure en su base de apócrifos | Recibo de sueldo, declaración jurada, liquidación del banco |
| **Pago** | El movimiento bancario a la misma persona, por el total del comprobante menos retenciones, descuentos de ley y notas de crédito, detallados | Igual |

**5.** Quien pide, quien recibe y quien paga son tres personas distintas. Si el equipo no llega a tres, la recepción la firma alguien del Panel Ciudadano, que después no revisa ese gasto.

**6.** En un servicio, la recepción es el resultado: el informe, el trabajo terminado, las horas detalladas. Queda archivado y se publica, salvo que caiga en la regla 29. Una factura que diga solo «asesoramiento» no se paga. *Es la forma más fácil de cobrar por nada.*

**7.** Los contratos grandes se publican antes de pagarse, y el contrato mismo lo dice: hasta que no esté publicado, el pago no es exigible. El precio unitario puede salir tapado, y la regla 28 dice hasta cuándo. *Eslovaquia aplica algo parecido a los contratos del Estado: el que no se publica dentro de los tres meses no vale.*

**8.** Una compra grande necesita tres ofertas de dueños distintos y sin vínculo entre sí, que llegan directo a la auditoría y se abren juntas. Si no se elige la más barata, el motivo se publica antes de pagar. Si no hubo tres, se publica por qué. Las compras se suman por mes y por grupo de dueños, para que nadie esquive el tope repartiéndolas entre sociedades.

**9.** Si un grupo de dueños concentra una parte grande del costo total, elige: le abre su estructura de costos a la auditoría, o compite por la regla 8. Si ninguna de las dos es posible, el informe del mes lo avisa: «el X% de lo que gastamos lo cobra [proveedor], que no muestra sus costos». *Una Bastarda de genéricos probablemente le compre a un laboratorio. Si ese precio es una caja cerrada, «al costo» quiere decir al costo más la ganancia de otro.*

**10.** Se admiten dos excepciones, las dos publicadas y con tope:

- **Anticipo,** cuando el proveedor lo exige. Exime solo de la recepción previa. Lleva garantía y fecha de entrega.
- **Urgencia,** cuando esperar deja sin medicamento a la gente. Exime solo de las tres ofertas y de publicar antes. Nunca se compra de urgencia a alguien vinculado. Se publica en cinco días y el Panel las revisa todas. Dos urgencias seguidas en el mismo rubro se tratan como una falta de quien planifica las compras.

### C. Quién es quién

**11.** Declaran sus dueños y sus vínculos:

- el fiduciario y sus integrantes, el Consejo Técnico, el Panel, la auditoría y todo el personal;
- todo proveedor al darse de alta y todo el que presenta una oferta, gane o pierda;
- quien presta plata, alquila un local, compra para revender o compra a crédito;
- los interventores de la regla 37;
- quien vaya a recibir los bienes al final.

Dueño es quien tiene, directa o indirectamente, el porcentaje de la sección 4, hasta llegar a personas con nombre. Vínculo es la familia hasta segundo grado y los negocios o empleos compartidos de los últimos dos años.

**12.** Quien no declara no vende, no presta, no trabaja y no decide. Hay una sola excepción: un proveedor único, como la distribuidora de luz o el único fabricante de una droga. La aprueba el Panel y se publica. *Tiene que ir por contrato, porque el público no puede consultar el registro oficial de beneficiarios finales (RG 5529/2024, art. 4). Cada empresa sí accede a sus propios datos, así que se le puede pedir esa constancia.*

**13.** Un vínculo no prohíbe la operación. Obliga a tres cosas: se publica al lado del gasto, la persona vinculada no interviene, y el Panel la aprueba.

**14.** Una declaración falsa termina el contrato, obliga a devolver lo cobrado de más y deja al proveedor afuera por el plazo de la sección 4.

### D. El personal

**15.** El Panel aprueba cuántos puestos hay y la escala de sueldos. Se entra por búsqueda abierta y publicada. Si el puesto lo ocupa alguien vinculado, el libro lo dice: «puesto ocupado por una persona vinculada a [quien corresponda]». *Un sueldo tiene recibo legal y no necesita ofertas. Sin esta regla, la nómina sería la puerta más ancha.*

**16.** Lo que cobra el fiduciario se fija en el contrato por todo concepto, reembolsos incluidos, y se publica. Ninguno de sus integrantes puede cobrar, sumando todo, más que el techo de 8 a 1 de PLANEB (4.7).

### E. Lo que sale sin ser un gasto

**17.** La Bastarda no presta plata, no sale de garante y no regala. La venta de un bien que no es mercadería se publica antes, con tres ofertas, y gana la más alta. Nadie vinculado puede comprarlo. Las reservas se colocan solo en las opciones de una lista corta que aprueba el Panel, con tres cotizaciones.

**18.** La venta es al contado, y hay dos casos con reglas propias:

- **Crédito a una institución,** como una clínica o una mutual. Exige declaración, garantía y tope por grupo de dueños. Dar por perdida una deuda lo aprueba el Panel, y se publica quién no pagó.
- **Reventa.** Tiene tope por grupo de dueños y un precio máximo escrito en el contrato. Quien compra por encima de ese tope se trata como revendedor. *Sin eso, alguien compra al costo, revende caro y cumple todo.*

### F. La plata prestada

**19.** De cada préstamo o aporte de capital se publica quién lo hizo, cuánto, el costo total, el plazo y la garantía. Rige igual para el capital cooperativo (F07). Pagarle a un proveedor a plazo con recargo también es un préstamo y se publica como deuda.

**20.** El tope se mide sobre el costo financiero total, con todos los cargos y ajustes. Las ofertas para comparar las pide la auditoría, no la administración. Si no hay tres, rige una tasa de referencia publicada por el Banco Central, que fija el contrato. No se acepta ningún pago atado a las ventas, al ahorro o al crecimiento, ni una garantía sobre el stock o los equipos a favor de alguien vinculado. *Lo primero es un dividendo con otro nombre. Lo segundo permite quedarse con los bienes sin esperar al final.*

**21.** Una máquina se cobra una sola vez. El precio incluye su desgaste y el interés del préstamo que la pagó; devolver el capital prestado no es un costo. Dos aclaraciones:

- **Inflación.** Si un costo ya se actualiza, del préstamo que lo financia entra solo el interés que supera a la inflación. Vale también para la mercadería. *Cargar las dos cosas enteras le cobra la inflación dos veces a la gente.*
- **Plazo.** El préstamo no vence antes de que la máquina se gaste. Si no se consigue, la diferencia se anota como adelanto de los usuarios, actualizado por inflación, y se descuenta del precio después.

### G. El precio

**22.** En el precio entra solo esto: mercadería e insumos, trabajo, servicios, traslado y depósito, seguros, comisiones de cobro, mermas e incobrables, impuestos, desgaste de equipos, intereses, control (auditoría y Panel) y reservas. Los aportes a los fondos de la Red que prevé PLANEB van en un renglón aparte. Las multas también, con el nombre del área responsable. *Como no hay dueños, una multa que no se le reclama a quien falló la pagan los usuarios.*

**23.** Cada reserva tiene un objetivo escrito, medido sobre los costos de funcionar y no sobre la mercadería. Cuando se llena, el aporte se corta y el precio baja. *Una reserva sin tope es un margen.*

**24.** Cada mes se publica el resultado: lo vendido menos lo que costó, se haya pagado o no. La mercadería vendida se cuenta a lo que cuesta reponerla: el precio de la última compra hecha por la regla 8 o la lista vigente del proveedor, el menor de los dos.

- **Si sobra,** primero completa la reserva y después baja el precio. No se reparte ni premia a nadie.
- **Si falta,** primero se usa la reserva, y el precio se corrige al mes siguiente. Vender por debajo del costo se publica como tal.
- **Lo guardado para reponer** no es sobrante, pero tiene renglón propio y tope: las unidades que hay en stock, por su costo de reposición. *Sin tope, sería otro margen.*

*Mirar solo la caja engaña: el mes que se compra stock parece una pérdida y los siguientes parecen un sobrante. Y cobrar la mercadería a lo que costó come el capital: con una inflación de 2% mensual, una caja comprada hace un año y vendida a ese costo paga cuatro quintos de la que la reemplaza.*

**25.** Antes de abrir se publica una canasta fija de productos, con el peso de cada uno. Todos los meses se publica cuánto cuesta esa canasta, en pesos del momento y descontada la inflación del INDEC, contra el mes anterior y contra el primer trimestre auditado. Si pasa el desvío permitido en cualquiera de las dos, quien gestiona lo explica por escrito antes del cierre siguiente. *Cobrar al costo no le da a nadie una razón para gastar menos. Esta regla y la que sigue son las que la dan. La comparación larga evita que una suba lenta pase sin explicación.*

**26.** La comparación con el mercado se define y se publica antes de la primera venta: misma droga, misma dosis, misma cantidad y mismo día. Decide un solo número: el costo completo de la canasta de la regla 25 contra la misma canasta a la mediana de los genéricos equivalentes, con los mismos pesos y en el promedio de tres meses seguidos. Al lado se muestran siempre el más barato y lo que paga quien tiene cobertura. Si la Bastarda sale más cara, se publica igual. *De ese número depende que el piloto siga o se cierre (`KILL_SCALE_GATES.md:178`), así que no puede elegirse después de ver el resultado. Si se eligiera el más barato, un competidor podría cerrar la Bastarda vendiendo a pérdida unos meses.*

**27.** También se cuentan las unidades, por lote: lo que había, más lo que entró, tiene que ser igual a lo vendido, más lo dado de baja, más lo que queda.

- La recepción anota el vencimiento y rechaza lo que vence demasiado pronto.
- Nada se da de baja sin lote, vencimiento y constancia de destrucción de un tercero.
- El depósito se cuenta cada tres meses, sin avisar, con alguien del Panel.
- Si las bajas pasan el tope, responde quien custodia el depósito.

### H. Qué se publica

**28.** Todo se publica sin registro ni pedido previo, para leer en pantalla y para bajar en una planilla abierta:

| Nivel | Qué muestra | Cuándo |
|---|---|---|
| **El precio** | De qué está hecho lo que pagás, renglón por renglón, sin nombrar al proveedor | En cada producto y en cada comprobante |
| **El mes** | Resultado, reservas, deudas, canasta, comparación con el mercado y proveedores que concentran | En cada cierre |
| **El libro** | Cada gasto: fecha, qué, proveedor, monto, estado de sus piezas y vínculo, si lo hay. En la mercadería, cantidad y precio unitario pueden ir tapados | En cada cierre |
| **Los contratos grandes** | El texto completo, con el precio unitario tapado si hay competencia que cuidar | Antes de pagarse |
| **Lo tapado** | Cantidad y precio unitario por proveedor, y ofertas perdedoras. La auditoría y el Panel lo ven desde el primer día | Al cerrar la compra siguiente del rubro, con el tope de la sección 4 |
| **Las personas** | Sueldo de cada puesto. Con nombre, los del fiduciario y el Consejo Técnico | En cada cierre |

*La demora existe porque publicar los precios de los proveedores en el momento puede encarecerlos. Dinamarca empezó a publicar en 1993 lo que cobraba cada productor de hormigón, y en un año los precios subieron entre 15 y 20%. La demora achica ese riesgo y no lo elimina: con el costo de cada producto a la vista, un competidor puede acercarse bastante.*

**29.** Lo reservado se reduce a cuatro cosas: datos de usuarios, datos bancarios y claves, lo tapado por la regla 28, y lo que una ley obligue a guardar. Cada reserva aparece igual en el libro, con monto, motivo y quién la revisó. «Es confidencial» no es un motivo.

**30.** Ninguna venta se publica de modo que permita reconocer a una persona. Salen sumadas por grupo de productos, mes y zona, y no se muestra ningún grupo menor al mínimo de la sección 4. *Comprar un remedio dice algo sobre la salud, que es un dato sensible (ley 25.326, art. 2).*

**31.** Todo contrato incluye el consentimiento del proveedor para publicar. De los proveedores que son personas se publica el nombre, no el CUIT ni el domicilio. *La ley de datos personales también protege a las empresas (art. 2), y el CUIT de una persona suele llevar su DNI adentro.*

**32.** El mes se cierra conciliado con el banco. El extracto le llega a la auditoría directo del banco. Los archivos publicados se registran en el Sello de Tiempo de la Blockchain Federal Argentina, que guarda una huella y no el contenido. Un error se corrige con un asiento nuevo que explica cuál corrige; la versión anterior queda disponible.

### I. Quién mira

**33.** Miran cuatro, y ninguno depende de quien gestiona:

- **La Auditoría Permanente** que ya prevé PLANEB (tabla de 4.1), con acceso a todo. Revisa cada cierre y publica un informe por trimestre.
- **Un contador externo** que audita el año. Lo elige el Panel, cobra un monto fijado de antemano, no puede venderle otra cosa a la Bastarda y rota.
- **El Panel,** por el sorteo de la regla 34. Quien firmó una recepción, una aprobación o un conteo no revisa ese acto.
- **Cualquier persona,** que puede preguntar por cualquier renglón. La pregunta y la respuesta quedan pegadas al gasto. Si el plazo vence sin respuesta, el renglón queda marcado y pasa al Panel.

Hasta que haya usuarios con la antigüedad que pide PLANEB (seis meses), el Panel se sortea entre los firmantes de la petición. El control tiene un costo máximo, como parte del precio (sección 4). Si no entra, se achica el Panel, nunca la auditoría ni el sorteo. El interventor y la revisión externa de la regla 37 van aparte.

**34.** Cada mes el Panel revisa los cinco gastos más grandes y otros elegidos al azar, sueldos incluidos. El sorteo se hace sobre la lista ya cerrada y sellada, con un número público que nadie conoce de antemano, como el primer premio de una quiniela posterior al sello. El resultado se publica.

**35.** Quien demuestre que un gasto es falso cobra una parte de lo que se recupere. No cobra si no se recupera nada, ni si participó, ni si su trabajo era encontrarlo.

**36.** Quien trabaja en la Bastarda y denuncia de buena fe no puede ser despedido ni corrido por eso. La denuncia va a la auditoría y al Panel, no a su jefe.

### J. Qué pasa cuando algo no cierra

**37.** Las consecuencias se activan solas y ninguna deja a los usuarios sin medicamento.

| Qué pasó | Qué se activa |
|---|---|
| El cierre no salió a tiempo | La retribución del fiduciario no se paga hasta que salga. Aviso en la portada |
| Se pagó un gasto sin sus piezas | Se publica y se le reclama a quien lo autorizó |
| El banco y los libros no coinciden | Se publica la diferencia. Si sigue en el cierre siguiente, interventor y revisión externa |
| Un vínculo sin declarar | Regla 14 para el proveedor. Si era alguien de adentro, sale de la decisión y el Panel evalúa removerlo |
| Un fraude probado | Interventor, denuncia penal, reclamo de lo perdido, pedido de remoción del responsable y publicación del caso |

**El interventor** firma las compras solo en los dos casos que marca la tabla. Sale por sorteo de una lista que el Panel aprobó de antemano, cobra lo que fija el contrato, dura 60 días y el Panel lo puede renovar. Compra con las mismas reglas que todos, y sus compras las revisa el contador externo, no la auditoría. Si el proveedor observado es el único, se le sigue comprando al último precio aprobado.

*Publicar no alcanza. En las entrevistas sobre el caso eslovaco aparece justamente eso: con los contratos a la vista, faltaba que alguien respondiera.*

### K. El final y los cambios

**38.** El contrato dice desde el primer día adónde van los bienes cuando el fideicomiso termine. Los usuarios recuperan lo que hayan adelantado, y el resto va a otra Bastarda o a una entidad de bien público con el mismo fin. Nombra un destinatario y dos suplentes, en orden: si la Asamblea rechaza a uno, pasa al siguiente. Todos declaran sus vínculos al firmar y al recibir, y ninguno comparte dueños ni autoridades con fundadores, prestamistas o administradores. Los fundadores renuncian a recibir los bienes. *Repartir todo entre los usuarios de ese momento convertiría el cierre en un negocio. Y si el contrato no dice nada, o si nadie de los nombrados acepta, la ley se los da a los fundadores (arts. 1668 y 1672).*

**39.** Estas reglas cambian solo para adelante, con el texto publicado treinta días antes y el voto del Panel y de la Asamblea. Hay cinco que no se pueden aflojar: las piezas de cada gasto (4), la declaración de vínculos (11), la publicación del libro (28), la independencia de quien audita (33) y el destino de los bienes (38). Los números de la sección 4 cambian por el mismo camino, y los que usan esas cinco reglas solo pueden endurecerse. *Con «dueño» en 60%, la regla 11 seguiría escrita y no controlaría nada.*

---

## 4. Los números a decidir

Todos son propuestas para arrancar. Conviene revisarlos a los seis meses, con datos del piloto.

| Qué | Propuesta | Por qué |
|---|---|---|
| Caja chica (2) | Hasta 1% del gasto del mes | Alcanza para lo cotidiano |
| Compra grande (7, 8, 17) | Desde 1% del gasto mensual presupuestado, por grupo de dueños | En porcentaje, la inflación no lo deja viejo |
| Grupo que concentra (9) | 25% del costo total | A ese tamaño, su margen ya define el precio |
| Anticipo (10) | Hasta 30% de la compra | Acota lo que se puede perder |
| Urgencias (10) | Hasta 5% del gasto del mes | Si se pasa, el problema es de planificación |
| Dueño (11) | 10% | El umbral general que usa ARCA |
| Exclusión por declarar en falso (14) | 5 años | Tiene que costar más que un contrato |
| Reventa (18) | Hasta 2% de las ventas del mes por grupo de dueños | Que ningún revendedor pese |
| Crédito a instituciones (18) | Hasta 5% de las ventas del mes por grupo de dueños | Es lo máximo que se puede perder con uno |
| Tope de costo financiero (20) | El de la más barata de tres ofertas que pida la auditoría | Se comprueba con tres papeles |
| Objetivo de la reserva operativa (23) | 3 meses de costos operativos | Es el de PLANEB (`:700`) |
| Desvío que se explica (25) | 3% en el mes o 10% desde el inicio, sobre la inflación | Uno ve el salto y el otro la suba lenta |
| Vencimiento mínimo al recibir (27) | 12 meses | |
| Bajas de mercadería (27) | 2% de las unidades | |
| Tope para lo tapado (28) | 6 meses | Que «la compra siguiente» no sea nunca |
| Grupo mínimo de compradores (30) | 10 personas | En un pueblo, tres compradores tienen nombre |
| Cierre del mes (32) | 15 días corridos | Da tiempo a conciliar con el banco |
| Costo máximo del control (33) | 5% del precio, sin contar la intervención | Ver sección 6 |
| Rotación del contador externo (33) | 3 ejercicios | |
| Respuesta a una pregunta (33) | 10 días hábiles | |
| Gastos sorteados por mes (34) | 30, además de los cinco más grandes | Ver abajo |
| Recompensa (35) | 10% de lo recuperado, con tope de un sueldo anual mediano | |

**Qué encuentra un sorteo de 30.** Si 5 de cada 100 gastos son falsos, la chance de que salga al menos uno en el mes es del 79%. Si es 1 de cada 100, es del 26% en un mes y del 97% en un año. Con un solo gasto falso por mes entre 300, es del 10% cada mes y del 72% en el año. Que salga sorteado no asegura que alguien se dé cuenta: por eso el Panel pide todas las piezas y no mira solo la factura.

---

## 5. Cómo se vería

**Números inventados, solo para mostrar el formato.**

El precio de una caja, en la góndola o en el comprobante:

| De qué está hecho este precio | $ |
|---|---|
| Medicamento | 620 |
| Sueldos | 120 |
| Traslado, depósito y seguros | 70 |
| Impuestos | 60 |
| Control: auditoría y Panel | 50 |
| Desgaste de equipos e intereses | 40 |
| Reserva | 40 |
| **Total** | **1.000** |

En el informe del mes: *«El 62% de lo que gastamos lo cobra Laboratorio Ejemplo SA, que no muestra sus costos. La reserva va por el 60% de su objetivo; a este ritmo le faltan 10 meses.»*

Un renglón del libro:

| N.º | Fecha | Qué | Proveedor | Monto | Pedido | Recibido | Factura | Pago | Vínculo | Preguntas |
|---|---|---|---|---|---|---|---|---|---|---|
| 0412 | 14/3 | Alquiler del depósito, marzo | Depósitos Ejemplo SRL | 84.000 | ✓ | ✓ | ✓ | ✓ | Ninguno declarado | 1, contestada |

Para llevarlo alcanza un programa contable común. Lo que hay que construir es la página pública y la exportación mensual. No hace falta una blockchain propia, y eso coincide con la corrección que PLANEB ya se hizo (`:16`).

---

## 6. Lo que este marco no resuelve

- **El Panel de PLANEB es caro para una Bastarda chica.** Son 15 panelistas con un sueldo mediano cada uno (`PLANEB:403`), más 3 auditores. Para que esos 18 sueldos sean el 5% del precio, cada uno de los 10.000 usuarios tendría que gastar por mes el 3,6% de un sueldo mediano. Si gasta el 1%, el control se lleva el 18% del precio. En el piloto, el Panel tiene que ser más chico o de pocas horas.
- **El retorno por afuera.** Si un proveedor cobra un precio razonable y le devuelve una parte en efectivo a quien lo eligió, ningún papel lo muestra. Las ofertas y la recompensa lo hacen más difícil, no imposible.
- **Un acuerdo entre los que piden, reciben y pagan.** Tres personas de acuerdo pueden fabricar las piezas. Ahí quedan el conteo del depósito, el sorteo y la denuncia.
- **Dueños que mienten.** Un testaferro bien elegido pasa la regla 11. Lo que cambia es que ahora hay una declaración firmada para reclamarle.
- **Que nadie mire.** Un libro abierto que nadie lee no controla nada.
- **Los proveedores que no quieran.** Algunos no van a aceptar mostrar dueños ni precios. Es posible que los primeros meses haya menos ofertas y no más.

---

## 7. Qué habría que corregir en el corpus

Ya corregido, el 24/12/2026: los artículos del Código mal citados en `PLANEB:1135-1137` y `PLANRUTA:781-784`, y en las copias de esos dos documentos. El sitio cambia recién cuando esto se suba a `main`. El patrimonio separado es el 1685, los acreedores el 1686, el reclamo del beneficiario el 1681 y el plazo de 30 años el 1668.

No toqué nada de lo que sigue. Si el marco se adopta:

| Dónde | Qué dice hoy | Qué propongo |
|---|---|---|
| `PLANEB:267` | Cada peso es auditable «en tiempo real» | Cierre mensual, con contratos grandes publicados antes de pagarse |
| `PLANEB:308-318` | La estructura legal no dice adónde van los bienes al final | El contrato tiene que decirlo (art. 1667, inc. e). Agregar la regla 38 |
| `PLANEB:1816` | Al cerrar, el capital restante se reparte entre los usuarios activos | Choca con la regla 38 y con `PLANEB:1176`, que prohíbe distribuir patrimonio. Elegir uno |
| `PLANEB:314` y `:369` | El Panel remueve al Consejo Técnico | Escribirlo en el contrato como remoción sin causa. Ver sección 8 |
| `PLANEB:461`, `:716` y `:1238` | Se publica el sueldo de cada trabajador; no aclara si con nombre | Por puesto, y con nombre los de quienes dirigen, hasta tener respuesta legal |
| `PLANEB:702` y `:1800` | 3 a 5% de los ingresos al Fondo de Solidaridad | En renglón aparte. Con una sola Bastarda no hay con quién ser solidario: no cobrarlo en el piloto |
| `PLANEB:403` | 15 panelistas con sueldo mediano | Una versión de piloto que entre en el costo máximo del control |
| `PLANEB:852` | «No hay tesorero que pueda desviar fondos» | Un pago automático también paga una factura falsa. Remitir a este marco |
| `PLANRUTA:784` | Para el plazo de 30 años manda a la sección 10.2 de PLANEB | El plazo está en la 12.1. La 10.2 son las fases de lanzamiento |
| `PLANEB:1141-1145` | La renovación automática y el fideicomiso sucesor son «válidos bajo la ley actual» | El Código reduce a 30 años cualquier plazo mayor (art. 1668). La duda pega en la renovación, no tanto en el sucesor |
| `PLANEB:1869` | No requiere evaluación de privacidad, salvo que aparezcan datos personales | Si vende medicamentos al público, aparecen. Hacerla antes del piloto |
| `PLANEB:1872` | No requiere opinión legal en el primer tramo, por riesgo bajo | `CASCADA_LEGAL_BASTA.md:34` le pone riesgo medio. Pedirla con las preguntas de la sección 8 |
| `CASCADA_LEGAL_BASTA.md:34` | LMV-06 es una ley ordinaria | Partirlo en 06a (contrato) y 06b (ley) |
| `KILL_SCALE_GATES.md:175` | «Cero fraude contable» para seguir | Así, a todos les conviene callar un fraude. Proponer: «ningún fraude ocultado ni sin reclamo» |

---

## 8. Lo que hay que preguntar

**A un abogado**

1. ¿Puede el Panel remover al fiduciario sin ir a un juez? Con causa, el Código prevé la vía judicial (art. 1678). Sin causa y pactada en el contrato, las XXX Jornadas Nacionales de Derecho Civil (2025) concluyeron que el fundador puede hacerlo sin juez, y la doctrina que leí incluye a los beneficiarios. Falta saber si vale para un Panel sorteado.
2. ¿Se puede prohibir por contrato que se afloje una regla, y darle a cualquier persona el derecho de exigir la publicación? El art. 1027 admite derechos a favor de un tercero «determinado o determinable», y pide interpretarlos en forma restrictiva.
3. ¿Se pueden publicar sueldos con nombre en una entidad privada? No encontré una fuente concluyente.
4. ¿Es válido retener la retribución del fiduciario hasta que publique el cierre (art. 1677)?
5. ¿Se puede fijar por contrato un precio máximo de reventa (regla 18)? ¿Y prohibir garantías sobre los bienes (regla 20)? El art. 1688 dice que esos límites no se pueden oponer a terceros de buena fe.
6. ¿Cuentan como oferta pública los aportes de 25.000 fundadores?
7. ¿Vale que los fundadores renuncien a recibir los bienes? ¿Un rechazo de la Asamblea cuenta como falta de aceptación (art. 1672)?
8. ¿Aguanta la renovación automática a los 30 años? ¿Y el fideicomiso sucesor?
9. ¿Qué exige la ley 25.326 si la Bastarda le vende medicamentos directo a la gente?

**A un contador**

1. ¿Qué libros tiene que llevar este fideicomiso? Fushimi sostiene que un fiduciario que es persona jurídica está obligado a llevar contabilidad, y menciona a un autor que lo niega para los fideicomisos. La regla 3 lo pide por contrato para no depender de esa discusión.
2. ¿Cómo se autorizan los libros digitales ante el Registro Público del domicilio (art. 329)? El de Inventarios y Balances no se puede reemplazar.
3. ¿Qué encargo corresponde a cada revisión? Las normas profesionales distinguen la auditoría de la revisión de períodos intermedios, que da menos seguridad (RT 37). `READINESS_GATES_ADVERSARIAL.md:65` pide «auditoría trimestral externa»: hay que decidir cuál es, porque el costo cambia.
4. ¿Cómo se concilia el resultado mensual a costo de reposición (regla 24) con los balances que pide la norma profesional?
5. ¿Cuánto cuesta cumplir todo esto para una Bastarda de 10.000 usuarios?

---

## 9. Lo que decide Juan

1. Si LMV-06 se parte en contrato y ley.
2. Si los precios de los proveedores se tapan unos meses o salen en el momento. Lo primero cuida el precio; lo segundo es más fiel al axioma de PLANEB.
3. Si los sueldos van por puesto o con nombre.
4. Adónde van los bienes al final: a los usuarios, como dice PLANEB, o al mismo fin.
5. Contra qué se compara la canasta para decidir si el piloto sigue: la mediana de los genéricos o el más barato.
6. Si el Estado aporta algo al constituir la Bastarda.
7. Si las correcciones de la sección 7 entran al corpus.

---

## 10. Fuentes

**Leídas en el texto oficial**

- Código Civil y Comercial, arts. 320 a 331, 859, 860, 1027 y 1666 a 1697: [InfoLEG](https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/norma.htm). Es el texto original. El control lo comparó con el actualizado y los artículos citados no cambiaron.
- Ley 27.275, arts. 7 y 8: [argentina.gob.ar](https://www.argentina.gob.ar/normativa/nacional/ley-27275-265949/texto).
- Ley 25.326, arts. 2, 7, 8 y 11: [argentina.gob.ar](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion).
- RG 5529/2024, arts. 3 y 4: [argentina.gob.ar](https://www.argentina.gob.ar/normativa/nacional/norma-401787/texto). El umbral de 10% no rige para entidades del exterior sin oferta pública.
- ARCA: verificación de facturas en el [catálogo de servicios](https://www.afip.gob.ar/ws/documentacion/catalogo.asp), y [base de apócrifos](https://servicioscf.afip.gob.ar/Facturacion/facturasApocrifas/default.aspx), que se puede bajar completa. El control de la regla 4 se puede automatizar.
- Ministerio de Salud, [Precios de medicamentos](https://www.argentina.gob.ar/precios-de-medicamentos): muestra el precio en farmacia y el de afiliados a PAMI. No comprobé cada cuánto se actualiza.
- BFA, [Sello de Tiempo](https://bfa.ar/sello2).
- RT 37 de la FACPCE, [texto ordenado](https://www.consejo.org.ar/storage/attachments/RT%2037_Texto%20Ordenado.pdf-C6ZzOSHPlG.pdf).

**Doctrina**

- Deberes contables del fiduciario: Fushimi, [UCA](https://repositorio.uca.edu.ar/bitstream/123456789/20510/1/deberes-contables-fiduciario.pdf).
- Remoción del fiduciario: [conclusiones de la Comisión 5 de las XXX Jornadas](https://www.dch.unne.edu.ar/wp-content/uploads/2025/10/Comision-5-XXX-JNDC-Conclusiones.pdf.pdf), punto II.1.1, y [artículo en abogados.com.ar](https://abogados.com.ar/la-remocion-sin-causa-del-fiduciario-a-proposito-de-un-reciente-fallo-por-remocion-por-justa-causa-del-fiduciario/28490). No leí el fallo que comenta.

**Estudios y casos**

- Dinamarca, hormigón: Albæk, Møllgaard y Overgaard, 1997, [resumen](https://ideas.repec.org/a/bla/jindec/v45y1997i4p429-443.html). Leí solo el resumen. Los autores consideran que la publicación es la mejor explicación de la suba. Ahí se publicaron los precios de todos los competidores; una Bastarda publica los propios, así que el paralelo es parcial.
- Eslovaquia: [estudio de caso de ODImpact](https://odimpact.org/files/case-study-slovakia.pdf) y [entrevistas de Open Contracting](https://www.open-contracting.org/2013/08/14/case_study_open_contracting_in_the_slovak_republic/). Sobre la competencia, [un estudio](https://hivos.org/assets/2021/02/OC-benefits-research.pdf) encuentra más ofertas por contrato en sus dos muestras, y menos compras con un solo oferente en una de ellas. Los autores piden cautela, porque hubo otras reformas al mismo tiempo.

**Precedentes que PLANEB no cita**

- Cost Plus Drugs vende genéricos al costo más 15%, un cargo fijo de farmacia y el envío. CivicaScript publica un precio máximo recomendado. De los dos leí prensa o resúmenes, no sus documentos. Conviene estudiarlos antes de elegir el piloto.
