# Inventario de herramientas externas para el camino monetario por etapas

Fecha: 10 de noviembre de 2026. Tuve herramienta de búsqueda web, pero devuelve resúmenes y no páginas completas; no pude leer varias fuentes primarias (la página de especificaciones del QR de ARCA dio 404). Convención: **[V]** = verificado en la fuente citada (a nivel de resumen de búsqueda, no de lectura del texto íntegro); **[M]** = de memoria / no verificado. Ninguna cifra de costo está verificada salvo donde se indica; donde dice «sin dato» es que no lo encontré.

---

## A. Datos de precios en Argentina

**A1. SEPA / Precios Claros.** Base de la Secretaría de Comercio donde los grandes supermercados informan precios diarios (Res. 12/2016, actualizada por Res. 678/2020, según un comparador privado). **[V parcial]** Hay fichas en datos.gob.ar («Precios Claros – Base SEPA», «SEPA Mayorista») con CSV/XLS/JSON: https://datos.gob.ar/dataset?tags=Precios. Una nota de prensa habla de ~12 millones de precios diarios y ~3.600 sucursales: https://www.perfil.com/noticias/economia/el-gobierno-difundira-12-millones-de-precios-diarios-de-supermercados-como-funciona-el-sistema.phtml (nota de 2024). Un anuncio de 2024 mencionó un paquete diario de ~4 GB. El Boletín Oficial autoriza usar, procesar y difundir los datos (https://www.boletinoficial.gob.ar/detalleAviso/primera/312610/1). **No pude confirmar** que siga vigente ni la fecha de la última actualización en 2026: es lo primero que hay que bajar y probar. Licencia: CC BY 4.0 según un tercero **[M]**. Existe un scraper comunitario del sitio previo, https://github.com/pdelboca/datasets_preciosclaros **[V]**. Límites conocidos: cubre supermercados grandes (no almacenes, no servicios, no alquileres), son precios de góndola informados, no pagados **[M]**; falta la canasta de servicios. Usable hoy: sí, si el dataset sigue publicándose; verificar.

**A2. INDEC.** Datos abiertos del IPC con series, ponderadores y metodología base dic-2016. **[V]** El cambio a ponderadores de la ENGHo 2017-18 se anunció en octubre de 2025 y, según fuentes secundarias, quedó postergado en 2026 sin fecha (nota en https://chequeado.com, resumen de búsqueda; análisis independiente en https://www.primeraedicion.com.ar/wp-content/uploads/2026/01/2025.12.28-Controversias-y-cuestionamientos-metodologicos-en-el-INDEC-bajo-la-presidencia-de-Javier-Milei-CEPA.pdf). Todo indica que sigue rigiendo la base 2016, pero verificar en https://www.indec.gob.ar. **No hay microdatos de precios individuales públicos** **[M]**: el INDEC publica índices por región y capítulo, no precios por producto. Esto condiciona el diseño: la canasta propia no puede replicar el IPC desde sus insumos, solo compararse con él.

**A3. Índices alternativos.**
- IPC-CABA (Dirección General de Estadística y Censos de la Ciudad): metodología propia, distinta de la nacional **[V]** (Cronista, resumen). Serie pública, datos en el portal de datos abiertos de la Ciudad **[M]**. Es el más usable como contraste, y el CER se calculó con él en un período **[M: el título de nota de La Izquierda Diario sugiere un cambio de base de cálculo; no leído]**.
- Córdoba: Estadística provincial anunció actualizar su IPC para alinearlo con INDEC y CABA **[V]** https://www.lavozdesanjusto.com.ar/cordoba-actualizara-la-metodologia-del-ipc-para-alinearse-con-los-cambios-aplicados-por-el-indec-y-caba. Santa Fe (IPEC), Mendoza (DEIE), San Luis: no encontré datos 2026 **[M]**; cada uno publica su índice, con cadencia y rezago propios.
- Índices privados/universitarios (consultoras, Observatorio de Precios, índices online tipo PriceStats/Alphacast) **[M]**: licencias y accesos variables; no verifiqué ninguno. Son fuentes de contraste, no insumo.

**A4. QR de comprobantes ARCA/AFIP (RG 4291 y RG 4892/2020).** **[V parcial]** La obligación existe (https://jorgevega.com.ar/impuestos/1944-afip-rg-4892-20-facturacion-electronica-implementacion-del-codigo-qr.html; sección ARCA: https://www.arca.gob.ar/fe/qr/conceptos-generales.asp). De memoria **[M]**: el QR es una URL con un JSON en base64 que trae versión, fecha, CUIT emisor, punto de venta, tipo y número de comprobante, importe total, moneda, cotización, tipo y número de documento del receptor y CAE; **no trae el detalle de ítems, solo el total**. La validación pública es consultar el CAE en el sitio de ARCA (consulta de comprobantes) **[M]**. Consecuencia: la idea «medir precios pagados desde tickets» no se resuelve con el QR; sirve para validar existencia y monto de una compra, no qué se compró. El detalle de ítems habría que obtenerlo por OCR del ticket o por convenio con el comercio.

**A5. OCR y scraping.** Herramientas generales **[M]**: Tesseract (Apache 2.0, mantenido por la comunidad), PaddleOCR (Apache 2.0), modelos de visión de lenguaje para tickets; para scraping, Scrapy y Playwright (código abierto). Costo: infraestructura mínima; el costo real es el mantenimiento por cambios en los sitios y los términos de uso de cada comercio. Hay datasets de scraping de supermercados argentinos en GitHub (tema «precios»: https://github.com/topics/precios **[V]** que existen, sin evaluar calidad).

**A6. Precios colaborativos.** No verifiqué casos con evidencia. De memoria **[M]**: el Billion Prices Project (MIT) mostró que el scraping online replica índices oficiales, y en Argentina fue clave en la época de las estadísticas cuestionadas; los proyectos de precios colaborativos por aplicación tienden a fracasar por falta de masa crítica sostenida y por calidad de datos. Tratar como hipótesis a testear, no como hecho.

## B. Cálculo y publicación de índices

**B1. UF de Chile.** **[V]** El Banco Central de Chile publica valores diarios de la UF del día 10 de un mes al día 9 del siguiente, aplicando la variación del IPC del mes anterior que informa el INE (metodología oficial: https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf; FAQ: https://si3.bcentral.cl/estadisticas/Principal1/enlaces/aplicaciones/index_faq.html). La regla es de interpolación geométrica diaria; la clave de diseño es que el valor de cada día se conoce con semanas de anticipación. Una guía privada contradice el calendario exacto; vale la norma oficial.

**B2. CER / UVA.** **[V parcial]** El CER lo regula el Ministerio de Economía (Res. 47/2002) y se compone de la variación diaria derivada del IPC del INDEC, con tasa media geométrica sobre el IPC del mes anterior; en 2016 se fijó la ventana del 16 de cada mes al 15 del siguiente (https://biblioteca.afip.gob.ar/dcp/RES_06000047_2002_02_07; https://www.casi.com.ar/sites/default/files/res2032016mhyfp.pdf). No confirmé la regla vigente en 2026; la leí como del mismo tipo que la UF con rezago ~un mes y medio. La UVA es el CER aplicado a un valor inicial en pesos **[M]**. Series diarias disponibles en BCRA y datos.gob.ar. Límite grave: dependen del IPC INDEC, es decir, de un índice con rezago y con base de 2016.

**B3. Metodología de alta frecuencia.** **[M]** Manual de IPC de la OIT/FMI/Eurostat/OCDE (gratuito) para índices encadenados y GEKS/ventana móvil (Ivancic-Diewert-Fox) con datos de escáner; el tratamiento de sustituciones por ajuste de calidad o por unidad de producto equivalente. Eurostat/ONS del Reino Unido adoptaron datos de escáner con GEKS-Törnqvist. Bibliotecas: el paquete R `PriceIndices` (CRAN) y `IndexNumR` implementan GEKS y variantes **[M]**; en Python, nada maduro que conozca. No verifiqué licencias ni mantenimiento: hay que mirar CRAN antes. Esfuerzo: adaptable.

## C. Libro mayor y banca

**C1. Apache Fineract / Mifos.** **[V]** Fineract es Apache 2.0; la interfaz web de Mifos es MPL 2.0 (hilo de la lista de Mifos: https://groups.google.com/g/mifosusers/c/Vh924lOuV04). Soporte multimoneda básico (productos en distintas monedas), sin gestión de tipos de cambio (https://issues.apache.org/jira/browse/FINERACT-91). Quién lo usa: microfinanzas en África, Asia, Latinoamérica **[M]**; no encontré referencias en Argentina. Límites: no es una cuenta indexada por defecto; una unidad «canasta» habría que modelarla como moneda con cotización diaria propia. No verifiqué soporte de esa lógica; sin dato. Complejo de operar (Java, varias instancias). Madurez: alta como proyecto Apache; el soporte es por proveedores.

**C2. Otros núcleos** **[M, no verificados]**: Cyclos (ver D), Blnk y Formance (libros mayores de partida doble de código abierto), TigerBeetle (base de datos financiera, Apache 2.0), Midaz. Son motores de libro mayor sin regulación incluida; sirven si el equipo es técnico.

**C3. Prueba de reservas y balance en tiempo real.** **[M]** Los exchanges adoptaron pruebas de reservas con árboles de Merkle (pasivos) y atestaciones de auditores; fondos tokenizados publican composición de cartera diaria; ninguno equivale a un banco con balance público. Para una cooperativa, el equivalente realista es publicar un tablero con activos, pasivos y cobertura calculado desde el libro mayor, y una auditoría externa periódica. Es construcción propia; no existe estándar listo.

## D. Crédito mutuo

- **Cyclos** (STRohalm / Cyclos Software): GPL en su versión comunitaria, según la wiki P2P **[V]** https://wiki.p2pfoundation.net/Cyclos (nota antigua, ~2010; versiones actuales son comerciales con edición libre: verificar licencia vigente). Soporta LETS, bancos de tiempo, microcrédito y monedas respaldadas. Se informa su uso por Sardex (según un foro, fuente informal) **[V débil]**. Topes y límites de crédito por cuenta: sí en general **[M]**.
- **Komunitin:** app de billetera y mercado para monedas locales; repositorio https://github.com/komunitin/komunitin **[V]**, de la Community Exchange Network, sin fines de lucro. Licencia y madurez: sin dato.
- **Credit Commons:** protocolo de federación de redes de crédito mutuo con implementación de referencia **[V]** (Matthew Slater; https://www.lowimpact.org/posts/building-the-credit-commons-with-mutual-credit-clubs-matthew-slater). Madurez experimental.
- **OSCurrency y MCCS** (https://opencollective.com/oscurrency, https://www.github.com/ic3software/mccs) **[V]** que existen; no evalué estado. 
- **Sardex:** red italiana; las empresas reciben línea de crédito en la unidad complementaria y se limita el saldo positivo a ~10% del volumen de ventas **[V]** (https://forum.holochain.org/t/sardex/2658, fuente informal). Su tecnología no es reutilizable (Cyclos, según esa fuente). **WIR:** banca cooperativa suiza centenaria; su software es propietario **[M]**.
- Fondos de garantía e integración con facturación: no vi soporte nativo en ninguno **[M]**; hay que construirlo (la integración con ARCA es de todos modos específica de Argentina).

## E. Pagos en Argentina

**E1. PSP «como servicio».** **[V]** La Comunicación «A» 8432 del BCRA (abril/mayo 2026) incorporó la categoría «PSPCP como Servicio»: PSP que ofrecen cuentas de pago y, eventualmente, billetera interoperable a clientes de un tercero que opera una interfaz propia integrada, con obligación de informar la lista de entes atendidos y el banco patrocinante: https://www.bcra.gob.ar/archivos/Pdfs/comytexord/A8432.pdf y resumen en https://siap.blogdelcontador.com.ar/?p=84266. La «A» 8482 (septiembre 2026) exige informes de cumplimiento y, para estos PSP, un informe trimestral de auditor externo: https://www.bcra.gob.ar/archivos/Pdfs/comytexord/A8482.pdf. Además, los saldos en pesos de cuentas de pago deben trasladar a los clientes la rentabilidad **[V, Cronista, septiembre 2026]**, lo que afecta el modelo de negocio. La declaración jurada impide prestar el servicio a un ente hasta que el BCRA lo notifique. Proveedores concretos y precios: no encontré **[sin dato]**. No leí los textos completos: **hay que leerlos antes de decidir**.

**E2. Transferencias 3.0 / QR interoperable.** **[V parcial, notas de 2021 con mezcla de fechas]** Administradores: Coelsa, Interbanking (compensación), Prisma y Link (transferencias inmediatas) https://www.bcra.gob.ar/archivos/Pdfs/Medios_pago/T3.0-PCT-Interoperabilidad-Administradores.pdf. El pagador no paga comisión; para el comercio hay un tope (se mencionó 0,8%): https://www.elheraldo.com.ar/noticias/economia/podra-usarse-cualquier-billetera-digital-para-pagar-en-todos-los-qr-del-pais. Tarifas vigentes 2026: no verificadas. DEBIN: el BCRA lo ajustó (nota de Cronista 2024, no verificada en detalle). Para una cooperativa: la vía práctica es contratar a un PSP/banco que ya esté conectado, no conectarse directo.

**E3. Productos en UVA hoy.** **[M]** Plazos fijos UVA (mínimo 90 días, ajuste por CER) en bancos; préstamos hipotecarios y prendarios UVA; algunas cooperativas de crédito y bancos cooperativos ofrecen líneas ajustadas. **No verifiqué condiciones vigentes en 2026 ni quién las ofrece.** La cadencia y el piso de 90 días están sujetos a norma del BCRA que pudo cambiar.

## F. Identidad y cumplimiento

- **Validación de identidad:** RENAPER ofrece validación de DNI y biometría facial a entidades habilitadas (convenio) **[M]**; proveedores privados (Mati/Truora/Veriff, Nosis, etc.) revenden validación con costo por consulta **[M, sin precios]**. Mi Argentina y Validar como alternativas **[M]**. No verifiqué requisitos de acceso.
- **UIF:** cooperativas y mutuales son sujetos obligados según su actividad (art. 20, Ley 25.246); el marco es la Res. UIF 99/2023 y el INAES aprobó un sistema de cumplimiento en la Res. 1567/2026, con presentación inicial el 1/12/2026 **[V, secundaria]** https://www.cronista.com/economia-politica/cooperativas-y-mutuales-bajo-la-lupa-cuales-deben-declararse-como-sujetos-obligados-ante-la-uif/ y https://www.consejosalta.org.ar/wp-content/uploads/INAES-1567.pdf. Proveedores de pago: Ley 27.739 y Res. UIF 200/2024 **[V, secundaria]** https://consejo.org.ar/storage/attachments/Resolución UIF 200-2024 vf.pdf-8mPGqT3eSM.pdf. Requiere oficial de cumplimiento titular y suplente, matriz de riesgo, reporte de operaciones sospechosas **[M]**.
- **Herramientas de cumplimiento:** screening de listas (PEP, sanciones) y monitoreo transaccional; hay opciones comerciales y algún motor de código abierto **[M, sin nombres verificados]**.

## G. Gobierno y deliberación

- **Sorteo estratificado:** el algoritmo de Flanigan y otros (Nature, 2021) está en código abierto y se ofrece gratis en Panelot; se usó en más de 40 asambleas **[V]** https://www.cmu.edu/news/stories/archives/2021/august/citizens-assembly-algorithm.html. La biblioteca de Python `sortition-algorithms` implementa maximin, leximin y nash; leximin requiere Gurobi (licencia comercial o académica) **[V]** https://pypi.org/project/sortition-algorithms/ . Organizaciones: Sortition Foundation (Reino Unido), New Democracy (Australia), Fundación Ciudadanía Inteligente **[M]**; no verifiqué quién opera en Argentina. Trampa menor: el sorteo estratificado necesita un padrón de donde sortear; en Argentina el padrón electoral tiene restricciones de uso **[M]**.
- **Plataformas:** Pol.is (organización sin fines de lucro, código abierto, usado en Taiwán/vTaiwan) **[V parcial]** https://compdemocracy.org/polis/book/introduction/; licencia no confirmada. Decidim (software libre de participación, AGPL **[M]**, originado en Barcelona, usado por ayuntamientos y la Comisión Europea) **[M]**. Hay uso de Decidim en ciudades argentinas **[M]**, sin verificar.
- **Asambleas sobre reglas económicas:** el caso irlandés (aborto, no económico) y las asambleas de clima en Francia y Reino Unido son los grandes precedentes; sobre reglas monetarias o fiscales ningún caso directo verificado. Marcar como vacío.

## H. Simulación y análisis

- Modelos basados en agentes: Mesa (Python, Apache 2.0), NetLogo, Agents.jl **[M]**. Stock-flujo consistentes (SFC): paquete R `PKSFC`, y Python con `pysfc`/Godley-Lavoie en notebooks **[M, no verificado]**. Para redes de crédito mutuo, hay que escribir el modelo; la literatura de Sardex tiene métricas de red **[M]**.
- **Datos argentinos:** API de Series de Tiempo de datos.gob.ar **[V]** https://www.datos.gob.ar/apis y código en https://github.com/datosgobar/series-tiempo-ar-api (licencia no confirmada); un tercero dice que tiene tope de 20 series por consulta **[V débil]** https://apify.com/synthetic.ia/argentina-economic-data. La API de estadísticas del BCRA: versiones cambiaron según el mismo tercero **[V débil]**; no confirmé las rutas. Límite: dependencia de organismos públicos, que ya cambiaron endpoints sin aviso.

## I. Contratos y forma jurídica

- **Contratos indexados:** en Chile, la UF es de uso corriente en arriendos, hipotecas y seguros, regulada por el Banco Central (https://si3.bcentral.cl) **[V parcial]**. En Argentina: alquileres con índice (el DNU de 2023 desreguló el índice; hoy se pacta libremente **[M]**), y UVA/CER en préstamos. Modelos de contrato tipo: no ubiqué un repositorio libre **[sin dato]**. Hace falta consulta legal sobre si una «canasta» privada puede usarse como cláusula de ajuste: el Código Civil y Comercial admite cláusulas de actualización pero la Ley de Convertibilidad y normas sobre indexación han limitado la indexación **[M, riesgo legal real, no verificado]**.
- **INAES:** constitución en línea, por TAD o mesa de entradas, trámite gratuito **[V]** https://www.argentina.gob.ar/inaes/constitucion-de-cooperativas. La Res. 1060/2026 (Boletín Oficial, 26/5/2026) actualiza requisitos con foco en identificación tributaria, prevención de lavado y cooperativas de trabajo **[V, secundaria]** https://contadoresenred.com/inaes-nuevos-controles-y-requisitos-en-la-constitucion-de-cooperativas-y-mutuales/. Mínimo de asociados: 10 (6 en trabajo) según un documento previo a la resolución **[M]**. **Plazos de resolución: no encontré dato oficial; en la práctica suele ser de meses [M].** Crédito: una cooperativa de crédito exige además autorización específica; una mutual con ayuda económica exige reglamento aprobado; los servicios de crédito se rigen por normativa propia del INAES **[V parcial]**. La captación de ahorro del público es actividad bancaria: cooperativas y mutuales no pueden captar depósitos de terceros como un banco **[M, clave: confirmar con abogado]**.

## J. Comunicación y adopción

**[M]** Chile difundió la UF por el Banco Central, el SII y medios, con tablas y calculadoras; los precios dobles (peso/UF) en inmobiliarias y la costumbre legal sostuvieron la adopción durante cuatro décadas. La URV de Brasil (1994) se publicó diariamente por el Banco Central y la prensa, y los comercios mostraron precios duales; la unidad de cuenta funcionó porque el gobierno la respaldaba y el real la reemplazó. Lección: la unidad de cuenta se adopta cuando todos ya la miran antes de que sea dinero. Herramientas simples que sirven: tabla de conversión diaria, widget embebible, API pública, precios dobles en un conjunto de comercios aliados. Las fuentes de Chile apuntan a calculadoras privadas (https://finclaro.cl/uf-hoy **[V]** que existen). No verifiqué datos sobre Brasil.

---

## Tabla maestra

| Herramienta | Estado | Esfuerzo | Depende de |
|---|---|---|---|
| SEPA / datos.gob.ar | Existe; hay que verificar vigencia y adaptar | Chico | Que el Estado siga publicando |
| Scraping de precios online | Adaptar | Medio | Términos de uso de los sitios |
| OCR de tickets | Adaptar | Medio | Consentimiento, convenios |
| QR ARCA (validar compra) | Sirve parcial: solo totales | Chico | Especificación vigente |
| Índice de la canasta propio (GEKS/encadenado) | Construir | Grande | Datos de precios pagados |
| Publicación diaria con regla de interpolación tipo UF | Construir, modelo claro | Chico | Decisión metodológica |
| Series INDEC/CABA/BCRA vía API | Sirve tal cual | Chico | APIs públicas |
| Fineract como núcleo | Adaptar | Grande | Equipo Java, unidad indexada |
| Libro mayor propio (TigerBeetle/Formance) | Adaptar | Medio | Equipo técnico |
| Balance en tiempo real | Construir | Medio | Libro mayor |
| Cyclos / Komunitin | Adaptar | Medio | Licencia vigente, topes |
| Compensación y garantía + facturación ARCA | Construir | Grande | Marco legal |
| PSP como servicio + CVU + QR | Existe, hay que contratar | Medio | Autorización BCRA, banco patrocinante |
| Validación de identidad | Existe | Chico | Convenio, costo por consulta |
| Programa UIF/INAES | Existe, hay que cumplir | Medio | Oficial de cumplimiento |
| Estatutos INAES | Existe | Chico a medio | Trámite, asesor |
| Sorteo estratificado | Sirve tal cual | Chico | Padrón |
| Decidim / Pol.is | Sirve tal cual | Chico | Hosting |
| Simulación (Mesa, SFC) | Adaptar | Medio | Datos |
| Contratos indexados a la canasta | Construir | Medio | Dictamen jurídico |
| Pagos con cualquier activo al valor del día | Construir | Grande | Autorización, cotizaciones |

## Las 10 imprescindibles para empezar
1. Descarga y prueba del dataset SEPA.
2. Series de INDEC, CABA y BCRA por API como contraste.
3. Metodología de cálculo de la canasta (regla tipo UF, publicada).
4. Un tablero y una API pública con el valor diario.
5. Persona jurídica: cooperativa o mutual constituida ante el INAES.
6. Dictamen jurídico sobre indexación y captación de ahorro.
7. Libro mayor de partida doble.
8. Cuenta con CVU vía PSP/banco, previa lectura de las Com. A 8432 y A 8482.
9. Validación de identidad y programa UIF con oficial de cumplimiento.
10. Un panel sorteado con algoritmo abierto y su reglamento.

## Las 5 trampas
1. **El QR de ARCA no trae ítems.** Sirve para validar una compra y su importe, no para medir precios.
2. **SEPA es un tubo estatal:** precios de góndola informados, sin garantía de continuidad, y mide grandes cadenas, no el gasto real.
3. **CER/UVA no prueban un índice propio.** Heredan el rezago y la base del IPC del INDEC; si la metodología cambia, se mueve el suelo.
4. **Los PSP pueden quedar detrás de una autorización:** la declaración jurada impide operar hasta que el BCRA lo notifique, y los saldos deben rendir al cliente. Es una dependencia regulatoria, no solo técnica.
5. **Cyclos, Fineract y Credit Commons parecen resolver «cuentas en unidad indexada» y no lo hacen:** ninguno trae indexación diaria, topes de crédito según la regla propia, fondo de garantía ni facturación electrónica argentina. Además, el algoritmo leximin necesita Gurobi, que es comercial.

*Notas de método:* las cifras de costo no están verificadas. Ningún texto normativo se leyó completo; las citas de la A 8432, A 8482, Res. INAES 1060 y 1567 vienen de resúmenes.
