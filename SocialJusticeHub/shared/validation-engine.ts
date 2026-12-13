// El Arquitecto — Validation Engine
// 37 rules across 7 categories, checking ecosystem coherence

import { PLAN_NODES, DEPENDENCIES, REQUIRES_DEPENDENCIES, TIMELINE_PHASES, PISOS_SUSTITUTIVOS, ECOSYSTEM_METRICS, type PlanNode } from './arquitecto-data';

// Conteo esperado de PLANes del ecosistema (al 2 de agosto de 2026).
// Actualizar deliberadamente cuando se sume o quite un PLAN. La autoridad de papel
// es `Iniciativas Estratégicas/PLAN_REGISTRY.yml` (`thematic_count`), y este número
// la sigue: pasó de 22 a 26 con PLANPACTO (23), PLANARCO (24), PLANPREGUNTA (25) y
// PLANFOCO (26), habilitados por ACTA_LEVANTAMIENTO_FREEZE_2026-07-26.md; y de 26 a
// 27 con PLANPUERTA (27), habilitado por ACTA_EXCEPCION_FREEZE_2026-08-02.md.
const EXPECTED_PLAN_COUNT = 27;

export type RuleSeverity = 'ERROR' | 'WARNING';
export type RuleCategory = 'REF' | 'TERM' | 'TIME' | 'FIN' | 'COV' | 'RES' | 'ADV';

export interface ValidationResult {
  ruleId: string;
  severity: RuleSeverity;
  category: RuleCategory;
  planId?: string;
  message: string;
  details?: string;
}

export interface ValidationRule {
  id: string;
  category: RuleCategory;
  name: string;
  severity: RuleSeverity;
  description: string;
  check: () => ValidationResult[];
}

export const CATEGORY_LABELS: Record<RuleCategory, { label: string; icon: string }> = {
  REF: { label: 'Integridad Referencial', icon: 'Link' },
  TERM: { label: 'Consistencia Terminológica', icon: 'BookOpen' },
  TIME: { label: 'Coherencia Temporal', icon: 'Clock' },
  FIN: { label: 'Coherencia Financiera', icon: 'DollarSign' },
  COV: { label: 'Cobertura Estratégica', icon: 'Map' },
  RES: { label: 'Resiliencia', icon: 'Shield' },
  ADV: { label: 'Análisis Adversarial', icon: 'Swords' },
};

const planIds = new Set(PLAN_NODES.map(p => p.id));

// === REFERENTIAL INTEGRITY (V-REF) ===

const vRef01: ValidationRule = {
  id: 'V-REF-01', category: 'REF', name: 'Bidireccionalidad',
  severity: 'WARNING', description: 'Cada dependencia real A→B debería tener su anotación inversa B→A (lado proveedor)',
  check: () => {
    const results: ValidationResult[] = [];
    for (const dep of REQUIRES_DEPENDENCIES) {
      const inverse = DEPENDENCIES.find(d => d.source === dep.target && d.target === dep.source);
      if (!inverse) {
        results.push({ ruleId: 'V-REF-01', severity: 'WARNING', category: 'REF',
          planId: dep.source, message: `${dep.source}→${dep.target} sin referencia inversa`,
          details: dep.description });
      }
    }
    return results;
  },
};

const vRef02: ValidationRule = {
  id: 'V-REF-02', category: 'REF', name: 'Conteo de mandatos',
  severity: 'ERROR', description: `El conteo de mandatos debe ser ${EXPECTED_PLAN_COUNT}`,
  check: () => PLAN_NODES.length !== EXPECTED_PLAN_COUNT ? [{ ruleId: 'V-REF-02', severity: 'ERROR', category: 'REF',
    message: `Conteo de mandatos: ${PLAN_NODES.length} (esperado: ${EXPECTED_PLAN_COUNT})` }] : [],
};

const vRef03: ValidationRule = {
  id: 'V-REF-03', category: 'REF', name: 'Planes fantasma',
  severity: 'ERROR', description: 'No pueden existir referencias a planes inexistentes',
  check: () => {
    const results: ValidationResult[] = [];
    for (const dep of DEPENDENCIES) {
      if (!planIds.has(dep.source)) results.push({ ruleId: 'V-REF-03', severity: 'ERROR', category: 'REF',
        message: `Referencia a plan inexistente: ${dep.source}` });
      if (!planIds.has(dep.target)) results.push({ ruleId: 'V-REF-03', severity: 'ERROR', category: 'REF',
        message: `Referencia a plan inexistente: ${dep.target}` });
    }
    return results;
  },
};

const vRef04: ValidationRule = {
  id: 'V-REF-04', category: 'REF', name: 'Planes aislados',
  severity: 'WARNING', description: 'Un plan con <3 dependencias totales está potencialmente aislado',
  check: () => {
    const results: ValidationResult[] = [];
    for (const plan of PLAN_NODES) {
      const total = REQUIRES_DEPENDENCIES.filter(d => d.source === plan.id || d.target === plan.id).length;
      if (total < 3) results.push({ ruleId: 'V-REF-04', severity: 'WARNING', category: 'REF',
        planId: plan.id, message: `${plan.id} tiene solo ${total} dependencias (mínimo recomendado: 3)` });
    }
    return results;
  },
};

const vRef05: ValidationRule = {
  id: 'V-REF-05', category: 'REF', name: 'Dependencias duplicadas',
  severity: 'WARNING', description: 'No debería haber dependencias duplicadas exactas',
  check: () => {
    const seen = new Set<string>();
    const results: ValidationResult[] = [];
    for (const dep of DEPENDENCIES) {
      const key = `${dep.kind ?? 'requires'}:${dep.source}->${dep.target}:${dep.type}`;
      if (seen.has(key)) results.push({ ruleId: 'V-REF-05', severity: 'WARNING', category: 'REF',
        message: `Dependencia duplicada: ${key}` });
      seen.add(key);
    }
    return results;
  },
};

const vRef06: ValidationRule = {
  id: 'V-REF-06', category: 'REF', name: 'Auto-referencia',
  severity: 'ERROR', description: 'Un plan no puede depender de sí mismo',
  check: () => DEPENDENCIES.filter(d => d.source === d.target).map(d => ({
    ruleId: 'V-REF-06', severity: 'ERROR' as const, category: 'REF' as const,
    planId: d.source, message: `${d.source} depende de sí mismo` })),
};

// === TERMINOLOGY (V-TERM) ===

const vTerm01: ValidationRule = {
  id: 'V-TERM-01', category: 'TERM', name: 'Nomenclatura de agencias',
  severity: 'WARNING', description: 'Agencias deben seguir patrón AN+sufijo o tener justificación',
  check: () => {
    const exceptions = new Set(['ANCE', 'ANVIP', 'ENSV', 'CNDU', 'CNEG', 'AMCC']);
    const results: ValidationResult[] = [];
    for (const plan of PLAN_NODES) {
      if (!plan.agency) continue;
      if (!plan.agency.startsWith('AN') && !exceptions.has(plan.agency)) {
        results.push({ ruleId: 'V-TERM-01', severity: 'WARNING', category: 'TERM',
          planId: plan.id, message: `Agencia ${plan.agency} no sigue patrón AN+sufijo ni está en excepciones` });
      }
    }
    return results;
  },
};

const vTerm02: ValidationRule = {
  id: 'V-TERM-02', category: 'TERM', name: 'Formato de ID de plan',
  severity: 'ERROR', description: 'IDs de plan deben seguir formato PLAN+sufijo',
  check: () => PLAN_NODES.filter(p => !p.id.startsWith('PLAN')).map(p => ({
    ruleId: 'V-TERM-02', severity: 'ERROR' as const, category: 'TERM' as const,
    planId: p.id, message: `ID ${p.id} no sigue formato PLAN+sufijo` })),
};

const vTerm03: ValidationRule = {
  id: 'V-TERM-03', category: 'TERM', name: 'Categoría válida',
  severity: 'ERROR', description: 'Cada plan debe tener categoría válida',
  check: () => {
    const valid = new Set(['educacion','economia','justicia','salud','infraestructura','tecnologia','medio-ambiente','cultura','instituciones','geopolitica']);
    return PLAN_NODES.filter(p => !valid.has(p.category)).map(p => ({
      ruleId: 'V-TERM-03', severity: 'ERROR' as const, category: 'TERM' as const,
      planId: p.id, message: `Categoría inválida: ${p.category}` }));
  },
};

const vTerm04: ValidationRule = {
  id: 'V-TERM-04', category: 'TERM', name: 'Slug definido',
  severity: 'WARNING', description: 'Cada plan debe tener slug para la webapp',
  check: () => PLAN_NODES.filter(p => !p.slug).map(p => ({
    ruleId: 'V-TERM-04', severity: 'WARNING' as const, category: 'TERM' as const,
    planId: p.id, message: `${p.id} no tiene slug definido` })),
};

// Estos planes no solicitan un piso sectorial. La prueba de pisos contrasta
// la clasificación con el canon independiente del taller.
export const PLANES_SIN_PISO = new Set([
  'PLANREP', 'PLANMON', 'PLAN24CN', 'PLANGEO', 'PLANCUL',
  'PLANARCO', 'PLANPREGUNTA', 'PLANFOCO', 'PLANPUERTA',
]);

const vTerm05: ValidationRule = {
  id: 'V-TERM-05', category: 'TERM', name: 'Piso constitucional documentado',
  severity: 'WARNING', description: 'La existencia de un piso debe coincidir con el registro de propuestas sectoriales y la sustitución de PLANPACTO.',
  check: () => PLAN_NODES
    .filter(p => PLANES_SIN_PISO.has(p.id) === Boolean(p.constitutionalFloor))
    .map(p => ({ ruleId: 'V-TERM-05', severity: 'WARNING' as const, category: 'TERM' as const,
      planId: p.id, message: p.constitutionalFloor
        ? `${p.id} figura sin piso propio y declara ${p.constitutionalFloor}`
        : `Falta la referencia presupuestaria de ${p.id} en el registro de pisos` })),
};

// === TEMPORAL COHERENCE (V-TIME) ===

const vTime01: ValidationRule = {
  id: 'V-TIME-01', category: 'TIME', name: 'Prerequisito disponible',
  severity: 'ERROR', description: 'Dependencia crítica: el plan fuente no debe iniciar antes que el target esté disponible',
  check: () => {
    const results: ValidationResult[] = [];
    for (const dep of REQUIRES_DEPENDENCIES.filter(d => d.nature === 'CRITICAL')) {
      const sourcePhases = TIMELINE_PHASES.filter(p => p.planId === dep.source);
      const targetPhases = TIMELINE_PHASES.filter(p => p.planId === dep.target);
      if (sourcePhases.length === 0 || targetPhases.length === 0) continue;
      const sourceStart = Math.min(...sourcePhases.map(p => p.startYear));
      const targetStart = Math.min(...targetPhases.map(p => p.startYear));
      if (sourceStart < targetStart) {
        results.push({ ruleId: 'V-TIME-01', severity: 'ERROR', category: 'TIME',
          planId: dep.source, message: `${dep.source} inicia año ${sourceStart} pero depende de ${dep.target} que inicia año ${targetStart}`,
          details: dep.description });
      }
    }
    return results;
  },
};

const vTime02: ValidationRule = {
  id: 'V-TIME-02', category: 'TIME', name: 'Sobrecarga Año 0',
  severity: 'WARNING', description: 'Más de 2/3 de los planes lanzando simultáneamente en Año 0',
  check: () => {
    const year0 = TIMELINE_PHASES.filter(p => p.startYear === 0);
    const uniquePlans = new Set(year0.map(p => p.planId));
    const threshold = Math.ceil(PLAN_NODES.length * 2 / 3);
    return uniquePlans.size > threshold ? [{ ruleId: 'V-TIME-02', severity: 'WARNING', category: 'TIME',
      message: `${uniquePlans.size} planes lanzan en Año 0 (máximo recomendado: ${threshold} — los lanzamientos se escalonan por orden temporal)`,
      details: [...uniquePlans].join(', ') }] : [];
  },
};

const vTime03: ValidationRule = {
  id: 'V-TIME-03', category: 'TIME', name: 'Sobrecarga legislativa',
  severity: 'WARNING', description: 'Los planes de la ola de emergencia no deben exigir más de 25 instrumentos legales al Congreso en la primera ventana',
  check: () => {
    // Solo la primera ola legislativa real: los planes de emergencia. Sumar los 22
    // planes (todos tienen alguna fase que arranca en año 0-1) hacía que la regla
    // contara los 88 instrumentos del ecosistema y disparara siempre.
    const emergencyPlans = PLAN_NODES.filter(p => p.temporalOrder === 'emergencia');
    const totalLaws = emergencyPlans.reduce((s, p) => s + p.legalInstruments, 0);
    return totalLaws > 25 ? [{ ruleId: 'V-TIME-03', severity: 'WARNING', category: 'TIME',
      message: `${totalLaws} instrumentos legales en la ola de emergencia (máximo recomendado: 25)`,
      details: emergencyPlans.map(p => `${p.id}: ${p.legalInstruments}`).join(', ') }] : [];
  },
};

const vTime04: ValidationRule = {
  id: 'V-TIME-04', category: 'TIME', name: 'Continuidad temporal',
  severity: 'WARNING', description: 'Las fases de un plan no deben tener gaps temporales',
  check: () => {
    const results: ValidationResult[] = [];
    for (const plan of PLAN_NODES) {
      const phases = TIMELINE_PHASES.filter(p => p.planId === plan.id).sort((a, b) => a.startYear - b.startYear);
      for (let i = 1; i < phases.length; i++) {
        if (phases[i].startYear > phases[i-1].endYear + 1) {
          results.push({ ruleId: 'V-TIME-04', severity: 'WARNING', category: 'TIME',
            planId: plan.id, message: `Gap temporal en ${plan.id}: ${phases[i-1].name} termina año ${phases[i-1].endYear}, ${phases[i].name} inicia año ${phases[i].startYear}` });
        }
      }
    }
    return results;
  },
};

const vTime05: ValidationRule = {
  id: 'V-TIME-05', category: 'TIME', name: 'Pre-fase requerida',
  severity: 'WARNING', description: 'Planes con 3+ dependencias críticas deberían tener pre-fase',
  check: () => {
    const results: ValidationResult[] = [];
    for (const plan of PLAN_NODES) {
      const critDeps = REQUIRES_DEPENDENCIES.filter(d => d.source === plan.id && d.nature === 'CRITICAL').length;
      const hasPrePhase = TIMELINE_PHASES.some(p => p.planId === plan.id && p.startYear < 0);
      if (critDeps >= 3 && !hasPrePhase) {
        results.push({ ruleId: 'V-TIME-05', severity: 'WARNING', category: 'TIME',
          planId: plan.id, message: `${plan.id} tiene ${critDeps} dependencias críticas sin pre-fase documentada` });
      }
    }
    return results;
  },
};

const vTime06: ValidationRule = {
  id: 'V-TIME-06', category: 'TIME', name: 'Orden de fases',
  severity: 'ERROR', description: 'Las fases no deben tener fechas invertidas',
  check: () => {
    const results: ValidationResult[] = [];
    for (const phase of TIMELINE_PHASES) {
      if (phase.endYear < phase.startYear) {
        results.push({ ruleId: 'V-TIME-06', severity: 'ERROR', category: 'TIME',
          planId: phase.planId, message: `Fase "${phase.name}" de ${phase.planId}: fin (${phase.endYear}) < inicio (${phase.startYear})` });
      }
    }
    return results;
  },
};

const vTime07: ValidationRule = {
  id: 'V-TIME-07', category: 'TIME', name: 'Horizonte temporal',
  severity: 'WARNING', description: 'Planes con horizonte >15 años son ambiciosos',
  check: () => PLAN_NODES.filter(p => p.timelineYears > 15).map(p => ({
    ruleId: 'V-TIME-07', severity: 'WARNING' as const, category: 'TIME' as const,
    planId: p.id, message: `${p.id} tiene horizonte de ${p.timelineYears} años (>15 años)` })),
};

// === FINANCIAL (V-FIN) ===

const vFin01: ValidationRule = {
  id: 'V-FIN-01', category: 'FIN', name: 'Presupuesto definido',
  severity: 'WARNING', description: 'Planes deben tener presupuesto definido (excepto PLANMON y PLANCUL)',
  check: () => PLAN_NODES
    .filter(p => p.budgetLow === 0 && p.budgetHigh === 0 && !['PLANMON', 'PLANCUL'].includes(p.id))
    .map(p => ({ ruleId: 'V-FIN-01', severity: 'WARNING' as const, category: 'FIN' as const,
      planId: p.id, message: `${p.id} sin presupuesto definido` })),
};

const vFin02: ValidationRule = {
  id: 'V-FIN-02', category: 'FIN', name: 'Rango presupuestario excesivo',
  severity: 'WARNING', description: 'Ratio alto/bajo >4x sugiere presupuesto indefinido',
  check: () => PLAN_NODES
    .filter(p => p.budgetLow > 0 && p.budgetHigh / p.budgetLow > 4)
    .map(p => ({ ruleId: 'V-FIN-02', severity: 'WARNING' as const, category: 'FIN' as const,
      planId: p.id, message: `${p.id}: ratio presupuestario ${(p.budgetHigh / p.budgetLow).toFixed(1)}x (${p.budgetLow}-${p.budgetHigh}M)` })),
};

const vFin03: ValidationRule = {
  id: 'V-FIN-03', category: 'FIN', name: 'Consistencia presupuesto-timeline',
  severity: 'WARNING', description: 'Presupuesto anual implícito debe ser razonable',
  check: () => {
    const results: ValidationResult[] = [];
    for (const p of PLAN_NODES) {
      if (p.budgetLow <= 0 || p.timelineYears <= 0) continue;
      const annualHigh = p.budgetHigh / p.timelineYears;
      if (annualHigh > 10000) {
        results.push({ ruleId: 'V-FIN-03', severity: 'WARNING', category: 'FIN',
          planId: p.id, message: `${p.id}: gasto anual implícito USD ${(annualHigh).toFixed(0)}M/año (alto)` });
      }
    }
    return results;
  },
};

const vFin04: ValidationRule = {
  id: 'V-FIN-04', category: 'FIN', name: 'Fuente de financiamiento',
  severity: 'WARNING', description: 'Cada plan debe tener fuente de financiamiento documentada',
  check: () => PLAN_NODES.filter(p => !p.mainSource || p.mainSource.length < 10)
    .map(p => ({ ruleId: 'V-FIN-04', severity: 'WARNING' as const, category: 'FIN' as const,
      planId: p.id, message: `${p.id} sin fuente de financiamiento documentada` })),
};

/**
 * D-013. Esta regla tenía su propia suma, separada de la de `arquitecto-data.ts`,
 * y no se enteró de la sustitución: sumaba el 2,40% de PLANPACTO **encima** de
 * los 9,41% que ese mismo piso reemplaza, y avisaba 11,81% — un número que no
 * mide ninguna cantidad real. Es la lectura aditiva que PLANPACTO §2.3 declara
 * ilegítima, publicada por el tablero del propio proyecto.
 *
 * **Vigila el BRUTO, y es una elección.** El efectivo (2,40%) es lo que el
 * ecosistema se compromete a gastar y por diseño no se mueve: vigilarlo sería
 * poner un guardia en una puerta tapiada. El bruto es lo que los PLANes reclaman
 * uno por uno, así que crece el día que alguien escribe un piso nuevo — que es
 * exactamente el evento que esta regla existe para ver. El mensaje nombra el
 * efectivo al lado, para que el aviso no se vuelva a leer como deuda comprometida.
 */
const vFin05: ValidationRule = {
  id: 'V-FIN-05', category: 'FIN', name: 'Pisos constitucionales alineados',
  severity: 'WARNING', description: 'La suma de pisos RECLAMADOS no debe exceder 10% PBI (excluye los sustitutivos)',
  check: () => {
    let floorHighSum = 0;
    for (const p of PLAN_NODES) {
      if (!p.constitutionalFloor) continue;
      // El sustituto no se suma a los sustituidos. Sin esta línea, agregar el
      // PLAN que ORDENA los pisos hace que el ecosistema parezca pedir más.
      if (PISOS_SUSTITUTIVOS.has(p.id)) continue;
      const nums = p.constitutionalFloor.match(/\d+(?:\.\d+)?/g);
      if (!nums) continue;
      floorHighSum += Number(nums[nums.length - 1]);
    }
    return floorHighSum > 10 ? [{ ruleId: 'V-FIN-05', severity: 'WARNING', category: 'FIN',
      message: `Pisos RECLAMADOS acumulados: ${floorHighSum.toFixed(2)}% PBI en el extremo alto (máximo recomendado: 10%)`,
      details: `PLANPACTO reemplaza las propuestas históricas por el 7,5% del gasto primario consolidado. Con un gasto de 32% del PBI equivale a ${ECOSYSTEM_METRICS.constitutionalFloorEffective}.` }] : [];
  },
};

const vFin06: ValidationRule = {
  id: 'V-FIN-06', category: 'FIN', name: 'Revisión de escenarios presupuestarios',
  severity: 'WARNING', description: 'Revisar plazos y solapamientos cuando la suma de escenarios supere USD 800.000M.',
  check: () => {
    const totalLow = PLAN_NODES.reduce((s, p) => s + p.budgetLow, 0);
    const totalHigh = PLAN_NODES.reduce((s, p) => s + p.budgetHigh, 0);
    return totalHigh > 800000 ? [{ ruleId: 'V-FIN-06', severity: 'WARNING', category: 'FIN',
      message: `La suma de escenarios de USD ${totalLow.toLocaleString('es-AR')}–${totalHigh.toLocaleString('es-AR')}M mezcla plazos y partidas superpuestas. Revisar antes de consolidar.` }] : [];
  },
};

// === COVERAGE (V-COV) ===

const vCov01: ValidationRule = {
  id: 'V-COV-01', category: 'COV', name: 'Cobertura de dominios críticos',
  severity: 'ERROR', description: 'Todos los dominios críticos deben tener al menos 1 plan',
  check: () => {
    const critical = ['educacion','economia','justicia','salud','infraestructura','tecnologia','medio-ambiente','cultura','instituciones','geopolitica'];
    const covered = new Set(PLAN_NODES.map(p => p.category));
    return critical.filter(c => !covered.has(c)).map(c => ({
      ruleId: 'V-COV-01', severity: 'ERROR' as const, category: 'COV' as const,
      message: `Dominio crítico sin cobertura: ${c}` }));
  },
};

const vCov02: ValidationRule = {
  id: 'V-COV-02', category: 'COV', name: 'Agencia definida',
  severity: 'WARNING', description: 'Cada plan debe tener agencia ejecutora (excepto PLANCUL)',
  check: () => PLAN_NODES.filter(p => !p.agency && p.id !== 'PLANCUL')
    .map(p => ({ ruleId: 'V-COV-02', severity: 'WARNING' as const, category: 'COV' as const,
      planId: p.id, message: `${p.id} sin agencia ejecutora definida` })),
};

const vCov03: ValidationRule = {
  id: 'V-COV-03', category: 'COV', name: 'Balance de categorías',
  severity: 'WARNING', description: 'Verificar que no hay categorías con excesiva concentración',
  check: () => {
    const counts: Record<string, number> = {};
    PLAN_NODES.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return Object.entries(counts).filter(([, c]) => c > 4).map(([cat, c]) => ({
      ruleId: 'V-COV-03', severity: 'WARNING' as const, category: 'COV' as const,
      message: `Categoría "${cat}" tiene ${c} planes — posible concentración excesiva` }));
  },
};

const vCov04: ValidationRule = {
  id: 'V-COV-04', category: 'COV', name: 'Cobertura legal',
  severity: 'WARNING', description: 'Planes implementadores deben tener instrumentos legales',
  check: () => PLAN_NODES.filter(p => p.legalInstruments === 0 && p.budgetHigh > 0)
    .map(p => ({ ruleId: 'V-COV-04', severity: 'WARNING' as const, category: 'COV' as const,
      planId: p.id, message: `${p.id} tiene presupuesto pero 0 instrumentos legales` })),
};

const vCov05: ValidationRule = {
  id: 'V-COV-05', category: 'COV', name: 'Status consistente',
  severity: 'WARNING', description: 'Todos los planes deben tener status definido',
  check: () => PLAN_NODES.filter(p => !p.status).map(p => ({
    ruleId: 'V-COV-05', severity: 'WARNING' as const, category: 'COV' as const,
    planId: p.id, message: `${p.id} sin status definido` })),
};

// === RESILIENCE (V-RES) ===

const vRes01: ValidationRule = {
  id: 'V-RES-01', category: 'RES', name: 'Punto único de falla',
  severity: 'WARNING', description: 'Plan con 5+ dependencias críticas entrantes es punto único de falla — requiere fallbacks documentados',
  check: () => {
    const results: ValidationResult[] = [];
    for (const plan of PLAN_NODES) {
      const critIncoming = REQUIRES_DEPENDENCIES.filter(d => d.target === plan.id && d.nature === 'CRITICAL').length;
      if (critIncoming >= 5) {
        results.push({ ruleId: 'V-RES-01', severity: 'WARNING', category: 'RES',
          planId: plan.id, message: `${plan.id} es punto único de falla: ${critIncoming} planes dependen críticamente de él`,
          details: 'Concentración aceptada por diseño (sistema nervioso del ecosistema) — los protocolos de falla de cada dependiente documentan el camino degradado' });
      }
    }
    return results;
  },
};

const vRes02: ValidationRule = {
  id: 'V-RES-02', category: 'RES', name: 'Cadena de falla',
  severity: 'WARNING', description: 'Cadenas de 4+ dependencias críticas consecutivas son frágiles',
  check: () => {
    const results: ValidationResult[] = [];
    const visited = new Set<string>();
    function chainLength(planId: string, depth: number): number {
      if (visited.has(planId)) return depth;
      visited.add(planId);
      const critTargets = REQUIRES_DEPENDENCIES.filter(d => d.source === planId && d.nature === 'CRITICAL').map(d => d.target);
      if (critTargets.length === 0) return depth;
      return Math.max(...critTargets.map(t => chainLength(t, depth + 1)));
    }
    for (const plan of PLAN_NODES) {
      visited.clear();
      const len = chainLength(plan.id, 0);
      if (len >= 4) {
        results.push({ ruleId: 'V-RES-02', severity: 'WARNING', category: 'RES',
          planId: plan.id, message: `Cadena crítica de ${len} eslabones desde ${plan.id}` });
      }
    }
    return results;
  },
};

const vRes03: ValidationRule = {
  id: 'V-RES-03', category: 'RES', name: 'Ratio de dependencias críticas',
  severity: 'WARNING', description: 'Más del 50% de dependencias no deberían ser CRITICAL',
  check: () => {
    const critCount = REQUIRES_DEPENDENCIES.filter(d => d.nature === 'CRITICAL').length;
    const ratio = critCount / REQUIRES_DEPENDENCIES.length;
    return ratio > 0.5 ? [{ ruleId: 'V-RES-03', severity: 'WARNING', category: 'RES',
      message: `${(ratio*100).toFixed(0)}% de dependencias son CRITICAL (${critCount}/${REQUIRES_DEPENDENCIES.length})` }] : [];
  },
};

const vRes04: ValidationRule = {
  id: 'V-RES-04', category: 'RES', name: 'Islas de dependencia',
  severity: 'WARNING', description: 'No deben existir planes sin ninguna dependencia',
  check: () => PLAN_NODES.filter(p => {
    return !REQUIRES_DEPENDENCIES.some(d => d.source === p.id || d.target === p.id);
  }).map(p => ({ ruleId: 'V-RES-04', severity: 'WARNING' as const, category: 'RES' as const,
    planId: p.id, message: `${p.id} no tiene ninguna dependencia declarada` })),
};

const vRes05: ValidationRule = {
  id: 'V-RES-05', category: 'RES', name: 'Redundancia mínima',
  severity: 'WARNING', description: 'Cada función crítica debería tener al menos 2 planes contribuyendo',
  check: () => {
    const catCounts: Record<string, number> = {};
    PLAN_NODES.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
    return Object.entries(catCounts).filter(([, c]) => c < 2).map(([cat]) => ({
      ruleId: 'V-RES-05', severity: 'WARNING' as const, category: 'RES' as const,
      message: `Categoría "${cat}" tiene un solo plan — sin redundancia` }));
  },
};

// === ADVERSARIAL (V-ADV) ===

const vAdv01: ValidationRule = {
  id: 'V-ADV-01', category: 'ADV', name: 'Ciclo político',
  severity: 'WARNING', description: 'Implementación >8 años cruza 2+ ciclos electorales (resumen agregado)',
  check: () => {
    // Un solo resultado agregado: con 22 planes de horizonte largo, un warning por
    // plan saturaba el tablero (19 avisos idénticos) sin sumar información.
    const longPlans = PLAN_NODES.filter(p => p.timelineYears > 8);
    if (longPlans.length === 0) return [];
    return [{ ruleId: 'V-ADV-01', severity: 'WARNING' as const, category: 'ADV' as const,
      message: `${longPlans.length} planes cruzan 2+ ciclos electorales — la continuidad depende de los pisos constitucionales y mandatos desfasados`,
      details: longPlans.map(p => `${p.id}: ${p.timelineYears} años`).join(', ') }];
  },
};

const vAdv02: ValidationRule = {
  id: 'V-ADV-02', category: 'ADV', name: 'Vulnerabilidad legal',
  severity: 'WARNING', description: 'Planes con muchos instrumentos legales son más vulnerables a bloqueo judicial',
  check: () => PLAN_NODES.filter(p => p.legalInstruments > 5).map(p => ({
    ruleId: 'V-ADV-02', severity: 'WARNING' as const, category: 'ADV' as const,
    planId: p.id, message: `${p.id}: ${p.legalInstruments} instrumentos legales — alto riesgo de bloqueo judicial` })),
};

const vAdv03: ValidationRule = {
  id: 'V-ADV-03', category: 'ADV', name: 'Captura presupuestaria',
  severity: 'WARNING', description: 'Planes con pisos constitucionales altos son políticamente vulnerables',
  check: () => PLAN_NODES
    .filter(p => p.constitutionalFloor && parseFloat(p.constitutionalFloor) >= 1.0)
    .map(p => ({ ruleId: 'V-ADV-03', severity: 'WARNING' as const, category: 'ADV' as const,
      planId: p.id, message: PISOS_SUSTITUTIVOS.has(p.id)
        ? `${p.id} propone el 7,5% del gasto primario consolidado. Evaluar la viabilidad del piso único.`
        : `La propuesta histórica de ${p.id} de ${p.constitutionalFloor} fue sustituida por PLANPACTO. Restituirla requeriría revisar el reparto.` })),
};

// === ALL RULES ===

export const ALL_RULES: ValidationRule[] = [
  vRef01, vRef02, vRef03, vRef04, vRef05, vRef06,
  vTerm01, vTerm02, vTerm03, vTerm04, vTerm05,
  vTime01, vTime02, vTime03, vTime04, vTime05, vTime06, vTime07,
  vFin01, vFin02, vFin03, vFin04, vFin05, vFin06,
  vCov01, vCov02, vCov03, vCov04, vCov05,
  vRes01, vRes02, vRes03, vRes04, vRes05,
  vAdv01, vAdv02, vAdv03,
];

// === EXECUTION ===

export function runAllValidations(): ValidationResult[] {
  return ALL_RULES.flatMap(rule => rule.check());
}

export function runValidationsByCategory(category: RuleCategory): ValidationResult[] {
  return ALL_RULES.filter(r => r.category === category).flatMap(r => r.check());
}

export function getEcosystemScore(): { score: number; errors: number; warnings: number; passed: number; total: number } {
  const results = runAllValidations();
  const errors = results.filter(r => r.severity === 'ERROR').length;
  const warnings = results.filter(r => r.severity === 'WARNING').length;
  const total = ALL_RULES.length;
  const rulesWithErrors = new Set(results.filter(r => r.severity === 'ERROR').map(r => r.ruleId));
  const passed = total - rulesWithErrors.size;
  const score = Math.max(0, Math.round(((passed / total) * 80) + ((1 - warnings / (total * 3)) * 20)));
  return { score: Math.min(100, score), errors, warnings, passed, total };
}
