# Tablero v2: ataque hostil de un estadístico oficial

## Veredicto

P5 detecta lecturas groseras y deja pasar los errores que importan: un mes corrido, una transposición que no cambia el total, un signo absorbido por el residuo. Para P1, G1 y B1 es una tautología.
B1, tal como está redactado, es FATAL: puede sellar «el Tesoro no emitió» mientras funcionan varias de las trece vías.
Lo que queda es un espejo del Estado. Lo único nuevo es el registro de cambios de regla y el archivo de originales con huella.

## Ataques

| # | Ataque (premisa → mecanismo → consecuencia) | ¿Y después qué? (tres pasos) | Clase | Arreglo | ¿Sobrevive a dos pasos? |
|---|---|---|---|---|---|
| 1 | **P5.** (a) Un Laspeyres de base fija hace exacta la identidad «nivel = Σ w·categoría», salvo redondeo `[E, por cómo se construye; no verifiqué la agregación regional del INDEC]`. Entonces el residuo de 0,08% `[S, recalculado]` significa que los pesos secundarios están mal, no que «cierra». Con los pesos estimados por regresión sobre las mismas series, el residuo es ~0 por construcción. (b) G1 contra el comunicado es el comunicado contra sí mismo. (c) Un mes corrido en las cuatro series del IPC concilia perfecto, y una transposición entre partidas del gasto no toca el total. (d) Si «otros» se calcula como residuo en B1, el signo de «Tesoro» invertido queda absorbido. Y el error que P5 tolera en el nivel equivale al que tolera en P3: `w·δ` en los dos casos `[S, álgebra]` | 1) Sale «agosto» con datos de julio, firmado. 2) Las tres celdas al azar de P7 no miran la fecha del renglón. 3) Lo descubre un periodista. Y como «la serie no sale», a los dos meses el umbral se afloja «por cambio de método», que el plan permite | GRAVE | Decir «se copió», no «se concilió», en P1, G1 y B1. Cuatro chequeos que no dependen del total: fecha del renglón contra fecha del comunicado; la **primera diferencia** del residuo y no su nivel; «otros» leído del Estado y nunca calculado; unidades por fuente (millones en la API del BCRA, miles en el balance `[S]`). Un umbral nuevo rige tres ediciones después y entra al propio registro de cambios de regla | 1) La primera diferencia es más sensible: la serie falta más seguido. Es la regla. 2) Que el umbral figure en el registro hace caro aflojarlo, sin agregar nada. **Sobrevive** |
| 2 | **P3.** La incidencia `w_c·ΔI_c/I_t−1` está bien definida `[S]`. Pero estimar tres pesos «mes por mes» (tarea 2.2) es una ecuación con tres incógnitas: no está identificado. En niveles, los pesos de base no derivan. Los efectivos sí: con agosto, estacionales pesa 8,9% y no 10,8%, regulados 20,4% y no 19,4% `[S, cuenta propia]`. Con el peso nominal, la incidencia estacional se desvía ~0,06 pp `[E]`. Si la metodología trae gasto de 2004/05 y no pesos a precios de diciembre de 2016, «comparar» da una diferencia de definición `[E]`. Además, «regulados» incluye prepagas, combustibles y cigarrillos, que hoy en buena parte no fija el Estado `[M]`: el «Qué es» del plan, con su «tarifas que fija el propio Estado», es falso | 1) Si el INDEC ya publica incidencias por categoría `[M]`, P3 repite. 2) Cuando difieran en 0,1 pp: «el Tablero corrige al INDEC». 3) Si no las publica, se lee «inflación de tarifas», y no lo es | GRAVE | Pesos de base estimados una vez, en niveles; la incidencia, con pesos efectivos. Si el INDEC la publica, se copia y P3 desaparece. La etiqueta es «categoría regulados del INDEC», nunca «tarifas» | 1) Perder P3 cuesta poco. 2) El lector igual escribe «tarifas»: solo queda la línea fija. **En parte** |
| 3 | **B1.** En los factores de explicación del BCRA, «Tesoro» junta adelantos, utilidades, divisas compradas al Tesoro y uso de sus depósitos `[M]`. No entran ahí el secundario, los pases, los intereses de pasivos remunerados ni los bancos públicos y el FGS (vías 1, 2, 6, 7 y 10) `[M]`. Lo esterilizado no toca la base, y si el Tesoro compra dólares con sus depósitos, el factor da negativo `[M]` | 1) «Tesoro: −X» con el BCRA comprando en el secundario. 2) El gobierno: «hasta el Tablero lo muestra». 3) El proyecto certifica lo contrario de lo que vino a mostrar | **FATAL** como titular | **Quitar** «cuánto viene del Tesoro». Copiar la tabla entera de factores, y dentro de la imagen: «No registra compras en el secundario, pases ni operaciones de bancos públicos». Montos, nunca porcentajes: con una variación chica dan −200% | 1) Queda un espejo puro del BCRA (ver la pregunta final). 2) Honesto. **Sobrevive** |
| 4 | **G1 solo por caja.** Es la serie que el atraso de pagos mejora. Lo único que agrega el Tablero es el sello | 1) Gasto real en baja, atrasos en alza. 2) Preguntan por la deuda flotante: no hay respuesta. 3) «El Tablero avala el ajuste» | GRAVE: peor que nada | **Sacar G1** hasta que existan G2 o G3 | 1) No hay serie fiscal, pero G1 no decía nada que el comunicado no dijera. 2) La regla fiscal sigue sin defensa, como antes. **Sobrevive** |
| 5 | **P4.** Otra canasta, base 2021, más peso de servicios `[M]`. En una normalización tarifaria corre más rápido `[E]`, y «comparar el ritmo» no lo salva: el ritmo depende de los pesos. Por la API, CABA tiene septiembre y la nación agosto `[S]`, el mismo desfase por el que se sacó a las provincias | 1) «El INDEC subestima.» 2) En parte puede ser cierto por la canasta vieja, pero no se separa de la geografía. 3) Vuelve el «índice contra índice» de 2007-2015 | GRAVE | **Sacar P4.** Si vuelve: por división y contra la región GBA del INDEC | 1) Dentro de cada división también difieren los productos. 2) Se lee igual como «Ciudad contra INDEC». Solo aguanta sacarlo |
| 6 | **La prueba hacia adelante.** Compara dos documentos del Estado, sin hipótesis sobre el mundo. El corte del 31/12 contra el balance auditado difiere por ajustes de auditoría, y el BCRA valúa a mercado mientras el boletín usa valor nominal `[E]`: el margen la aprueba o la rechaza por construcción. Y trata sobre B3, que no sale | 1) «Pasó.» 2) No valida nada de lo publicado. 3) Es el defecto de la prueba hacia atrás, otra vez | GRAVE | **Quitarla.** A un espejo se lo valida reproduciéndolo, y eso ya lo hace el comando | 1) Se pierde un gesto falso. 2) Vuelve con B3. **Sobrevive** |
| 7 | **El registro.** Elegir qué entra es clasificar. Bordes: metas monetarias fijadas por comunicado o en conferencia de prensa, que no están en InfoLEG `[E]`; la postergación de la canasta, que se comunicó por nota `[S, fuentes]`; el resultado primario redefinido (rentas del BCRA y del FGS) y los cambios de valuación contable del BCRA `[M]`. Además, empezar en 2016 deja afuera 2007-2015 | 1) Quien cambia por decreto suma más entradas que quien cambia por conferencia. 2) Queda nueve contra tres. 3) Es un veredicto sin colores | GRAVE | Un criterio mecánico: lo que InfoLEG marca como modificatorio de una lista cerrada de leyes base. Aparte, «cambios sin norma», con su fuente. Prohibido sumar por gobierno | 1) Las modificaciones presupuestarias se excluyen por regla escrita de antemano. 2) Igual alguien suma a mano: queda la línea fija. **En parte** |
| 8 | **La fecha fija.** La API trae el IPC un mes tarde. Las planillas del INDEC tienen licencia sin verificar: el CC-BY es de datos.gob.ar `[S]`. Una misma edición mezcla M−1, M−2 y una CABA más fresca | 1) Meses distintos lado a lado. 2) Se deflacta mal. 3) Se cita un dato viejo como actual | MANEJABLE | Un solo mes por edición: el último que tienen **todas** las series. Es un registro, no una noticia | 1) Queda seis o siete semanas detrás del INDEC. 2) Se cita menos mal. **Sobrevive** |

## El número equivocado más probable

B1. La variación sale de la base diaria, fin de mes contra fin de mes, y los factores del BCRA vienen, que yo recuerde, sobre promedios mensuales `[M]`. P5 no lo atrapa, y sale «el Tesoro explica X%» con un X que no existe. El segundo candidato es un mes corrido en el IPC.

## Respuesta a la pregunta final

No. P1, G1 y B1 copian al Estado. P4 copia a otro Estado. P3 quizás ya la publica el INDEC `[M]`. Solo son nuevos el registro y el archivo fechado con huellas, y ninguno mide financiamiento.

**El agregado mínimo** es una suma, sin clasificar: la base más los pasivos remunerados del BCRA (API, variables 15, 152-158 y 1258-1263 `[S]`), en montos y junto a la tabla de factores. Muestra el dinero creado, esterilizado o no, y deja ver las vías 6 y 10.

**Ataque.** (1) Las LEFI pasaron pasivos del BCRA al Tesoro y después se discontinuaron `[M]`: la serie salta por definición y se lee «emisión». El registro tiene que fechar cada discontinuidad. (2) Sumar o no las LEFI es clasificar: se publican las dos sumas. **Sobrevive en parte:** no ve el secundario ni los bancos públicos. Para eso hace falta B2 o B3, y entonces la compuerta D no es una condición: es el producto.

## Lo que no hay que tocar

- Las llaves fijadas afuera.
- La edición que no se reescribe.
- La candidata privada.
- Nada de PDF, nada de colores.
- La etiqueta dentro de la imagen.
- P2, B4 y G4 afuera.
- El archivo de originales con huella.

## Qué me haría cambiar de opinión

1. Los ponderadores por categoría en base diciembre de 2016, y la confirmación de que el INDEC no publica incidencias por categoría.
2. Una definición escrita del factor «Tesoro» del BCRA que incluya el secundario. El ataque 3 bajaría a GRAVE.
3. Una descripción de 2018-2023 en la que la línea «Tesoro» acompañe los episodios conocidos y las vías que no ve hayan sido chicas.
