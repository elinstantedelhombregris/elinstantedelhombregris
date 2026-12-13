import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEPENDENCIES, ECOSYSTEM_METRICS, PLAN_NODES, REQUIRES_DEPENDENCIES } from '../../shared/arquitecto-data';

const root = resolve(__dirname, '../../../Iniciativas Estratégicas');
const read = (name: string) => readFileSync(resolve(root, name), 'utf8');
const sources = new Map<string, string>();
function plan(code: string) {
  if (!sources.has(code)) sources.set(code, read(code + '_Argentina_ES.md'));
  return sources.get(code)!;
}
const codes = (text: string) => (text.match(/PLAN[A-Z0-9]+/g) ?? []).sort();
const registry = read('PLAN_REGISTRY.yml').split(/^  - code: /m).slice(1);
const graph = read('DEPENDENCY_GRAPH.yml').split(/^  (?=PLAN[A-Z0-9]+:$)/m).slice(1);
const gates = read('KILL_SCALE_GATES.md').split(/^### /m).slice(1);
const launch = read('PRIMER_TRANCHE_24M.md');
const ledger = read('SOURCE_OF_FUNDS_LEDGER.md');
const first = (block: string) => block.match(/^PLAN[A-Z0-9]+/)![0];
const section = (blocks: string[], code: string) => blocks.find(b => first(b) === code)!;

// Los importes de las tablas sectoriales están en millones. Se suman ambos
// extremos por separado. Un cero con una condición escrita vale cero.
function range(cell: string) {
  const value = cell.replace(/[*.]/g, '').trim();
  if (/^0\b/.test(value)) return [0, 0];
  const pair = /^(?:USD )?(\d+)[–-](\d+)/.exec(value);
  if (!pair) throw new Error('Importe sin rango en ' + cell);
  return [Number(pair[1]), Number(pair[2])];
}

function sumRows(lines: string[], column: number) {
  return lines.reduce((sum, line) => {
    const [low, high] = range(line.split('|')[column]);
    return [sum[0] + low, sum[1] + high];
  }, [0, 0]);
}

describe('Coherencia de la cartera', () => {
  it('cada relación auditada conserva sus citas literales en la línea declarada', () => {
    const links: {
      planes: string[];
      fuentes: { doc: string; linea: number; cita: string }[];
    }[] = JSON.parse(read('atlas/relaciones.json'));
    const pairs = new Set<string>();
    const documents = new Map<string, string[]>();
    for (const { planes, fuentes } of links) {
      const pair = [...planes].sort().join('/');
      expect(new Set(planes).size, pair).toBe(2);
      expect(pairs.has(pair), pair).toBe(false);
      pairs.add(pair);
      expect(fuentes.length, pair).toBeGreaterThanOrEqual(2);
      for (const { doc, linea, cita } of fuentes) {
        if (!documents.has(doc)) {
          const source = /^PLAN[A-Z0-9]+$/.test(doc) ? plan(doc) : read(doc);
          documents.set(doc, source.split('\n'));
        }
        expect(cita.trim().length).toBeGreaterThan(0);
        expect(documents.get(doc)![linea - 1], `${pair} · ${doc}:${linea}`).toContain(cita);
      }
    }
    expect(pairs.size).toBeGreaterThanOrEqual(51);
  });

  it('los 77 intercambios tienen respaldo en las dos tablas y no bloquean al receptor', () => {
    const table = (code: string, side: 'in' | 'out') => {
      const header = side === 'in' ? /^### Lo que .* (necesita de otros|recibe)$/m : /^### Lo que .* aporta( al ecosistema)?$/m;
      const after = plan(code).match(header);
      expect(after, code + ' ' + side).not.toBeNull();
      return plan(code).slice(after!.index! + after![0].length).split(/^#/m)[0];
    };
    const exchanges = DEPENDENCIES.filter(d => Number(d.id.slice(1)) >= 233 && Number(d.id.slice(1)) <= 309);
    expect(new Set(exchanges.map(d => d.id)).size).toBe(77);
    for (const { id, source, target, kind, description } of exchanges) {
      expect(kind, id).toBe('provides');
      expect(REQUIRES_DEPENDENCIES.some(d => d.source === target && d.target === source), id).toBe(false);
      const from = table(source, 'out').split('\n').filter(l => l.includes(target));
      const to = table(target, 'in').split('\n').filter(l => l.includes(source));
      expect(from.length, id + ' ' + source).toBeGreaterThan(0);
      expect(to.length, id + ' ' + target).toBeGreaterThan(0);
      expect([...from, ...to].join('\n'), id).toContain(description.replace(/\.$/, ''));
    }
  });

  it('el registro, el grafo y las compuertas cubren los mismos 28 documentos', () => {
    const all = [...PLAN_NODES.map(p => p.id), 'PLANRUTA'].sort();
    expect(all).toHaveLength(28);
    for (const blocks of [registry, graph, gates]) expect(blocks.map(first).sort()).toEqual(all);
    for (const block of registry) {
      const code = first(block);
      const needs = codes(block.match(/^    dependencies: (.*)$/m)?.[1] ?? '');
      const node = section(graph, code);
      expect(codes(node.match(/^    depends_on: (.*)$/m)![1]), code).toEqual(needs);
      expect(needs).not.toContain(code);
      for (const other of needs) expect(all).toContain(other);
    }
  });

  it('cada gate aplicable tiene cinco criterios y condición de suspensión', () => {
    let count = 0;
    for (const block of gates) {
      const stages = block.split(/^\*\*Gate /m).slice(1);
      const numbers = stages.flatMap(stage => stage.match(/^\d(?: \/ \d)?/)![0].split(' / '));
      expect(numbers, first(block)).toEqual(['1', '2', '3']);
      for (const stage of stages) {
        if (stage.split('\n')[0].includes('no aplica')) continue;
        expect(stage.match(/^- \[ \] /gm), first(block) + ' ' + stage[0]).toHaveLength(5);
        expect(stage).toMatch(/^- KILL si:/m);
        count++;
      }
    }
    expect(count).toBe(77);
  });

  it('la estabilización de seguridad precede a justicia y excluye ventas de sustancias', () => {
    expect(section(graph, 'PLANSEG')).toContain('blocking_for_tranche_3: [PLANJUS (piloto)]');
    expect(section(graph, 'PLANJUS')).not.toMatch(/blocking_for_tranche_\d: .*PLANSEG/);
    expect(section(gates, 'PLANSEG')).toContain('Derivación documentada a la justicia ordinaria');
    expect(section(gates, 'PLANJUS')).toContain('PLANSEG estabilizado (Gate 2 firmado)');
    expect(plan('PLANSEG').match(/USD 0 en el escenario base/g)).toHaveLength(2);
    expect(plan('PLANVIV')).toMatch(/JUS-2 .*45 días.*sin alternativa habitacional/);
    expect(plan('PLANJUS')).toMatch(/conflictos inquilino\/propietario \(incluidos desalojos/);
  });

  it('reconcilia los nueve programas de arranque sin convertir una partida pendiente en cero', () => {
    const expected = registry.filter(b => /^    phase: tranche-1$/m.test(b)).map(first).sort();
    const rows = ledger.split('## Tabla por PLAN')[1].split('\n## ')[0]
      .split('\n').filter(l => /^\| PLAN[A-Z0-9]+[ (]/.test(l));
    const programs = launch.split(/^### /m).slice(1);
    expect(expected).toHaveLength(9);
    expect(programs.map(first).sort()).toEqual(expected);
    expect(rows.map(line => first(line.slice(2))).sort()).toEqual(expected);
    expect(codes(read('STRESS_TESTS_TRANCHE_1.md').match(/^## PLAN\w+/gm)!.join(' '))).toEqual(expected);
    let annual = 0, capital = 0;
    const millions = (n: string, unit: string) => Math.round(Number(n) * (unit === 'B' ? 1000 : 1));
    for (const row of rows) {
      const code = first(row.slice(2));
      if (code === 'PLANPACTO') {
        expect(row).toContain('Pendiente de costeo');
        continue;
      }
      const amounts = row.split('|').slice(2, 4).map(cell => millions(cell.trim().slice(0, -1), 'B'));
      const budget = section(programs, code).match(/^.*Budget:.*$/m)![0];
      expect([...budget.matchAll(/([\d.]+)([MB])\b/g)].map(m => millions(m[1], m[2])), code).toEqual(amounts);
      expect(row).not.toMatch(/F(?:05|06|08|11|12)\b/);
      annual += amounts[0];
      capital += amounts[1];
    }
    expect([annual, capital]).toEqual([6670, 16200]);
    expect(2 * annual + capital).toBe(ECOSYSTEM_METRICS.firstTrancheGross24m);
    expect(read('PLANDIG_ESTADIOS_INTERNOS.md')).toContain('USD 2.000M en total');
    expect(plan('PLANISV')).toContain('USD 250M con dos años completos');
    expect(launch).toContain('M24 es mayo de 2028');
    expect(launch).toContain('al firmar su Gate 1');
  });

  // Filas del taller también citadas por las fichas. Si se desplaza la tabla,
  // revisar las citas y la columna, además del importe publicado en la app.
  it.each([
    ['PLANVIV', 1687, 1692, 1693, 2],
    ['PLANEN', 1443, 1447, 1448, 3],
    ['PLANSEG', 1183, 1193, 1194, 2],
    ['PLANJUS', 1158, 1164, 1166, 5],
  ] as const)('%s suma sus partidas y publica el mismo total', (code, start, end, total, col) => {
    const lines = plan(code).split('\n');
    const amounts = sumRows(lines.slice(start - 1, end), col);
    const node = PLAN_NODES.find(p => p.id === code)!;
    expect(range(lines[total - 1].split('|')[col])).toEqual(amounts);
    expect([node.budgetLow, node.budgetHigh]).toEqual(amounts);
  });

  it('el retrofit se cuenta una vez y las fuentes condicionales quedan separadas', () => {
    const homes = plan('PLANVIV').split('\n');
    const energy = plan('PLANEN').split('\n');
    const unit = range(homes[1135].split('|')[2]);
    expect(unit.map(n => n * 500000 / 1e6)).toEqual(range(homes[1689].split('|')[2]));
    expect(sumRows(homes.slice(1129, 1132), 2)).toEqual([3300, 5700]);
    expect(sumRows(homes.slice(1129, 1135), 2)).toEqual([4600, 8000]);
    for (const line of [homes[1191], energy[1196]]) {
      expect(line).toContain('500.000 viviendas en 15 años');
      expect(line).toContain('200-300 MW equivalentes');
    }
    expect(sumRows(homes.slice(1698, 1710), 2)).toEqual([38000, 70000]);
    expect(sumRows(homes.slice(1742, 1745), 2)).toEqual([5000, 8000]);
    expect(sumRows(energy.slice(1619, 1625), 3)).toEqual([28000, 48000]);
  });

  it('las seis asignaciones agotan el fondo y el dividendo usa solo el 40%', () => {
    const territory = plan('PLANTER');
    const shares = territory.split('\n').slice(359, 365).map(s => Number(/(\d+)%/.exec(s)![1]));
    expect(shares.reduce((a, b) => a + b)).toBe(100);
    expect(shares[0]).toBe(40);
    const monthly = [16500, 31000].map(n => (n * shares[0] / 100 / 33 / 12).toFixed(2).replace('.', ','));
    for (const doc of [territory, plan('PLANARCO')]) expect(doc).toContain(monthly.join('–'));
  });
});
