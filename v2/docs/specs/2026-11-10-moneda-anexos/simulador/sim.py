#!/usr/bin/env python3
"""Simulación de juguete: moneda-canasta con «freno» (cantidad vs tasa). Python puro.

Uso:
  python3 sim.py controles            # controles (i), (ii), (iii)
  python3 sim.py grid [NSEEDS]        # régimen 0, grilla (1),(1b),(2) en escenario (f) -> resultados.csv
  python3 sim.py rec REG PHI TAU D [PSI_MULT] [A B]   # configuración dada en escenarios a..f
"""
import math, random, sys, statistics, itertools, csv, os
from multiprocessing import Pool

# ----------------------------- parámetros -----------------------------
T = 3650
Y0 = 100.0
G = 0.02                 # crecimiento anual del producto potencial
RHO, SIGV = 0.95, 0.005  # AR(1) de log V, desvío de la innovación diaria
SIGOBS = 0.002           # ruido de medición del precio
ALPHA = 0.5              # costo en producto del racionamiento
M0, V0 = 50.0, 2.0       # M0*V0 = P0*Y0 = 100
RSHARE = 0.20            # R_0 / M_0 (R crece con el producto potencial: ver nota en resultados.md)
BAND = 0.01              # banda muerta del freno
ELL0, ELL_MIN, ELL_MAX = 8.0, 1.0, 12.0
RBAR, ETA = 0.03, 8.0
R_MIN, R_MAX = -0.05, 0.60
PMIN, PMAX = 1e-3, 1e3   # tope técnico del estado para no desbordar (se marca divergencia)
HIST = 30                # ventana de la inflación / término de velocidad

TREND = [(1 + G) ** (t / 365.0) for t in range(T)]

def clip(x, lo, hi):
    return lo if x < lo else hi if x > hi else x

def ramp(t, a, b):
    return clip((t - a) / float(b - a), 0.0, 1.0)

_exog_cache = {}
def exog(scn):
    """Series exógenas por escenario: (mult kappa, mult R, mult nivel V, factor oferta Ybar)."""
    if scn in _exog_cache:
        return _exog_cache[scn]
    on = set(scn) if scn != 'f' else set('bcde')
    if scn in ('a', 'none'):
        on = set()
    km, rm, vm, ys = [], [], [], []
    for t in range(T):
        km.append(1 + 0.30 * ramp(t, 365, 545) if 'b' in on else 1.0)
        rm.append(1 + ramp(t, 1095, 1155) if 'c' in on else 1.0)
        vm.append(1.2 if ('d' in on and t >= 1825) else 1.0)
        if 'e' in on and 2555 <= t <= 2920:  # triángulo: -5% en el punto medio, vuelve el día 2920
            mid = (2555 + 2920) / 2.0
            f = (t - 2555) / (mid - 2555) if t <= mid else (2920 - t) / (2920 - mid)
            ys.append(1 - 0.05 * f)
        else:
            ys.append(1.0)
    _exog_cache[scn] = (km, rm, vm, ys)
    return _exog_cache[scn]

_noise_cache = {}
def noise(seed):
    if seed not in _noise_cache:
        rv = random.Random(seed * 2 + 1)
        ro = random.Random(seed * 2 + 2)
        _noise_cache[seed] = ([rv.gauss(0, 1) for _ in range(T)], [ro.gauss(0, 1) for _ in range(T)])
    return _noise_cache[seed]

# ----------------------------- simulación -----------------------------
def simulate(reg, scn, seed, lam=0.10, tau=90, d=7, phi=0.02, psi_mult=0.0, a=2.0, b=0.5,
             rshare=RSHARE, noisy=True):
    """reg: 0 sin ancla, 1 freno por cantidad (psi_mult=5 -> 1b), 2 freno por tasa (a,b).
    Devuelve dict con series P, lossY y cuenta de toques de cota."""
    km, rm, vm, ys = exog(scn)
    eV, eO = noise(seed) if noisy else (None, None)
    R0 = rshare * M0
    L = (1 - rshare) * M0
    L0 = L
    kappa0 = L0 / (1.0 * Y0)
    K0 = L0 / 8.0
    P = 1.0
    x = 0.0
    ell = ELL0
    r = RBAR
    psi = psi_mult * phi
    Ps = [0.0] * T
    Pobs = [1.0] * T
    loss = [0.0] * T
    touches = 0
    at_bound = False
    for t in range(T):
        tr = TREND[t]
        Yb = Y0 * tr * ys[t]
        Ld0 = kappa0 * km[t] * P * Yb
        if t > 0:
            base = L * (1 - 1.0 / tau)
            Ld = Ld0 * math.exp(-ETA * (r - RBAR)) if reg == 2 else Ld0
            dem = max(0.0, Ld - base)
            if reg in (1,):
                n = min(dem, max(0.0, ell * K0 * tr - base))
            else:
                n = dem
            L = base + n
        g = max(0.0, 1 - L / Ld0)
        if g < 1e-12:
            g = 0.0
        Y = Yb * (1 - ALPHA * g)
        loss[t] = ALPHA * g
        R = R0 * tr * rm[t]
        if t > 0 and noisy:
            x = RHO * x + SIGV * eV[t]
        V = V0 * vm[t] * math.exp(x)
        Pstar = (L + R) * V / Y
        Ps[t] = P
        # observación con rezago d y ruido
        Pobs[t] = Ps[max(0, t - d)] * (1 + (SIGOBS * eO[t] if noisy else 0.0))
        po = Pobs[t]
        po30 = Pobs[max(0, t - HIST)]
        dev = po - 1
        if reg == 1:
            if abs(dev) >= BAND:
                ell = clip(ell * math.exp(-phi * dev - psi * (po - po30)), ELL_MIN, ELL_MAX)
            hit = ell <= ELL_MIN or ell >= ELL_MAX
            if hit and not at_bound:
                touches += 1
            at_bound = hit
        elif reg == 2:
            pi30 = (po / po30) ** (365.0 / HIST) - 1 if t >= HIST else 0.0
            r = clip(RBAR + a * dev + b * pi30, R_MIN, R_MAX)
            hit = r <= R_MIN or r >= R_MAX
            if hit and not at_bound:
                touches += 1
            at_bound = hit
        P = clip(P * (Pstar / P) ** lam, PMIN, PMAX)
    return {'P': Ps, 'loss': loss, 'touches': touches, 'Pend': P}

def metrics(res):
    P, loss = res['P'], res['loss']
    dev = [abs(p - 1) for p in P]
    n = len(P)
    last = P[-720:]
    cr = sum(1 for i in range(1, len(last)) if (last[i] - 1) * (last[i - 1] - 1) < 0)
    cs = [0.0]
    for v in loss:
        cs.append(cs[-1] + v)
    w90 = max((cs[i + 90] - cs[i]) / 90 for i in range(0, n - 90 + 1, 5))
    return {
        'maxdev': max(dev),
        'rmsd': math.sqrt(sum(v * v for v in dev) / n),
        'pct1': 100.0 * sum(1 for v in dev if v > 0.01) / n,
        'pct5': 100.0 * sum(1 for v in dev if v > 0.05) / n,
        'infl10': res['Pend'] - 1,
        'loss_mean': 100.0 * sum(loss) / n,
        'loss_w90': 100.0 * w90,
        'touches': res['touches'],
        'ptp720': max(last) - min(last),
        'cross720': cr,
        'diverge': 1 if max(abs(p - 1) for p in last) > 0.5 else 0,
    }

KEYS = ['maxdev', 'rmsd', 'pct1', 'pct5', 'infl10', 'loss_mean', 'loss_w90', 'touches', 'ptp720', 'cross720', 'diverge']

def run_config(cfg):
    nseeds = cfg['nseeds']
    ms = []
    for s in range(1, nseeds + 1):
        kw = {k: cfg[k] for k in ('lam', 'tau', 'd', 'phi', 'psi_mult', 'a', 'b', 'rshare')}
        ms.append(metrics(simulate(cfg['reg'], cfg['scn'], s, **kw)))
    out = dict(cfg)
    for k in KEYS:
        v = [m[k] for m in ms]
        out[k + '_mean'] = statistics.mean(v)
        out[k + '_med'] = statistics.median(v)
        out[k + '_p90'] = sorted(v)[int(0.9 * (len(v) - 1))]
    return out

def mk(reg, scn, lam=0.10, tau=90, d=7, phi=0.02, psi_mult=0.0, a=2.0, b=0.5, rshare=RSHARE, nseeds=30):
    return dict(reg=reg, scn=scn, lam=lam, tau=tau, d=d, phi=phi, psi_mult=psi_mult, a=a, b=b, rshare=rshare, nseeds=nseeds)

def pmap(cfgs):
    with Pool() as p:
        return p.map(run_config, cfgs, chunksize=2)

# ----------------------------- controles -----------------------------
def controles():
    print('== Control (i): sin shocks ni ruido, P debe quedarse en 1 ==')
    for name, kw in [('reg0', dict(reg=0)), ('reg1', dict(reg=1)), ('reg1b', dict(reg=1, psi_mult=5.0)),
                     ('reg2 (2,.5)', dict(reg=2)), ('reg2 (5,1.5)', dict(reg=2, a=5.0, b=1.5))]:
        for tau in (30, 365):
            r = simulate(scn='none', seed=1, noisy=False, tau=tau, **kw)
            m = metrics(r)
            print('  %-13s tau=%3d  max|P-1| = %.2e  perdida media = %.2e %%' % (name, tau, m['maxdev'], m['loss_mean']))
    print('== Control (ii): régimen 0, escenario (b), P debe subir y no volver ==')
    for rs in (0.20, 0.50):
        for lam in (0.02, 0.10):
            r = simulate(0, 'b', 1, lam=lam, tau=90, rshare=rs)
            P = r['P']
            print('  rshare=%.2f lam=%.2f  P[364]=%.3f P[545]=%.3f P[1000]=%.3f P[2000]=%.3f P[3649]=%.4g  (min tras día 545: %.3f)'
                  % (rs, lam, P[364], P[545], P[1000], P[2000], P[3649], min(P[545:])))
    print('== Control (iii): reproducibilidad con semilla fija ==')
    a1 = simulate(1, 'f', 7, phi=0.02)['P']
    _noise_cache.clear()
    a2 = simulate(1, 'f', 7, phi=0.02)['P']
    a3 = simulate(1, 'f', 8, phi=0.02)['P']
    print('  misma semilla idéntica:', a1 == a2, '| semilla distinta difiere:', a1 != a3)

# ----------------------------- grilla -----------------------------
LAMS, TAUS, DS, PHIS = (0.02, 0.10), (30, 90, 365), (1, 7, 30), (0.005, 0.02, 0.1, 0.5)
AB = ((2.0, 0.5), (5.0, 1.5))

def grid(nseeds):
    cfgs = []
    for scn in 'abcdef':
        for rs in (0.20, 0.50):
            for lam in LAMS:
                for tau in TAUS:
                    cfgs.append(mk(0, scn, lam=lam, tau=tau, rshare=rs, nseeds=nseeds))
    for lam, tau, d in itertools.product(LAMS, TAUS, DS):
        for phi in PHIS:
            cfgs.append(mk(1, 'f', lam, tau, d, phi, 0.0, nseeds=nseeds))
            cfgs.append(mk(1, 'f', lam, tau, d, phi, 5.0, nseeds=nseeds))  # 1b
        for a, b in AB:
            cfgs.append(mk(2, 'f', lam, tau, d, 0.0, 0.0, a, b, nseeds=nseeds))
    res = pmap(cfgs)
    here = os.path.dirname(os.path.abspath(__file__))
    cols = ['reg', 'scn', 'rshare', 'lam', 'tau', 'd', 'phi', 'psi_mult', 'a', 'b', 'nseeds'] + \
           [k + s for k in KEYS for s in ('_mean', '_med', '_p90')]
    with open(os.path.join(here, 'resultados.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction='ignore')
        w.writeheader()
        for r in res:
            w.writerow({k: (round(v, 6) if isinstance(v, float) else v) for k, v in r.items()})
    import pickle
    pickle.dump(res, open(os.path.join(here, 'grid.pkl'), 'wb'))
    print('grilla lista:', len(res), 'configuraciones x', nseeds, 'semillas =', len(res) * nseeds, 'corridas')

def rec(args):
    reg, phi, tau, d = int(args[0]), float(args[1]), int(args[2]), int(args[3])
    psi = float(args[4]) if len(args) > 4 else 0.0
    a, b = (float(args[5]), float(args[6])) if len(args) > 6 else (2.0, 0.5)
    cfgs = [mk(reg, s, 0.10, tau, d, phi, psi, a, b) for s in 'abcdef'] + \
           [mk(reg, s, 0.02, tau, d, phi, psi, a, b) for s in 'abcdef']
    for c, r in zip(cfgs, pmap(cfgs)):
        print('reg%d scn=%s lam=%.2f | maxdev med %.3f p90 %.3f | rmsd med %.4f | %%>1%% %.1f | %%>5%% %.1f | infl10 med %.3f | '
              'perd media %.2f%% | perd90 %.2f%% | toques %.1f | ptp720 %.3f | cruces %.0f | diverge %.2f' % (
              reg, c['scn'], c['lam'], r['maxdev_med'], r['maxdev_p90'], r['rmsd_med'], r['pct1_mean'], r['pct5_mean'],
              r['infl10_med'], r['loss_mean_mean'], r['loss_w90_mean'], r['touches_mean'], r['ptp720_med'],
              r['cross720_mean'], r['diverge_mean']))

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'controles'
    if cmd == 'controles':
        controles()
    elif cmd == 'grid':
        grid(int(sys.argv[2]) if len(sys.argv) > 2 else 30)
    elif cmd == 'rec':
        rec(sys.argv[2:])
