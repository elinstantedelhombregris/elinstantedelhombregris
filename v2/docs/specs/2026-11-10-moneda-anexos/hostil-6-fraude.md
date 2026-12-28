# Hostil 6 — Fraude, seguridad y operaciones

Marcas: [S] cierto, [E] estimado, [M] memoria sin verificar. Leí los dos documentos, `ideal-2-rojo.md` (para no repetir sus ataques 1-5 sobre casa trucha, valor de mañana, captura de la cámara, manipulación del índice y freno), `herramientas-externas.md` y `panel-3-operacion.md`. Lo que sigue agrega cadenas y casos, no repite diagnósticos.

## Tabla de ataques

Costo/botín/detección en órdenes de magnitud [E]. Cadena: (1) golpe, (2) detección y reacción, (3) estado final.

| # | Ataque | Etapa | Costo / botín / detección | Clase | Cadena | Control barato | Punto nuevo que crea |
|---|---|---|---|---|---|---|---|
| A1 | Casa-Ponzi con «custodio» amigo (Wirecard con sello) | 6 (antes, vía socio licenciado) | US$ 50-150 mil / US$ 20-50 millones / baja los primeros 12 meses | **FATAL** | Capta 12 meses con tasa real alta; paga canjes con ingresos nuevos; el custodio confirma «saldo» de una cuenta que existe y está pignorada → el balance diario es verdadero y la casa está vacía; desaparece | Reserva bloqueada: sólo se mueve con firma de la Cámara; rampa de captación por antigüedad | La Cámara pasa a guardar reservas (A3) |
| A2 | Vales de papel falsificados o emitidos sin libro | 6 | US$ 10-50 mil / hasta el saldo en circulación / nula hasta el canje | GRAVE | Imprime vales con fracción de canasta; se canjean en ventanilla; el emisor real no los reconoce | Vale con serie numerada y verificación en línea; tope por vale | Quien no usa teléfono queda con el vale más lento |
| A3 | Caída/captura de la Cámara | 6 | Ransomware US$ 100-500 mil / rescate o caos / inmediata | GRAVE | Un día sin liquidación; pagos entre casas se frenan; al día siguiente conciliación con diferencias y cada casa sospecha de las otras | Modo degradado de 48 h con crédito bilateral con tope; dos operadores | El modo degradado es un crédito sin garantía que se abusa |
| A4 | Envenenamiento del índice (tickets, granjas, vinculados) | 1 en adelante | US$ 5-20 mil mover 1% en etapa 1 / 25 a 100 veces con contratos atados / media | **GRAVE** (FATAL si el Estado es deudor) | Ver desarrollo | Mediana de espejos como gatillo; tope por cuenta | Los espejos se vuelven el blanco |
| A5 | Cuenta del fundador o push a `main` | 0 en adelante | Phishing US$ 1 mil / el valor y el sello / alta si hay alerta, nula si no | **FATAL** | Ver desarrollo | Valor firmado por 2 de 3 llaves | Las llaves se pierden o se coluden |
| A6 | Corrida inducida + compra de saldos con descuento | 6 | Bots US$ <10 mil / 5-15% del saldo comprado barato / baja | GRAVE | Captura falsa de balance → salida masiva → opción activada → compra saldos a 85 → canje a la par al vencer la demora | Estado de casa firmado por API; tope de canje por tenedor; la opción se activa por regla, no por decisión | El tope por tenedor invita a partir el saldo en cuentas |
| A7 | Compensación con empresas fantasma | 2 | US$ 1-2 mil por SAS / línea completa, ≥ 25 veces / media | GRAVE | Anillo de 20 empresas con facturas cruzadas; toman saldo negativo máximo; salen | Líneas crecientes con antigüedad y pago real en banco entre pares | Las PyMEs nuevas y legítimas quedan sin línea |
| A8 | Reidentificación por tickets y fotos | 1 | US$ 0 / datos de compra de ciudadanos / nula | GRAVE | Cuatro compras identifican a alguien [M, de Montjoye 2015]; la foto trae GPS y a veces tarjeta o DNI; filtración | Procesar en el dispositivo y descartar la foto | El procesamiento local es manipulable (A9) |
| A9 | GPS falso y cuentas múltiples en la app de campo | 1 | US$ 0,5-2 por precio falso / pago por meta / media | MANEJABLE | La segunda persona «corroboradora» es cómplice; farm de teléfonos | Peso por comprador verificado, no por cuenta | Verificar identidad filtra al informal |
| A10 | Estafas con la marca (token, casas falsas, asesores, valor diario falso) | 1, y se multiplica en 2 | US$ 100 / lo que junte / media | GRAVE | Dominio parecido que copia la lista pública; «¡BASTA!coin» | Sello firmado verificable; marca registrada; aviso oficial | El verificador se vuelve el blanco de phishing |
| A11 | Lavado vía casas, saldos de mano en mano y vales | 6 (2 si el socio es laxo) | US$ 200 mil en testaferros / decenas de millones lavados / baja | **FATAL** | Ver desarrollo | UIF por casa, tope de vale anónimo, bloqueo en la Cámara | Falsos positivos expulsan a casas legítimas |
| A12 | Expulsión injusta de una casa | 6 | Soborno de un empleado / mata a un competidor / media | GRAVE | Un empleado carga una causal falsa; la casa pierde acceso en horas | Causal firmada por dos y apelación en 24 h | El apelante se usa para ganar tiempo y fugar |
| A13 | Error honesto de cálculo publicado | 1 | US$ 0 / contratos mal ajustados / alta | MANEJABLE | Un script cambia un peso; el valor se publica por adelantado y rige contratos; corrección retroactiva reabre pleitos | Ventana de 48 h antes de que el valor sea firme, con revisor | Un valor «provisorio» que nadie respeta |
| A14 | Chantaje o soborno a uno de los tres productores | 1 | US$ 50-200 mil / sesgo de 0,3-1% / baja | GRAVE | Ver A4 | Rotación de productores y publicación de las divergencias | Mayor número de productores, mayor superficie de ataque |

## Desarrollo de los cinco más graves

### A1 — La casa estafadora que pasa por «comprobada por un tercero»

**Quién y con qué.** Un grupo con experiencia en financieras. Constituye una SAS o una cooperativa, consigue «capital propio» con un préstamo de una sociedad hermana (que figura como pasivo oculto fuera de la casa), contrata a un custodio chico que cobra la casa y firma que el saldo existe. En un régimen de entrada libre el único freno es el balance público, y el balance es verdadero: la cuenta existe y tiene plata. Lo que no existe es la propiedad libre de esa plata.

**Cómo burla la prueba de reservas (punto b).** La prueba dice que hay un saldo en una cuenta a una hora. No prueba: (1) que no esté pignorada o prestada el mismo día (reserva alquilada por 24 horas para el corte del balance, como la técnica Repo 105 de Lehman [S]); (2) pasivos fuera del libro: saldos emitidos en vales o por una casa gemela; (3) que el custodio sea independiente (Wirecard mostró ~1.900 millones de euros en cuentas que no existían, certificadas por el auditor y un fiduciario, hasta 2020 [S]); (4) que el activo sea el que dice. Es la regla 4 del diseño («verificado por otro») y es **teatro** mientras el verificador cobre de quien verifica.

**Historia local.** BIR y las financieras tras la reforma de 1977 y las quiebras de 1980 [M]; las cooperativas de crédito vaciadas desde los años 80 [M]; Generación Zoe 2022 [M]; FTX 2022 mostraba saldos [S]. La constante: el cuadro público es lo que el operador carga o lo que un amigo firma.

**Cadena.** (1) Capta 12 meses a una tasa real mayor al promedio, con testimonios; los primeros canjes se pagan con depósitos nuevos y la gente cuenta que «se puede sacar». Junta US$ 20-50 millones [E]. (2) Nadie detecta: el balance es verdadero, los usuarios ven un tablero verde y comparan «mi casa paga 4% más». Los operadores de la Cámara ven reservas íntegras. La única señal es un crecimiento de captación vertical, que el diseño no mide. (3) Antes de pedir canje masivo mueve las reservas y desaparece; la cláusula de opción retrasa los canjes del resto. El sistema queda con una quiebra de ahorristas a la vista sin seguro, justo el escenario donde el propio documento admite que vendrá el pedido de rescate general. La reputación: «las casas libres son financieras de nuevo» y las encuestas de 2027 se lo cobran a todo el proyecto.

**Control real.** (i) Reserva bloqueada: sólo se mueve con co-firma de la Cámara o del custodio de la Cámara. (ii) Rampa: una casa nueva puede captar, por ejemplo, hasta 10 veces su capital verificado en el primer año y crece con antigüedad. (iii) Capital propio no financiable por vinculadas, verificado por cruce de CUIT. (iv) Responsabilidad personal e inhabilitación de directores. **Teatro:** certificados del custodio, el sello, el «balance en vivo» sin bloqueo, la auditoría anual.

**Punto nuevo.** La Cámara pasa a guardar o co-firmar reservas: un solo punto de captura que ahora además tiene la llave de todo (A3).

### A4 — El índice: cuánto cuesta mover la unidad 1% (punto c)

**Estimación [E].** En etapa 1, con 5.000 precios/mes de objetivo, 400 a 500 tickets/precios falsos por mes sobre ítems de bajo volumen y alto peso (lácteos, aceite, carne) mueven la mediana ponderada 1% si el atacante pesa 8-10% de la muestra. Con farms de teléfonos y tickets del CAE reales de compras entre vinculados, el costo ronda US$ 5-20 mil. El código del comprobante fiscal valida que la compra existió, no el precio de cada ítem (trampa 1 del documento), por lo que el ticket real entre vinculados pasa todos los chequeos.

**Cuánto se gana.** Si hay US$ 50 millones de deuda indexada a la unidad, 1% son US$ 500 mil sobre un costo de 20 mil: 25 veces. En etapa 5, con deuda pública en la unidad por decenas de miles de millones, 1% son cientos de millones y el incentivo del propio Estado a empujar el índice abajo es el caso INDEC 2007 [S]: ya se hizo con un índice mucho más protegido.

**Cadena.** (1) El atacante inyecta precios; el índice sube 0,6-1% sobre los espejos. (2) La alerta por desvío salta, pero el desvío entra dentro del margen fijo si el margen es ancho: se publica y se sigue usando porque rige contratos; los tres productores discuten quién tiene razón y cada uno defiende su método. Un periodista lo cuenta como «ya no hay vara». (3) El atacante repite el ataque cada mes; cuando se descubre, la corrección retroactiva reabre contratos, y cualquiera que haya perdido demanda al proyecto. El valor, que era el único capital, queda en duda.

**Soborno de un productor.** Un solo productor sobornado o presionado mueve la mediana de tres tanto como mueve la suya; el productor extranjero es el más resistente. El error honesto (A13) hace lo mismo sin dolo y encima se publica por adelantado.

**Control.** La unidad no debe depender del índice propio en gatillo: usar la mediana de al menos cuatro series existentes (IPC CABA, Córdoba, privadas, precios en línea) como gatillo y la propia como auditor, tal como sugiere `panel-3`. Con eso el ataque debe mover cuatro series a la vez. Más tope de peso por cuenta y por comercio, exclusión de vinculados. **Punto nuevo:** las series externas pasan a ser blanco, y si una deja de publicar la mediana cambia sin aviso.

### A5 — La llave: cuenta del fundador, `main` y «admin por lista» (punto h)

**Hecho del repo [R/memoria].** Hoy hay una lista de administradores y sólo Juan abre campañas; el ingreso es con Google; un push a `main` despliega solo y los tests locales de integración escriben en la base de producción. Todo eso ya está en la memoria del proyecto.

**Quién y con qué.** (a) Phishing a la cuenta de Google del fundador: con ella entra al panel, cambia la lista de casas con sello, la metodología o el valor. (b) Token de GitHub o de Vercel robado: un commit a `main` cambia el cálculo del valor diario y despliega sin revisión. (c) El operador que se equivoca un viernes: un test o script corre contra producción y reescribe la serie. (d) El empleado infiel con el rol de admin único.

**Cadena.** (1) El atacante publica un valor 3% distinto un viernes por la noche; la fórmula y los precios parecen coherentes. (2) Nadie lo nota hasta el lunes: el valor rige contratos y alquileres, y quien liquidaba el viernes ya ajustó. El proyecto «corrige» el sábado y pierde la afirmación central (publicamos por adelantado y no se toca). (3) El atacante, con el control, agrega en la lista pública una casa propia con sello y cobra captación durante semanas. Si el fundador era el único con la llave, el proyecto no tiene a quién recurrir; si se la roban, no hay forma de probar que el valor anterior era el bueno.

**Control más barato.** Publicar sólo valores firmados con una clave que exija 2 de 3 firmantes en hardware (dos de ellos fuera del equipo y uno extranjero); serie encadenada por hash, espejada a un tercero cada hora; el despliegue de código que toca el cálculo exige revisión de otra persona y no se hace desde `main` directo; separar la base de pruebas de la de producción. **Punto nuevo:** pérdida de llaves y colusión del quórum; hay que escribir de antemano qué hace el proyecto cuando dos firmantes no responden.

### A11 — Lavado y corte de corresponsalía (punto j)

**Quién.** Una organización criminal con efectivo en dólares o pesos que quiere entrada de legitimidad. **Cómo.** Abre una casa con testaferros (entrada libre), la capitaliza con efectivo, la «fondea» con depósitos fraccionados de cientos de cuentas, y mueve saldos de mano en mano a otras casas y a PyMEs de compensación fantasma (A7). Los vales de papel al portador son efectivo anónimo con otro nombre. La salida es el canje: dólares en una cuenta externa «por ahorro de canastas». El sector de las casas no es sujeto obligado hasta que la ley lo diga, y la UIF ya obliga a cooperativas y mutuales desde el 1/12/2026 [P], con presentación inicial; un régimen nuevo no tiene años de práctica.

**Cadena.** (1) En seis a doce meses pasan decenas de millones [E]. (2) La detección llega de afuera: un banco corresponsal de EE. UU. ve flujos del sistema hacia una billetera que reconoce o la UIF recibe un reporte; los usuarios no ven nada, la Cámara no mira beneficiario final. (3) El banco corresponsal que sostiene el canje en dólares corta o «reduce riesgo»: toda la capa de reserva en dólares queda sin forma de moverse. Latvian ABLV, 2018, colapsó en pocos días tras una acción de FinCEN [S]; Danske Bank en Estonia dejó al banco entero marcado [S]. Una casa mala deja a todas con el canje roto, justo la regla 3. La Argentina estuvo en la lista gris del GAFI 2011-2014 [M]; volver a una lista sería la sentencia del sistema.

**Control.** Beneficiario final verificado por casa, topes de vales y de transferencias anónimas, reporte automático a la UIF desde la Cámara, y una regla de **cuarentena**: la Cámara bloquea a una casa sólo y exclusivamente sobre su cuenta, sin expulsarla, con causal escrita y apelación en 24 horas. **Punto nuevo:** falsos positivos, y la Cámara pasa a ser árbitro de a quién se le dice lavador (A12).

### A3 — La Cámara de liquidación (punto d)

**Caída operativa de un día.** Un ransomware o un error de despliegue. La liquidación es diaria y en activo de reserva; si no hay liquidación, ninguna casa sabe cuánto debe a las otras. Hoy, en un sistema bancario, la Cámara de compensación opera con ventanas y respaldos; aquí no existe un respaldo bancario único. Ese día: las casas aceptan pagos internos pero rechazan los de otras casas, el comercio no cobra, las empresas que pagan sueldos con saldos de otra casa no pueden hacerlo; el sistema vuelve a aceptar pesos por reflejo. Al día siguiente: conciliación con saldos que no cierran por fraude o error, las casas se acusan entre sí y la primera en retener pagos desata la corrida. El empleado infiel cambia posiciones netas y las diferencias aparecen sólo a la conciliación; el error honesto de conciliación hace lo mismo.

**Control.** Modo degradado: 48 horas de crédito bilateral entre casas con tope proporcional al promedio de 30 días, y reglas de reversión escritas; dos operadores de liquidación interoperables; copia diaria de libros fuera del país; conciliación por tres partes (casa, Cámara, custodio). **Punto nuevo:** el crédito bilateral sin garantía lo explotan los que ya van a salir; hay que limitarlo por casa y por día.

## Lo que enseña el éxito (10x)

A 10 veces más usuarios rinden: la casa-Ponzi (hay captación para tapar), el lavado (más ruido para esconderse), el índice (más notional atado), el phishing al valor diario, y el chantaje a quien opera la Cámara, que se vuelve un activo nacional. Dejan de rendir: el ticket falso suelto, porque el peso por comprador verificado lo diluye.

## Controles que hay que tener ANTES de cada etapa

- **Etapa 0:** firma 2 de 3 para el valor; base de pruebas separada de la de producción; despliegue con revisión de otra persona; recuperación de cuentas del fundador con llave física; marca registrada y dominio protegido; rol de administración dividido (adelanto de H36); espejo externo (H47); protocolo escrito para error de cálculo.
- **Etapa 1:** peso por comprador verificado y tope por cuenta (H7); procesamiento de fotos en el dispositivo y descarte, con política de datos escrita (H5/H6); gatillo por mediana de series externas, no por el índice propio; alertas de divergencia con umbral estrecho; sello y lista pública firmados, página de verificación, aviso oficial anti-phishing.
- **Etapa 2:** socio licenciado con cláusula de no cierre unilateral y plan B con segundo socio; programa UIF con oficial de cumplimiento (H21); líneas de compensación crecientes con antigüedad y pago real en banco (H22); fondo de garantía dimensionado contra el anillo de 20 empresas; simulacro de quiebra con conciliación de pasivos ocultos.
- **Etapa 6:** reserva bloqueada con co-firma de la Cámara; rampa de captación por antigüedad; custodio pagado por un fondo común y no por la casa, con rotación sorteada; modo degradado de la Cámara y dos operadores; cuarentena con apelación de 24 h; tope de canje por tenedor y estado de casa firmado por API; vales con serie y verificación en línea; beneficiario final y reporte a la UIF automático.

## Tres cosas que me harían cambiar de opinión

1. Una prueba de reservas con bloqueo técnico (reserva que sólo se mueve con la co-firma de un tercero que no cobra de la casa) funcionando en el piloto de etapa 2 con un intento de fraude real, como ejercicio de equipo rojo pago.
2. Un gatillo del índice que exija mover al menos cuatro series independientes, con el costo medido en un ataque real contra los espejos, y no estimado.
3. Un acuerdo previo escrito con un banco corresponsal en dólares y con la UIF, que diga qué cumplimiento mantiene abierto el canje aunque una casa sea sancionada.

**Lo más sólido del diseño:** la regla 3 (todo saldo se canjea) hace que el fraude se pague con la propia reserva y no con un seguro de todos; es el único control que no depende de que alguien diga la verdad.
