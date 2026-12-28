#!/usr/bin/env python3
"""Segunda ronda: canje (regimenes 3 y 4) + correcciones A (perdida vs demanda base) y B (capital K ~ P^gamma).
Usa constantes de sim.py (sin tocarlo).

  python3 sim2.py controles
  python3 sim2.py grid [NSEEDS]    # escribe resultados2.csv y grid2.pkl
"""
import math, random, sys, statistics, itertools, csv, os, pickle
from multiprocessing import Pool
import sim
from sim import T, Y0, G, RHO, SIGV, SIGOBS, ALPHA, M0, V0, BAND, ELL0, ELL_MIN, ELL_MAX, TREND, clip, ramp, HIST

SIGARB = 0.002  # ruido del precio que ve el arbitraje de canje

SHOCKS = {  # inicio, fin
    'b': (365, 545), 'c': (1095, 1155), 'd': (1825, 1826), 'e': (2555, 2920), 'g': (1460, 1550), 'h': (3000, 3010)}

def flags(scn):
    return {'a': set(), 'none': set(), 'f': set('bcde'), 'f2': set('bcdegh')}.get(scn, set(scn))

_ex = {}
def exog(scn):
    if scn in _ex:
        return _ex[scn]
    on = flags(scn)
    km, rm, vm, ys, gr = [], [], [], [], []
    prev = 1.0
    for t in range(T):
        km.append(1 + 0.30 * ramp(t, 365, 545) if 'b' in on else 1.0)
        rm.append(1 + ramp(t, 1095, 1155) if 'c' in on else 1.0)      # solo regimen 1: R se duplica
        vm.append(1.2 if ('d' in on and t >= 1825) else 1.0)
        if 'e' in on and 2555 <= t <= 2920:
            mid = (2555 + 2920) / 2.0
            f = (t - 2555) / (mid - 2555) if t <= mid else (2920 - t) / (2920 - mid)
            ys.append(1 - 0.05 * f)
        else:
            ys.append(1.0)
        cur = 1 - 0.30 * ramp(t, 1460, 1550) if 'g' in on else 1.0  # valor de Res en canastas
        gr.append(cur / prev)
        prev = cur
    _ex[scn] = (km, rm, vm, ys, gr, on)
    return _ex[scn]

_nz = {}
def noise3(seed):
    if seed not in _nz:
        ra = random.Random(seed * 2 + 3)
        _nz[seed] = [ra.gauss(0, 1) for _ in range(T)]
    return _nz[seed]

def simulate2(reg, scn, seed, lam=0.10, tau=90, d=7, phi=0.02, gamma=0.0, rho0=0.35, theta=0.05, noisy=True,
              rshare=0.20):
    """reg 1: freno por cantidad (con A y B). reg 3: canje. reg 4: canje + freno suave (usa phi, gamma)."""
    km, rm, vm, ys, gr, on = exog(scn)
    eV, eO = sim.noise(seed)
    eA = noise3(seed)
    use_swap = reg in (3, 4)
    use_cap = reg in (1, 4)
    if use_swap:
        L = (1 - rho0) * M0
        Res = rho0 * M0
        rmin = 0.6 * rho0
    else:
        L = (1 - rshare) * M0
        R0 = rshare * M0
        Res = 0.0
        rmin = 0.0
    L0 = L
    kappa0 = L0 / Y0
    K0 = L0 / 8.0
    P, x, ell = 1.0, 0.0, ELL0
    Ps, Pobs, loss = [0.0] * T, [1.0] * T, [0.0] * T
    touches, at_bound = 0, False
    bank_day = -1
    rr_min = 1.0
    s_low = 0
    res1095 = 0.0
    h_amt = 0.0
    Mprev = M0
    for t in range(T):
        tr = TREND[t]
        Yb = Y0 * tr * ys[t]
        if use_swap:
            if t > 0:
                Res *= (tr / TREND[t - 1]) * gr[t]
            if 'c' in on and 1095 <= t < 1155:
                if t == 1095:
                    res1095 = Res
                Res += res1095 / 60.0
            if 'h' in on and 3000 <= t < 3010:
                if t == 3000:
                    h_amt = 0.15 * Mprev
                Res -= h_amt / 10.0
                if Res <= 0:
                    Res = 0.0
                    if bank_day < 0:
                        bank_day = t
        Ld_base = kappa0 * P * Yb
        Ld0 = kappa0 * km[t] * P * Yb
        s = 1.0
        if t > 0:
            base = L * (1 - 1.0 / tau)
            dem = max(0.0, Ld0 - base)
            if use_swap:
                den = base + Res
                rr = Res / den if den > 0 else 0.0
                s = clip((rr - rmin) / (rho0 - rmin), 0.0, 1.0)
                dem *= s
            if use_cap:
                cap = max(0.0, ell * K0 * (Yb / Y0) * (P ** gamma) - base)
                dem = min(dem, cap)
            L = base + dem
        if s < 0.5:
            s_low += 1
        g = max(0.0, 1 - L / Ld_base)
        if g < 1e-12:
            g = 0.0
        Y = Yb * (1 - ALPHA * g)
        loss[t] = ALPHA * g
        if use_swap:
            M = L + Res
        else:
            M = L + R0 * tr * rm[t]
        Mprev = M
        if t > 0 and noisy:
            x = RHO * x + SIGV * eV[t]
        V = V0 * vm[t] * math.exp(x)
        Pstar = M * V / Y
        Ps[t] = P
        if use_swap and M > 0:
            rr_min = min(rr_min, Res / M)
        Pobs[t] = Ps[max(0, t - d)] * (1 + (SIGOBS * eO[t] if noisy else 0.0))
        po, po30 = Pobs[t], Pobs[max(0, t - HIST)]
        dev = po - 1
        if use_cap and abs(dev) >= BAND:
            ell = clip(ell * math.exp(-phi * dev), ELL_MIN, ELL_MAX)
        if use_cap:
            hit = ell <= ELL_MIN or ell >= ELL_MAX
            if hit and not at_bound:
                touches += 1
            at_bound = hit
        if use_swap:
            Pn = P * (1 + (SIGARB * eA[t] if noisy else 0.0))
            if Pn > 1:
                Res -= theta * (Pn - 1) * M
            else:
                Res += theta * (1 - Pn) * M
            if Res <= 0:
                Res = 0.0
                if bank_day < 0:
                    bank_day = t
        P = clip(P * (Pstar / P) ** lam, sim.PMIN, sim.PMAX)
    return {'P': Ps, 'loss': loss, 'touches': touches, 'Pend': P, 'bank_day': bank_day, 'rr_min': rr_min,
            's_low': 100.0 * s_low / T, 'on': on}

def return_times(P, on):
    """Para cada shock: dias desde el PICO de desvio de la media movil de 30 dias (dentro de [inicio, min(sig. shock, fin+365)])
    hasta la primera vez que vuelve a +-2%. 0 si el pico no supera 2%. Censurado si no vuelve en la ventana."""
    out = {}
    act = sorted(on, key=lambda k: SHOCKS[k][0])
    cs = [0.0]
    for p in P:
        cs.append(cs[-1] + p)
    for i, k in enumerate(act):
        st_, e = SHOCKS[k]
        nxt = SHOCKS[act[i + 1]][0] if i + 1 < len(act) else T
        end = min(nxt, e + 365, T)
        dev = {t: abs((cs[t + 1] - cs[t - 29]) / 30.0 - 1) for t in range(max(st_, 29), end)}
        tp = max(dev, key=dev.get)
        if dev[tp] <= 0.02:
            out[k] = (0, 0)
            continue
        rt, cens = end - tp, 1
        for t in range(tp + 1, end):
            if dev[t] <= 0.02:
                rt, cens = t - tp, 0
                break
        out[k] = (rt, cens)
    return out

def metrics2(res):
    m = sim.metrics(res)
    m['rr_min'] = res['rr_min']
    m['s_low'] = res['s_low']
    m['bank'] = 1 if res['bank_day'] >= 0 else 0
    m['bank_day'] = res['bank_day'] if res['bank_day'] >= 0 else float('nan')
    for k, (rt, c) in return_times(res['P'], res['on']).items():
        m['ret_' + k] = rt
        m['cens_' + k] = c
    return m

BASEKEYS = sim.KEYS + ['rr_min', 's_low', 'bank']

def run_config(cfg):
    ms = []
    for s in range(1, cfg['nseeds'] + 1):
        kw = {k: cfg[k] for k in ('lam', 'tau', 'd', 'phi', 'gamma', 'rho0', 'theta')}
        ms.append(metrics2(simulate2(cfg['reg'], cfg['scn'], s, **kw)))
    out = dict(cfg)
    for k in BASEKEYS:
        v = [m[k] for m in ms]
        out[k + '_mean'] = statistics.mean(v)
        out[k + '_med'] = statistics.median(v)
        out[k + '_p90'] = sorted(v)[int(0.9 * (len(v) - 1))]
    bd = [m['bank_day'] for m in ms if m['bank']]
    out['bank_day_med'] = statistics.median(bd) if bd else -1
    for k in 'bcdegh':
        if 'ret_' + k in ms[0]:
            out['ret_%s_med' % k] = statistics.median(m['ret_' + k] for m in ms)
            out['cens_%s_mean' % k] = statistics.mean(m['cens_' + k] for m in ms)
    return out

def mk(reg, scn, lam=0.10, tau=90, d=7, phi=0.02, gamma=0.0, rho0=0.35, theta=0.05, nseeds=30):
    return dict(reg=reg, scn=scn, lam=lam, tau=tau, d=d, phi=phi, gamma=gamma, rho0=rho0, theta=theta, nseeds=nseeds)

def controles():
    print('== Control (i): sin shocks ni ruido ==')
    for name, kw in [('reg1 g=0', dict(reg=1, gamma=0)), ('reg1 g=1', dict(reg=1, gamma=1)),
                     ('reg3 rho.2', dict(reg=3, rho0=0.2)), ('reg3 rho.5', dict(reg=3, rho0=0.5)),
                     ('reg4 rho.35', dict(reg=4, rho0=0.35, gamma=1))]:
        for tau in (30, 365):
            r = simulate2(scn='none', seed=1, noisy=False, tau=tau, **kw)
            m = metrics2(r)
            print('  %-12s tau=%3d max|P-1|=%.1e  rr_min=%.6f (rho0=%s) perdida=%.1e quiebra=%d' % (
                name, tau, m['maxdev'], r['rr_min'], kw.get('rho0', '-'), m['loss_mean'], m['bank']))
    print('== Control (ii): regimen 3 con escenario b (P no deberia derivar sin limite) ==')
    for rho0 in (0.2, 0.35, 0.5):
        for lam in (0.02, 0.10):
            r = simulate2(3, 'b', 1, lam=lam, rho0=rho0, theta=0.05, tau=90)
            P = r['P']
            print('  rho0=%.2f lam=%.2f P[545]=%.3f P[1000]=%.3f P[3649]=%.3f max=%.3f rr_min=%.3f quiebra_dia=%d' % (
                rho0, lam, P[545], P[1000], P[3649], max(P), r['rr_min'], r['bank_day']))
    print('== Control (iii): reproducibilidad ==')
    a1 = simulate2(3, 'f2', 7)['P']; sim._noise_cache.clear(); _nz.clear()
    a2 = simulate2(3, 'f2', 7)['P']; a3 = simulate2(3, 'f2', 8)['P']
    print('  misma semilla identica:', a1 == a2, '| otra difiere:', a1 != a3)

def grid(nseeds):
    cfgs = []
    for scn in ('a', 'b', 'c', 'd', 'e', 'f', 'f2', 'g', 'h'):
        for rho0, theta, lam, tau in itertools.product((0.20, 0.35, 0.50), (0.01, 0.05, 0.2), (0.02, 0.10), (30, 90, 365)):
            if scn in ('a', 'f', 'f2') or tau == 90:
                cfgs.append(mk(3, scn, lam, tau, 7, 0, 0, rho0, theta, nseeds))
    for scn in 'abf':
        for phi, lam, gamma in itertools.product((0.02, 0.10), (0.02, 0.10), (0.0, 1.0)):
            cfgs.append(mk(1, scn, lam, 90, 7, phi, gamma, nseeds=nseeds))
    for scn in ('a', 'f', 'f2'):
        for lam in (0.02, 0.10):
            cfgs.append(mk(4, scn, lam, 90, 7, 0.02, 1.0, 0.35, 0.05, nseeds))
    with Pool() as p:
        res = p.map(run_config, cfgs, chunksize=2)
    here = os.path.dirname(os.path.abspath(__file__))
    cols = sorted({k for r in res for k in r})
    with open(os.path.join(here, 'resultados2.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols, restval='')
        w.writeheader()
        for r in res:
            w.writerow({k: (round(v, 6) if isinstance(v, float) else v) for k, v in r.items()})
    pickle.dump(res, open(os.path.join(here, 'grid2.pkl'), 'wb'))
    print(len(res), 'configuraciones x', nseeds, 'semillas =', len(res) * nseeds, 'corridas')

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'controles'
    if cmd == 'controles':
        controles()
    elif cmd == 'grid':
        grid(int(sys.argv[2]) if len(sys.argv) > 2 else 30)
