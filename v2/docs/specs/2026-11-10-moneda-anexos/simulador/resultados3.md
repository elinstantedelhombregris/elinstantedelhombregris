# Tercera ronda: canje con demanda, rigidez a la baja, mora y capital

Código `sim3.py` (importa `sim.py` y `sim2.py` en solo lectura), datos `resultados3.csv` (3.836 configuraciones, 78.540 corridas; 30 semillas, salvo ruido 0 que es determinista y corre 1). Todo en Python puro. «Brecha» = 1 − Y/Ybar (lo que se pierde de más que la caída de oferta); «máx90» = peor ventana de 90 días. Sigue en el CSV la pérdida contra la tendencia (`loss_*`).

## Cómo se contó el dinero y qué supuestos agregué

M = L + Res + H. Castigar un préstamo baja L, sube H (hueco) y deja M igual; repagar, crédito nuevo y canje mueven M como antes. Supuestos míos, porque con lo pedido el control (i) no cerraba: (a) el margen de 2% es neutro para M (transferencia, no cancelación de dinero); solo la pérdida neta no cubierta por el margen entra en H; (b) el capital por encima de K0·L se distribuye (gasto): así K/L se mantiene en su objetivo. Con la contabilidad ingenua (todo castigo entra en H, nada se distribuye) el V0 sin shocks derivaba +18% en 10 años. (c) g se mide contra la demanda de crédito Ld (no contra el potencial): si no, una recesión por demanda contaría doble como racionamiento. (d) La mora del día usa la brecha del día anterior. (e) V0 no frena crédito por capital ni por reservas (se atiende toda la demanda). (f) e2 baja en 30 días, se sostiene 730 y sube en 180; d y j son escalones permanentes; g baja 30% en 90 días; k = j día 365, g 800, d 1300, e2 1800, e 2900. (g) Ruido: el de sim2 (V AR(1) con desvío estacionario ~1,6%).

## Controles

(i) Pasa: sin shocks ni ruido |P−1| ≤ 1e-4 en todas las variantes, Y = Ybar a 1e-4, K/L = 0,150 constante. (ii) Pasa solo con interruptores: con `legacy` (Ld con potencial, Y = Ycap), V1, k = 1, sin mora reproduce sim2 al decimal (p. ej. d, λ = 0,02: rms 2,70%, máx 10,5%, pérdida 1,46%). El modelo completo difiere: en solo ruido rms 1,89% contra 1,49%, y brecha media 1,6% contra 0,02%, porque Y = min(Ycap, Yd) y Ld sobre Y(t−1) amplifican cada bajón de V (multiplicador ≈ 1/(1−0,65)). (iii) Pasa en lo cualitativo: V0 con e2 sin ruido: P sube 11%, brecha media 0,3% (k = 0,05, λ = 0,10); con ruido pleno es 2,6% y no se distingue de V0 sin shock (2,6%). (iv) Pasa: misma semilla, serie idéntica.

## Resultados centrales

Shock solo (sin ruido), ρ0 = 0,35, λup = 0,10, con mora. Celda: brecha máx90 % / insolvencia % de corridas.

| k | Var. | e | e2 | d | j | g | k (todos) |
|---|---|---|---|---|---|---|---|
| 1 | V0 | 0,3 | 0,6 | 0 (P +91%) | 0,8 | 3,5 | 3,4 (P +88%) |
| 1 | V1 | 0,1 | 0,6 | 50 / 100 | 2,7 | 0,5 | 50 / 100 |
| 1 | V4 | 0,3 | 0,6 | 49 / 100 | 1,5 | 0,4 | 50 / 100 |
| 0,05 | V0 | 2,1 | 4,2 | 0 (P +91%) | 4,2 | 16,4 | 14,5 (P +155%) |
| 0,05 | V1 | 1,4 | 10,2 | 54 / 100 | 50 / 100 | 8,4 | 63 / 100 |
| 0,05 | V2 | 2,8 | 9,5 | 57 / 100 | 50 / 100 | 13,6 | 59 / 100 |
| 0,05 | V3 | 8,2 | 50 / 100 | 54 / 100 | 50 / 100 | 8,4 | 63 / 100 |
| 0,05 | V4 | 3,0 | 6,0 | 50 / 100 (P ×2) | 7,2 | 2,1 | 53 / 100 |

El 50% es un estado absorbente: sin crédito la brecha da pérdidas de 70% anual, el capital queda en 0 y nunca se recompone; no «vuelve» (retorno > 1.700 días, censurado 100%).

## Respuestas

**1. ¿Recesión por el canje estricto?** Con oferta, poco: V1 absorbe e y e2 achicando el dinero y manteniendo P ≈ 1 (brecha máx90 0,1–0,6% con k = 1; 1,4 y 10,2% con k = 0,05, contra 2,1 y 4,2% de V0). Con velocidad, sí, y feo: ante d y j (reserva insuficiente para absorber +20% de V con ρ0 = 0,35) V1 da 50% y muere, mientras V0 no tiene recesión pero sí inflación (+91% en d). Con precios rígidos y λ = 0,02, e2 ya da 51% y insolvencia 100% en V1. La crítica se cumple en el tamaño: donde V0 inflaciona, V1 deprime.

**2. ¿Espiral?** Sí. Apagando la mora (mismos shocks): d pasa de brecha media 10,8% a 23,7% y j de 2,7% a 32,5% (k = 0,05, λ = 0,10); e2 con λ = 0,02 de 2,8% a 22,2%. Insolvencia 100% en d, j y k en V1 con K0 = 0,15, y en e2 con λ = 0,02 y k = 0,05. Capital necesario (V1, sin ruido, ρ0 = 0,35): e2 con λ = 0,02 y k = 0,05 → 0,30; d → 0,30 solo si k = 1 y λ = 0,10, nunca con k ≤ 0,2; j con k = 0,05 → ninguno hasta 0,30; el combinado k → ninguno (con ρ0 = 0,5 basta K0 = 0,20 si λ = 0,10 y k = 1). Con el ruido especificado, ni 0,30 alcanza con k = 0,05 (el solo-ruido ya quiebra al 100%). Con ρ0 = 0,5 y K0 = 0,30, sin ruido, V1 aguanta k = 0,2 salvo d con λ = 0,02 y el combinado; con ruido pleno no aguanta.

**3. ¿V2, V3, V4?** V3 (perdonar la oferta) es la peor: parece buena y falla con rigidez, porque deja subir P 11% y después P tiene que bajar: e2, 50% con insolvencia 100%. V2 (banda) casi no cambia nada: 9,5 contra 10,2% en e2, 13,6 contra 8,4% en g (peor). V4 (ingreso nominal) es la mejor donde algo puede salvarse: j 7,2 contra 50%, g 2,1 contra 8,4%, e2 6,0 contra 10,2%; con mora apagada, d baja de 57 a 14% y no agota reservas (V1 sí, 100%). Costo: tolera más P, +16% en e2 y +9% en j (V1: +3% y +11%), y ante d, ya en la espiral, se queda en estanflación (P ×2) porque su meta es P·Y. Ninguna salva d con k bajo.

**4. ¿Rigidez?** Manda. V1, brecha máx90 con k = 1 / 0,2 / 0,05: e2 0,6 / 2,8 / 10,2; g 0,5 / 2,3 / 8,4; j 2,7 / 10,6 / 50. Con precios simétricos y ρ0 = 0,5, V1 queda ≤ 8% salvo el combinado; con ρ0 = 0,35 igual muere en d. Flexibles no es «no hay problema»: d y j siguen fallando con ρ0 bajo.

**5. ¿Reservas?** Sí, mucho si los precios son flexibles: d, ρ0 = 0,35 → 50% e insolvencia 100%; ρ0 = 0,5 → 3,2% sin insolvencia. No ayudan con k = 0,05 (d y j siguen en 50%), ni cambian e, e2 ni g.

**6. Recomendación.** Canje sobre ingreso nominal (V4), ρ0 ≥ 0,5, capital objetivo 0,30·L. Banda de resultados con ruido especificado (30 semillas): k = 1: brecha máx90 1,2–4,6% y 0% de insolvencia en e, e2, d, j, g; k = 0,2: 2,6–12,6%, insolvencia 0–13%; k = 0,05: falla (insolvencia 73–100% en e, e2, d y j con λ = 0,02). Más P: hasta +18% en e2 mientras dure. El combinado (k) rompe todo, incluso con k = 1 (50%, 53% de insolvencia).

## Lo que el modelo sigue sin poder mostrar

- Con el ruido de base especificado y k = 0,05, hasta V0 quiebra: el ruido solo ya lo rompe; la mora (1,4 × brecha) y el multiplicador por Ld sobre Y(t−1) están sobredimensionados, y el estado absorbente (sin recapitalización ni refinanciación) es una exageración, no una predicción.
- Nada se recapitaliza: no hay Estado prestamista, fusiones ni cierres ordenados; la mora sale de una fórmula, no de balances.
- Los precios y salarios se mueven por una regla única; no hay contratos indexados ni salarios aparte.
- Las expectativas y la credibilidad del canje (corridas) son nulas; el recorte de P no depende de lo que la gente espera.
- Una sola entidad y un solo precio; sin heterogeneidad entre tenedores ni entre sectores.
- La velocidad, la reserva y la oferta son exógenas; la caída de V ante la crisis no responde al canje.
- V4 no se probó con banda ni con suavizado, y V3 solo con ω = 1.
