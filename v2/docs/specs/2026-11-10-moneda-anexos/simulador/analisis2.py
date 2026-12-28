import pickle, statistics as st
res=pickle.load(open('grid2.pkl','rb'))
def S(**kw): return [r for r in res if all(r[k]==v for k,v in kw.items())]
def f(r,k): return r[k]
print("== REG3 tau=90: por escenario,rho0,theta (lam .02 | .10): rmsd med, maxdev med, loss, w90, quiebra%, rr_min, s_low")
for scn in ('a','b','c','d','e','f','f2','g','h'):
  for rho in (0.2,0.35,0.5):
    for th in (0.01,0.05,0.2):
      row=[]
      for lam in (0.02,0.1):
        r=S(reg=3,scn=scn,rho0=rho,theta=th,tau=90,lam=lam)[0]
        row.append("rms %.3f max %.3f loss %.2f w90 %.1f bank %.0f%% rr %.2f slow %.1f infl %+.3f p5 %.1f"%(r['rmsd_med'],r['maxdev_med'],r['loss_mean_mean'],r['loss_w90_mean'],100*r['bank_mean'],r['rr_min_med'],r['s_low_mean'],r['infl10_med'],r['pct5_mean']))
      print(scn,rho,th,"|"," || ".join(row))
print("\n== REG3 retornos (dias, mediana; %censurado) tau 90 lam .1 theta .05")
for scn in ('b','c','d','e','g','h'):
  for rho in (0.2,0.35,0.5):
    for lam in (0.02,0.1):
      r=S(reg=3,scn=scn,rho0=rho,theta=0.05,tau=90,lam=lam)[0]
      print(scn,rho,lam,"ret",r['ret_%s_med'%scn],"cens %.2f"%r['cens_%s_mean'%scn])
print("\n== theta efecto retorno d (lam .1,rho .35)")
for th in (0.01,0.05,0.2):
  r=S(reg=3,scn='d',rho0=0.35,theta=th,tau=90,lam=0.1)[0]; print(th,r['ret_d_med'],r['cens_d_mean'])
print("\n== REG3 tau (escenarios a,f,f2; promedio lam) rho .35 theta .05")
for scn in ('a','f','f2'):
  for tau in (30,90,365):
    rs=S(reg=3,scn=scn,rho0=0.35,theta=0.05,tau=tau)
    print(scn,tau," | ".join("lam %.2f rms %.3f max %.3f loss %.2f bank %.0f%%"%(r['lam'],r['rmsd_med'],r['maxdev_med'],r['loss_mean_mean'],100*r['bank_mean']) for r in rs))
print("\n== REG3 f,f2,a por rho,theta (todas tau, lam .1): bank%, rms, loss")
for scn in ('a','f','f2'):
  for rho in (0.2,0.35,0.5):
    for th in (0.01,0.05,0.2):
      rs=S(reg=3,scn=scn,rho0=rho,theta=th)
      print(scn,rho,th,"rms prom %.3f bank prom %.0f%% loss prom %.2f maxdev prom %.3f"%(st.mean(r['rmsd_med'] for r in rs),100*st.mean(r['bank_mean'] for r in rs),st.mean(r['loss_mean_mean'] for r in rs),st.mean(r['maxdev_med'] for r in rs)))
print("\n== REG1 con A y B (tau 90 d 7)")
for scn in 'abf':
  for phi in (0.02,0.1):
    for gam in (0.0,1.0):
      row=[]
      for lam in (0.02,0.1):
        r=S(reg=1,scn=scn,phi=phi,gamma=gam,lam=lam)[0]
        row.append("rms %.3f max %.3f infl %+.3f loss %.2f w90 %.1f p5 %.1f toq %.1f ptp %.3f"%(r['rmsd_med'],r['maxdev_med'],r['infl10_med'],r['loss_mean_mean'],r['loss_w90_mean'],r['pct5_mean'],r['touches_mean'],r['ptp720_med']))
      print(scn,"phi",phi,"gam",gam,"|"," || ".join(row))
print("\n== REG4 vs REG3 (rho .35 theta .05 tau 90)")
for scn in ('a','f','f2'):
  for lam in (0.02,0.1):
    for rg in (3,4):
      r=S(reg=rg,scn=scn,rho0=0.35,theta=0.05,tau=90,lam=lam)[0]
      print(scn,lam,"reg",rg,"rms %.3f max %.3f p5 %.1f loss %.2f w90 %.1f bank %.0f%% rr %.3f slow %.1f infl %+.3f"%(r['rmsd_med'],r['maxdev_med'],r['pct5_mean'],r['loss_mean_mean'],r['loss_w90_mean'],100*r['bank_mean'],r['rr_min_med'],r['s_low_mean'],r['infl10_med']))
print("\nbank day med examples")
for r in res:
  if r['reg']==3 and r['bank_mean']>0.5 and r['scn'] in('f2','g','h','f','b') and r['tau']==90 and r['lam']==0.1 and r['theta']==0.05: print(r['scn'],r['rho0'],r['bank_mean'],r['bank_day_med'])
