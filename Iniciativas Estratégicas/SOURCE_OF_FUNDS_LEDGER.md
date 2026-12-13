# Libro Mayor de Fuentes de Fondos — ¡BASTA!

> **STATUS:** current
> **CANONICAL_ARCHITECTURE:** 27 thematic + PLANRUTA protocol
> **REGISTRY:** ver `PLAN_REGISTRY.yml`
> **REPLACES:** `PRESUPUESTO_CONSOLIDADO_BASTA.md` (mantener como histórico)
> **PRINCIPIO:** una fuente, un dueño, una fecha de disponibilidad, una calificación de confianza.
> **LAST_AUDIT:** 2026-12-13

## Reglas

1. Cada fuente aparece **una vez**. Sin doble conteo entre PLANes.
2. Cada fuente tiene clasificación: `gross_investment | public_net_cost | private_cooperative_capital | debt_financing | reassignment | future_return`.
3. Cada fuente tiene calificación de confianza: `alta | media | baja | especulativa`.
4. Retornos futuros NO se cuentan como fuente disponible para tranche-1.
5. Las reasignaciones requieren ley o decreto firmado para subir a `alta`.
6. Toda fuente con disponibilidad > 12 meses debe tener fuente de respaldo (cobertura).
7. Los 17 pisos sectoriales son antecedentes. El piso único propuesto por PLANPACTO los sustituye desde tranche-3+ si se aprueba. El 7,5% del gasto primario consolidado equivale al 2,40% del PBI sólo en el escenario de gasto primario del 32%. Cada escalón expresa protección de referencia, sin autorizar gasto.

## Tope fiscal del primer tranche (24 meses)

**Tope duro:** 3,5% del PBI anual para el incremento del gasto público respecto de 2025. El PEO contrasta cada ejercicio y el acumulado de 24 meses contra sus respectivas bases, prorrateando períodos parciales. Separa reasignaciones, capital privado, costo público incremental y deuda que lo financia. No se suma un préstamo al gasto que paga. Sin base y calendario de ejecución verificados, el cumplimiento queda pendiente y no se autoriza escalar.

## Tabla maestra de fuentes

| ID | Fuente | Clase | Confianza | Disponibilidad | Dueño | PLANes consumidores |
|----|--------|-------|-----------|----------------|-------|---------------------|
| F01 | Reasignación de subsidios energéticos | reassignment | media | Desde 2026-Q4 con acto y saldo verificados | Ministerio de Economía | PLANEDU y PLANDIG. Respaldo condicionado de PLANSAL y PLANAGUA. PLANEN y PLANVIV sólo por cupo separado |
| F02 | Crédito multilateral (BID línea agua) | debt_financing | media | Desde 2027-Q1, contra desembolso | Hacienda + BID | PLANAGUA y, sólo con autorización expresa y cupo separado, PLANISV |
| F03 | Bonos largos (10-15 años) | debt_financing | baja | 2027-Q2 | Hacienda | PLANVIV, PLANAGUA, PLANDIG |
| F04 | Reasignación FONAVI/RENABAP | reassignment | media | 2026-Q4 | MinHabitat | PLANVIV |
| F05 | Canon de uso de agua | future_return | baja | Tranche-2, tras convenio y cobro | Agencia Aguas (execution cell) | PLANAGUA (no en tranche-1) |
| F06 | Ahorros PLANREP (atrición voluntaria) | future_return | baja | 2032–2036 como primera ventana con superávit proyectado, sujeto a verificación | PEO | PLANEDU sólo con superávit sostenido y asignación expresa. PLANSAL sólo con saldo asignado por separado |
| F07 | Capital cooperativo (Bastardas) | private_cooperative_capital | media | 2027-Q3 | ANEB execution cell | PLANEB |
| F08 | Rentas capturadas litio/hidrocarburos | future_return | especulativa | 2030+ como horizonte, auditoría L2 en 2031–2033 y giro efectivo posterior | PLANTER L2 | Fondo Soberano Ciudadano único (no en tranche-1/2). Sin anticipo para PLANVIV ni caja paralela de PLANMON |
| F09 | Multilateral salud (Banco Mundial) | debt_financing | media | 2027-Q1 | MinSalud | PLANSAL |
| F10 | Convenios provinciales (adhesión) | reassignment | baja | rolling | PEO | transversal |
| F11 | Ahorros PLANDIG (interoperabilidad) | future_return | baja | 2029+ | PEO | Reflujo verificado (no en tranche-1) |
| F12 | Captura de evasión (procurement OS) | future_return | media | 2027+ | PEO | Reflujo verificado (no en tranche-1) |

## Tabla por PLAN — primer tranche

| PLAN | USD anual op | Inversión 24m | Fuente principal | Fuente secundaria | Respuesta ante faltante |
|------|--------------|---------------|------------------|-------------------|---------------|
| PLANAGUA | 1.2B | 3.5B | F02 | F03 | Verificar desembolso o respaldo antes de iniciar |
| PLANVIV | 2.5B | 8.0B | F04 | F03 | Elevar el faltante sin reducir la meta |
| PLANSAL | 1.8B | 2.0B | F09 | F01 | priorizar APS |
| PLANEDU | 0.6B | 0.8B | F01 | F10 | Verificar convenios y cupos |
| PLANISV | 0.05B | 0.15B | F02 parcial autorizado | Convenio INTA | Limitar compromisos a lo firmado |
| PLANEB | 0.1B | 0.5B | F07 | bancarización pública | piloto único |
| PLANDIG (estadio A) | 0.4B | 1.2B | F01 | F03 | mantener identidad-lite |
| PLANRUTA | 0.02B | 0.05B | reasignación interna | — | OK |
| PLANPACTO (Fase 0) | Pendiente de costeo | Pendiente de costeo | Partida identificada y aprobada por Economía antes de ejecutar | Sin respaldo comprometido | Sólo preparación hasta la firma |
| **Subtotal de los ocho renglones cuantificados** | **6.67B** | **16.2B** | | | |

## Reconciliación con `PRESUPUESTO_CONSOLIDADO_BASTA.md`

La tabla del 22-plan addendum estimaba USD 51.26–65.43B anuales en régimen. La tabla del análisis daba USD 49.44–61.43B. **Esta divergencia se cierra explicitando que aquellas eran estimaciones de régimen completo (post-2040), no de primer tranche.**
El régimen completo a 2040 queda como referencia histórica.
- Estimación reconciliada: **USD 50–60B anuales**, equivalente a **7–9% del PBI estimado 2040**.
- Esta cifra **no es un compromiso**, es un techo de diseño.
- Los ocho renglones cuantificados equivalen a **USD 29.540M brutos** si se ejecutan dos años completos de operación y toda la inversión. El calendario de cada piloto determina el desembolso. El subtotal excluye la Fase 0 de PLANPACTO y toda preparación pendiente de costeo. No permite certificar el tope fiscal.

## Stress tests obligatorios

Cada PLAN en tranche-1 debe modelar 5 escenarios. Detalle por PLAN en `STRESS_TESTS_TRANCHE_1.md`:

1. **Recesión -3% PBI:** ¿qué se recorta?
2. **Sobrecosto +30%:** ¿qué se posterga?
3. **Multilateral demorado 12m:** ¿qué fuente cubre?
4. **Provincias no adhieren:** ¿qué piloto sobrevive?
5. **PLANREP no genera ahorros:** ¿qué reflujos se pierden?

## Fuentes prohibidas en tranche-1

- F05, F06, F08, F11, F12 — todas son `future_return`. No financian launch.
- Constitucionalización de pisos presupuestarios — diferida hasta tranche-3+.
- Cualquier fuente con confianza `especulativa`.

## Cadencia de revisión del libro mayor

- **Mensual:** Tesorero del PEO actualiza confianza por fuente.
- **Trimestral:** revisión con Mesa de Gobierno + reporte público.
- **Anual:** auditoría externa + posible recategorización.
- **Trigger automático:** si una fuente cae a confianza `baja`, activar stress test correspondiente.

## Disponibilidad por ejercicio

Economía publica una fila por fuente, ejercicio, destinatario y acto. Registra el monto efectivamente disponible, el cupo asignado, el compromiso, el pago y el saldo. Cada pago identifica un único compromiso. La suma de cupos ordinarios y de respaldo no puede superar el saldo distribuible. Un respaldo usado libera o sustituye el compromiso anterior. Si faltan el acto, el monto o la fecha, el cupo utilizable es cero. Una fecha prevista no acredita un desembolso.

| Fuente | Aplicación al inicio | Límite que se controla |
|---|---|---|
| F01 | PLANEN certifica el ahorro transferible y Economía asigna por acto a cada receptor. Una reasignación presente debe documentarse por separado del ahorro proyectado para 2031. | PLANEDU y PLANDIG presupuestan juntos USD 4.000M brutos en dos años. El reparto queda pendiente hasta identificar los cupos. El ahorro de un retrofit no se vuelve a contar como ingreso de vivienda. |
| F02 | Hacienda registra el desembolso de agua y separa, sólo si el convenio lo permite, la parte de suelo. | La suma de ambos usos queda dentro del crédito desembolsado. Sin cupo para suelo se usa sólo el convenio INTA disponible. |
| F03, F04, F07, F09 y F10 | Cada responsable acredita el desembolso o partida vigente antes del piloto. | F03 es un respaldo compartido. Si se demora el crédito, el PEO verifica disponibilidad conjunta y prioriza los servicios esenciales. |
| PLANPACTO y preparación de PLANFOCO | El CFF presenta el costo de Fase 0 aparte de la transición. La preparación de PLANFOCO queda sujeta a la reasignación efectiva de pauta y se registra antes de gastar. | Sin partida nominada no hay ejecución adicional. Si se autoriza una, se recalculan subtotal y tope. La prueba civil de PLANPUERTA no usa fondos públicos. |

Las fases posteriores se incorporan al libro por ejercicio antes de autorizar gastos. La cartera de diseño de PLANSEG excluye ingresos de PLANSUS. Para el Fondo Soberano Ciudadano rige el reparto de PLANTER y PLANPREGUNTA. La renta previsional sólo descuenta beneficios efectivamente pagados.
