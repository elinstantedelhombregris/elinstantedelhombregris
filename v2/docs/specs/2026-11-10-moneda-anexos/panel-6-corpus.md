# Panel 6, guardián de la coherencia: «La moneda por el camino corto» frente al corpus de 28 PLANes

Marcas: **[L]** leído por mí en el archivo; **[I]** inferencia mía; **[S]** tomado de los archivos de apoyo del scratchpad (`corpus-planmon.md`, `corpus-leyes.md`, `marco-legal.md`) sin releer la fuente.

## (a) Veredicto: adoptable con cambios

La dirección es coherente con tres cosas que el corpus ya dice: PLANPACTO, PLANDIG y PLANVIV ya escribieron un «modo degradado» sin Pulso, y el borrador lo vuelve el modo principal [L]; PLANMON ya cita WIR y Sardex como «el modelo más relevante» (PLANMON:385-404) [L]; y PLANVIV ya impuso tope de cuota del 25% (PLANVIV:786) [L].

No es adoptable tal cual por cuatro razones:

1. Declara «cae» un Fondo Soberano del que viven siete PLANes.
2. Redefine «Pulso» sin reescribir las ~60 líneas donde Pulso significa unidad, riel o red.
3. Deja a PLANVIV con dos unidades de cuenta (Canasta-Lite y Vara).
4. Describe mal dos cosas del PLANMON actual y marca como `[V]` algo que mi material de apoyo dice que no es ley vigente.

## (b) Dependencias

Contadas con grep estricto sobre `v2/content/planes/*.mdx`, sin PLANMON. Salen unas **311 líneas en 21 PLANes**. Unas 15 son solo listas de nombres de PLANes (PLAN24CN:47, PLANEDU:55, PLANISV:46, PLANMESA:72, PLANSEG:104, PLANGEO:205, PLANRUTA:173/191/2690/2700, PLANEB:1818) y no se tocan.

Veredicto por columna: **V** sigue valiendo, **R** hay que reescribir, **H** queda huérfana.

| Plan (líneas) | Qué afirma | Borrador |
|---|---|---|
| **PLANVIV** (103; núcleo 96, 398-410, 564-566, 769-894, 1183-1189) | Crédito Hipotecario Bastardo en peso-canasta (771-777). Canasta-Lite como puente: 40% RIPTE, 30% MEP, 20% ICC, 10% CBA (800-833). Tabla en «Pulsos» (885-888). Rechaza la UVA (764, 826, 870-877). Fondo Soberano financia Pre-Fase (430, 480). | **R** casi todo. 786 y 874 (tope 25%, alivio al 30%) **V**. 430/480 **R** por el Fondo. |
| **PLANEN** (62; §6 1078-1151, 453, 573, 1447-1587) | Regalías al «Fondo Soberano Bastardo de PLANMON». Protocolo de datos del peso-canasta con 35% energía (1105-1130). | Regalías **V** si el fondo sobrevive con otro nombre. Protocolo 6.3 **H** (sirve de insumo a la regla fiscal del §8). 453 («ANMON») **H**. |
| **PLANARCO** (34; 65, 87, 125-129, 193-195, 293, 340-344, 354, 434-458, 479-487, 726-754, 889-893) | Jubilación «en Pulso, indexada al peso-canasta» (PLANMON:1547). Regla de convivencia: «manda el índice de la moneda en que se paga». Aporte automático por transacción (487). Fondo Previsional. | 129 y 340-344 **R**. 354 **R** (el «ahorro en El Pulso» pasa a fondo). 487 **H**. 434-458 **V**: ya fusionó los fondos en el Ciudadano. |
| **PLANRUTA** (27; 229, 237-239, 319-325, 507, 685, 1237, 1525, 1724, 2042, 2113, 2559-2567) | PLANVIV necesita PLANMON. Fondo Soberano de USD 100.000M. PLANMON es Fase 3-4 y «no lo tocás antes». «Fase 0 no necesita PLANMON». Trueque de emergencia. | 237-239 y 319-325 **R**. 2559-2567 **R**. 685 y 2042 **V**. 2113 remite a «PLANMON Sección 8» y esa referencia ya estaba mal (la absorción de emergencia es 9.3). |
| **PLANTER** (14; 349-365, 624, 642) | Fondo Soberano Ciudadano; PLANMON lo usa como «palanca macro de soberanía monetaria». | FSC **V**. Filas 624 y 642 **R**. |
| **PLANDIG** (10; 1222, 1244, 1714-1719, 1954, 1972, 1990, 2010) | SAPI es «backbone del Pulso». Modo degradado: el Pulso usa APIs bancarias. | **R**. El degradado pasa a ser el diseño; SAPI queda como riel del peso. |
| **PLANPACTO** (9; 324, 455, 556, 572, 612, 660, 706, 708) | Giro Diario «sobre el Pulso». Principios 4 y 5: PIB y deuda «en peso-canasta». Si PLANMON no está, corre sobre el BCRA. INDEC produce el padrón. | 572 y 706 **R**. 612: PIB **V**, peso-canasta **R**. 556 y 660 **V** (el espejo ciudadano los refuerza). 324/708 **V**. |
| **PLANPREGUNTA** (9; 729, 764-772, 850-862) | Fondo Soberano Ciudadano, `PLANMON:941`. | **V** si el fondo queda. Las citas `:941` **R**. |
| **PLANEB** (9; 550, 687, 1267, 1282, 1674, 1786) | 1-2% de ingresos al «Fondo Soberano Nacional (PLANMON §6)». Bastarda Financiera «nodo ancla del Pulso». v1 es peso-only. | 550, 687, 1786 **R** (nombre del fondo y sección). 1267 **R**. 1674 **V**. |
| **PLANSUS** (7; 1211, 2371, 2441-2458) | Fondo Soberano absorbe la recaudación. Compuerta «PLANMON» para repatriar utilidades. | 2441/2451 **V** (si el fondo queda). Compuerta 2455/2458 **R**: ahora depende de normalización cambiaria y no de ANMON. |
| **PLANGEO** (7; 236, 342, 857, 961, 1391, 1940-1949) | ANMON; «peso-canasta regional»; sistema de pagos «dependiente de PLANMON». 1391 remite a la Cláusula del Buitre (26.2-26.3). | 236, 1940, 1949 **H**. 342 **R**. 1391 **R**. 961 (canasta de monedas de miembros) **V**. |
| **PLANMOV** (5; 1183, 1191, 1417-1431, 1795) | CK como «cuasi-moneda regulada», «unidad de cuenta indexada al Tablero PLANMON». Fondo Soberano de Contingencia dentro del marco PLANMON. | **R** (ver choque 5). |
| **PLANSAL** (3; 2100, 2144-2146) | La salud «en la canasta del Pulso». | **R**. |
| **PLANISV** (3; 2614, 2621) | Datos agrícolas alimentan el peso-canasta. | **H**. |
| **PLANJUS** (2; 2392, 2407) | Sala Financiera arbitra disputas on-chain del Pulso. | **H** parcial (sigue la Red). |
| **PLAN24CN** (2; 1901) | Unidad Ciudad indexada a costo de construcción, «no con el IPC». | **R** (choque 7). |
| PLANCUL:394, PLANMEMORIA:74, PLANEDU/PLANSEG/PLANMESA | Menciones laterales. | **V**. |
| **PLANCUIDADO, PLANREP, PLANAGUA, PLANFOCO, PLANPUERTA, PLANTALLER** | Cero menciones de las palabras clave. | Sin impacto directo. |

Notas de lectura:

- PLANCUIDADO: su Libro registra horas y no precio (PLANCUIDADO:96) [L]. Solo le llega el cambio por PLANARCO [I].
- PLANREP: el Banco de Tiempo (PLANREP:824-830) mide horas, «no pesos». Complementa a la Red y no la solapa [L].
- PLANMON dice en su Anexo C (PLANMON:2148-2170) que PLANREP, PLANEDU y PLANAGUA «operan en Pulso». Ninguno lo confirma [L]. Esa tabla ya estaba rota.

## (c) Choques, por gravedad

**1. El Fondo Soberano «cae», pero lo habitan siete PLANes.**
- El borrador §8 lo lista entre lo que cae, «financiado con la emisión». Eso es falso: la Tabla 16 lo financia con regalías, PLANSUS, margen de la Bastarda y contribuciones (PLANMON:878-889 [S]; PLANMON:2208-2218 [L]).
- El mismo §8 manda ahorrar los precios altos de exportación «en un fondo». Eso es el fondo, sin el nombre.
- PLANARCO:438 ya dictaminó que Soberano Bastardo y Soberano Ciudadano son un solo fondo [L]. PLANEB, PLANEN, PLANSUS, PLANVIV y PLANRUTA dependen de él.
- **Arreglo:** una frase en PLANMON que diga «el fondo es el FSC de PLANTER», sin crear uno nuevo. Quitar de PLANMON §6 la gobernanza propia. Corregir PLANEB:550/687/1786, que remiten a «PLANMON §6».

**2. PLANVIV: dos unidades para la misma hipoteca.**
- Canasta-Lite tiene 40% de salario y 30% de dólar. La UVA «solo trackea inflación», y por eso la descartó (PLANVIV:826) [L].
- El borrador reduce todo a una Vara de precios con tope de cuota. El tope ya existe en PLANVIV (786, 874, 877) [L]. Lo que choca es la unidad: sin pata salarial, la cuota/ingreso deja de ser estable.
- El piloto de Mendoza (PLANVIV:436, 860) mide Canasta-Lite con umbrales concretos [L].
- **Arreglo:** hipoteca en Vara más tope de cuota con saldo capitalizado y fondo de cobertura. Canasta-Lite se retira o queda como variante nombrada. Si se retira, el piloto de Mendoza se rehace con el nuevo diseño.

**3. «Pulso» pasa de moneda a fondo.**
- Hoy significa unidad («100.000 Pulsos», PLANVIV:885-888), riel (PLANPACTO:572/612/706, PLANDIG:1222), red (PLANEB:1267) y ahorro (PLANARCO:354).
- Reusar el nombre para otra cosa rompe en silencio unas 60 líneas que seguirían diciendo «en Pulso».
- **Arreglo:** renombrar el fondo y dejar «Pulso» como entrada de glosario del diseño retirado. Si se conserva el nombre, hay que editar todas esas líneas en el mismo commit [I].
- El fondo del borrador es un FCI con valor de cuotaparte variable. Llamarlo «100% respaldado» se presta a confusión con un depósito.

**4. Deuda e INDEC.**
- PLANPACTO:612 dice que «toda emisión nueva se hace en peso-canasta y no en la moneda del acreedor». En el borrador eso pasa a «en Vara».
- La cláusula de PIB no depende de PLANMON (PLANPACTO:612) y sigue.
- PLANGEO:1391 y §26 (Cláusula del Buitre) suponen emisiones con foro extranjero y conversión de foro [L parcial]. El «bajo ley argentina» del borrador (§5.5) es coherente pero hay que cruzarlo. Es [I].
- La Vara y el padrón de PLANPACTO (556, 660) dependen ambas del INDEC. El espejo ciudadano sirve a las dos y conviene decirlo.

**5. Cuasimonedas que el corpus ya trae, medidas con la vara del propio borrador.**
- **PLANMOV:** el CK es «cuasi-moneda regulada», convertible a pesos a tasa publicada, emitido con Banco Nación como fiduciario (PLANMOV:1417-1419, 638) [L].
- **PLANDIG:** el CCN es «moneda interna de la malla», «canjeable por pesos vía SAPI» (PLANDIG:1614-1618) [L].
- **PLANRUTA:** hay plataforma de trueque (PLANRUTA:2042) [L].
- El borrador usa el art. 30 para matar el Pulso viejo. Con su propio test del cap. 3 de la ley corta («aceptación voluntaria, íntegramente respaldado, se liquida en pesos»), el CK y el CCN no pasan por respaldo (emisión proporcional a km o cómputo).
- **Arreglo:** o el cap. 3 los cubre, o PLANMOV y PLANDIG se reescriben como créditos de servicio sin conversión libre a pesos.

**6. Errores de hecho y de marca en el borrador.**
- **Art. 30:** §1 da como `[V]` que el art. 30 considera circulantes los instrumentos «inducidos» o de hasta 10 veces el billete mayor. Mi `marco-legal.md` lo desmiente: esos dos supuestos vienen de proyectos de ley (1311-D-2023, 7102-D-2020), no de la ley vigente, y el art. 30 vigente usa la expresión sin definirla [S: marco-legal.md:6,24]. El anexo del borrador también dice «sustituido por Ley 25.780» y el apoyo solo leyó el texto de 1992 [S]. No lo pude contrastar en InfoLEG: hay que revisarlo antes de cualquier uso.
- **Reserva fraccionaria:** §8 dice que PLANMON la termina «por reemplazo de los bancos». PLANMON 9.3 la limita a la Bastarda Financiera y deja a los bancos con encaje fraccionario (PLANMON:1205-1209, 1263 [S]).
- **Cabida del Congreso:** el borrador no menciona que PLANMON 14B.2 ya proponía la Fase 1 «sin ley». Un stub de opinión legal propio del corpus (`Iniciativas Estratégicas/LEGAL_OPINIONS/PLANMON.md`) dice lo contrario [S].

**7. Unidades de cuenta y secuencia.**
- PLANMON:522-526 afirma que la Unidad Ciudad de PLAN24CN y la UC de PLANEB «se convierten en el peso-canasta». PLAN24CN:1901 define la UC por costo de construcción, «no con el IPC». PLANEB no tiene UC (cero hits) [L].
- «Una sola Vara» obliga a decidir: UC sectorial convertible a Vara, o UC eliminada.
- **PLANRUTA:** 2559-2567 pone a PLANMON en Fase 3-4 «no se toca antes». El borrador pone vara ciudadana, fondo y Red en H1-H2. Lo compatible es repartir: lo que no necesita ley va a Fase 0-1 (PLANRUTA:685 ya lo dice); la ley corta a Fase 3.

**8. PLANARCO y la informalidad.**
- La regla de convivencia (PLANARCO:340-344) se apoya en «la moneda en que se paga». Con la Vara como unidad de cuenta y el peso como moneda, la regla queda sin objeto. Hay que reescribirla: movilidad de PLANARCO en pesos, con la Vara como piso de poder adquisitivo.
- El «aporte previsional por transacción» (PLANMON:1549, PLANARCO:487) desaparece con la wallet. PLANARCO lo listaba como flujo futuro y hay que sacarlo.
- Se pierde la cobertura de los 5-7 millones de informales (PLANARCO:193-195, citando PLANMON:1551-1555). El borrador no ofrece reemplazo.

## Principios del marco y nombres

- **Ciudadanos diseñan / Estado administra / política ejecuta:** el borrador lo respeta (vara ciudadana, comité sorteado, ley corta del Congreso). El «Estado administra» queda en una autonomía del INDEC que no está en ningún PLAN [L: grep INDEC].
- **Cero agencia nueva:** cumple. La «entidad de resguardo» (cap. 4) duplica a la Bastarda Financiera con 100% de reservas (PLANMON:1205-1209; PLANEB:866-877) [L]. Reusar eso evita una categoría nueva en la Ley 21.526.
- **Diseño idealizado:** el ideal del borrador (ocho condiciones medibles, §5) es modesto; el corpus dice que los PLANes «muestran adónde apuntar» [S]. El §6 «camino hacia atrás» y el §9.6 («qué puede hacer un movimiento») son registro PLANRUTA y no de diseño de PLAN [I]. Convendría separarlos dentro del mismo documento.
- **Sin splits:** el borrador no parte PLANMON, bien. Pero Vara, Pulso-fondo y Red son tres instituciones: etapar como secciones del mismo PLAN.
- **Tensión interna:** §1 dice «no necesita una moneda nueva que circule» y H5 contempla el Real brasileño, una moneda nueva. Es el Pulso de otra forma.
- **Nombres:** «la Red» choca con Red Bastarda (PLANEB), Red del Pulso (PLANMON) y Red Soberana (PLANGEO:961). «Vara» coincide con la metáfora ya usada en PLANSAL:2100/2146 («una vara que no fluctúa»), lo cual es inofensivo.

## Qué se pierde y qué sobra

**Se pierde y debería conservarse:**
- PLANMON §11, formalización de la informalidad (1443-1560).
- PLANMON §7, Deuda Justa (988-1010): PIB, jurisdicción y FMI.
- La lección del INDEC con tres fuentes (580-620): el borrador la hereda y la mejora.
- El caso WIR/Sardex (385-404) y su Fase 1 (1949): la Red ya estaba ahí, sin cita.
- Los protocolos de falla (1650-1768).

**Sobra del actual:**
- Demurrage, ANMON, validadores, banda ±15%, emisión por producción.
- Parche «research-only» y ficha de tranche, si cambia el alcance.
- Anexo C con integraciones que ningún PLAN confirma.

**Arrastra el borrador sin sentido:** el nombre «Pulso» y la promesa de «respaldo». H5 reintroduce una moneda nueva.

## (d) Plan de integración

Editar de abajo hacia arriba en cada archivo, porque el corpus cita por línea.

**0. Decisiones previas:** nombre del fondo, destino de Canasta-Lite, destino de la UC de PLAN24CN, y si el borrador se verifica en InfoLEG.

**1. Registros y guardias (antes de los PLANes):**
- `Iniciativas Estratégicas/PLAN_REGISTRY.yml:254-266` (título, `phase`, `dependencies`, `diferido`).
- `SocialJusticeHub/shared/arquitecto-data.ts`: 41 hits. Nodo 115-121; aristas `requires`/`provides` d01, d11, d14, d15, d19, d27, d33, d39, d40, d64, d77, d87, d92, d99, d105, d111, d112, d136, d146, d152, d173, d184, d213; línea de tiempo 839-845; caminos 1012-1069.
- Pruebas: `SocialJusticeHub/tests/unit/grafo-planes-nuevos.test.ts`, `SocialJusticeHub/tests/unit/pisos-constitucionales.test.ts`.
- `v2/scripts/content/planes-sources.ts:69-76` (resumen del Pulso) y `v2/apps/web/src/lib/planes-index.generated.ts:57-60` (regenerar con `pnpm planes:check`).
- Gates de PLANMON: `KILL_SCALE_GATES.md:511-519` y `READINESS_GATES_ADVERSARIAL.md:131-137`. El gate actual («laboratorio, sin curso legal, sin presupuesto, BCRA coordinado») no cubre un fondo con usuarios reales ni una Red. Hace falta un gate nuevo o reclasificar el tranche.
- `CASCADA_LEGAL_BASTA.md:45, 120-124, 146, 173, 245-252, 263-290, 339-348, 419, 425` (leyes 44-48 se reemplazan por la ley corta; la 57 de PLANVIV, línea 133, se ajusta). Los hallazgos de CASCADA ya estaban desactualizados respecto del «diferido» [S].
- `TABLA_AGENCIAS_BASTA.md:26, 42` (ANMON); `PRESUPUESTO_CONSOLIDADO_BASTA.md:35, 100, 150, 193, 291, 294, 304`; `HOJA_DE_RUTA_CONSOLIDADA_BASTA.md:54, 93, 125, 137-139, 163, 206, 229, 253-269, 306`; `BLINDAJE_INSTITUCIONAL_BASTA.md:63, 85, 126`; `LEGAL_OPINIONS/PLANMON.md`; `PIA/PLANMON.md`.

**2. PLANMON**, de abajo hacia arriba: Anexo C y tablas de integración (2148-2230), §14B/14, §13, §11.6, §9, §5, §4. Dejar el Fondo (§6) como remisión al FSC. Al terminar, grep `PLANMON:[0-9]+` y reescribir las citas.

**3. Citas numéricas rotas** (después de PLANMON): PLANARCO 65, 87, 125-129, 193-195, 239, 293, 340-344, 436-456, 479-487, 726, 754, 889; PLANPREGUNTA:772, 862. Citas por sección: PLANEB:550/1786, PLANEN:1130/1587/1588, PLANRUTA:2042/2113.

**4. PLANVIV** (el más grande), luego PLANPACTO (572, 612, 706), PLANARCO (convivencia), PLANEN §6, PLAN24CN:1901.

**5. Los demás:** PLANDIG, PLANEB, PLANGEO, PLANMOV, PLANRUTA, PLANSAL, PLANISV, PLANJUS, PLANSUS, PLANTER, PLANPREGUNTA.

Tamaño: unas 300 líneas en 20 documentos, de las que ~200 requieren edición real [I].
