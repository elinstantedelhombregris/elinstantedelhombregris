#!/usr/bin/env python3
"""Simulacion de la 'vara' (unidad de cuenta = fraccion fija del gasto nominal por persona).
Modelo agregado, dias, T=3650. Vectorizado sobre configuraciones x semillas. Requiere numpy.
Uso: python3 sim_vara.py            (corre todo y escribe resultados_vara.csv)
"""
import numpy as np, csv, sys, os, time, itertools, json
from multiprocessing import Pool

T = 3650; H = 600            # H = dias de pre-historia (para rezagos)
MU = 1.25
GA = np.log(1.015) / 365     # crecimiento log diario de A
LAM_UP = 0.02; W_UP = 0.005
NSEED = 20
BASE_SEED = 20241110
HERE = os.path.dirname(os.path.abspath(__file__))

def ramp(t, t0, t1):
    return np.clip((t - t0) / (t1 - t0), 0.0, 1.0)

def shock_shape(t, t0):
    """1 en reposo; baja a 0 entre t0 y t0+30, sigue 1 hasta t0+30+365, vuelve en 180 dias.
    devuelve 'profundidad' en [0,1]."""
    return ramp(t, t0, t0 + 30) - ramp(t, t0 + 395, t0 + 575)

def scenario(name):
    t = np.arange(-H, T).astype(float)
    sc = dict(name=name, win0=0)
    rate = np.full(T + H, np.log(1.02) / 30)
    Vfac = np.ones(T + H); Afac = np.ones(T + H); b = np.zeros(T + H); mu = np.full(T + H, MU)
    Mmul = np.ones(T + H)
    zero = name.endswith('z')            # variante 'z': sin emision de fondo (M constante)
    if zero:
        name = name[:-1]; rate = np.zeros(T + H)
    if name in ('E1', 'E8'):
        rate = np.where(t < 730, np.log(1.03) / 30, 0.0)
    if name == 'E2':
        Vfac *= 1 - 0.15 * shock_shape(t, 1000)
    if name == 'E3':
        Afac *= 1 - 0.06 * shock_shape(t, 1000)
    if name == 'E4':
        Mmul = 1 + 0.2 * ramp(t, 1000, 1030)
    if name == 'E5':
        Vfac = 1 + 0.2 * ramp(t, 1000, 1180) - 0.3 * ramp(t, 1500, 1560) + 0.1 * ramp(t, 1925, 2105)
    if name == 'E6':
        b = np.where(t >= 0, 0.03 * t / 365, 0.0)
    if name == 'E7p':
        b = np.where(t >= 1000, 0.02, 0.0)
    if name == 'E7m':
        b = np.where(t >= 1000, -0.02, 0.0)
    if name == 'E8':
        Vfac *= 1 - 0.15 * shock_shape(t, 1500)
        Afac *= 1 - 0.06 * shock_shape(t, 2500)
    if name.startswith('CYC'):      # adversa: ciclo de velocidad +-10% con periodo dado, desde dia 1000
        per = float(name[3:])
        Vfac = np.where(t >= 1000, 1 + 0.10 * np.sin(2 * np.pi * (t - 1000) / per), 1.0)
        sc['win0'] = 1000
    if name == 'MU10':              # adversa: shock de margen +10% permanente (no es shock de demanda)
        mu = MU * (1 + 0.10 * ramp(t, 1000, 1030))
    logM = np.cumsum(rate); logM -= logM[H]
    M = np.exp(logM) * Mmul
    A = np.exp(GA * t) * Afac
    sc.update(M=M, Vfac=Vfac, A=A, b=b, mu=mu)
    return sc

_noise_cache = {}
def noise(S, base_seed=BASE_SEED):
    key = (S, base_seed)
    if key in _noise_cache: return _noise_cache[key]
    X = np.zeros((S, T + H)); Z = np.zeros((S, T + H))
    for j in range(S):
        rng = np.random.default_rng([base_seed, j])
        eps = rng.standard_normal(T)
        x = 0.0
        for tt in range(T):
            x = 0.95 * x + 0.003 * eps[tt]
            X[j, H + tt] = x
        Z[j] = rng.standard_normal(T + H)
    _noise_cache[key] = (X, Z)
    return X, Z

REGA = {'nominal': 1.0, 'R1': 0.0, 'R2': 1.0, 'R3a50': 0.5, 'R3a75': 0.75}
def cfg(reg, phi, k, **kw):
    c = dict(reg=reg, a=REGA[reg], phi=(0.0 if reg == 'nominal' else phi), k=k, L=30, d=30, s=28,
             sig=0.005, q=0, g=0, claim=1.0)
    c.update(kw)
    return c

def run_batch(scn, cfgs, nseeds=NSEED, quiet=False, base_seed=BASE_SEED, return_series=False):
    S = nseeds; C = len(cfgs); B = C * S
    X, Z = noise(S, base_seed)
    if quiet: X = np.zeros_like(X); Z = np.zeros_like(Z)
    N = scn['M'][None, :] * scn['Vfac'][None, :] * np.exp(X)          # (S, T+H)
    cs = np.concatenate([np.zeros((S, 1)), np.cumsum(N, axis=1)], axis=1)
    idx = np.arange(H, H + T)
    Nobs_list = []; Nobs0 = []
    for c in cfgs:
        d, s = c['d'], c['s']; sig = 0.0 if quiet else c['sig']
        mean = (cs[:, idx - d + 1] - cs[:, idx - d - s + 1]) / s
        Nobs_list.append((1 + scn['b'][idx])[None, :] * (1 + sig * Z[:, idx]) * mean)
        Nobs0.append((cs[:, H - d + 1] - cs[:, H - d - s + 1]) / s)
    NobsT = np.concatenate(Nobs_list, axis=0).T.copy()               # (T, B)
    Nobs0 = np.concatenate(Nobs0)                                    # (B,)
    NT = np.tile(N, (C, 1)).T.copy()                                  # (T+H, B)
    rep = lambda key: np.repeat(np.array([c[key] for c in cfgs], float), S)
    a, phi, k, L, claim = rep('a'), rep('phi'), rep('k'), rep('L').astype(int), rep('claim')
    q = rep('q') > 0; grad = rep('g') > 0
    A = scn['A']; mu = scn['mu']
    ar = np.arange(B)
    Phist = np.empty((T + H, B))
    Phist[:H] = (NT[:H] / A[:H, None])
    Wn = NobsT[0] / mu[H]
    w = (A[H] ** (1 - a)) / mu[H]
    Pprev = Phist[H - 1].copy()
    Warr = np.empty((T, B)); Wiarr = np.empty((T, B)); Wnarr = np.empty((T, B))
    Parr = np.empty((T, B)); Earr = np.empty((T, B)); Plagarr = np.empty((T, B))
    lam_q = np.where(True, 0.0, 0.0)
    for t in range(T):
        i = t + H
        Nt = NT[i]; At = A[i]; mut = mu[i]
        Wstar = claim * Nt / mut
        lam = np.where(Wstar > Wn, LAM_UP, LAM_UP * k)
        if q.any():
            lam_eff = 1 - (1 - lam) ** 90
            lam = np.where(q, np.where(t % 90 == 0 and t > 0, lam_eff, 0.0), lam)
        Wn = Wn + lam * (Wstar - Wn)
        wt = claim * (At ** (1 - a)) / mut
        lw = np.where(wt > w, W_UP, W_UP * k)
        w = w + lw * (wt - w)
        Plag = Phist[i - L, ar]
        Idx = NobsT[t] ** a * Plag ** (1 - a)
        Wi = w * Idx
        W = phi * Wi + (1 - phi) * Wn
        Ptar = np.maximum(mut * W / At, Nt / At)
        P = np.where(grad, Pprev + 0.1 * (Ptar - Pprev), Ptar)
        Pprev = P
        Phist[i] = P
        Y = np.minimum(Nt / P, At)
        Warr[t] = W; Wiarr[t] = Wi; Wnarr[t] = Wn; Parr[t] = P; Earr[t] = Y / At; Plagarr[t] = Plag
    m = metrics(scn, Warr, Wiarr, Wnarr, Parr, Earr, Plagarr, NobsT, Nobs0, Phist, L, phi, S, C)
    if return_series:
        m['_series'] = dict(W=Warr, P=Parr, E=Earr)
    return m

def autocorr1(x):
    x = np.asarray(x); 
    if x.std() < 1e-9: return np.nan
    return np.corrcoef(x[:-1], x[1:])[0, 1]

def metrics(scn, W, Wi, Wn, P, E, Plag, Nobs, Nobs0, Phist, L, phi, S, C):
    B = W.shape[1]; w0 = scn['win0']; A = scn['A'][H:]; mu = scn['mu'][H:]
    u = 1 - E
    out = {}
    out['u_mean'] = u[w0:].mean(0) * 100
    cs = np.concatenate([np.zeros((1, B)), np.cumsum(u, axis=0)], axis=0)
    r = (cs[90:] - cs[:-90]) / 90
    out['u_max90'] = r[w0:].max(0) * 100
    out['u_sd'] = u[w0:].std(0) * 100
    out['loss'] = u[w0:].sum(0) / 365 * 100
    out['u_1000_1365'] = u[1000:1365].mean(0) * 100
    out['u_last365'] = u[-365:].mean(0) * 100
    out['drag_u'] = u[731:1101].mean(0) * 100
    mi = np.arange(0, T, 30)
    Pm = P[mi]; pi = Pm[1:] / Pm[:-1] - 1                              # 121 meses, mes j en dia 30j
    out['pi_mean'] = pi[max(0, w0 // 30):].mean(0) * 100
    out['pi_ac1'] = np.array([autocorr1(pi[:, b]) for b in range(B)])
    out['drag_pi'] = pi[25:37].mean(0) * 100                            # meses 26..37 (dias 780..1110)
    # meses tras el dia 730 hasta que la media movil de 3 meses de la inflacion mensual baja de 0,5% (97 = nunca)
    pi3 = (pi[2:] + pi[1:-1] + pi[:-2]) / 3                              # pi3[j-3] = media de meses j-2..j
    ok = pi3[22:] < 0.005                                                # j >= 25
    first = np.where(ok.any(0), np.argmax(ok, axis=0) + 1, 97)
    out['mdis'] = first.astype(float)
    rw = W / P
    out['rw_min'] = rw[w0:].min(0) / (1 / MU)
    dev = rw / (A / mu)[:, None]
    out['rw_dev_min'] = dev[w0:].min(0)
    out['rw_dev_mean'] = dev[w0:].mean(0)
    out['rw_dev_last365'] = dev[-365:].mean(0)
    out['rw_below5_days'] = (dev[w0:] < 0.95).sum(0).astype(float)
    lw = np.log(W[mi]); dl = np.diff(lw, axis=0)
    out['wvol'] = dl[max(0, w0 // 30):].std(0) * 100
    WE = W * E
    base0 = WE[0]
    Plag0 = Phist[H - L, np.arange(B)]
    forms = {'nom': base0 / WE,
             'px': (Plag / Plag0) * base0 / WE,
             'g': (Nobs / Nobs0) * base0 / WE}
    for f, c in forms.items():
        out['cmax_' + f] = c[w0:].max(0)
        mora = 0.02 + 0.5 * np.maximum(0, c - 1.1)
        out['mora_' + f] = mora[w0:].mean(0) * 100
        out['moraexc_' + f] = (mora[w0:] - 0.02).sum(0) / 365 * 100
    P0 = P[0]
    sv = {'nom': P0 / P, 'px': (Plag / Plag0) * P0 / P, 'g': (Nobs / Nobs0) * P0 / P}
    for f, v in sv.items():
        out['sav_fin_' + f] = v[-30:].mean(0)
        out['sav_dd_' + f] = ((v[w0:] / np.maximum.accumulate(v[w0:], axis=0)) - 1).min(0) * 100
        out['sav_min_' + f] = v[w0:].min(0)
    with np.errstate(invalid='ignore', divide='ignore'):
        rel = Wi / Wn
    mixed = (phi > 0) & (phi < 1)
    for nm, fn in (('rel_mean', lambda x: x.mean(0)), ('rel_min', lambda x: x.min(0)), ('rel_max', lambda x: x.max(0))):
        v = fn(rel[w0:]); v = np.where(mixed, v, np.nan); out[nm] = v
    out['rwb_1000'] = (WE / P)[1000:1365].sum(0)
    out['wb_1000'] = WE[1000:1365].sum(0)
    out['rwb_all'] = (WE / P).sum(0)
    out['w_last_over_ref'] = W[-1] / (Nobs[-30:].mean(0))               # info
    # a (S x C) layout -> reshape a medias/sd por configuracion
    return out

SD_KEYS = ('u_mean', 'u_max90', 'loss', 'pi_mean')

def aggregate(out, cfgs, S):
    rows = []
    for ci, c in enumerate(cfgs):
        row = {}
        for kk, v in out.items():
            if kk.startswith('_'): continue
            seg = v[ci * S:(ci + 1) * S]
            with np.errstate(all='ignore'):
                row[kk] = float(np.nanmean(seg)) if np.isfinite(seg).any() else float('nan')
            if kk in SD_KEYS: row[kk + '_sd'] = float(np.nanstd(seg))
        rows.append(row)
    return rows

SCN_MAIN = ['E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7p', 'E7m', 'E8']

def grid_cfgs():
    cs = []
    for k in (1.0, 0.1, 0.02):
        cs.append(cfg('nominal', 0.0, k))
        for reg in ('R1', 'R2', 'R3a50', 'R3a75'):
            for phi in (0.2, 0.5, 0.8, 1.0):
                cs.append(cfg(reg, phi, k))
    return cs

def tasks():
    ts = []
    for s in SCN_MAIN:
        ts.append(('grid', s, grid_cfgs(), False))
    ts.append(('control_E0_quiet', 'E0', grid_cfgs(), True))
    for s in ('E0z', 'E2z', 'E3z', 'E5z', 'E6z', 'E7pz', 'E7mz'): ts.append(('grid_M0', s, grid_cfgs(), False))
    # L = 60
    cs = [cfg(r, p, k, L=60) for r in ('R1', 'R3a50') for p in (0.5, 1.0) for k in (0.1,)]
    for s in SCN_MAIN: ts.append(('L60', s, cs, False))
    # paritaria trimestral (parte nominal ajusta cada 90 dias)
    cs = []
    for k in (1.0, 0.1, 0.02):
        cs.append(cfg('nominal', 0, k, q=1))
        for r in ('R1', 'R2', 'R3a50'):
            cs.append(cfg(r, 0.5, k, q=1))
    for s in ('E1', 'E2', 'E3', 'E5'): ts.append(('trimestral', s, cs, False))
    # precio gradual
    cs = [cfg('nominal', 0, k, g=1) for k in (1.0, 0.1, 0.02)]
    for r in ('R1', 'R2', 'R3a50'):
        for p in (0.5, 1.0): cs.append(cfg(r, p, 0.1, g=1))
    for s in SCN_MAIN: ts.append(('precio_gradual', s, cs, False))
    # sensibilidad R2
    cs = [cfg('R2', 1.0, 0.1, d=d, s=s, sig=sg) for d in (7, 30, 60) for s in (7, 28, 91) for sg in (0.0, 0.005, 0.02)]
    for s in ('E1', 'E2', 'E5', 'E2z'): ts.append(('sens_R2', s, cs, False))
    # barrido de rezago
    cs = [cfg('R2', 1.0, 0.1, d=d, s=28) for d in (0, 7, 15, 30, 60, 90, 120, 180, 270)]
    cs += [cfg('R2', 1.0, 0.1, d=30, s=s) for s in (7, 91, 182, 365)]
    cs += [cfg('nominal', 0, k) for k in (1.0, 0.1, 0.02)]
    for s in ('E2', 'E5', 'E3', 'E2z', 'E5z', 'E0z'): ts.append(('barrido_rezago', s, cs, False))
    # reclamo de salario real 3% sobre equilibrio (mecanismo de arrastre)
    cs = []
    for k in (1.0, 0.1):
        cs.append(cfg('nominal', 0, k, claim=1.03))
        for r in ('R1', 'R2', 'R3a50'): cs.append(cfg(r, 1.0, k, claim=1.03))
    for s in ('E0', 'E1', 'E3'): ts.append(('reclamo3', s, cs, False))
    # adversas
    for per in (45, 90, 180, 360):
        cs = [cfg('nominal', 0, k) for k in (1.0, 0.1, 0.02)]
        cs += [cfg('R1', 1.0, 0.1), cfg('R2', 1.0, 0.1), cfg('R3a50', 1.0, 0.1),
               cfg('R2', 1.0, 0.1, d=7, s=7), cfg('R2', 1.0, 0.1, d=60, s=91), cfg('R2', 0.5, 0.1)]
        ts.append(('adv_ciclo', 'CYC%d' % per, cs, False))
    cs = [cfg('nominal', 0, k) for k in (1.0, 0.1, 0.02)]
    cs += [cfg('R1', 1.0, k) for k in (1.0, 0.1)] + [cfg('R2', 1.0, k) for k in (1.0, 0.1, 0.02)] + [cfg('R3a50', 1.0, 0.1)]
    ts.append(('adv_margen', 'MU10', cs, False))
    return ts

def do_task(tk):
    grp, sname, cfgs, quiet = tk
    scn = scenario(sname)
    t0 = time.time()
    out = run_batch(scn, cfgs, quiet=quiet)
    rows = aggregate(out, cfgs, NSEED)
    res = []
    for c, r in zip(cfgs, rows):
        d = dict(group=grp, scn=sname, reg=c['reg'], a=c['a'], phi=c['phi'], k=c['k'], L=c['L'], d=c['d'], s=c['s'],
                 sig=(0.0 if quiet else c['sig']), q=c['q'], g=c['g'], claim=c['claim'], nseeds=NSEED)
        d.update(r); res.append(d)
    print('hecho', grp, sname, len(cfgs), '%.1fs' % (time.time() - t0), flush=True)
    return res

def reproducibility():
    scn = scenario('E2')
    cs = [cfg('R2', 0.5, 0.1), cfg('nominal', 0, 0.02)]
    o1 = run_batch(scn, cs); o2 = run_batch(scn, cs); o3 = run_batch(scn, cs, base_seed=BASE_SEED + 1)
    same = all(np.array_equal(o1[k], o2[k], equal_nan=True) for k in o1 if not k.startswith('_'))
    diff = not np.array_equal(o1['u_mean'], o3['u_mean'])
    return same, diff

if __name__ == '__main__':
    t0 = time.time()
    ts = tasks()
    with Pool(min(10, os.cpu_count() or 4)) as pool:
        results = pool.map(do_task, ts, chunksize=1)
    rows = [r for rs in results for r in rs]
    keys = []
    for r in rows:
        for kk in r:
            if kk not in keys: keys.append(kk)
    with open(os.path.join(HERE, 'resultados_vara.csv'), 'w', newline='') as f:
        wr = csv.DictWriter(f, fieldnames=keys); wr.writeheader()
        for r in rows: wr.writerow({kk: ('%.6g' % r[kk] if isinstance(r.get(kk), float) else r.get(kk, '')) for kk in keys})
    same, diff = reproducibility()
    print('reproducible (misma semilla identica):', same, '| semilla distinta distinta:', diff)
    print('filas', len(rows), 'total %.0fs' % (time.time() - t0))
