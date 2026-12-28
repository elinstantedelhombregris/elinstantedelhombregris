# Revisión hostil 1 del plan del Tablero: fraude y operación

## Veredicto

Tal como está escrito, el plan no publica nunca. Y si publica, las firmas no protegen lo que dicen proteger: quien administra el repositorio también administra la lista de firmantes y el verificador.
La propiedad que no se negocia (nadie publica solo un número falso *verificable*, y cualquiera reproduce cada número) entra en una versión de ocho a diez semanas, con dos personas y no con cuatro.
Hay que sacar la segunda implementación, el vigía horario, la entidad previa, las compuertas 4 y 5 y la cadencia semanal. Hay que dejar el archivo de crudos, las ediciones inmutables y las etiquetas.

## Ataques

| # | Ataque (premisa → mecanismo → consecuencia) | Tres «¿y después qué?» | Clase | Arreglo | ¿Sobrevive el arreglo? |
|---|---|---|---|---|---|
| 1 | El fundador es administrador del repo y del dominio → la lista de llaves autorizadas, el flujo de publicación y el JS del sitio que «lee solo ediciones firmadas» viven en el mismo repo → con su cuenta robada, un atacante cambia las llaves, firma solo y el sitio verifica «bien» | 1) El vigía compara contra «la última edición firmada»: si saca las llaves del repo, valida la falsa. 2) Si avisa, avisa a un firmante externo que no tiene acceso al DNS ni al hosting: alerta sin autoridad, lo que el propio plan llama teatro. 3) La prensa cita el número durante horas y la fe de erratas llega después | FATAL | Fijar las llaves afuera. El conjunto de llaves públicas va en el método registrado (huella en dos lugares ajenos), y cada cambio de llaves lo firman dos de las llaves vigentes. El verificador del firmante externo trae las llaves escritas en su propia copia. La copia que vale es el manifiesto espejado en otro host; el sitio es una comodidad | En parte. Un sitio alterado se sigue pudiendo mostrar. Lo que ya no se puede es fabricar un número que *verifique*. Hay que decirlo así en la página: «si no verifica, no es nuestro» |
| 2 | La rama protegida exige que lo revise otra persona, y no hay otra persona → el administrador saltea la protección o crea una segunda cuenta que aprueba | 1) Pasa la primera semana. 2) Queda como costumbre. 3) La compuerta 0 «falla bien» en la prueba y en la práctica no rige | GRAVE | Proteger lo único que importa: que la publicación exija firmas, no que el código tenga revisión. Que el fundador integre su propio código con commits firmados, sin fingir un segundo par de ojos | Sí. Un código malo sigue necesitando una segunda firma para salir |
| 3 | P9: la candidata queda a la vista en el repo público antes de firmarse → si el trabajo programado calcula mal, el número falso ya es público | 1) Alguien hace una captura: «el Tablero dice X». 2) Las firmas llegan después y desmienten. 3) Lo que se cita es la captura. Los dos de tres no impidieron nada | GRAVE | La candidata se arma en privado (máquina local o repo privado) y sale a la vista recién firmada. Con datos que ya son públicos, que los firmantes la vean antes no le da ventaja a nadie | Sí |
| 4 | Dos de tres sin protocolo de firma → el firmante recibe una huella y la firma | 1) A los dos meses firma sin abrir nada. 2) La firma certifica que el código del fundador corrió, no que el número sea correcto. 3) Nunca rechaza una edición, así que el control se vuelve decorado | GRAVE | Lista de diez minutos, escrita: correr `reproducir` desde el crudo archivado y comparar la huella; abrir a mano el archivo oficial y cotejar tres celdas elegidas al azar por él; explicar toda variación mayor que el umbral. Se rechaza si falla cualquiera | Sí, si la cadencia es mensual. Con ediciones semanales y voluntarios, el cansancio vuelve al punto 1 |
| 5 | Dos implementaciones de la misma persona, escritas por sesiones de IA con el mismo documento → los cálculos son sumas y cocientes; el error está en leer planillas y PDF, y el lector (T3) es uno solo | 1) Las dos consumen las mismas filas mal leídas. 2) Las ambigüedades del método las resuelve el mismo autor, y los modelos comparten sesgos. 3) El error sale certificado dos veces. Además, con el repo público nadie puede probar que la segunda sesión no leyó la primera | FATAL como control (teatro); MANEJABLE como costo | Reemplazarla por un oráculo externo, el propio Estado: el nivel general reconstruido desde las tres categorías contra el publicado; las partidas de B2 contra el total del balance; G1 contra el total del comunicado. Si cierra con un residuo menor que el fijado, pasa | Sí. Atrapa justo los errores de lectura, que es donde está el riesgo |
| 6 | D5 pide Python «sin dependencias», y el balance trae `.xls` viejo y PDF → para leerlos hacen falta bibliotecas de terceros | 1) Se suma una biblioteca de PDF sin fijar la versión. 2) Una actualización cambia cómo extrae las columnas. 3) Hay un número corrido y nadie lo nota, porque las dos implementaciones lo leen igual | GRAVE | No leer PDF. Usar la API v4.0 y la planilla histórica. Fijar las versiones con su huella y guardar una copia de las bibliotecas. Una serie que solo existe en PDF queda afuera hasta que haya planilla | Sobrevive, pero B2 puede quedar afuera (el `[?]` de los cortes). Es aceptable |
| 7 | Compuertas que no se pueden pasar → la 4 pide dos replicadores externos por mes; la 3, una persona ajena que reproduzca | 1) Nadie replica todos los meses a un proyecto desconocido. 2) La etapa 5 (los hechos) no llega nunca. 3) El criterio 6 manda «revisar si vale la pena» a los doce meses | FATAL para las etapas 5 a 7 | La réplica se vuelve un indicador que se publica, no una compuerta. La compuerta 3 queda, porque una persona alcanza | Sí |
| 8 | Compuertas que se pasan de mentira → la 0 la hace «alguien que no escribió el sistema», y en la práctica será otra sesión de IA. El prerregistro de 2.1 es sobre datos de 2018 a 2023 que el autor ya conoce | 1) El ataque de prueba falla porque se diseñó para fallar. 2) El prerregistro de una prueba hacia atrás no prueba nada. 3) Se publica «pasó» | GRAVE | Decir que el prerregistro solo vale para datos futuros. La compuerta 0 la hace el firmante externo, con el protocolo del punto 4 | En parte. Sigue siendo un amateur atacando, pero al menos no es el autor |
| 9 | Etapa 0 → entidad, seguro, abogado y tres personas antes de cualquier número. Una asociación civil necesita comisión directiva y órgano de fiscalización, más gente que la que pide el plan, y lleva meses de inscripción | 1) Las etapas 1 y 2 las construye la IA y se archivan. 2) La edición cero espera. 3) El plan queda como el undécimo documento de la moneda | FATAL | Escalar los controles según el riesgo real. Republicar series oficiales sin calificarlas es «casi indemandable» según los propios litigantes. Lo riesgoso es la capa 2. La entidad se deja para antes de los hechos, no antes de las series. Para empezar, una consulta paga sobre el aviso legal del banco central | Sí. El ataque «es un blanco con DNI» sigue, pero la entidad no lo resuelve en lo reputacional |
| 10 | La edición cero se publica «con un revisor» y sin las firmas → es el número con más carga política (2018-2023, dos gobiernos), y sale sin los controles que el plan exige «antes del primer número». Lo más probable es que salga por la bitácora de v2, que se despliega sola con cada push | Contradicción interna. 2) La atacan. 3) El primer número del proyecto salió por el canal del que el plan dice huir | GRAVE | La edición cero sale como edición 0 del repo nuevo: firmada, con crudos y `reproducir`. v2 solo la enlaza | Sí |
| 11 | El criterio 1 dice que tres ediciones seguidas sin firma cierran el proyecto, y las ediciones son semanales → diciembre y enero, o un firmante hostigado que renuncia | 1) Tres semanas de vacaciones bastan. 2) Un adversario no necesita romper nada: le alcanza con presionar a un voluntario. 3) Se cierra o se viola el criterio en el primer verano | GRAVE | Cadencia mensual (casi todo es mensual). Tres firmantes reales para un umbral de dos, con un suplente | Sí, si existe el suplente |
| 12 | El criterio 5 cierra el proyecto si entra un aporte por encima del tope → cualquiera puede depositar de más en la cuenta de la entidad | Botón de apagado gratis. 2) Lo aprieta quien quiere apagarlo. 3) Se cierra o se ignora el criterio | GRAVE | Devolver el excedente dentro de los cinco días y publicarlo. Se cierra solo si el aporte se acepta | Sí |
| 13 | Un subdominio del proyecto ¡BASTA!, que tiene veintisiete PLANes y uno monetario → el plan dice «no es de un bloque» | 1) «Índice militante» se escribe solo. 2) El primer número le sirve a un bando. 3) Nadie de afuera replica | GRAVE | Dominio propio y neutro. Declarar el origen en la página, sin esconderlo | En parte. El origen se puede buscar igual |

## La versión mínima que yo sí publicaría

1. Un repo público aparte, con espejo automático en un segundo host y depósito en Software Heritage. Que no despliegue nada de v2.
2. Descargador y archivo de crudos con huella, sin pisar nunca un archivo, durante cuatro semanas (compuerta 1, intacta).
3. Cuatro series al principio: P1 y P2/P3 (si se confirma la ponderación), B1 desde la API y G1. Sin PDF.
4. Un lector y un cálculo, con conciliación obligatoria contra los totales oficiales del punto 5. Si el residuo pasa el umbral, no hay edición.
5. Un manifiesto encadenado y un solo comando `reproducir` que, desde los crudos archivados, dé la misma huella.
6. Las llaves fijadas afuera, como en el punto 1. Firma 2 de 3: el fundador, una persona externa y un suplente. Cadencia mensual, con el protocolo de diez minutos del punto 4.
7. La candidata se arma en privado y sale firmada a hora fija.
8. Dos protocolos (error publicado; fuente cortada o con otro formato) y los criterios 1, 2, 3 y 7, con las correcciones de arriba.
9. Publicar la edición 0 (la prueba hacia atrás) por ese mismo circuito. Después, la mensual.
10. Para más adelante: los hechos, la entidad, el abogado de cabecera, el pedido al Estado y los fondos.

Calendario: las semanas 1 a 4 corre el descargador. De la 2 a la 6, el cálculo y `reproducir`. En la 6 se suma el firmante externo. La primera edición firmada sale en la semana 8 a 10.

## Lo que no hay que tocar

- El archivo de crudos con huella que no se pisa nunca. Prueba qué publicó el Estado y cuándo, aunque el Estado revise después.
- Las ediciones inmutables con fe de erratas visible.
- Las etiquetas Repite, Recalcula y Contrasta, y que ninguna diga «mide».
- Sin colores ni adjetivos en la capa de series.
- Sacarlo de v2. La plataforma se despliega sola con cada push, y endurecerla cuesta más.
- Que una fuente cortada no se rellene.
- El criterio 7: una intimación no lo apaga.
- Los rangos por perímetro, sin margen de error.
- Que no toque plata, ni datos de personas, ni datos con secreto.

## Tres cosas que me harían cambiar de opinión

1. Que haya dos personas con nombre y tiempo comprometido por escrito. Entonces el 2 de 3 completo es viable desde el principio.
2. Que los números se vayan a usar en contratos o los mire el mercado a hora fija. Entonces el modelo de manipulación justifica el plan pesado.
3. Que la etapa 2 muestre que el perímetro B3 exige decisiones de clasificación. Entonces una segunda implementación hecha por una persona de afuera, no por IA, se vuelve imprescindible.
