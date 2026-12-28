"""Extras: misma grilla en escenario (a) solo ruido (para ver estabilidad/oscilación sin saturar) y reglas de tasa de ganancia baja."""
import sim, itertools, statistics as st, csv
if __name__ == '__main__':
    cfgs=[]
    for lam,tau,d in itertools.product(sim.LAMS,sim.TAUS,sim.DS):
        for phi in sim.PHIS:
            cfgs.append(sim.mk(1,'a',lam,tau,d,phi,0.0)); cfgs.append(sim.mk(1,'a',lam,tau,d,phi,5.0))
        for a,b in sim.AB: cfgs.append(sim.mk(2,'a',lam,tau,d,0,0,a,b))
        for a,b in ((0.05,0),(0.2,0),(0.5,0),(0.5,0.1)):
            cfgs.append(sim.mk(2,'a',lam,tau,d,0,0,a,b)); cfgs.append(sim.mk(2,'f',lam,tau,d,0,0,a,b))
    res=sim.pmap(cfgs)
    cols=['reg','scn','lam','tau','d','phi','psi_mult','a','b','nseeds']+[k+s for k in sim.KEYS for s in ('_mean','_med','_p90')]
    with open('resultados_extra.csv','w',newline='') as f:
        w=csv.DictWriter(f,fieldnames=cols,extrasaction='ignore'); w.writeheader()
        for r in res: w.writerow({k:(round(v,6) if isinstance(v,float) else v) for k,v in r.items()})
    def lab(r): return '2' if r['reg']==2 else ('1b' if r['psi_mult']>0 else '1')
    A=[r for r in res if r['scn']=='a' and r['reg']>0]
    for r in A: r['lab']=lab(r)
    print("== ESCENARIO a: rmsd med / cruces720 / ptp720 / loss, por lab,d,phi (prom lam,tau)")
    for l in ('1','1b'):
      for d in (1,7,30):
        for phi in sim.PHIS:
          s=[r for r in A if r['lab']==l and r['d']==d and r['phi']==phi]
          print(l,'d',d,'phi',phi,'rms %.4f cruces %.1f ptp %.3f loss %.2f toques %.1f div %.2f'%tuple(st.mean(r[k] for r in s) for k in ('rmsd_med','cross720_mean','ptp720_med','loss_mean_mean','touches_mean','diverge_mean')))
    print("== por lab,tau,d,phi con lam=0.1: rms/cruces/ptp")
    for l in ('1','1b'):
      for tau in sim.TAUS:
        for d in sim.DS:
          s=sorted([r for r in A if r['lab']==l and r['lam']==0.1 and r['tau']==tau and r['d']==d],key=lambda r:r['phi'])
          print(l,'tau',tau,'d',d,' | '.join('phi%g rms %.3f cr %.0f ptp %.2f'%(r['phi'],r['rmsd_med'],r['cross720_mean'],r['ptp720_med']) for r in s))
    print("== REG 2 en escenario a y f, por (a,b)")
    R=[r for r in res if r['reg']==2]
    for ab in sorted(set((r['a'],r['b']) for r in R)):
      for scn in 'af':
        s=[r for r in R if (r['a'],r['b'])==ab and r['scn']==scn]
        if not s: continue
        print(ab,scn,'rms med-prom %.4f mejor %.4f peor %.4f | loss %.2f | div %.2f | toques %.1f | ptp %.3f'%(st.mean(r['rmsd_med'] for r in s),min(r['rmsd_med'] for r in s),max(r['rmsd_med'] for r in s),st.mean(r['loss_mean_mean'] for r in s),st.mean(r['diverge_mean'] for r in s),st.mean(r['touches_mean'] for r in s),st.mean(r['ptp720_med'] for r in s)))
    print("== REG 2 a (0.2,0) y (0.5,0.1) por lam,tau,d en f")
    for r in R:
      if r['scn']=='f' and (r['a'],r['b']) in ((0.2,0),(0.05,0)) :
        print(r['lam'],r['tau'],r['d'],(r['a'],r['b']),'rms %.4f maxdev %.3f loss %.2f div %.2f'%(r['rmsd_med'],r['maxdev_med'],r['loss_mean_mean'],r['diverge_mean']))
