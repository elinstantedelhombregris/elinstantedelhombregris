# El banco mínimo: qué pasó cuando se lo escribió y se lo atacó (10/11/2026)

Esta carpeta guarda el trabajo de una pregunta: si el Banco Central se quemara y no pudiera funcionar nunca más, ¿lo volveríamos a armar en el modelo ideal?

**El texto vivo** está en `v2/docs/specs/2026-11-10-moneda-banco-minimo.md` (versión 3). Hubo dos rondas de ataque y ninguna versión pasó como estaba. La versión 3 es lo que quedó en pie. Nada de esto está commiteado ni adoptado, y no modifica PLANMON.

**Los revisores son modelos, no personas.** Ningún economista ni abogado de carne y hueso leyó nada de esto.

## El resultado

**La versión 1 no pasó como estaba.** Cuatro de los seis revisores dijeron «pasa con cambios». Los otros dos, que así no sirve.

| Revisor | Fatales | Graves | Manejables | Veredicto |
|---|---:|---:|---:|---|
| 1. Cuentas y fuentes | 2 | 3 | 15 | Las cuentas del balance están bien; la tabla de la reforma y el inventario, no |
| 2. Banquero central, con dos sombreros | 0 | 7 | 4 | Pasa con cambios. Las cuatro tareas se sostienen; tres de las ocho prohibiciones, no |
| 3. Operador de poder | 0 | 6 | 5 | Pasa con cambios. Las prohibiciones están bien; la prueba mide mal |
| 4. Litigante constitucional | 0 | 4 | 6 | Pasa con cambios. Todo cabe en la Constitución; la ley se rompe más fácil de lo que dice |
| 5. Crisis y finanzas internacionales | 0 | 5 | 4 | Pasa con cambios. La prohibición total de comprar títulos es peor que una compra a la vista |
| 6. Inútil, ya existe, y la historia | 1 | 5 | 3 | No sirve así. Cambia la premisa y casi todo ya existía |
| **Total** | **3** | **30** | **37** | |

**La versión 2** corrigió lo que encontraron y se atacó en una segunda ronda. Tampoco pasó (más abajo).

## Lo que cayó de la versión 1

**Errores míos de hecho.**

| Lo que decía la versión 1 | Lo que es |
|---|---|
| En siete filas de la tabla de la reforma: «no encontré nada» | El proyecto está publicado en el sitio de Diputados y **no lo leí**. Tres de las siete eran falsas: ya deroga los adelantos a bancos contra créditos al Estado, la silla del ministro y la orientación del crédito del art. 14 |
| El inventario sale de la Carta Orgánica, «artículo por artículo» | Se salteó el caño más grande: el art. 6 de la Ley 23.928, por el que el Tesoro se llevó reservas a cambio de letras intransferibles. También la compra de dólares por cuenta del Ministerio (art. 18 c) y lo que le dan otras seis leyes |
| «En 2026 funcionó casi así» | Falso. El mayor factor de expansión fueron las utilidades. La cartera de títulos del Tesoro subió unos 12 billones y no se sabe cuánto fue compra. Se usaron operaciones de mercado y encajes con títulos |
| «Lo que el Tesoro le debe son 115,7 billones» | Es valor en libros. Con la definición que el banco imprime al pie de su propio balance da 124,3. A valor nominal es bastante más |
| La Constitución ya trae el objetivo único (art. 75, inc. 19) | El mismo inciso nombra el empleo. Lo agregué a último momento, sin releerlo |
| Para una corrida «alcanzan los encajes en dólares y las reservas» | Los encajes están dentro de las reservas brutas. Los conté dos veces |
| «El seguro de depósitos ya funciona afuera» | El banco es socio de la sociedad que lo administra, su voto hace falta para cambiarle el estatuto y los aportes se debitan en sus cuentas |
| «Cambiada por decreto cinco veces entre 1999 y 2002» | Son seis, y falta el más importante: el decreto 290/95, en plena corrida de 1995. Tres de los de 2001 usaron facultades delegadas por el Congreso. El cambio grande de 2002 lo hizo una ley |
| Directores «renovados por mitades (arts. 7 y 58)» | El art. 58 es transitorio y no alcanza al presidente |
| 29,8% del activo de «los bancos privados» es crédito al Estado | Es el sistema entero. Los privados están en 25,4% |
| El art. 22 «ya le impide» comprar títulos cuando se colocan | Ese artículo trata del banco como colocador. No frenó las letras intransferibles |
| La regla 1 alcanza a las empresas públicas por el art. 19 a | El 19 a no las nombra |
| Las provincias: solo el art. 126 de la Constitución | Falta el art. 30 de la Carta Orgánica, que sí alcanza a sus bonos. **Es un error que el consolidado ya tenía registrado** (sección 7.5), y lo repetí |
| «El dictamen de agosto no la prohíbe `[L]`» | Nadie leyó ese dictamen. La marca era falsa |
| «Títulos propios con los que retira pesos» | De 7,9 billones, 7,7 son en moneda extranjera |
| La liquidación entre bancos sale del art. 28 | Ese artículo es el de los encajes |

**Errores de criterio.**

- **Cambié la premisa.** La pregunta era «no puede funcionar nunca más». Escribí «se quemó la institución, no las cuentas», y con eso el «no» quedó fuera del método.
- **El «sí por descarte» era circular.** El Pulso caía por la ley del banco quemado. La moneda privada ya traía su banco chico. La dolarización nunca pasó por una ronda.
- **No miré la historia.** La Carta de 1992 era casi el banco mínimo. La Argentina no tuvo banco central hasta 1935.
- **La regla más propia era la peor:** prohibir del todo la compra de títulos en el mercado. Tres revisores, el mismo mecanismo.
- **La prueba medía en bruto.** No veía el depósito del Tesoro ni los dos agujeros que el consolidado mandaba cerrar.
- **Mandar tareas «afuera» se las daba al ministro.**
- **«Derogar una prohibición con nombre».** Alcanza un artículo del presupuesto o un decreto.
- **No dije qué cambia en PLANMON.**
- **No resolví el choque con el consolidado** sobre comprar dólares emitiendo.

## Lo que quedó

1. **Las cuatro tareas:** emitir, liquidar, prestarles a los bancos y guardar las reservas. Ningún revisor las tumbó.
2. **Lo que no vuelve:** adelantos, reservas por letras, adelantos a bancos contra créditos al Estado, crédito dirigido, encajes con títulos, la silla del ministro.
3. **La herencia.** El banco nace con más de la mitad de su activo en deuda del Tesoro. Las cuentas del balance coinciden línea por línea con la fuente.
4. **Las canillas que el incendio no cierra.** La historia las confirma.
5. **No girarle al Tesoro lo que el banco ganó con el Tesoro,** en su primera parte.
6. **La defensa por visibilidad,** con una condición nueva: cada operación, no solo el balance.
7. **La respuesta con otra razón:** sin banco central, sus tareas las hace otro, peor vigilado.

## Ideas de la primera ronda, y qué les pasó en la segunda

| Idea | De quién | Qué pasó |
|---|---|---|
| Publicar todos los días lo que el banco le entrega al FMI | Revisor 3 | Cayó como prueba: la definición excluye las letras cortas y no se puede rehacer |
| Dos balances, uno de pesos y uno de custodia de dólares, con un piso de reservas propias | Revisor 2 | El piso ata desde el primer día, porque las reservas propias rondan cero. Quedó solo separar las reservas propias de los encajes |
| Un colchón obligatorio del Tesoro para tres meses de vencimientos | Revisor 5 | Retira más de la mitad de la base. Sobrevive uno chico, como el que ya pide el FMI |
| Un saldo fijo y publicado para la cuenta del Tesoro | Revisor 2 | Es incompatible con el colchón |
| Un tratado de integración que prohíba financiar al Estado | Revisor 4 | No se atacó de nuevo. Su autor ya decía que se parece a algo que el consolidado descartó |
| Cancelar la herencia por compensación | Mía | Cayó como estaba escrita |

## Dos errores de revisores que conviene saber

- **El revisor 3** dio por buenas las filas «no encontré» de la tabla de la reforma. El revisor 1 abrió el proyecto y tres son falsas. Lo comprobé leyendo el texto.
- **El revisor 6** dice que lo de La Rioja en agosto de 2026 no tiene fuente en los anexos. La tiene: `../contexto-2026.md`, sección 12. Es prensa.

## La segunda ronda: la versión 2 tampoco pasó

| Revisor | Fatales | Graves | Manejables | Veredicto |
|---|---:|---:|---:|---|
| 1. Cuentas y fuentes | 0 | 7 | 12 | El balance está bien. Dos correcciones nuevas son falsas |
| 2. Banquero central y crisis | 0 | 7 | 3 | No pasa como está. Pasa si se rehace la herencia |
| 3. Poder y litigio | 0 | 5 | 5 | Pasa con cambios. El núcleo es casi entero el proyecto del Ejecutivo; de los tres aportes propios fallan dos |
| 4. Inútil, premisa e historia | 1 | 5 | 3 | Sirve con cambios grandes, y no como documento propio: una página del consolidado |
| **Total** | **1** | **24** | **23** | |

**El fatal.** La versión 2 decía que sin banco central sus tareas las hace otro «peor vigilado». Los casos no lo muestran: Panamá lleva más de un siglo sin banco central con inflación baja, y en la tabla esa celda decía «no lo relevé». Había contraejemplos en mi propio relevamiento (Hong Kong, El Salvador, las cajas de conversión, el euro) y los dejé afuera.

**Errores míos de hecho en la versión 2.**

| Lo que decía la versión 2 | Lo que es |
|---|---|
| «El mayor factor de expansión del año fueron las utilidades» y «la cuenta del Tesoro retiró 23 billones» | Es el mismo asiento leído en dos líneas. El 21/5/2026 la serie de utilidades marca +24,4 y la del Tesoro −24,4: se anulan. Lo comprobé en `series.json`. **Lo tomé de dos revisores de la primera ronda sin mirarlo contra mi propia cuenta** |
| «Nadie que duró» prohíbe comprar deuda pública en el mercado | Chile lo tuvo prohibido 31 años, hasta 2020. Lo tomé de un revisor |
| «Hay una medida mejor y ya existe»: la del FMI | Excluye las letras de menos de doce meses y las renovaciones de letras, y su fórmula no reproduce los números del Fondo. **Esto último lo había encontrado yo mismo en el análisis anterior** |
| El mecanismo del proyecto «ya se usó» en mayo de 2026 | El proyecto no era ley. Se hizo con la norma vigente. Los 6 billones que quedaron en la cuenta del Tesoro son justo lo que el proyecto prohíbe |
| Prestarles a los bancos: el proyecto «no lo toca» | No toca el art. 17 b y c, pero le saca al art. 19 d las palabras «técnica y transitoriamente» |
| La Carta de 1992 era «casi este diseño» | Tenía la silla del ministro, el giro libre de utilidades y hasta un tercio del respaldo en títulos públicos. Y operaba con el tipo de cambio fijo por ley |
| En Ecuador «pasa» | Pasó entre 2014 y 2019. La prohibición volvió en 2018 y en 2021 |
| La Argentina antes de 1935, con marca de «leído» | Casi todo era memoria |
| Los dólares de los encajes «son de los depositantes» | El banco se los debe a los bancos |
| En el punto sobre endeudarse por cuenta del Tesoro: «un revisor dice… otro…» | Las dos posturas eran del mismo revisor |
| El art. 75 inc. 24: «la mayoría absoluta de cada cámara» | De la totalidad de los miembros de cada cámara |
| Marcas de «leído» sobre el tipo del decreto 290/95, Perú y las leyes 26.122 y 27.798 | Eran resúmenes o memoria |
| Este registro decía que la versión 2 corregía la falta del art. 18 c | No estaba en su tabla |
| El punto sobre quién nombra a los directores | No decía que el proyecto deja intacto el art. 7 |

**Errores de criterio en la versión 2.**

- **Acepté lo que dijeron los revisores sin comprobarlo.** Tres de los errores de arriba entraron así.
- **Cambié de razón sin evidencia.** «Peor vigilado» era una frase de un revisor; la puse como tesis.
- **Propuse la compensación de la herencia sin hacer el asiento.** Cancelada de una vez, el patrimonio del banco pasa de 58,7 a −57 billones.
- **Era un parche.** Nombraba catorce veces a la versión 1 y diecinueve a los revisores.

**Lo que quedó después de las dos rondas.**

1. Las cuatro tareas, si la moneda sigue siendo el peso.
2. Que las tareas no desaparecen sin banco: cambian de lugar.
3. Lo que el proyecto de reforma no trae, comprobado contra su texto.
4. La medida de la herencia, y que no es una sola cosa: 16,8 billones que no se pueden vender y 98,8 de cartera.
5. Separar las reservas propias de los encajes en dólares.
6. Que la respuesta depende de una decisión nunca atacada: si la moneda sigue siendo el peso.

**Ideas de la segunda ronda, sin atacar.** Partir la herencia en dos y cancelar solo lo que no se puede vender (revisor 2). Que un director «en comisión» no vote operaciones con el Tesoro (revisor 3).

## Lo que sigue sin verificar

- El texto de la reforma con los cambios del Senado, que es el que vota Diputados.
- La historia argentina y los otros países: los relevaron asistentes, en parte por resúmenes automáticos de las páginas.
- La Argentina anterior a 1935: de memoria, salvo una frase de la página de historia del propio banco.
- Las normas que citan los revisores de memoria: Ley 19.983, Ley 26.122, Ley 27.798 art. 55, los fallos.
- Cuánto de la suba de la cartera de títulos en 2026 fue compra.
- El valor nominal que queda de las letras intransferibles.
- La inflación de Panamá y la de la Argentina antes de 1935: salen de resúmenes de búsqueda.
- Que Chile tuviera prohibida la compra en el mercado hasta 2020: fuente secundaria.
- Qué hay, título por título, en los 98,8 billones de cartera del banco.

## Qué hay en cada archivo

| Archivo | Qué es |
|---|---|
| `banco-minimo-version-1.md` | La versión 1, tal como se atacó. Tiene los errores de la tabla de arriba: **no citar** |
| `banco-minimo-version-2.md` | La versión 2, tal como se atacó. Tiene las tablas largas (tarea por tarea contra el proyecto; la historia de 1992 a 2012) y los errores de la segunda tabla: **no citar** sin mirar esa tabla |
| `v2-hostil-1-cuentas-fuentes.md` a `v2-hostil-4-inutil-premisa.md` | Los cuatro informes hostiles sobre la versión 2 |
| `datos-1-comparadores.md` | Otros países: sin banco central, dónde vive la supervisión, de quién son las reservas, prohibiciones de financiar al gobierno |
| `datos-2-antecedentes-argentinos.md` | La historia argentina de cada función, y las otras leyes que le dan tareas al banco |
| `hostil-1-cuentas-fuentes.md` a `hostil-6-inutil-historia.md` | Los seis informes hostiles sobre la versión 1 |
| `proyecto-reforma-ejecutivo-2026-07-30.txt` | El mensaje y el proyecto de reforma de la Carta Orgánica, como los mandó el Ejecutivo. Lo bajó el revisor 1 del sitio de Diputados |

Los relevamientos `datos-*` los hicieron asistentes automáticos y tienen errores posibles; cada uno trae su lista de lo que no pudo verificar.
