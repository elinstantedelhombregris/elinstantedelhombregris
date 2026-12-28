# Fuentes oficiales para un tablero macro reproducible (verificado el 10/11/2026)

Marcas: [V] consulté el endpoint/archivo y respondió; [P] lo describe una página oficial pero no lo bajé; [S] solo fuentes secundarias; [?] indeterminado.
Nota de método: las pruebas con curl se hicieron sin credenciales; no bajé binarios grandes (solo cabeceras y un PDF de 130 KB).

## 1. INDEC: IPC nacional

**API de series (datos.gob.ar)** [V]. Sin token, CORS abierto. Base: `https://apis.datos.gob.ar/series/api/series/`. Ejemplo que funcionó:

`https://apis.datos.gob.ar/series/api/series/?ids=148.3_INIVELNAL_DICI_M_26,148.3_INUCLEONAL_DICI_M_19,148.3_IREGULANAL_DICI_M_22,148.3_IESTACINAL_DICI_M_25&last=3&format=csv`

| Serie | ID | Último dato en la API |
|---|---|---|
| Nivel general | 148.3_INIVELNAL_DICI_M_26 | ago-2026: 12276,766 |
| Núcleo | 148.3_INUCLEONAL_DICI_M_19 | ago-2026: 12445,7973 |
| Regulados | 148.3_IREGULANAL_DICI_M_22 | ago-2026: 12935,9719 |
| Estacionales | 148.3_IESTACINAL_DICI_M_25 | ago-2026: 10092,3502 |

- Se publican como **números índice** (base dic-2016=100), no solo variaciones. También hay regiones (ej. `148.3_IESTACIUYO_DICI_M_21`, Cuyo). El CSV completo está en `infra.datos.gob.ar/catalog/sspm/dataset/145/distribution/145.9/download/indice-precios-al-consumidor-apertura-por-categorias-base-diciembre-2016-mensual.csv` [V, por el metadato]. Buscador: `/series/api/search/?q=...`.
- **Rezago de la API:** INDEC publicó septiembre el 13/10/2026 (1,9% mensual; núcleo 1,7%, regulados 2,3%, estacionales 2,9%, según prensa [S]), pero el 10/11 la API todavía termina en agosto. Para un tablero conviene leer también las planillas de INDEC. No pude abrir su página de calendario (el HTML devolvió solo menú); fuentes secundarias: publicación mensual a mediados de mes, rezago típico ~2 semanas [S].
- **Ponderación de Regulados:** no la pude confirmar contra INDEC. Un informe de la Bolsa de Comercio de Rosario da regulados 19,4%, estacionales 10,8%, núcleo 69,9% sobre la canasta total, sin fecha ni base clara [S]. Hay que verificarlo en la metodología INDEC N.º 32 (IPC base dic-2016) antes de citarlo.
- **Encuesta de la canasta vigente:** ENGHo 2004/05 [S, coherente en todas las fuentes].
- **Actualización a ENGHo 2017/18:** INDEC la anunció el 14/10/2025 para regir desde enero/febrero 2026; tras la salida del director del INDEC, el Gobierno la **postergó** (nota del 5/2/2026) sin fecha; el dato de enero y los siguientes siguen con la canasta 2004/05; Economía evalúa una nueva encuesta de gastos [S]. No encontré noticia de octubre–noviembre 2026 que cambie eso. Hay un «IPC actualizado» académico (UTDT) con ponderadores 2017/18, no oficial [S].
- **Revisiones:** el IPC no se revisa; no hallé política escrita [?].
- **Términos:** datos.gob.ar, CC-BY 4.0 [P].

## 2. IPCBA y otros índices provinciales

| Índice | Acceso | Último dato | Marca |
|---|---|---|---|
| CABA (IDECBA) | API de series `193.2_NIVEL_GENERAL_2021_0_13_2` (base 2021=100; nivel 2644,33 en sep-2026); CSV `infra.datos.gob.ar/catalog/sspm/dataset/193/distribution/193.2/download/indice-precios-consumidor-caba-2021-100.csv`. Hay aperturas, ej. estacionales `193.2_ESTACIONALLES_2021_0_12_84` | sep-2026 (más fresco que el nacional en la API) | [V] |
| Mendoza | `195.1_NIVEL_GENERAL_0_0_13` | jul-2026 | [P] (listado, no consulté valores) |
| Neuquén | `196.1_NIVEL_GENERAL_2014_0_13` | ene-2026 (desactualizado) | [P] |
| Córdoba, Santa Fe | No aparecen en la API de series; no pude verificar los sitios de sus institutos | | [?] |

Rezago CABA: ~2 semanas [S]. El sitio estadisticaciudad.gob.ar redirige (301); no inspeccioné licencia.

## 3. BCRA

**(a) API de estadísticas** [V]. Versión vigente **v4.0**; la v3.0 devuelve HTTP 410 «deprecado». Sin token en lectura.
- Listado de variables: `GET https://api.bcra.gob.ar/estadisticas/v4.0/monetarias` (1.610 variables; `?limit=` hasta 3000).
- Serie: `GET .../monetarias/{idVariable}?desde=YYYY-MM-DD&hasta=...&limit=...`. Ejemplo que funcionó: `.../monetarias/15?limit=2&desde=2026-10-20` → base monetaria 3/11/2026: 46.998.823 (millones de $).

| Concepto | idVariable | Frecuencia / último |
|---|---|---|
| Reservas internacionales | 1 (en USD m.); 1226 (en $); 1244 | D, 3-nov-2026 |
| Base monetaria | 15 (también 64, 71, 1248) | D, 3-nov |
| Adelantos transitorios al Gobierno | 1225 y 1268 | D, 4-nov |
| Efecto monetario de los adelantos transitorios | 49 | D, 2-nov |
| Depósitos del gobierno en el BCRA | 1264 ($: 1265, ME: 1266) | D, 3-nov |
| Pasivos remunerados | 152 pases pasivos; 155 LELIQ/NOTALQ; 1258 letras BCRA; 158 LEBAC/LEDIV/BOPREAL; 1260–1263 | D, 4-nov (algunas discontinuadas) |
| Depósitos/préstamos del sector público en bancos | 1313–1340, 1455–1525 | D, 3-nov |
| **Títulos públicos en cartera del BCRA** | **No existe como variable en la API** (no hallé id). Está en el balance (b) | |

Las variables 1229–1231 (depósitos del sector público) terminan en 7-may-2026 [V].

**(b) Balance semanal** [V]. Página: `https://www.bcra.gob.ar/estados-resumidos-activos-pasivos-semanales/`. Archivos: PDF vigente `…/archivos/Pdfs/PublicacionesEstadisticas/estado-resumido-activos-pasivos-bcra.pdf` (el que bajé decía «al 31 de Octubre de 2026»; incluye «Títulos públicos – cartera propia» $112,4 billones y «Adelantos transitorios» $3,22 billones, en miles de pesos); serie histórica XLS `…/estados-resumidos-activos-pasivos-bcra-serie-anual-1998-actualidad.xls` (modificada el 3/11/2026). Cortes los días 7, 15, 23 y último de cada mes; se difunde dentro de la semana estadística siguiente [P]. El PDF es solo el último corte: el histórico sale del XLS (si trae todos los cortes o solo anuales no lo abrí [?]).

**(c) Informe Monetario Diario** [V]. `…/informe-monetario-diario/`; XLS `…/infomondia.xls` (5 MB, modificado 5/11/2026), PDF `infomondiae.pdf`, serie `…/series.xlsm` (8 MB, descarga confirmada 200). Datos diarios desde 2003 [P]; listados de variables de la API en `Listado API_Series.xlsx`. Rezago: 1–3 días hábiles (último dato 3-nov el 10-nov).

**(d) Entidades financieras** [P]. Página `…/prestamos-y-otros-activos-de-las-entidades-financieras/`: XLS mensuales **agregados** (no por banco): `perser_pub.xls` (préstamos al sector público por jurisdicción), `titpubser.xls` (tenencia de títulos públicos por jurisdicción emisora; modificado 14/10/2026 [V]), más `balenthis.xls`/`balbanhis.xls` (balances consolidados mensuales). Por entidad: catálogo «Información institucional de entidades financieras» (PDF/TXT, mensual) cuya cobertura listada es 07/2021–06/2025, actualizado 24/10/2025 [P]; la página de consulta es una por entidad. **No pude confirmar** que el detalle por banco abra títulos públicos, préstamos al sector público y pasivos con el BCRA.

**(e) Reutilización.** Las páginas dicen «Todos los derechos reservados» y remiten a `/aviso-legal/`, que no leí [P]. No hay licencia abierta explícita.

## 4. Tesoro Nacional

**(a) Resultado fiscal base caja.** Comunicado mensual del Ministerio (último citado: 18/9/2026 con datos de agosto, superávit financiero $977.173 M) [S]. Series en la API: `379.9_RESULTADO_017__18_38` (Sector Público Nacional, «Esquema Ahorro-Inversión-Financiamiento», mensual; ago-2026: 635.528,6) y `378.9_RESULTADO_017_0_M_18_90` (vacío en los últimos meses) [V]. Rezago ~2–3 semanas según el comunicado citado (agosto publicado el 18/9); la API llega a agosto al 10/11, o sea que va más atrasada que el comunicado. La página argentina.gob.ar de seguimiento que probé dio 404 [V].

**(b) Presupuesto Abierto** (devengado). Sitio `presupuestoabierto.gob.ar/sici/`: «Datos abiertos» con descarga por año, licencia CC-BY 4.0 [V]. La API figura en datos.gob.ar (dataset `sspre-api-presupuesto-abierto`, CC-BY 4.0, frecuencia «eventual») [P]. No pude abrir la documentación: la página `/sici/api` respondió «no encontrada» y `api.presupuestoabierto.gob.ar` no respondió desde acá. Que exija token y se obtenga registrándose en el sitio es **mi recuerdo, no verificado** [?]. Los datos son diarios (ejecución con corte al día anterior, a verificar) [?].

**(c) Deuda flotante.** La publica la Tesorería General de la Nación (diferencia devengado–pagado, Administración Central); prensa cita corte al 30/6/2026 ($3,63 billones) [S]. No pude ubicar la URL oficial ni la periodicidad exacta [?]. Los perímetros difieren (TGN, APN, tope del programa con el FMI), así que hay que fijar uno.

**(d) Deuda por tenedor.** Finanzas publica el «Boletín mensual sobre el estado de la deuda pública bruta» en PDF: 57 ediciones, enero 2022 a **septiembre 2026** [V] (`argentina.gob.ar/economia/finanzas/datos-mensuales-de-la-deuda/informes-mensuales`). No abrí los PDF, así que **no puedo afirmar** si traen cuadro por tenedor (BCRA, FGS, organismos, bancos) [?]. Las cifras de tenencia que circulan (BCRA ~30% y FGS ~19% de la deuda en pesos) son de una consultora [S]. El informe no consolida deuda Tesoro–BCRA [S].

## 5. FGS de ANSES

`fgs.anses.gob.ar` redirige (302) a `anses.gob.ar/fgs-fondo-de-garantia-de-sustentabilidad`; la página no devolvió contenido legible [?]. Prensa indica informes mensuales/trimestrales con rezago; Alphacast replica la composición mensual jul-2023 a abr-2026 [S]. Frecuencia y rezago oficiales: no confirmados.

## 6. Salarios y RIPTE

- **RIPTE:** `158.1_REPTE_0_0_5` [V] (mensual, 1994-07 a 2026-07). Rezago ~3 meses en la API.
- **Índice de salarios INDEC** (base oct-2016): `149.1_TL_REGIADO_OCTU_0_16` (registrado), `149.1_SOR_PRIADO_OCTU_0_25` (privado registrado), `149.1_SOR_PRIADO_OCTU_0_28` (no registrado), `149.1_SOR_PUBICO_OCTU_0_14` (público); mensual, último jul-2026 [V, listado]. Rezago ~2–3 meses. No consulté las páginas de INDEC/Seguridad Social para revisiones.

## 7. Boletín Oficial e InfoLEG

- **Boletín Oficial:** no encontré API ni dataset de datos abiertos oficial. `/rss/primera` redirige a la portada; no hay catálogo de normas en datos.gob.ar [V/S]. Un tablero tendría que leer la web (scraping, términos no revisados).
- **InfoLEG** [V]: dataset «Base Infoleg de Normativa Nacional» en `datos.jus.gob.ar/dataset/base-de-datos-legislativos-infoleg`. Licencia CC-BY 4.0, frecuencia **mensual**, actualizado 2/11/2026. Contiene normas de la primera sección del BO desde mayo 1997 más las referenciadas. Recursos: ZIP de normativa, ZIP de normas modificadas y de modificatorias, más CSV de muestra de 2022. API CKAN: `datos.jus.gob.ar/api/3/action/package_show?id=base-de-datos-legislativos-infoleg`. El mirror en datos.gob.ar que dice «última actualización 2023» está desactualizado (la URL que probé dio 404).

## 8. Reforma de la Carta Orgánica (Ley 24.144)

**Estado al 10/11/2026: NO sancionada** (según prensa; no consulté HCDN ni el Boletín Oficial) [S].
- Diputados: media sanción el 26/8/2026 (144–102–9) [S].
- Senado: aprobó con cambios el 24/9/2026 (46–22); vuelve a Diputados [S].
- 28/10/2026: plenario de comisiones de Diputados dictaminó el texto tal como lo dejó el Senado; falta el recinto, sin fecha (se espera pausa por elecciones de EE. UU. y visita papal) [El Destape, 28/10/2026, S].
- Cambio del Senado: remoción de autoridades por mayoría absoluta del Senado (37 votos) en vez de dos tercios de ambas cámaras [Chequeado 25/9/2026, S].

Contenido (i) a (iv):
- **(i) Financiar al Tesoro:** prohíbe financiar al Estado nacional, provincias, CABA y municipios; deroga el art. 20 (adelantos transitorios); prohíbe letras intransferibles; los resultados solo se distribuyen si son realizados y el excedente al Gobierno se destina a cancelar deuda [iProfesional 1/8/2026; Chequeado, S].
- **(ii) Mercado secundario:** el proyecto **mantiene** la posibilidad de comprar en secundario, a precios de mercado; se prohíbe solo el primario. Barclays lo señala como vía indirecta [iProfesional, S]; no lo vi en el texto.
- **(iii) Transparencia:** no encontré deberes de publicación específicos; solo que las utilidades se distribuyen tras estados contables aprobados y auditados externamente [S].
- **(iv) Art. 30:** **no encontré** qué hace el proyecto con el art. 30. Hay que leer el texto en el expediente.

## 9. Iniciativas independientes existentes

No pude verificar ninguna como espejo reproducible con método abierto; lo que sigue es lo que apareció.
- **Oficina de Presupuesto del Congreso (opc.gob.ar):** informes de ejecución presupuestaria y deuda; organismo del Congreso (Ley 27.343), no un espejo con código [S]; en septiembre 2026 hubo advertencias sobre recortes a su autonomía [S].
- **Alphacast:** datasets de terceros con datos de ANSES e IMIG, uno fiscal marcado como discontinuado; plataforma comercial [S].
- **Monitor Argy:** tablero de +500 series con API abierta, según descripción del propio autor; no verifiqué código [S].
- **Repositorio de reproducibilidad del Banco Mundial:** un trabajo sobre política fiscal procíclica en Argentina con código y datos [S].
- No hallé nada verificable sobre Argendata, Chequeado u otros observatorios universitarios.

## No pude verificar

- Ponderación oficial de Regulados (y Núcleo/Estacionales) en la canasta nacional; solo cifra secundaria sin fecha.
- Calendario oficial de INDEC y rezago exacto; por qué la API de series no tiene aún septiembre.
- Política de revisión del IPC, índice de salarios, RIPTE y balance BCRA.
- Si el XLS de balances semanales trae todos los cortes semanales o solo anuales.
- Si la información por banco del BCRA abre títulos públicos, préstamos al sector público y pasivos con el BCRA; términos de reuso (leer `/aviso-legal/`).
- Presupuesto Abierto: documentación de la API, token, frecuencia diaria/mensual.
- Publicación oficial de deuda flotante (URL y periodicidad) y si el boletín de deuda abre tenedores.
- Composición del FGS: frecuencia y rezago oficiales.
- Texto de la reforma: art. 30, deberes de publicación; si Diputados sancionó después del 28/10.
- Fuentes IPC de Córdoba y Santa Fe; licencia IDECBA.
- Iniciativas independientes con método abierto.
