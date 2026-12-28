# Verificación de la cifra 862,3 (FMI CR 26/105, Tabla 2, criterio 6)

Fuente: imf_cr26105.pdf (https://www.imf.org/-/media/files/publications/cr/2026/english/1argea2026001.pdf), página 111 del PDF (pág. impresa "INTERNATIONAL MONETARY FUND 107"); parte 1 de la tabla en pág. 110 del PDF. Unidad: "In billions of Argentine pesos unless otherwise stated" (reservas netas, fila 5, en miles de millones de USD, nota 5/). Líneas crudas de `pdftotext -layout` (pág. 111):

## 1. Encabezados (parte 2, "concluded")
```
                                                                    Table 2. Argentina: Quantitative Performance Criteria and Indicative Targets, 2025–2027 (concluded) 1/ 2/
                                                                                                (In billions of Argentine pesos unless otherwise stated)
                                                                                                                                                                     Indicative Targets                    Performance Criteria                Performance Criteria           Indicative Targets
                                                                                                                                                                       end-Mar 2026                           end-Jun 2026                        end-Dec 2026                 end-June 2027
                                                                                                                                                            CR 25/219 IT Adjusted       Actual         CR 25/219 IT    Proposed                     Proposed                      Proposed

```
Lectura por coordenadas x del PDF (bbox): end-Mar 2026 = 3 columnas: "CR 25/219 IT" (x≈366-398), "Adjusted" (x≈410), "Actual" (x≈451); end-Jun 2026 = "CR 25/219 IT" (x≈485-518) y "Proposed" (x≈539); end-Dec 2026 = "Proposed" (x≈604); end-Jun 2027 = "Proposed" (x≈681). Rótulos superiores: end-Mar 2026 = "Indicative Targets"; end-Jun 2026 y end-Dec 2026 = "Performance Criteria"; end-Jun 2027 = "Indicative Targets". No hay columna "Status" en la parte 2.

Parte 1 (pág. 110): columnas end-Mar 2025 (Actual), end-May 2025 (Targets/Adjusted/Actual/Status, Indicative), June 13, 2025 (Targets/Adjusted/Actual/Status, PC), end-Dec 2025 (Targets/Adjusted/Actual/Status, PC):
```
                                                                                                                                                                                                                        Indicative Targets                                    Performance Criteria                               Performance Criteria
                                                                                                                                                                                   end-Mar 2025                          end-May 2025                                            June 13, 2025                                      end-Dec 2025
                                                                                                                                                                                      Actual               Targets     Adjusted     Actual         Status         Targets     Adjusted     Actual         Status      Targets    Adjusted   Actual       Status
```

## 2. Fila del criterio 6 (cruda) y coordenadas
```
25:                                  6. Cumulative ceiling on net central bank financing of the federal government 7/                                                0.0                     862.3              0.0               0.0                      0.0                           0.0
```
Coordenadas x de cada número en esa fila: 0.0@381 | 862.3@453 | 0.0@501 | 0.0@548 | 0.0@613 | 0.0@691. Mapeo: 0.0@381 = end-Mar 2026 "CR 25/219 IT"; (Adjusted@410 vacío); 862.3@453 = end-Mar 2026 "Actual" (header Actual@451); 0.0@501 = end-Jun 2026 "CR 25/219 IT"; 0.0@548 = end-Jun 2026 "Proposed"; 0.0@613 = end-Dec 2026 "Proposed"; 0.0@691 = end-Jun 2027 "Proposed".
Misma fila en la parte 1 (end-Dec 2025):
```
29:                                  6. Cumulative ceiling on net central bank financing of the federal government 7/                                                                         …                  …            …             …            …             0.0           0.0          0.0         Met          0.0                  -162.4       Met
```
(0.0 = target; -162.4 = columna Actual; "Met"; sin valor "Adjusted" impreso).

## 3. Comparación: otras filas con dato de fin de marzo 2026 (líneas crudas)
```
9:                                  1. Cumulative floor on the federal government primary balance 3/                                                              4,286.4                  4,426.8           8,458.4           6,861.1                 16,259.9                       7,487.6
10:                                  2. Ceiling on the federal government stock of domestic arrears 4/                                                             8,057.5                  2,920.8           8,057.5           9,148.1                  9,148.1                      10,986.7
24:                                  5. Cumulative floor on the change in net international reserves of BCRA 5/ 6/                                                   -1.5         -1.6       -10.5              3.2               -8.6                     -4.1                          0.4
29:                                  7. Ceiling on the Change in the BCRA’s Net Domestic Assets 8/                                                                24,500.0      24,159.0    25,570.0         24,000.0            500.0                   4,500.0                       7,500.0
```
Por coordenadas: fila 1 (resultado primario): 4,286.4@375 (IT) y 4,426.8@450 (Actual; ≥ piso). Fila 2 (atrasos): 8,057.5@375 (IT), 2,920.8@450 (Actual; < techo). Fila 5 (reservas netas, miles de M USD): -1.5@380 (IT), -1.6@417 (Adjusted), -10.5@453 (Actual). Fila 7 (NDA): 24,500.0@373 (IT), 24,159.0@411 (Adjusted), 25,570.0@448 (Actual). Es decir, 862.3@453 cae exactamente en la misma columna que -10.5@453, 4,426.8@450, 2,920.8@450 y 25,570.0@448.

## 4. Notas al pie relevantes (pág. 111)
```
31:                                  Sources: National authorities and Fund staff estimates and projections.
32:                                  1/ Targets as defined in the Technical Memorandum of Understanding (TMU).
38:                                  2/ Based on program exchange rates defined in the TMU.
42:                                  6/ Targets are subject to adjustors and exchange rates as defined in the TMU. Targets are cumulative from the end of 2024 using original program rates up to to each test date until end-March 2026, and using new program rates thereafter. The June 13, 2025
44:                                  7/ Cumulative flows since the start of the program for the June 13, 2025 target, and since July 31 for each test date up to end-March 2026, and since end-December 2025 thereafter.
45:                                  8/ Changes in monthly average from December 2024 to each test date up to end-March 2026, using original program rates, and from December 2025 to each test date thereafter, using the latest program rates and subject to adjustors as defined in the TMU. For
```
Nota 7/ (aplica al criterio 6): flujos acumulados "since the start of the program for the June 13, 2025 target, and since July 31 for each test date up to end-March 2026, and since end-December 2025 thereafter" → el dato de marzo 2026 es acumulado desde el 31/07/2025, el de junio 2026 en adelante desde el 31/12/2025. Nota 6/ (reservas) menciona tipos de cambio originales hasta end-March 2026. No hay nota específica sobre 862,3.

## 5. Texto del informe sobre el valor de fin de marzo
No hay ninguna frase en el cuerpo, MEFP, TMU ni en el suplemento del 18/05/2026 (mismo PDF, desde la pág. "May 18, 2026 ... SUPPLEMENTARY") que comente el valor de fin de marzo de este criterio ni diga si la meta indicativa de marzo se cumplió (búsqueda de "end-March", "net central bank financing", "862": solo aparecen la tabla, notas al pie y la TMU). Frases relacionadas, solo sobre fin de diciembre 2025: (a) "there was no direct central bank financing, despite temporary BCRA interventions in the peso debt market to address disorderly conditions" (párr. 14, cuerpo); (b) MEFP: "with no net government financing from the central bank, consistent with program commitments (end-December performance criteria)". Resumen del Directorio: "most key performance criteria and indicative targets were met" (sin detalle).

## 6. Conclusión
862,3 está impreso en la columna "Actual" de end-Mar 2026 (alineación confirmada contra otras cuatro filas), por lo que lo más probable es que sea el valor observado informado por el FMI en miles de millones de pesos, positivo frente a un tope indicativo de 0,0; pero la tabla no trae estado "Met/Not met" ni el texto lo comenta, así que no puedo confirmar su significado (p. ej. si ya netea depósitos/recompras conforme al TMU) ni descartar una errata. Seguridad: ~80% que sea el observado; sin respaldo textual.
