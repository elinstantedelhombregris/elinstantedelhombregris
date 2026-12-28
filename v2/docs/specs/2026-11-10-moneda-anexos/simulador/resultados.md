# El freno: qué dio la simulación (modelo de juguete, 30 semillas por celda)

Todas las cifras son medianas entre semillas salvo que diga «media». `rms` es la raíz del desvío cuadrático medio de P respecto de 1. «Pérdida» es 1 − Y/Ybar en %. Detalle: `resultados.csv` (grilla en escenario f), `resultados_extra.csv` (escenario a y reglas de tasa de ganancia baja), `analisis.txt`, `extras.txt`, `rec.txt`.

**Supuestos que agregué (no estaban en el enunciado):** R crece con Ybar (si no, P se desinfla solo y falla el control i); M0=50, V0=2; el shock (e) es un triángulo (−5% en el día 2737, vuelve el 2920); P se acota a [0,001; 1000] solo para no desbordar, y «diverge» = |P−1| > 0,5 en los últimos 720 días.

**Controles.** (i) sin shocks ni ruido P = 1 exacto (error 0) en los cinco regímenes, con τ = 30 y 365: pasa. (ii) régimen 0 con escenario b: P sube y no vuelve (mínimo posterior 1,36): pasa, pero explota (ver 1). (iii) misma semilla da trayectoria idéntica, otra semilla difiere: pasa.

## 1. ¿El régimen 0 deriva?

Sí, y de forma violenta ante shocks; sin shocks no deriva (a: −0,2% a +0,5% en 10 años; e: ~0). Con shocks, el nivel de precios sale multiplicado por 1/(1 − κV), y κV es la participación del crédito en el dinero (0,8 en la calibración base), o sea ×5.

| Escenario | P_T − 1 (λ=0,02) | P_T − 1 (λ=0,10) |
|---|---|---|
| a ruido | −0,2% | +0,5% |
| b auge de crédito | +6.457% (×65) | tope técnico ×1000 |
| c reservas ×2 | +100% | +101% |
| d huida del dinero | +382% | +497% |
| e caída de oferta | −0,1% | +0,5% |
| f todo junto | tope ×1000 | tope ×1000 |

En b, κV pasa de 0,8 a 1,04 > 1: crecimiento sin cota. Sensibilidad: con 50% de reservas en M0, b da +43% y se frena; d, +50%. El plazo τ no importa en el régimen 0 (el crédito nuevo siempre cubre la demanda). **La «indeterminación» del enunciado es en realidad un multiplicador alto, y con crédito ≥ ~80% del dinero es una inestabilidad.**

## 2. ¿Estabiliza el freno por cantidad?

En el escenario a (solo ruido): sí, y sin diferencias entre φ de 0,005 a 0,1. rms = 2,0% (λ=0,02) y 4,0% (λ=0,10); amplitud pico a pico en 720 días 0,06–0,15; unos 5–9 cruces por 1 en 720 días, es decir caminata por ruido y no ciclo límite. Fuera de la banda ±1%: 60–80% de los días. Sin término de velocidad no hay región de divergencia en las 72 celdas de la grilla ni en a ni en f. Lo único que se degrada: φ = 0,5 con d = 30 (rms 5,8%) y φ ≥ 0,1 con d = 30 (3,5%).

En el escenario f la cifra relevante no es la oscilación sino esto: **el freno se satura**. La mediana termina con P ≈ +10% (infl. a 10 años +10%) y ℓ pegado a su piso, porque duplicar R y subir 20% V exige más contracción que la que puede dar el crédito (L es solo ~80% del dinero). Mejor φ por rezago (rms promedio en f sobre λ y τ): d=1 → φ=0,1 (9,0%); d=7 → φ=0,1 (9,2%); d=30 → φ=0,02 (10,6%). Sensibilidad: φ=0,005 da 16%; φ=0,5 da 10,0% (d=1), 12,4% (d=7), 17,3% (d=30). Banda plana entre 0,02 y 0,1.

## 3. Costo en producto: cantidad vs. tasa

El costo es grande y no depende mucho de la regla: en f, 34% de pérdida media (régimen 1) y 30–33% (tasa), con picos de 90 días de 40–46%. Mecanismo: cuando la demanda de crédito sube (b) el tope no sube porque P queda dentro de la banda; el racionamiento baja Y, eso sube P*, y el freno aprieta más. En b la pérdida media es 19,5% y P queda en ~1,00: precio estable, economía en recesión permanente. Esto también es mecánico: g cuenta como pérdida toda la demanda que no se atiende.

Solo ruido (a): régimen 1, pérdida 0,2–0,4% con rms 2–4%. Tasa con (a,b) = (2; 0,5) y (5; 1,5): rms 10–80% y pérdida 1,5–5%, diverge en 65–80% de las corridas. Tasa con ganancia baja (a=0,5; b=0), que probé aparte: rms 0,6% y pérdida 0,65% con λ=0,02 y d≤7, mejor que la cantidad; pero diverge con λ=0,10 y d=30, y en f falla (rms 31%, pérdida 30%) porque una regla solo proporcional deja un error permanente (hace falta P−1 = 3,3%/a para sostener un +30% de κ). A igual estabilidad no hay una diferencia de costo medible: la tasa no llega a la estabilidad de la cantidad en f, y en a la supera con parámetros finos.

## 4. ¿Ayuda el término de velocidad (1b)?

Casi nada y a veces daña. Con φ = 0,02: rms 2,83% vs 2,96% en a (d=1), 9,3% vs 10,1% en f. Con φ ≥ 0,1 diverge o se pega a las cotas: 11–33% de corridas divergentes en f con φ=0,1 (d=1–30) y 33–80% con φ=0,5; toques de cota ×7 (37 vs 5 por corrida en a con φ=0,1). **No lo recomiendo.**

## 5. Plazo τ y rezago d

Régimen 1, mejor rms en f: τ=30 → 8,9%; τ=90 → 9,1%; τ=365 → 10,6% (peor caso 10,5/10,5/11,2%). τ=365 es el menos gobernable (el tope no recorta rápido). τ=30 sin velocidad es igual de bueno, pero 1b con τ=30 es inestable. **τ entre 30 y 90, mejor 90.** En el régimen de tasa pasa lo opuesto: τ largo ayuda (rms 1,48 / 0,90 / 0,52 para τ = 30 / 90 / 365).

Rezago: el régimen 1 no divergió hasta d=30 (el máximo probado; no sé dónde está el límite real). Con φ ≤ 0,02 pierde ≈ 20% de precisión en f (8,9% → 10,6%) y nada en a. Con φ ≥ 0,1 sí degrada. Régimen de tasa: tolera d ≤ 7, y a d=30 diverge.

## 6. Recomendación y banda

**Cantidad, φ = 0,02–0,1 (0,02 si d es 30), sin término de velocidad, τ = 90, ℓ ∈ [1; 12], banda ±1%, d ≤ 7.** Resultados con φ=0,1, τ=90, d=7 (λ = 0,02 / 0,10):

| Escenario | rms | desvío máx. | P_T − 1 | pérdida media | pérdida máx. 90 d |
|---|---|---|---|---|---|
| a | 2,0 / 4,0% | 5 / 11% | −1% | 0,3 / 0,4% | 4,6 / 3,9% |
| b | 1,7 / 2,6% | 6 / 13% | 0% | 19,5% | 24–26% |
| c | 3,7 / 4,8% | 19 / 31% | 0% | 22,8% | 38–41% |
| d | 4,8 / 6,7% | 21 / 44% | 0% | 11% | 29–34% |
| e | 1,9 / 4,0% | 5 / 11% | −1% | 0,4% | 4,3–5,3% |
| f | 8,4 / 8,7% | 16 / 22% | +10% | 34,6% | 45,7% |

Evaluación directa: la regla es buena contra el ruido y mala contra shocks grandes. Contiene la inflación acumulada en 10 años (cero, salvo f), pero P se aparta 20–45% durante meses ante shocks de V o de reservas, y la factura en producto es de dos dígitos.

## Lo que este modelo NO puede mostrar

- Expectativas: ni la respuesta de los precios al anuncio ni la credibilidad del freno.
- Quiebras y cascadas: el racionamiento solo resta producto; nadie quiebra ni deja de pagar.
- Heterogeneidad: una sola empresa, una sola entidad, un solo precio.
- Respuesta de precios a la escasez de crédito: P no cae por la recesión (sin curva de Phillips); en cambio la caída de Y sube P*, lo que realimenta el apriete.
- Endogeneidad de V y R: son exógenos; una crisis de confianza real los movería con el freno.
- Costo del crédito, mercado negro de crédito, arbitraje entre entidades y evasión del tope.
- La pérdida de producto depende de α = 0,5 y de la forma de g, ambas supuestas; la participación del crédito en el dinero (80%) manda el resultado del régimen 0.
- Una sola calibración; no hay incertidumbre de parámetros y las reglas de tasa se probaron con pocos (a,b).

## Segunda ronda: canje

Código: `sim2.py` (usa las constantes de `sim.py`, sin tocarlo). Datos: `resultados2.csv` (300 configuraciones × 30 semillas = 9.000 corridas), `analisis2.txt`. Correcciones A (pérdida contra la demanda base) y B (K ∝ P^γ) aplicadas a todo. Supuestos míos: Res crece con la tendencia de Ybar (si no, el control «rr constante sin shocks» no se cumple; es el mismo supuesto que hice con R); el pánico h saca 0,15·M del día 3000 repartido en 10 días; «retorno» = días desde el pico del desvío (media móvil de 30 días) hasta volver a ±2%, ventana de 365 días; incluye el ruido. **Controles: pasan los tres.** Sin shocks P = 1 (error 1e-15) y rr = ρ0 constante. En (3) con b el precio no deriva (máximo 1,19; con ρ0 = 0,20 hay quiebra en el día 971 con λ = 0,02). Reproducible.

Tablas con ρ0 = 0,35, θ = 0,05, τ = 90, λ = 0,02 / 0,10 (rms y máximo = desvío de P respecto de 1; quiebra = % de corridas):

| Esc. | rms | máx. | pérdida media | quiebra | retorno (días) |
|---|---|---|---|---|---|
| a | 1,5 / 2,2% | 4 / 7% | 0,02% | 0 | – |
| b | 1,4 / 1,7% | 4 / 6% | 0,00% | 0 | 31 / 20 |
| c entra reserva | 3,0 / 2,7% | 15 / 17% | 0,08 / 0,02% | 0 | 44 / 32 |
| d | 2,7 / 3,2% | 10 / 22% | 1,5 / 1,1% | 0 | 36 / 20 |
| e | 1,5 / 2,2% | 4 / 7% | 0,02% | 0 | 21 / 17 |
| f | 3,1 / 2,2% | 12 / 13% | 1,1 / 0,25% | 17 / 0 | – |
| f2 | 5,9 / 2,9% | 22 / 21% | 1,7 / 0,29% | 70 / 0 | – |
| g | 1,7 / 2,2% | 5 / 7% | 0,03% | 0 | 42 / 23 |
| h | 2,2 / 2,7% | 10 / 17% | 0,04 / 0,02% | 0 | 47 / 26 |

**1. ¿Ancla?** Sí, mejor que el freno por cantidad en ruido (rms 1,5–2,2% contra 2,0–4,0%; máximo 4–7% contra 5–11%). Ante shocks el desvío máximo es 4–22%, y vuelve en 20–50 días: el tiempo lo manda θ (47, 20 y 10 días para θ = 0,01; 0,05; 0,2 ante d) y λ.

**2. Reservas y arbitraje.** ρ0 = 0,20 no alcanza: quiebra en 100% de f2 (cualquier θ), en f con θ ≥ 0,05, y en b con θ ≥ 0,05 si λ = 0,02. ρ0 = 0,35 sobrevive solo si λ es alto: con λ = 0,02 quiebra 17% (f) y 70% (f2) con τ = 90, y 100% con τ = 365. ρ0 = 0,50 con θ = 0,05 no tuvo quiebras en ninguna corrida de f ni f2 (rms 2,7–3,8%, máx. 15–20%). θ = 0,01 es lento (máx. 30–52% ante c); θ = 0,2 se pasa de rosca con el ruido y quiebra (93–100% con ρ0 ≤ 0,35). Las quiebras de f llegan en el día ~1.845, tras la huida del dinero (d). La razón de reservas mínima ronda la cota de disciplina (0,21): en b el crédito queda frenado (s < 0,5) el 87% de los días, es decir, el auge se absorbe agotando el margen de reservas.

**3. g y h.** Con ρ0 = 0,35 y θ = 0,05 el sistema sobrevive a ambos: encarecer la reserva en 30% mueve P 5–7% como máximo, pérdida de producto 0,03%, crédito frenado 0% de los días. El pánico del 15% mueve P hasta 10–17% y cuesta 0,04% de producto. Con ρ0 = 0,20 el pánico quiebra 3% (λ = 0,02), y con θ = 0,2 el 30–100%.

**4. Costo en producto (con A).** Canje, ρ0 = 0,5, θ = 0,05: ≤ 0,1% en todos los escenarios. Canje, ρ0 = 0,35: 0,3–1,7% en f y f2. Freno por cantidad (φ = 0,02, γ = 0): 0,2% en a, 0,6–0,7% en b, **27% en f** (pico de 90 días 44%). La corrección A bajó b de 19,5% a ~0,6%: casi todo ese costo era contable. El 27% de f es real: el freno satura contra el piso de ℓ.

**5. γ = 1.** El freno sigue anclando con φ = 0,02, pero peor: en a el rms pasa de 2,0/4,0% a 2,1/4,3%; en b, de 1,2/2,1% a 2,7/5,2% (pérdida de 0,6% a 1,2%); en f, de 8,6/8,8% a 9,9/10,7%. Con φ = 0,1 y γ = 1 se vuelve inestable en b (rms 12% con λ = 0,02 y 27% con λ = 0,10; máx. 61%; P_T − 1 = −22%). La inflación a 10 años no cambia. Ganancia efectiva aumentada: hay que bajar φ.

**6. Régimen 4 (canje + freno suave).** Baja las quiebras de la configuración frágil (λ = 0,02): f, de 17% a 0%; f2, de 70% a 33%; y sube la razón de reservas mínima (0 a 0,07 en f2). A cambio, más desvío y producto: f, rms 3,5/3,8% contra 3,1/2,2%; pérdida 4,0% contra 1,1/0,25%. Con λ = 0,10, donde el canje solo ya no quiebra, el freno suave solo empeora todo. Ayuda únicamente si las reservas están en riesgo.

**7. Sigue sin poder mostrar.** Quién hace el arbitraje y con qué capital, y por qué creería que el canje se mantiene (expectativas, corridas que el 15% de h apenas insinúa). El valor de la reserva en canastas es exógeno (g, h), sin la dinámica política del riesgo argentino. Los saldos se canjean uniformemente, sin heterogeneidad entre tenedores. Res crece con la tendencia por supuesto. No hay costo de fondeo de las entidades ni quiebras de empresas. La razón entre crédito y reservas (80/20 a 50/50) manda el resultado, y es un parámetro, no una consecuencia.
