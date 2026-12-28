#!/usr/bin/env python3
"""Tercera ronda: canje con producto por el lado corto, rigidez de precios a la baja, mora y capital.
Reutiliza constantes y ruido de sim.py / sim2.py (se importan de solo lectura, sin escribir nada alli).

  python3 sim3.py controles
  python3 sim3.py grid [NSEEDS]     # escribe resultados3.csv y grid3.pkl (junto a este archivo)

Contabilidad (supuesto agregado: ver abajo): el dinero es M = L + Res + H. L = credito vivo; Res = reserva en el activo externo;
H = hueco acumulado (prestamos castigados; el dinero ya creado no desaparece, solo se va el activo L).
Repagar baja L y M; credito nuevo sube L y M; canje baja Res y M (o los sube si P<1). El castigo baja L,
sube H y deja M intacto. Asi M = L + Res + H se conserva con el castigo.
"""
import math, random, sys, statistics, itertools, csv, os, pickle
sys.dont_write_bytecode = True
from multiprocessing import Pool
SIMDIR = '/Users/juanb/Desktop/ElInstantedelHombreGris/v2/docs/specs/2026-11-10-moneda-anexos/simulador'
sys.path.insert(0, SIMDIR)
import sim
from sim import T, Y0, RHO, SIGV, ALPHA, M0, V0, TREND, clip, ramp, PMIN, PMAX
SIGARB = 0.002
BANDA = 0.03
OMEGA = 1.0

# --------------------------- escenarios ---------------------------
# fechas de inicio por evento; 'k' los espacia para que no se pisen
START = {'j': 1095, 'g': 1460, 'd': 1825, 'e2': 1460, 'e': 2555}
START_K = {'j': 365, 'g': 800, 'd': 1300, 'e2': 1800, 'e': 2900}

_ex = {}
def exog3(scn):
    if scn in _ex:
        return _ex[scn]
    on = {'k': {'j', 'g', 'd', 'e2', 'e'}, 'a': set()}.get(scn, {scn})
    st = START_K if scn == 'k' else START
    ys, vm, gr = [], [], []
    prev = 1.0
    for t in range(T):
        v = 1.0
        y = 1.0
        if 'e' in on:
            a = st['e']; b = a + 365; mid = (a + b) / 2.0
            if a <= t <= b:
                y *= 1 - 0.05 * ((t - a) / (mid - a) if t <= mid else (b - t) / (b - mid))
        if 'e2' in on:
            a = st['e2']
            # baja en 30 dias, sostenido 730 dias (dos anios), vuelve gradual en 180 dias
            y *= 1 - 0.10 * (ramp(t, a, a + 30) * (1 - ramp(t, a + 730, a + 910)))
        if 'd' in on and t >= st['d']:
            v *= 1.2
        if 'j' in on and t >= st['j']:
            v *= 1.1
        cur = 1 - 0.30 * ramp(t, st['g'], st['g'] + 90) if 'g' in on else 1.0
        gr.append(cur / prev); prev = cur
        ys.append(y); vm.append(v)
    jwin = (st['j'], st['j'] + 60) if 'j' in on else None
    _ex[scn] = (ys, vm, gr, jwin)
    return _ex[scn]

_nz = {}
def noise3(seed):
    if seed not in _nz:
        ra = random.Random(seed * 2 + 3)
        _nz[seed] = [ra.gauss(0, 1) for _ in range(T)]
    return _nz[seed]

# --------------------------- simulacion ---------------------------
def simulate3(var, scn, seed, lam_up=0.10, k=1.0, rho0=0.35, theta=0.05, tau=90, K0f=0.15, mora=True, noisy=True,
              lam_down=None, legacy=False, nscale=1.0):
    """var: 0 sin ancla, 1 canje estricto, 2 banda, 3 perdona oferta, 4 ingreso nominal."""
    ys, vm, gr, jwin = exog3(scn)
    eV = sim.noise(seed)[0]
    eA = noise3(seed)
    lam_dn = lam_up * k if lam_down is None else lam_down
    swap = var != 0
    L = (1 - rho0) * M0
    Res = rho0 * M0
    L0 = L
    kappa0 = L0 / Y0
    rmin = 0.6 * rho0
    K = K0f * L0
    H = 0.0
    P, x = 1.0, 0.0
    Yprev, gap_prev = Y0, 0.0
    Ps, Ys, Ybs, Ybts, rrs, Kl = [0.0] * T, [0.0] * T, [0.0] * T, [0.0] * T, [0.0] * T, [0.0] * T
    frozen_days = 0
    insolv_day = -1
    bank_day = -1
    res_j = 0.0
    err_id = 0.0
    for t in range(T):
        tr = TREND[t]
        Ybt = Y0 * tr
        Yb = Ybt * ys[t]
        if t > 0:
            Res *= (tr / TREND[t - 1]) * gr[t]
        if jwin and jwin[0] <= t < jwin[1]:
            if t == jwin[0]:
                res_j = Res
            Res -= 0.20 * res_j / 60.0
            if Res < 0:
                Res = 0.0
        # mora y capital (usa la brecha del dia anterior)
        frozen = False
        if mora and t > 0:
            delta = (0.01 + 1.4 * gap_prev) / 365.0
            loss = delta * L
            L -= loss
            marg = 0.02 / 365.0 * L          # margen: transferencia entre tenedores y entidad, neutra para M
            if loss > marg:
                H += loss - marg             # perdida neta no cubierta por el margen: dinero sin activo (hueco)
            K += marg - loss
            capK = K0f * L
            if K > capK:                      # capital sobre el objetivo se distribuye (gasto): neutro para M
                K = capK
            if K < 0:
                if insolv_day < 0:
                    insolv_day = t
                K = 0.0
        Ld = kappa0 * P * (Yb if legacy else Yprev)
        if t > 0:
            base = L * (1 - 1.0 / tau)
            dem = max(0.0, Ld - base)
            if swap:
                den = base + Res
                rr = Res / den if den > 0 else 0.0
                s = clip((rr - rmin) / (rho0 - rmin), 0.0, 1.0)
                dem *= s
                if mora and K < 0.05 * L:
                    dem = 0.0
                    frozen = True
            L = base + dem
        if frozen:
            frozen_days += 1
        g = max(0.0, 1 - L / Ld) if Ld > 0 else 0.0
        if g < 1e-12:
            g = 0.0
        Ycap = Yb * (1 - ALPHA * g)
        M = L + Res + H
        if t > 0 and noisy:
            x = RHO * x + SIGV * nscale * eV[t]
        V = V0 * vm[t] * math.exp(x)
        Pstar = M * V / Ycap
        Yd = M * V / P
        Y = Ycap if (legacy or Ycap < Yd) else Yd
        Ps[t], Ys[t], Ybs[t], Ybts[t] = P, Y, Yb, Ybt
        rrs[t] = Res / M if M > 0 else 0.0
        Kl[t] = K / L if L > 0 else 0.0
        if swap:
            Pn = P * (1 + SIGARB * nscale * eA[t]) if noisy else P
            if var == 1:
                dev = Pn - 1
            elif var == 2:
                a = Pn - 1
                dev = a - BANDA if a > BANDA else (a + BANDA if a < -BANDA else 0.0)
            elif var == 3:
                dev = Pn / ((Ybt / Yb) ** OMEGA) - 1
            else:
                dev = Pn * Y / Ybt - 1
            Res -= theta * dev * M
            if Res <= 0:
                Res = 0.0
                if bank_day < 0:
                    bank_day = t
        gap_prev = max(0.0, 1 - Y / Yb)
        Yprev = Y
        lam = lam_up if Pstar > P else lam_dn
        P = clip(P * (Pstar / P) ** lam, PMIN, PMAX)
    return {'P': Ps, 'Y': Ys, 'Yb': Ybs, 'Ybt': Ybts, 'rr': rrs, 'Kl': Kl, 'Pend': P, 'frozen': frozen_days,
            'insolv_day': insolv_day, 'bank_day': bank_day}

# --------------------------- metricas ---------------------------
def roll90(v):
    cs = [0.0]
    for a in v:
        cs.append(cs[-1] + a)
    return max((cs[i + 90] - cs[i]) / 90.0 for i in range(0, len(v) - 89))

def metrics3(r):
    P, Y, Yb, Ybt = r['P'], r['Y'], r['Yb'], r['Ybt']
    n = len(P)
    lt = [1 - Y[i] / Ybt[i] for i in range(n)]      # perdida contra tendencia (incluye la caida de oferta)
    gp = [max(0.0, 1 - Y[i] / Yb[i]) for i in range(n)]  # brecha contra potencial (lo que agrega la demanda/crédito)
    dv = [p - 1 for p in P]
    # tiempo de retorno: desde el pico de la media movil de 30 dias de la brecha hasta que baja de 2%
    cs = [0.0]
    for a in gp:
        cs.append(cs[-1] + a)
    ma = {t: (cs[t + 1] - cs[t - 29]) / 30.0 for t in range(29, n)}
    tp = max(ma, key=ma.get)
    if ma[tp] <= 0.02:
        ret, cens = 0, 0
    else:
        ret, cens = n - tp, 1
        for t in range(tp + 1, n):
            if ma[t] < 0.02:
                ret, cens = t - tp, 0
                break
    return {
        'loss_mean': 100.0 * sum(lt) / n, 'loss_max90': 100.0 * roll90(lt),
        'gap_mean': 100.0 * sum(gp) / n, 'gap_max90': 100.0 * roll90(gp),
        'dias_gap5': sum(1 for a in gp if a > 0.05),
        'maxdev': max(abs(a) for a in dv), 'rmsd': math.sqrt(sum(a * a for a in dv) / n),
        'infl10': r['Pend'] - 1, 'rr_min': min(r['rr']), 'frozen_pct': 100.0 * r['frozen'] / n,
        'insolv': 1 if r['insolv_day'] >= 0 else 0, 'bank': 1 if r['bank_day'] >= 0 else 0,
        'Kl_min': min(r['Kl']), 'ret': ret, 'cens': cens,
    }

KEYS = ['loss_mean', 'loss_max90', 'gap_mean', 'gap_max90', 'dias_gap5', 'maxdev', 'rmsd', 'infl10', 'rr_min',
        'frozen_pct', 'insolv', 'bank', 'Kl_min', 'ret', 'cens']

def run_config(cfg):
    ms = []
    kw = {a: cfg[a] for a in ('lam_up', 'k', 'rho0', 'theta', 'tau', 'K0f', 'mora', 'nscale')}
    for s in range(1, cfg['nseeds'] + 1):
        ms.append(metrics3(simulate3(cfg['var'], cfg['scn'], s, **kw)))
    out = dict(cfg)
    for key in KEYS:
        v = [m[key] for m in ms]
        out[key + '_mean'] = statistics.mean(v)
        out[key + '_p90'] = sorted(v)[int(0.9 * (len(v) - 1))]
    out['insolv_pct'] = 100.0 * out.pop('insolv_mean')
    out['bank_pct'] = 100.0 * out.pop('bank_mean')
    out['cens_pct'] = 100.0 * out.pop('cens_mean')
    out['ret_med'] = statistics.median(m['ret'] for m in ms)
    for key in ('insolv', 'bank', 'cens'):
        out.pop(key + '_p90')
    return out

def mk(var, scn, lam_up, k, rho0, K0f=0.15, mora=True, theta=0.05, tau=90, nseeds=30, nscale=1.0):
    return dict(var=var, scn=scn, lam_up=lam_up, k=k, rho0=rho0, theta=theta, tau=tau, K0f=K0f, mora=mora,
                nseeds=(1 if nscale == 0 else nseeds), nscale=nscale)

# --------------------------- controles ---------------------------
def controles():
    print('== Control (i): sin shocks ni ruido ==')
    for var in range(5):
        for rho0 in (0.35, 0.5):
            r = simulate3(var, 'a', 1, lam_up=0.10, k=0.05, rho0=rho0, noisy=False)
            m = metrics3(r)
            ydev = max(abs(r['Y'][i] / r['Yb'][i] - 1) for i in range(T))
            print('  V%d rho0=%.2f max|P-1|=%.1e max|Y/Ybar-1|=%.1e K/L ini=%.3f min=%.3f fin=%.3f insolv=%d frozen=%.1f%% rr_min=%.4f' % (
                var, rho0, m['maxdev'], ydev, r['Kl'][0], min(r['Kl']), r['Kl'][-1], m['insolv'], m['frozen_pct'], m['rr_min']))
    print('== Control (ii): V1, k=1, sin mora; sim2 vs sim3 "legacy" (Ld con potencial, Y=Ycap) vs sim3 completo; 30 semillas, medias ==')
    import sim2
    print('  esc  lam   | sim2: rms%  max%  perdida% | sim3-legacy: rms%  max%  perdida% | sim3 completo (Y=min, Ld con Y_{t-1}): rms% max% brecha%')
    for scn in ('a', 'e', 'd', 'g'):
        for lam in (0.02, 0.10):
            A, B, C = [], [], []
            for s in range(1, 31):
                r2 = sim2.simulate2(3, scn, s, lam=lam, rho0=0.35, theta=0.05, tau=90)
                P = r2['P']
                A.append((100 * math.sqrt(sum((p - 1) ** 2 for p in P) / T), 100 * max(abs(p - 1) for p in P),
                          100 * sum(r2['loss']) / T))
                m = metrics3(simulate3(1, scn, s, lam_up=lam, k=1.0, rho0=0.35, mora=False, legacy=True))
                B.append((100 * m['rmsd'], 100 * m['maxdev'], m['gap_mean']))
                m = metrics3(simulate3(1, scn, s, lam_up=lam, k=1.0, rho0=0.35, mora=False))
                C.append((100 * m['rmsd'], 100 * m['maxdev'], m['gap_mean']))
            a, b, c = [[statistics.mean(x) for x in zip(*Z)] for Z in (A, B, C)]
            print('  %-3s %.2f   | %5.2f %5.1f %6.3f | %5.2f %5.1f %6.3f | %5.2f %5.1f %6.3f' % ((scn, lam) + tuple(a) + tuple(b) + tuple(c)))
    print('== Control (iii): V0 (k=.05, lam_up=.10, rho0=.35); 30 semillas; "a" = solo ruido de referencia ==')
    for scn in ('a', 'e2'):
        for mora in (False, True):
            ms = [metrics3(simulate3(0, scn, s, lam_up=0.10, k=0.05, rho0=0.35, mora=mora)) for s in range(1, 31)]
            print('  V0 %-3s mora=%-5s: infl10=%6.3f maxP-1=%5.3f | perdida_vs_tend media=%5.2f%% max90=%5.2f%% | brecha media=%5.2f%% max90=%5.2f%% dias>5%%=%4.0f | insolv=%3.0f%%' % (
                scn, mora, statistics.mean(m['infl10'] for m in ms), statistics.mean(m['maxdev'] for m in ms),
                statistics.mean(m['loss_mean'] for m in ms), statistics.mean(m['loss_max90'] for m in ms),
                statistics.mean(m['gap_mean'] for m in ms), statistics.mean(m['gap_max90'] for m in ms),
                statistics.mean(m['dias_gap5'] for m in ms), 100 * statistics.mean(m['insolv'] for m in ms)))
    print('== Control (iv): reproducibilidad ==')
    a1 = simulate3(1, 'k', 7, k=0.05)['P']; _nz.clear(); sim._noise_cache.clear()
    a2 = simulate3(1, 'k', 7, k=0.05)['P']; a3 = simulate3(1, 'k', 8, k=0.05)['P']
    print('  misma semilla identica:', a1 == a2, '| otra difiere:', a1 != a3)

# --------------------------- grilla ---------------------------
SCNS = ('a', 'e', 'e2', 'd', 'j', 'g', 'k')

def grid(nseeds):
    cfgs = []
    for var, scn, lam, k, rho0 in itertools.product(range(5), SCNS, (0.02, 0.10), (1.0, 0.2, 0.05), (0.35, 0.50)):
        cfgs.append(mk(var, scn, lam, k, rho0, nseeds=nseeds))
        cfgs.append(mk(var, scn, lam, k, rho0, mora=False, nseeds=nseeds))
    for K0f, scn, lam, k, rho0 in itertools.product((0.10, 0.20, 0.30), SCNS, (0.02, 0.10), (1.0, 0.2, 0.05), (0.35, 0.50)):
        cfgs.append(mk(1, scn, lam, k, rho0, K0f=K0f, nseeds=nseeds))
    for var, scn, lam, k, rho0 in itertools.product((2, 3, 4), ('e2', 'k'), (0.02, 0.10), (0.05,), (0.35, 0.50)):
        for K0f in (0.10, 0.20, 0.30):
            cfgs.append(mk(var, scn, lam, k, rho0, K0f=K0f, nseeds=nseeds))
    # sensibilidad al ruido de base: 0 (solo el shock, determinista) y 0,3 (ruido reducido)
    for ns in (0.0, 0.3):
        for var, scn, lam, k, rho0 in itertools.product(range(5), SCNS, (0.02, 0.10), (1.0, 0.2, 0.05), (0.35, 0.50)):
            cfgs.append(mk(var, scn, lam, k, rho0, nseeds=nseeds, nscale=ns))
            cfgs.append(mk(var, scn, lam, k, rho0, mora=False, nseeds=nseeds, nscale=ns))
        for K0f, scn, lam, k, rho0 in itertools.product((0.10, 0.20, 0.30), SCNS, (0.02, 0.10), (1.0, 0.2, 0.05), (0.35, 0.50)):
            cfgs.append(mk(1, scn, lam, k, rho0, K0f=K0f, nseeds=nseeds, nscale=ns))
    # regla recomendada (V4) con capital mayor, para la banda de resultados
    for ns in (0.0, 0.3, 1.0):
        for var, K0f, scn, lam, k, rho0 in itertools.product((4,), (0.20, 0.30), SCNS, (0.02, 0.10), (1.0, 0.2, 0.05), (0.35, 0.50)):
            cfgs.append(mk(var, scn, lam, k, rho0, K0f=K0f, nseeds=nseeds, nscale=ns))
    seen, uniq = set(), []
    for c in cfgs:
        key = tuple(sorted(c.items()))
        if key not in seen:
            seen.add(key); uniq.append(c)
    cfgs = uniq
    with Pool() as p:
        res = p.map(run_config, cfgs, chunksize=4)
    here = os.path.dirname(os.path.abspath(__file__))
    cols = sorted({a for r in res for a in r})
    with open(os.path.join(here, 'resultados3.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols, restval='')
        w.writeheader()
        for r in res:
            w.writerow({a: (round(v, 6) if isinstance(v, float) else v) for a, v in r.items()})
    pickle.dump(res, open(os.path.join(here, 'grid3.pkl'), 'wb'))
    print(len(res), 'configuraciones;', sum(r['nseeds'] for r in res), 'corridas (30 semillas salvo ruido 0: 1)')

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'controles'
    if cmd == 'controles':
        controles()
    elif cmd == 'grid':
        grid(int(sys.argv[2]) if len(sys.argv) > 2 else 30)
