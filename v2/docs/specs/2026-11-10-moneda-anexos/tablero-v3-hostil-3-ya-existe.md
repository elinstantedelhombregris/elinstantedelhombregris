# Tablero v3: revisión hostil 3. Ya existe, o nadie lo necesita

**Marcas:** `[V]` lo comprobé hoy, 10/11/2026, y digo cómo. `[M]` memoria, sin verificar. `[E]` estimación. `[?]` no determinado.

## Veredicto

Casi todo lo que archivaría el archivo ya lo guarda el Estado: el instituto conserva sus planillas fechadas desde 2018 y el banco central sirve la historia desde 2003. El registro es la página de InfoLEG, con más ruido.
Lo único que nadie guarda son las planillas mensuales de Hacienda, que se reescriben en el mismo lugar, y quizá el PDF del balance semanal. Para eso alcanza con mandarlos a un archivo público neutral.
Hay que construir los pedidos. Lo demás se reemplaza por lo que el plan nunca consideró: un análisis firmado sobre si el Tesoro se financia con el banco central.

## Lo que comprobé hoy

En el archivo público consulté el índice de capturas de Internet Archive (`web.archive.org/cdx/search/cdx?url=…`). En los sitios oficiales pedí solo cabeceras (`curl -I`). Internet Archive cortó varias consultas por exceso de pedidos. Las de rango sobre Hacienda no llegaron a correr; las de dirección exacta sí.

| Fuente | Qué encontré | Marca |
|---|---|---|
| Instituto, `serie_ipc_divisiones.csv`, de dirección fija | 13 capturas con respuesta 200 entre noviembre de 2023 y el 1/11/2026, con huecos de hasta cinco meses. El tercero no guarda todas las versiones | `[V]` cdx |
| Instituto, `sh_ipc_MM_AA.xls`, fechadas | El instituto las sigue sirviendo con su fecha original de modificación: 06/18, 06/20, 06/23, 12/24, 06/25, 01/26, 07/26, 08/26 y 09/26. No existe `sh_ipc_10_26.xls`; ese mes lo cubre la captura del CSV del 14/10/2026 | `[V]` curl -I; cdx |
| Banco central, PDF del balance semanal (dirección actual) | 0 capturas. Del sitio viejo hay 42.593 capturas desde 2016, pero `series.xlsm` figura solo 17 veces, entre 2022 y 2025 | `[V]` cdx |
| Banco central, la API | La variable 49 se sirve desde el 2/1/2003. La 1229, que se cortó, sigue sirviendo de 2010 al 7/5/2026 | `[V]` consulta a la API |
| Hacienda: `ene26`, `Sep26`, `dic25.xlsx` | 0 capturas. Según la cabecera Last-Modified, enero y febrero de 2026 se modificaron el 16/4/2026 y diciembre de 2025 el 19/2/2026. **Se reescriben en la misma dirección y nadie guarda la versión anterior** | `[V]` cdx; curl -I |
| InfoLEG, Ley 24.144 | La página dice «complementada o modificada por 96 normas» y las lista con su fecha. Mezcla reformas con circularizaciones de saldos y designaciones. Tiene 29 capturas entre 2016 y 2026 | `[V]` verNorma/verVinculos id=542 |
| InfoLEG, Leyes 24.156 y 23.928 | 1.946 y 76 normas | `[V]` id=554 e id=328 |
| Base abierta de InfoLEG | Mensual, CC BY 4.0, del 2/11/2026. Las modificatorias no distinguen entre modificar y complementar, ni dicen qué artículo tocan | `[V]` package_show y CSV de muestra |

## Ataques

| # | Ataque (premisa → mecanismo → consecuencia) | ¿Y después qué? ×3 | Clase | Arreglo | ¿Aguanta 2 pasos? |
|---|---|---|---|---|---|
| 1 | **Redundancia del archivo.** El Estado ya sirve la API completa, las planillas fechadas del instituto e InfoLEG cada mes `[V]`. Bajarlo a diario es guardar 365 veces lo mismo. Y la copia de una parte interesada vale menos que la de un tercero neutral | 1) Quedan sin dueño Hacienda, el PDF semanal y quizá las versiones viejas de la API, si se revisan días pasados `[?]`. 2) Para unos cinco archivos sobran el descargador, la cadena, el segundo servidor y la llave. 3) Para probar un valor viejo, cualquiera citará a Internet Archive y no al proyecto | FATAL tal como está diseñado | Un pedido mensual de captura a Internet Archive (Save Page Now `[M]`) para esas cinco direcciones. Se sacan el descargador, la cadena, el segundo lugar y la llave | Sí. 1) ¿Y si falla una captura? Se ve en el índice y se pide de nuevo. 2) ¿Y si cae el archivo público? Es el riesgo que ya corre todo el periodismo de datos |
| 2 | **La justificación no muestra ninguna pérdida.** De la serie cortada se sigue sirviendo todo lo anterior al corte `[V]`. El archivo de dirección fija tiene sus versiones fechadas `[V]`. Lo de Hacienda es un dato provisorio que pasa a definitivo, y la prensa citó la cifra (14.456.945, en las comprobaciones) | 1) En el contexto no hay ningún caso de un número cambiado sin que se pudiera probar el anterior. 2) El plan se defiende de algo que no está documentado. 3) Si pasa, va a ser con una celda de Hacienda, y eso lo cubre el arreglo 1 | FATAL para la justificación | Una línea: «Hacienda reescribe sus planillas sin dejar la anterior; mandamos copia a un archivo público» | Sí. 1) ¿Es poco? Es lo que hay. 2) ¿Nadie lo usa? Cuesta cero |
| 3 | **Los eventos no tienen lector.** El CSV se reescribe cada mes por diseño: «reescribió» salta doce veces al año. La API «publica» unos 250 días al año `[E]`. Los provisorios de Hacienda «se reescriben» como corresponde | El año, visto por un financista. Meses 1 a 3: unas 260 líneas, todas esperables. Mes 4: «cambió de dirección» porque el sitio migró, como ya pasó con `/Pdfs/` y `/archivos/` `[V]`. Meses 5 a 12: igual. ¿Quién lo usó? Nadie | FATAL como producto | Sacar la lista de eventos | Sí. 1) ¿Se pierde la alarma? La prensa la da antes. 2) ¿Y si no la da? Queda el índice de capturas |
| 4 | **El registro ya existe, y con más ruido.** Cada ley ya lista en InfoLEG sus modificatorias con fecha `[V]`. «Todo lo que InfoLEG marca» incluye circularizaciones, designaciones y 1.946 normas para una sola ley `[V]` | 1) Mecánico, son cinco enlaces. 2) Para que sirva hay que quedarse con lo que cambia artículos: eso es leer y clasificar, que es lo que el plan prohíbe. 3) Treinta casos al azar sobre 1.946 dan sobre todo ruido | FATAL como pieza | Cinco enlaces a InfoLEG y a su texto actualizado | Sí. 1) ¿Se pierde el conteo? Contar era el veredicto que mató la ronda 2. 2) ¿Y si InfoLEG se atrasa? Se dice |
| 5 | **El informe anual** de un año tranquilo dice «se publicó lo previsto». No lo lee nadie | 1) Un año movido lo cuenta antes la prensa. 2) No dice si hubo financiamiento, que es lo que importa. 3) Es una obligación que no produce nada | FATAL | Sacarlo. La pieza del año es el análisis | Ver la respuesta final |
| 6 | **El costo de oportunidad.** Las revisiones mataron *publicar series recurrentes con controles que una persona no cumple*. No mataron *firmar un análisis*, como hace cualquier economista. Aplicada a todo, la regla «sin veredictos ni cálculos» deja al proyecto mudo sobre su propia pregunta | 1) Los datos para una primera respuesta ya están: factores 48 y 51, adelantos por 3,22 billones, cartera de títulos públicos por 112,4 billones (en las comprobaciones). 2) Lo que no se ve se dice como límite, y de ahí salen los pedidos. 3) Un mes de archivo no acerca nada a la pregunta; el análisis la contesta en parte | GRAVE | Un análisis por trimestre, firmado y fechado, con fuentes, cálculo a la vista y fe de erratas en cinco días hábiles. Lo lee un economista de afuera antes de salir | En parte. 1) ¿Se lee como línea del proyecto? Sí: por eso vale D4. 2) ¿Un error lo quema? Una errata firmada es lo normal en el oficio. Lo que quema es un número sin firma que se presenta como oficial |
| 7 | **El «paso 1».** Después de tres achiques, el archivo no mueve el paso 2 (que el banco central publique), ni el 3, ni el 4 | 1) Al paso 2 lo mueven el pedido y el argumento. 2) Un archivo no le cambia el costo a nadie. 3) Llamarlo «paso 1» esconde cuál es el paso 1 real | GRAVE | Que el consolidado diga: el paso 1 son los pedidos y el análisis; la infraestructura no es un paso | Sí. 1) ¿El destino se queda sin herramienta propia? Ya estaba así; ahora se dice. 2) ¿Y si niegan los pedidos? La negativa con fecha también es un dato |

## Respuesta a la pregunta final

**Se construyen solo los pedidos (pieza 3).** Es la única pieza que produce información nueva, y cuesta cuatro cartas. Agregaría un quinto pedido, a Hacienda: cuándo y por qué reescribe sus planillas.

Lo demás se reemplaza así:

- **El archivo:** un pedido mensual de captura para unas cinco direcciones.
- **El registro:** cinco enlaces.
- **El informe anual:** se saca.

**Con ese mes de trabajo:** un análisis firmado sobre si en 2026 el Tesoro se financió con el banco central. Factores, balance, adelantos y cartera, qué no se ve y por qué; de ahí salen los pedidos. Va en la bitácora como opinión firmada.

- **¿Y después qué? 1:** un economista encuentra un error. Se corrige a la vista. Cuesta menos que no decir nada.
- **¿Y después qué? 2:** la conclusión es «por las vías visibles, no se ve». Se puede leer como un aval. Por eso al lado va siempre la lista de vías que no se ven, cada una con su pedido. Si eso no se puede escribir con honestidad, no se publica.

Sobrevive, con D4.

## Lo que no hay que tocar

- Sin plata ajena, sin datos de personas, sin uso en campañas, y las condiciones del banco central.
- La fe de erratas a la vista.
- La compuerta 3 para toda serie **recurrente** que sume o clasifique. Un análisis firmado no es una serie.
- «Lo que este plan no resuelve» y la advertencia sobre qué incluye «regulados».
- Los cuatro pedidos.

## Qué me haría cambiar de opinión

1. Un caso documentado de un número oficial cambiado cuyo valor anterior no se pueda recuperar ni del comunicado, ni de la prensa, ni de un archivo público.
2. Que la planilla histórica del balance no traiga los cortes semanales, y que alguien con nombre los necesite.
3. Un periodista, investigador o abogado con nombre que diga por escrito que usaría los eventos o el registro tal como están diseñados.
