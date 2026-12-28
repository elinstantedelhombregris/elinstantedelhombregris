import pickle, statistics as st, itertools
res = pickle.load(open('grid.pkl','rb'))
def sel(**kw): return [r for r in res if all(r[k]==v for k,v in kw.items())]
print("== REG 0: infl10 mediana (P_T-1), maxdev med, rmsd med, perdida; por escenario, rshare, lam, tau")
for rs in (0.2,0.5):
  for scn in 'abcdef':
    for lam in (0.02,0.1):
      row=[]
      for tau in (30,90,365):
        r=sel(reg=0,scn=scn,rshare=rs,lam=lam,tau=tau)[0]
        row.append("t%d: %+.3f (rms %.3f, div %.2f)"%(tau,r['infl10_med'],r['rmsd_med'],r['diverge_mean']))
      print("rs",rs,scn,"lam",lam," | ".join(row))
g=[r for r in res if r['scn']=='f' and r['reg']>0]
def reg_label(r): return '2' if r['reg']==2 else ('1b' if r['psi_mult']>0 else '1')
for r in g: r['lab']=reg_label(r)
print("\n== rmsd mediana por (lab, d, phi) promediando lam,tau; y diverge")
for lab in ('1','1b'):
  for d in (1,7,30):
    print(lab,'d',d,end=' | ')
    for phi in (0.005,0.02,0.1,0.5):
      s=[r for r in g if r['lab']==lab and r['d']==d and r['phi']==phi]
      print("phi %.3f rms %.4f div %.2f loss %.2f"%(phi,st.mean(r['rmsd_med'] for r in s),st.mean(r['diverge_mean'] for r in s),st.mean(r['loss_mean_mean'] for r in s)),end=' ; ')
    print()
print("\n== por lab,lam,tau,d: mejor phi (rmsd med), con rmsd por phi")
for lab in ('1','1b'):
 for lam in (0.02,0.1):
  for tau in (30,90,365):
   for d in (1,7,30):
     s=sorted([r for r in g if r['lab']==lab and r['lam']==lam and r['tau']==tau and r['d']==d],key=lambda r:r['phi'])
     best=min(s,key=lambda r:r['rmsd_med'])
     print(lab,lam,tau,d,"best phi",best['phi'],"rms",round(best['rmsd_med'],4),"| "," ".join("%.4f"%r['rmsd_med'] for r in s),"| cross",[round(r['cross720_mean']) for r in s],"| ptp",[round(r['ptp720_med'],3) for r in s])
print("\n== REG 2")
for lam in (0.02,0.1):
  for tau in (30,90,365):
    for d in (1,7,30):
      out=[]
      for r in sel(reg=2,scn='f',lam=lam,tau=tau,d=d):
        out.append("(%g,%g) rms %.4f maxdev %.3f loss %.2f w90 %.2f touch %.1f cross %.0f ptp %.3f div %.2f"%(r['a'],r['b'],r['rmsd_med'],r['maxdev_med'],r['loss_mean_mean'],r['loss_w90_mean'],r['touches_mean'],r['cross720_mean'],r['ptp720_med'],r['diverge_mean']))
      print(lam,tau,d," || ".join(out))
print("\n== Pareto: perdida media mínima entre configs con rmsd_med<=umbral (por régimen), lam promedio de pares")
# group by (lam,tau,d) identical environment: compare regimes
for umbral in (0.02,0.03,0.05,0.08):
  print("umbral",umbral)
  for lab in ('1','1b','2'):
    s=[r for r in g if r['lab']==lab and r['rmsd_med']<=umbral and r['diverge_mean']<0.1]
    if s:
      b=min(s,key=lambda r:r['loss_mean_mean'])
      print("  ",lab,"n ok",len(s),"min loss %.2f"%b['loss_mean_mean'],"cfg lam",b['lam'],"tau",b['tau'],"d",b['d'],"phi",b['phi'],"a,b",b['a'],b['b'],"rms %.4f"%b['rmsd_med'], "mediana loss entre ok %.2f"%st.median(r['loss_mean_mean'] for r in s))
    else: print("  ",lab,"ninguno")
print("\n== mismo entorno (lam,tau,d): mejor rmsd por régimen y su pérdida")
for lam in (0.02,0.1):
 for tau in (30,90,365):
  for d in (1,7,30):
    row=[]
    for lab in ('1','1b','2'):
      s=[r for r in g if r['lab']==lab and r['lam']==lam and r['tau']==tau and r['d']==d]
      b=min(s,key=lambda r:r['rmsd_med'])
      row.append("%s rms %.4f loss %.2f"%(lab,b['rmsd_med'],b['loss_mean_mean']))
    print(lam,tau,d," | ".join(row))
print("\n== por tau: mejor rmsd promedio (lam,d) por régimen")
for tau in (30,90,365):
  for lab in ('1','1b','2'):
    vals=[]
    for lam in (0.02,0.1):
      for d in (1,7,30):
        s=[r for r in g if r['lab']==lab and r['lam']==lam and r['tau']==tau and r['d']==d]
        vals.append(min(r['rmsd_med'] for r in s))
    print("tau",tau,lab,"rms best medio %.4f"%st.mean(vals), "peor %.4f"%max(vals))
print("\n== por d: mejor rmsd medio (lam,tau) por régimen")
for d in (1,7,30):
  for lab in ('1','1b','2'):
    vals=[]
    for lam in (0.02,0.1):
      for tau in (30,90,365):
        s=[r for r in g if r['lab']==lab and r['lam']==lam and r['tau']==tau and r['d']==d]
        vals.append(min(r['rmsd_med'] for r in s))
    print("d",d,lab,"rms best medio %.4f"%st.mean(vals),"peor %.4f"%max(vals))
print("\n== 1 vs 1b mismo phi: rmsd medio por d, promediando lam,tau")
for d in (1,7,30):
  for phi in (0.005,0.02,0.1,0.5):
    a=[r['rmsd_med'] for r in g if r['lab']=='1' and r['d']==d and r['phi']==phi]
    b=[r['rmsd_med'] for r in g if r['lab']=='1b' and r['d']==d and r['phi']==phi]
    print("d",d,"phi",phi,"1: %.4f  1b: %.4f"%(st.mean(a),st.mean(b)))
