# Tablero v2 — revisión hostil 4: el lector

**Marcas:** `[S]` seguro (leído en los archivos del repo), `[E]` estimación mía, `[M]` memoria sin verificar.

## Veredicto

La página mensual llega entre una y tres semanas después que el Estado. Lo único propio que tiene (el archivo con huellas y el registro de normas) no necesita edición mensual.
El «costo de salida por publicidad» se pensó para el Estado publicando algo. Si publica el Tablero, el costo de dejar de hacerlo lo paga el proyecto, no el gobierno.
Hay que construir el archivo, el registro y una edición anual firmada. El costo de salida de verdad es el pedido.

## Ataques

| # | Sombrero | Ataque (premisa → mecanismo → consecuencia) | ¿Y después qué? ×3 | Clase | Arreglo | ¿Aguanta 2 pasos? |
|---|---|---|---|---|---|---|
| 1 | Periodista | Ejemplo: los datos de octubre de 2026. La base y sus factores salen todos los días, con 1–3 días hábiles de atraso: octubre está cerrado hacia el 5/11 `[S]`. La Ciudad publica unos días antes que el instituto `[M]`. El instituto publica a mitad de mes (septiembre salió el 13/10) `[S]`. Lo fiscal sale 2–3 semanas después del cierre `[S]`: el de octubre, hacia el 18/11 `[E]`. Con dos firmas, la fecha fija cae hacia el 25/11 `[E]` | 1) Para entonces el índice tiene doce días y la base, veinte. 2) Nadie entra para enterarse. 3) Para verificar, voy directo al archivo del instituto | FATAL para la forma mensual | Sacar la edición mensual | Sí. 1) ¿Se pierde la constancia? La cadena de huellas del archivo es la constancia. 2) ¿Se pierde la fecha que se cita? Nadie la iba a citar (#3) |
| 2 | Periodista | Lo que no consigo en diez minutos es qué publicó el Estado y cuándo, con huella, y cuántas veces cambió la regla desde 2016 | 1) Lo primero es un conjunto de datos. 2) Lo segundo, una lista que cambia cuando sale una norma, no cuando termina el mes. 3) Atarlos a una edición mensual suma firmas y no suma uso | GRAVE | El archivo como datos abiertos que se actualizan solos. El registro, actualizado con cada norma, citando InfoLEG | Sí. 1) ¿Quién se entera de una entrada nueva? El que busca cuando la norma ya es noticia. 2) ¿Y si nadie busca? Queda listo para el día que cambie la canasta |
| 3 | Periodista | Las series no las cito: un espejo del instituto es una fuente y un riesgo más, sin nada nuevo. El registro, tal vez: «cuarto cambio de método desde 2016». Mi editor pregunta quién está detrás. El origen declarado es un proyecto con 22 PLANes | 1) Sale el «índice militante» (digesto E `[S]`). 2) Cito la norma, no al proyecto. 3) El proyecto no aparece | GRAVE | Aceptarlo: el registro sirve para encontrar la norma, y lo que importa es que el cambio se vea, no quién lo encontró | Sí. 1) Sin crédito no hay hábito, pero el registro no lo necesita. 2) Sin crédito no hay donantes, pero un archivo estático casi no cuesta |
| 4 | Consultora | Los puntos de los regulados son variación por peso. Bancos y consultoras los calculan el día del dato `[M]`. El informe del instituto ya trae incidencias `[M]`. El peso que usa el plan no está confirmado: 19,4%, de fuente secundaria `[S]` | 1) El profesional lo tuvo dos semanas antes, con interpretación. 2) No va a cambiar por algo más tardío y que no dice nada. 3) Lo único que lo haría cambiar son series largas con versiones guardadas: el archivo | FATAL como diferencial | Sacar P3. Los pesos estimados (2.2) van una vez, como nota de método | Sí. 1) Las tres categorías siguen en el archivo. 2) Si otro lo calcula mal, eso ya pasa hoy |
| 5 | Consultora | ¿Quién necesita reproducir y firmar? Tres casos: un juicio (como las multas de 2011), una serie que se revisa o desaparece, un contrato indexado en disputa. Lo grande pasa una vez por década `[E]`. Lo chico pasa ya: las variables 1229–1231 se cortaron en mayo de 2026 y la versión 3.0 de la interfaz devuelve 410 `[S]` | 1) Para lo chico alcanzan huella y copia de terceros. 2) Firmar todos los meses números que «repite» es un ritual: se comprueban en un minuto. 3) El ritual gasta a dos personas que no existen | GRAVE | Huella y copia de terceros automáticas. Dos firmas por año, sobre la edición anual | Sí. 1) Si le roban la cuenta al autor, prueban la copia ajena y la cadena. 2) Para un número anual falso siguen las llaves afuera (P3) |
| 6 | Consultora | Hogares naturales: la Oficina de Presupuesto del Congreso para gasto y perímetro `[S]`; universidades para los pesos (hay un índice académico con canasta 2017/18 `[S]`) | 1) El método les sale barato. 2) La Oficina tuvo advertencias sobre su autonomía `[S]`. 3) Se entrega el método; el archivo queda afuera | MANEJABLE | Método y registro abiertos y ofrecidos (7.3), sin depender de que los adopten | Sí. 1) Si lo ignoran, no se pierde nada. 2) Si lo adoptan y lo recortan, queda el archivo |
| 7 | Conducta | La frase «una vez publicado es muy caro dejar de publicarlo» habla del banco central publicando el perímetro (paso 2) `[S]`. Pasada al Tablero, lo caro es que deje de publicar el Tablero. El gobierno paga algo solo si un medio cuenta el corte, y el medio se entera por el instituto, no por la marca «interrumpida» | 1) Sin titular entran decenas o pocos cientos por mes `[E]`, los mismos que ya bajan los archivos. 2) Ningún número de meses vuelve eso costo político. 3) El compromiso ata al proyecto | FATAL para la justificación | El producto es el pedido de la etapa 6: que el Estado publique el cuadro consolidado. El registro y la prueba hacia adelante son la evidencia | Sí. 1) Si lo ignoran, queda un pedido sin respuesta: la peor salida, que el spec ya acepta. 2) Si lo adoptan, el costo de salida pasa al Estado |
| 8 | Conducta | En un teléfono, «repite» suena a «lo de siempre», «recalcula» a «el oficial estaba mal» y «contrasta» a «contradice». Dos de las tres insinúan que el instituto miente. El gráfico de regulados invita a restar: 1,9 menos 0,45 `[E]` da «sin tarifazos, 1,5». Es el índice sin regulados que la v2 había sacado, armado de cabeza | 1) La captura circula con la resta. 2) Un bando la llama «inflación real». 3) El otro contesta «índice militante» | GRAVE | Sacar P3 y P4 de la imagen. En lugar de etiqueta, la línea de fuente: archivo, fecha, huella | Sí. 1) La línea no afirma nada, aunque nadie la lea. 2) Sin P3 ni P4 la imagen sobra, lo mismo que dice #1 |
| 9 | Conducta | «Escribí el tuit» le pide un titular a una página hecha para no tenerlo: mide la consigna. Y veinte personas reclutadas por el proyecto son gente cercana | 1) Si aparece un veredicto, no se sabe si viene de la página. 2) Si no aparece, no prueba nada. 3) La compuerta D se abre o se cierra por ruido | GRAVE | Dos grupos de 20 reclutados afuera: captura contra gráfico del instituto, 10 segundos en el teléfono. Preguntas: «¿qué dice?», «¿quién lo hizo y qué piensa?». Se cuentan veredictos, autor equivocado y restas | En parte. 1) Con n=20 solo se ven diferencias grandes `[E]`: filtra, no prueba. 2) Si la captura sale peor que el gráfico oficial, no se publica, como en #1 |
| 10 | Conducta | Un nombre neutro no atrae a nadie. Atraen el hábito y la cita, y no hay cita (#3) | 1) Sin cita no hay hábito. 2) A un conjunto de datos lo nombran las notas de método. 3) Alcanza con un nombre que diga qué es | MANEJABLE | «Archivo de publicaciones estadísticas oficiales» | Sí |

## Las preguntas finales

**(a) La forma más fuerte.** Decido cuatro piezas:

1. **El archivo**: descarga sola, huella, nada se pisa, copia en un tercero. Funciona porque ya hay series que desaparecen (#5). Y cumple la meta 8 del destino («años publicando sin interrupciones») sin trabajo mensual.
2. **El registro de cambios de regla**: lo único citable. Responde al escenario «todo en verde», donde cada trampa era un cambio de regla.
3. **Una edición anual firmada**, con la descripción y la prueba hacia adelante. Las dos preguntas que el §9 le da al Tablero se contestan una vez, no todos los meses. Una firma por año es algo que dos personas pueden sostener.
4. **El pedido**, apoyado en las tres anteriores.

Descarto la página mensual. ¿La anual se olvida? Sí, pero el registro se consulta cuando hay atención. ¿Se pierde el compromiso mensual? Ataba al proyecto (#7). Aguanta.

**(b) «No depende de nadie».** Vale para el acto de publicar, no para el efecto. Todos los insumos son del Estado: si el instituto se calla, no hay nada que repetir. Las firmas dependen de dos personas que hoy no están, y el costo de salida, de lectores que no llegan. Lo único que no depende de nadie es el archivo automático, y el plan lo trata como herramienta, no como producto.

## Lo que no hay que tocar

- Nada de veredictos, colores, relevamiento propio, plata ni datos personales.
- Las llaves afuera (P3).
- La conciliación contra los totales oficiales (P5).
- El manifiesto encadenado y nunca pisar un original.
- Nada de PDF (P11) y P12.
- El registro con cita de InfoLEG.
- La prueba hacia adelante.
- «Lo que este plan no resuelve».
- D6.

## Qué me haría cambiar de opinión

1. Que el informe del instituto no traiga la incidencia por categorías y que nadie la publique gratis el mismo día. Aun así, queda el riesgo de la resta (#8).
2. Tres periodistas de medios de líneas distintas que se comprometan por escrito a usar la captura mensual.
3. Un recuento que muestre que probar qué publicó el Estado se necesita todos los meses, no una vez por década.
