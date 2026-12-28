Soy un modelo de lenguaje, no una persona. Este informe lo escribió un modelo que hizo de revisor hostil (auditor de cuentas y de fuentes) el 10/11/2026.

# Revisión hostil 1: cuentas y fuentes del borrador «¿El Tesoro se financia con el Banco Central?»

Texto atacado: `v2/docs/editorial/2026-11-10-tesoro-banco-central-borrador.md` (versión 1). No lo edité.

**Qué hice.** Rehíce todas las cuentas con mis propios scripts sobre `series.json` (951 días de factores, de 2022-12 al 2/11/2026), sin usar `salida-cuenta.txt`. Bajé de nuevo la planilla `series.xlsm` del BCRA (hoja NOTAS, que define cada factor) y la serie de inflación mensual (API, id 27). Leí directamente, con `pdftotext -layout`, el estado de resultados de los estados contables 2025 y sus notas 4.22.x, 2.3 y 8.2; las planillas de vencimientos de adelantos de la Tesorería (enero y octubre de 2026); la serie semanal del balance (`serie-anual.xls`); la planilla de Hacienda `Sep26.xlsx`; los artículos 20 y 38 en InfoLEG; los pasajes del IPOM de junio y de septiembre; el documento «Fundamentos» (p. 23-24); el anexo del Informe sobre Bancos, y el texto del informe del FMI. Mis archivos de trabajo están en `.../scratchpad/hostil1/` (bajadas en `dl/`, scripts en `py/`).

**Veredicto corto: no publicar así.** Hay que hacerle seis cambios graves y uno fatal. El fatal se arregla con un párrafo. Los graves cambian dos de las tres respuestas a «¿y entonces?», aunque no la conclusión de fondo («sí le dio»), que sale reforzada.

---

## 1. Tabla de afirmaciones

Claves: **C** = lo comprobé yo hoy contra la fuente primaria; **R** = solo lo comprobé contra el informe de relevamiento; **+** = dice más que la fuente; **X** = incorrecto; **?** = no lo pude verificar.

| # | Afirmación del texto | Fuente que le corresponde | Veredicto |
|---|---|---|---|
| 1 | El rubro de adelantos está en cero todos los días de 2026, 2024 y 2025; el último movimiento es de agosto de 2023 | API, factor 49 | **C** el número. **+** la inferencia: según NOTAS, el factor 49 es la «variación del stock», así que una renovación (se cancela uno y se da otro igual) da cero por construcción (ver F1) |
| 2 | Deuda vieja por adelantos: 4,09 billones nominales a fin de 2024, a fin de 2025 y hoy | API 1225 | C (4.091.100,37 M en las tres fechas) |
| 3 | La ley dice que un adelanto se devuelve dentro de los doce meses (art. 20, texto según la Ley 26.739) | InfoLEG | C. El texto agrega una sanción que el borrador no menciona: si un adelanto queda impago, «no podrá volver a usarse esta facultad» hasta que se reintegre |
| 4 | «Se cancela y se da otro igual, según cuenta el balance» | Estados contables 2025, p. 27 | R para 2025. En 2026 también pasó: las planillas de la Tesorería muestran que 2,28 billones que vencían entre febrero y septiembre de 2026 pasaron a vencer en 2027 (**C**, ver F1) |
| 5 | La base monetaria pasó de 42,96 a 47,24 billones | API 71 | C (42.956.965 → 47.241.558) |
| 6 | La suma de los rubros cierra sin resto | API 46-59 | C: la suma del factor 46 en el período es igual a la variación de la base, 4.284.593 |
| 7 | +22,91 / −8,85 / −9,77 / total +4,28 | API 47; 48+49+50+51; 59 | C (22.905.304; −8.854.375; −9.766.336) |
| 8 | «El Tesoro no puso pesos en la calle: sacó 8,85» | Igual que la fila anterior | El número da C. El rótulo dice más (+): el factor 51 incluye cosas que no son «la calle» (ver G6) |
| 9 | El banco compró unos 16.000 millones de dólares | API 78 | C (15.977) |
| 10 | En 2025 las operaciones con el Tesoro agregaron 7,60 billones | API 48 a 51 | C (7.599.405) |
| 11 | El 14/5 se aprobó el balance: ganancia de 34,26 billones, 24,4 a disposición del Tesoro | Estados contables p. 6; comunicado | Ganancia: C (34.257.935.075 miles). Fecha y 24,4: R |
| 12 | «La ley lo ordena: superado cierto nivel de reservas, deberán ser transferidas libremente…» | Art. 38 | La cita es C. «La ley lo ordena» dice más (+): la ley ordena transferir lo que el Directorio no capitaliza. «Cierto nivel de reservas» induce a error: son los fondos de reserva del propio banco hasta el 50% del capital, no las reservas internacionales (G5) |
| 13 | El 21/5 el saldo pasó de 5,49 a 29,89 billones | API 1265 | C |
| 14 | Coincide 203 de 204 días; «diferencia típica de 335 millones» | API 1265 y 51 | Los números dan C. La descripción está mal: no es una diferencia «típica», es una constante. Es −335 millones todos los días, con signo fijo, 188 días negativos (M1) |
| 15 | El 26/5 salieron 18,4 billones «y la base monetaria no se movió» | API 1265, 51 y 46 | 18,40: C. **X** que la base no se movió: ese día la base subió 1,03 billones. De los 18,59 que salieron de la cuenta, 0,19 sí tuvieron efecto en la base (M2) |
| 16 | Las letras intransferibles se entregaron durante años a cambio de dólares y no se pueden vender | Estados contables, IPOM | C en sustancia |
| 17 | Con 18,4 billones más poco más de 1.000 millones de dólares del FMI se recompraron letras por 22.284 millones de dólares nominales | IPOM de junio | C (el IPOM dice USD 1.043 millones). El mismo IPOM, en el recuadro 4, dice «$ 12 billones» (M5) |
| 18 | Tabla «entró / salió / quedó» | API | La aritmética da C, pero la tabla cierra por construcción (G6) |
| 19 | «Un viaje de cinco días» | Del 21/5 al 26/5 | C (cinco días corridos) |
| 20 | «Los otros 6 se quedaron con el Tesoro» | 24,4 − 18,4 | La resta da C. Lo que sugiere es engañoso: en junio la cuenta bajó de 12,83 a 7,20 y el Tesoro expandió la base en 4,76 billones (G3) |
| 21 | Compró dólares por 10,13 billones, unos 7.000 millones de dólares | API 48 y 5 | C (7.004 millones al mayorista del día anterior) |
| 22 | Esos dólares fueron «para pagar deuda en moneda extranjera» | IPOM de septiembre, párr. 27 | R (vi la frase del párr. 27, que no habla del destino) |
| 23 | «Termina con 4,63 más; sacó 8,85; la diferencia son esos 6» | Identidad | C como identidad: no es un hallazgo independiente (G6) |
| 24 | Sin la transferencia habría tenido que retirar 6 billones más, «con más deuda, más impuestos o menos gasto» | Contrafáctico | La aritmética da C con los supuestos que el texto declara. La lista de vías dice más (+): también podía usar plata propia que tenga en otros bancos, o comprar menos dólares (G6) |
| 25 | Superávit financiero de enero a septiembre: 3,31 billones; primario 13,71; intereses 10,39 | `Sep26.xlsx` | C (3.313.793; 13.705.324; 10.391.530) |
| 26 | Esa planilla no cuenta las rentas recibidas del BCRA | `Sep26.xlsx`, hoja AIF | C (el renglón «RENTAS PERCIBIDAS DEL BCRA» está excluido) |
| 27 | Tabla del estado de resultados: 0,48 / 23,31 / 13,29 / 10,31 / −3,22 / −9,91 / 34,26 | Estados contables pp. 6, 40-41 | Todos los números dan C (13,29 = 6,31 + 4,62 + 2,36 de la nota 4.22.6; −3,22 es el resto). El agrupamiento y los rótulos dicen más que la fuente (+) (G4) |
| 28 | «Casi toda la ganancia es lo que le rinde la deuda del Tesoro» | Ídem | Sobrevive, pero la tabla no lo muestra bien (G4) |
| 29 | Unos 112 billones en títulos | Balance semanal al 31/10 | C (112,46; incluye las letras y algunos títulos provinciales) |
| 30 | «El banco y el FMI dicen» que los 6 son ganancias realizadas y que lo no realizado se usó solo para letras | Suplemento del FMI, párr. 3 | La parte del FMI sobre los 6 da C. «El banco» lo dice: + (no lo encontré en los IPOM ni en el comunicado). «Lo no realizado solo para letras» es inferencia del recuadro 7 del FMI, no texto (M4) |
| 31 | Ganancia por la recompra de letras de 2025: 6,30 billones | Estados contables, nota 2.3 | C (6.299.916.499 miles) |
| 32 | «El único renglón que se les parece» | Estado de resultados | **X**: hay otros renglones que pueden ser realizados. Intereses cobrados sobre títulos, 8,62 (no el CER); multas y cargos a bancos, 0,35; intereses de reservas, 0,48 (G4) |
| 33 | IPOM: «dos destinos ajenos al gasto corriente y sin efecto monetario» | IPOM de septiembre, p. 32 | C |
| 34 | Fundamentos, p. 24: la transferencia «se transforma en emisión cuando los fondos… son retirados» | `reforma.txt` | C |
| 35 | Resumen del memorando técnico del FMI (párrafos 15 y 16) | Informe del FMI | C contra el texto |
| 36 | 24,4 − 4 − 18,4 − 4,63 = 2,6 billones por debajo del tope | Cuenta propia | La aritmética da C. Lo que significa dice más (+): es una fecha que no es de prueba y no se pudo validar (G2) |
| 37 | Letras nuevas por unos 167 millones de dólares | Planilla de colocaciones | R |
| 38 | Las compras de bonos en el mercado «no se publican» | API, factor 59 | **X**/+: según NOTAS, «Otros» (59) «incluye las operaciones de compra / venta de títulos públicos en cartera del BCRA». Se publican agregadas, mezcladas con otras cosas (G1) |
| 39 | Nota sobre el 862,3 | Informe del FMI, tabla 2 | C (fila y nota 7 en el texto; la columna, R por coordenadas) |
| 40 | La cartera pasó de 86,6 a 98,9 billones (reexpresado) | `serie-anual.xls` | C (110.510 − 23.927; 112.465 − 13.579) |
| 41 | Subió 14%, menos que la inflación | API 27 | C: 14,2%, contra una inflación de enero a septiembre de 23,7% (falta octubre). La inferencia dice más (+) (G1) |
| 42 | Los estados contables dicen que en 2024 y 2025 entraron títulos comprados en el mercado, sin dar el monto | Nota 4.2.1.2.3 | C |
| 43 | El BCRA le entrega esos datos al FMI, por plazo | Memorando técnico, sección de datos | C («…purchased and sold in the secondary market by maturity») |
| 44 | «Otras operaciones»: −9,77 billones, 44% del movimiento bruto | API | C (lo recalculé: 44%) |
| 45 | «Un pasivo que la base de datos llama «Otros», sin describirlo» | `series.xlsm` | **X**: la nota 13 lo define: saldo neto de las operaciones de corto plazo del BCRA desde el 15/7/2025, a tasa de mercado, incluidas las simultáneas de BYMA (M1) |
| 46 | Correlación de −0,94; quedan 9,13 billones sin explicar | API 59 y 198 | C (−0,937; −9.766.336 + 633.541) |
| 47 | El informe mensual habla de mercado abierto y pases, sin montos | IMM de septiembre, p. 2 | R |
| 48 | Siete de nueve compras dan el mayorista del día anterior (<0,1%); no hay señal de precio subsidiado | API 48, 1266, 84, 79, 80, 5 | Siete de nueve: C, pero solo si se suman los flujos de reservas de ese día, y eso no se declara. «No puedo separar qué parte era del Tesoro»: **X** según NOTAS (79 = operaciones del Tesoro con el BID, el Banco Mundial y el FMI). Con la misma regla, las otras dos compras dan un precio 5,7% y 3,1% más bajo (M3) |
| 49 | Crédito al sector público: 27,8% → 29,8%; en los privados, 22,1% → 25,4% | Anexo del Informe sobre Bancos | C (27,79 → 29,75; 22,09 → 25,39). Públicos: R |
| 50 | Comunicaciones «A» 8355, 8423, 8443 y 8483 y su resumen | BCRA | R |
| 51 | No se publica quién compra en las licitaciones | Relevamiento | ? |
| 52 | FMI: el superávit pasaba a ser un déficit de alrededor de 0,8% | Informe del FMI, párr. 7, nota 2 | C |
| 53 | El texto del art. 38 es de 2002 | InfoLEG | C para el párrafo citado (Ley 25.562). El segundo párrafo es de 2012 |
| 54 | Lo usaron «gobiernos de todos los signos» | Sin fuente | ? |
| 55 | La reforma (OD 211) permite distribuir solo lo realizado y líquido, y solo para cancelar deuda; «al escribir esto no es ley» | OD 211 | Contenido: R. Estado legislativo: ? (el Senado la aprobó con cambios el 24/9 [S]; hay que mirar Diputados el día de publicar) |
| 56 | «Las reglas tienen más de veinte años» | Varias | +: el art. 38 sí (2002). El art. 20 es de 2012, el costo amortizado de 2024 y el decreto de recompra de 2025 |
| 57 | Producto de unos 1.160 billones | FMI: 24,4 = 2,1% | C (24,4 / 0,021 = 1.162) |
| 58 | 6 billones son medio punto del producto y casi el doble del superávit | Cuenta propia | C (0,52%; 1,81 veces) |
| 59 | *Fiscus*, Lewis y Short | Diccionario | ? (coincide con lo que sé; no lo vi en la fuente) |
| 60 | Último dato, 2/11/2026 | API | C |

---

## 2. Ataques

### FATAL

**F1. «¿Le prestó? No» choca con un documento oficial de 2026.**
- *Premisa.* La planilla de vencimientos de adelantos de la Tesorería al 31/01/2026 mostraba vencimientos ordinarios en 2026 por 3,444 billones: 0,270 en el primer trimestre, 1,708 en el segundo, 0,303 en el tercero y 1,163 en el cuarto. Para 2027 mostraba 0,647. La del 31/10/2026 muestra 1,163 para lo que queda de 2026 y 2,928 para 2027. El stock nominal no cambió (4,091).
- *Mecanismo.* Los 2,281 billones que vencían entre febrero y septiembre de 2026 no se pagaron: ahora vencen en 2027. Es lo mismo que los estados contables describen para 2025: «se otorgaron nuevos adelantos… por un valor nominal equivalente». El factor 49 mide la variación del stock, así que una renovación da cero por definición. El borrador usa ese cero como prueba de que no hubo préstamo.
- *Consecuencia.* En 2026 el banco le dio al Tesoro, al menos, 2,28 billones en adelantos nuevos para pagar los viejos, y probablemente otros 1,16 entre noviembre y diciembre. Están en libros a costo amortizado, muy por debajo del nominal: 3,22 billones contables contra 4,09 nominales. Eso es crédito a tasa casi cero. La respuesta «No» a la primera pregunta es falsa tal como está escrita, y el texto mismo la llama «un detalle que no cambia la respuesta».
- *¿Y después qué?* (1) Un lector con la planilla de la Tesorería en la mano (es pública) desarma la primera de las tres respuestas, y con ella la credibilidad de las otras dos. (2) El art. 20 dice que si un adelanto queda impago, la facultad no puede volver a usarse. Una renovación sin pago en efectivo es, como mínimo, discutible frente a ese texto, y el borrador dice «no digo que sea ilegal» solo sobre el art. 38: deja abierto un flanco legal sin haberlo mirado. (3) Si el autor dice «renovar no es prestar», está usando una vara más estrecha que la del Gobierno, que él mismo critica en «Tres varas».
- *Arreglo.* Cambiar la respuesta a «No le prestó plata nueva; le renovó lo que vencía», con el monto (2,28 billones entre febrero y septiembre, según la Tesorería). Explicar que el factor 49 no puede mostrar una renovación. Sacar «no cambia la respuesta».
- *Ataque al arreglo.* La lectura de que «se renovaron» es mía: la Tesorería no usa la palabra «prórroga». Podrían haberse pagado en efectivo y vuelto a pedir. Pero entonces el factor 49 tendría que mostrar dos movimientos que se compensan en días distintos, y es cero todos los días. Si fueron el mismo día, es una renovación en todo menos el nombre. *¿Y después qué?* El arreglo sobrevive si se dice «la planilla de la Tesorería muestra que se corrieron a 2027». Así se cita la fuente sin atribuirle una palabra que no usa.

### GRAVES

**G1. Las compras y ventas de bonos no son invisibles: viven dentro de «otras operaciones» (59), y el texto las separa en dos misterios distintos.**
- *Premisa.* La hoja NOTAS de `series.xlsm` dice que «Otros» incluye «las operaciones de compra / venta de títulos públicos en cartera del BCRA, gastos generales y el efecto monetario de las operaciones de futuros». La nota 13 define la serie 198: es la posición neta de las operaciones de corto plazo del BCRA desde el 15/7/2025. El factor 52 («pases») solo registra hasta el 14/7/2025.
- *Mecanismo.* Si a 59 se le saca el componente de pases (+Δ198), lo que queda es, en buena parte, la operación con bonos. Mes por mes (millones de pesos): enero +831.429; febrero +554.151; marzo −1.025.663; abril −1.160.029; mayo −771.015; junio −3.004.661; julio −2.255.192; agosto −974.162; septiembre −1.028.040; octubre −306.004. Hay expansión en enero y febrero (unos 1,39 billones) y contracción fuerte en junio y julio. La cartera con criterio contable homogéneo cuenta lo mismo. Pasó de 86,58 (diciembre, reexpresado) a 97,21 en abril (hoja 2026, fila 114, menos letras): +12,3%, igual a la inflación de enero a abril (12,3%). De abril a octubre llegó a 98,89: +1,7%, contra una inflación de mayo a septiembre de 10,0%. El IPOM de junio dice que el BCRA «aumentó la oferta de bonos dollar-linked» en el mercado secundario.
- *Consecuencia.* (a) «No se publica cuánto es compra y cuánto venta» es falso como está dicho. Se publica el neto diario, mezclado con gastos y futuros. (b) La cuenta de la segunda pregunta (48+49+50+51) deja afuera, por definición del BCRA, el canal que el FMI llama financiamiento: las compras de bonos están en 59, no en «operaciones con el Tesoro». (c) El promedio «subió 14% en diez meses, menos que la inflación» esconde dos etapas. En la primera la cartera creció a la par de la inflación, con algo de expansión no explicada en enero y febrero. En la segunda cayó en términos reales, lo que es compatible con ventas netas.
- *¿Y después qué?* (1) Si en enero y febrero hubo compras, eso pesa en la prueba del FMI de fin de marzo (que mide las compras hasta el fin del mes anterior), y encaja con el 862,3 positivo (G2). (2) Si de mayo a octubre hubo ventas netas, la conclusión «no emitió» sale más fuerte que en el borrador, pero por una razón distinta de la que da. (3) Cualquier lector que abra NOTAS ve que el autor no leyó la definición del rubro que él mismo llama «el que más se mueve».
- *Arreglo.* Reescribir «Qué hay adentro de otras operaciones» y «Cuántos bonos compra» como una sola sección. Citar la definición de NOTAS y la nota 13. Mostrar el residuo de 59 neto de pases por mes, y la cartera por etapas: diciembre a abril, y abril a octubre. Decir que el residuo mezcla bonos con gastos y futuros, y que la cartera también cambia por precio y por canjes. En la segunda pregunta, agregar una línea: «sumando las operaciones con bonos (dentro de 59), el resultado no cambia de signo».
- *Ataque al arreglo.* El residuo de 59 no es solo bonos. Los gastos generales del BCRA son unos 0,32 billones por año, poco. Pero el canje de julio y la reclasificación contable de mayo pueden mover la cartera sin que haya compra. Además, la columna de enero a abril «reexpresada» sale de una hoja que mezcla criterios en la fila de «Otros». *¿Y después qué?* El arreglo tiene que presentarse como «señal», no como medida. Aun así es mejor que lo que dice el borrador: la señal existe y es pública.

**G2. La lectura de la regla del FMI no está validada, y donde se puede validar no reproduce los dos números que publicó el Fondo.**
- *Premisa.* El borrador aplica: utilidades por encima de 4, menos la recompra, menos el aumento de los depósitos en pesos, y le da −2,6 billones al 2/11. Sobre el doble conteo: no lo hay. El pago de 18,4 baja los depósitos (eso suma 18,4 al financiamiento neto) y se descuenta como pago (eso resta 18,4). Las dos cosas se anulan, y en la práctica las utilidades quedan neteadas por el aumento de los depósitos. El −2,6 se lee mejor así: de los 4 billones de margen que el Fondo le dio al Tesoro, usó 1,4.
- *Mecanismo.* (a) Las pruebas son a fin de junio (criterio de desempeño) y a fin de diciembre. El 2/11 no es una fecha de prueba. Con la misma lectura, mes por mes: enero −0,13; febrero −0,21; marzo −1,95; abril −4,22; mayo −6,66; **junio −1,04**; julio −2,08; agosto −1,61; septiembre −1,82; octubre −2,85; 2/11 −2,63. En la única prueba que ya pasó, el margen es menos de la mitad del que cita el texto. (b) Prueba hacia atrás. La nota 7 de la tabla 2 dice que, para diciembre de 2025 y marzo de 2026, la cuenta va desde el 31/7/2025. Los depósitos en pesos eran 14,24 el 31/7/2025, 4,17 el 30/12/2025 y 6,11 el 31/3/2026. Sin utilidades en ese tramo, la lectura del borrador daría unos +10,1 billones a diciembre y +8,1 a marzo. El FMI publica −0,16 («Met») y +0,86. Hay una diferencia de unos 10 billones. Puede ser que el memorando anterior (CR 25/219) definiera distinto los depósitos. O puede ser que la lectura no sea la que usa el Fondo. (c) El 862,3 de marzo, restado del −162,4 de diciembre (con la misma base), da que en el primer trimestre de 2026 el financiamiento neto medido por el FMI **subió 1,02 billones**, en un trimestre en que los depósitos en pesos crecieron 1,95. Con la definición actual, eso exige unos 3 billones de financiamiento bruto en el trimestre: compras de bonos, letras nuevas o adelantos contados como nuevos.
- *Consecuencia.* La frase «da 2,6 billones por debajo del tope» informa un margen que (i) no corresponde a ninguna prueba, (ii) en la prueba de junio es 1,0 y (iii) sale de una lectura que, aplicada al único tramo con datos oficiales, no da lo que dio el Fondo. Además, el único dato oficial posterior a diciembre (862,3) apunta en la dirección contraria a la del borrador. El texto lo manda a una nota al pie y no lo usa.
- *¿Y después qué?* (1) Un economista que conozca el memorando va a decir que el autor «aplicó» una regla sin probar que su lectura reproduce los números del dueño de la regla. (2) Si la tercera revisión del FMI (la prueba de fin de junio) se publica y dice «not met» o da un número distinto, el texto queda desmentido por la fuente que eligió. (3) El 862,3 junto con el residuo de 59 de enero y febrero (G1) es la pista más fuerte de compras de bonos de todo el expediente, y el texto la descarta.
- *Arreglo.* Presentar la cuenta a fin de junio (−1,0) y decir: «es mi lectura; aplicada a 2025 no reproduce los números del Fondo, así que no la tomen como su resultado». Subir el 862,3 al cuerpo, con una frase: «el único dato oficial posterior a diciembre muestra que en el primer trimestre el financiamiento neto medido por el Fondo creció cerca de 1 billón; no sé por qué». Explicar el −2,6 como «usó 1,4 de los 4 de margen».
- *Ataque al arreglo.* Sin el memorando de CR 25/219 no sé si la prueba hacia atrás falla por la lectura o por un cambio de definición. Decir «no reproduce» puede ser injusto con la lectura del autor. *¿Y después qué?* Hay que bajar el memorando de CR 25/219 y rehacer la prueba hacia atrás antes de publicar. Si con esa definición da −162,4, la lectura queda validada para el tramo anterior y se puede afirmar con más fuerza. Si no da, la sección del FMI tiene que quedar como pregunta y no como cuenta.

**G3. «Este año no puso un peso en la calle» y «los otros 6 se quedaron» chocan con junio.**
- *Premisa.* En junio de 2026 la suma 48+49+50+51 fue **+4,76 billones**. Los depósitos en pesos bajaron de 12,83 (29/5) a 7,20 (30/6), y el Tesoro compró 0,86 billones en dólares.
- *Mecanismo.* Una semana después de recibir las utilidades y recomprar letras, el Tesoro sacó de la cuenta unos 5,6 billones, y 4,76 fueron a la base. Según la definición del propio BCRA en Fundamentos, p. 24, eso es la transferencia volviéndose emisión. Recién en julio la licitación volvió a llenar la cuenta (IPOM de septiembre, párr. 42: «factor de contracción»).
- *Consecuencia.* La frase de cierre «este año no puso un peso en la calle» es cierta solo como neto acumulado al 2/11. Mes por mes, es falsa en junio, y por un monto del orden de los 6 billones que el texto dice que «quedaron».
- *¿Y después qué?* (1) El lector que mire la serie mensual va a ver justamente lo que el texto niega, y en el mes más sensible. (2) Como la plata es fungible, decir que «los 6 se quedaron» es una afirmación sobre el saldo, no sobre el uso. El colchón se usó y se repuso con deuda. (3) Eso refuerza la tesis del autor («le dio»): el texto pierde un argumento a favor que tenía delante.
- *Arreglo.* Cambiar a: «En el neto del año, el Tesoro retiró pesos. Pero en junio, con la cuenta recién cargada, puso 4,8 billones en la base, y los repuso en julio con deuda». Sacar «no puso un peso en la calle».
- *Ataque al arreglo.* Junio tiene pagos estacionales (aguinaldo) y un vencimiento en dólares el 9/7, así que la salida podía pasar con o sin utilidades. *¿Y después qué?* Es cierto, y por eso hay que decir «con la cuenta recién cargada», no «gracias a las utilidades». El dato es el mismo en los dos casos, y sin el colchón ese retiro habría necesitado deuda antes.

**G4. La tabla del estado de resultados está mal agrupada y rotulada, aunque su conclusión sobrevive.**
- *Premisa.* La nota 4.22.4 abre los 10,31 billones de «diferencias de cotización». Reservas: +23,09 (divisas 13,13 y oro 8,00, entre otras). Títulos públicos nacionales: +13,94. Adelantos: −2,38. Organismos internacionales: +2,50. Pasivos: −26,83 (depósitos −7,64, títulos del BCRA −4,20, otros pasivos −11,32, otros −3,67). La nota 4.22.1 abre los 23,31: intereses 8,62 y CER 14,68. El art. 55 de la Ley 27.798 (nota 8.2) ordena pagar en 2026 el capital y el 60% de los intereses de las letras con letras nuevas.
- *Mecanismo.* (a) El rótulo «plata que vino de afuera del Estado» va solo sobre 0,48. Pero +23,1 de revaluación de reservas, incluidos 8 de oro, tampoco vienen del Tesoro, y quedan escondidos en «diferencias de cotización», mezclados con +13,94 que sí son sobre títulos del Tesoro. (b) Los 14,68 de CER son indexación: en un balance ajustado por inflación los compensa en buena parte el resultado por exposición a la inflación (−9,91). Presentarlos como «lo que le rinde» la deuda del Tesoro mezcla una ganancia nominal con una real. (c) Los 6,97 de devengamiento de letras y adelantos y los 13,94 de valuación no son plata: son ajustes contables sobre créditos contra el Tesoro. (d) «Intereses… del Tesoro»: los intereses de las letras se pagan en buena parte con más letras. (e) Lo de «el único renglón que se les parece» a 6 billones realizados es falso: intereses cobrados 8,62, multas 0,35, intereses de reservas 0,48.
- *Rehecha* (billones, en pesos de diciembre de 2025): créditos contra el Tesoro, +48,15 (intereses 8,62; CER 14,68; recompras y canjes 6,31; devengamiento de letras 4,62 y de adelantos 2,36; valuación de títulos 13,94; valuación de adelantos −2,38). Reservas, +23,57 (intereses 0,48; revaluación 23,09). Organismos, +2,50. Revaluación de pasivos, −26,83. Resto, −3,24. Ajuste por inflación, −9,91. Total: 34,24, que es 34,26 menos el redondeo.
- *Consecuencia.* La conclusión sale más fuerte: los créditos contra el Tesoro (48) superan la ganancia entera (34), y lo que viene de afuera se compensa con los pasivos en dólares. Pero la tabla publicada no muestra eso. Muestra un 0,48 «de afuera» que es una elección del agrupamiento, y la inferencia sobre los 6,30 descansa en una frase falsa.
- *¿Y después qué?* (1) Un contador con la nota 4.22.4 va a decir que la tabla esconde 23 billones de revaluación de reservas para que parezca que todo viene del Tesoro, y va a tener razón sobre la forma aunque no sobre el fondo. (2) Si el autor rehace la tabla, gana: ve que lo no monetario (CER, devengamiento, valuación) es la mayor parte, y que eso es justo lo que la reforma prohíbe distribuir. (3) Sobre las unidades: la tabla está en pesos de diciembre de 2025 y los factores en pesos corrientes de 2026. Comparar 6,30 con 6 es legítimo solo si la distribución se calculó en pesos de diciembre (los 35,8 de resultados no asignados están en esa moneda), y hay que decirlo.
- *Arreglo.* Usar la tabla rehecha de arriba, con una columna «es plata / es ajuste contable». Cambiar la inferencia de los 6,30 a: «los renglones que pueden ser realizados son la recompra (6,30), parte de los intereses cobrados (hasta 8,62), las multas (0,35) y los intereses de reservas (0,48); casi todos vienen del Estado».
- *Ataque al arreglo.* No sé qué parte de los 8,62 se cobró en efectivo, porque una parte de los intereses de 2025 se pagó con instrumentos (nota 2.10, Decreto 1104/24). *¿Y después qué?* Decir «hasta 8,62» y citar la nota. Lo que sobrevive es la dirección, no el número.

**G5. «La ley lo ordena»: la ley ordena transferir lo que el Directorio decide no capitalizar.**
- *Premisa.* El art. 38 dice: «Las utilidades que no sean capitalizadas se utilizarán para el fondo de reserva general… hasta que los mismos alcancen el CINCUENTA POR CIENTO (50%) del capital». Recién después vienen las transferencias. Fundamentos, p. 24: el monto se limita «descontando el monto que el Directorio del BCRA resuelva no distribuir para capitalizar su balance». En mayo de 2026 el Directorio capitalizó y reservó 11,4 y transfirió 24,4.
- *Mecanismo.* El tamaño de la transferencia es una decisión del Directorio, dentro del marco del art. 38. «Superado cierto nivel de reservas», además, se va a leer como reservas internacionales.
- *Consecuencia.* El texto le atribuye a la ley una decisión que fue del Directorio. Así le quita responsabilidad a la decisión que el autor llama financiamiento, y debilita su propia tesis.
- *¿Y después qué?* (1) Un abogado lo corrige en una línea. (2) Si el Directorio podía capitalizar más, «sí le dio» pasa a ser una elección y no un mandato, lo que vuelve más pertinente la pregunta. (3) La frase «No digo que sea ilegal: el artículo 38 ordena transferir» queda floja.
- *Arreglo.* «El art. 38 ordena transferir lo que el Directorio no capitalice, una vez que sus fondos de reserva llegan a la mitad del capital. Este año el Directorio capitalizó 11,4 y puso 24,4 a disposición».
- *Ataque al arreglo.* No leí la resolución del Directorio ni sé si hay un piso legal o contable que obligara a ese reparto, por ejemplo por la reserva general. *¿Y después qué?* El arreglo solo dice lo que dicen la ley y el BCRA. No afirma que el Directorio pudiera haber transferido cero.

**G6. La tabla «entró / salió / quedó» cierra por construcción, y su renglón central tiene un rótulo que dice más de lo que mide.**
- *Premisa.* Según NOTAS, el factor 51 es la «variación de las cuentas del Tesoro Nacional en el BCRA y aportes del BCRA al Tesoro». También incluye los «movimientos de la cuenta ANSES Obligaciones de Pago Previsional» y el efecto de los pagos de servicios de títulos en cartera del BCRA. La serie 1265 son «depósitos del gobierno», no solo del Tesoro.
- *Mecanismo.* Por definición, 51 ≈ −Δ1265 más ajustes. Entonces «retirado de la economía» = −(48+50+51) = 10,13 − 24,4 + Δ1265 + 18,4 + 0,09. Despejando sale la tabla, que es un álgebra sobre el saldo de una sola cuenta. Lo único empírico que agrega es que la salida del 26/5 (18,40) coincide con lo que dice el IPOM. Y «la economía» incluye la plata que el propio Tesoro (o la ANSES) tenga en otros bancos: si pasó plata propia del Banco Nación al BCRA, eso cuenta como «retirado».
- *Consecuencia.* «Pesos que el Tesoro retiró de la economía» y el contrafáctico «con más deuda, más impuestos o menos gasto» suponen que los 8,85 vinieron de terceros. Los datos no lo separan (los depósitos del sector público en bancos subieron de 34,4 a 51,5 billones según el relevamiento, pero ese número incluye a las provincias). Y «leela despacio, ahí está la respuesta» le pide al lector que lea como prueba algo que es una identidad.
- *¿Y después qué?* (1) La tabla sigue siendo útil como contabilidad de la cuenta, que es lo que es. (2) El contrafáctico de los 6 billones depende de una vía (deuda, impuestos o gasto) que los datos no identifican. (3) La «diferencia de 335 millones» de cada día (M1) es la prueba de que en 51 hay algo más que el espejo.
- *Arreglo.* Rotular «entró a la cuenta desde el resto del sistema (deuda, impuestos, otros bancos), neto: 8,85». Presentar la tabla como «la cuenta del Tesoro en el BCRA, ordenada». Agregar al contrafáctico: «o usar plata propia que tenga fuera del banco».
- *Ataque al arreglo.* Con eso la tabla pierde dramatismo. *¿Y después qué?* Lo pierde el adorno, no la tesis: los 18,4 que fueron y volvieron y los 6 que quedaron siguen siendo ciertos.

### MANEJABLES

- **M1. La diferencia de 335 millones es una constante, y el espejo es la definición, no un hallazgo.** En los 203 días es −335 millones (de −334 a −336), con signo fijo. Es un componente sistemático de 51, no ruido. Y «encontré algo que no sabía que se podía ver» describe la definición de NOTAS. *¿Y después qué?* El que lo note va a dudar del resto del método. → Decir «el BCRA define ese rubro como la variación de la cuenta; lo comprobé: coincide todos los días salvo el 26/5, con un resto fijo de 335 millones por día que no identifico». También: la serie 198 está definida en la nota 13, así que hay que corregir «sin describirlo». Además, que la cuenta sea un espejo exacto implica que en 2026 no se pagaron, desde esa cuenta, servicios de títulos que tiene el BCRA (y según los estados contables, tenía letras capitalizables que vencían en enero, abril y mayo de 2026). Vale una pregunta en «Lo que no se ve».
- **M2. «La base monetaria no se movió» el 26/5.** Ese día subió 1,03 billones (factor 46), y 0,19 de lo que salió de la cuenta tuvo efecto. → «Esa salida no tuvo efecto en la base».
- **M3. El precio de los dólares.** La regla (variación del saldo en dólares menos los flujos de reservas del sector público y de organismos) reproduce el mayorista del día anterior con 0,00% en siete casos. Sin el ajuste, el 14/1 da 3.826 y el 8/7 da 965: el texto no declara que hace ese ajuste. Con la misma regla, el 5/2 da 1.365 contra 1.448 (−5,7%) y el 30/3 da 1.334 contra 1.376 (−3,1%). NOTAS define la serie 79 como operaciones del Tesoro con el BID, el Banco Mundial y el FMI, así que «no puedo separar qué parte era del Tesoro» no es la razón. Si fuera precio, el subsidio sumaría unos 0,07 billones: chico. Otra explicación posible: el 5/2 pudo haber unos 47,5 millones de dólares de otra fuente. *¿Y después qué?* «No encontré señal» es falso; «encontré una señal chica que no puedo explicar» es cierto, y es más honesto. → Reescribir así y declarar el ajuste.
- **M4. «El banco y el FMI dicen».** Solo el FMI dice que los 6 son realizados (suplemento, párr. 3). Que «lo no realizado se usó solo para cancelar letras» es una inferencia del recuadro 7. → «El FMI dice…».
- **M5. Contradicciones internas de las fuentes que el texto calla.** El IPOM de junio dice 18,4 en el cuerpo y «$ 12 billones» en el recuadro 4. La API respalda 18,4. El 26/5 el saldo en dólares del Tesoro *subió* unos 1.037 millones, que coinciden con +1.040,6 de «organismos». El desembolso entró ese día y no se ve salir para la recompra. → Una nota al pie con las dos cosas.
- **M6. Omisiones que no cambian una cifra del texto, pero sí el cuadro.** (a) El 8/1 el BCRA tomó un REPO por 3.000 millones de dólares con seis bancos del exterior, a 372 días, a SOFR + ~400 puntos, con bonos del Tesoro como garantía (estados contables, nota 8). El 7/1 el Tesoro le compró 2.319 millones de dólares para el vencimiento del 9/1. El banco se endeuda en dólares, el Tesoro le compra esos dólares a precio de mercado, y el costo del REPO baja la ganancia futura del banco y, con ella, las utilidades futuras. Es un canal de «le dio» que el texto no ve. (b) En agosto se recompraron letras por 781,5 millones de dólares con BOPREAL (IPOM de septiembre, párr. 28). Fue sin pesos, y el stock de letras cayó 1.302 millones: hay unos 520 sin explicar. (c) El FMI, párr. 14, sobre fin de 2025: «temporary BCRA interventions in the peso debt market». Esa frase sostiene G1 y el texto no la usa. (d) Los depósitos en dólares del Tesoro bajaron de 2,87 a 1,48 billones: el total de depósitos sube 3,23, no 4,63.
- **M7. El art. 55 de la Ley 27.798 también reemplaza el capital**, no solo el 60% de los intereses (nota 8.2). Corregir la nota al pie.
- **M8. «Más de veinte años» y «gobiernos de todos los signos».** El núcleo del art. 38 es de 2002. El art. 20 es de 2012. El mecanismo de distribuir valuación y recomprar letras depende del costo amortizado (2024) y del Decreto 179/25. «Todos los signos» no tiene fuente. → Citar una fuente con montos por gobierno o sacarlo.
- **M9. Estado de la reforma.** El Senado la aprobó con cambios (24/9, [S]). Hay que verificar en Diputados el día de publicar.
- **M10. Bancos.** El indicador es crédito al «sector público» (incluye provincias y títulos de todo tipo), no solo al Tesoro. La integración de encajes con títulos de licitación existía desde agosto de 2025 («A» 8302, [S]), no solo «desde fines de 2025».
- **M11. Nombre de la serie.** 1265 es «Depósitos del gobierno en el BCRA en pesos». Hay que decirlo en el cuerpo, no solo en la nota.
- **M12. «Para pagar deuda en moneda extranjera»** está bien, pero conviene citar el párr. 27 del IPOM de septiembre, que es la única fuente.

**Cantidad de ataques: 1 FATAL, 6 GRAVES, 12 MANEJABLES.**

---

## 3. Respuestas puntuales a lo que pediste revisar

- **(a) 48+49+50+51 como «lo que el Tesoro puso o sacó de la calle».** Solo es así en términos de base monetaria, y con dos salvedades. El 51 incluye la cuenta de la ANSES, los aportes del BCRA y la plata que el Tesoro tenga en otros bancos. Y deja afuera las compras de bonos, que están en el 59 (G1, G6).
- **(b) ¿El 51 es el espejo de 1265?** Por definición casi sí, con un resto constante de −335 millones por día y la excepción del 26/5. 1265 es «gobierno», no solo «Tesoro» (M1, M11).
- **(c) La tabla «entró / salió / quedó».** Cierra por construcción. Lo único que contrasta es que los 18,4 coinciden con el IPOM (G6).
- **(d) «La diferencia son esos 6» y el contrafáctico.** Son aritmética correcta bajo sus supuestos. La lista de vías (deuda, impuestos, gasto) está incompleta (G6).
- **(e) La tabla de resultados.** Mal agrupada. El CER, el devengamiento y la valuación no son plata. Mezclar pesos de diciembre con pesos corrientes es aceptable si se aclara. La inferencia de los 6,30 parte de una frase falsa (G4).
- **(f) La definición del FMI.** Literalmente es defendible y no cuenta dos veces los 18,4. Pero usa una fecha que no es de prueba (en junio el margen es −1,0), no reproduce los números de 2025 y deja de lado el 862,3 (G2).
- **(g) Los «siete de nueve».** Los reproduje exactos, pero con un ajuste que el texto no declara. Las dos compras restantes dan un precio más bajo, y la razón que da el texto la contradice NOTAS. No prueba que no haya subsidio: prueba que, si lo hubo, fue chico (M3).
- **(h) «14%, menos que la inflación».** La comparación es homogénea en criterio contable, porque diciembre está reexpresado. Pero el promedio esconde dos etapas, y la composición (CER, dólares, tasa fija) hace que comparar con la inflación no sirva para detectar compras (G1).
- **(i) Las citas legales.** El art. 20 está bien citado, pero se omite la sanción por impago, que importa por F1. Con el art. 38 hay dos problemas: «La ley lo ordena» no es exacto y «cierto nivel de reservas» induce a error (G5). Que el texto «es de 2002» es cierto para el párrafo citado. «Todos los signos» queda sin fuente (M8).

---

## 4. Veredicto

**No publicar así. Se puede publicar con estos cambios:**

1. Primera respuesta: «No le prestó plata nueva; le renovó 2,28 billones que vencían en 2026», con la planilla de la Tesorería y la sanción del art. 20 (F1).
2. Fusionar los dos «lo que no se ve» sobre bonos y «otras operaciones». Citar NOTAS y la nota 13, y mostrar el residuo de 59 por mes y la cartera en dos etapas (G1).
3. Sección del FMI: dar la cuenta a fin de junio, presentar el −2,6 como «usó 1,4 de los 4 de margen», subir el 862,3 al cuerpo y declarar que la lectura no reproduce 2025. Antes de publicar, bajar el memorando de CR 25/219 y rehacer la prueba hacia atrás (G2).
4. Sacar «este año no puso un peso en la calle» y contar junio (G3).
5. Rehacer la tabla del estado de resultados (créditos contra el Tesoro, reservas, pasivos, ajuste por inflación, y la columna «plata / ajuste») y corregir «el único renglón» (G4).
6. Art. 38: lo decide el Directorio, y las reservas son las del banco (G5).
7. Cambiar el rótulo «retiró de la economía», presentar la tabla como contabilidad de la cuenta y completar el contrafáctico (G6).
8. Los manejables M1 a M12, en especial M2, M3 y M4, que son frases falsas cortas.

**Lo que sobrevive a todo:** la tercera respuesta («sí le dio») y la idea de que la ganancia del banco es, en su mayor parte, un rendimiento contable de la deuda del Tesoro. Las dos salen más fuertes después de los cambios.

---

## 5. Lo que no pude verificar

- El memorando técnico del FMI de CR 25/219, necesario para la prueba hacia atrás de G2. No lo tengo.
- Si los 2,28 billones de adelantos se renovaron sin efectivo o se pagaron y se volvieron a pedir. Es inferencia del factor 49 en cero y de las planillas de la Tesorería.
- Qué parte del residuo de 59 son bonos y qué parte gastos, futuros u otras cosas, y si la columna reexpresada de enero a abril es homogénea con la de octubre.
- El origen del resto constante de −335 millones por día en el factor 51.
- La resolución del Directorio que repartió 11,4 y 24,4, y si había algún mínimo obligatorio de capitalización.
- Qué parte de los 8,62 de intereses cobrados se cobró en efectivo.
- La inflación de octubre de 2026 (para el período completo de la cartera).
- Las Comunicaciones «A» (no leí los PDF; solo el relevamiento), el porcentaje de los bancos públicos, la planilla de letras nuevas (167 millones de dólares) y la OD 211.
- El estado legislativo de la reforma al 10/11/2026.
- «Gobiernos de todos los signos» y la entrada *fiscus* de Lewis y Short.
- El destino de los 1.043 millones de dólares del FMI el 26/5, que no se ven salir de la cuenta en dólares del Tesoro.
