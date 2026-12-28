# La vara: simulación numérica chica

Modelo agregado de 3.650 días, 20 semillas por configuración, 1.369 filas en el CSV. «Pérdida» = desempleo acumulado en % de un año de producto potencial. Salvo aviso: k = 0,1, phi = 1, d = 30, s = 28, sigma_m = 0,005, L = 30. «M plana» repite el escenario sin emisión de fondo.

## Controles

| Control | Resultado |
|---|---|
| (i) E0 sin ruido | Pasa con matiz: 51 configuraciones, desempleo 0 e inflación mensual 1,875%, no 2,00%: es el 2% de M menos 0,125% mensual de productividad. |
| (ii) E1: R1 peor que R2 | **No pasa** (ver 1). |
| (iii) E2, nominal con k = 0,02 | Pico a 90 días de solo 8,3% con M +2% mensual (la emisión de fondo cierra la brecha en unos 8 meses). Con M plana: 16,0%, pérdida 28,3. Revisado: pasa. |
| (iv) Semilla | Misma semilla da corridas idénticas bit a bit; otra semilla da otra. |

## Tablas centrales (k = 0,1)

| Pérdida de producto | E1 | E2 | E2 M plana | E3 | E5 | E8 |
|---|---|---|---|---|---|---|
| Nominal (k = 1 / 0,1 / 0,02) | 2,4 / 6,5 / 9,4 | 1,0 / 2,4 / 2,8 | 4,9 / 19,6 / 28,3 | 0 / 0 / 0 | 2,2 / 7,6 / 9,9 | 17,4 (k 0,1) |
| R1 (precios) | 2,1 | 2,9 | 14,6 | 25,7 | 8,9 | 103,6 |
| R2 (gasto) | 3,9 | 1,4 | 6,4 | 0,05 | 2,5 | 5,3 |
| R3 a = 0,5 | 2,9 | 1,7 | 6,2 | 0,39 | 3,4 | 9,0 |

Piso de ruido (E0 con M plana): R2 4,9; nominal 3,2 / 8,8 / 12,9.

## Respuestas

**1. Desinflación.** Nadie deja arrastre. La inflación mensual media de los meses 26 a 37 es −0,05 a −0,10% en todos los regímenes (la productividad), y la media móvil de tres meses baja de 0,5% en 3,1 a 3,4 meses para todos. El desempleo posterior al día 730 es 0,2 a 0,45% (ruido). R2 no deja arrastre, pero tampoco lo deja el nominal rígido ni R1. Rezago y suavizado no lo estropean: en las 9 combinaciones de d y s el arrastre queda entre −0,06 y −0,11 y el desempleo bajo 0,5%. Es una no-diferencia, no un mérito de R2.

**Control (ii), explicación.** Con P = max(μW/A, N/Ybar) y el salario real pactado en su equilibrio, R1 no puede empujar precios: el salario queda por debajo del de pleno empleo y el precio lo fija la demanda. El arrastre aparece solo si se agrega un reclamo de salario real 3% sobre el equilibrio (variante `reclamo3`). Entonces R1 genera una espiral: desempleo medio 47,7% e inflación de 2,15% mensual tras la desinflación, contra 2,3% de desempleo y 0,04% de inflación en R2. Ventaja real de R2 sobre R1, pero depende de un supuesto que agregué.

**2. Derrumbe de demanda.** Con emisión de fondo, R2 pierde 1,4 contra 2,4 del nominal asimétrico (k = 0,1) y 2,9 de R1. Con M plana, R2 pierde 6,4 contra 19,6 y 28,3, y R1 14,6: recupera alrededor de 70% de la pérdida. Contra salarios nominales que bajan rápido (k = 1) no gana (6,4 contra 4,9). Con M plana la pérdida de R2 crece con el rezago total d + s: 3,9 (28 días), 6,4 (58), 8,9 (118), 12,4 (208), 15,7 (298). Iguala a k = 1 con unos 38 días y a k = 0,1 recién cerca de 300. Con ruido de 2% y rezagos de 7 días, R2 pierde 5,8 contra 1,2 sin ruido.

**3. Caída de oferta.** El nominal puro da 0 desempleo: como W* = N/μ no depende de A, el salario real baja 6% por precios y no hay despidos con ningún salario atado a N. R2 da 0,05. R1 es el peor: 25,7 con k = 0,1 (2,7 con k = 1), con espiral de precios y desempleo pico de 22,9%. Salario real mínimo contra el inicial: nominal 0,94, R1 0,95, R2 0,93, R3 0,94 a 0,95. Días por debajo de A/μ − 5%: nominal 26, R2 128. El nominal rígido también reparte sin despidos, y R2 sostiene el salario real bajo cinco veces más tiempo.

**4. Auge y parada.** R2 no amplifica el desempleo contra el nominal rígido (pico 9,9% contra 15,8%) pero sí contra el flexible (8,1%). Volatilidad mensual del salario nominal: R2 2,07, nominal 1,06 (k = 0,1) o 1,39 (k = 1), R1 1,57. Desvío del desempleo: R2 1,74, nominal 2,96. R2 duplica la volatilidad salarial y reduce la del desempleo.

**5. Deudas** (exceso de mora en puntos-año; carga máxima c). Con emisión de fondo la deuda nominal gana: la inflación la licúa (E2: c 1,00, mora 0; E5: 0). La deuda atada al gasto sufre c = 1,15 y 0,11 en E2; 0,42 en E5; 0 en E3. En E3 la indexada por precios bajo R1 llega a c 1,29 y 5,9. Con M plana: E2 nominal 4,1 contra 0,25 de la atada al gasto; E5 0,56 contra 0,67, sin ventaja. La cuota sigue al salario por persona, no al empleo: c ≈ 1/E.

**6. Ahorrista.** Sin shock: nominal vale 0,105 al final, por precios 1,00, por gasto 1,16 (sigue la productividad). Peor caída del atado al gasto (con R2): E2 −8,1% contra −6,6% de E0 de piso por ruido, −12,5% con salarios rígidos; E3 −10,5%; E5 −8,7% contra −19,8% con salarios rígidos. Con M plana: E2 −6,0 contra −4,1 de E0. La unidad vale N/P por persona, o sea el producto real: ahorrar en ella es comprar una acción del producto.

**7. Adopción parcial** (k = 0,1; pérdida con phi = 0 / 0,2 / 0,5 / 0,8 / 1 para R2). E2: 2,41 / 2,07 / 1,62 / 1,39 / 1,38, con 33% del beneficio con phi 0,2 y 77% con 0,5. E5: 7,55 / 6,36 / 4,52 / 2,88 / 2,50. E2 M plana: 19,6 / 16,6 / 12,4 / 8,5 / 6,4, casi proporcional. No hay perjuicio, salvo en E1 (k = 1: 2,42 / 2,61 / 3,01 / 3,50 / 3,87, crece con phi). R1 es perjudicial en E3: 0 / 0 / 0,22 / 4,6 / 25,7. Salario relativo indexados/no indexados con phi = 0,5 y R2: promedio 1,00, pero mínimo 0,90 en E2 y 0,83 en E5; máximo 1,03 a 1,04.

**8. Medición.** Sesgo de 3% anual (E6): R2 llega a 19,9% de desempleo el último año (media 10,2%), inflación 2,07% contra 1,88%, deuda atada al gasto con mora de 22,8 puntos-año y c máx 1,29. La unidad w2 no se recalibra en el modelo: haría falta una regla de recalibración que acá no existe. Manipulación de +2% (E7): masa salarial nominal +1,83% (real +1,66%): **1% de sesgo mueve ~0,8 a 0,9% de la masa salarial por año** con phi = 1 (~0,5% con phi = 0,5). Ahorristas y deudores atados al gasto se mueven ±2%. Con emisión de fondo el colchón del rezago amortigua (desempleo +0,13 pp); con M plana +2% sube el desempleo de 0,5 a 2,0%. −2% recorta salarios y ahorros 2% sin desempleo.

**9. Mezcla R3.** No mejora a R2 en casi nada: pierde en E2 (1,7 contra 1,4), E3 (0,39 contra 0,05), E5 (3,4 contra 2,5), E8 (9,0 contra 5,3) y en el margen. Gana en E1 (2,9 contra 3,9, por menos ruido), E6 (desempleo medio 8,0 contra 10,2) y en la mitad del sesgo.

**Variantes.** Paritaria trimestral, L = 60 y precio gradual (suma ~0,4 de pérdida a todos) no cambian el ranking; L = 60 baja la espiral de R1 en E3 a 1,4.

## Prueba adversa y supuestos

**Prueba adversa 1, ciclo de velocidad ±10%** desde el día 1000. Con período de 90 días (el doble del rezago de ~44 días) R2 pierde 30,9 contra 12,2 del nominal flexible y 20,1 del rígido; volatilidad salarial 10,6 contra 3,5. Con período de 45 días R2 es el mejor (5,2); con 180, igual (20,9 contra 18,1); con 360, mejor que el rígido (7,7 contra 11,5) y peor que el flexible (5,2). **Prueba adversa 2, shock de margen +10%** (no cambia N): R2 pierde 18,6 (k = 0,1) o 38,9 (k = 0,02) contra 0,6 del nominal, porque la emisión de fondo licúa el salario nominal y el índice a N no; R1 pierde 328. R2 sirve para shocks de demanda, no para cualquier shock.

**Lo que favorece a R2 por construcción.** (a) W* = N/μ: un salario atado a N es el de pleno empleo por diseño; en la realidad la relación salario/gasto varía. (b) N es exógeno. (c) Con W < W* el rezago es gratis; sin ese colchón el ruido de medición se vuelve desempleo. (d) R1 tiene salario real pactado rígido, que genera su espiral.

**Lo que el modelo no puede mostrar:** expectativas, banco central que reacciona, heterogeneidad sectorial, economía abierta y tipo de cambio, respuesta de V a la indexación, quiebras y renegociación, impuestos, quién despide (el empleo es agregado), costos de implementar y de manipular la vara. Prueba que lo pondría en aprietos y no corrí: velocidad que depende del ingreso salarial (demanda guiada por salarios), donde el lazo N-salario-N amplifica con ganancia 1.
