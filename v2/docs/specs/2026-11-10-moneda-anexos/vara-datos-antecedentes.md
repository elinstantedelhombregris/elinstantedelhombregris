# Unidad de cuenta atada al gasto nominal por persona: datos disponibles y antecedentes

Fecha: 10/11/2026. Herramienta de búsqueda web disponible y usada (una docena de búsquedas y una lectura de página). Casi todo lo que sigue se apoya en resúmenes de resultados de búsqueda, no en la lectura completa de los documentos primarios. Etiquetas: **[V]** verificado en el resultado de búsqueda o en la página leída, con URL; **[S]** fuente secundaria (prensa, blog, repositorio de terceros); **[M]** no verificado, de memoria. Ninguna cifra de este informe es inventada; donde no tengo cifra, lo digo.

---

## PARTE A. DATOS EN LA ARGENTINA

### A1. Pagos electrónicos
- El BCRA publica el «Informe (Mensual) de Pagos Minoristas» **[V]**: https://www.bcra.gob.ar/publicaciones/informe-de-pagos-minoristas-marzo-de-2026/ (el más reciente que apareció en la búsqueda fue marzo de 2026; también hay informes anuales, p. ej. https://bcra.gob.ar/Pdfs/PublicacionesEstadisticas/Informe_Pagos_Minoristas_Anual_2024.pdf). Es mensual, en PDF, con series descargables mediante un enlace dentro del informe (el informe anual 2022 lo dice) **[V]**.
- Contenido verificado: pagos con transferencia (PCT) iniciados con QR (en marzo de 2026, 99,6 millones de pagos por $2,3 billones) y distribución de tarjetas de crédito por modalidad (en un pago: 90,7% de operaciones y 73,8% de montos, noviembre 2025) **[V]**. Que además incluya débito, prepagas, cheques electrónicos y débitos directos: **[M]**, no lo leí.
- Rezago: no pude medirlo con la búsqueda. Un informe de marzo de 2026 aparecía como el último disponible, lo que sugiere un rezago de semanas **[S, inferencia mía]**.
- Cámaras compensadoras y redes privadas (COELSA, Prisma/Banelco/Link, Payway, Visa, Mastercard, billeteras): hay índices privados trimestrales de Prisma y Payway **[S]** (https://www.iproup.com/finanzas/48957-tendencias-de-consumo-el-uso-de-tarjetas-de-credito-y-qr-se-dispara-en-argentina-indice-payway). No encontré ningún dato SEMANAL ni DIARIO de montos operados publicado de forma abierta. Que COELSA o el BCRA los tengan internamente es **[M]**, plausible pero no verificado.
- Conclusión A1: datos de pagos con granularidad diaria existen dentro de las cámaras y del BCRA (**[M]**), pero lo público es mensual. Un valor semanal con pagos requeriría un convenio de datos con quien los controla (el BCRA, que regula y supervisa el sistema, y los operadores privados).

### A2. Dinero
- El BCRA publica base monetaria y pasivos monetarios con valores diarios desde 2003 en el archivo Series.xlsm, y el catálogo de datos ofrece API, TXT y XLS, frecuencia diaria y mensual **[V]**: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/Metodologia_Series.pdf y https://www.bcra.gob.ar/catalogo_de_datos/reservas-internacionales-del-bcra-y-base-monetaria/. API oficial en api.bcra.gob.ar (https://www.bcra.gob.ar/en/central-bank-api-catalog) **[V]** como catálogo; el id exacto de «billetes y monedas en poder del público» no lo pude confirmar. Si requiere autenticación: fuentes contradictorias **[S]**.
- Rezago: los saldos coinciden con la comunicación «C» diaria, por lo que el rezago de base monetaria es de días **[V, inferencia]**. Depósitos a la vista diarios: **[M]**.
- Velocidad de circulación y proporción del gasto en efectivo: **no encontré** estimaciones oficiales ni académicas en la búsqueda. **[M]**: existen estimaciones del BCRA/ECONVIDA y de consultoras sobre uso de efectivo; no las verifiqué. Nota clave: la demanda de dinero argentina es muy inestable (inflación, cepo), por lo que M·V no sirve como atajo al gasto.

### A3. Recaudación
- Impuesto a los créditos y débitos: alícuotas generales cerca de 0,6% (débito y crédito 0,6% cada uno) según memoria; un blog **[S]** dice 0,5% y 0,25%, que contradice mi memoria: **no verificado, alícuota actual incierta**. Hubo exenciones nuevas por el Decreto 475/2026, reglamentado por la RG 5869/2026 (BO 29/06/2026, efectos desde 18/06/2026) **[S]**: https://www.cronista.com/economia-politica/arca-reglamento-las-nuevas-exenciones-al-impuesto-a-los-creditos-y-debitos-a-quienes-beneficia/ y https://www.consejosalta.org.ar/wp-content/uploads/arca-5869.pdf. Monotributistas exentos y pago a cuenta de Ganancias del 33% para otros **[S]**. Conclusión **[V]** de la pregunta: la base del impuesto cambia por exenciones y registros; por lo tanto su recaudación sigue mal el valor de las transacciones sin ajustar por cada cambio normativo (historia completa de cambios de alícuota en diez años: **[M]**, no verificada).
- IVA y recaudación general: ARCA publica la recaudación mensual (**[M]**: la publica los primeros días del mes siguiente; el sitio no apareció con datos en la búsqueda). Ingresos brutos provinciales: publicados por cada provincia con rezago distinto **[M]**.
- Coparticipación: la DNAP (Ministerio de Economía) es la fuente de las transferencias automáticas, que se reparten «a diario» según Chequeado **[S]** (https://chequeado.com/?p=103601); IARAF y consultoras publican resúmenes mensuales (ejemplo: https://estacionline.com/wp-content/uploads/2026/06/iaraf-coparticipacion-mayo-2026.pdf **[S]**). No pude confirmar que el detalle diario sea público ni su formato. Esa serie diaria es probablemente la mejor aproximación semanal a la recaudación de IVA, Ganancias y créditos y débitos, pero es un flujo de recaudación (no de gasto), con rezago por calendarios de vencimientos y efecto de regímenes de retención.

### A4. Cuentas nacionales
- EMAE mensual (INDEC): indicador provisorio, a precios constantes de 2004; rezago de unos 50-60 días **[S/M]**; «rezago de 84 días» se cita para el PIB trimestral **[S]**: https://www.cronista.com/economia-politica/miden-el-pbi-la-incertidumbre-economica-y-los-precios-en-tiempo-real-cuanto-crece-la-actividad/. INDEC advierte que el EMAE es «parcial, provisoria» y con fuentes distintas del PIB trimestral **[S]**. Se revisa **[V]**.
- PIB a precios corrientes, consumo privado, masa salarial: trimestrales, con revisiones **[M]**, no verificado. Índice de salarios INDEC mensual **[M]**; RIPTE (Secretaría de Trabajo, basado en SIPA) mensual **[M]**. No encontré ningún indicador mensual de gasto nominal oficial; el EMAE es de volumen real.
- Cambio de base: en 2014 el PIB se rebasó a 2004 y se dejó de publicar la serie base 1993 **[S]** (ver B1).

### A5. Ventas
Encuestas de supermercados, mayoristas y centros de compras de INDEC: mensuales **[M]**, con rezago de más de un mes; no verifiqué. Facturación electrónica: **[M]** no hay agregado público que conozca; ARCA lo tiene a nivel de comprobante (dato de máxima granularidad, controlado por el Estado).

### A6. Población
Proyecciones de INDEC por año/quinquenio, basadas en el censo 2022 **[M]**: no verificado. Sirve como divisor, anual y suavizado; aporta poco ruido semanal.

### A7. Indicadores privados
Prisma Medios de Pago (trimestral), Payway (trimestral), Epyca, Kantar **[S]** (enlaces arriba y https://www.kantar.com/latin-america/inspiracion/consumo-masivo/medios-de-pago-argentina). No hay semanal público.

### A8. Internacional
- Banco de Inglaterra: índice experimental de gasto en tarjetas basado en pagos CHAPS de adquirentes a unas 1.300 empresas, expresado como índice semanal respecto del promedio jun-dic 2023; el original se suspendió en mayo de 2024 por volatilidad inesperada y se relanzó en noviembre de 2024, no comparable con el anterior **[V]**: https://www.bankofengland.co.uk/payments/chaps-faster-indicator. La ONS usa además datos de tarjetas de Revolut, que cubren solo a sus clientes **[V]**: https://www.ons.gov.uk/economy/economicoutputandproductivity/output/methodologies/usingrevolutcardholderdatatoderiverealtimeindicatorsofconsumerspendingqmi. Ambos son «experimentales», no representativos del consumo total.
- Cómo corrigen los cambios de hábito de pago: no lo encontré. Los indicadores del Reino Unido se expresan como índices relativos y no corrigen explícitamente por la sustitución efectivo-tarjeta según lo que leí. Otras oficinas (Statistics Canada, Estados Unidos, Francia, España, Alemania): **[M]**, no verificado.

### Tabla de cierre de la parte A

| Fuente | Frecuencia | Rezago | Quién la controla | Para valor semanal |
|---|---|---|---|---|
| Informe de pagos minoristas (BCRA) | mensual | semanas (inferido) | BCRA (Estado) | No (muy lento y agregado) |
| Pagos diarios en cámaras y redes (COELSA, Prisma, etc.) | diaria (interna, M) | días | privados + BCRA | Sí, pero hoy no es público |
| Base monetaria / pasivos (BCRA) | diaria | días | BCRA | No como gasto (sin mapeo estable a gasto) |
| Coparticipación diaria (DNAP) | diaria (S) | días | Min. Economía | Parcial: proxy de recaudación, no de gasto |
| IVA / créditos y débitos (ARCA) | mensual | semanas | ARCA | No |
| EMAE | mensual | ~2 meses, revisable | INDEC | No (real, no nominal) |
| PIB corriente, consumo, salarios | trimestral/mensual | 2-3 meses | INDEC, Trabajo | No |
| Facturación electrónica | por comprobante | días | ARCA | Sí técnicamente, sin acceso público |
| Índices privados (Prisma, Payway) | trimestral | semanas | privados | No |
| Proyecciones de población | anual | — | INDEC | Sí, como divisor |

**Juicio.** El mejor rezago alcanzable con datos hoy públicos es de aproximadamente un mes (informes del BCRA) para una medida de pagos; un valor semanal solo se logra con un dato no público. Con convenios (pagos electrónicos agregados y facturación) el rezago plausible es de 1-2 semanas, con revisión posterior; esto es una inferencia mía, no un hecho verificado. La independencia del Estado es baja: el BCRA, ARCA, INDEC y la DNAP son todos organismos estatales y el INDEC ya vivió la manipulación de cifras (la sentencia de Londres sobre el cupón PIB giró en torno al cambio de base, aunque el juez no encontró mala fe **[S]**). Los privados (Prisma, Payway, COELSA) dependen del BCRA como regulador. Además, solo un 70-80% del gasto pasa por medios rastreables (cifra no verificada, **[M]**), y el efectivo y la informalidad quedan fuera, con sesgo cambiante.

---

## PARTE B. ANTECEDENTES Y LITERATURA

### B1. Cupón PIB argentino (2005 y 2010)
- Diseño: valores atados al PIB emitidos en los canjes de 2005 y 2010; pagaban un cupón si el PIB real superaba una senda y crecía por encima de un umbral (3% a 3,22% según el año) **[S]** (https://www.39essex.com/?p=22779 y los textos arriba citados). Pagos realizados: hubo pagos en años en que se cumplía el umbral (2006-2012 aprox.) **[M]**, no verificado.
- Cambio de base de 2014: en 2014, a pedido del FMI según un resumen, se rebasó el PIB a 2004; con eso el crecimiento 2013 resultó 2,92%, menos que el umbral de 3,22% que habría activado el pago de 2013, y se dejó de publicar la serie base 1993 **[S]**. Un resumen menciona 1,26% como figura distinta; las fuentes difieren **[S]**.
- Juicio en Londres (Palladian Partners v. República Argentina): la High Court falló en abril de 2023 a favor de los tenedores; el juez dijo que el caso dependía del texto de los términos y condiciones y no declaró mala fe; unos €1.300 millones (US$1.500 millones) más intereses desde diciembre de 2014 **[V]** (https://www.batimes.com.ar/news/amp/economy/argentina-loses-us15-billion-uk-case-over-gdp-linked-bonds.phtml). La Corte de Apelaciones rechazó la apelación. La Corte Suprema del Reino Unido negó permiso para apelar (nota del 18/10/2024, decisión probablemente del 14/10/2024); monto citado US$1.750 millones; no se informaba pago; los acreedores ya reclamaron los US$337 millones depositados como garantía **[V]**: https://buenosairesherald.com/politics/judiciary/gdp-coupon-case-argentina-must-pay-us1-75-billion-uk-supreme-court-rules. Estado actual de pago o enforcement en 2026: **no verificado**.
- Juicio en Nueva York: la jueza Preska desestimó las demandas en abril de 2024 (no eran «capital o interés» a los fines de la cláusula que habilita demandar) **[V]**: https://www.bloomberg.com/news/articles/2024-04-01/argentina-defeats-hedge-fund-suits-over-gdp-linked-securities. La Segunda Circuito confirmó el 16/7/2025 en orden sumaria no publicada **[V]** (https://news.bloomberglaw.com/litigation/hedge-funds-lose-appeal-over-argentine-gdp-linked-securities). Hubo una demanda renovada (Aurelius y otros, unos US$1.300 millones), cuyo estado actual no pude verificar **[S]**.
- Lección: el activo atado a una serie oficial que controla el emisor fue litigado durante una década por cambio de base; los cambios de base y de metodología son el riesgo principal.

### B2. Uruguay: Unidad Reajustable (UR) y Unidad Previsional (UP)
- La UR se creó por el artículo 38 de la ley 13.728 (Plan Nacional de Viviendas), publicada el 27/12/1968, con valor inicial $1.000 a partir del 1/9/1968, ajustada según el Índice Medio de Salarios (art. 39) **[V]**: https://impo.com.uy/bases/leyes/13728-1968/39. (Un sitio comercial dice 1976 por el decreto-ley 14.500; el texto de la ley contradice eso.)
- Uso: vivienda (cuotas hipotecarias), alquileres, honorarios y multas **[M]**. Experiencia de los créditos hipotecarios en UR: **no verificado** (de memoria: en Uruguay los créditos en UR se consideran protegidos de shocks de precios porque siguen salarios, pero el reajuste por salarios fue mayor que la inflación en períodos de recuperación real).
- UP: la INE la describe como unidad diaria que acumula la variación mensual del Índice Medio de Salarios nominal **[V]**: https://www.gub.uy/instituto-nacional-estadistica/comunicacion/publicaciones/metodologia-unidad-previsional-up. Fecha de creación e instrumento legal: **no verificados**.
- Lección clave: se puede atar una unidad a un salario medio con producción por un organismo estadístico; el rezago es de uno o dos meses y se interpola con valor diario. Un índice con corrección de componentes ayuda.

### B3. Otras unidades atadas a salarios o ingresos
Todo **[M]** salvo lo indicado. Unidades basadas en el salario mínimo (Brasil, Colombia, México, Chile) usadas como referencia de multas y prestaciones. México desindexó el salario mínimo con la UMA (Unidad de Medida y Actualización) a partir de 2016 **[M]** (la búsqueda no la cubrió): razón de la reforma, evitar que subir el mínimo encareciera multas y créditos. Chile tiene la UF (precios) y la UTM; Colombia usa UVR (precios) tras la UPAC (ver B5) **[V]**. Lección: las referencias atadas a un salario creado por política se abandonan cuando la política necesita moverlo; una unidad atada a una estadística no controlable por política tiene más futuro.

### B4. Indexación salarial automática
Todo **[M]**, no verificado en esta ronda: escala móvil italiana (1975-1992), Brasil antes de 1994 (reajustes por inflación pasada, con efecto inercial que alimentó la hiperinflación), Israel hasta mediados de los 80, Chile (indexación a inflación pasada hasta fines de los 70/80), Bélgica y Luxemburgo hoy (indexación del salario al IPC). Hasta donde sé, ninguna indexó a algo distinto de los precios (o a salarios de referencia); el único cercano es Uruguay con la UR (salarios, no precios) **[V]**. Lección: la indexación salarial retroactiva a precios genera inercia; una indexación al ingreso nominal sería procíclica con el gasto y puede crear un círculo salarios-gasto.

### B5. Préstamos indexados con crisis de deudores
- Islandia: hasta 2008, 70% de los préstamos a hogares estaban indexados (a IPC o a monedas); tras la crisis, las cuotas se dispararon; en junio de 2010 la Corte Suprema declaró ilegales los préstamos indexados a divisas; los atados al IPC se aliviaron con un plan de reducción de principal aprobado en 2014 y ejecutado en 2015; la deuda de hogares pasó de más de 120% del PIB en 2009 a menos de 80% en 2017 **[S]** (https://www.norges-bank.no/contentassets/72cacc3867174fe7b43182f1d324a4c9/hauksson_central_bank_of_iceland_household_debt_24_03_2015.pdf y https://www.calculatedriskblog.com/2010/06/iceland-court-rules-foreign-currency.html).
- Colombia: la UPAC fue declarada inexequible por la sentencia C-700 del 16/9/1999 y se reemplazó con la UVR (atada solo al IPC) por la ley 546 de 1999, con equivalencia 1 UPAC = 160,7750 UVR al 31/12/1999 **[V]** (https://www.superfinanciera.gov.co/publicaciones/15629/). Antes, la C-383 de mayo de 1999 dijo que la UPAC no podía depender de la DTF **[V, resumen]**. Lección: una unidad cuyo valor se ata a tasas de interés de mercado y no a un índice exógeno terminó en tribunales.
- Argentina 2016-2019 (créditos UVA): el principal se ajustaba por inflación (CER) con tasa real baja; tras 2018 las cuotas subieron mucho más rápido que los sueldos; hubo litigios y debate político; una propuesta fue indexar por salarios y limitar la cuota al 30% del ingreso **[S]** (https://www.redalyc.org/journal/3692/369278791003/369278791003.pdf y https://www.tiempoar.com.ar/ta_article/diputados-avanza-en-el-debate-por-la-situacion-de-los-creditos-uva/). El atraso fue bajo según una nota **[S]**, con tensión grave en la relación cuota-ingreso. Lección central: una indexación a precios traslada el riesgo de un shock real al deudor; la indexación al ingreso tiende a evitarlo. Esto es precisamente el argumento a favor de la unidad propuesta.

### B6. Bonos atados al producto en otros países y organismos
Costa Rica, Bulgaria y Bosnia en los años 80-90 y luego Argentina, Grecia y Ucrania usaron warrants atados al PIB en reestructuraciones; en Bulgaria la serie de PIB usada se discontinuó **[S]** (https://desapublications.un.org/file/159/download). Grecia limitó los pagos; el diseño de Ucrania solo tiene tope hasta 2025 (1% del PIB nominal) y no después hasta 2040 **[S]**. El FMI presentó un informe en 2017 sobre deuda contingente, comparando «floaters» y «linkers» **[S]**. Resultado: poca liquidez, pagos pequeños y disputas de medición, siempre sobre PIB **real o nominal oficial**, nunca sobre una serie de alta frecuencia.

### B7. Propuestas académicas
- Robert Shiller, «Macro Markets» (1993 en su libro y artículos; «Trills», reclamos perpetuos sobre una fracción del PIB) **[S]**. Argumento: completar mercados y compartir riesgo macro. Crítica: PIB se mide tarde, se revisa y lo produce el Estado (riesgo moral y de medición); falta de demanda.
- Kevin Sheedy, «Debt and Incomplete Financial Markets: A Case for Nominal GDP Targeting» (Brookings Papers on Economic Activity, primavera 2014) **[V]**: https://www.brookings.edu/wp-content/uploads/2014/03/2014a_Sheedy.pdf. Argumento: con deuda nominal fija, un objetivo de PIB nominal estabiliza la relación deuda-ingreso y reparte riesgo entre deudores y acreedores. Crítica (**[M]**): requiere credibilidad del banco central y medición confiable del PIB nominal.
- Evan Koenig (Dallas Fed): propuso metas de ingreso nominal por razones de estabilidad macroeconómica **[M]**, no verificado.
- Martin Weitzman, «The Share Economy» (1984): salarios atados a ingresos de la empresa para amortiguar el desempleo **[M]**. Crítica clásica (**[M]**): el trabajador individual prefiere un salario fijo y una empresa que paga por participación no tiene incentivo a limitar el empleo adicional (problema de incentivos y de riesgo para el trabajador).
- Contratos salariales indexados al ingreso nominal: no encontré a nadie que los haya implementado en la búsqueda; **no verificado**.

### B8. Rigidez salarial nominal a la baja
Hay evidencia consistente de rigidez a la baja del salario nominal: Estados Unidos (Cleveland Fed, https://www.clevelandfed.org/publications/working-paper/2016/wp-1602-downward-nominal-wage-rigidity), Reino Unido con datos de planilla (menos ajustes de lo pensado), Alemania y paneles de EE. UU. con menos recortes nominales y más congelamientos **[V, resúmenes]**. Elsby plantea que la rigidez a la baja también comprime los aumentos **[V, resumen]**. Rebajas generales y empleo: no lo cubrí; **no verificado**. Importa porque una unidad atada al gasto nominal por persona bajaría de valor nominal en una recesión (gasto nominal cae), y esa baja se choca con la rigidez a la baja: los contratos denominados en esa unidad transmitirían la baja a salarios y alquileres, lo que sería una ventaja para el empleo pero un riesgo político y distributivo.

### Tabla de cierre de la parte B

| Antecedente | Qué enseña para una unidad atada al gasto nominal por persona |
|---|---|
| Cupón PIB argentino y juicios | La serie que define el pago no puede controlarla el emisor; el cambio de base se litiga por una década |
| UR/UP de Uruguay | Una unidad atada a un índice salarial funciona 50+ años con valor diario y rezago de 1-2 meses |
| UPAC y UVR de Colombia | Atar la unidad a tasas de mercado terminó en tribunales; un índice exógeno sobrevive |
| UVA argentina 2016-19 | Indexar al precio y no al ingreso carga el riesgo al deudor; la unidad propuesta lo invierte |
| Islandia | Los préstamos indexados con shock real exigen alivio político posterior |
| Warrants de Grecia/Ucrania/Bulgaria | Los instrumentos atados al producto tienen pagos pequeños, topes y problemas de medición |
| Shiller / Sheedy | Hay fundamento teórico para repartir riesgo según ingreso nominal, con supuestos de medición |
| Weitzman | Atar salarios al ingreso tiene problemas de incentivos y de riesgo para el trabajador |
| Rigidez nominal a la baja | La baja nominal de la unidad en recesión choca con contratos y hábitos |

### Las cinco lecciones más firmes
1. La serie de referencia no puede estar en manos de una parte del contrato; el caso del cupón PIB es la advertencia directa (Londres, ~US$1.500-1.750 millones, **[V]**).
2. El valor de la unidad debe definirse con reglas de revisión y de cambio de base escritas de antemano (idem; también la nota de INDEC sobre el EMAE).
3. Hay precedente de más de cincuenta años de una unidad atada a un índice salarial con valor diario (Uruguay, **[V]**), lo que confirma factibilidad práctica, no su efecto con gasto nominal.
4. Una unidad que sigue ingresos reparte mejor el riesgo que una que sigue precios (UVA 2016-19, Islandia, Sheedy), pero la caída nominal en una recesión choca con la rigidez salarial a la baja.
5. Con datos públicos de hoy, un valor semanal no es verificable por terceros: lo más público es mensual, y lo diario es interno de organismos o empresas.

### Qué no pude verificar
Rezago exacto de cada publicación; si la DNAP publica coparticipación diaria con detalle; la alícuota actual del impuesto a los créditos y débitos y su historial; velocidad de circulación y uso de efectivo; la historia de pagos del cupón PIB; la experiencia hipotecaria uruguaya; fecha de creación de la UP; B3 y B4 enteros; Koenig, Weitzman y el efecto de las rebajas salariales; la corrección por hábitos de pago fuera del Reino Unido; estado actual de pago en Londres y de la demanda renovada en Nueva York.
