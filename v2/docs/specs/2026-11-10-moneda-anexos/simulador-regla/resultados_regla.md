# Regla de gasto nominal: simulación numérica (resultados tal como salieron)

Modelo mensual, T=180, 30 semillas por celda (ruido común entre regímenes). Grilla: 6 regímenes × 3 theta × 3 c0 × 9 escenarios = 486 celdas (14.580 corridas), más sensibilidades, estabilidad, fiscal y pruebas adversas: 1.114 filas en `resultados_regla.csv`. Corre en ~4 s: `python3 sim_regla.py`. "Pérdida" = producto perdido respecto de la tendencia, en % de un año de producto (meses 1-72 salvo que se diga). Salvo aclaración: theta=0,6, c0=0,5, d=3, sigma_m=1%, lambda=0,25, phi=1,5.

## Supuestos que tuve que agregar (importan)
1. **Velocidad con ajuste gradual** (psi=0,10): tal como está escrita, V reacciona al instante a pi_e con alpha≈17. Eso hace explosivo el modelo cuando la credibilidad baja (corrida literal, psi=1: G1 pierde 748 con c0=0,8; G3 pierde 828 con c0=0,2). El ruido AR(1) y los saltos entran sin rezago. G1 es muy sensible a psi (ver Q7).
2. Senda lineal mensual de 36% a 5% (mes 60). Credibilidad: inflación observada = promedio de 6 meses vs el anunciado del mismo período (con el dato mensual crudo, el ruido la hunde sola). Revisión = dato preliminar + N(0; 2%).
3. r = 4% + 10 pp por unidad de B/Y sobre 0,5 (la lectura literal da tasas de 100%); B/Y inicial 0,5; sin canal de la deuda hacia el resto de la economía. V anual inicial 5. G5: dinero = 1,01·M + déficit emitido.
4. G2 corrige lambda×(desvío interanual/12). G6 corrige solo el exceso sobre la banda de 3%. G3 observa precios sin rezago (G1 observa gasto con rezago d). Dinero acotado a ±50% mensual.
5. Los salarios no incorporan productividad (como en la consigna): regalo de costos de ~1 punto anual. Lo saco en pruebas adversas.

## Controles
(i) Pasa: G1 sin ruido, theta=0, c=1: desempleo máx 0,03%, desvío máx 1,3%, inflación 30% → 5%. (ii) Pasa: G4 queda 28% debajo de la senda de media (36% en los últimos años), desempleo hasta 8%, pérdida 10-29. (iii) Pasa a medias: G5 con déficit da 21%, luego -1% con 30-37% de desempleo (su piso de 1% frena en seco desde 36%), y 29% → 181% en los años 5-6; el piso es un artefacto que domina G5. (iv) Pasa: con theta=0,9 y c0=0,2 todos pierden producto (G1 18,6; G2 5,8; G3 2,8; G4 18,2; G5 82; G6 12,5). Sin ruido G1 pierde solo 0,25: la senda es gradual, las paritarias se atrasan ~3 meses y el regalo de productividad ayuda; con el regalo quitado cuesta 13,6. (v) Pasa: reproducible bit a bit con semilla.

## Q1. Costo de bajar de 36% a 5%
| S0, pérdida meses 1-72 | rango (9 combinaciones theta×c0) | desempleo máx 6m |
|---|---|---|
| G1 | 3,7–20,8 | 15–34% |
| G2 | 2,2–5,8 | 2–9% |
| G3 | 1,6–2,8 | 1,5–2,3% |
| G4 | 11,9–29,5 | 5–12% |
| G5 | 82,3 | 37% |
| G6 | 1,6–15,2 | 4–27% |

Casi gratis: sí en el modelo tal cual (sin ruido G1 pierde 0,05–0,25; G3 0,4–1,0), pero eso depende del regalo de productividad. Sin el regalo y sin ruido el costo es 4–15 (G1: 4,2 con theta=0,3/c0=0,8; 13,6 con theta=0,9/c0=0,2; desempleo máx 1–4%). Inviable: G5; G4 (la remonetización lo deja 36% bajo la senda); y G1 con datos de 5+ meses de rezago o psi≥0,2 (desempleo 80%+). El desempleo del régimen "bueno" ronda 1–5%: gradualidad y credibilidad pesan menos de lo esperado; el ruido de medición pesa más.

## Q2. Nivel (G1) vs ritmo (G2) vs inflación (G3)
Pérdida total, theta=0,6/c0=0,5:
| | G1 | G2 | G3 | G6 |
|---|---|---|---|---|
| S1 sin ruido | 14,2 | 17,5 | 18,4 | 13,0 |
| S1 con ruido | 56,7 | 35,8 | 17,7 | 52,5 |
| S2 sin ruido | 22,8 | 22,7 | 18,5 | 81,5 |
| S2 con ruido | 67,0 | 46,2 | 18,2 | 86,3 |
| S0 sin ruido | 0,1 | 1,1 | 0,6 | 1,2 |
| S0 con ruido | 46,3 | 3,1 | 2,1 | 17,8 |

G1 gana limpio (S0, S7, ligeramente S1) y pierde apenas entra ruido o rezago. Ante S1 y S2 G1 sí impone recesión (desempleo máx 9,6% y 16,9% sin ruido; 14 y 23 años-de-producto%), pero la mitad es inevitable: el salario real tiene que caer ~6% (w_min 0,94) con cualquier ancla; G3 pierde 18 en ambos.

## Q3. Sequía y pánico
Sequía (S3, sin ruido): G1 pierde 0,4 en brecha (desempleo máx 0,7%) vs G3 1,4 (1,7%): no frena, y lo paga en precios (inflación año 4: 19% vs 14%). Con ruido G1 53,8 vs G3 2,5. Pánico (S4): sin ruido G1 52,4 vs G3 4,7. G1 solo "suelta" si ve el dato a tiempo: con d=1 pierde 8,2 (lambda=0,25) o 2,0 (lambda=0,5). La hipótesis se cumple con d=1 y falla con d=3. G3 gana porque ve precios sin rezago (ver Q9).

## Q4. Banda con cláusula (G6)
No arregla S1 ni S2. S1: 13,0 vs 14,2 (la cláusula cubre solo la primera ronda; la indexación genera una segunda). S2: 81,5 vs 22,8, con inflación del año 3 de 61% vs 36% y 45 meses de contracción. La banda sí reduce el ruido (S0 con ruido 17,8 vs 46,3) a costa de 1,1 puntos de pérdida sin ruido. Costo en inflación: +25 puntos en S2.

## Q5. Déficit sin financiamiento (S5)
Con B/Y inicial 0,5: 2% por 36 meses cruza 1,0 en el mes 158 (B/Y final 1,17; ~10 años después de terminar el déficit). 2% permanente: mes 129. 5% por 36 meses: mes 119. 5% permanente: mes 94. Con B/Y inicial 0,3: no hay default en S5 (final 0,52) ni con 2% permanente (0,80); sí con 5% permanente (mes 136). La regla "sobrevive" solo por construcción: el modelo no tiene canal fiscal-monetario ni riesgo país, y S5 con G1 da lo mismo que S0 (46,3). Contraste G5: inflación 29% y 181% en los años 5-6, desempleo máx 52%.

## Q6. Medición (S6, S7)
S6 (d=5, sigma_m=3%): G1 pierde 549, desvío máx 150%, desempleo 87%, inflación hasta 60%; G6 329; G2 23,8; G3 2,5. Oscila: amplitud 26% en los últimos 60 meses (S0 con ruido: 19%, 6 cruces). Subestimar 3% (S7): G1 termina con gasto 3,2% sobre la senda (sin ruido 3,0%): nivel de precios 3% más alto de una vez, pérdida de producto casi nula (0,1 sin ruido), inflación año 3 de 25% vs 19%.

## Q7. Estabilidad y contracciones
Sin ruido, excitada por S4: lambda=0,25 estable con d=1, oscilación sostenida de 14% de amplitud con d=3, diverge con d≥5. lambda=0,1: oscila 15% con d=3, diverge con d≥5. lambda=0,5: oscila 8% con d=3, explota con d≥5. lambda≥1 explota con d=3. Con lambda=0 (solo compensación de velocidad) pierde 35–54. La cota teórica de un lazo con rezago (lambda<0,45 con d=3; <0,29 con d=5) es optimista porque la velocidad endógena agrega un lazo. Con ruido, S0: lambda=0,25/d=1 pierde 1,0 pero con d=3 pierde 46 y con d=5, 445. Contracciones nominales ordenadas por la regla (de 180 meses, S0 con ruido): G1 44, G3 33, G6 19, G2 11, G4 y G5 0; con d=1 son 18–26; sin ruido, 0 en S0 pero 55 en S4. Volatilidad mensual del dinero: G1 2,1%, G3 1,0%, G2 0,9%.

## Q8. Qué pesa más
η² (parte de la varianza entre celdas) sobre la pérdida:
- S0 con ruido, G1/G2/G3/G6: régimen 0,38; credibilidad 0,36; inercia 0,00.
- S0 sin ruido y con productividad en salarios: inercia 0,63; régimen 0,25; credibilidad 0,03.
- S0–S4 con ruido: escenario 0,51; régimen 0,17; credibilidad 0,10; inercia 0,02. Sin ruido: 0,66; 0,08; 0,02; 0,04.
Orden: shock sufrido > régimen > (credibilidad o inercia, según haya ruido o regalo de costos). No es un orden estable. Con los 6 regímenes, G4/G5 hacen que el régimen explique 0,98.

## Q9. Lo que el modelo NO puede mostrar
Crisis de balanza o default con consecuencias; tipo de cambio y riesgo país endógenos (q es exógeno); dolarización y sustitución de monedas; precios relativos y sectores; aprendizaje de expectativas más allá del atajo de credibilidad; costos políticos, legales o de implementación de achicar dinero nominal; calidad real de un dato de "gasto total", que se mide con rezago; coordinación de paritarias; mercado financiero.
**Favorecen mecánicamente a G1:** M·V controla N exactamente; los precios pueden bajar hasta el costo; no hay riesgo fiscal que contagie; el regalo de productividad.
**Perjudican a G1:** V sube y baja con la inflación esperada (alpha≈17); la fórmula usa un promedio de 12 meses de velocidad, con rezago d; memoria de nivel que obliga a achicar dinero.
**Favorece a G3:** observa precios sin rezago.

Pruebas adversas contra G1 (theta=0,6/c0=0,5 salvo A3):
- **A5, G3 con precios rezagados 3 meses:** S0 con ruido G3 43,5 vs G1 46,3; S1 98,1 vs 56,7; S4 66,7 vs 79,0. Sin ruido S0 G3 25,6 vs G1 0,1. La ventaja de G3 viene del dato, no de la meta.
- **A2, alpha duplicada:** G1 470 (desempleo 90%), G2 238, G6 427; G3 3,2. G1 queda atado a cuánto huye la gente del dinero.
- **A1, productividad en salarios:** G1 14,2, G2 13,2, G3 13,8, G6 12,4 en S0 con ruido: las diferencias entre regímenes casi se borran; en S1 G1 49,2 vs G3 29,7.
- **A3, S1+S7 con theta=0,9, c0=0,2, d=5, sigma_m=3%:** G1 378 (desempleo 71%), G6 287, G2 104, G3 30.
- **A4, V sin rezago (psi=1):** G1 748 con c0=0,8.

**Veredicto:** con datos a 1 mes y ganancia moderada la meta de nivel es la mejor sin ruido, pero con el rezago y la velocidad endógena especificados, es la más frágil. El modelo respalda la regla solo si el dato de gasto llega con 1 mes de rezago y sin ruido.
