# Datos oficiales 1: el balance del BCRA (lectura de fuentes al 10/11/2026)

Marcas: [C] bajé hoy y vi el número; [P] página oficial lo describe, no vi el número; [S] solo prensa; [?] no determinado.
Unidades: **millones de pesos** salvo indicación. El BCRA publica el Estado Resumido en **miles de pesos**; yo dividí por 1.000 (cuando cito el archivo crudo lo aclaro). Un «billón» (bn) = 1.000.000 de millones.
Archivos bajados: `/private/tmp/claude-501/-Users-juanb-Desktop-ElInstantedelHombreGris/e74d81bf-c25a-47a1-876e-41886e793111/scratchpad/analisis-descargas-1/` (subcarpetas `x/` xls y pdf del estado, `pdf/` informes, `d/` y `f*.json` respuestas de la API). Todo con certificados verificados; ningún sitio falló por certificado. Nota técnica: la API respondió 403 a `urllib` de Python pero 200 a `curl` (sin tocar certificados).

## 1. Balance semanal: «Estado resumido de activos y pasivos»

Fuentes ([C] las tres):
- Página: https://www.bcra.gob.ar/estados-resumidos-activos-pasivos-semanales/ (semana estadística: días 7, 15, 23 y último de cada mes; se publica dentro de la semana estadística siguiente).
- PDF más reciente, **al 31/10/2026**: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/estado-resumido-activos-pasivos-bcra.pdf (miles de $; TC de valuación $1.537,3487 por USD, Com. «C» 102491).
- Serie semanal 1998-actualidad (XLS, hoja por año, «en miles de $»): https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/estados-resumidos-activos-pasivos-bcra-serie-anual-1998-actualidad.xls . De ahí saqué 31/12/2024 y 31/12/2025 (el último dato disponible es 31/10/2026, columna idéntica al PDF).
- Aclaraciones metodológicas: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/estados-resumidos-activos-pasivos-bcra-aclaraciones.pdf (bajado, no leído en detalle [P]).

### 1.1 Tabla (millones de $)

| Línea | 31/12/2024 | 31/12/2025 (como se publicó en la serie) | 31/12/2025 **reexpresado** (nueva política de pases, ver nota) | 31/10/2026 |
|---|---:|---:|---:|---:|
| **Títulos públicos (total)** | 71.423.559 | 109.608.759 | 110.510.318 | **112.464.785** |
| – Ley extranjera | 236.386 | 105.514 | n.d. | 102.517 |
| – Ley nacional | 70.620.521 | 109.503.985 | n.d. | 112.362.999 |
| &nbsp;&nbsp;· Bono Consolidado del Tesoro 1990 | 4.603 | 4.594 | | 4.585 |
| &nbsp;&nbsp;· **Letras Intransferibles y Otras del Tesoro Nacional** | 20.176.671 | 23.927.142 | | **13.578.620** |
| &nbsp;&nbsp;· **Otros** (cartera propia, títulos del Tesoro) | 50.443.101 | 85.576.103 | | **98.783.648** |
| &nbsp;&nbsp;· (–) Regularización devengamiento BCT 1990 | –3.853 | –3.853 | | –3.853 |
| – (–) Previsión por desvalorización | –749 | –740 | | –732 |
| Cartera de pases con el sistema financiero (títulos recibidos en pases activos) | 567.400 | 0 | | 0 |
| **Adelantos transitorios al Gobierno Nacional** (valor contable) | 2.864.992 | 2.926.678 | | **3.220.699** |
| Depósitos del Gobierno Nacional y otros (todo «Otros depósitos»; el rubro de «fortalecimiento de reservas» = 0) | 12.261.239 | 7.042.997 | | **10.294.117** |
| Base monetaria | 29.728.575 | 42.956.965 | | **47.321.620** |
| – Circulación monetaria | 19.988.275 | 27.109.343 | | 29.146.386 |
| – Cuentas corrientes en pesos (de entidades) | 9.740.300 | 15.847.623 | | 18.175.234 |
| Títulos emitidos por el BCRA (total) | 9.664.487 | 19.318.673 | 11.506.393 | **7.937.506** |
| – en moneda extranjera (Notas en ME) | 9.512.979 | 19.067.749 | | 7.693.611 |
| – en moneda nacional (Letras y Notas, «Otras») | 151.508 | 250.924 | | 243.895 |
| – Letras/Notas de liquidez (LEFI) y Notas de compensación | 0 | 0 | | n.d. (la línea ya no se abre) |
| Obligaciones por operaciones de pase (pasivo) | 2.606.317 | 5.629.399 | 5.236.265 | **10.609.737** |
| Derechos por operaciones de pase (activo) | 2.536.034 | 12.025.621 | 2.918.648 | 3.073.692 |
| Otros pasivos | 21.081.611 | 35.962.813 | | 36.920.600 |
| Cuentas corrientes en otras monedas (encajes en USD) | 12.634.956 | 21.961.931 | | 22.967.156 |
| **Reservas internacionales** (oro, divisas, colocaciones, derivados) | 30.603.021 | 59.973.684 | | **74.662.026** |
| Total del activo | 113.348.205 | 196.000.153 | 187.794.740 | 203.201.978 |
| Total del pasivo | 93.227.275 | 144.461.364 | 136.255.951 | 144.528.941 |
| Patrimonio neto | 20.120.930 | 51.538.789 | 51.538.789 | 58.673.037 |
| **Tipo de cambio de valuación** ($/USD) | 1.032,5 (hoja 2024 lo muestra redondeado: 1.032) | 1.459,4167 (hoja: 1.459) | | 1.537,3487 |

Todo [C]. Notas importantes:
- **Depósitos del Gobierno: no se separan pesos y ME en el Estado Resumido**; son una línea («Depósitos del Gobierno Nacional y otros → Otros depósitos»). La separación pesos/ME sale del archivo mensual y de la API (ver 1.3 y sección 2).
- **Criterio de valuación** [C, nota al pie de las hojas]: desde el 07/05/2024, Letras Intransferibles y Otras del Tesoro y Adelantos Transitorios van a **costo amortizado** (Res. Directorio 128/24). El valor nominal de los adelantos es $4.091.100,37 millones (EECC 2025, p. 27 del PDF; Informe de Sindicatura 2025, p. 2: $4.091.100.370.449 miles). El valor contable (2.864.992 → 3.220.699) crece por devengamiento del descuento, no por nuevos giros.
- **Cambio contable de 2026** [C, notas al pie hojas 2025 y 2026]: desde los EECC al 31/12/2025 (publicados el 15/05/2026) las compras con pacto de reventa dejan de registrarse como activo (van a cuentas de orden) y las ventas con pacto de recompra no dan de baja el título (se reclasifica dentro de Títulos Públicos o de Títulos emitidos por el BCRA). Por eso la columna «reexpresado» del 31/12/2025 es la comparable con octubre 2026. Impacto en 31/12/2025: Títulos públicos +901.559 (110.510.318 vs 109.608.759); Títulos BCRA –7.812.280; Derechos por pases –9.106.973; Obligaciones por pases –393.134; Patrimonio sin cambios. La serie para ene-abr 2026 reexpresada está en la hoja 2026: Títulos públicos 113.256.432 / 116.356.563 / 119.366.053 / 121.205.655 (ene/feb/mar/abr); Obligaciones por pase 8.911.568 / 11.147.030 / 10.164.251 / 9.574.918.
- Pasivos remunerados hoy: no hay LELIQ (API id 1260 = 0), LEFI (cancelada, EECC 2025 p. 7: «cancelación de la operatoria de LEFIs»), ni pases pasivos con entidades locales en el stock de la API (ids 152/1262 = 0). Lo que queda: Títulos emitidos por el BCRA (7,9 bn, casi todo en ME) y Obligaciones por pase (10,6 bn; ver EECC: parte son REPO con bancos del exterior con BONAR, parte rueda REPO local).

### 1.2 Camino semanal de 2026 (millones de $; fechas de cierre de semana estadística) [C]
Columnas: Títulos públicos / Letras Intransf. y otras / Otros títulos / Adelantos (valor contable) / Depósitos Gob. Nac. y otros / Base monetaria / Obl. por pases / Títulos BCRA / Patrimonio neto / TC

| Fecha | Tít. púb. | Letras Intr. | Otros | Adelantos | Dep. Gob. | Base | Obl. pases | Tít. BCRA | PN | TC |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 07/01 | 112.568.368 | 24.117.668 | 88.347.458 | 2.724.571 | 9.759.334 | 43.167.152 | 4.982.308 | 19.348.794 | 52.240.684 | 1.466,03 |
| 31/01 | 106.143.349 | 24.148.565 | 81.010.291 | 2.828.275 | 5.063.481 | 42.812.343 | 10.464.028 | 19.222.523 | 55.509.068 | 1.447,67 |
| 31/03 | 110.216.961 | 23.708.850 | 86.412.645 | 3.028.337 | 6.784.490 | 41.277.771 | 10.698.212 | 17.285.390 | 61.869.598 | 1.382,76 |
| 30/04 | 112.493.455 | 23.999.380 | 88.398.440 | 2.977.124 | 10.268.697 | 42.132.456 | 10.054.971 | 16.849.765 | 64.684.793 | 1.381,10 |
| 07/05 | 112.210.209 | 24.250.259 | 87.861.918 | 3.017.293 | 9.111.480 | 41.186.004 | 10.790.915 | 17.109.877 | 66.123.879 | 1.390,64 |
| **15/05** | 123.145.406 | 24.430.364 | 98.614.186 | 2.762.520 | 8.927.130 | 41.637.331 | 11.299.948 | 9.577.084 | **42.337.502** | 1.395,35 |
| **23/05** | 123.370.613 | 24.483.997 | 98.787.485 | 2.799.696 | **33.220.924** | 40.812.053 | 13.302.709 | 9.584.407 | 42.591.719 | 1.393,50 |
| **31/05** | 112.082.891 | **12.040.357** | 99.940.078 | 2.840.520 | 17.141.055 | 41.975.465 | 12.013.156 | 9.686.661 | 51.179.930 | 1.410,29 |
| 30/06 | 112.723.198 | 12.867.874 | 99.744.641 | 2.695.331 | 13.017.326 | 45.711.975 | 12.586.410 | 8.657.130 | 53.056.132 | 1.483,02 |
| 31/07 | 111.310.007 | 13.029.765 | 98.170.782 | 2.799.021 | 13.619.739 | 46.193.622 | 10.578.732 | 8.748.687 | 54.536.552 | 1.488,45 |
| 31/08 | 110.792.096 | 12.938.672 | 97.748.143 | 2.926.533 | 11.974.806 | 47.451.537 | 10.193.744 | 7.758.882 | 57.131.077 | 1.509,47 |
| 30/09 | 110.673.686 | 13.197.893 | 97.374.339 | 3.040.489 | 9.696.696 | 46.909.419 | 10.231.929 | 7.803.213 | 57.056.462 | 1.517,52 |
| 31/10 | 112.464.785 | 13.578.620 | 98.783.648 | 3.220.699 | 10.294.117 | 47.321.620 | 10.609.737 | 7.937.506 | 58.673.037 | 1.537,35 |

Nota: hasta abril 2026 las columnas «Obl. pases» y «Tít. púb.» usan el criterio anterior; desde el 15/05 el nuevo (ver nota de reexpresión). Detalle semana a semana (40 columnas) en `x/serie-anual.xls`, hoja «serie semanal 2026».
**Lo observado el 15-31/05/2026** [C, hecho; causa no determinada]: el 15/05 salta Títulos públicos (+10,9 bn), cae Títulos BCRA (–7,5 bn) y el Patrimonio Neto baja de 66,1 a 42,3 bn; el 23/05 los Depósitos del Gobierno suben a 33,2 bn; el 31/05 Letras Intransferibles cae a 12,0 bn (–12,4 bn en la semana) y el PN vuelve a 51,2 bn. Coincide con la aprobación de los EECC (14-15/05) y con el giro de utilidades del 21/05 (API id 50, sección 2). No leí una explicación del BCRA para el salto del PN del 15/05 [?].

### 1.3 Archivo mensual «Balance del BCRA» (fuentes y absorción de la base)
https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/balbcrhis.xls [C] (miles de $; última actualización del archivo: 14/10/2026; octubre 2026 aún vacío, último mes cargado: septiembre 2026). Útil porque separa depósitos del Gobierno en pesos y ME y **mide el financiamiento «Sector oficial»** (millones de $):

| Mes | Gobierno Nac. MN total | Adelantos transit. | Valores públicos MN | Gob. Nac. en ME (incl. Letras Intransf. ME, nota 15) | Dep. Gob. en MN | Dep. Gob. en ME (en $) | Base | TC valuación |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| dic-24 | 47.882.199 | 2.864.992 | 45.017.207 | 29.482.497 | 6.071.710 | 6.189.529 | 29.728.575 | 1.032,5 |
| dic-25 | 69.848.218 | 2.926.678 | 66.921.540 | 47.125.291 | 4.168.152 | 2.874.846 | 42.956.965 | 1.459,4167 |
| ene-26 | 76.057.277 | 2.828.275 | 73.229.003 | 37.408.677 | 4.301.656 | 761.825 | 42.812.343 | 1.447,67 |
| mar-26 | 82.426.717 | 3.028.337 | 79.398.380 | 34.925.907 | 6.113.460 | 671.030 | 41.277.771 | 1.382,76 |
| jun-26 | 81.062.128 | 2.695.331 | 78.366.797 | 38.631.428 | 7.204.314 | 5.813.012 | 45.711.975 | 1.483,02 |
| ago-26 | 81.149.916 | 2.926.533 | 78.223.384 | 37.019.194 | 7.779.891 | 4.194.914 | 47.451.537 | 1.509,47 |
| sep-26 | 80.011.941 | 3.040.489 | 76.971.452 | 37.957.452 | 7.990.196 | 1.706.500 | 46.909.419 | 1.517,52 |

Ojo: en este archivo «Valores públicos MN» incluye los títulos en pesos con el criterio previo (nota 5: incluye movimientos netos de pases hasta abril 2026; desde mayo 2026 aplica el criterio nuevo), así que dic-25 → sep-26 mezcla criterios en el medio. Notas del archivo completo en la hoja «Observaciones» del XLS.

## 2. API `monetarias` (v4.0) [C]

Listado completo bajado (1.610 variables, offset 0 y 1.000): `analisis-descargas-1/all.json`. Para valores: `…/monetarias/{id}?desde=&hasta=&limit=`. **El 31/12 no figura en la API para ningún id; el último dato de cada año es el 30/12** (en 2024 y 2025). «Última» = último dato publicado al consultar.

### 2.1 Stocks relevantes (millones de $ salvo indicación; todas periodicidad diaria, tipoSerie «Saldos», salvo lo marcado)

| id | Descripción exacta | Unidad | 30/12/2024 | 30/12/2025 | Última (fecha) |
|---|---|---|---:|---:|---:|
| 1225 | Adelantos transitorios del BCRA al Gobierno Nacional | ARS mill. | 4.091.100,3704 | 4.091.100,3704 | 4.091.100,3704 (04/11/2026) |
| 1268 | Adelantos transitorios del BCRA al gobierno nacional (misma serie) | ARS mill. | 4.091.100,3704 | 4.091.100,3704 | 4.091.100,3704 (04/11/2026) |
| 1264 | Depósitos del gobierno en el BCRA | ARS mill. | 12.261.239 | 7.042.997 | 10.270.963 (03/11/2026) |
| 1265 | Depósitos del gobierno en el BCRA en pesos | ARS mill. | 6.071.710 | 4.168.152 | 8.802.615 (03/11/2026) |
| 1266 | Depósitos del gobierno en el BCRA en moneda extranjera (expresado en ARS) | ARS mill. | 6.189.529 | 2.874.846 | 1.468.348 (03/11/2026) |
| 1248 / 15 | Base monetaria | ARS mill. | 29.728.575 | 42.956.965 | 46.998.823 (03/11/2026) |
| 1258 | Lebac, nobac y otras letras emitidas por el BCRA en pesos (no incluye leliq ni notaliq) | ARS mill. | 151.508 | 250.924 | 246.091 (03/11/2026) |
| 1260 / 155 | Leliq y notaliq | ARS mill. | 0 | 0 | 0 |
| 1262 | Posición de pases pasivos | ARS mill. | 0 | 0 | 0 (03/11/2026) |
| 1263 | Posición de pases activos | ARS mill. | 506.857 (30/12; 61.606 el 23/12) | 0 | 0 (03/11/2026) |
| 152 / 153 / 154 | Pases pasivos para el BCRA (incl. FCI) / con FCI / Pases activos para el BCRA | ARS mill. | – | – | 0 / 0 / 0 (04/11/2026) |
| 1 / 1244 | Reservas internacionales | USD mill. | 29.640 | 41.095 | 50.298 (03/11/2026) |
| 1226 | Reservas Internacionales expresadas en pesos | ARS mill. | 30.573.940 | 60.080.287 | 78.102.068 (04/11/2026) |
| 1229 / 1230 / 1231 | Depósitos del sector público (total / a la vista / a plazo); **serie discontinuada** | ARS mill. | 20.928.616 (total) | 26.216.921 (total) | 27.011.173 / 9.434.436 / 16.757.781 (07/05/2026) |
| 1455 | Depósitos totales del sector público (en bancos; no es el BCRA) | ARS mill. | 26.317.814 | 34.414.956 | 51.506.914 (03/11/2026) |
| 1313 | Total de préstamos otorgados al sector público (bancos) | ARS mill. | – | – | 896.239 (03/11/2026) |
| 76 | Divisas-pase pasivo en dólares con el exterior | USD mill. | – | – | 0 (02/11/2026) |

No existe en la API una variable de **títulos públicos en cartera del BCRA** ni de **letras intransferibles** [C: busqué «títulos públicos», «intransf», «letra»: sin coincidencias salvo LEBAC/LELIQ/LEFI]. Para eso solo está el balance (sección 1).

### 2.2 Variables de flujo con «tesoro» (los ids 46-59 ya los tenías; los listo por completitud y bajé solo la suma 2026)
Millones de $, diaria, «Flujo diario»; suma 02/01/2026 → 02/11/2026 (204 observaciones) [C]:
- 48 «Efecto monetario de las compras netas de divisas al tesoro nacional»: **–10.129.889**
- 49 «Efecto monetario de los adelantos transitorios al tesoro nacional»: **0** (ningún día con valor distinto de cero)
- 50 «Efecto monetario de las transferencia de utilidades al tesoro nacional»: **+24.400.000** (un solo día: **21/05/2026**)
- 51 «Efecto monetario del resto de operaciones con el tesoro nacional»: **–23.124.486**
- Otros: 52 «…operaciones de pases», 53 «…LELIQ y NOTALQ», 54 «…redescuentos y adelantos», 55 «…intereses, primas y remuneración de cuentas corrientes asociados a op. de pases…», 58 «…operaciones con letras fiscales de liquidez» (último valor 02/11/2026: 0). 78 a 82: variaciones de reservas (USD) por compra de divisas / organismos / «otras operaciones del sector público» / efectivo mínimo / otras.
Signo: la descripción dice «efecto monetario», positivo = expansión de base (el giro de utilidades es +24,4 bn). Interpretación del signo de 48 y 51 es mía a partir de ese criterio [?]: no vi una definición escrita.

### 2.3 Otras variables que mencionan gobierno/sector público (saldos de entidades financieras, mensuales, **en miles de pesos**)
ids 199, 202, 203 (préstamos a gobiernos), 209, 212, 213 (depósitos de gobiernos), 239-313 (por tipo de depósito); 219-233 (en USD); 1605/1606 (RI y Base monetaria fin de mes; 1606 en miles de ARS: 47.451.536.857 al 31/08/2026); 1614-1633 (depósitos del sector público por tipo, mensual, miles). Última fecha: 31/08/2026. No son pasivos del BCRA con el Tesoro, sino posiciones de los bancos con gobiernos; no los bajé a las 3 fechas. 1313-1340 y 1455-1525 son diarias, sector público en bancos.

## 3. Informes del BCRA

### 3.1 Informe Monetario Mensual — septiembre 2026 (el más reciente publicado) [C]
- PDF: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/informe-monetario-mensual-2026-09.pdf ; página: https://www.bcra.gob.ar/publicaciones/informe-monetario-mensual-septiembre-de-2026/ ; cierre estadístico 07/10/2026 (p. 1 del PDF), cifras provisorias.
- **El de octubre 2026 no lo encontré**: la URL por analogía devuelve 404; la búsqueda no lo muestra [?] (normalmente sale a principios de noviembre).
- Citas (página = número impreso del informe; el PDF suma una):
  - p. 2: «La expansión asociada a la compra de divisas del BCRA en el mercado de cambios fue más que compensada por las operaciones de la autoridad monetaria, que continuó administrando la liquidez … a través de operaciones de mercado abierto y repos.»
  - p. 3: «…resultado de la licitación del Tesoro Nacional de mediados de mes, cuyos fondos obtenidos por encima de los vencimientos se depositaron en su cuenta en pesos en el BCRA». Gráfico 3.1.1 (billones de $, variación de saldos a fin de mes, orden de las etiquetas extraído del texto, no del gráfico visual): Base –0,5; Fiscal –0,2; C/V USD privado +0,7; REPO y OMAs –1,0; Otros –0,1.
  - p. 6: «…las compras netas de divisas del BCRA, que totalizaron USD 474 millones en el mes y acumulan USD 14.581 millones en lo que va del año». (Son compras al sector privado; la tabla de p. 8 dice «Sector Externo (incluye compras netas al S. Público)».)
  - p. 7: Com. «A» 8483 (17/09/2026): títulos públicos en pesos «quedan excluidos de los límites… de Financiamiento al Sector Público no Financiero»; «El cupo equivale a la disminución acumulada de pases pasivos con el BCRA»; el cupo de «títulos con opciones de liquidez rescindidas» se amortiza «la mitad a los 24 meses y la otra mitad a los 36 meses».
  - p. 8 (tabla «Factores de variación promedio mensual», miles de millones de $; la imagen la vi): Base monetaria –104 mensual / +3.001 trimestral / +5.352 acumulado 2026 / +4.856 interanual. **Sector Público**: +332 / +4.008 / **+1.413** / +9.249. Sector Externo (incluye compras netas al S. Público): +912 / +3.566 / +10.386 / +7.600. Otros: –1.347 / –4.573 / –6.446 / –11.993. Reservas, fila «Otras operaciones del sector público»: –254 mensual, –2.665 acumulado 2026 (millones de USD). Nótese que es el promedio mensual de saldos, no fin de mes.
- Las palabras «adelantos transitorios», «transferencia de utilidades», «compras de títulos del Tesoro en el secundario» y «puts» **no aparecen** en este informe (grep sobre el texto completo, 13 págs.) [C].

### 3.2 Informe de Política Monetaria — «Septiembre de 2026» (el más reciente; 52 págs.) [C]
PDF: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/informe-politica-monetaria-2026-T3.pdf . Datos hasta el 26-27/10/2026 (párr. 39 y nota 9); fecha exacta de publicación no vista [?]. Anterior: …-2026-T2.pdf (bajado, no leído). Páginas = número impreso (PDF = +1).
- Visión institucional (p. 3): «la eliminación del financiamiento monetario al Tesoro … y el saneamiento del balance del Banco Central».
- Párr. 27 (p. 16): «Se usaron saldos en moneda extranjera y se compraron divisas con pesos que el Tesoro tenía en el BCRA.» (no da monto ni tipo de cambio).
- Párr. 28 (p. 16): «A principios de agosto, el TN recompró Letras Intransferibles al BCRA por USD 781,5 millones utilizando tenencias de BOPREAL obtenidas por el cobro de impuestos.»
- Párr. 39 (p. 22): el BCRA «adquirió USD 3.400 millones [en el 3T] y acumuló compras por más de USD 15.800 millones en lo que va del año».
- Párr. 42 (p. 23): parte de los fondos de la licitación de julio «se depositó en la cuenta en pesos del gobierno en el BCRA, lo que constituyó un factor de contracción de la liquidez»; el efecto «funcionó como un mecanismo de esterilización».
- Recuadro 1 (pp. 28-33), sobre la reforma de la Carta Orgánica (proyecto, «en la etapa final de su tratamiento legislativo», párr. 38): «prohíbe el financiamiento al sector público y limita la distribución de utilidades … a aquellas realizadas y líquidas»; «El stock de adelantos transitorios se redujo al 0,4% del PIB»; «Las letras intransferibles … desde 2025, el Tesoro las recompra»; «Las opciones de liquidez sobre títulos públicos se extinguieron en 2024» (nota 4: «Opciones de venta (puts) y compromisos de compra (bids) sobre títulos del Tesoro que el BCRA otorgó a los bancos desde julio de 2022 (Com. “A” 7546)»); «El stock heredado de pasivos remunerados se desarmó en dos etapas» (nota 5: «el BCRA administra la liquidez con operaciones de mercado abierto y de pase a tasas de mercado. Los pases pasivos subsisten como instrumento de regulación de la liquidez de corto plazo, no como un stock destinado a esterilizar giros al Tesoro»).
- Utilidades 2025 (p. 32): «una parte se retuvo para capitalizar al BCRA y el resto se giró al Tesoro … con dos destinos ajenos al gasto corriente y sin efecto monetario: depósitos en el propio BCRA, y recompra de letras intransferibles»; «En 2026, $ 18,4 billones de los $ 24,4 billones girados por el ejercicio 2025 se destinaron a esa segunda operación.»
- Nota al pie 2 (p. 28): para 2003-2023 el BCRA emitió pesos por 46% del PIB (22% adelantos transitorios, 17% utilidades, 7% «giros indirectos, mediante opciones de venta y compromisos de compra sobre títulos públicos otorgados a los bancos»). Es una afirmación del propio BCRA sobre el pasado.
- No hallé en el IPOM texto sobre compras de títulos del Tesoro en el mercado secundario por el BCRA en 2026 (grep «secundario»: solo «Ingreso secundario» y «creación … secundario de dinero») [C].

## 4. Estados contables anuales 2025 [C]
- Publicados: aprobados por el Directorio el **14/05/2026** (https://www.bcra.gob.ar/noticias/estados-contables-ejercicio-2025/); PDF: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/estados-contables-2025.pdf (66 págs.); Informe de Sindicatura: …/informes/informe-sindicatura-2025.pdf .
- **Resultado del ejercicio 2025: ganancia $34.257.935.075 miles = 34.257.935 millones** (PDF p. 6; 2024: 25.575.107 millones, en moneda constante). Patrimonio neto $51,3 bn (comunicado). El comunicado atribuye la mejora a la recompra de Letras Intransferibles por el Tesoro, el oro y menores intereses.
- Distribución (comunicado BCRA 14/05/2026): sobre «resultados acumulados ($35,8 bn)» el Directorio «estableció la capitalización y aumento de reserva general por un total de $11,4 bn, poniendo a disposición del Tesoro Nacional el remanente de **$24,4 bn**, tal como establece el art. 38 de la Carta Orgánica». (La cifra 35,8 bn son resultados acumulados, no el resultado del ejercicio; un medio, Canal 26, los confunde [S].)
- **Transferencia efectiva en 2026**: $24.400.000 millones el **21/05/2026** según API id 50 [C]; y los depósitos del Gobierno en el BCRA suben a 33,2 bn el 23/05 en el Estado Resumido [C]. El IPOM confirma «$ 24,4 billones girados» y que 18,4 bn fueron a recomprar Letras Intransferibles (ver 3.2) [C]. Resolución de Directorio exacta de la distribución 2026 y fecha formal de acreditación: no las vi [?].
- Otros hechos de los EECC útiles: adelantos transitorios, valor nominal $4.091.100 millones en 31/12/24 y 31/12/25; los de 2024 vencieron en 2025 y «se otorgaron nuevos adelantos con vencimiento a 12 meses por un valor nominal equivalente al cancelado» (p. 27); recompra de Letras Intransferibles 2025 por VNO USD 16.899.384 (miles de USD según la nota, p. 11; el texto dice «VNO USD16.899.384», probablemente en miles, [?]); put lanzado sobre títulos del Gobierno al 31/12/24 por $47.176 millones y rescisión de los pendientes por Com. «B» 12997 del 06/06/25 (p. 37); LEFI cancelada (comunicado y p. 11-12); hechos posteriores (Nota 8): REPO adicional USD 3.000 millones el 08/01/2026 con seis bancos internacionales, 372 días, SOFR + ~400 pb, contra BONAR 2025 y 2038 (p. 60); Ley de Presupuesto 27.798 art. 55: en 2026 capital y 60% de intereses de letras intransferibles en USD se reemplazan por títulos a 5 años (p. 60).

## 5. Lo que el balance NO deja ver

| Punto | Estado | Fuente |
|---|---|---|
| (a) Tipo de cambio al que el BCRA vende o compra divisas al Tesoro | **No se publica** en lo que leí. El IPOM dice solo que el Tesoro «compró divisas con pesos que tenía en el BCRA» (párr. 27, p. 16). La API da solo el efecto en pesos (id 48) y el IMM agrupa «Sector Externo (incluye compras netas al S. Público)». El Estado Resumido no tiene línea de operaciones de divisas con el Tesoro. | IPOM T3, IMM sep-26 p. 8, API 48 |
| (b) Pases / liquidez por contraparte o tipo de banco | **No se publica por tipo de banco (públicos/privados)** en lo que leí. Lo que hay: los EECC 2025 (nota 4.18, p. 38) separan **bancos del exterior** (REPO con BOPREAL: $4.441.054 miles-de-$ al 31/12/25) de **«otras obligaciones»** (rueda REPO con entidades financieras locales, $795.211 miles), y nota que «incluye títulos entregados en pases pasivos con entidades financieras locales por $901.559.407 miles» (p. 26); derechos por pases activos «con bancos y otros organismos» (p. 29). El Estado Resumido y el IMM muestran solo el total y la cifra agregada «REPO y OMAs». No vi anexo nominativo por banco. | EECC 2025 pp. 26, 29, 38; Estado Resumido; IMM p. 3 |
| (c) Compras de títulos en secundario con fecha y monto | **No se publica** como operación fechada en lo leído. Lo único: la cartera «Otros» (títulos del Tesoro) sube de 85,6 bn (dic-25) a 98,8 bn (oct-26) en el Estado Resumido, sin apertura por especie ni por fecha de compra; el IMM menciona «operaciones de mercado abierto y repos» sin montos individuales; los EECC 2025 informan especies en Anexos I/III (stock al cierre anual). No pude determinar si el BCRA publica el detalle de operaciones de mercado abierto en otro sitio (comunicados «OMA» de la Mesa) [?]. | Estado Resumido 31/10/26; IMM sep-26; EECC 2025 |

## No pude verificar
- Informe Monetario Mensual de octubre 2026: no apareció publicado (404 en la URL esperada). Usé septiembre.
- Fecha exacta de publicación del IPOM de septiembre 2026 y contenido del IPOM del 2T (bajado, no leído).
- La causa del salto contable del 15/05/2026 (PN 66,1 → 42,3 bn → 51,2 bn; Títulos públicos +10,9 bn) y la Resolución de Directorio que dispuso el giro de 24,4 bn; sólo veo los efectos.
- Valores al 31/12 exactos en la API: no hay dato el 31/12; usé 30/12 (en 2025 el valor del 30/12 de ids 1264-1266 coincide con el balance del 31/12).
- Cuánto de la suba de «Otros» títulos (+13,2 bn dic-25 → oct-26) es compra neta de títulos del Tesoro, revalorización o reclasificación por pases: el balance no lo separa.
- Si el bloque de «Adelantos transitorios» tuvo giros y devoluciones intra-año: el stock nominal no varía (4.091.100) y la serie API 49 es 0 todo 2026; no vi un detalle de renovaciones de 2026 (los EECC 2025 describen la renovación de 2025).
- Signo exacto de las series 48 y 51 (efecto monetario): inferido por la descripción.
- Mi tabla 1.2 es una selección de semanas (no las 40); verificable en el XLS.
