# Panel 3 — Revisión operativa (operador fintech)

Convención: SÉ = conocimiento operativo o dato del material de apoyo. ESTIMO = juicio mío, sin fuente; ordenes de magnitud. No hice búsqueda web: no contrasté nada afuera del material.

## (a) Veredicto: APROBAR CON CAMBIOS SERIOS

El Pulso v1 como fondo CER corto con transparencia y comité es operable y legal. Lo que no es operable tal como está escrito son cuatro promesas: "rescata al instante", "al costo", "sigue a la Vara", "compuertas". La Red y el cronograma, tal como están, no sobreviven una conversación con un operador.

## (b) Objeciones por gravedad

**1. El pago instantáneo desde un fondo CER no tiene arquitectura y el borrador no dice quién pone el riesgo.**
Qué no funciona: un FCI CER rescata a T+1 o más; el QR liquida en segundos. Además la cuotaparte se valúa al cierre (valor del día, conocido después), así que en el mostrador no se sabe cuántas cuotas se rescatan. Por qué importa: alguien adelanta pesos. Hoy lo hace el PSP con su propio balance, y con un NAV que se mueve (a diferencia de un money market, cuyo valor es casi determinístico) también absorbe el error de valuación.
Arreglo: dos tramos dentro del reglamento. Tramo pago (T+0: caución overnight, cuenta remunerada, money market) y tramo ahorro (CER). Pagos solo contra el tramo pago, con recarga automática desde el tramo ahorro a T+1. Tamaño ESTIMO: 10-15% del patrimonio en T+0, más 20% en bonos con mercado secundario T+0/T+1, para cubrir salidas de estrés de 5-8% diario (en uso normal una billetera mueve ~1% diario del saldo; ESTIMO). Costo de esa liquidez: 15% del fondo rindiendo la tasa del money market (17,3% TNA, contexto) en vez de CER + ~7,7% real (contexto) cuesta ~2,5-3 puntos anuales de rendimiento sobre la Vara. Línea del PSP: no se la dan gratis; cobran por ella o exigen prefondeo, con tope por usuario y por día (p. ej. ARS 200-300 mil) hasta recargar.

**2. "Al costo" no cierra en la escala en que arranca.**
Números ESTIMADOS: gerente 0,8-1,5% anual, depositaria 0,08-0,15%, auditoría, CNV y tecnología otros 0,1-0,2%; total 1,0-1,8% sobre patrimonio. Con US$10 millones (≈ARS 15.000 millones al mayorista de $1.516, contexto) ingresan US$100-180 mil; los costos fijos de un fondo propio con cartera diaria, comité, auditoría y desarrollo de rescate-pago son US$200-300 mil. Equilibrio: US$20-30 millones, es decir 100-150 mil usuarios activos con saldo medio de US$200-300. Peor: el costo de adquirencia QR (comercio paga ~0,4-0,8%, tope regulado; ESTIMO) no va al fondo, va a PSP y adquirente; el fondo no cobra nada por pagar. El PSP pierde el spread de flotante que hoy gana con su propio money market y tiene que cobrar algo.
Socio: un PSP o fintech de segunda línea, o brazo fintech de un banco mediano, que busque AUM y diferenciación; una sociedad gerente chica a la que la cooperativa le trae distribución. Los grandes (Mercado Pago, Ualá) no lo harán: cada peso en el Pulso es un peso que sale de su money market. Cláusula realista: mínimo garantizado de patrimonio o fee de arranque subsidiado por el movimiento.

**3. "Sigue a la Vara" es promesa de paridad disfrazada.**
Qué no funciona: un fondo con duración de 6-12 meses cae cuando suben las tasas reales (ESTIMO: +200 pb = -1% a -2% de cuotaparte). Además tracking error diario de 0,1-0,3% contra la UVA y días de cuotaparte negativa son normales (ESTIMO). Súmale el drag del tramo T+0. Y el 25% exterior rompe la métrica: son activos en dólares, no CER; vs. Vara agregan volatilidad cambiaria, no reserva. Esa porción además está en pausa (RG 1153/2026, material de apoyo, PARCIAL) y exige 75% local (art. 6).
Arreglo: publicar "rendimiento sobre Vara" con histórico y banda, nunca "sigue a la Vara". Sacar el exterior de v1 o ponerlo como tramo opcional rotulado dólar.

**4. Las compuertas no son compatibles con un medio de pago diario.**
Qué no funciona: un rescate masivo ya incluye los pagos; si el exceso se paga "en cuotas o en especie", el comercio cobra pero el usuario queda trabado. En especie es inútil para minorista: nadie quiere un bono TZX27 en una cuenta comitente que no tiene. Y una compuerta publicada de antemano es lo que el depositante mira para correr antes. Por qué importa: el diseño crea el gatillo de la corrida.
Arreglo: reemplazar por swing pricing (cargo por rescate que va al fondo y crece con el flujo del día), tope diario por cuenta (prorrata) para rescates a banco, y exenciones solo para pagos chicos del tramo pago. Se comunica como indicador de cobertura de liquidez en vivo (hoy 18%, umbral 10%), no como bloqueo. Cualquier suspensión requiere autorización CNV; el reglamento no puede imponerla solo (ESTIMO, verificar con abogado).

**5. La Red no circula con 33% de inflación y crédito a tasa cero.**
Qué no funciona: con ~2% mensual, quien acepta un saldo positivo pierde 2% por mes; ninguna PyME vende por crédito mutuo. WIR y Sardex nacieron con inflación casi nula; el trueque argentino se rompió por sobreemisión (precedentes). Indexar el saldo cae en los arts. 7 y 10 de la Ley 23.928 (marco legal: sin norma que lo autorice para contrato privado). IVA, Ganancias y cargas deben pagarse en pesos: si 21% de cada factura es efectivo, el crédito mutuo cubre como mucho el margen.
Arreglo: ciclos de 30-45 días, saldos en pesos con actualización pactada como "especie" (arts. 765/766 reformados, DNU 70/2023), no como indexación; liquidar contra Factura de Crédito Electrónica MiPyME (Ley 27.440) para tener título ejecutivo. Software: Cyclos (open source) o equivalente; ESTIMO ocho a diez rubros complementarios y 150-300 empresas en una ciudad para ver circulación; Sardex necesitó brokers humanos (1 cada ~100 empresas; ESTIMO) y años para pasar de 3.000 firmas. Morosidad esperable en crédito mutuo ESTIMO 1-3% del volumen; fondo de garantía de 3-5% del volumen anual, tope de saldo negativo ≤10-15% de ventas anuales. Pasa a ser uno de los dictámenes más urgentes (Ley 21.526).

**6. La vara ciudadana como disparador contractual es un oráculo manipulable.**
Qué no funciona: la cláusula de sustitución convierte a un índice hecho por voluntarios en regla de pago de contratos. Quien controle la carga de tickets controla millones. Tickets de supermercado, fotos de góndola y precios online (sesgo a retail formal y urbano) no son un IPC; el INDEC usa decenas de miles de cotizaciones al mes (ESTIMO).
Arreglo: usarla como auditor público, no como gatillo. Para la cláusula: mediana de índices ya existentes (IPC CABA, Córdoba, REM/privados, series de precios online tipo PriceStats). Antifraude: tickets con CAE y QR de ARCA verificables por servicio de constatación; deduplicación por hash; cuota máxima por usuario y comercio; reputación; umbral mínimo ESTIMADO de 5.000 observaciones verificadas por mes, repartidas en 6 regiones, antes de publicar. 12 meses de serie no bastan para ser creíble; ESTIMO 24 y revisión externa de un instituto.

**7. El sello Pulso no tiene quien lo otorgue.**
Qué no funciona: solo la CNV autoriza fondos; una cooperativa no certifica carteras. Una cooperativa que promueve y distribuye cuotapartes podría necesitar registro como agente de colocación y distribución (ESTIMO, verificar). Hoy CAFCI y los gerentes publican cartera con rezago; diaria sería voluntaria.
Arreglo: el sello es un contrato de adhesión con auditor externo y depositaria que concilian a diario; sanción = retiro del sello. Datos mínimos, JSON/CSV, firmados con hash: ISIN o ticker, nominal, precio y fuente, emisor, duración, rendimiento sobre Vara y desvío, cobertura de liquidez T+0/T+1, flujo neto del día, concentración de los 10 mayores cuotapartistas, contraparte de cauciones.

**8. Plazos y orden de H1/H2 son optimistas; la ley corta es fantasía en año electoral.**
ESTIMO realista: fondo con reglamento aprobado por CNV: 6-9 meses desde que hay gerente y depositaria comprometidas. Rescate-pago con PSP: 6-9 meses de desarrollo y pruebas, más certificación; salir con QR en 12-15 meses, no en 6. Vara ciudadana MVP: 4-6 meses; serie creíble 24. Red: dictamen 2-3 meses, piloto 9-12. H1 de 6 meses solo alcanza para convenios y reglamento. La ley corta en 12-24 meses con elecciones presidenciales en 2027 (contexto: sin mayoría propia) es improbable; el diseño no debe depender de ella.

## (c) Errores fácticos

- Art. 30 de la Carta Orgánica: los supuestos "aceptación inducida" y "valores de hasta 10 veces el billete mayor" figuran como [V] vigentes. El marco legal dice que son texto de proyectos (Asseff, 1311-D-2023), no ley; el art. 30 vigente usa la expresión sin definirla.
- "Sin emisor": la sociedad gerente emite las cuotapartes y el reglamento define el valor; "no tiene emisor" confunde.
- "No hace falta licencia": el PSP debe estar inscripto en el BCRA, y quien distribuye fondos puede requerir registro CNV.
- "Reserva que no depende del Tesoro" con 25% exterior: custodia local, es dólar y no CER, y estaba pausada (RG 1153/2026).
- "Fondos de dinero 2008" como antecedente de corrida: el caso documentado es el Reserve Primary Fund de EE.UU., no uno argentino; aclararlo.
- "El dólar no protege del precio de la leche": depende del período; con el mayorista en $1.516 y 33% interanual (contexto), 2026 muestra atraso cambiario; si el peso se devalúa, el Pulso pierde contra el dólar.
- Datos tributarios del borrador todos [M]: no usar.

## (d) Lo que agregaría

1. Tabla de impuestos al usuario: débitos y créditos (Ley 25.413) sobre movimientos de cuentas, percepciones/retenciones provinciales sobre créditos (SIRCREB), tratamiento de Ganancias de cuotapartes CER para personas humanas; ESTIMO que hay costos fijos que el usuario ve en el extracto y que erosionan la "Vara". Verificar con contador.
2. Pantalla de saldo: un solo número grande en pesos; debajo, "equivale a X Varas" y "rinde Y% sobre la Vara este mes"; nunca dos saldos principales. Cuando la cuotaparte baja, mostrar el pago como siempre en pesos y explicar en una línea ("hoy tu ahorro valió 0,4% menos; en 30 días rindió +1,1% sobre la Vara"). El mostrador no se entera: el comercio cobra pesos.
3. Métricas de salida previas: patrimonio y usuarios mínimos para seguir (US$10 millones y 40 mil activos al mes 12) y plan de cierre devolviendo el dinero.
4. Tokenización: no. El BCRA mantiene la prohibición a PSP con cuentas (A 7506/7759); los rieles de pago ya existen (Transferencias 3.0, QR), así que un token no agrega nada al pago. Revisitar solo si CNV autoriza cuotapartes tokenizadas y el BCRA cambia la regla.
5. Prueba piloto de 500-1.000 usuarios con topes bajos antes de abrir.
