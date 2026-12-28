# ¡BASTA!, el juego que juega un país

**Fecha:** 16 de noviembre de 2026.
**Pedido:** «¿Cómo gamificamos más la experiencia? Como si ¡BASTA! fuera un juego que juegan las sociedades cuando se cansan de ser lo que son y de vivir como viven. Que sea divertido, que enganche, que dé emoción.»
**Viene de:** `v2/docs/analisis/2026-11-14-encuentros-en-pares/README.md`, que era correcto y no daba ganas.
**Estado:** propuesta para pensar. Nada adoptado. Todavía no pasó por una revisión en contra. La §4 dice qué ideas reabren decisiones tuyas. El 17/11 se sumaron WhatsApp (§9) y las peñas que abren campañas (§10–§11).

---

## 0. En una frase

**El jugador no es la persona: es el país.**
- **El tablero** es el mapa, y arranca gris.
- **El rival** no es nadie: es *lo de siempre*.
- **La partida** se juega por temporadas, cada una con su jefe.
- **Se puede perder.**

Cada persona entra con un oficio y juega para que su provincia salga del gris.

---

## 1. Por qué lo anterior no entusiasmaba

- **El plan de encuentros explicaba un trámite**: guion, compuertas, calendario. Todo cierto, pero sin nada que dé ganas de jugar.
- **Le faltaban las cuatro cosas que hacen un juego**:
  - un tablero que cambia;
  - un rival;
  - algo que se puede perder;
  - un momento en que se revela lo que nadie sabía.
- **El juego anterior (`juego/`, El Cielo) falló por lo contrario.** Era progreso personal pegado encima: brasas, rangos, rachas. Lo sacaste el 4/8 con una regla, R7: «El juego se va entero. El progreso es territorial, no personal».
- **La salida no es volver a la capa personal. Es que R7 sea la regla del juego.** El progreso territorial *es* la partida.

---

## 2. El juego ya está casi entero en el código

Casi todo lo que hace falta existe, pero hoy se presenta como trámite.

| Pieza que ya existe | Lo que es en un juego |
|---|---|
| Gris es «todavía no habló nadie»; brillo y nitidez (El Registro, `civic-core`) | **Niebla de guerra** que se despeja con gente y con hechos |
| Seis regiones y la regla federal | **Condición de victoria** |
| Ningún número antes de responder; umbrales | **Información oculta y revelación** |
| «¿Cuál va primero?» (`TarjetaDuelo.tsx`) y «Lo que va primero» | **Torneo** |
| «El país que falta» y «Completar los de {región}» (`ElPaisQueFalta.tsx`) | **Misión de región** |
| Una edición cada tres meses | **Temporada** |
| La devolución firmada | **Final de temporada** |
| Las capas 1 a 4 (spec del 19/10, §6), que se cuelgan de un aporte con acuerdo | **Niveles que se desbloquean** |
| Campañas propuestas que abren con 50 personas nuevas | **Una incursión que sólo arranca si se llena** |
| Encuentros en pares, a la misma hora | **La incursión de verdad** |
| La bitácora | **La crónica de la partida** |

Lo que falta es la capa que lo convierte en partida: el rival con nombre, el ritmo, el veredicto y la manera de mostrarlo.

---

## 3. El juego

### 3.1 El tablero: el país en gris

Las 24 provincias arrancan en gris.
- **Una provincia se enciende en plata** con gente distinta por habitante (brillo).
- **Se vuelve nítida** con hechos confirmados en el lugar (nitidez).
- **Hombre Gris → plata → Argentina:** el país se enciende con su propio metal.
- **Se ve siempre.** Abrir el sitio es ver el tablero y cuánto falta.

### 3.2 El rival: «lo de siempre»

Cada temporada tiene **un jefe con nombre**, y su barra de vida es un umbral colectivo real. No se inventa nada: es la regla escrita, contada como pelea.

| Temporada | Jefe | Se le gana cuando… |
|---|---|---|
| 1 (edición 1, hasta el 28/2) | **El país mudo** | las seis regiones cuentan: cada una con un piso de personas que opinaron (el piso B de la auditoría) |
| 2 | **La grieta** | aparece el primer renglón de «Lo que nos une» con acuerdo en cuatro regiones o más |
| 3 | **El «no se puede»** | un aporte que une tiene su primer hecho confirmado en el lugar y una tarea hecha |
| 4 | **El olvido** | lo hecho sigue en pie a los 90 días, y alguien fue a mirarlo |

«La grieta» es el jefe que la Argentina entiende sin explicación. Y el arma para ganarle ya está escrita: la regla federal ordena por la región donde un aporte anda peor.

### 3.3 Los niveles del país

**Hablar → Coincidir → Medir → Diseñar → Hacer → Sostener.**

Cada nivel se abre cuando el anterior produce algo. Esto no es decorado: la spec del 19/10 ya cuelga la información nueva de un aporte con acuerdo, «no de un mapa vacío».
- **Desbloquear un nivel es un evento público** y una crónica en la bitácora.
- **Antes de que se abra**, el nivel se ve cerrado, con lo que falta para abrirlo.

### 3.4 Se puede perder

Si la temporada termina sin ganarle al jefe, **la lectura lo dice**: «No le ganamos al país mudo. Faltó Cuyo». La temporada siguiente arranca desde ahí.

Sin derrota posible no hay emoción, y además decirlo es lo honesto: la devolución ya promete contar sus límites.

### 3.5 El ritmo

| Cada… | Qué pasa |
|---|---|
| **Semana** | **El sorteo del lunes** (propuesta A de la auditoría): elige qué aportes lee el país esa semana, con un hash que cualquiera puede comprobar. El domingo se sabe qué cruzó la línea. Es un programa, no una notificación |
| **Mes** | **El Instante**: encuentros en pares en todo el país, el mismo día y a la misma hora. El mapa se enciende en vivo, con la supresión de números chicos. Es la noche de la incursión |
| **Temporada** | **La lectura**: el final, en vivo, con el veredicto sobre el jefe y la crónica |
| **Nunca** | Rachas, castigos por faltar, avisos que nadie pidió, relojes que corren en segundos |

### 3.6 La Copa

En las dos últimas semanas de la temporada, los aportes que encabezan «Lo que va primero» entran en un cuadro de eliminación. Los duelos, que ya existen, deciden cada llave. La final se revela en la lectura.

Es un torneo de **aportes**, nunca de personas. Necesita su defensa contra las brigadas (§4).

### 3.7 Las peñas: las alianzas

Una peña es gente que organiza junta en un lugar: un club, una biblioteca, un grupo de amigos.
- **Su hoja muestra lo que hizo**: encuentros organizados, provincias que se encendieron con su ayuda, tareas hechas.
- **Nunca muestra cómo opinaron sus integrantes** ni un resultado propio. Eso es «la mesa», que cayó el 11/11 por buenas razones.
- **Cada peña se hermana** con una de otra región. Tienen metas en común, como encender las dos provincias, y nunca una tabla entre peñas.
- **«Peña»**: lo pensé porque «grupo» ya tiene otro significado en el glosario. Es una palabra criolla, de encuentro y de música.

### 3.8 Los oficios

Hay seis maneras de jugar, y cada una empieza con su primera misión:

| Oficio | Primera misión |
|---|---|
| Imaginar | escribir un aporte |
| Mirar | una tanda entera |
| Organizar | un encuentro |
| Confirmar | ir a ver un hecho a su lugar |
| Diseñar | una ficha |
| Hacer | una tarea con otras personas |

Cada persona ve, sólo ella, lo que hizo en cada oficio. No hay puntaje ni nivel personal.

### 3.9 El álbum del país

Son 24 figuritas, una por provincia, y el álbum es **de todos**.
- **Una figurita se pega** cuando su provincia se enciende.
- **«La difícil»** es la provincia que más falta.
- **Hay figuritas especiales** para las primeras veces del país: la primera coincidencia, el primer hecho confirmado, la primera tarea hecha.

Todo el mundo sabe qué es «me falta la difícil». Ese gancho empuja a buscar gente **en otra provincia**, que es justo lo que la regla federal necesita.

### 3.10 Los primeros tres minutos de alguien nuevo

1. Llega por un enlace y ve el tablero: el país casi gris, su provincia latiendo. «Tucumán todavía está en gris».
2. La pregunta de siempre: «En tu Argentina ideal, ¿qué sería posible en tu vida?». Escribe su aporte.
3. Su provincia se acerca a la plata. Se muestra en franjas, nunca con el número exacto si es chico.
4. Una tanda de Mirar. Después de responder: «Con tu respuesta, el NOA ya cuenta en este aporte». Esta frase ya existe.
5. Al cerrar, ve la barra del jefe: «El país mudo: le ganamos en 3 de 6 regiones». Y la invitación: «La difícil es Formosa. ¿Conocés a alguien?».

---

## 4. Qué reabre una decisión tuya

| Idea | Qué toca | Por qué podría valer igual |
|---|---|---|
| El álbum colectivo y las figuritas especiales | **R7** nombra «álbum» y «rarezas» entre lo que se fue | Aquel álbum era personal. Éste es del país: es progreso territorial, que es lo que R7 pide |
| Lo que cada persona hizo en cada oficio | **R7** y la libreta de sellos, que cayó el 10/11 | Es privado, sin puntaje y sin comparación. Si igual se siente como sellos, se saca |
| El Instante en vivo | «Urgencia fabricada», que cayó el 10/11 | La fecha se anuncia en días y no hay reloj: lo que pasa en vivo es el mapa |
| Las barras de los jefes por región, y «la difícil» | Cayó el 11/11 nombrar la región que falta en un aporte, porque guía a una brigada | Acá se nombra una provincia para **traer gente**, no un aporte para votar. Pero la provincia la declara quien opina: **antes hace falta D-071** y algún costo por declararla |
| La Copa | Ninguna regla directa | Un cuadro público con ganador atrae brigadas. Los duelos tienen que contar sólo de actores con cinco respuestas o más y de varias regiones |
| Las peñas | No existe una entidad «grupo» (spec nueva) | Muestran actividad, nunca opiniones. Y una peña falsa tiene que costar algo |
| El sorteo del lunes | Enmienda de la spec, renglón 200 (propuesta A) | Ya era una decisión pendiente; acá es el corazón del ritmo |
| «Se puede perder», dicho en la lectura | Las reglas de la campaña sobre la devolución | Es compatible: la devolución ya promete decir sus límites |
| «Temporada» | En pantalla la palabra es «edición» | «Temporada» queda como palabra de diseño, o se decide cambiarla. Dos nombres para lo mismo es lo que el pulido del 9/10 vino a sacar |

---

## 5. Lo que sigue prohibido aunque sea un juego

- **Pagar para avanzar.** Cualquier cosa que se compre deja de ser del país.
- **Ranking de personas o puntaje sobre lo que alguien opina.** Es la línea roja contra el puntaje social.
- **Mostrar cómo opinó un grupo.** Por eso cayó «la mesa».
- **Inventar datos o sembrar el tablero** (V1). Un tablero falso arruina el juego.
- **Rachas que castigan, avisos que nadie pidió.** El sitio no busca retener atención.
- **Menores sin regla escrita** (D-180, D-057).

---

## 6. La primera partida: temporada 1, «El país mudo»

Esto es lo que entra en la edición en curso, sobre lo que ya existe:

1. **El tablero gris en la entrada de Mi Argentina ideal**, con el mapa de Ver y la luz de `luzDeCelda`, con la supresión que ya pide la D-088.
2. **La barra del jefe**: «El país mudo», por región y en franjas. Por debajo está «El país que falta».
3. **El primer Instante**: los encuentros en pares de febrero.
4. **La lectura del 15/3**, con el veredicto: ganamos o no, y qué faltó.
5. **La crónica** en la bitácora, escrita con la voz del Hombre Gris.

**Las compuertas del 14/11 pesan más, no menos.** El día que hay un jefe con barra, alguien intenta ganarle con navegadores falsos. Antes del tablero público tienen que estar D-071, D-182, D-183, D-184 y el piso B.

---

## 7. Preguntas para vos

1. ¿Reabrís R7 para el álbum colectivo? ¿Y para el registro privado de los oficios?
2. ¿Aceptás que se pueda perder, y que la lectura lo diga en público?
3. ¿Los jefes van con esos nombres: el país mudo, la grieta, el «no se puede», el olvido?
4. ¿«Peña» te gusta para las alianzas?
5. ¿El sorteo del lunes (A)? Sin él, el ritmo semanal no existe.

---

## 8. Lo que no sé todavía

- **Si es divertido de verdad.** Se sabe con un prototipo en manos de cinco personas, no con este documento.
- **El abuso de los jefes, «la difícil» y la Copa** no está modelado. Antes de cualquier spec, esto tiene que pasar por la revisión en contra, como pasó todo lo anterior.
- **Cuánto cuesta construirlo.** Casi todo es presentación sobre datos que ya existen; la peña y la Copa son lo único nuevo de verdad.

---

## 9. Más rápido: WhatsApp para juntarse, la web para jugar

*Agregado el 17/11/2026, a pedido: «¿Cómo lo hacemos más rápido? Que lo mueva WhatsApp y la gente vea los resultados en la web».*

Es exactamente como funcionan las alianzas de *Last War*: se coordinan en WhatsApp o en Discord, y juegan en el juego. Acá, **WhatsApp es el chat de la peña y la campana; la web es el tablero y la jugada.**

### 9.1 Tres maneras de usar WhatsApp

| | Qué hace WhatsApp | Qué hace falta | Contra qué choca |
|---|---|---|---|
| **1 · Enlaces** (sin integrar nada) | El grupo de cada peña y un Canal de ¡BASTA! llevan enlaces. **La vista previa del enlace es la pantalla** | Vistas previas que cambian, enlaces que caen directo en la jugada y el parte de la semana para copiar | Nada, mientras la vista previa no lleve el texto de un aporte (cayó el 10/11) |
| **2 · Avisos que salen** (un bot que sólo manda enlaces) | Avisa del Instante y de que salió la lectura, a quien lo pidió | La plataforma de WhatsApp Business: un número, plantillas que aprueba Meta, un costo por conversación y **guardar teléfonos** | El texto de Mi espacio («No mandamos correos ni avisos al teléfono»), una política de privacidad nueva, y que **Meta sabe quién participa de ¡BASTA!**, que es un dato de afiliación política |
| **3 · Jugar adentro del chat** (un bot que recibe aportes u opiniones) | Escribir y opinar sin salir de WhatsApp | Que el texto de cada aporte pase por los servidores de Meta | **ADR 0009**: «el texto que escribe la gente no se manda a Groq ni a ningún proveedor externo, nunca». Ya cayó el 11/11 |

**Recomendación:** la 1 ya, la 2 sólo si la decidís sabiendo lo que guarda, y la 3 no. Para hacer la 3 habría que enmendar la ADR 0009, y no lo recomiendo: la razón de esa ADR sigue entera.

### 9.2 Qué es «rápido» en la manera 1

- **La vista previa es la pantalla.** Cada enlace (una campaña, una peña, el parte) muestra en el chat una imagen hecha en el momento: el mapa con sus provincias en plata y la barra del jefe. Nunca el texto de un aporte ni nombres de personas. Hace falta una función que dibuje imágenes del lado del servidor; es una dependencia nueva, así que pide su ADR.
- **Enlaces que caen en la jugada.**
  - El enlace a Mirar abre una tanda sin pasar por la portada, y por eso tampoco por el aviso de bienvenida (ADR 0013).
  - La provincia se pregunta una vez y queda guardada.
  - **Del chat a la primera respuesta, en dos toques.**
- **El parte de la semana.** Cada lunes, quien coordina una peña encuentra en la web un mensaje listo para pegar en su grupo, por ejemplo: «Esta semana el sorteo eligió 30 aportes. El país mudo: 3 de 6 regiones. La difícil: Formosa. Jugá tu tanda: [enlace]».
  - Los conteos de la peña salen sólo de cinco para arriba.
  - Nunca dice quién jugó y quién no.
- **Un Canal de WhatsApp de ¡BASTA!** para el parte del país, que las peñas reenvían. **Hay que comprobar** que quien administra un canal no ve los teléfonos de quienes lo siguen. Si es así, ese número lo sabe Meta y no lo sabemos nosotros.
- **La charla es gratis y no la tocamos.** «¡Ya hice la mía!» pasa en el grupo, entre la gente, sin pasar por nuestros datos.

---

## 10. Las peñas abren campañas

*Agregado el 17/11/2026, a pedido: «que las campañas las puedan crear alianzas con un mínimo de jugadores».*

**Hoy (spec del 19/10, §11):** cualquier cuenta verificada propone una campaña, tiene que traer 50 personas nuevas y la abre Juan.
**La propuesta:** el permiso de proponer lo gana una **peña** que llega a un tamaño. Es un desbloqueo de grupo, no un ranking.

### 10.1 Cómo crece una peña

- **La funda una cuenta verificada**, que queda como responsable pública.
- **Crece con su enlace**, que lleva el código de la peña, como hoy el «Sumate» lleva el de la campaña.
- **Alguien cuenta como integrante cuando participa:** su primer aporte o su quinta opinión. Es la misma regla de §11. Hoy `acreditarParticipacion` (`apps/api/src/features/impulso/acreditar.ts`) acredita a una persona en la campaña que la trajo; se extiende para que acredite también en una peña.
- **Una persona, una peña**, como en los juegos. Se puede cambiar una vez por edición.

### 10.2 Los niveles de la peña

Son desbloqueos de lo que la peña puede hacer, nunca una tabla entre peñas.

| Nivel | Qué hace falta | Qué habilita |
|---|---|---|
| **Peña** | Quien la funda y cuatro personas más | Organizar encuentros, tener su hoja, recibir el parte |
| **Peña plena** | 25 integrantes que participaron: 10 nuevas en el sitio y 5 con cuenta verificada | Proponer una campaña de su lugar |
| **Peñas hermanadas** | Dos peñas plenas de dos regiones distintas | Proponer una campaña de toda una región o de todo el país |

Los números son de partida y los decidís vos. «Nuevas» mantiene lo que pediste el 20/10: que proponer traiga gente que todavía no estaba.

### 10.3 Cada campaña trae su propio jefe

Una campaña de una peña es su misión: tiene su pregunta, su lugar, su umbral y su barra. «Luminarias de Tafí Viejo» pelea contra «la cuadra a oscuras».

La campaña nacional sigue siendo la partida grande, y lo que se juega en las campañas locales también enciende el tablero del país.

### 10.4 Lo que una peña no muestra nunca

- **La lista de integrantes en público.** Integrar una peña de ¡BASTA! es un dato de afiliación política. Esto es lectura propia, no dictamen.
- **Cómo opinó cada integrante, o un resultado propio de la peña.** Eso es «la mesa».
- **Quién jugó esta semana y quién no.**

### 10.5 Que no se pueda fabricar una peña

Hoy una peña de 25 navegadores falsos no cuesta nada (D-071). Para que el nivel signifique algo:
- **Hace falta cerrar D-071**, como para todo lo demás.
- **Una parte de las integrantes con cuenta verificada.** Ingresar con Google ya existe (ADR 0012).
- **Integrantes desde redes distintas.**
- **Quien revisa ve los aportes de las integrantes**, como hoy en §11.
- **La defensa más fuerte es el apretón de manos.** En un encuentro, quien organiza confirma en persona a quien vino, con un QR en su teléfono. Era una idea del Protocolo Vivo: el QR cara a cara como prueba de que hay una persona. Se guarda que esa integrante fue confirmada, no quién conoció a quién.

### 10.6 Quién abre la campaña de una peña

Hoy abre Juan (decisión del 9/10, repetida en §11). Con peñas, Juan pasa a ser el cuello de botella. Hay dos caminos:
- **Seguir como hoy:** Juan abre cada campaña.
- **Que se abra sola** a las 72 horas, si las reglas están completas y nadie la frena. Esto exige antes la C6 de la auditoría: que la administración pueda bajar una campaña ajena.

**Es tu decisión**, y reabre la del 9/10.

---

## 11. Orden, si se adopta

1. **Enlaces que caen en la jugada y el parte para copiar.** No hace falta ninguna entidad nueva, y es lo más rápido de tener.
2. **Las vistas previas que cambian**, con su ADR para la dependencia que dibuja imágenes.
3. **La peña**: spec, migración, el enlace con código y el conteo, extendiendo el del «Sumate».
4. **Los niveles de la peña habilitan campañas.** Es una enmienda de §11.
5. **Más adelante, y sólo si lo decidís:** avisos que salen por WhatsApp.

Antes del tablero público siguen pesando D-071, D-182, D-183, D-184 y el piso B.

### Preguntas nuevas para vos

6. ¿Avisos que salen por WhatsApp (la manera 2), sabiendo que obligan a guardar teléfonos?
7. ¿Confirmás que no se juega adentro del chat (la manera 3, ADR 0009)?
8. ¿Los niveles de la peña reemplazan las 50 personas nuevas de §11, o son un segundo camino?
9. ¿Una campaña de peña la abrís vos, o se abre sola a las 72 horas?
10. ¿Las integrantes de una peña se ven entre ellas, aunque sea con un apodo?
