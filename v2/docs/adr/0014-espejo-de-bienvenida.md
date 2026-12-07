# ADR 0014 — El espejo en lugar del retrato

Estado: aceptada, 07/12/2026. Reemplaza la parte del retrato de ADR 0013.

El autor pidió sacar la imagen del Hombre Gris de la bienvenida: en su lugar,
un botón «Mirate al espejo» que abre la cámara para que quien entra se vea a sí
mismo mientras lee la cita. El Hombre Gris deja de ser un dibujo y pasa a ser
la persona que mira.

Se borran el retrato WebP, el campo de partículas y su renderizador. La
bienvenida ya no importa `three`; ese chunk vuelve a ser solo de las escenas de
crónica (ADR 0011).

Reglas de la cámara:

- No se pide permiso al abrir la portada. `getUserMedia` corre solo cuando la
  persona aprieta el botón, con video frontal y **sin audio**.
- El video se dibuja en un `<video>` local, espejado y en gris. No se graba, no
  se toma ninguna captura, no viaja a ningún servidor: no hay dato personal que
  tratar. El texto al lado del botón lo dice antes de abrirla.
- La pista se corta con «Apagar el espejo», al cerrar la bienvenida y al
  desmontar el componente.
- Sin `mediaDevices` (navegador viejo o contexto no seguro) no se ofrece el
  botón; si el permiso se niega, se avisa y se puede volver a intentar. En
  ningún caso la cita deja de leerse.

`vercel.json` no envía `Permissions-Policy`, así que la cámara queda permitida
para el propio origen. Si algún día se agrega ese encabezado, tiene que incluir
`camera=(self)` o el espejo deja de funcionar.

## Las frases del espejo

Con el espejo cambia lo que tiene que decir la cita: ya no acompaña un retrato,
se lee mirándose. Las 50 se eligieron de nuevo con cuatro reglas: le hablan a
quien se mira (o tratan de verse a uno mismo), se entienden sin el texto de
alrededor, se leen de una vez, y preguntan o confrontan en lugar de explicar un
diseño institucional. Del juego anterior quedaron 11; salen las que hablaban
del país o de sistemas («La belleza en este sentido es rigor hecho visible»).
Siguen siendo literales, con fuente y enlace verificados por
`instantes.test.ts`. Se quitan `framing` y `size`, que solo usaba el retrato.

Los ID siguen siendo `01`–`50`, así que la bolsa guardada en
`basta_bienvenida_ciclo_v1` sigue válida: quien ya venía recorriendo el ciclo
continúa donde estaba, ahora con las frases nuevas.
