# Análisis hostil: «La regla en el peso», rol estadístico

Marcas: [S] cierto, [E] estimado, [M] memoria sin verificar, «verificado» con URL. Verificado en esta ronda: el Informe de avance del nivel de actividad del 2.º trimestre de 2026 salió el 17/9/2026 (https://www.indec.gob.ar/uploads/informesdeprensa/pib_09_26065D6A3612.pdf), unos 79 días después de cerrar el trimestre. El RIPTE sale del SIPA y solo cuenta trabajadores con 13 meses o más de antigüedad (https://www.argentina.gob.ar/trabajo/seguridadsocial/ripte). El índice de salarios del INDEC trae el componente no registrado de la EPH con 5 a 6 meses de atraso (prensa citada en la búsqueda; [S]).

## Tabla de ataques

| # | Ataque | Clase | Cadena (premisa → mecanismo → consecuencia) | Arreglo más barato | Error [E] / evidencia |
|---|---|---|---|---|---|
| 1 | El objetivo se conoce tarde y se revisa | FATAL para la versión A; GRAVE para el Tablero | Dato trimestral con 11 semanas de rezago → el «dónde estamos» mensual es una estimación con error de nivel de ±3 a ±5% → el directorio es juzgado por una cifra que se corrige después | Banda de tolerancia ±4% de nivel, juicio solo sobre dato a 3 trimestres, nunca sobre el primero | Revisión primera-final del PIB corriente: 1 a 3% de nivel, hasta 5% con revisión anual [E]. Evidencia: tabla de revisiones de INDEC 2005-2025 |
| 2 | Cese por un dato de otro organismo | FATAL para la independencia de INDEC | El cargo del directorio depende de INDEC → el Ejecutivo y el directorio tienen razón para presionar a INDEC → INDEC pasa a ser el órgano que designa y destituye al BCRA, sin control | Sacar el cese; reemplazarlo por rendición reforzada y comité externo de medición con bandas | Caso INDEC 2007-15 [S]; la nota del propio anexo: renuncia del director y canasta postergada |
| 3 | «Ningún contrato se liquida contra el gasto» es falso | GRAVE | Todo contrato nominal en pesos queda calibrado por el nivel del gasto → medir 2% de menos obliga a soltar → transferencia de acreedores a deudores, con el Tesoro como mayor deudor en pesos | Reconocer que sí se liquida, indirectamente, y definir la banda y el empalme para acotarlo | Stock de deuda en pesos del Tesoro: ~10 a 15% del PIB [E]; 2% de error de nivel mueve entre 0,2 y 0,3% del PIB |
| 4 | Incentivo a subestimar el nominal | GRAVE | Gasto bajo → la regla manda soltar → inflación erosiona deuda en pesos → gana el Tesoro y el gobierno antes de elecciones | Auditar contra tres fuentes independientes del Estado (IVA, SIPA masa salarial, pagos electrónicos) con umbral de discrepancia | Detectable solo con diferencia sostenida >2% entre fuentes; no lo ve un ciudadano con un índice |
| 5 | Fórmula B: velocidad no observada | GRAVE a FATAL | No existe gasto mensual ni V mensual → se estima con EMAE × IPC o con base/deflactores → rezago 2,5 meses en un lazo de corrección con ganancia alta → oscilación | Piso: la fórmula no corrige el 100%; usa solo lo observado (base y pagos) con ganancia ≤0,3 | Demanda de dinero inestable en Argentina [M]; error de V de 5 pp anual equivale a 5 pp de gasto |
| 6 | La unidad de salarios: dos cargadores de la diferencia | FATAL en banca masiva; GRAVE en escala chica | Salarios registrados cayeron frente a precios 15 a 25% en cuatro años [E, M] → el intermediario cobra en salarios y paga en precios → pérdida mayor a su capital | Cuota por salarios, saldo por precios, plazo variable con tope: el deudor carga la diferencia en años, no en pesos | Evidencia: serie RIPTE/IPC 2010-2026; caída citada en prensa: 23,9% en cuatro meses en 2024 [S] |
| 7 | Composición del índice de salarios | GRAVE | Despiden a los de menor sueldo → el promedio sube → la unidad sube en la recesión, justo cuando el deudor pierde | Índice de puestos fijos: variación mediana de los mismos CUIL entre meses | Efecto composición: 1 a 2 pp anual en recesión [E] |
| 8 | El Estado mueve el salario | GRAVE | Empleador público y salario mínimo mueven un tercio del registrado → si el Estado fija paritarias, mueve la unidad → mueve cuotas | Excluir el sector público y el SMVM del índice contractual | Empleo público ~20 a 25% del registrado [E] |
| 9 | Unidad de precios con canasta vieja | GRAVE (sigue siendo el punto débil) | UVA hereda IPC con base 2004/05 → ponderación de alimentos y regulados desactualizada → sesgo de varios puntos por año con precios relativos cambiantes | Contrato con cláusula de cambio de canasta y empalme empalmado, no retroactivo | Sesgo por canasta vieja: 1 a 3 pp anual en años de cambio de precios relativos [E] |
| 10 | Tablero: «cumple / no cumple» | GRAVE | Con σ=2% y banda ±2% hay 32% de alarma falsa por lectura | Tres estados: dentro de banda, indeterminado, fuera, y solo fuera cuando excede dos σ | Simulación con las revisiones reales |
| 11 | Financiamiento indirecto al Tesoro | MANEJABLE | El Tesoro puede ser financiado sin adelantos: compra de bonos en secundario, pases y letras remuneradas, giro de utilidades, compra de dólares al Tesoro | Mirar siete partidas del balance diario del BCRA y de la cuenta del Tesoro | Cierre contra balance publicado |
| 12 | Éxito: el instituto queda como árbitro de la política | FATAL político | Todo depende del dato → quien lo produce decide → el instituto es capturado o debilitado | Producción plural y auditoría; ver desarrollo | Caso cupón PIB [V] |

## Desarrollo de los cinco más graves

### 1. El objetivo: producto nominal trimestral con rezago y revisión

**Premisa.** El único dato de producto nominal es trimestral, sale 11 semanas después (verificado) y se revisa. Mensual solo existe el EMAE, que es real, a precios de 2004, con 50 a 60 días de rezago y revisable (anexo de datos, [S]).

**Mecanismo.** El gasto mensual en pesos se estima como EMAE × un deflactor. Pero el deflactor del PIB no es el IPC: incluye precios de exportación e inversión. En años de devaluación o de salto de commodities, ambos divergen por varios puntos [E]. Así el «dónde estamos» tiene tres errores: el EMAE (±1 pp interanual), el deflactor (±2 a 5 pp) y la revisión posterior del nivel (1 a 3%). Combinados: ±3 a ±5% de nivel en tiempo real [E]; ±2% con el primer dato trimestral; ±1 a ±2% más tras la revisión anual.

**¿Y después qué?** (1) La senda baja de 28% a 5%, es decir, un paso anual de 1 a 2 puntos por trimestre; con un error de 3 a 5% de nivel, la señal mensual es menor que el ruido durante los primeros tres años. (2) El directorio recibe órdenes contradictorias de mes a mes y aprende a esperar al dato final, o a usar la banda para no moverse. (3) La regla se vuelve letra muerta: se cumple sobre el papel y no mueve nada, o se cumple a golpes y genera las recesiones de las que el documento dice protegerse.

**Éxito.** Si la regla anda, el gasto se estabiliza en la senda y el dato revisado queda dentro de ±1%. Entonces nadie puede distinguir el éxito del error de medición, y el desvío tolerado ya es del tamaño del propio objetivo.

**Arreglo (GRAVE).** Meta sobre el PIB corriente trimestral encadenado a cuatro trimestres, con banda de ±4% de nivel y juicio solo sobre el dato con 3 trimestres de maduración. ¿Y después qué? (1) El directorio sabe que hoy no puede ser juzgado; (2) usa su pericia con indicadores de pagos y recaudación para decidir; (3) el costo es que la rendición de cuentas es a un año y medio, que es lo máximo que un dato así permite.

### 2. Meta de nivel, revisiones y empalme

**Premisa.** La meta es de nivel. Si el dato de hace dos años se revisa 3%, o la senda se mueve (y entonces la regla cambia retroactivamente) o la obligación se mueve (y entonces hay que compensar 3% en el año corriente: más de medio año de crecimiento de la senda final).

**Regla de empalme más barata.** Congelar la senda en el nivel publicado al momento de la ley y ajustar el nivel observado por el mismo factor de revisión (empalme por factor: se multiplica toda la serie vieja por el cociente entre el nivel nuevo y el viejo en el trimestre de superposición). Así la senda mantiene el ritmo y las revisiones no crean obligaciones.

**Trampa.** El empalme con factor oculta si la revisión viene de método (informalidad, base) o de datos nuevos. Quien controla la base decide el factor. El cupón PIB lo muestra: en 2014 el cambio de base (a 2004) dejó el crecimiento de 2013 en 2,92%, debajo del umbral de 3,22% que activaba el pago, y la High Court falló contra el país en 2023 por cerca de US$1.500 millones (verificado: https://www.batimes.com.ar/news/amp/economy/argentina-loses-us15-billion-uk-case-over-gdp-linked-bonds.phtml). Ahí cada contrato se liquidaba contra el PIB. En esta propuesta, lo que se liquida es la carrera de un directorio y el rumbo del dinero de todos.

**¿Y después qué?** (1) Con empalme por factor, la obligación de nivel se vuelve casi una obligación de ritmo; (2) entonces los desvíos del pasado no se corrigen y el documento vuelve a una regla de ritmo, que es lo que descartó (pregunta 3); (3) un error de 2% persiste para siempre en el nivel. Eso es lo que hace cualquier meta de nivel práctica: se vuelve de ritmo con memoria corta. Conviene decirlo.

### 3. Incentivos: qué se puede torcer

**Premisa.** Con un objetivo nominal, la torcedura útil es hacia abajo.

**Perillas legítimas.** (a) Informalidad: ~45% (anexo) y una imputación no observable; cada punto de imputación es del orden de 0,5 a 1% del PIB [E]. (b) El producto del gobierno general se mide por costos, así que las paritarias estatales entran directamente. (c) Año base y revisiones anuales de fuentes. (d) El nominal es robusto al reparto entre real y deflactor: subestimar precios y sobreestimar cantidades no cambia el producto corriente. En eso esta regla es mejor que un índice de precios. (e) Valuación del agro y de las exportaciones.

**¿Y después qué?** (1) Gana quien debe en pesos: el Tesoro. (2) Se detecta solo si hay otra fuente: IVA (ARCA), masa salarial SIPA, pagos electrónicos; pero las tres son del mismo Estado. (3) Un ciudadano no puede verificar un PIB como puede verificar un precio en una góndola; el control es de especialistas, no del público. Es más difícil de detectar que torcer un IPC.

**Arreglo (GRAVE).** Un comité con acceso a las tres fuentes y umbral de discrepancia publicado: si el producto nominal diverge más de 2% de una combinación de IVA y masa salarial por dos trimestres, se activa una auditoría pública. ¿Y después qué? (1) El Estado deja de poder torcer una sola fuente; (2) pasa a torcer las tres; (3) hace falta al menos una con control no estatal (cámaras de pago privadas).

### 4. El cese automático

**Mecanismo.** El cese depende de que el gasto salga de la banda según INDEC.

**¿Y después qué?** (1) Un gobierno que quiere sacar un directorio no necesita destituirlo: le alcanza que INDEC publique una cifra baja o espere a que el factor de revisión lo haga. (2) Un director de INDEC que se equivoca, o es presionado, decide la suerte del BCRA; la ley le pide «autonomía» pero lo carga con un poder que ningún estadístico puede ejercer sin ser político. (3) En los dos sentidos se pierde la independencia: o INDEC pasa a ser el instrumento de la política monetaria, o el BCRA pasa a presionar a INDEC para que lo proteja. El antecedente del propio proyecto es la renuncia del director y la postergación del cambio de canasta (contexto del anexo).

**Arreglo (GRAVE).** Quitar el cese. Reemplazarlo por audiencia pública obligatoria, informe de causas, y un comité con producción de dato alternativo. ¿Y después qué? (1) El directorio explica sin perder el cargo; (2) el costo político del apartamiento se paga en credibilidad; (3) se pierde la «regla dura», que era una ilusión.

### 5. La unidad de salarios: quién carga la diferencia

**Premisa.** La propuesta dice que la diferencia entre la unidad de precios y la de salarios la carga el intermediario. En la Argentina esa diferencia fue enorme: los salarios registrados cayeron frente a los precios en 2016-19, en 2022-23 y en 2024 (prensa: caída de 23,9% acumulada en cuatro meses de 2024 [S]), y hubo períodos de recuperación [M]. Un episodio de 15 a 25% de divergencia en cuatro años es un orden de magnitud mayor que el capital de un banco o de un fondo (10 a 15% de los activos [E]).

**¿Y después qué?** (1) Un banco que presta en unidad-salarios y se fondea en unidad-precios pierde 20% del valor real de la cartera en cuatro años. (2) Quiebra o se frena el crédito; el Estado rescata. (3) Con el rescate, la unidad de salarios se vuelve un subsidio encubierto del Estado a los deudores hipotecarios, y los que no son deudores lo pagan.

**Cuál índice.** RIPTE: cubre registrados con 13 meses o más de antigüedad (verificado), así que excluye a los recién llegados y a los informales; sufre composición; se revisa al alza por declaraciones tardías [E]; y es de la Secretaría de Trabajo. El índice de salarios INDEC: puestos fijos (sin efecto composición), pero el componente informal viene con 5 a 6 meses de atraso (verificado en prensa) y diverge del SIPA. El CVS lo usó la pesificación de 2002 [M]. Uruguay: la UR sigue al Índice Medio de Salarios desde 1968 (verificado: https://impo.com.uy/bases/leyes/13728-1968/39); en las crisis de salarios reales bajos protege al deudor. En Uruguay la pérdida la carga un sistema con banco estatal y mercado chico [M].

**Arreglo (GRAVE).** Cuota atada a salarios, saldo atado a precios, plazo variable con tope; el saldo residual al fin del plazo lo cubre un fondo con cuota del intermediario. ¿Y después qué? (1) El deudor carga la diferencia en años de plazo en vez de en cuota; (2) el intermediario cobra el principal real, solo con retraso; (3) el fondo residual se dimensiona con la serie de 15 años de divergencia y se capitaliza.

## Punto 6: ¿resuelve, deja igual o muda los fatales de las dos rondas?

| Fatal de las rondas anteriores (mi rol) | Esta forma |
|---|---|
| Un error de medición se liquida como plata entre partes (hostil-3, A1) | MUDA. Ya no liquida la unidad de gasto, pero lo hace el índice de salarios y la regla de nominales; el error sigue transfiriendo (ataque 3) |
| Rezago de publicación (A6) | MUDA al lazo del banco central: del contrato al directorio |
| Circularidad: la canasta en dólares como ancla (A7) | RESUELVE, la regla es el ancla |
| Alquiler dentro de la canasta que lo indexa (A4) | RESUELVE para alquileres atados a salarios; aparece composición y empleo público |
| Éxito: el índice más creíble que el oficial (A13) | MUDA: el éxito ahora lo da el instituto oficial, y lo carga de poder |
| «Todo lo que se paga» no es consumo (vara-3, 1) | RESUELVE si se usa PIB nominal; el PIB trae su propia no observabilidad |
| Reflexividad: los contratos en la medida financian el gasto (vara-3, 2) | RESUELVE para la unidad; en la regla el lazo mide el gasto y lo corrige: es el diseño |
| Éxito con contratos masivos (vara-3, 14) | MUDA: ya no litiga contra una vara privada, litiga contra una estadística estatal |

## Mejores definiciones operativas

**Objetivo.** PIB a precios corrientes, serie trimestral desestacionalizada de INDEC, suma móvil de cuatro trimestres, evaluada sobre el dato con tres trimestres de maduración, con banda de ±4% de nivel. Empalme por factor en cada cambio de base, sobre el trimestre de superposición. Para decidir mes a mes, el directorio usa un panel de pagos electrónicos, recaudación de IVA y masa salarial del SIPA, publicado con el mismo rezago. Tolerancia: ±4% mientras la senda baje más de 5 pp por año; ±2% desde la meseta.

**Unidad de salarios.** Variación mediana mensual de la remuneración de los mismos CUIL registrados en SIPA, sector privado, sin el piso salarial, encadenada, publicada con 2 meses de rezago y sin revisión: el valor del mes t se fija con lo conocido en t+3. Usada solo para la cuota; el saldo sigue la UVA; plazo con tope.

**Ataque propio a ambas.** La del objetivo: con banda de ±4% el desvío tolerado excede el tamaño de la senda final (5%), y la regla no ata en la meseta hasta que se estreche. La de salarios: el SIPA solo ve a los registrados (~55%), así que el deudor informal queda sin la unidad, y la propuesta lo reconoce (punto débil 11).

## Comparación con una meta de inflación

La regla exige más de las estadísticas. El IPC sale a las 2 semanas, no se revisa, y su error de nivel por canasta es de 1 a 3% acumulado en años [E]. El PIB nominal tiene 11 semanas de rezago, revisión de 1 a 3% y un error en tiempo real de ±3 a ±5%. En términos del objetivo, una meta de inflación de 5% con error de ±0,3 pp mensual es más precisa que una de gasto de 5% con error de ±2 a 3 pp interanual. Lo que la regla gana es robustez al reparto real-precio y a la sequía; lo que pierde es verificabilidad.

## Las 3 cosas que me harían cambiar de opinión

1. Una serie de revisiones de INDEC 2005-2025 con error medio absoluto del PIB corriente menor a 1% entre el primer dato y el tercero.
2. Un acceso garantizado y público a pagos electrónicos y recaudación diaria, con una fuente no estatal.
3. Una simulación con las divergencias reales salarios/precios que muestre al intermediario solvente con el arreglo de cuota-saldo.

**Lo más sólido de la propuesta:** el producto nominal es inmune a la discusión sobre el reparto entre cantidades y precios, y sacó la liquidación de contratos del número que mide una de las partes.
