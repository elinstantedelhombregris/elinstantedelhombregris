# Panel hostil 1 — El banquero central

**Sobre:** `moneda-desde-cero` (v2) y `moneda-transicion` (v1), 10/11/2026.
**Marcas:** [S] certeza (aritmética del diseño o historia estándar) · [E] estimación · [M] recuerdo sin verificar.
**Supuestos [E]:** PBI ≈ US$640.000 millones; saldos iniciales (depósitos privados más circulante) ≈ 25-30% del PBI.

## Tabla de ataques

| # | Ataque | Clase | Cadena (1 → 2 → 3) | Arreglo | Evidencia |
|---|---|---|---|---|---|
| A1 | La etapa 5 sin la 6 es Brasil 1964-94; la regla «sin fecha» es lo opuesto de la URV | GRAVE (fatal para el camino si la 6 no llega) | Todo indexado, el peso como medio de pago y sin ancla → cada shock se repite en contratos → inflación por escalones, crónica | No entrar a la 5 sin la ley de la 6; sueldos al final, en un tramo corto con fecha | Modelo de inercia con indexación al 2% mensual |
| A2 | Meta estricta de nivel de precios ante un shock de oferta | GRAVE | Sequía → la canasta pasa de 1 → canje y contracción → deflación forzada del resto con sueldos rígidos → desempleo | Anclar a un índice de salarios; jubilados indexados aparte a la canasta | Simulación con precios rígidos y curva de Phillips |
| A3 | Sin velo nominal: el salario real baja solo por recorte o por desempleo | GRAVE | Caen los términos de intercambio → recorte explícito resistido → despidos → mora → ejecuciones → corte de crédito (Chile 1982) | El mismo de A2, más cláusulas contingentes y tope de cuota con extensión de plazo | Piloto de convenio con cláusula contingente |
| A4 | El canje (3.3) contradice la regla de precio de mercado (3.1): ataque con índice anticipable | GRAVE | Raspado anticipa el salto → crédito en canastas para canjear → tasa defensiva o suspensión a fecha previsible | Liquidar al índice del día de pago (30-60 días) con banda de ±2% sin canje | Agentes que pronostican el índice |
| A5 | Con reservas de la mitad, la meta de multiplicar el crédito no cierra | GRAVE | Crédito ≤ (1−ρ)·saldos ≈ 13-19% del PBI, como hoy → el 80% chileno pide US$256.000-510.000 millones de reserva | 100% sobre lo que está a la vista, ~0% sobre el plazo calzado | Datos de plazos; intención de depositar el colchón |
| A6 | La Cámara presta sin nada con qué prestar | GRAVE | Corrida sistémica → opción en todas las casas = corralito de hecho → garantía estatal → imprenta por ley | Fondo mutual de liquidez (5%), línea externa contingente, certificados de cámara con vencimiento | Estrés heterogéneo (H45), calibrado con Tequila |
| A7 | El Estado sin válvula ante una catástrofe | GRAVE | Pandemia de 6-7% del PBI [M] contra un fondo de 3% → mercado cerrado → recorte o default en canastas que pega en las casas | Válvula paramétrica con tope, sin canje, impuesto de amortización votado antes y caducidad | Contrafáctico 2020 con estas reglas |
| A8 | La apreciación real se come la cobertura | GRAVE | Canasta +50% en dólares → cobertura de 0,50 a 0,33 [S] → contracción en recesión (tipo 2024) | Mínimo medido a promedio de 12 meses; colchón anticíclico de reservas | Simulación con g = +50% y recesión |
| A9 | El éxito atrae capital caliente | GRAVE | Activo real, canjeable y libre → entrada, auge hipotecario, apreciación → parada súbita y corrida de no residentes | Encaje no remunerado por regla a no residentes y saldos de menos de un año (Chile 1991-98 [M]); tope de LTV | Modelo de flujos de cartera |
| A10 | El peso residual cobra el impuesto inflacionario al 45% informal | GRAVE | Demanda de pesos cae (Cagan) → el peso se acelera → lo pagan los que no tienen cuenta; la señal de aborto no tiene vuelta | Vales y transferencias sociales en la unidad primero; conversión final corta | Curva de Cagan 2023-26 |
| A11 | Se pierde el señoreaje y la deuda es corta e indexada | MANEJABLE | Se pierde ~1-1,5% del PBI [E] → hay que cubrirlo con impuestos → reprogramación trimestral sin licuación | Presupuestarlo en la etapa 5; plazo mínimo de la deuda | H44 |
| A12 | Las reservas tienen costo de oportunidad | MANEJABLE | 15-25% del PBI al 4% contra un capital que rinde 10-15% → 1-2% del PBI por año [E] | Declararlo; el arreglo de A5 lo baja | Cuenta simple |
| A13 | El índice es el ancla | MANEJABLE | Error de 1% → flujo de canje; la lista fija sobreestima el costo de vida 0,5-1% anual [M] | Banda de A4; índice encadenado | Comparación con Fisher |
| A14 | Lazo Estado-casas por la garantía | MANEJABLE | La «buena garantía» termina siendo bono estatal → 2001 | Excluir la deuda soberana de la garantía; tope de cartera | — |

No hay ataque FATAL contra el **diseño ideal**. A1 es fatal para **el camino escrito** si la etapa 6 no llega.

## Los cinco más graves

### A1. Trabarse en la etapa 5 es Brasil, y la regla 2 lo garantiza

La etapa 5 pasa a la unidad la deuda, los impuestos, los sueldos y después los precios. El peso sigue siendo el medio de pago y lo emite el BCRA. El ancla (el canje) llega en la etapa 6, que depende del Congreso. La condición de entrada es «menos de 2% mensual»: 27% por año.

1. Con todo indexado sobre el peso, la unidad no ancla: es la UF de los 80, con 20-30% anual [S].
2. Asalariados, jubilados y Estado quedan cubiertos, y nadie pierde lo suficiente para exigir estabilizar. Cada shock se repite en los contratos.
3. La inflación sube un escalón por shock. Brasil, con corrección monetaria desde 1964, bajó a ~20% en 1973 y pasó el 1.000% en 1989-90 [M]; Israel llegó a ~400% en 1984 [M].
4. **Final estable y peor que hoy:** indexación crónica que esconde el costo de la inflación.

**El agravante lógico.** La URV funcionó porque duró cuatro meses y tenía fecha firme [S]. «Nunca se anuncia una fecha» deja abierta durante años la doble unidad: toma la herramienta y le saca lo que la hacía terminar.
**Arreglo.** La 5 no empieza sin la ley de la 6 sancionada. Los sueldos entran al final, en un tramo corto y con fecha anunciada al entrar. **¿Y después?** 1. La etapa 5 espera al Congreso. 2. Mientras tanto los asalariados siguen en pesos, que es la deuda que el camino quería saldar. 3. Es un costo visible y acotado si el peso baja de 2% mensual; preferible a un régimen crónico.

### A2 y A3. El ancla equivocada: cada shock real termina en desempleo

El canje fija el precio de la **lista de consumo**: es una meta estricta de nivel de precios, que revierte lo que pasó. Los sueldos y las deudas están en canastas, o sea que son reales.

**Sequía.** 1. Los alimentos suben 20%, la canasta ~5%, y conviene canjear. 2. Un canje x obliga a cobrar crédito por x(1−ρ)/ρ [S]: con ρ = 1/2, un canje de 10% se lleva 20% de la cartera; con ρ = 1/3, 30%. 3. Para volver a 1 tienen que bajar en canastas los precios de todo lo demás. Con sueldos rígidos, baja la cantidad: desempleo fuera del agro, en un año de sequía. La simulación da 0,1% de pérdida porque no tiene precios rígidos (su anexo lo admite).

**Caída de términos de intercambio o parada súbita.** 1. El salario real de equilibrio cae 10-15% y no hay inflación que lo haga. 2. El recorte explícito de un número que está a la vista lo resisten los sindicatos, y las empresas despiden. 3. Mora en hipotecas que no se licúan, ejecuciones, las casas pierden su capital de 15-20% y cortan crédito, y vuelve el desempleo. 4. **Final:** Chile 1982, con tipo de cambio fijo y salarios indexados hacia atrás: el PBI cayó ~14% [M]. Termina en rescate y en ley de emergencia.

**¿Peor que el oro?** No en deuda: el nivel de precios no cae, así que no hay deflación de Fisher (−25% en 1929-33 [M]), y el tipo de cambio flota. Sí ante shocks internos: el oro dejaba moverse el nivel interno; esto lo fija.

**Arreglo raro y barato:** anclar la unidad a un **índice de salarios** y no a la canasta; jubilados y planes, indexados aparte a la canasta. **¿Y después?** 1. En la sequía los precios suben y el sueldo en unidades queda quieto: el salario real cae sin despidos, con regla. 2. Las hipotecas siguen al ingreso del deudor (la lección UVA 2018) y la mora no se dispara. 3. La productividad hace bajar los precios de consumo 1-2% por año (la norma de Selgin), algo que hay que aceptar sin tocarlo. El costo nuevo es medir salarios con 45% de informalidad.

### A4. El canje contradice la sección 3.1

La sección 3.1 dice que todo cambio de activo va «a precio de mercado del momento» para que nadie gane por saber el valor de mañana. El canje (3.3) es un cambio a **precio de índice**. Si usa el valor publicado por adelantado, vuelve la ganancia anticipada. Si usa un valor en tiempo real, ese índice no existe: el relevamiento en la calle no es diario.

1. El raspado de precios anticipa que el próximo tramo salta 5%. 2. El especulador toma crédito en canastas en la casa, canjea después del salto y devuelve: gana 5% menos la tasa, financiado por la víctima. Suecia defendió su moneda en 1992 con una tasa de 500% [M]. 3. La casa estrangula a sus deudores o suspende el canje. Una suspensión que se puede prever invita a adelantarse: hay corrida cada vez que el índice va a saltar.
**Arreglo:** el canje se pide hoy y se liquida al índice del día de pago, a 30-60 días, con banda de ±2% sin canje (como los puntos del oro). **¿Y después?** 1. Desaparece la ganancia por anticipar. 2. El ancla se vuelve más lenta: dentro de la banda el desvío dura meses. 3. Combinado con A2, la volatilidad del índice es menor y la banda alcanza.

### A5 y A8. La cuenta de las reservas

**Cuánto es.** Un tercio a la mitad de 25-30% del PBI: US$53.000-96.000 millones [E]. El BCRA tiene US$48.565 millones brutos y netos cerca de cero [prensa]. Lo aporta el colchón.

**El crédito.** Con ρ = 1/2, el crédito no pasa de 13-15% del PBI con los saldos de hoy: **lo mismo que ahora**. Llegar al 80% chileno pide US$510.000 millones de reserva (ρ = 1/2) o US$256.000 millones (ρ = 1/3), es decir, **todo el colchón y para siempre** [S, sobre los supuestos]. En cobertura de dinero amplio, es la Convertibilidad con canasta en lugar de dólar: hereda que no hay prestamista con recursos y que el dinero es procíclico, y le corrige el atraso cambiario nominal.

**El tipo de cambio real.** La cobertura es reservas / (saldos × precio de la canasta en dólares). Si la canasta sube 50% en dólares, la cobertura cae de 0,50 a 0,33 [S], en la zona de quiebra de la simulación, que probó solo +30%. En 2024 la apreciación vino **con** recesión [M]: el diseño obligaría a contraer el crédito en esa recesión. La depreciación, en cambio, mejora la cobertura, y esa es una virtud real del diseño.
**Arreglo:** reserva de 100% sobre lo que está a la vista y ~0% sobre el plazo calzado no canjeable antes del vencimiento; el mínimo medido a promedio de 12 meses. **¿Y después?** 1. Las corridas contra lo que está a la vista se vuelven imposibles. 2. El crédito crece con el ahorro a plazo (15-17% del PBI [M]): lento, sin depender del colchón. 3. Se renuncia a multiplicar rápido el crédito, y la Cámara casi no necesita prestar: se cierra la mitad de A6.

### A6 y A7. Sin prestamista ni válvula, la imprenta vuelve por ley

**La Cámara** solo tiene los dólares que le den. 1. Una corrida sistémica también vacía a las casas sanas. 2. Todas invocan la cláusula de opción a la vez: un corralito de hecho, que contradice la 3.6. 3. Los saldos suspendidos cotizan con descuento entre casas (1907, ~4% [M]) y la gente pide garantía estatal. 4. Se gasta el fondo de 3%. **Final:** una ley le da imprenta a la Cámara, con la lección aprendida de que la regla se suspende.

**El Estado.** En 2020 la emergencia se financió con ~7% del PBI del BCRA [M]. 1. El fondo cubre menos de la mitad. 2. El mercado está cerrado para un emisor con nueve defaults. 3. Recorte en plena pandemia o default en canastas, que no se licúa y le pega a las casas que tengan esos bonos.

**Arreglo: una válvula escrita.** Disparador que no decide el gobierno (declaración de la OMS, caída del PBI de más de 8% medida por los productores del índice, o guerra votada por dos tercios). Tope de 3% del PBI en certificados no canjeables a cinco años y aceptados para impuestos. El impuesto que los amortiza se vota con la válvula, y caduca sola. Para la Cámara: fondo mutual de liquidez de las casas y línea externa pactada antes. **¿Y después?** 1. La pandemia se cubre sin romper la regla, porque la excepción estaba escrita. 2. Se amortiza con un impuesto que ya existía, y el costo se ve. 3. Los gobiernos van a querer ampliar la lista de catástrofes. Lo que defiende es que el disparador queda fuera de la política y que para ampliar el tope hay que votar más impuesto.

## Cierre

**Me harían cambiar de opinión:**
1. Una simulación con precios rígidos, expectativas y quiebras donde el canje sobre la canasta, ante sequía y términos de intercambio, cueste menos de 2% del PBI.
2. Un piloto que muestre que más de la mitad del colchón entra y se queda durante un shock.
3. Que la etapa 6 pueda sancionarse antes o junto con la 5.

**Lo más sólido, que no hay que tocar:** que el tipo de cambio contra el dólar flote mientras el canje ancla el valor interno. Corrige el error mortal de la Convertibilidad, y hace que una depreciación llene las reservas en lugar de vaciarlas.
