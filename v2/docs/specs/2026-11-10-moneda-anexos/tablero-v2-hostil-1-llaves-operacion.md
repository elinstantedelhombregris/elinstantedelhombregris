# Revisión hostil del plan del Tablero, versión 2: llaves y operación

## Veredicto

El dos de tres no protege al lector, que nunca verifica. Y sin recuperación de llaves, lo más probable es que el proyecto quede bloqueado antes de los 24 meses.
El control que sí funciona ya está en el plan: cada «Repite» se coteja en un minuto contra el Estado.
Hay que sacar las llaves del método, los comandos de la página y el cierre automático, y probablemente el dos de tres entero.

## Ataques

| # | Ataque | Tres «¿y después qué?» | Clase | Arreglo | ¿Sobrevive dos pasos? |
|---|---|---|---|---|---|
| 1 | Los «lugares ajenos» posibles para una persona sola son Rekor de Sigstore, Software Heritage, OpenTimestamps y el Internet Archive `[S]`. Todos son de solo agregar: nadie borra, pero cualquiera **agrega** → con la cuenta robada se registra «método v1, llaves nuevas» | 1) Hay dos registros válidos y ninguna regla dice cuál manda. 2) El lector nuevo aprende las llaves en la página robada. 3) La huella prueba la fecha, no la legitimidad | GRAVE | Un registro solo. Vale la primera entrada, y toda entrada posterior la firman dos llaves de la anterior | Sobrevive al robo. No sobrevive a la pérdida (1b) |
| 1b | No hay recuperación → se pierden dos llaves: un firmante que se va enojado más un suplente que pierde la suya, o el autor y el suplente en la misma casa | 1) Nadie rota: el proyecto queda bloqueado. 2) La salida es registrar un método nuevo, igual al ataque 1. 3) Con las llaves dentro del método, cada rotación cambia su huella y rompe «registrado antes del número» | GRAVE | Llaves en un archivo aparte, encadenado. Prohibir dos llaves bajo un mismo techo: D2 no lo prohíbe | La colusión de dos sigue: es el modelo. El bloqueo no se arregla sin una llave de recuperación, que es una pieza más |
| 2 | «Vale el manifiesto» → se leen la página y la captura | 1) Verifica uno solo, el firmante, y antes de publicar, no después. 2) Entre la página alterada y la primera verificación no hay nadie: sacaron el vigía y no pusieron nada. 3) «Si no verifica, no es nuestro» es un descargo, no una defensa | GRAVE | Decir en la página que el control real es cotejar cada «Repite» contra el Estado | Los «Recalcula» ya van al lado del oficial (P8). Sobrevive |
| 3 | P7.1: un voluntario que no programa corre lo que el autor le armó → sale la huella del código del autor | 1) Reproducir prueba determinismo, no corrección. 2) Con un error cada 200 celdas, tres celdas lo ven 1−(199/200)³ ≈ 1,5% por firmante, 3% entre los dos. 3) Las incidencias de los regulados no están en el archivo oficial: no hay con qué cotejarlas | FATAL como control | **Sacar** el paso 1 a quien no programa. Cotejar **todos** los valores nuevos del mes, que son unos diez, y no tres al azar | Diez valores en diez minutos: sobrevive. Los recálculos quedan para P5: sobrevive |
| 3b | La negativa no tiene salida escrita | 1) Edición demorada. 2) A los tres meses, el criterio 1 cierra: un solo voluntario tiene veto de muerte. 3) Por eso nadie se niega, y la firma queda de adorno | GRAVE | La negativa se publica con su motivo y la serie sale sin esa parte. Se saca el cierre automático | El autor puede tildarla de capricho, pero queda escrita. Sobrevive |
| 4 | P6: la candidata se arma en la computadora del autor y viaja por mail o mensajería, sin autenticar | 1) Si los originales también vienen del autor, él controla entrada y salida. 2) La dirección oficial se pisa (7). 3) El autor decide solo qué ven los firmantes | GRAVE | El firmante baja él mismo del Estado lo que coteja | Una revisión del Estado no va a coincidir: se tolera y se anota. Sobrevive con fricción |
| 5 | P4: el umbral y el comando son código del autor → sube el umbral al 2% y una planilla mal leída pasa | 1) Los firmantes no leen diferencias de código. 2) La huella sigue dando igual. 3) La tarea 0.4 hace **privado** el repositorio, contra P6: nadie ve el cambio | GRAVE | Todo cambio de umbral es cambio de método, declarado en el manifiesto y anunciado un mes antes | Una columna corrida no toca el umbral: la atrapa P5. Sobrevive |
| 6 | «Comprobalo vos»: la página alterada cambia comandos y huellas | 1) El lector verifica contra el atacante, y le da bien. 2) La página le hace ejecutar código: reparte programas maliciosos con la marca del proyecto. 3) El proyecto pasa de publicar números a distribuir programas | FATAL | **Sacar** los comandos. Remitir al espejo y al registro | Casi nadie verifica, pero eso ya pasa hoy. Sobrevive y quita un riesgo |
| 7 | P12: el banco central pisa sus planillas en la misma dirección, y las de series se actualizan a diario `[M]`. El archivo web no guarda respuestas de la interfaz `[M]` | 1) B1 sale de la interfaz v4.0, y casi nada va a estar archivado. 2) La única copia es la del autor, en privado. 3) Para B1, «cualquiera reproduce» pasa a ser «confiá en el autor» | GRAVE | Que el dictamen conteste esto primero. Hasta entonces, decir que B1 se reproduce desde el archivo del proyecto | Si el dictamen dice que no, queda como honestidad, no como garantía |
| 8 | Supuesto: cada voluntario se va con 40% de chance por año `[E]` → los dos de afuera se van en dos años con chance 0,64² ≈ 41% | 1) El autor no puede rotar solo (1b). 2) Tres meses sin firmas y el criterio 1 cierra. 3) Lo fuerza quien presione a dos voluntarios con nombre, o el verano | GRAVE | «Edición demorada» sin plazo. Cierra el autor, por escrito | Puede quedar zombi, pero se ve y no daña. Sobrevive |
| 9 | La compuerta A se pasa sola: registrar es subir una huella. La C son tres ataques elegidos por el autor contra su propio verificador | 1) Fallan porque están hechos para fallar. 2) El ataque real no figura: cuenta robada, entrada nueva en el registro, página cambiada. 3) Se escribe «pasó» | GRAVE | Un solo ensayo: el autor «pierde» la cuenta, y el firmante detecta la edición falsa con lo que tiene en su casa | Si no puede, se aprende antes del primer número. Sobrevive |
| 10 | Contradicciones: la 0.4 abre el repositorio antes de la compuerta A, que existe para abrirlo; repositorio privado (0.4) contra código público (P6); llaves «físicas» en el cuadro, herramienta a elegir en la 0.7; el vigía sale por teatro y el plan admite que una página alterada vive «hasta que alguien verifique» | — | GRAVE | Corregirlas | Sí |

## Pregunta final

**A favor del dos de tres.** Exige otra mirada cada mes. Una firma con nombre de la otra orilla política da una credibilidad que la criptografía no da.

**En contra.** Esa mirada atrapa el 3% de los errores, y P5 atrapa más. Si le roban la cuenta al autor, las firmas no protegen a quien lee la página, que es casi todo el mundo. Si el autor quiere engañar, los firmantes corren su código y ven su candidata. Y cuesta un 41% de chance de bloqueo `[E]`, veto de muerte para un voluntario y ceremonias sin recuperación. Para números que el Estado ya publica, el daño máximo es una captura falsa durante horas, y la deshace cualquiera con el número del instituto.

**Decido:** una persona con nombre que firma, ediciones encadenadas en un registro de solo agregar, originales archivados y fe de erratas visible. La persona de afuera queda como **revisora con nombre, sin llave**: coteja los valores nuevos y publica su desacuerdo. No frena nada, y se ve.

**Ataco mi decisión.** 1) Si roban la llave del autor, sale un número falso con firma válida. Con el dos de tres el lector tampoco lo detecta: el residuo es el mismo, con una pieza menos. 2) Si la revisora se va, la edición dice «sin revisión este mes». Sobrevive.

## Lo que no hay que tocar

Fuera de v2 y sin base de datos. Las ediciones inmutables y encadenadas, con fe de erratas. P5, el único control que atrapa lecturas malas. Las etiquetas dentro de la imagen, y ninguna que diga «mide». Sin PDF. El archivo de originales que no se pisa. La cadencia mensual. Que una fuente cortada no se rellene. El registro de normas primero. La compuerta D.

## Qué me haría cambiar de opinión

1. Que los números entren en contratos, fallos o ajustes automáticos. Ahí el dos de tres vale, con recuperación de llaves.
2. Dos firmantes que programen, con tiempo por escrito y en casas distintas.
3. Que el dictamen permita realojar los originales del banco central. Ahí la reproducibilidad sostiene sola la credibilidad.
