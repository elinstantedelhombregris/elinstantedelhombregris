# Comprobaciones para el Tablero v2 (10/11/2026)

Marcas: [C] bajado hoy y vi el dato; [P] página oficial lo describe, no vi el dato; [S] solo secundarias; [?] no determinado.

## 1. Pesos de Núcleo / Regulados / Estacionales y agregación (INDEC)

Fuente: Metodología n.º 32 (IPC base dic-2016=100), `https://www.indec.gob.ar/ftp/cuadros/economia/metodologia_ipc_nacional_2019.pdf` (PDF, última modificación 12/8/2022). [C]

- **INDEC no publica un peso nacional por categoría.** El Cuadro 8 da el ponderador de cada categoría por región, a diciembre de 2016:

| Región (peso en el total, Cuadro 6) | Estacional | Núcleo | Regulados |
|---|---|---|---|
| GBA (0,447) | 10,3 | 67,0 | 22,8 |
| Pampeana (0,342) | 12,0 | 68,7 | 19,3 |
| Noreste (0,045) | 12,5 | 69,9 | 17,7 |
| Noroeste (0,069) | 12,8 | 69,3 | 17,9 |
| Cuyo (0,052) | 11,7 | 67,5 | 20,8 |
| Patagonia (0,046) | 12,4 | 67,6 | 20,0 |

- **Cálculo mío, no cifra de INDEC:** promediando con los pesos regionales, los pesos nacionales implícitos a dic-2016 son Núcleo ≈ 67,99 %, Regulados ≈ 20,83 %, Estacional ≈ 11,33 % (suman 100,15 por redondeo de las entradas). Ojo: otro documento externo da 69,9/19,4/10,8 sin base; no usarlo.
- **Agregación:** tres etapas. Índices elementales por región, suma ponderada hasta divisiones/categorías, y el nacional como «suma ponderada de los índices regionales» (ponderadores del Cuadro 6, de la ENGHo 2004/05). Las categorías usan «la misma fórmula que los niveles superiores».
- **Fórmula:** tipo Laspeyres (canasta fija, 609 variedades). Los ponderadores son «híbridos»: cantidades de la encuesta 2004/05, precios actualizados a dic-2015/2016; y desde entonces «mes a mes, se actualizan por precios» (informe técnico). O sea, cantidades fijas, la participación efectiva deriva con los precios relativos.
- **Vigencia:** el informe de agosto 2026 todavía dice «IPC base diciembre 2016=100». No hay base nueva. [C]
- **Clasificación** (informe técnico): Estacionales = frutas, verduras, ropa exterior, transporte por turismo, alojamiento y excursiones; Regulados = combustibles de la vivienda, electricidad, agua, salud, transporte público, vehículos (funcionamiento), correo, teléfono, educación formal, cigarrillos; Núcleo = el resto.
- **Incidencia por categoría:** sí se publica, en los Cuadros 16 (mensual), 17 (acumulada del año) y 18 (interanual), en puntos porcentuales. [C] **Pero solo por región (GBA, Pampeana, NEA, NOA, Cuyo, Patagonia); no hay columna «Nacional».** (En septiembre, GBA: Núcleo 1,19; Regulados 0,52; Estacionales 0,30; total 2,0.) Para el nacional hay que calcularla. Los Cuadros 13-15 (variaciones) sí traen Nacional.
- Informe de septiembre 2026: `https://www.indec.gob.ar/uploads/informesdeprensa/ipc_10_268C45A9444C.pdf`. El sufijo hash cambia cada mes. [C]

## 2. Planilla/CSV de INDEC con el índice por categoría

| Archivo | URL estable | Formato | Último mes hoy |
|---|---|---|---|
| Divisiones + categorías + bienes/servicios, regiones y Nacional | `https://www.indec.gob.ar/ftp/cuadros/economia/serie_ipc_divisiones.csv` | CSV `;`, coma decimal, latin-1 | 202609 [C] |
| Ídem en planilla | `https://www.indec.gob.ar/ftp/cuadros/economia/sh_ipc_divisiones.xls` | xls | modificado 13/10/2026 (= septiembre); hojas no abiertas [P] |
| Aperturas (grupos/clases, sin categorías) | `.../sh_ipc_aperturas.xls`, `.../serie_ipc_aperturas.csv` | xls / CSV | 202609 |
| Metadatos | `.../serie_ipc_metadatos.txt` | txt | no leído |

- Las URLs `ftp/cuadros/economia/...` son **fijas**; el archivo se sobrescribe cada mes. Existe también `sh_ipc_MM_AA.xls` (p. ej. `sh_ipc_09_26.xls`, 2,3 MB, modificado 10/9/2026 = agosto), con el número del mes de publicación; `sh_ipc_10_26.xls` devuelve una página HTML, no existe. Usar el CSV o `sh_ipc_divisiones.xls`.
- El CSV trae `Clasificador = Categorias` con `Estacional`, `Núcleo`, `Regulados`, región `Nacional`, columnas `Indice_IPC; v_m_IPC; v_i_a_IPC`, base 201612 = 100. [C]
- Septiembre 2026 (Nacional): Núcleo 12.654,4322 (1,7 % m/m); Regulados 13.238,1788 (2,3 %); Estacional 10.389,768 (2,9 %); nivel general 12.514,1508 (1,9 %). [C]
- Nota: la categoría se llama «Estacional» (singular) en el CSV.
- **Próxima publicación:** IPC octubre 2026, jueves 12/11/2026. Calendario oficial `https://www.indec.gob.ar/ftp/cuadros/publicaciones/calendario_2sem2026.pdf` [C]; la ficha del IPC también dice «Próximo informe técnico: 12/11/26». Noviembre: martes 15/12.

## 3. BCRA, factores de explicación de la base monetaria (API v4.0)

`GET https://api.bcra.gob.ar/estadisticas/v4.0/monetarias` devolvió 1.000 variables, HTTP 200; detalle: `.../monetarias/{id}?desde=&hasta=`. Todas con periodicidad D, última fecha 2026-11-02. [C]

| id | Descripción (exacta) | Unidad |
|---|---|---|
| 46 | Total de factores de explicación de la base monetaria | millones ARS |
| 47 | Efecto monetario de las compras netas de divisas al sector privado y otros | idem |
| 48 | Efecto monetario de las compras netas de divisas al tesoro nacional | idem |
| 49 | Efecto monetario de los adelantos transitorios al tesoro nacional | idem |
| 50 | Efecto monetario de las transferencia de utilidades al tesoro nacional | idem |
| 51 | Efecto monetario del resto de operaciones con el tesoro nacional | idem |
| 52 | Efecto monetario de las operaciones de pases | idem |
| 53 | Efecto monetario de las LELIQ y NOTALQ | idem |
| 54 | Efecto monetario de los redescuentos y adelantos | idem |
| 55 | Efecto monetario de los intereses, primas y remuneración de cuentas corrientes asociados a op. de pases, LELIQ, NOTALQ, redescuentos y adel. | idem |
| 56 | …de las LEBAC y NOBAC | idem |
| 57 | …del rescate de cuasimonedas | idem |
| 58 | …de las operaciones con letras fiscales de liquidez | idem |
| 59 | Efecto monetario de otras operaciones que explican la variación de la base monetaria | idem |
| 64 | Base monetaria (tipoSerie «Variación diaria de saldos») | idem |
| 71 | Base monetaria (saldos; 15 es otra serie, última 2026-11-03) | idem |

(Categoría de todas: «Series.xlsm». Primera fecha 2003-01-02.)

- **Operaciones con el Tesoro:** ids 48, 49, 50 y 51 («resto»). Existen los cuatro subítems pedidos. Compras de divisas al sector privado es 47, aparte.
- **¿Suman?** Sí, sin residuo. Suma de 47 a 59 = id 46 = Δ id 71 = id 64 (millones de ARS):

| Fecha | Σ(47..59) | id 46 | Δ saldo id 71 |
|---|---|---|---|
| 2026-10-26 | −8.381 | −8.381 | 46.804.518 − 46.812.899 = −8.381 |
| 2026-10-27 | −1.234.595 | −1.234.595 | 45.569.923 − 46.804.518 = −1.234.595 |
| 2026-10-28 | 110.896 | 110.896 | 45.680.819 − 45.569.923 = 110.896 |
| 2026-10-29 | 524.454 | 524.454 | 46.205.273 − 45.680.819 = 524.454 |
| 2026-10-30 | 1.116.347 | 1.116.347 | 47.321.620 − 46.205.273 = 1.116.347 |
| 2026-11-02 | −80.062 | −80.062 | 47.241.558 − 47.321.620 = −80.062 |

Ejemplo del 30/10: 147.570,7 (47) + 0 + 0 + 0 + (−51.456,1) (51) + 1.020.232,4 (59) = 1.116.347,0. El grueso va en «otras» (59).
- Hoy casi todos los factores salen en 0 (pases, LELIQ, LEBAC…); los vivos son 47, 48, 51 y 59.
- La API trae el conjunto completo. No abrí la planilla diaria «Series.xlsm»; sus hojas y columnas: [?].

## 4. BCRA, condiciones de reutilización

`https://www.bcra.gob.ar/aviso-legal/` (HTML, 200). [C]
- Los contenidos del sitio, incluidos «datos», son del BCRA. Reutilización permitida «con fines informativos, educativos o académicos» citando la fuente completa («BCRA»), sin alterar significado ni contexto ni editar de forma engañosa.
- Prohibido el uso comercial, publicitario o de campaña sin autorización previa y expresa del BCRA.
- La API no tiene términos propios en esa página: solo se la menciona en el art. 6 (sin garantía de disponibilidad, puede cambiar o discontinuarse). No busqué otros términos de la API: [?].

## 5. Gasto primario, base caja, mensual

Página oficial: `https://www.mecon.gob.ar/onp/ejecucion/2026` (enlazada desde `argentina.gob.ar/economia/onp` como «Cuenta A.I.F. … Base Caja»). `economia.gob.ar` falló por certificado incompleto; no desactivé la verificación y usé el host `mecon.gob.ar`. Planillas: `https://www.mecon.gob.ar/onp/documentos/resultado/caja/c2026/{ene26,feb26,Mar26,Abr26,May26,Jun26,Jul26,Ago26,Sep26}.xlsx` (xlsx, mismo nombre de carpeta). `Oct26.xlsx` da 404 (aún no). Último mes: septiembre 2026 (rotulado «Ejecución provisoria»). [C]

- Hojas de Sep26.xlsx: `AIF`, `Septiembre`, `Mensualizacion`. Columnas: Tesoro Nacional, Rec. afectados, Org. descentralizados, Inst. seg. social, Total Adm. Nacional, PAMI/fdos. fiduciarios, Total SPN.
- **Líneas en la hoja AIF (Total SPN, millones de pesos):** «Intereses netos» 450.466,6; «XII) Gastos primarios después de figurat.» 18.137.538,7; «XIV) Resultado primario» 1.427.640,0; «XV) Resultado financiero» 977.173,4. Hay línea de intereses y de resultado primario.
- **Cuidado:** el «gasto primario» publicado es *después de contribuciones figurativas* (incluye transferencias entre entes, doble cuenta). El gasto primario consolidado real no es una línea: se obtiene como VII) Gastos antes de figurativas (14.907.411,2) menos intereses netos (450.466,6) = **14.456.944,6**, que coincide con lo que citaron medios (14.456.945).
- **Rezago** (la página no muestra fechas; uso `Last-Modified` del archivo como proxy):

| Mes de referencia | Archivo modificado | Días desde fin de mes |
|---|---|---|
| Julio | 31/8/2026 | 31 |
| Agosto | 30/9/2026 | 30 |
| Septiembre | 30/10/2026 | 30 |

 Octubre se espera hacia el 30/11.
- Los CSV de datos.gob.ar de «Esquema AIF Sector Público Nacional» están desactualizados (valores mensuales solo hasta 2017) y la ficha da 404: no sirven.

## 6. Presupuesto Abierto (devengado y pagado, 2026)

Sí. Catálogo vivo: `https://www.presupuestoabierto.gob.ar/sici/rest-api/catalog/site` (lo carga la página de datos abiertos). Dataset «Presupuesto de gastos y su ejecución detallada – agrupación mensual»: `https://dgsiaf-repo.mecon.gob.ar/repository/pa/datasets/2026/credito-mensual-2026.zip` (zip, 11,5 MB, CSV de 333 MB, 359.995 registros, actualizado 6/11/2026; licencia CC BY 4.0). [C]
- Columnas clave: `impacto_presupuestario_anio`, `impacto_presupuestario_mes`, `ejercicio_presupuestario`, clasificadores (sector, jurisdicción, programa, finalidad/función, inciso, etc.), `credito_presupuestado`, `credito_vigente`, `credito_comprometido`, `credito_devengado`, `credito_pagado`, `ultima_actualizacion_fecha`.
- Mensual no acumulado (sumas por mes: devengado ~10-19 billones de pesos/mes en 1-10; noviembre parcial hasta el 6/11). Decimales con coma; texto con codificación irregular. Ojo: es el presupuesto de la APN, no la base caja del Tesoro. Existe también una versión diaria (28 MB, no bajada).

## No pude verificar

- Contenido de las hojas de `sh_ipc_divisiones.xls` (sin xlrd; solo cabeceras y el CSV equivalente) y del archivo `serie_ipc_metadatos.txt`.
- Peso nacional oficial por categoría: INDEC no lo publica; el cálculo de arriba es mío.
- Incidencias nacionales por categoría: no están en ningún cuadro que haya visto.
- Hojas y columnas de la planilla diaria «Series.xlsm» del BCRA; y si la API tiene términos de uso propios.
- Fecha de publicación real de cada planilla de Hacienda (se usó `Last-Modified`); acceso a `economia.gob.ar` (error de certificado del servidor).
- Que el CSV de Presupuesto Abierto sea comparable con la base caja del SPN (no lo conciliamos).
