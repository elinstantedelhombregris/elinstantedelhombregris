# Panel 4 — Vara fraude, evasión y seguridad operativa

Marcas: [S] cierto, [E] estimado, [M] memoria sin verificar. Escala: PBI ~US$ 700 mil M, gasto total ~$1e15 [E]. No leí `contexto-2026.md`; lo que dependa de él va en [E] o [M].

## Hallazgo central

La definición por efecto cierra las vías directas: letras intransferibles, utilidades por revaluación, compras en secundario por bancos públicos. Pero mide una sola flecha: lo que el **Tesoro** debe al perímetro. El dinero llega al Tesoro por otras flechas: el perímetro presta a los **bancos privados**, y estos le prestan al Tesoro. Además, el programa tiene un defecto propio que no estaba en mis informes anteriores: **las sanciones se miden contra una pauta que fija el mismo agente sancionable**. Se puede cumplir cada compromiso, uno por uno, y que no signifique nada.

## Tabla de ataques

Costo / ganancia / detección en órdenes de magnitud. Cadena: golpe → reacción → después.

| # | Ataque (pieza) | Costo / ganancia / detección | Clase | Cadena | Control más barato | Punto nuevo |
|---|---|---|---|---|---|---|
| 1 | **Pauta rodante** (ancla, costo de salida) | ~0 / se anula toda sanción / baja [E] | **FATAL** | Desarrollo 1 | Techos por año escritos en la ley; la pauta solo se corrige hacia abajo | Un revés externo deja al banco central sin margen |
| 2 | **Circuito del banco privado** (prohibición) | ~0 / 1-3% del PBI por año [E] / baja, rezago de meses | **FATAL** | Desarrollo 2 | Prueba funcional ampliada: crédito neto del banco central a bancos contra tenencia de deuda del Tesoro | El que decide qué es «contra tenencia» decide el perímetro |
| 3 | **Deuda flotante**: pagar tarde a proveedores, contratistas, provincias, CAMMESA (regla de gasto) | ~0 / 0,5-2% del PBI por año [E] / media, la deuda comercial sale trimestral | GRAVE | Pagos 90 días tarde → gasto primario «cumple» por caja → la deuda se paga al año siguiente con otro atraso | Medir gasto por devengado; publicar atrasos y stock de deuda comercial | Un devengado auditado exige otro organismo |
| 4 | **Bono ancla reinterpretado** (bono) | Un decreto / evitar un recargo de decenas de miles de M US$ [E] / alta, pero el litigio tarda años | **FATAL** | Desarrollo 3 | Agente de cálculo independiente; disparador por efecto, no por el verbo | El agente de cálculo es blanco de captura |
| 5 | **Tenedores que provocan o litigan** (bono) | Compra previa / ganan si se dispara / baja | GRAVE | Compra bonos → financia campaña o demanda por «efecto» → dispara y cobra | Tope de tenencia por tenedor; disparo solo por agente; prohibir a tenedores certificar | Se limita el mercado secundario |
| 6 | **Termómetro**: regulados atrasados, «precios cuidados», cambio de canasta (meta) | ~0 / 1-3 pp de inflación medida por año [E] / media | **GRAVE→FATAL** | Desarrollo 4 | Publicar inflación sin regulados y brecha tarifaria; canasta y empalme pre-registrados | Más series = más disputa sobre cuál vale |
| 7 | **Información privilegiada sobre banda y pauta** (banda) | 0 / 0,5-3% por señal sobre decenas de M US$ [E] / nula | GRAVE | Sabe el cambio de banda → opera futuros → vende al Tesoro caro | Cambios de banda con 30 días de aviso, hora fija, registro de accesos | Avisar antes invita al ataque |
| 8 | **Intervención disfrazada** (banda) | ~0 / sostiene el tipo de cambio hasta la elección [E] / media | GRAVE | Bancos públicos venden contado con liquidación, futuros y dólar-linked → el piso/techo «se defiende solo» → las reservas bajan sin intervención declarada | Posición total consolidada, incluyendo derivados, en el Tablero | Perímetro más amplio |
| 9 | **Gatillo con sueldos partidos** (pacto) | ~0 / 5-15% del salario [E] / media | GRAVE | Empleador y empleado bajan el sueldo registrado bajo la mediana y pagan el resto fuera de recibo → cobran el gatillo → ahorran contribuciones | Cruce de lo registrado con lo bancarizado | Más cruce = vigilancia |
| 10 | **Sueldos y tarifas impresos con adicionales** (costo de salida) | ~0 / compensa el atraso / media | GRAVE | Sueldo básico impreso, pero suplementos y horas extras → la masa salarial sube más que lo impreso → la regla se cumple en el recibo | Medir masa salarial por dotación, no la escala | Dotación manipulable por contratos |
| 11 | **Retribución del directorio compensada** (costo de salida) | ~0 / la plata intacta / baja | MANEJABLE | Baja el sueldo, suben gastos de representación y honorarios post-mandato | Contar todo pago, incluso 5 años después del cargo | Mide lo que no es sueldo |
| 12 | **Shock externo fabricado o capturado** (cláusula, válvula) | ~0-US$ 1 M / doce meses de gracia y financiamiento / media | GRAVE | Retención de liquidación o un tercero amigo → certifica el shock → 12 meses sin penalidad, y otros 12 con otra causa | Lista numérica cerrada de fuentes internacionales, un solo uso por plazo | El tercero se financia de algún lado |
| 13 | **Válvula partida** | ~0 / financiamiento sin tope práctico / alta si es pública | GRAVE | Inundación y sequía como dos hechos → dos válvulas → tope duplicado | Tope absoluto acumulado por ventana de 10 años | Rigidez en una catástrofe real |
| 14 | **Vaciar el fideicomiso del piso** | ~0 / miles de M US$ [E] / media | GRAVE | El fiduciario compra títulos del Tesoro → luego «préstamo» o cambio de objeto por decreto → el piso se paga con deuda | Fiduciario privado, inversión solo en activos externos, nada del Tesoro | El fiduciario privado es blanco |
| 15 | **Padrón de informales** | US$ 1-5 por identidad / 10-25% de fuga [E, M: IFE 2020] / media | GRAVE | Identidades falsas o múltiples → intermediarios con comisión → uso clientelar | Un CBU por CUIL, validación biométrica, topes | La base biométrica es blanco |
| 16 | **Hipoteca: el seguro** | ~0 / el riesgo pasa al fondo / baja | GRAVE | Toman crédito los que esperan salarios caer → el residuo es sistémico: cae en todos a la vez → el fondo quiebra cuando hace falta | Reaseguro externo, tope de plazo, fondo fuera del Estado | El reasegurador cobra una prima |
| 17 | **Tablero hoy**: la plataforma actual | US$ 0 (phishing a un administrador) / mueve bonos y dólar / alta el lunes | **FATAL hoy** | Desarrollo 5 | Controles previos del paso 0 | Llaves perdidas |
| 18 | **Veredicto implícito del Tablero** (colores) | ~0 / desacreditar / media | GRAVE | Un color verde o rojo es un veredicto → demanda del nombrado → silencio | Sin color; números con intervalo | Menos legible |

## La tabla reutilizable

| Pieza | Forma más barata de cumplir la letra y violar el espíritu | Cómo se ve desde afuera con datos públicos | Control |
|---|---|---|---|
| Meta + pauta | La pauta se reanuncia cada año a dos años | Las pautas sucesivas nunca bajan al techo | Fechas fijas en ley |
| Prohibición | Pases a bancos que compran deuda; flotante | Pasivos remunerados + tenencia bancaria de deuda suben juntos; atrasos de pago | Prueba funcional sobre crédito a bancos; devengado |
| Banda | Futuros y dólar-linked por bancos públicos | Posición en derivados; reservas netas que caen sin compras declaradas | Posición consolidada |
| Bono ancla | «No es una modificación»; correr el perímetro | Decretos sobre canasta o lista de entes | Agente de cálculo; disparo por efecto |
| Gatillo | Sueldo partido y recategorización | Distribución salarial con un hueco bajo la mediana | Cruce con bancarización |
| Tarifas impresas | Cargos fijos, tasas, adicionales | Factura promedio sube más que la tarifa impresa | Factura tipo completa |
| Sueldos impresos | Suplementos | Masa salarial por dotación | Medir masa |
| Retribución | Gastos y honorarios posteriores | Pagos del banco a exdirectores | Contar todo, 5 años |
| Shock / válvula | Tercero amigo; partir el hecho | Mismo tercero en varias certificaciones | Lista cerrada, tope acumulado |
| Fideicomiso | Comprar deuda del Tesoro | Cartera del fiduciario | Inversión restringida |
| Informales | Identidades múltiples, intermediarios | Cuentas por persona, retiros en bloque | Un CBU por CUIL |
| Hipoteca | Selección adversa, fondo ligado al Estado | Mora y quita del fondo correlacionadas | Reaseguro |
| Tablero | Cuenta del administrador | Despliegues fuera de horario | Firma 2 de 3 |

## Desarrollo de los cinco más graves

**1. La pauta rodante (FATAL).** El banco central «cada año anuncia la pauta de los dos años siguientes». La ley fija un techo final sin fecha. Lo que se sanciona (directorio, bono, remoción) se mide contra esa pauta. *Quién:* directorio y Ejecutivo, con acceso total. *Cadena:* (1) Año 1, la inflación está 6 puntos arriba; en lugar de incumplir, se anuncia una pauta nueva que vuelve al techo en dos años contados desde hoy; (2) el desvío medido es cero, el directorio no baja su retribución, la remoción no tiene causal, el bono no se dispara porque el techo final no se tocó; (3) se repite todos los años, y el Tablero publica «distancia a la pauta: 0» mientras la inflación sigue en 25% [E]. *Éxito:* el programa funciona de verdad solo si el techo tiene fecha; si no, las tres sanciones son decoración. *Control:* una senda con techos anuales, y que la pauta se corrija solo hacia abajo; una revisión al alza es un hecho que dispara el bono. *Punto nuevo:* un shock real obliga a elegir entre disparar el bono o mentir. [S sobre el texto: el documento no pone fecha al techo final.]

**2. El circuito del banco privado (FATAL).** La prohibición suma lo que el Tesoro debe al banco central, a bancos públicos y a fondos. No suma lo que el banco central presta a los bancos privados, ni lo que estos hacen con ello. *Quién:* Economía y el banco central. *Con qué:* una norma que deja integrar el efectivo mínimo con letras del Tesoro, pases y redescuentos contra esas mismas letras, y letras del banco central con tope que se «esterilizan» cuando conviene. *Cadena:* (1) El Tesoro emite letras; los bancos privados las compran porque el banco central les da liquidez a cambio (pases) a tasa subsidiada; (2) la base ampliada sube igual que si hubiera un adelanto, pero el balance consolidado muestra «crédito a entidades financieras», no deuda del Tesoro; (3) el Tablero, que mide la partida por partida del perímetro, dice «cumple», y el peso se deprecia seis meses después. *Éxito:* si se cierra con una prueba funcional, el Tesoro paga tasa de mercado y hay riesgo de default, es decir, el costo político que lo empuja de vuelta a la trampa. *Control más barato:* una relación publicada entre el aumento de tenencia bancaria de deuda del Tesoro y el aumento del crédito neto del banco central al sistema, con tope. *Punto nuevo:* la relación es discrecional en el margen. *Detección:* la correlación se ve en datos públicos [E], pero tras un trimestre.

**3. El bono ancla reinterpretado (FATAL).** Se dispara si se «modifica» el techo, se «suspende» la prohibición o se «excede» el tope de la válvula. Las tres son verbos jurídicos. *Cadena:* (1) el techo de 3% queda en la ley, pero el índice contra el que se mide cambia de canasta (ataque 6), así que ya no es el mismo techo; (2) la prohibición no se suspende, se saca un banco público de la lista de «bancos públicos» o se crea un fideicomiso que no es «fondo estatal»; (3) los tenedores demandan; el Tesoro dice que no hubo evento; la causa dura cinco años y mientras tanto el recargo no se paga. *El otro lado:* el tenedor que gana si se dispara compra antes de un hecho que conoce, o financia el litigio. *Control:* disparo por **efecto** («todo acto que tenga el efecto de»), no por verbo, con un agente de cálculo independiente que decide en 30 días de modo vinculante. *Punto nuevo:* el agente decide un monto de decenas de miles de M US$, lo que lo hace comprable. *Costo del atacante:* un decreto; *ganancia:* evitar el recargo [E].

**4. El termómetro (GRAVE tendiendo a FATAL).** El Estado imprime tarifas por la pauta y regula precios. Los regulados pesan 20-25% del índice [E]. Con tarifas impresas a la pauta, si la inflación real se pasa, la tarifa queda atrasada: eso es lo que el documento celebra como costo, pero atrasar tarifas es precisamente la forma más barata de bajar el índice. *Cadena:* (1) el costo de energía sube 40% y la tarifa 18%: el índice baja unos 4-5 pp en el año [E]; (2) la diferencia la paga el Tesoro con subsidio, o con deuda a la generadora (ataque 3), y no aparece como déficit; (3) cuando el atraso es insostenible, se corrige de golpe, y la inflación del año siguiente sube; mientras tanto, el directorio cobró y el bono no se disparó. Los precios «cuidados» sobre la canasta funcionan igual: un acuerdo con cadenas, a cambio de otras ventajas. Cambiar la canasta se hace una vez, con un empalme defendible. *Quién lo detecta:* un índice sin regulados, los privados provinciales y los precios online, sí; el Estado lo desestima como metodología distinta [M: ya pasó en 2007-2015]. *Control:* publicar siempre el núcleo, los regulados por separado, la brecha entre tarifa y costo, y fijar canasta y empalme antes del primer número.

**5. El Tablero con la plataforma actual (FATAL hoy).** Hechos [S, del encargo]: administradores por lista, ingreso con cuenta de un tercero, despliegue automático al subir a `main`, pruebas locales que escriben en producción. *Cadena:* (1) un phishing a la cuenta de un administrador, o a una cuenta de tercero, da acceso, y un cambio subido a `main` se publica solo; (2) el Tablero dice «bono ancla: disparado» o «financió al Tesoro»; mueve bonos CER y futuros de dólar, y quien lo sabía antes gana; (3) el Tablero retira el dato y su credibilidad es cero, sin que nadie haya demostrado el error: es el modo más barato de matar la única pieza que nadie rompió. Variante sin atacante: una prueba local que corre contra la base de producción borra o pisa un valor, y el Tablero publica un número falso. *Controles previos que son reales:* base y cómputo separados de la web, base de pruebas aparte, firma 2 de 3 en hardware con una llave fuera del proyecto, despliegue con revisión de otra persona, hash público de cada entrada, método pre-registrado, dominio y marca registrados, protocolo de error. *Teatro:* «método abierto» sin datos abiertos, auditoría anual, un responsable con nombre sin defensa legal fondeada. *Sobre los diez compromisos:* cada estado binario («disparado», «cumplido») es un veredicto con efecto sobre un bono, así que el Tablero se convierte de hecho en agente de cálculo, con la responsabilidad correspondiente. El color también es veredicto: usar números con intervalo.

## El escenario del punto m: todo legal, todo cumplido en el papel

1. **Año 1.** La pauta se reanuncia dos años hacia adelante cada otoño. Desvío medido: cero. Las sanciones no se disparan.
2. **Año 1-2.** Tarifas impresas a la pauta, con el subsidio pagado como deuda a CAMMESA y proveedores por 4% del PBI [E]. Precios «cuidados» sobre la canasta. Gasto por caja: cumple.
3. **Año 2.** Pases a bancos que compran letras del Tesoro. El perímetro no cambia porque el crédito va a bancos privados.
4. **Año 3.** Canasta nueva con empalme de un tercero «reconocido» y pagado por contrato oficial. El índice baja 1,5 pp.
5. **Año 3.** Shock externo certificado, doce meses de gracia; al vencer, una segunda causa. El pacto cubre a los formales con el gatillo; los sueldos se parten; el fideicomiso del piso compra letras. **Resultado:** el Tablero publica «cumple»; la inflación medida sin regulados es del 28% y la deuda flotante, 4% del PBI [E]. Cuando se corrige todo junto, hay una devaluación, y los tenedores del bono ancla litigan sobre un evento que jamás se declaró.

## Punto 6: contra mis fatales anteriores

| Fatal anterior de mi rol | Esta forma |
|---|---|
| R1 financiamiento indirecto | **MUDA.** Cierra las vías directas, pero se desplaza al circuito de bancos privados y a la deuda flotante; la superficie es mayor porque ahora hay que medir más |
| R2 medir de menos / cambiar canasta | **IGUAL.** Más grave: el Estado fija tarifas y se paga costo de salida contra un índice que él influye |
| R6 válvula | **MUDA a GRAVE.** Tercero, tope absoluto y prohibición de segunda; quedan la captura del tercero y la válvula partida |
| Tablero (R9-R15) | **IGUAL / peor.** Diez compromisos amplían la superficie, y los binarios mueven bonos |
| Nuevos | Pauta rodante; circuito del banco privado; bono reinterpretado |

## Controles previos por paso

- **Paso 0, Tablero:** todos los del desarrollo 5; ningún binario ni color antes de dos meses de series paralelas.
- **Paso 1, medición:** canasta, empalme y deflactor pre-registrados; serie paralela sin regulados; calendario fijo.
- **Paso 2, perímetro:** prueba funcional ampliada (crédito del banco central a bancos contra tenencia de deuda); devengado y atrasos publicados; posición consolidada en derivados.
- **Paso 3, ley:** techos por año con fecha; la pauta solo baja.
- **Paso 4, costo de salida:** agente de cálculo independiente; disparo por efecto; retribución total contada.
- **Paso 5, pacto, informales, fideicomiso, hipoteca:** cruce de SIPA con bancarización; un CBU por CUIL; fiduciario privado sin deuda del Tesoro; reaseguro externo.

## Tres cosas que me harían cambiar de opinión

1. Una ley con techos anuales con fecha y pauta que solo se corrige hacia abajo.
2. Una prueba funcional que enganche el crédito a bancos privados con las compras de deuda pública, probada en datos de 2018-2023.
3. Un piloto de doce meses del Tablero, con firma 2 de 3 y cómputo separado, que resista a un equipo rojo.

**Lo más sólido:** que ningún contrato privado se liquide contra el número, y que los vicios se vean en datos públicos si se publica la partida correcta.
