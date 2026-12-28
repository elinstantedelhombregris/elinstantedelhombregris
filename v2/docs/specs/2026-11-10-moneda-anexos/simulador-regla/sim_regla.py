#!/usr/bin/env python3
"""Simulación de la regla de gasto nominal (meta de NIVEL) vs otras anclas.
Mensual, T=180. Vectorizado sobre semillas x theta x c0. Reproducible (BASE_SEED).
Uso: python3 sim_regla.py            -> corre todo, escribe resultados_regla.csv, imprime tablas
"""
import numpy as np, csv, os, sys, time, itertools

HERE = os.path.dirname(os.path.abspath(__file__))
T = 180; OFF = 36
GA = np.log(1.0012)            # crecimiento mensual de la productividad
M_IMP = 0.25; MU = 1.2; KAPPA = 0.05; RHO = 0.8; SD_ETA = 0.015; SD_REV = 0.02
V_LEVEL0 = 5.0                 # velocidad anual inicial (M/PBI ~ 20%)
PI_LO, PI_HI = 0.004, 0.025
ALPHA = -np.log(0.70) / (PI_HI - PI_LO)   # 2,5% -> 0,4% mensual baja V 30%
SEEDS = 30; BASE_SEED = 20261110
THETAS = [0.3, 0.6, 0.9]; C0S = [0.2, 0.5, 0.8]
REGS = ['G1', 'G2', 'G3', 'G4', 'G5', 'G6']
B0 = 0.5                       # deuda/PBI inicial (supuesto)
BAND = 0.03
PSI = 0.10                     # velocidad de ajuste de la velocidad hacia su nivel objetivo (supuesto agregado)

# ---------- ruido común (mismas semillas en todos los regímenes/escenarios) ----------
_rng = np.random.default_rng(BASE_SEED)
Z_ETA = _rng.standard_normal((SEEDS, T))
Z_M = _rng.standard_normal((SEEDS, T))
Z_R = _rng.standard_normal((SEEDS, T))

def senda_growth():
    g = 0.36 - 0.31 * np.minimum(np.arange(T), 60) / 60.0
    return np.log1p(g) / 12                          # baja lineal mensual 36% -> 5% (mes 60), luego 5%

# ---------- escenarios ----------
def scenario(name):
    sc = dict(q=np.zeros(T), vaut=np.zeros(T), ps=np.zeros(T), dfc=np.zeros(T),
              bias=np.zeros(T), d=None, sigma=None)
    def add_q(t0, size):
        L = np.log1p(size); sc['q'][t0:] += L / 2; sc['q'][t0 + 1:] += L / 2
    def vdrop(t0, size, dur): sc['vaut'][t0:t0 + dur] += np.log(1 - size)
    def vpanic(t0):
        L = np.log(0.88); p = np.zeros(T)
        p[t0] = L / 2; p[t0 + 1:t0 + 13] = L
        for j in range(6):
            p[t0 + 13 + j] = L * (1 - (j + 1) / 6)
        sc['vaut'] += p
    def ps(t0, size, dur): sc['ps'][t0:t0 + dur] += np.log(1 - size)
    def dfc(t0, size, dur): sc['dfc'][t0:t0 + dur] = size
    for p in name.split('+'):
        if p == 'S0': pass
        elif p == 'S1': add_q(24, 0.25)
        elif p == 'S2': add_q(24, 0.30); vdrop(24, 0.08, 12); ps(24, 0.03, 12)
        elif p == 'S3': ps(36, 0.05, 12)
        elif p == 'S4': vpanic(36)
        elif p == 'S5': dfc(30, 0.02, 36)
        elif p == 'S5b': dfc(30, 0.02, T)          # déficit 2% permanente
        elif p == 'S5c': dfc(30, 0.05, 36)         # déficit 5% por 36 meses
        elif p == 'S5d': dfc(30, 0.05, T)          # déficit 5% permanente
        elif p == 'S6': sc['d'] = 5; sc['sigma'] = 0.03
        elif p == 'S7': sc['bias'][24:] = np.log(0.97)
        elif p == 'S8': add_q(24, 0.25); ps(60, 0.05, 12); vpanic(96); dfc(30, 0.02, 36)
        else: raise ValueError(p)
    return sc

# ---------- simulación ----------
def simulate(reg, sc, theta, c0, seedidx, d=3, sigma=0.01, lam=0.25, phi=1.5,
             noise=1.0, rev=1.0, passthru=0.0, alpha=ALPHA, b0=B0, clause=True, psi=PSI, plag=0):
    theta = np.asarray(theta, float); c0 = np.asarray(c0, float); n = len(theta)
    if sc['d'] is not None: d = sc['d']
    if sc['sigma'] is not None: sigma = sc['sigma']
    s = senda_growth(); I0 = OFF
    logS = np.zeros(T + OFF)
    logS[:OFF - 1] = -(OFF - 1 - np.arange(OFF - 1)) * s[0]
    logS[OFF:] = np.cumsum(s)
    logA = GA * (np.arange(T + OFF) - (OFF - 1))
    pi0 = s[0] - GA
    v0 = np.log(V_LEVEL0) - alpha * pi0
    # ruido
    inn = SD_ETA * np.sqrt(1 - RHO ** 2) * noise
    eta_s = np.zeros((SEEDS, T)); prev = np.zeros(SEEDS)
    for t in range(T):
        prev = RHO * prev + inn * Z_ETA[:, t]; eta_s[:, t] = prev
    eta = eta_s[seedidx]; me = sigma * Z_M[seedidx]; rv = SD_REV * rev * Z_R[seedidx]
    # estado con prehistoria
    logN = np.zeros((n, T + OFF)); logN[:] = logS
    logM = logN - np.log(V_LEVEL0)
    logP = np.tile((np.arange(T + OFF) - (OFF - 1)) * pi0, (n, 1))
    nobs_p = logN.copy(); nobs_r = logN.copy()
    logW = np.zeros((n, T + OFF)); logW[:, OFF - 1] = (-np.log(MU) + M_IMP * pi0) / (1 - M_IMP)
    logY = np.zeros((n, T + OFF)); u_prev = np.zeros(n)
    c = c0.copy(); b = np.full(n, b0); vb = np.full(n, np.log(V_LEVEL0))
    q = sc['q']; shift = np.zeros(n)
    out = dict(u=np.zeros((n, T)), c=np.zeros((n, T)), dm=np.zeros((n, T)), b=np.zeros((n, T)),
               bites=np.zeros(n))
    for t in range(T):
        i = t + OFF; tau = i - d
        sen_t = s[t] - GA
        pi_past = (logP[:, i - 1] - logP[:, i - 7]) / 6
        cc = np.zeros(n) if reg == 'G5' else c
        pi_e = cc * sen_t + (1 - cc) * pi_past
        # --- política monetaria ---
        vbar = ((nobs_p[:, tau] - nobs_r[:, tau - 12]) - (logM[:, tau] - logM[:, tau - 12])) / 12
        if reg in ('G1', 'G6'):
            if reg == 'G6' and clause:
                q3 = q[t] - (q[t - 3] if t >= 3 else 0.0)
                if q3 > 0.10: shift = shift + M_IMP * (q[t] - (q[t - 1] if t >= 1 else 0.0))
            gap = logS[tau] + (shift if reg == 'G6' else 0.0) - nobs_p[:, tau]
            if reg == 'G6': corr = lam * np.sign(gap) * np.maximum(np.abs(gap) - BAND, 0)
            else: corr = lam * gap
            dm = s[t] - vbar + corr
        elif reg == 'G2':
            dev_rate = ((logS[tau] - logS[tau - 12]) - (nobs_p[:, tau] - nobs_r[:, tau - 12])) / 12
            dm = s[t] - vbar + lam * dev_rate
        elif reg == 'G3':
            pobs = (logP[:, i - 1 - plag] - logP[:, i - 4 - plag]) / 3
            dm = s[t] - vbar + phi * (sen_t - pobs)
        elif reg == 'G4':
            dm = np.full(n, s[t])
        elif reg == 'G5':
            Mp = np.exp(logM[:, i - 1]); Np = np.exp(logN[:, i - 1])
            Mn = Mp * 1.01 + sc['dfc'][t] * Np / 12
            dm = np.log(Mn / Mp)
        dm = np.clip(dm, -0.5, 0.5)
        logM[:, i] = logM[:, i - 1] + dm
        # --- velocidad y gasto ---
        vb = vb + psi * (v0 + alpha * np.clip(pi_e, -0.5, 0.5) - vb)
        logV = np.clip(vb + eta[:, t] + sc['vaut'][t], np.log(V_LEVEL0) - 3, np.log(V_LEVEL0) + 3)
        logN[:, i] = logM[:, i] + logV
        nobs_p[:, i] = logN[:, i] + sc['bias'][t] + me[:, t]
        nobs_r[:, i] = nobs_p[:, i] + rv[:, t]
        # --- salarios, precios, producto ---
        logYb = logA[i] + sc['ps'][t]
        raw = theta * pi_past + (1 - theta) * pi_e + KAPPA * (-u_prev) + passthru * GA
        out['bites'] += (raw < 0)
        logW[:, i] = logW[:, i - 1] + np.maximum(raw, 0)
        logPc = np.log(MU) + (1 - M_IMP) * (logW[:, i] - logA[i]) + M_IMP * (logP[:, i - 1] + q[t])
        dem = logN[:, i] - logYb
        logP[:, i] = np.maximum(logPc, dem)
        logY[:, i] = np.minimum(logN[:, i] - logP[:, i], logYb)
        u = 1 - np.exp(logY[:, i] - logYb)
        u_prev = u; out['u'][:, t] = u
        # --- credibilidad ---
        obs6 = (logP[:, i] - logP[:, i - 6]) / 6
        ann6 = (logS[i] - logS[i - 6]) / 6 - GA
        dv = np.abs(obs6 - ann6)
        if reg != 'G5':
            c = np.clip(c + 0.02 * (dv < 0.003) - 0.10 * (dv > 0.01), 0, 1)
        out['c'][:, t] = c; out['dm'][:, t] = dm
        # --- fisco ---
        if reg == 'G5':
            pass
        else:
            r = 0.04 + 0.10 * np.maximum(0, b - 0.5)   # 4% + 10 pp por unidad de B/Y sobre 0,5 (lectura en puntos; la literal da tasas de 100%)
            b = b * (1 + (r - 12 * GA) / 12) + sc['dfc'][t] / 12
        b = np.minimum(b, 50.0); out['b'][:, t] = b
    out.update(logS=logS[OFF:], logN=logN[:, OFF:], logP=logP[:, OFF - 1:], logW=logW[:, OFF - 1:],
               logA=logA[OFF:], logY=logY[:, OFF:], ps=sc['ps'], pre_lw=logW[:, OFF - 1] - logP[:, OFF - 1])
    return out

# ---------- métricas ----------
def metrics(o, reg, shape):
    n = o['u'].shape[0]; u = o['u']; M = {}
    cs = np.cumsum(np.pad(u, ((0, 0), (1, 0))), axis=1)
    r6 = (cs[:, 6:] - cs[:, :-6]) / 6
    M['u_medio'] = u.mean(1); M['u_medio_desinf'] = u[:, :72].mean(1); M['u_max6'] = r6.max(1)
    M['perd_brecha_tot'] = u.sum(1) / 12 * 100; M['perd_brecha_desinf'] = u[:, :72].sum(1) / 12 * 100
    ltr = 1 - np.exp(o['logY'] - o['logA'])          # respecto de la tendencia sin shocks
    M['perd_tend_tot'] = ltr.sum(1) / 12 * 100; M['perd_tend_desinf'] = ltr[:, :72].sum(1) / 12 * 100
    lp = o['logP']                                    # índice 0 = t=-1
    for k in range(1, 16):
        M['pi_y%d' % k] = np.exp(lp[:, 12 * k] - lp[:, 12 * (k - 1)]) - 1
    tr12 = np.exp(lp[:, 12:] - lp[:, :-12]) - 1       # t=11..T-1 -> índice
    # tr12[:,j] corresponde a t=j+11 (lp idx j+12 es t=j+11)
    ok = tr12 < 0.10
    first = np.where(ok.any(1), ok.argmax(1) + 12, 181)
    M['meses_inf10'] = first.astype(float); M['frac_nunca_inf10'] = (first == 181).astype(float)
    dev = o['logN'] - o['logS']
    M['dev_max'] = np.abs(dev).max(1); M['dev_med'] = np.abs(dev).mean(1)
    M['dev_sesgo_ult60'] = dev[:, 120:].mean(1)
    rw = o['logW'] - o['logP']                        # idx 0 = t=-1
    M['w_min'] = np.exp(rw[:, 1:].min(1) - rw[:, 0]); M['w_var72'] = np.exp(rw[:, 72] - rw[:, 1]) - 1
    M['cred_fin'] = o['c'][:, -1]
    M['vol_m'] = o['dm'].std(1); M['n_contraer'] = (o['dm'] < 0).sum(1).astype(float)
    M['b_fin'] = o['b'][:, -1]
    dflt = (o['b'] > 1.0).any(1) if reg != 'G5' else np.zeros(n, bool)
    M['frac_default'] = dflt.astype(float)
    md = np.where((o['b'] > 1.0).any(1), (o['b'] > 1.0).argmax(1) + 1, np.nan)
    M['mes_default'] = md if reg != 'G5' else np.full(n, np.nan)
    d60 = dev[:, 120:]
    sg = np.sign(d60); M['osc_cruces'] = (sg[:, 1:] != sg[:, :-1]).sum(1).astype(float)
    M['osc_amp'] = (d60.max(1) - d60.min(1)) / 2
    M['frac_diverge'] = (np.abs(dev).max(1) > 0.30).astype(float)
    M['bites_mean'] = o['bites']; M['frac_bites'] = (o['bites'] > 0).astype(float)
    M['pi_pico'] = np.max(np.exp(lp[:, 12:] - lp[:, :-12]) - 1, axis=1)
    return M

def run(reg, scen, thetas, c0s, d=3, sigma=0.01, lam=0.25, phi=1.5, **kw):
    sc = scenario(scen)
    ids = list(itertools.product(range(SEEDS), range(len(thetas)), range(len(c0s))))
    sidx = np.array([a for a, _, _ in ids]); th = np.array([thetas[b] for _, b, _ in ids])
    cc = np.array([c0s[c_] for _, _, c_ in ids])
    o = simulate(reg, sc, th, cc, sidx, d=d, sigma=sigma, lam=lam, phi=phi, **kw)
    M = metrics(o, reg, None)
    shp = (SEEDS, len(thetas), len(c0s))
    R = {k: v.reshape(shp) for k, v in M.items()}
    return R, o

def agg(v):
    v = np.asarray(v, float)
    return np.nan if np.all(np.isnan(v)) else np.nanmean(v, axis=0)

ROWS = []; MKEYS = None
def record(tag, reg, scen, thetas, c0s, d, sigma, lam, phi, R, extra=''):
    global MKEYS
    MKEYS = list(R.keys())
    for it, th in enumerate(thetas):
        for ic, c0 in enumerate(c0s):
            row = dict(tag=tag, regimen=reg, escenario=scen, theta=th, c0=c0, d=d, sigma_m=sigma,
                       lam=lam, phi=phi, extra=extra, semillas=SEEDS)
            for k, v in R.items(): row[k] = agg(v[:, it, ic])
            row['perd_tend_desinf_sd'] = float(np.std(R['perd_tend_desinf'][:, it, ic]))
            ROWS.append(row)
    return ROWS[-len(thetas) * len(c0s):]

def cell(reg, scen, th, c0, key, **kw):
    R, _ = run(reg, scen, [th], [c0], **kw)
    return float(agg(R[key][:, 0, 0]))

def main():
    t0 = time.time()
    print('ALPHA=%.2f; caida V 2,5%%->0,4%%: %.1f%%' % (ALPHA, 100 * (1 - np.exp(-ALPHA * (PI_HI - PI_LO)))))
    # ===== CONTROLES =====
    print('\n=== CONTROLES ===')
    R, _ = run('G1', 'S0', [0.0], [1.0], noise=0.0, rev=0.0, sigma=0.0)
    print('(i) G1 sin ruido, theta=0, c=1: u_max6=%.4f%% perd_brecha=%.4f dev_max=%.4f%% pi_y1=%.3f pi_y6=%.3f'
          % (100 * R['u_max6'].mean(), R['perd_brecha_tot'].mean(), 100 * R['dev_max'].mean(),
             R['pi_y1'].mean(), R['pi_y6'].mean()))
    for th in (0.3, 0.9):
        R, _ = run('G4', 'S0', [th], [0.5], noise=0.0, rev=0.0, sigma=0.0)
        print('(ii) G4 sin ruido theta=%.1f c0=.5: dev_med=%.1f%% dev_max=%.1f%% u_max6=%.1f%% perd_desinf=%.1f'
              % (th, 100 * R['dev_med'].mean(), 100 * R['dev_max'].mean(), 100 * R['u_max6'].mean(), R['perd_tend_desinf'].mean()))
    R, o = run('G4', 'S0', [0.6], [0.5])
    print('(ii) G4 con ruido theta=.6 c0=.5: dev_sesgo_ult60=%.1f%% u_med_desinf=%.1f%% perd_desinf=%.1f'
          % (100 * R['dev_sesgo_ult60'].mean(), 100 * R['u_medio_desinf'].mean(), R['perd_tend_desinf'].mean()))
    for sc_, d_ in (('S5', 0.02), ('S5c', 0.05), ('S5d', 0.05)):
        R, _ = run('G5', sc_, [0.6], [0.5])
        print('(iii) G5 %s: inflación anual y1..y8 = %s  (pico trailing %.0f%%)' % (
            sc_, ' '.join('%.0f%%' % (100 * R['pi_y%d' % k].mean()) for k in range(1, 9)), 100 * R['pi_pico'].mean()))
    R, _ = run('G5', 'S0', [0.6], [0.5])
    print('(iii-bis) G5 S0 (sin déficit): inflación y1..y8 = %s' % ' '.join('%.0f%%' % (100 * R['pi_y%d' % k].mean()) for k in range(1, 9)))
    print('(iv) theta=0,9 c0=0,2, S0: perd_tend_desinf (meses 1-72, %% de un año de producto)')
    for reg in REGS:
        R, _ = run(reg, 'S0', [0.9], [0.2])
        print('    %s perd_desinf=%.2f  u_max6=%.1f%%  pi_y6=%.1f%%  cred_fin=%.2f' % (
            reg, R['perd_tend_desinf'].mean(), 100 * R['u_max6'].mean(), 100 * R['pi_y6'].mean(), R['cred_fin'].mean()))
    A, _ = run('G1', 'S5', [0.6], [0.5]); B_, _ = run('G1', 'S5', [0.6], [0.5])
    A2 = run('G1', 'S5', [0.6], [0.5])[0]['u_medio']
    print('(v) reproducibilidad: idéntico=%s' % bool(np.array_equal(A['u_medio'], B_['u_medio'])))

    # ===== GRILLA =====
    print('\n=== GRILLA ===')
    SCEN = ['S%d' % k for k in range(9)]
    for reg in REGS:
        for scn in SCEN:
            R, _ = run(reg, scn, THETAS, C0S, d=3, sigma=0.01, lam=0.25, phi=1.5)
            record('grilla', reg, scn, THETAS, C0S, 3, 0.01, 0.25, 1.5, R)
    print('grilla hecha %.0fs' % (time.time() - t0))

    # ===== SENSIBILIDAD G1 =====
    for scn in ('S0', 'S1', 'S4'):
        for lam in (0.1, 0.25, 0.5):
            for d in (1, 3, 5):
                for sg in (0.0, 0.01, 0.03):
                    R, _ = run('G1', scn, [0.6], [0.5], d=d, sigma=sg, lam=lam)
                    record('sens_G1', 'G1', scn, [0.6], [0.5], d, sg, lam, 1.5, R)
    # ===== ESTABILIDAD (sin ruido, shock de velocidad S4) =====
    for lam in (0.0, 0.05, 0.1, 0.25, 0.5, 1.0, 2.0):
        for d in (1, 3, 5, 8, 12):
            for scn in ('S4',):
                R, _ = run('G1', scn, [0.6], [0.5], d=d, sigma=0.0, lam=lam, noise=0.0, rev=0.0)
                record('estab_G1_sinruido', 'G1', scn, [0.6], [0.5], d, 0.0, lam, 1.5, R)
    # ===== GRILLA SIN RUIDO (mecanismo puro: sin eta, sin ruido de medición ni revisión) =====
    for reg in REGS:
        for scn in ('S0', 'S1', 'S2', 'S3', 'S4', 'S7'):
            R, _ = run(reg, scn, THETAS, C0S, sigma=0.0, noise=0.0, rev=0.0)
            record('grilla_sinruido', reg, scn, THETAS, C0S, 3, 0.0, 0.25, 1.5, R)
    # ===== sensibilidad a psi (velocidad de remonetización) =====
    for reg in ('G1', 'G2', 'G3', 'G6'):
        for psi in (0.05, 0.1, 0.2):
            for scn in ('S0', 'S1'):
                R, _ = run(reg, scn, [0.6], [0.5], psi=psi)
                record('sens_psi', reg, scn, [0.6], [0.5], 3, 0.01, 0.25, 1.5, R, 'psi=%.2f' % psi)
    # ===== FISCAL =====
    for b0 in (0.5, 0.3):
        for scn in ('S5', 'S5b', 'S5c', 'S5d'):
            R, _ = run('G1', scn, [0.6], [0.5], b0=b0)
            record('fiscal', 'G1', scn, [0.6], [0.5], 3, 0.01, 0.25, 1.5, R, extra='b0=%.1f' % b0)
    # ===== ADVERSARIAS =====
    for reg in ('G1', 'G2', 'G3', 'G6'):
        for scn in ('S0', 'S1', 'S3'):
            R, _ = run(reg, scn, [0.6], [0.5], passthru=1.0)
            record('adv_A1_productividad_en_salarios', reg, scn, [0.6], [0.5], 3, 0.01, 0.25, 1.5, R, 'passthru=1')
        for scn in ('S0', 'S4'):
            R, _ = run(reg, scn, [0.6], [0.5], alpha=2 * ALPHA)
            record('adv_A2_alpha_doble', reg, scn, [0.6], [0.5], 3, 0.01, 0.25, 1.5, R, 'alpha x2')
        R, _ = run(reg, 'S1+S7', [0.9], [0.2], d=5, sigma=0.03)
        record('adv_A3_S1+S7_datos_malos', reg, 'S1+S7', [0.9], [0.2], 5, 0.03, 0.25, 1.5, R, 'theta.9 c0.2 d5 s3%')
    for reg in REGS:
        for th, c0_ in ((0.6, 0.8), (0.6, 0.2)):
            R, _ = run(reg, 'S0', [th], [c0_], psi=1.0)
            record('adv_A4_psi1_literal', reg, 'S0', [th], [c0_], 3, 0.01, 0.25, 1.5, R, 'psi=1 (velocidad sin rezago)')
    for scn in ('S0', 'S1', 'S4'):
        for pl in (0, 3):
            R, _ = run('G3', scn, [0.6], [0.5], plag=pl)
            record('adv_A5_G3_precios_con_rezago', 'G3', scn, [0.6], [0.5], 3, 0.01, 0.25, 1.5, R, 'plag=%d' % pl)
            R, _ = run('G3', scn, [0.6], [0.5], plag=pl, sigma=0.0, noise=0.0, rev=0.0)
            record('adv_A5_G3_precios_con_rezago_sinruido', 'G3', scn, [0.6], [0.5], 3, 0.0, 0.25, 1.5, R, 'plag=%d' % pl)
    for reg in REGS:
        for scn in ('S0', 'S1'):
            R, _ = run(reg, scn, THETAS, C0S, sigma=0.0, noise=0.0, rev=0.0, passthru=1.0)
            record('grilla_sinruido_passthru', reg, scn, THETAS, C0S, 3, 0.0, 0.25, 1.5, R, 'passthru=1')
    # ===== CSV =====
    keys = ['tag', 'regimen', 'escenario', 'theta', 'c0', 'd', 'sigma_m', 'lam', 'phi', 'extra', 'semillas'] + MKEYS + ['perd_tend_desinf_sd']
    with open(os.path.join(HERE, 'resultados_regla.csv'), 'w', newline='') as f:
        w = csv.DictWriter(f, fieldnames=keys); w.writeheader()
        for r in ROWS: w.writerow({k: (round(v, 5) if isinstance(v, float) else v) for k, v in r.items()})
    print('CSV filas: %d  (%.0fs)' % (len(ROWS), time.time() - t0))
    report()

def G(tag, reg=None, scen=None, th=None, c0=None, **kw):
    out = []
    for r in ROWS:
        if r['tag'] != tag: continue
        if reg and r['regimen'] != reg: continue
        if scen and r['escenario'] != scen: continue
        if th is not None and abs(r['theta'] - th) > 1e-9: continue
        if c0 is not None and abs(r['c0'] - c0) > 1e-9: continue
        if any(abs(r[k] - v) > 1e-9 for k, v in kw.items()): continue
        out.append(r)
    return out

def eta2b(rows, key, factors):
    y = np.array([r[key] for r in rows]); tot = ((y - y.mean()) ** 2).sum(); res = {}
    for fac in factors:
        lv = [r[fac] for r in rows]; ss = 0
        for L in set(lv):
            m_ = y[[x == L for x in lv]]; ss += len(m_) * (m_.mean() - y.mean()) ** 2
        res[fac] = round(ss / tot, 3) if tot > 0 else np.nan
    return res

def report():
    f = lambda x, n=1: ('%.' + str(n) + 'f') % x
    print('\n=== Q1: perd_tend_desinf (meses 1-72, %% de un año de producto) S0, filas theta, cols c0 ===')
    for reg in REGS:
        print(reg)
        for th in THETAS:
            print('  th=%.1f ' % th + ' | '.join('c0=%.1f: perd=%s umax6=%s%% u72=%s%% pi6=%s%% t10=%s' % (
                c0, f(G('grilla', reg, 'S0', th, c0)[0]['perd_tend_desinf']), f(100 * G('grilla', reg, 'S0', th, c0)[0]['u_max6']),
                f(100 * G('grilla', reg, 'S0', th, c0)[0]['u_medio_desinf']), f(100 * G('grilla', reg, 'S0', th, c0)[0]['pi_y6']),
                f(G('grilla', reg, 'S0', th, c0)[0]['meses_inf10'], 0)) for c0 in C0S))
    print('\n=== Q2/Q3: theta=.6,c0=.5 por escenario: perd_tot(tend) | perd_brecha_tot | u_max6 | pi_y(media 3..6)| dev_max ===')
    for scn in ['S%d' % k for k in range(9)]:
        print(scn)
        for reg in REGS:
            r = G('grilla', reg, scn, 0.6, 0.5)[0]
            pim = np.mean([r['pi_y%d' % k] for k in (3, 4, 5, 6)])
            print('   %s perd_tend_tot=%s perd_brecha_tot=%s u_max6=%s%% pico_pi=%s%% pi_y1..6=%s dev_max=%s%% w_min=%s ncontr=%s' % (
                reg, f(r['perd_tend_tot']), f(r['perd_brecha_tot']), f(100 * r['u_max6']), f(100 * r['pico'] if 'pico' in r else 100 * r['pi_pico'], 0),
                '/'.join(f(100 * r['pi_y%d' % k], 0) for k in range(1, 7)), f(100 * r['dev_max']), f(r['w_min'], 2), f(r['n_contraer'], 0)))
    print('\n=== Q2 S1,S2 detalle theta=.3/.6/.9 c0=.5: perd_brecha_tot y u_max6 ===')
    for scn in ('S1', 'S2'):
        for reg in ('G1', 'G2', 'G3', 'G6'):
            print(scn, reg, ' '.join('th%.1f:%s/%s%%' % (th, f(G('grilla', reg, scn, th, 0.5)[0]['perd_brecha_tot']),
                                     f(100 * G('grilla', reg, scn, th, 0.5)[0]['u_max6'])) for th in THETAS))
    print('\n=== Q4: G6 vs G1 (theta .6 c0 .5) ===')
    for scn in ('S0', 'S1', 'S2', 'S4', 'S8'):
        for reg in ('G1', 'G6'):
            r = G('grilla', reg, scn, 0.6, 0.5)[0]
            print(scn, reg, 'perd_brecha_tot=%s u_max6=%s%% pi_y1..6=%s dev_max=%s%% t10=%s osc_cruces=%s osc_amp=%s%%' % (
                f(r['perd_brecha_tot']), f(100 * r['u_max6']), '/'.join(f(100 * r['pi_y%d' % k], 0) for k in range(1, 7)),
                f(100 * r['dev_max']), f(r['meses_inf10'], 0), f(r['osc_cruces'], 0), f(100 * r['osc_amp'])))
    print('\n=== Q5 fiscal ===')
    for r in G('fiscal'):
        print(r['extra'], r['escenario'], 'b_fin=%s frac_default=%s mes_default=%s' % (f(r['b_fin'], 2), f(r['frac_default'], 2), f(r['mes_default'], 0)))
    for reg in ('G1', 'G3', 'G5'):
        r = G('grilla', reg, 'S5', 0.6, 0.5)[0]
        print('S5', reg, 'pi_y1..8=%s b_fin=%s perd_tot=%s' % ('/'.join(f(100 * r['pi_y%d' % k], 0) for k in range(1, 9)), f(r['b_fin'], 2), f(r['perd_tend_tot'])))
    print('\n=== Q6 medición G1 (theta .6 c0 .5): S0 vs S6 vs S7 ===')
    for scn in ('S0', 'S6', 'S7'):
        for reg in ('G1', 'G2', 'G3', 'G6'):
            r = G('grilla', reg, scn, 0.6, 0.5)[0]
            print(scn, reg, 'dev_med=%s%% dev_max=%s%% sesgo60=%s%% osc_cruces=%s osc_amp=%s%% vol_m=%s%% perd_brecha=%s u_max6=%s%% ncontr=%s' % (
                f(100 * r['dev_med']), f(100 * r['dev_max']), f(100 * r['dev_sesgo_ult60'], 2), f(r['osc_cruces'], 0), f(100 * r['osc_amp']),
                f(100 * r['vol_m'], 2), f(r['perd_brecha_tot']), f(100 * r['u_max6']), f(r['n_contraer'], 0)))
        r = G('grilla', 'G1', scn, 0.6, 0.5)[0]
        print('     pi_y1..8 G1:', '/'.join(f(100 * r['pi_y%d' % k], 1) for k in range(1, 9)))
    print('\n=== Q7 sens G1 ===')
    for scn in ('S0', 'S1', 'S4'):
        print(scn)
        for lam in (0.1, 0.25, 0.5):
            for d in (1, 3, 5):
                print('  lam=%.2f d=%d ' % (lam, d) + ' | '.join('s=%.0f%%: dmax=%s%% amp=%s%% cruc=%s vol=%s%% ncontr=%s perd=%s' % (
                    100 * sg, f(100 * G('sens_G1', 'G1', scn, lam=lam, d=d, sigma_m=sg)[0]['dev_max']),
                    f(100 * G('sens_G1', 'G1', scn, lam=lam, d=d, sigma_m=sg)[0]['osc_amp']),
                    f(G('sens_G1', 'G1', scn, lam=lam, d=d, sigma_m=sg)[0]['osc_cruces'], 0),
                    f(100 * G('sens_G1', 'G1', scn, lam=lam, d=d, sigma_m=sg)[0]['vol_m'], 2),
                    f(G('sens_G1', 'G1', scn, lam=lam, d=d, sigma_m=sg)[0]['n_contraer'], 0),
                    f(G('sens_G1', 'G1', scn, lam=lam, d=d, sigma_m=sg)[0]['perd_brecha_tot'])) for sg in (0.0, 0.01, 0.03)))
    print('\n=== estabilidad sin ruido, S4 (amp últimos 60m %, cruces, dev_max %) ===')
    for lam in (0.1, 0.25, 0.5, 1.0, 2.0):
        print('  lam=%.2f ' % lam + ' | '.join('d=%d: amp=%s cruc=%s dmax=%s div=%s' % (
            d, f(100 * G('estab_G1_sinruido', 'G1', 'S4', lam=lam, d=d)[0]['osc_amp'], 2), f(G('estab_G1_sinruido', 'G1', 'S4', lam=lam, d=d)[0]['osc_cruces'], 0),
            f(100 * G('estab_G1_sinruido', 'G1', 'S4', lam=lam, d=d)[0]['dev_max'], 1), f(G('estab_G1_sinruido', 'G1', 'S4', lam=lam, d=d)[0]['frac_diverge'], 1)) for d in (1, 3, 5, 8, 12)))
    print('\n=== SIN RUIDO: S0..S7 por régimen, theta=.6 c0=.5 y rangos (perd_brecha_tot | u_max6 | pi_y1..6 | dev_max) ===')
    for scn in ('S0', 'S1', 'S2', 'S3', 'S4', 'S7'):
        print(scn)
        for reg in REGS:
            r = G('grilla_sinruido', reg, scn, 0.6, 0.5)[0]
            print('   %s perd_tend_tot=%s perd_brecha=%s u_max6=%s%% pi_y1..6=%s dev_max=%s%% sesgo60=%s%% w_min=%s ncontr=%s cruc=%s amp=%s%%' % (
                reg, f(r['perd_tend_tot']), f(r['perd_brecha_tot']), f(100 * r['u_max6']), '/'.join(f(100 * r['pi_y%d' % k], 0) for k in range(1, 7)),
                f(100 * r['dev_max']), f(100 * r['dev_sesgo_ult60'], 1), f(r['w_min'], 2), f(r['n_contraer'], 0), f(r['osc_cruces'], 0), f(100 * r['osc_amp'], 1)))
    print('\n=== SIN RUIDO Q1 S0: perd_tend_desinf  (fila theta; columnas c0 .2/.5/.8) y u_max6 ===')
    for reg in REGS:
        print(reg, ' | '.join('th%.1f: %s' % (th, '/'.join('%s(%s%%)' % (f(G('grilla_sinruido', reg, 'S0', th, c0)[0]['perd_tend_desinf'], 2), f(100 * G('grilla_sinruido', reg, 'S0', th, c0)[0]['u_max6'])) for c0 in C0S)) for th in THETAS))
    print('\n=== psi ===')
    for r in G('sens_psi'):
        print(r['extra'], r['regimen'], r['escenario'], 'perd_brecha_tot=%s u_max6=%s%% dev_max=%s%% pi_y1..6=%s' % (f(r['perd_brecha_tot']), f(100 * r['u_max6']), f(100 * r['dev_max']), '/'.join(f(100 * r['pi_y%d' % k], 0) for k in range(1, 7))))
    print('\n=== A5 G3 con precios rezagados ===')
    for tg in ('adv_A5_G3_precios_con_rezago', 'adv_A5_G3_precios_con_rezago_sinruido'):
        for r in G(tg):
            print(tg[-8:], r['escenario'], r['extra'], 'perd_brecha_tot=%s u_max6=%s%% dev_max=%s%% pi_y1..6=%s vol=%s%%' % (f(r['perd_brecha_tot']), f(100 * r['u_max6']), f(100 * r['dev_max']), '/'.join(f(100 * r['pi_y%d' % k], 0) for k in range(1, 7)), f(100 * r['vol_m'], 2)))
    print('\n=== SIN RUIDO + passthru de productividad (sin el regalo de costos): perd_tend_desinf th x c0 ===')
    for scn in ('S0', 'S1'):
        for reg in REGS:
            print(scn, reg, ' | '.join('th%.1f: %s' % (th, '/'.join('%s(%s%%)' % (f(G('grilla_sinruido_passthru', reg, scn, th, c0)[0]['perd_tend_desinf'], 1), f(100 * G('grilla_sinruido_passthru', reg, scn, th, c0)[0]['u_max6'], 0)) for c0 in C0S)) for th in THETAS))
    rows = [r for r in ROWS if r['tag'] == 'grilla_sinruido_passthru' and r['escenario'] == 'S0']
    for regset in (REGS, ['G1', 'G2', 'G3', 'G6']):
        rr = [r for r in rows if r['regimen'] in regset]
        print('eta2 passthru S0', regset[:3], eta2b(rr, 'perd_tend_desinf', ['regimen', 'theta', 'c0']))
        for fac in ('regimen', 'theta', 'c0'):
            lv = sorted(set(r[fac] for r in rr)); print('   marginal %s: ' % fac + ' '.join('%s=%s' % (L, f(np.mean([r['perd_tend_desinf'] for r in rr if r[fac] == L]), 2)) for L in lv))
    print('\n=== Q8 efectos sin ruido ===')
    for label, regset, scset in (('SR S0 6 reg', REGS, ['S0']), ('SR S0 G1/2/3/6', ['G1', 'G2', 'G3', 'G6'], ['S0']), ('SR S0-S4 G1/2/3/6', ['G1', 'G2', 'G3', 'G6'], ['S0', 'S1', 'S2', 'S3', 'S4'])):
        rows = [r for r in ROWS if r['tag'] == 'grilla_sinruido' and r['regimen'] in regset and r['escenario'] in scset]
        for key in ('perd_tend_desinf', 'u_max6'):
            print(label, key, eta2b(rows, key, ['regimen', 'theta', 'c0', 'escenario']))
            for fac in ('regimen', 'theta', 'c0'):
                lv = sorted(set(r[fac] for r in rows))
                print('    marginal %s: ' % fac + ' '.join('%s=%s' % (L, f(np.mean([r[key] for r in rows if r[fac] == L]) * (100 if key == 'u_max6' else 1), 2)) for L in lv))
    print('\n=== Q8 efectos (eta^2 de efectos principales sobre celdas) ===')
    def eta2(rows, key, factors):
        y = np.array([r[key] for r in rows]); tot = ((y - y.mean()) ** 2).sum(); res = {}
        for fac in factors:
            lv = [r[fac] for r in rows]; ss = 0
            for L in set(lv):
                m_ = y[[x == L for x in lv]]; ss += len(m_) * (m_.mean() - y.mean()) ** 2
            res[fac] = ss / tot if tot > 0 else np.nan
        return res
    for label, regset, scset in (('S0, 6 regímenes', REGS, ['S0']), ('S0, G1/G2/G3/G6', ['G1', 'G2', 'G3', 'G6'], ['S0']),
                                 ('S0-S4, G1/G2/G3/G6', ['G1', 'G2', 'G3', 'G6'], ['S0', 'S1', 'S2', 'S3', 'S4'])):
        rows = [r for r in ROWS if r['tag'] == 'grilla' and r['regimen'] in regset and r['escenario'] in scset]
        for key in ('perd_tend_desinf', 'u_max6'):
            e = eta2(rows, key, ['regimen', 'theta', 'c0', 'escenario'])
            print(label, key, {k: round(v, 3) for k, v in e.items()})
            for fac in ('regimen', 'theta', 'c0'):
                lv = sorted(set(r[fac] for r in rows))
                print('    marginal %s: ' % fac + ' '.join('%s=%s' % (L, f(np.mean([r[key] for r in rows if r[fac] == L]) * (100 if key == 'u_max6' else 1))) for L in lv))
    print('\n=== ADVERSARIAS ===')
    for tg in sorted(set(r['tag'] for r in ROWS if r['tag'].startswith('adv'))):
        for r in G(tg):
            print(tg, r['regimen'], r['escenario'], 'perd_brecha_tot=%s perd_desinf=%s u_max6=%s%% pi_y1..6=%s dev_max=%s%%  t10=%s w_min=%s' % (
                f(r['perd_brecha_tot']), f(r['perd_tend_desinf']), f(100 * r['u_max6']), '/'.join(f(100 * r['pi_y%d' % k], 0) for k in range(1, 7)),
                f(100 * r['dev_max']), f(r['meses_inf10'], 0), f(r['w_min'], 2)))
    print('\n=== salario no baja (bites) grilla S0 theta,c0 por régimen (frac runs con bites; media meses) ===')
    for reg in REGS:
        print(reg, ' '.join('th%.1f/c%.1f:%s/%s' % (th, c0, f(G('grilla', reg, 'S0', th, c0)[0]['frac_bites'], 2), f(G('grilla', reg, 'S0', th, c0)[0]['bites_mean'], 1)) for th in THETAS for c0 in (0.2, 0.8)))
    print('\n=== n_contraer y vol_m S0 th.6 c.5 por régimen ===')
    for reg in REGS:
        r = G('grilla', reg, 'S0', 0.6, 0.5)[0]
        print(reg, 'ncontr=%s vol_m=%s%% cred_fin=%s' % (f(r['n_contraer'], 1), f(100 * r['vol_m'], 2), f(r['cred_fin'], 2)))

if __name__ == '__main__':
    main()
