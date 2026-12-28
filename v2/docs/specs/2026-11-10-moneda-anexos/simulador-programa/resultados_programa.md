# Simulación del programa de estabilización: resultados

Modelo mensual agregado, T=120, 30 semillas por celda (R0 ∈ {1,3,6} × c0 ∈ {0,2; 0,5} × escenario), ruido común entre combinaciones (diferencias pareadas). Grilla: 20 combinaciones × 9 escenarios × 6 celdas × 30 semillas = 32.400 trayectorias; con sensibilidades y controles pasan de 500.000. Código: `sim_programa.py`; datos por celda: `resultados_programa.csv`. Escenarios E0-E4 como pediste; E5 (pánico: salida de 3 meses de importaciones en 6 meses más golpe de credibilidad), E6 (dos saltos de precios de 8% fuera de la pauta, meses 12 y 36), E7 (arranca con inflación de 3,2% mensual y la pauta anuncia 2,4%) y E8 (E7 + theta 0,9) son pruebas adversas mías. «Éxito» = inflación anual < 10% en el mes 60, sin ruptura ni abandono hasta el mes 60.

**Ecuación de brecha:** y_t = 0,5·y_{t−1} + 0,5·[−0,3·máx(0,1−q_{t−1}) + 0,2·(w_{t−1}−1) − 3·(r_t−0,004) + 0,3·(déficit primario/PBI)_{t−1} + shock + ruido]. Emisión: sin regla fiscal el déficit financiero se monetiza y entra a la vez en la presión cambiaria (×0,10) y en el nivel de precios (×0,083); lo expliqué así porque en banda el término cambiario solo drena reservas y no mueve precios.

## Lectura previa: lo que el modelo hace y no hace

Dos hallazgos condicionan todo lo demás. Primero, **la regla fiscal (con prohibición de emisión) explica casi todo**: sin ella, cualquier combinación falla (éxito 0-3%). Segundo, **la banda preanunciada, sola, no produce el atraso clásico**: lo que produce ruptura en C2 es el déficit monetizado. Con emisión ×0 (sin déficit monetizado) C2 tiene 88% de éxito y 4% de ruptura; la ruptura de C2 es 11% con emisión ×0,25, 34% con ×0,5 y 81% con ×1. Ese canal es supuesto mío (ver 10).

## Tabla central: éxito por combinación (promedio E0-E4 / adversas E5-E8, todas R0 y c0)

| Combinación | R0=1 | R0=3 | R0=6 | c0=0,2 | c0=0,5 | E0-E4 | E5-E8 |
|---|---|---|---|---|---|---|---|
| C0 vigente (BP+F) | 75% | 91% | 92% | 84% | 87% | 86% | 24% |
| C1 completo | 93% | 97% | 97% | 95% | 96% | 95% | 82% |
| C2 solo banda | 2% | 3% | 3% | 0% | 6% | 3% | 0% |
| C3 banda+F | 79% | 91% | 92% | 86% | 89% | 87% | 32% |
| C4 banda+pacto | 1% | 1% | 1% | 0% | 2% | 1% | 0% |
| C5 completo con BP | 92% | 96% | 97% | 94% | 95% | 95% | 76% |
| C6 completo con FL | 91% | 96% | 96% | 94% | 95% | 95% | 73% |
| C7 sin costo de salida | 88% | 93% | 93% | 90% | 92% | 91% | 74% |
| C8 sin línea externa | 83% | 97% | 97% | 92% | 93% | 92% | 68% |
| C9 gatillo 1,0 | 93% | 97% | 97% | 95% | 96% | 95% | 77% |
| C10 gatillo 0 | 93% | 97% | 97% | 95% | 96% | 95% | 84% |

## Respuestas

**1. Éxito y C1 contra C0.** C1 gana: 95% contra 86% en E0-E4 (+9,7 ± 3,5 puntos) y +57,8 ± 3,6 en las adversas. No hay ninguna de las 54 celdas (R0 × c0 × escenario) donde C1 pierda contra C0. La ventaja es mayor con pocas reservas (R0=1: 93% contra 75%). C1 no es robusto en absoluto: en E6 (dos saltos de precios) cae a 47% (40% con R0=1), con 23% de ruptura, 59% de pacto roto y 73% de abandono. Inflación anual al fin del año 1, 2, 3, 5 (E0): C0 30,4/24,7/18,8/8,4%; C1 30,1/23,2/17,4/7,0%. Meses hasta bajar de 10% (mediana): 51 en ambos; lo alcanza 97% de las corridas de C1 y 93% de C0.

**2. Banda, atraso y ruptura.** Con regla fiscal el atraso es chico: mínimo de q = 0,946 en C1 (5,4%) y 0,954 en C3; en E8 (inercia alta e inflación inicial por sobre la pauta) C3 llega a 0,937. Ruptura de banda en E0-E4: C1 0%, C2 81%, C3 4%, C4 80%. Con ruptura el salto mediano es 30-60% (C2: 50%) y ocurre hacia el mes 54 (C2, E0). El pacto casi no baja la ruptura por sí solo (C4 80% frente a C2 81%: sin regla fiscal el pacto no alcanza). Reservas iniciales para ruptura < 10% (E0-E4 promediadas): C1 desde 0,5 meses; C3 desde R0≈2 (3%); C2 y C4 ni con R0=10 (45% y 41%). Con estrés (E6) C1 necesita R0≥6 (5%; con R0=3 sigue en 18%).

**3. Régimen cambiario dentro del programa (E0-E4).**

| | meses <10% | inflación año 3 | qmin | ruptura | pérdida de producto | éxito | éxito E6 | meses <10% E6 |
|---|---|---|---|---|---|---|---|---|
| Pauta (BA) | 51 | 17,5% | 0,946 | 0% | 3,6 | 95% | 47% | 55 |
| Inflación pasada (BP) | 51 | 17,6% | 0,951 | 0% | 3,3 | 95% | 22% | 66 |
| Flotación (FL) | 53 | 18,1% | 0,994 | 0% | 2,7 | 95% | 13% | 67 |

La disyuntiva es chica en tiempo normal: FL tarda dos meses más, evita el atraso y cuesta menos producto, pero gasta más fiscalmente (subsidio 3,4% contra 1,5% del PBI anual; compresión del resto 9,9% contra 5,6%). Con estrés BA aguanta mejor (47% contra 13-22%) aunque es el único régimen con ruptura visible (23% en E6, 47% con R0=1).

**4. Pacto.** En E0-E4 el pacto **no baja** el costo en producto: 3,6 contra 3,0 puntos de un año sin pacto (C1 frente a C11). Ayuda cuando la inflación arranca por encima de la pauta: E7 3,6 contra 4,5; E8 3,6 contra 5,5, y en éxito +14 y +20 puntos (97% contra 83% y 77%). Frecuencia de rotura: 0% en E0-E4 (la pérdida de salario real nunca pasa el 3% de umbral); 59% en E6 (mes mediano 21; 35% con g=0, 68% con g=1). En E6, las corridas con pacto roto no salen peor que las que lo mantienen (éxito 53% contra 38%), pero eso es selección, no causalidad. Gatillo: idéntico en todos los escenarios salvo E6, donde g=0 da 57% de éxito, g=0,5 47% y g=1 29%; inflación del año 2: 31,6/33,3/35,3%. Sí, el gatillo total traba la bajada, y el mejor valor es 0.

**5. Costo de salida.** Abandono (E0-E4): 15% sin costo, 8% con X=0,5, 1 o 2. La reducción es siempre la misma porque así lo definí (probabilidad a la mitad, sin depender de X): el modelo **no puede decir** qué tamaño conviene. Si igual se abandona, la deuda final sube de 63,3 a 66,3/69,4/75,4% del PBI (X=0,5/1/2). Éxito de C1 contra C7: +4,2 (E0-E4), +8,1 (adversas).

**6. Línea externa.** Ruptura en C1 (con) contra C8 (sin): E1 0% contra 15% (R0=1); E4 0% contra 45% (R0=1) y 0% contra 2% (R0=3); E5 3% contra 100% (R0=1); E6 47/18/5% contra 75/53/28% (R0=1/3/6). Éxito +3,2 (E0-E4) y +14,2 (adversas). Lo que hace es postergar la ruptura 3 meses de importaciones; en E6 no alcanza.

**7. Fiscal.** Compresión real del «resto» a los 60 meses: C1 5,6% (máxima 7,2%); C0 7,1%; con theta 0,9 en C0 11,8%. Con estrés se dispara: E7 C1 8,9% y C0 28%; E6 C1 36% y C0 49%. Subsidio tarifario acumulado (120 meses, % de un PBI anual): C1 1,5% en E0 (C0 0,1%); 2,8% en E7; 15,3% en E6, donde la inflación supera la pauta con más fuerza. Es cota superior: el atraso tarifario no se repone nunca.

**8. Peor que el vigente y mínimo que gana.** Peores que C0: C2, C4, C12 (completo sin regla fiscal) y C13 (nada): 0-3% de éxito. También C15 (flotación + regla): −17,1 ± 1,4 puntos (−73 en E3). Sobre C0 (diferencia pareada, E0-E4 / todos los escenarios): C3 banda+F +1,6/+4,4; C14 vigente+pacto +0,2/+15,8; C18 vigente+línea externa +4,0/+4,4; C17 banda+F+línea +4,6/+11,0; C19 banda+F+costo de salida +6,9/+12,0; C11 completo sin pacto +9,8/+23,7. El mínimo que le gana con claridad estadística en tiempo normal es regla fiscal + una de las tres piezas (L, S o pacto); el pacto sobre el vigente solo se nota bajo estrés. La banda no es la pieza que más aporta: C14 (que mantiene la banda por inflación pasada) rinde más que C3.

**9. Qué pesa más** (puntos de éxito; todos los escenarios): regla fiscal +89 ≫ línea externa +8,1 ≈ pacto +7,3 > costo de salida +5,9 > régimen (BA contra FL +4,4; contra BP +3,1) ≈ R0 (6 contra 1 +3,1) > c0 (0,5 contra 0,2 +0,9). El orden depende del contexto: en C0 (sin las otras piezas) R0 pesa +15,0 y c0 +10,4; el programa completo los absorbe en gran parte. Con estrés, el pacto sube a +16,7 y la línea a +14,2.

**10. Lo que el modelo no muestra y qué pesa.** No hay dolarización de carteras, deuda en moneda extranjera ni riesgo país; la deuda solo se acumula (no hay default ni problemas de refinanciación). No hay precios relativos sectoriales, informalidad ni distribución. Los supuestos que más pesan: (a) el canal de emisión (arriba); (b) que en E0-E4 la pauta arranca igual a la inflación y la inercia es de 6 meses, de modo que el atraso es pequeño por construcción (por eso agregué E7/E8); (c) el abandono (sensibilidad más fuerte); (d) el pacto actúa como ancla nominal casi perfecta mientras se sostenga, y el umbral de 3% casi nunca se alcanza fuera de E6; (e) el efecto del costo de salida es una reducción fija a la mitad.

**Sensibilidad (ataque, rotura del pacto y abandono: ×0,5 y ×2, y combinadas; éxito medio sobre 9 escenarios):** C1 sigue por encima de C0 en las 15 variantes (base 89% contra 58%; las tres ×2: 83% contra 47%; las tres ×0,5: 93% contra 67%). Correlación de rangos con la base ≥ 0,99 en todas las variantes. Probé además umbral de pacto 1% y 0% (C1 baja a 86%), ataque ×5 y ×10 (C1 85%, C0 47%) y abandono ×4 (C1 73%, C0 40%). El ranking no cambia; sí cambian los niveles (C0 llega a 40%). La función de abandono es la que más mueve los números.

**Prueba adversa:** E6 (shocks de precios fuera de pauta) es la peor para el programa completo (47%). Ahí el gatillo alto (g=1) empeora el resultado (29% contra 57% con g=0) y las reservas bajas se notan (ruptura 47% con R0=1).

## Controles

(i) C1 con credibilidad 1, theta 0, sin ruido: inflación 29,5/23,2/17,4/12,0/6,9% contra pauta 29,3/23,0/16,9/11,0/5,5%; q mínimo 0,963, ninguna ruptura en 180 trayectorias; 2 ataques sorteados sin efecto. Pasa, con un desvío de 1,4 puntos en el año 5. (ii) C2 con theta 0,9: ruptura 84%, atraso hasta 0,83: pasa **solo por el canal de emisión**; C3 (con regla) tiene 0% de ruptura y atraso de 5%. Para llegar acá agregué el nivel de precios al canal de emisión y un déficit primario inicial de 1% del PBI; con la versión previa C2 no rompía (qmin 0,98). (iii) BP no acumula atraso sistemático (0,951), pero la inflación **no baja claramente más lento** que con BA en tiempo normal (51 contra 51 meses): falla en parte; el efecto aparece con estrés (66 contra 55 meses en E6), porque el tipo de cambio pesa solo 25% en precios. (iv) Dos corridas con la misma semilla dan resultados idénticos.
