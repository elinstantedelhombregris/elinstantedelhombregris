#!/usr/bin/env python3
"""Simulación del programa de estabilización (banda + pacto + regla fiscal + costo de salida + línea externa).
Mensual, T=120, agregada. Vectorizada sobre (R0 x c0 x semillas). Ruido común entre combinaciones (misma semilla = mismo ruido).
Uso: python3 sim_programa.py   -> corre todo, escribe resultados_programa.csv e imprime tablas (stdout).
Todas las funciones de probabilidad (ataque, rotura del pacto, abandono) son INVENTADAS; ver README en resultados_programa.md.
"""
import numpy as np, csv, os, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
T = 120
SEEDS = 30
BASE_SEED = int(os.environ.get('SEED_BASE', 20261110))
R0S = [1.0, 3.0, 6.0]
C0S = [0.2, 0.5]
NS = len(R0S) * len(C0S) * SEEDS

# ---------------- parámetros ----------------
GA = 0.0012            # productividad mensual
M_IMP, S_TAR = 0.25, 0.10
WEXP = 1 - M_IMP - S_TAR
PI0 = 0.024
MU = 1 + PI0           # P0 queda un mes de inflación debajo de Pc (brecha estacionaria de ajuste 0,5)
ADJ = 0.5
KAPPA = 0.05
RR = 0.004             # tasa real base mensual (~5% anual)
LAM = 0.06             # presión de depreciación por atraso cambiario (1-q)
KI = 6.0               # meses de importaciones vendidos por unidad de exceso de presión (banda / FL)
KC = 15.0              # acarreo: meses de importaciones por unidad de spread mensual
CA0, AQ, AY = 0.02, 1.0, 1.0
RTHR = 1.5
PSI = 0.02             # presión cambiaria por mes-de-importaciones de salida neta
PHI = 0.10             # emisión -> presión cambiaria
TAU, JUB0, RESTO0 = 0.24, 0.10, 0.15
PACT_THR = 0.03        # pérdida de salario real a partir de la cual el pacto puede romperse
PHI_P = 0.15 / 1.8       # emisión -> nivel de precios (money/PBI 15%: 1/1,8 mensual; traspaso 0,5)
RESTO_FLOOR = 0.4
B0, RD = 6.0, 0.004    # deuda 50% del PBI anual (en PBI mensuales), tasa real de la deuda
SD_P, SD_Y, SD_PC, SD_CA = 0.008, 0.004, 0.003, 0.03

def pauta_path():
    a = np.zeros(T + 1)
    for t in range(1, T + 1):
        a[t] = 0.024 + (0.0025 - 0.024) * min(t, 60) / 60.0
    return a
PAUTA = pauta_path()

# ---------------- ruido común ----------------
_rng = np.random.default_rng(BASE_SEED)
def _mk(shape): return _rng.standard_normal(shape)
Z = {k: _mk((SEEDS, T + 1)) for k in ['p', 'y', 'pc', 'ca']}
U = {k: _rng.random((SEEDS, T + 1)) for k in ['att', 'frac', 'pact', 'ab']}
SEED_IDX = np.tile(np.arange(SEEDS), len(R0S) * len(C0S))
R0V = np.repeat(R0S, len(C0S) * SEEDS)
C0V = np.tile(np.repeat(C0S, SEEDS), len(R0S))
def tile(a): return a[SEED_IDX]
ZT = {k: tile(v) for k, v in Z.items()}
UT = {k: tile(v) for k, v in U.items()}

# ---------------- combinaciones ----------------
def cfg(name, reg, pact=False, g=0.5, F=False, S=0.0, L=False, tarp=False, prog=True):
    return dict(name=name, reg=reg, pact=pact, g=g, F=F, S=S, L=L, tarp=tarp, prog=prog)
COMBOS = {
 'C0': cfg('C0 Vigente (BP+F)', 'BP', F=True),
 'C1': cfg('C1 Completo', 'BA', pact=True, g=0.5, F=True, S=1.0, L=True, tarp=True),
 'C2': cfg('C2 Solo banda', 'BA'),
 'C3': cfg('C3 Banda+F', 'BA', F=True),
 'C4': cfg('C4 Banda+Pacto', 'BA', pact=True),
 'C5': cfg('C5 Completo con BP', 'BP', pact=True, F=True, S=1.0, L=True, tarp=True),
 'C6': cfg('C6 Completo con FL', 'FL', pact=True, F=True, S=1.0, L=True, tarp=True),
 'C7': cfg('C7 Completo sin S', 'BA', pact=True, F=True, S=0.0, L=True, tarp=True),
 'C8': cfg('C8 Completo sin L', 'BA', pact=True, F=True, S=1.0, L=False, tarp=True),
 'C9': cfg('C9 Completo g=1', 'BA', pact=True, g=1.0, F=True, S=1.0, L=True, tarp=True),
 'C10': cfg('C10 Completo g=0', 'BA', pact=True, g=0.0, F=True, S=1.0, L=True, tarp=True),
 # extras para aislar piezas
 'C11': cfg('C11 Completo sin pacto', 'BA', F=True, S=1.0, L=True, tarp=True),
 'C12': cfg('C12 Completo sin F', 'BA', pact=True, S=1.0, L=True, tarp=True),
 'C13': cfg('C13 Nada (FL pura)', 'FL', prog=False),
 'C14': cfg('C14 Vigente+Pacto', 'BP', pact=True, F=True),
 'C15': cfg('C15 FL+F', 'FL', F=True),
 'C16': cfg('C16 Completo sin L ni S', 'BA', pact=True, F=True, tarp=True),
 'C17': cfg('C17 Banda+F+L', 'BA', F=True, L=True),
 'C18': cfg('C18 Vigente(BP)+F+L', 'BP', F=True, L=True),
 'C19': cfg('C19 Banda+F+S', 'BA', F=True, S=1.0),
}
MAIN = ['C%d' % i for i in range(11)]
ALL = list(COMBOS.keys())

# ---------------- escenarios ----------------
def scenario(name):
    sc = dict(ca=np.zeros(T + 1), y=np.zeros(T + 1), kaut=np.zeros(T + 1), rr=np.zeros(T + 1),
              pj=np.zeros(T + 1), cdrop={}, theta=0.7, pi0=PI0)
    for p in name.split('+'):
        if p == 'E0': pass
        elif p == 'E1': sc['ca'][18:30] += 0.12; sc['y'][18:30] += -0.03     # sequía: exportaciones -20% netas de menor importación
        elif p == 'E2': sc['kaut'][24:36] += 0.10; sc['rr'][24:36] += 0.004   # tasas externas: salida autónoma + tasa real
        elif p == 'E3': sc['theta'] = 0.9
        elif p == 'E5': sc['kaut'][18:24] += 0.5; sc['cdrop'][18] = 0.5       # adversa: pánico (3 meses de imp. en 6 meses) y golpe de credibilidad
        elif p == 'E7': sc['pi0'] = 0.032                                       # adversa: arranca con inflación de 3,2% mensual (46% anual) y la pauta anuncia 2,4%
        elif p == 'E6': sc['pj'][12] += np.log(1.08); sc['pj'][36] += np.log(1.08)  # adversa: dos saltos de precios de 8% fuera de la pauta
        else: raise ValueError(p)
    return sc
SCEN = {'E0': 'E0', 'E1': 'E1', 'E2': 'E2', 'E3': 'E3', 'E4': 'E1+E2+E3'}
ADV = {'E5': 'E5', 'E6': 'E6', 'E7': 'E7', 'E8': 'E7+E3'}

def sig(x): return 1 / (1 + np.exp(-x))

# ---------------- núcleo ----------------
def run(c, scn, MA=1.0, MP=1.0, MB=1.0, c_fixed=None, noise=1.0, theta=None, atk_off=False, R0=None):
    sc = scenario(scn)
    th = sc['theta'] if theta is None else theta
    N = NS
    R0v = R0V if R0 is None else np.full(N, float(R0))
    mu = 1 + sc['pi0']
    cumpj = np.cumsum(sc['pj'])
    reg = np.full(N, {'BA': 0, 'BP': 1, 'FL': 2}[c['reg']])
    e = np.ones(N); P = np.ones(N); W = np.ones(N); A = np.ones(N); tar = np.ones(N)
    center = np.ones(N)
    cr = C0V.copy() if c_fixed is None else np.full(N, float(c_fixed))
    R = R0v.copy(); H = np.zeros(N); y = np.zeros(N); q = np.ones(N)
    Lun = np.full(N, bool(c['L']))
    pih = np.full((N, T + 8), sc['pi0'])
    pact = np.full(N, bool(c['pact']))
    ab = np.zeros(N, bool); broke = np.zeros(N, bool)
    jub = np.full(N, JUB0); resto = np.full(N, RESTO0); Gtot = np.full(N, JUB0 + RESTO0)
    b = np.full(N, B0); emis = np.zeros(N); pdr_prev = np.zeros(N)
    wyear = np.ones(N); dcprev = np.zeros(N); cumE = np.zeros(N)
    Pser = np.ones((N, T + 1)); qser = np.ones((N, T + 1)); yser = np.zeros((N, T + 1)); wser = np.ones((N, T + 1))
    Rser = np.zeros((N, T + 1)); Rser[:, 0] = R
    resto_real = np.ones((N, T + 1)); subs_cum = np.zeros(N)
    break_m = np.zeros(N); jump = np.zeros(N); pact_m = np.zeros(N); ab_m = np.zeros(N)
    pact_broke = np.zeros(N, bool); umax = np.zeros(N); n_atk = np.zeros(N); Lused = np.zeros(N, bool)
    tarp_base = bool(c['tarp'])
    can_ab = bool(c['prog'])
    for t in range(1, T + 1):
        pia = PAUTA[t]
        pip = pih[:, t + 1:t + 7].mean(1)
        pi_l2 = pih[:, t + 5]; pi_l1 = pih[:, t + 6]
        pie = cr * pia + (1 - cr) * pip
        cumE = cumE + PHI_P * emis
        act = ~ab
        # tasa real y carry
        rreal = RR + sc['rr'][t] + np.where(act, 0.5 * np.maximum(0, pip - pia), 0.0)
        gap = np.maximum(0, pip - pia)
        spread = rreal + np.where(reg == 1, 0.0, cr * gap)
        flf = np.where(reg == 2, 0.4, 1.0)
        Kin = KC * cr * spread * flf
        H = H + Kin
        Kout_h = np.where(R < RTHR, 0.15 * H, 0.0) + 0.6 * np.maximum(0, -dcprev) * H
        Kout_h = np.minimum(Kout_h, H); H = H - Kout_h
        Kaut = sc['kaut'][t] * (noise > 0)
        # ataque
        Reff = R + 3.0 * Lun
        logit = -5.0 + 12.0 * np.maximum(0, 1 - q) - 0.5 * Reff + 1.0 * (1 - cr)
        patk = np.clip(MA * sig(logit), 0, 1)
        if atk_off: patk = patk * 0
        atk = UT['att'][:, t] < patk
        n_atk += atk
        Katk = np.where(atk, (0.3 + 0.3 * UT['frac'][:, t]) * np.maximum(R, 0), 0.0)
        ca = CA0 + AQ * (np.clip(q, 0.5, 1.5) - 1) - AY * y - sc['ca'][t] + noise * SD_CA * ZT['ca'][:, t]
        # presión cambiaria (emisión entra acá: PHI * déficit monetizado del mes anterior)
        pr = pie + LAM * (1 - q) + PHI * emis + PSI * (Kout_h + Kaut + Katk - Kin) + noise * SD_P * ZT['p'][:, t]
        # centro de banda
        center = np.where(reg == 0, center * (1 + pia), np.where(reg == 1, center * (1 + pi_l2), center))
        ef = e * (1 + pr)
        ceil = center * 1.1; flo = center * 0.9
        banded = reg < 2
        e_b = np.clip(ef, flo, ceil)
        sale = KI * np.maximum(0, ef / ceil - 1); buy = KI * np.maximum(0, flo / ef - 1)
        I_b = buy - sale
        dev = pr - pip
        Rp = np.maximum(R, 0)
        sold = np.minimum(0.02 * Rp, KI * np.maximum(0, dev))
        bought = np.minimum(0.02 * np.maximum(R, 0.5), KI * np.maximum(0, -dev))
        e_f = e * (1 + pr - sold / KI + bought / KI)
        I_f = bought - sold
        e_new = np.where(banded, e_b, e_f); I = np.where(banded, I_b, I_f)
        R_new = R + ca + Kin - Kout_h - Kaut - Katk + I
        # línea externa
        draw = Lun & (R_new <= 0)
        R_new = np.where(draw, R_new + 3.0, R_new); Lused |= draw; Lun = Lun & ~draw
        # ruptura / crisis
        ev = (R_new <= 0) & ~broke
        jmp = 0.3 + 0.3 * np.clip((1 - q) / 0.3, 0, 1)
        e_new = np.where(ev, e_new * (1 + jmp), e_new)
        jump = np.where(ev, jmp, jump); break_m = np.where(ev, t, break_m)
        broke |= ev
        reg = np.where(ev, 2, reg)
        cr = np.where(ev, 0.0, cr)
        R_new = np.where(ev, 0.1, np.maximum(R_new, 0.0))
        if t in sc['cdrop']:
            cr = np.where(cr > 0, np.maximum(cr - sc['cdrop'][t], 0.0), cr)
        # tarifas
        tarp = tarp_base & act
        tar = tar * (1 + np.where(tarp, pia, pip))
        # salarios
        pactive = pact & act
        gw = np.where(pactive, pia + GA, th * pip + (1 - th) * pie + KAPPA * y)
        W = W * (1 + gw)
        Pc = mu * (W / A) ** WEXP * e_new ** M_IMP * tar ** S_TAR * np.exp(noise * SD_PC * ZT['pc'][:, t] + cumpj[t] + cumE)
        P_new = P * (Pc / P) ** ADJ
        if t % 12 == 0:
            w_now = W / P_new
            loss = np.maximum(0, 1 - w_now / wyear)
            raise_ = np.minimum(0.05, c['g'] * loss)
            W = np.where(pactive, W * (1 + raise_), W)
        pi = P_new / P - 1
        pih[:, t + 7] = pi
        A = A * (1 + GA)
        q_new = e_new / P_new
        w_new = W / P_new
        # fiscal
        jub = jub * (1 + pi_l2)
        Fon = bool(c['F']) & act
        Gcap = Gtot * (1 + pia)
        resto_F = np.maximum(Gcap - jub, RESTO_FLOOR * RESTO0 * P_new)
        resto = np.where(Fon, resto_F, resto * (1 + pi_l1))
        Gtot = jub + resto
        lagt = np.maximum(0, 1 - tar / P_new)
        subs = S_TAR * lagt * P_new * A
        rev = TAU * P_new * A * (1 + y)           # y rezagado (mismo mes se actualiza abajo; leve)
        # brecha
        bracket = (-0.3 * np.maximum(0, 1 - q) + 0.2 * (w_now_prev(W, P, gw) - 1)
                   - 3.0 * (rreal - RR) + 0.3 * pdr_prev + sc['y'][t] + noise * SD_Y * ZT['y'][:, t])
        y_new = 0.5 * y + 0.5 * bracket
        rev = TAU * P_new * A * (1 + y_new)
        exitc = np.where(ab & (c['S'] > 0), 0.01 * c['S'], 0.0)
        pdr = (Gtot + subs - rev) / (P_new * A) + exitc
        fd = pdr + (RD - GA) * b
        emis = np.where(Fon, 0.0, np.maximum(0, fd))
        b = b * (1 + RD) / (1 + GA) + pdr
        subs_cum += subs / (P_new * A)
        pdr_prev = pdr
        u = np.clip(0.08 - 0.5 * y_new, 0.03, 0.6)
        umax = np.maximum(umax, u)
        comp = 1 - (resto / P_new) / RESTO0
        # credibilidad
        pi6 = pih[:, t + 2:t + 8].mean(1)
        dev6 = np.abs(pi6 - pia)
        if c_fixed is None:
            cn = cr + np.where(dev6 < 0.003, 0.02, 0.0) - np.where(dev6 > 0.01, 0.10, 0.0)
            cn = np.clip(cn, 0, 1)
            cn = np.where(ab | ev, 0.0, cn)
        else:
            cn = cr
        dcprev = cn - cr
        cr = cn
        # actualizar año de salario real
        if t % 12 == 0:
            wyear = W / P_new
        # rotura del pacto
        lossm = np.maximum(0, 1 - (W / P_new) / wyear)
        pb = MP * np.clip(0.10 * (lossm - PACT_THR) / 0.05, 0, 0.5)
        rup = pact & act & (UT['pact'][:, t] < pb)
        pact_m = np.where(rup, t, pact_m); pact_broke |= rup
        pact = pact & ~rup
        # abandono
        if can_ab:
            pab = 0.001 + 0.6 * np.maximum(0, u - 0.10) + 0.10 * np.maximum(0, comp - 0.10) + 0.03 * np.maximum(0, 1 - R_new / R0v)
            if c['S'] > 0: pab = pab * 0.5
            pab = np.clip(MB * pab, 0, 0.5)
            abe = (UT['ab'][:, t] < pab) & act
            ab_m = np.where(abe, t, ab_m)
            ab = ab | abe
            reg = np.where(abe, 2, reg); cr = np.where(abe, 0.0, cr); pact = pact & ~abe
        # cierre del mes
        e, P, q, y, R = e_new, P_new, q_new, y_new, R_new
        Pser[:, t] = P; qser[:, t] = q; yser[:, t] = y; wser[:, t] = W / P
        Rser[:, t] = R; resto_real[:, t] = resto / P / RESTO0
    # métricas
    out = {}
    ann = Pser[:, 12:] / Pser[:, :-12] - 1                      # índice k -> mes k+12
    for k in range(1, 11): out['inf_y%d' % k] = Pser[:, 12 * k] / Pser[:, 12 * k - 12] - 1
    below = ann < 0.10
    first = np.where(below.any(1), below.argmax(1) + 12, 0)
    out['m10'] = first
    out['qmin'] = qser.min(1); out['q24'] = qser[:, 24]; out['q60'] = qser[:, 60]
    brk = broke
    out['brk'] = brk.astype(float); out['brk_m'] = break_m; out['jump'] = jump
    out['pact_brk'] = pact_broke.astype(float); out['pact_m'] = pact_m
    out['ab'] = ab.astype(float); out['ab_m'] = ab_m
    out['loss'] = np.maximum(-yser, 0).sum(1) / 12 * 100
    out['umax'] = np.clip(0.08 - 0.5 * yser.min(1), 0.03, 0.6) * 100
    out['wmin'] = wser.min(1); out['wend'] = wser[:, 120]; out['w60'] = wser[:, 60]
    out['comp60'] = 1 - resto_real[:, 60]; out['compmax'] = 1 - resto_real.min(1)
    out['subs'] = subs_cum / 12 * 100
    out['Rmin'] = Rser.min(1); out['b_end'] = b / 12 * 100
    out['L_used'] = Lused.astype(float)
    out['n_atk'] = n_atk
    ok_b = ~((break_m > 0) & (break_m <= 60)); ok_a = ~((ab_m > 0) & (ab_m <= 60))
    out['exito'] = ((out['inf_y5'] < 0.10) & ok_b & ok_a).astype(float)
    out['pi60'] = out['inf_y5']
    out['_P'] = Pser; out['_q'] = qser; out['_w'] = wser; out['_R'] = Rser
    return out

def w_now_prev(W, P, gw):
    return (W / (1 + gw)) / P           # salario real del mes anterior (W ya actualizado: se deshace gw)

# ---------------- agregación ----------------
def grp(arr, ir=None, ic=None):
    a = arr.reshape(len(R0S), len(C0S), SEEDS)
    if ir is not None: a = a[ir:ir + 1]
    if ic is not None: a = a[:, ic:ic + 1]
    return a.reshape(-1)

def med(x, mask):
    v = x[mask]
    return float(np.median(v)) if v.size else float('nan')

METRICS_MEAN = ['exito', 'brk', 'ab', 'pact_brk', 'qmin', 'q24', 'loss', 'umax', 'wmin', 'wend', 'comp60', 'compmax', 'subs', 'Rmin', 'b_end', 'jump'] + ['inf_y%d' % k for k in range(1, 11)]

def summarize(out, ir=None, ic=None):
    g = lambda k: grp(out[k], ir, ic)
    r = {}
    for k in METRICS_MEAN:
        r[k] = float(np.mean(g(k)))
    r['jump'] = med(g('jump'), g('brk') > 0)
    r['brk_m_med'] = med(g('brk_m'), g('brk') > 0)
    r['pact_m_med'] = med(g('pact_m'), g('pact_brk') > 0)
    r['ab_m_med'] = med(g('ab_m'), g('ab') > 0)
    m10 = g('m10'); r['frac10'] = float((m10 > 0).mean()); r['m10_med'] = med(m10, m10 > 0)
    r['n'] = len(g('exito'))
    return r

def run_all(combos, scens, **kw):
    res = {}
    for ck in combos:
        for sk, sn in scens.items():
            res[(ck, sk)] = run(COMBOS[ck], sn, **kw)
    return res

def mean_over(res, ck, scs, key, ir=None, ic=None):
    return float(np.mean([summarize(res[(ck, s)], ir, ic)[key] for s in scs]))

def fmt(x, d=2):
    return 'nan' if x != x else ('%.*f' % (d, x))


def ms(res, ck, scs, key, ir=None, ic=None):
    return float(np.mean([summarize(res[(ck, s)], ir, ic)[key] for s in scs]))

def table(title, rows, header):
    print('\n### ' + title)
    print('| ' + ' | '.join(header) + ' |'); print('|' + '---|' * len(header))
    for r in rows: print('| ' + ' | '.join(str(x) for x in r) + ' |')

def pct(x): return '%.0f%%' % (100 * x)

def cond_mean(out, key, mask):
    v = out[key][mask]
    return float(v.mean()) if v.size else float('nan')

if __name__ == '__main__':
    t0 = time.time()
    SC5 = list(SCEN.keys()); ADVK = list(ADV.keys()); ALLS = SC5 + ADVK
    res = run_all(ALL, {**SCEN, **ADV})
    ncorr = len(ALL) * 9 * NS
    print('corridas: %d (combos %d x escenarios 9 x R0 3 x c0 2 x semillas %d); tiempo %.1fs' % (ncorr, len(ALL), SEEDS, time.time() - t0))
    cols = ['combo', 'nombre', 'R0', 'c0', 'escenario', 'n'] + METRICS_MEAN + ['brk_m_med', 'pact_m_med', 'ab_m_med', 'frac10', 'm10_med']
    with open(os.path.join(HERE, 'resultados_programa.csv'), 'w', newline='') as f:
        w = csv.writer(f); w.writerow(cols)
        for ck in ALL:
            for sk in SC5 + ADVK:
                for ir, r0 in enumerate(R0S):
                    for ic, c0 in enumerate(C0S):
                        sm = summarize(res[(ck, sk)], ir, ic)
                        w.writerow([ck, COMBOS[ck]['name'], r0, c0, sk, sm['n']] + [round(sm[k], 5) if sm[k] == sm[k] else '' for k in cols[6:]])
    # ---- T1 éxito
    table('T1. Éxito (E0-E4 promedio) por R0', [[ck, COMBOS[ck]['name']] + [pct(ms(res, ck, SC5, 'exito', ir)) for ir in range(3)] + [pct(ms(res, ck, SC5, 'exito'))] for ck in ALL], ['c', 'nombre', 'R0=1', 'R0=3', 'R0=6', 'todo'])
    table('T1b. Éxito por c0 y por escenario', [[ck] + [pct(ms(res, ck, SC5, 'exito', None, ic)) for ic in range(2)] + [pct(ms(res, ck, [s], 'exito')) for s in SC5 + ADVK] for ck in ALL], ['c', 'c0=.2', 'c0=.5'] + SC5 + ADVK)
    # ---- T2 métricas clave
    keys = ['brk', 'brk_m_med', 'jump', 'ab', 'pact_brk', 'qmin', 'q24', 'loss', 'umax', 'wmin', 'wend', 'comp60', 'compmax', 'subs', 'Rmin', 'b_end', 'inf_y1', 'inf_y2', 'inf_y3', 'inf_y5', 'frac10', 'm10_med']
    for nm, scs in [('E0', ['E0']), ('E4', ['E4'])]:
        rows = []
        for ck in ALL:
            sm = {k: np.nanmean([summarize(res[(ck, s)])[k] for s in scs]) for k in keys}
            rows.append([ck] + [fmt(sm[k], 3 if k in ('brk', 'ab', 'pact_brk', 'qmin', 'q24', 'wmin', 'wend', 'inf_y1', 'inf_y2', 'inf_y3', 'inf_y5', 'frac10') else 1) for k in keys])
        table('T2 métricas (%s, todas R0 y c0)' % nm, rows, ['c'] + keys)
    # ---- Q2: ruptura según R0
    R0G = [0.5, 1, 2, 3, 4, 6, 8, 10]
    print('\n### Q2 ruptura de banda (E0-E4) y éxito según R0 (grilla fina, c0 promediado)')
    for ck in ['C1', 'C2', 'C3', 'C4', 'C12', 'C11']:
        row = []
        for r0 in R0G:
            vals = [run(COMBOS[ck], SCEN[s], R0=r0) for s in SC5]
            row.append('%.0f%%/%.0f%%' % (100 * np.mean([v['brk'].mean() for v in vals]), 100 * np.mean([v['exito'].mean() for v in vals])))
        print(ck, COMBOS[ck]['name'], ' | '.join('R0=%s: %s' % (r, x) for r, x in zip(R0G, row)))
    print('(formato ruptura/éxito)')
    # ---- Q2b ruptura E0 solo y por R0 en C1 vs C2
    table('Q2b ruptura de banda por R0 y escenario (C1, C2, C3, C4)', [[ck, sk] + [pct(summarize(res[(ck, sk)], ir)['brk']) for ir in range(3)] for ck in ['C1', 'C2', 'C3', 'C4'] for sk in SC5 + ADVK], ['c', 'esc', 'R0=1', 'R0=3', 'R0=6'])
    # ---- Q3 regímenes cambiarios
    table('Q3 régimen cambiario dentro del programa (C1 BA, C5 BP, C6 FL), E0-E4', [[ck, COMBOS[ck]['name']] + [fmt(ms(res, ck, SC5, k), 3) for k in ['inf_y1', 'inf_y2', 'inf_y3', 'frac10']] + [fmt(np.nanmean([summarize(res[(ck, s)])['m10_med'] for s in SC5]), 0)] + [pct(ms(res, ck, SC5, 'brk')), fmt(ms(res, ck, SC5, 'qmin'), 3), fmt(ms(res, ck, SC5, 'loss'), 2), pct(ms(res, ck, SC5, 'ab')), pct(ms(res, ck, SC5, 'exito'))] for ck in ['C1', 'C5', 'C6']], ['c', 'nombre', 'inf a1', 'inf a2', 'inf a3', 'frac<10%', 'mes<10% med', 'ruptura', 'qmin', 'pérd.prod', 'abandono', 'éxito'])
    # ---- Q4 pacto
    table('Q4 pacto y gatillo, E0-E4 (C11 sin pacto; C10 g=0; C1 g=.5; C9 g=1)', [[ck, COMBOS[ck]['name']] + [fmt(ms(res, ck, SC5, k), 2) for k in ['loss', 'umax', 'wmin', 'wend']] + [fmt(ms(res, ck, SC5, 'inf_y2'), 3), fmt(ms(res, ck, SC5, 'inf_y3'), 3), fmt(ms(res, ck, SC5, 'inf_y4'), 3), pct(ms(res, ck, SC5, 'pact_brk')), fmt(np.nanmean([summarize(res[(ck, s)])['pact_m_med'] for s in SC5]), 0), pct(ms(res, ck, SC5, 'ab')), pct(ms(res, ck, SC5, 'brk')), pct(ms(res, ck, SC5, 'exito'))] for ck in ['C11', 'C10', 'C1', 'C9', 'C2', 'C4']], ['c', 'nombre', 'pérd.prod', 'umax%', 'wmin', 'wend', 'inf a2', 'inf a3', 'inf a4', 'pacto roto', 'mes med', 'abandono', 'ruptura', 'éxito'])
    # tras romperse el pacto (C1, E0-E4 agrupado)
    pr, npr = [], []
    for s in SC5:
        o = res[('C1', s)]; m = o['pact_brk'] > 0
        pr.append([o[k][m] for k in ['loss', 'ab', 'brk', 'exito', 'inf_y3', 'wmin']]); npr.append([o[k][~m] for k in ['loss', 'ab', 'brk', 'exito', 'inf_y3', 'wmin']])
    cat = lambda L: [np.concatenate([x[i] for x in L]) for i in range(6)]
    a, bq = cat(pr), cat(npr)
    print('\n### Q4b C1 corridas con pacto roto (n=%d) vs sin romper (n=%d), E0-E4:' % (len(a[0]), len(bq[0])))
    for i, k in enumerate(['pérd.prod', 'abandono', 'ruptura', 'éxito', 'inf a3', 'wmin']):
        print('  %s: roto %.3f vs no roto %.3f' % (k, a[i].mean() if len(a[i]) else float('nan'), bq[i].mean()))
    # ---- Q5 costo de salida
    rows = []
    for X in [0.0, 0.5, 1.0, 2.0]:
        c2 = dict(COMBOS['C1']); c2['S'] = X
        outs = [run(c2, SCEN[s]) for s in SC5]
        abm = np.concatenate([o['ab'] > 0 for o in outs]); bend = np.concatenate([o['b_end'] for o in outs])
        ex = np.concatenate([o['exito'] for o in outs]); infl = np.concatenate([o['inf_y5'] for o in outs])
        rows.append(['X=%s' % X, pct(abm.mean()), fmt(bend[abm].mean(), 1), fmt(bend[~abm].mean(), 1), fmt(bend.mean(), 1), pct(ex.mean())])
    table('Q5 costo de salida (C1 con X distinto, E0-E4)', rows, ['X %PBI/año', 'abandono', 'deuda final | abandonó', 'deuda final | no abandonó', 'deuda final media', 'éxito'])
    # ---- Q6 línea externa
    table('Q6 línea externa: ruptura (C1 con L, C8 sin L) por R0 y escenario', [[ck, sk] + [pct(summarize(res[(ck, sk)], ir)['brk']) for ir in range(3)] + [pct(summarize(res[(ck, sk)])['exito'])] for ck in ['C1', 'C8'] for sk in SC5 + ADVK], ['c', 'esc', 'R0=1', 'R0=3', 'R0=6', 'éxito'])
    # ---- Q7 fiscal
    table('Q7 fiscal (compresión del resto a los 60 meses; compresión máxima; subsidio acumulado % PBI anual)', [[ck, sk, fmt(100 * summarize(res[(ck, sk)])['comp60'], 1), fmt(100 * summarize(res[(ck, sk)])['compmax'], 1), fmt(summarize(res[(ck, sk)])['subs'], 2), fmt(summarize(res[(ck, sk)])['b_end'], 1)] for ck in ['C0', 'C3', 'C1', 'C5', 'C6'] for sk in ['E0', 'E3', 'E4', 'E6', 'E7']], ['c', 'esc', 'compr. resto a 60m (%)', 'compr. máx (%)', 'subsidio acum.', 'deuda final %PBI'])
    # inflación sobre pauta vs subsidio (C1)
    o = res[('C1', 'E7')]; print('\nQ7b C1 E7 subsidio mediano %.2f p90 %.2f' % (np.median(o['subs']), np.percentile(o['subs'], 90)))
    # ---- Q8 vs vigente
    print('\n### Q8 éxito vs C0 (pp), por escenario, y pérdida de producto')
    for ck in ALL:
        d = [100 * (ms(res, ck, [s], 'exito') - ms(res, 'C0', [s], 'exito')) for s in SC5 + ADVK]
        dl = ms(res, ck, SC5, 'loss') - ms(res, 'C0', SC5, 'loss')
        print(ck, COMBOS[ck]['name'], ' '.join('%s:%+.0f' % (s, x) for s, x in zip(SC5 + ADVK, d)), '| prom E0-E4 %+.1f pp | pérd.prod %+.2f' % (np.mean(d[:5]), dl))
    # ---- Q9 tamaños de efecto (éxito, E0-E4 y adversas)
    print('\n### Q9 tamaños de efecto sobre éxito (pp), E0-E4 / adversas E5-E7')
    def eff(a, b, label):
        print('%-40s %+.1f / %+.1f / todos %+.1f' % (label, 100 * (a(SC5) - b(SC5)), 100 * (a(ADVK) - b(ADVK)), 100 * (a(ALLS) - b(ALLS))))
    ex = lambda ck, ir=None, ic=None: (lambda scs: ms(res, ck, scs, 'exito', ir, ic))
    for ck in ['C1', 'C2', 'C0']:
        eff(ex(ck, 2), ex(ck, 0), '%s: R0=6 vs R0=1' % ck)
        eff(ex(ck, None, 1), ex(ck, None, 0), '%s: c0=.5 vs c0=.2' % ck)
    eff(ex('C1'), ex('C6'), 'C1 BA vs C6 FL'); eff(ex('C1'), ex('C5'), 'C1 BA vs C5 BP')
    eff(ex('C1'), ex('C11'), 'C1 con pacto vs C11 sin pacto'); eff(ex('C4'), ex('C2'), 'C4 vs C2 (pacto sin F)')
    eff(ex('C1'), ex('C12'), 'C1 con F vs C12 sin F'); eff(ex('C1'), ex('C8'), 'C1 con L vs C8 sin L'); eff(ex('C1'), ex('C7'), 'C1 con S vs C7 sin S')
    eff(ex('C1'), ex('C0'), 'C1 vs C0'); eff(ex('C1'), ex('C13'), 'C1 vs C13 nada')
    # ---- Q10 sensibilidad
    print('\\n### Q10 sensibilidad: éxito medio sobre los 9 escenarios (E0-E8) y ranking')
    variants = [('base', {}, 0.03), ('ataque x0.5', dict(MA=0.5), 0.03), ('ataque x2', dict(MA=2.0), 0.03), ('ataque x5', dict(MA=5.0), 0.03), ('ataque x10', dict(MA=10.0), 0.03),
                ('pacto x0.5', dict(MP=0.5), 0.03), ('pacto x2', dict(MP=2.0), 0.03), ('pacto umbral 1%', {}, 0.01), ('pacto umbral 0% y x2', dict(MP=2.0), 0.0),
                ('abandono x0.5', dict(MB=0.5), 0.03), ('abandono x2', dict(MB=2.0), 0.03), ('abandono x4', dict(MB=4.0), 0.03),
                ('las tres x0.5', dict(MA=.5, MP=.5, MB=.5), 0.03), ('las tres x2', dict(MA=2., MP=2., MB=2.), 0.03), ('las tres x2 + umbral 1%', dict(MA=2., MP=2., MB=2.), 0.01)]
    order = MAIN + ['C11', 'C12', 'C13', 'C14', 'C15', 'C16', 'C17', 'C18', 'C19']
    SENS = {}; SENSA = {}
    for nm, kw, thr in variants:
        PACT_THR = thr
        rr_ = {ck: [run(COMBOS[ck], ADV.get(s, SCEN.get(s)), **kw)['exito'].mean() for s in ALLS] for ck in order}
        SENS[nm] = {ck: float(np.mean(v)) for ck, v in rr_.items()}; SENSA[nm] = {ck: float(np.mean(v[5:])) for ck, v in rr_.items()}
    PACT_THR = 0.03
    print('| variante | ' + ' | '.join(order) + ' | Spearman | C1>C0 | mejor |'); print('|' + '---|' * (len(order) + 4))
    def ranks(d):
        ks = sorted(order, key=lambda k: -d[k]); return {k: i + 1 for i, k in enumerate(ks)}
    rb = ranks(SENS['base'])
    for nm, _, _ in variants:
        d = SENS[nm]; r = ranks(d)
        a_ = np.array([r[k] for k in order], float); b_ = np.array([rb[k] for k in order], float)
        print('| %s | ' % nm + ' | '.join(pct(d[k]) for k in order) + ' | %.2f | %s | %s |' % (np.corrcoef(a_, b_)[0, 1], 'sí' if d['C1'] > d['C0'] else 'NO', min(order, key=lambda k: r[k])))
    print('solo escenarios adversos E5-E8:')
    for nm, _, _ in variants:
        d = SENSA[nm]
        print('  %-26s ' % nm + ' '.join('%s %s' % (k, pct(d[k])) for k in ['C0', 'C1', 'C3', 'C11', 'C14', 'C16', 'C17', 'C19']))
    # celdas donde C1 pierde contra C0
    print('\\n### celdas (combo C1 vs C0, por R0 x c0 x escenario) donde C1 < C0:')
    cnt = 0; worst = []
    for sk in ALLS:
        for ir, r0 in enumerate(R0S):
            for ic, c0 in enumerate(C0S):
                x1 = summarize(res[('C1', sk)], ir, ic)['exito']; x0 = summarize(res[('C0', sk)], ir, ic)['exito']
                worst.append((x1, sk, r0, c0, x0))
                if x1 < x0: cnt += 1; print('  ', sk, r0, c0, 'C1 %.2f C0 %.2f' % (x1, x0))
    print('  total celdas con C1<C0: %d de %d' % (cnt, len(worst)))
    print('  peores celdas de C1:', [(sk, r0, c0, round(x1, 2), round(x0, 2)) for x1, sk, r0, c0, x0 in sorted(worst)[:8]])
    # ---- extras: Q3 con adversas, Q4c pacto bajo estrés, paired SE, sensibilidad de la emisión
    table('Q3b régimen cambiario bajo estrés: ruptura/crisis, éxito, inflación año 3', [[ck, sk, pct(summarize(res[(ck, sk)])['brk']), pct(summarize(res[(ck, sk)])['exito']), fmt(summarize(res[(ck, sk)])['inf_y3'], 3), fmt(summarize(res[(ck, sk)])['loss'], 1), fmt(summarize(res[(ck, sk)])['m10_med'], 0)] for ck in ['C1', 'C5', 'C6'] for sk in ADVK], ['c', 'esc', 'ruptura', 'éxito', 'inf a3', 'pérd.prod', 'mes<10% med'])
    table('Q4c pacto y gatillo bajo estrés', [[ck, sk, pct(summarize(res[(ck, sk)])['pact_brk']), fmt(summarize(res[(ck, sk)])['pact_m_med'], 0), fmt(summarize(res[(ck, sk)])['loss'], 1), fmt(summarize(res[(ck, sk)])['wmin'], 3), fmt(summarize(res[(ck, sk)])['inf_y2'], 3), fmt(summarize(res[(ck, sk)])['inf_y3'], 3), pct(summarize(res[(ck, sk)])['ab']), pct(summarize(res[(ck, sk)])['brk']), pct(summarize(res[(ck, sk)])['exito'])] for ck in ['C11', 'C10', 'C1', 'C9'] for sk in ['E6', 'E7', 'E8', 'E5']], ['c', 'esc', 'pacto roto', 'mes med', 'pérd.prod', 'wmin', 'inf a2', 'inf a3', 'abandono', 'ruptura', 'éxito'])
    for sk in ['E6', 'E7', 'E8']:
        o = res[('C1', sk)]; m = o['pact_brk'] > 0
        if m.any():
            print('Q4d C1 %s: pacto roto n=%d vs no roto n=%d | pérd.prod %.1f vs %.1f | éxito %.2f vs %.2f | ab %.2f vs %.2f | brk %.2f vs %.2f | inf a3 %.3f vs %.3f' % (sk, m.sum(), (~m).sum(), o['loss'][m].mean(), o['loss'][~m].mean() if (~m).any() else float('nan'), o['exito'][m].mean(), o['exito'][~m].mean() if (~m).any() else float('nan'), o['ab'][m].mean(), o['ab'][~m].mean() if (~m).any() else float('nan'), o['brk'][m].mean(), o['brk'][~m].mean() if (~m).any() else float('nan'), o['inf_y3'][m].mean(), o['inf_y3'][~m].mean() if (~m).any() else float('nan')))
    def seedvec(ck, scs):
        return np.mean([res[(ck, s)]['exito'].reshape(-1, SEEDS).mean(0) for s in scs], 0)
    print('\n### Diferencias pareadas de éxito vs C0 (pp, media +- error estándar entre 30 semillas)')
    for ck in ['C1', 'C16', 'C11', 'C14', 'C3', 'C17', 'C18', 'C19', 'C5', 'C6', 'C15']:
        r = []
        for scs in (SC5, ADVK, ALLS):
            d = 100 * (seedvec(ck, scs) - seedvec('C0', scs)); r.append('%+.1f+-%.1f' % (d.mean(), d.std(ddof=1) / np.sqrt(SEEDS)))
        print('%-4s %-26s E0-E4 %s | E5-E8 %s | todos %s' % (ck, COMBOS[ck]['name'], *r))
    print('\n### Sensibilidad estructural: canal de emisión (PHI y PHI_P multiplicados), éxito E0-E4 / ruptura E0-E4')
    PHI0, PHIP0 = PHI, PHI_P
    for mult in [1.0, 0.5, 0.25, 0.0]:
        PHI, PHI_P = PHI0 * mult, PHIP0 * mult
        row = []
        for ck in ['C0', 'C1', 'C2', 'C3', 'C4', 'C12', 'C13']:
            ex_ = np.mean([run(COMBOS[ck], SCEN[s])['exito'].mean() for s in SC5]); br_ = np.mean([run(COMBOS[ck], SCEN[s])['brk'].mean() for s in SC5])
            q_ = np.mean([run(COMBOS[ck], SCEN[s])['qmin'].mean() for s in SC5])
            row.append('%s %s/%s (qmin %.2f)' % (ck, pct(ex_), pct(br_), q_))
        print('emisión x%.2f: ' % mult + ' | '.join(row))
    PHI, PHI_P = PHI0, PHIP0
    print('\n### Ranking de piezas: C2 (solo banda) bajo inercia alta + inflación inicial alta (E8), con F (C3) y sin F por R0')
    for ck in ['C2', 'C3', 'C1']:
        print(ck, [(r0, pct(summarize(res[(ck, 'E8')], ir)['brk']), pct(summarize(res[(ck, 'E8')], ir)['exito']), fmt(summarize(res[(ck, 'E8')], ir)['qmin'], 3)) for ir, r0 in enumerate(R0S)])
    # ---- controles
    print('\n### CONTROLES')
    o = run(COMBOS['C1'], 'E0', c_fixed=1.0, noise=0.0, theta=0.0)
    print('(i) C1, c=1, theta=0, sin ruido, E0: inflación anual a1..a5 %s | pauta %s | qmin %.3f q60 %.3f | rupturas %d de %d | ataques sorteados %d | abandonos %d (aleatorios, base 0,05%%/mes)' % (
        [round(float(o['inf_y%d' % k].mean()), 3) for k in range(1, 6)], [round(float(np.prod(1 + PAUTA[12 * k - 11:12 * k + 1]) - 1), 3) for k in range(1, 6)], o['qmin'].mean(), o['q60'].mean(), o['brk'].sum(), NS, o['n_atk'].sum(), o['ab'].sum()))
    o = run(COMBOS['C1'], 'E0', c_fixed=1.0, noise=0.0, theta=0.0, atk_off=True)
    print('(i-bis) igual con ataques apagados: qmin %.3f, Rmin %.2f, rupturas %d' % (o['qmin'].mean(), o['Rmin'].min(), o['brk'].sum()))
    for ck in ['C2', 'C3', 'C5', 'C1']:
        o = run(COMBOS[ck], SCEN['E0'], theta=0.9, c_fixed=None)
        q = o['_q']
        print('(ii/iii) %s theta=0.9, E0, c0 .2/.5: ruptura %s | q mediana a 12/24/36/48/60: %s | qmin %.3f | inf a3 %.3f a5 %.3f | m10 med %s' % (
            ck, pct(o['brk'].mean()), np.round(np.median(q[:, [12, 24, 36, 48, 60]], 0), 3), o['qmin'].mean(), o['inf_y3'].mean(), o['inf_y5'].mean(), np.median(o['m10'][o['m10'] > 0]) if (o['m10'] > 0).any() else 'nunca'))
    # C2 con inercia alta y sin deficit (efecto separado): C3
    o1 = run(COMBOS['C2'], 'E0'); o2 = run(COMBOS['C1'], 'E0')
    a = run(COMBOS['C1'], 'E0'); b = run(COMBOS['C1'], 'E0')
    same = all(np.array_equal(a[k], b[k]) for k in ['exito', 'qmin', 'b_end'])
    print('(iv) reproducibilidad: dos corridas idénticas con misma semilla ->', same, '| semilla base', BASE_SEED)
    print('tiempo total %.1fs' % (time.time() - t0))
