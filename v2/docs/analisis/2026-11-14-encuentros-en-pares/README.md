# Encuentros en pares: lo que las alianzas de los juegos le dejan a la primera campaña

**Fecha:** 14 de noviembre de 2026 · **Versión 2**, después de dos revisiones en contra.
**Pedido:** Juan jugó *Age of Z: Origins* y *Last War* y quiere llevar la mecánica de alianza (gente que se organiza y hace junta lo que nadie haría sola) a acción cívica real, conectada con «Mi Argentina ideal».
**Qué se leyó:** `origin/main` (`c025bcf4`):
- la auditoría del 11/11 (`v2/docs/analisis/2026-11-11-auditoria-campanas/README.md`);
- la spec del 19/10 (§4, §5, §10, §11);
- `docs/DEUDAS.md` (D-071, D-138, D-165 a D-180);
- las specs de capacidades, reservas, campo, sumarse y ejecución;
- las ADR, `scripts/content/glosario.ts`, el estado de `apps/mobile`;
- las listas de lo que ya cayó (auditoría §7 y `docs/demos/2026-11-10-la-imprenta-abierta.html` §04).

**Revisión en contra:** dos revisores independientes, uno contra la ley escrita y los hechos, otro contra el abuso, la privacidad y la viabilidad. Cada defecto que se usa acá lo volví a leer en el código. La v1 se llamaba «La ronda» y cayó en buena parte: la §9 dice qué cayó y por qué.
**Estado:** borrador para decidir. Nada adoptado. Ninguna propuesta toca D1–D4 ni la ADR 0009, salvo donde se dice.

---

## 0. En una frase

Lo que sobrevive de las alianzas no es el juego. Son tres cosas de cómo se organiza la gente:
- **mucha gente que organiza**, en vez de una sola;
- **a la misma hora**, en dos lugares distintos;
- **con un guion**.

Aplicadas a la primera campaña, dan **encuentros en pares, simultáneos, en dos regiones**. Es el piloto F que la auditoría ya pedía, hecho de forma que lo puedan repetir otras personas además de Juan.

Esto **no** resuelve por sí solo la cuenta que no cierra (D-165), y no es un mecanismo nuevo. Antes del primer encuentro real hay compuertas que son código y decisiones de Juan (§4). Sin ellas, un par de salas alcanza para fabricar un «Lo que nos une», y una sola persona con mala intención también.

---

## 1. Lo que hay hoy

| | |
|---|---|
| Producción (11/11) | 0 aportes vigentes, 0 opiniones, 0 campañas propuestas |
| Calendario | La edición 1 recibe hasta el domingo 28/2/2027; la primera devolución es el lunes 15/3. **La campaña no termina ahí**: sigue con una edición nueva cada tres meses (`packages/db/scripts/campana-nacional/contrato.ts:137`). Antes del 1/3 hay que arreglar C8/D-177, o la edición 2 nace rota |
| Regla de Ver | Un aporte aparece con 20 opiniones y al menos dos regiones con 5 cada una; para «Lo que nos une», además, 7 de cada 10 en cada una (`civic-core/src/vision/leer.ts:15-19`). El único piso es por aporte: no hay piso de personas ni de dispersión |
| El reparto | Primero lo que tu región no completó; después, lo que tiene menos respuestas; **a igualdad, lo más viejo** (`civic-core/src/pila/tanda.ts:59-61`, `db/src/repositories/pila.ts:153-156`) |
| Lo que se ve después de responder | «Vos y N…» con el número exacto, sin umbral (`MiArgentinaIdeal/mirar/avisos.ts:27-30`) |
| Reportes | 13 reportes de actores con 5 respuestas o más retiran un aporte solos (`UMBRAL_REPORTES`, `shared/participacion/pila.ts:14`) |
| Límites | 120 pedidos por minuto por IP en todo `/api` salvo Mirar (`api/src/lib/config.ts:49`; D-138 ya pide subirlo para un encuentro). El techo de actores por red (D-071) no está escrito en ningún lado |
| Campañas propuestas | A las 50 personas nuevas pasan **a revisión**, no se abren: abrir es de Juan (§11). C1 ya está arreglada (D-172); faltan C3, C6 y C8 |
| Escucha presencial | **Ya existe** en las tareas de una iniciativa: canal `presencial`, «Cómo se convocará y a quiénes puede dejar afuera» (`Iniciativas/TareaFormulario.tsx:46-57`). El resultado lleva observaciones, ausencias y límites, y lo verifica otra cuenta (`shared/validation/gestion-iniciativas.ts:95-108`) |
| Algo parecido a una tarea con cupo | Una capacidad de tipo tiempo, con cantidad, que se reserva para una tarea (`db/src/schema/capacidades.ts:36,77-80`) |
| QR | No hay ninguno en `apps/web`. `qrcode` es dependencia de la API, por el 2FA |
| Palabras | «ronda» y «convocatoria» están prohibidas en pantalla (`glosario.ts:79`, la palabra es «campaña»). «Equipo convocante» ya es texto de la API, y «grupo» es lo que junta aportes parecidos (`glosario.ts:108`). **«Encuentro» está libre** |

---

## 2. Lo que se trae de los juegos, y lo que no

La spec de El Registro (R7) empieza con «El juego se va entero», y en lo que se va incluye los rangos. Esta propuesta lo respeta: **no trae ninguna capa de juego**. Trae formas de organizarse que existen desde antes de los juegos y que los juegos ponen muy a la vista.

| En el juego | Acá | Veredicto |
|---|---|---|
| El rally: alguien fija lugar y hora y otros se suman | El encuentro: alguien organiza a 20 adultos en un lugar | Sirve |
| El asedio: todos conectados **a la misma hora** | **Los dos encuentros del par, el mismo día y a la misma hora** | Sirve, y hace falta por aritmética (§3.3), no por urgencia |
| Los oficiales de la alianza | Una figura: quien organiza el encuentro. Sin rangos | Sirve, recortado |
| Guerra entre servidores, liga entre clubes | — | No: es una tabla de grupos, y un grupo con resultado propio es «la mesa» |
| Puntos, medallas, «primeras veces» | — | No: R7, la libreta cayó el 10/11, el catálogo de sellos está cerrado |
| Una hora nacional con reloj | — | No: «urgencia fabricada» cayó el 10/11; las cuentas regresivas van en días |
| El chat de la alianza como canal de aviso | — | No: el grupo de WhatsApp de quien organiza sería una lista con nombre de quienes fueron a un encuentro de ¡BASTA!. Va una tarjeta impresa (§3.5) |
| Bot de WhatsApp, escuelas, app nativa | — | No: ADR 0009; regla de menores (D-180, D-057); la app del teléfono es sólo local |

---

## 3. El encuentro

### 3.1 Qué es

Un encuentro reúne a unos 20 adultos en un lugar que ya tiene vida propia: un club de barrio, una sociedad de fomento, una biblioteca popular, una cooperativa. Para que vengan 20, hay que invitar a unos 40, porque en un evento gratis falta casi la mitad.

En la primera tanda de encuentros **no van centros de jubilados**: quien no puede usar el teléfono necesita el canal asistido, que es una edición nueva de las reglas (spec §4, línea 241). Ayudar desde el teléfono de otro junta dos personas en un mismo actor, y quien ayuda ve respuestas que son dato sensible.

### 3.2 El guion (75 minutos)

| Minutos | Qué pasa |
|---|---|
| 0–10 | Para qué es; que nadie ve el teléfono de otro; que la opinión política es dato sensible y qué hace el sitio con ella; que es para mayores de edad |
| 10–30 | Escanear el QR (o tipear la dirección corta), el consentimiento, la cesión y **un aporte** |
| 30–55 | **Una tanda de Mirar.** Después, «quien quiera, otra tanda», sin insistir. La spec dice que la segunda tanda «no se ofrece sola» (línea 193): una persona que la ofrece es lo mismo que el botón que la spec no quiso poner, así que se ofrece una vez y no se empuja. Esto debilita la aritmética, y se acepta |
| 55–75 | Ver; la tarjeta impresa con la fecha de la devolución (§3.5); quien organiza anota cuántas personas vinieron |

**Lo que el guion prohíbe:** decir cómo responder, leer aportes en voz alta, mirar el teléfono de otro, anunciar el lugar y la hora en público (§4.1).

### 3.3 Los pares, y la cuenta

**El mismo día y a la misma hora.** Si los dos encuentros son en días distintos, cada sala contesta primero sus propios aportes. El reparto trae lo que tu región no completó y, después, lo que tiene menos respuestas. El segundo encuentro llega con aportes nuevos sin respuestas y los contesta antes que los del primero. Encima, nadie recibe su propio aporte, así que en una sala de 20 cada persona ve como mucho 19 ajenos, todos de su región.

A la misma hora, cada persona ve unos 39 aportes, de las dos regiones.

**Dos regiones, no cuatro.** El piso B de la auditoría, si Juan lo adopta, pide por ejemplo 30 personas en cada una de dos regiones. Con pares en cuatro regiones, ninguna llega. Hacen falta **cuatro encuentros en dos regiones, dos por región, en dos sábados**: un par por sábado.
- **Totales:** unas 80 personas, 40 por región, en dos días distintos.
- **Por qué dos por región:** así una región nunca es una sola sala, y eso protege también contra §4.3.
- **Lo que falta para llegar a 100:** con los 80 de los encuentros no alcanza; el resto tiene que venir de afuera, por el enlace.

**Lo que da la cuenta.** El revisor de viabilidad simuló el reparto con el código de `tanda.ts` (`scratchpad/sim/ronda.py`, fuera del repo):
- **Pares de 20 + 20 a la misma hora, unos 45 segundos por papelito y tres tandas:** entre 25 y 30 de los 40 aportes juntan 20 opiniones.
- **Con 10 + 10:** ninguno.
- **A 70 segundos por papelito**, que es lo realista en un teléfono barato con el wifi cargado, la mediana baja a 17 respuestas.
- **Con una sola tanda obligatoria**, como pide §3.2, no está medido.

Lo único seguro es que **un par chico no produce nada y un par grande produce resultados que salen casi enteros de dos salas**. Por eso las compuertas de §4.2 van antes.

### 3.4 Contar cabezas

Antes de inventar algo, hay que mirar la escucha presencial que ya existe. Quien organiza la registra como una tarea de iniciativa:
- canal `presencial`;
- cómo se convocó y a quién puede dejar afuera;
- el resultado, con cuántos vinieron, ausencias y límites, verificado por otra cuenta.

Es un conteo agregado y no guarda a nadie.

**Lo que falta evaluar:** si una iniciativa es el lugar correcto para la campaña nacional. Si no lo es, se cuenta en papel y Juan lo dice en la devolución: «De las N personas, M vinieron a cuatro encuentros organizados». Ese dato lo escribe una persona y no lo calcula el sitio. Le contesta de frente al periodista que diría «son cuatro salas».

**Por una campaña propuesta (§11), no:** exige C3, C6 y C8 antes, y mezcla dos cuentas distintas.

### 3.5 El 15 de marzo

Cada persona se lleva una **tarjeta impresa** con tres cosas:
- la fecha de la devolución;
- una **dirección corta**, para teléfonos que no leen QR;
- un **QR estático** a esa dirección (no uno «dinámico» de un servicio que redirige y registra).

El sitio no guarda contactos, y quien organiza tampoco arma una lista.

El 15/3 es lunes: la lectura en voz alta (auditoría §6.7) queda para el encuentro siguiente, y **sólo si se llegó al piso**.

La lista de un solo uso (G) sigue siendo decisión de Juan, y la auditoría la pone antes del piloto (§8.4).

### 3.6 Después: el encuentro que hace

Cuando un aporte entra en «Lo que nos une», las capas 2 a 4 (spec §6) abren el trabajo físico. Antes de proponer una «tarea con cupo» nueva, hay que probar si alcanza con lo que existe:
- una capacidad de tipo tiempo («doce personas, el sábado de 9 a 13») reservada para una tarea;
- las tareas que se ofrecen en «Sumarme a una tarea»;
- la evidencia verificada.

Recién si no alcanza, una spec, **después del 15/3**.

---

## 4. Las compuertas: lo que tiene que estar antes del primer encuentro real

### 4.1 Que no se pueda sembrar la primera tanda

A igualdad de respuestas, el reparto trae primero lo más viejo. Supongamos que alguien conoce la fecha y el lugar:
- La noche anterior publica diez aportes desde actores nuevos. Eso es gratis por D-071, y el techo de aportes es de 150 por hora por IP.
- Esos diez llenan la primera tanda de las 40 personas de las dos salas.
- Quien organiza el encuentro no necesita que nadie de la sala lo ayude.

**Arreglo:** desempatar por un hash público de (aporte, actor) en lugar de por antigüedad. Es un cambio en `ordenarCandidatos` y en el `order by` de `pila.ts:156`.
- Es compatible con la spec («la misma oportunidad que el primero», línea 200), pero cambia `tanda.test.ts` y la frase de `ver/formato.ts:119`.
- Es más barato que el sorteo A, y no lo excluye.
- **Además:** los encuentros no se anuncian en público.

### 4.2 Que el primer resultado no salga de dos salas

- El piso B, **con una condición de dispersión**: por ejemplo, opiniones de al menos tres días distintos y de al menos tres provincias. Y **el N en cada renglón**.
- Sin piso, un solo par de 20 + 20 llena Ver el mismo sábado.
- La provincia la declara quien opina en cada pedido (`pila/service.ts:139-146`): una sala donde la mitad elige otra provincia cumple la regla federal sola. **El par es un acuerdo de buena fe, no un control.**
- Además, D-169: hoy «Lo que nos une» no mira las opiniones sin región.

### 4.3 Que una sala no vea cómo juzgó a sus vecinos

En una sala de conocidos, «Vos y N dijeron que no», sin umbral, muestra en vivo cómo se partió la sala sobre el deseo de alguien que está sentado ahí.
- **«Tu aporte»** le da a su autora números que salen sólo de sus vecinos.
- **Las columnas por región de Ver** (`LoQueNosUne.tsx:34`, `DondeNoCoincidimos.tsx:18-46`) son el resultado de una sala si la región es una sala.

Es la misma objeción que tumbó a «la mesa», con 20 personas en lugar de 8.

**Arreglo:**
1. **Dos encuentros por región** (§3.3), y en lo posible aportes de afuera en la pila antes del primero.
2. **«Vos y N» callado por debajo de 5**, como el resto del sitio. Es un cambio en una regla de la spec, y lo decide Juan.

### 4.4 Que una sala no pueda retirar aportes

Después de una tanda, cada persona de la sala ya cuenta para reportar. Trece de ellas bastan para retirar cualquier aporte, incluidos los del otro encuentro.

**Arreglo:** que los 13 vengan de al menos dos regiones, o que durante los encuentros el retiro lo confirme Juan. Esto toca **D3, que es una decisión firme de Juan**: sólo él la cambia.

### 4.5 Que la sala entre

- Hoy D-071 no frena nada, porque el techo no existe. **El día que se escriba**, 20 actores por hora por red dejan afuera a la persona 21 de una sala en el mismo wifi. Con redes móviles que comparten direcciones, el problema puede ser más amplio; eso no está medido.
- **D-071 y los encuentros se diseñan juntos.** Una idea: tarjetas impresas de un solo uso que salteen el techo, guardadas sin el id del encuentro.
- **Hoy sí pega el límite general**: 120 pedidos por minuto por IP en todo `/api` salvo Mirar. Treinta teléfonos detrás de una IP lo agotan al escanear y al abrir Ver.
- **Arreglo:** subir `RATE_LIMIT_MAX_REQUESTS` para esos días (es una variable de Vercel, la carga Juan) y meter el caso en la prueba de carga (D-138).

### 4.6 Que la privacidad esté escrita

- **La política de privacidad v6** tiene que describir la participación sin cuenta (D-180) y nombrar al responsable legal (D-057).
- **La edad**, al menos declarada en la primera pantalla. Un club o una parroquia traen chicos de 16 y 17, que votan pero no son adultos para esta regla.
- **Nada de esto es código**, y no se cierra en dos semanas.

### 4.7 Lo que la auditoría ya ponía antes del piloto

- **E:** «Compartir mi aporte» lleva al aporte y pregunta la provincia.
- **G:** la decisión sobre el aviso de la devolución.
- **La prueba con cinco personas.**

---

## 5. Calendario

| Cuándo | Qué |
|---|---|
| 16/11–11/12 | Código: 4.1, la parte de código de 4.2 (el piso, si Juan lo adopta), D-169, y E. Juan decide A, B, 4.3, 4.4 y G |
| Antes del 12/12 | **La prueba con cinco personas, con el prototipo** (`docs/demos/2026-10-19-mi-argentina-ideal.html`, que trae 44 aportes escritos a mano). Con la base vacía, cada una vería cuatro aportes como mucho y no se mediría nada. Se cronometra cuánto lleva cada papelito y cada tanda en el teléfono de cada uno |
| **Sábado 12/12** | **Ensayo del guion con el prototipo, no con producción.** Unas 15 personas en una sala real, con el wifi real. Se mide el tiempo, la conexión y el guion. No se guarda nada y no se siembra nada (V1 intacta) |
| Enero | Política v6, D-071 y 4.5, prueba de carga, C3, C6 y C8 antes del 1/3. Juan consigue a **cuatro personas que organicen, dos por región** |
| **Sábados 20/2 y 27/2** | **Los dos pares, si todas las compuertas de §4 están cerradas.** Si no, van a la edición 2 |
| Lunes 15/3 | La devolución. Juan dice cuántas personas vinieron a encuentros |
| Edición 2 (marzo a mayo) | Con las clases empezadas hay más gente disponible que en febrero. Si febrero no llegó, **ésta es la fecha natural**, no una oportunidad perdida |

---

## 6. Código, en orden

1. Desempate por hash (4.1), con sus tests.
2. El piso con dispersión y el N en cada renglón (4.2), si Juan lo adopta. Es una enmienda de la spec §5.
3. «Vos y N» callado por debajo de 5 (4.3), si Juan lo adopta.
4. D-169 y E, que ya estaban pedidos.
5. D-071, diseñado contra el caso de la sala (4.5).
6. Un QR estático en la página de la campaña. Hace falta una dependencia en la web o un endpoint en la API: hoy `qrcode` sólo está en la API. Y una página imprimible con el guion y la tarjeta, de contenido fijo.
7. Después del 15/3, y sólo si las capacidades no alcanzan: la tarea con cupo.

**Lo que no se construye:** grupos, resultados por encuentro, conteos por encuentro en pantalla, rankings, perfiles, avisos nuevos.

---

## 7. Lo que decide Juan

1. Si los encuentros en pares son la forma del lanzamiento en persona.
2. A (el sorteo) o el desempate por hash, o los dos.
3. B: el número del piso y la condición de dispersión.
4. «Vos y N» por debajo de 5.
5. Los reportes durante los encuentros (toca D3).
6. G: el aviso de la devolución.
7. Si la escucha presencial de una iniciativa es el lugar para contar los encuentros.
8. Quiénes son las cuatro personas que organizan.
9. Febrero o la edición 2.

Lo honesto sobre el punto 8: cuatro personas que organizan no es menos trabajo que cien participantes. El trabajo cambia de forma: cada una tiene que invitar a unas 40 personas, y Juan tiene que elegirlas con cuidado. En el año de las elecciones de 2027, el presidente de un club o una parroquia es un actor político. **Lo que se gana es llegar a otra región, no ahorrar esfuerzo.**

---

## 8. Deudas que salieron de esto

Son tres defectos sin entrada en `docs/DEUDAS.md`. Ese archivo está más adelantado en `main` (llega a D-181) que en este checkout, así que van ahí y no acá.

- **A igualdad de respuestas, el reparto trae lo más viejo.** Quien conoce la fecha de un encuentro siembra la primera tanda de todas las personas presentes (`tanda.ts:61`, `pila.ts:156`).
- **«Vos y N» muestra el número sin umbral** (`mirar/avisos.ts:27-30`). En una sala de conocidos dice cómo se partió la sala sobre el deseo de un vecino.
- **Trece reportes de una misma sala retiran cualquier aporte**, también los de otra región (`pila-gestion.ts:90-109`, `UMBRAL_REPORTES`).

## 9. Lo que cayó en la revisión (v1 → v2)

| La v1 decía | Por qué cayó |
|---|---|
| Se llamaba «la ronda» y quien la armaba, «convocante» | «ronda» está prohibida por el glosario; «convocante» ya nombra al equipo de una campaña |
| «Tres tandas» cerraban la D-165 | Una sala sola no puede: nadie recibe su propio aporte, y el segundo encuentro de un par en otro día contesta lo suyo primero. Además, empujar tres tandas va contra la spec, línea 193 |
| Seis encuentros en cuatro regiones alcanzaban el piso B | Ninguna región llegaba a 30. Ahora son cuatro encuentros en dos regiones |
| «Ninguna sala ve qué contestó la otra» | Ver muestra una columna por región, y si la región es una sala, la columna es la sala |
| El grupo de WhatsApp de quien organiza era el aviso del 15/3 | Es una lista con nombre de quienes fueron a un encuentro de ¡BASTA!. Ahora es una tarjeta impresa |
| Pedir datos móviles salvaba a la sala del techo de D-071 | El techo hoy no existe; lo que pega es el límite general. Y las redes móviles también comparten direcciones |
| Primer par el 12/12 | Las compuertas no cierran en cuatro semanas. El 12/12 queda como ensayo con el prototipo |
| 28/2 era «una sola oportunidad» | La campaña sigue con una edición cada tres meses |
| «No hay registro de asistencia» | Existe la escucha presencial de las tareas, con resultado verificado |
| «Le faltan C1, C3, C6 y C8» | C1 está arreglada (D-172) |
| Una campaña propuesta «abre» con 50 | Pasa a revisión; abrir es de Juan |
| El progreso es territorial (R7) | R7 empieza con «El juego se va entero», y eso es lo que había que responder primero |
| Se saltaba E y G | La auditoría los pone antes del piloto |

## 10. Lo que no verifiqué

- Que una tanda obligatoria más una ofrecida produzcan algo en un par de 20 + 20. La simulación del revisor mide tres tandas.
- Si una iniciativa sirve para contar los encuentros de la campaña nacional.
- Si una capacidad de tipo tiempo cubre el caso de «doce personas el sábado».
- Cuánto comparten direcciones las redes móviles en la Argentina.
- Si la tarjeta, el registro en papel o la escucha presencial convierten a quien organiza en encargada de los datos ante la ley. No es dictamen.
