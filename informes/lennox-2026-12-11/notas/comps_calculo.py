import json,sys,datetime
d=json.load(open(sys.argv[1]))
fx={'USD':1,'JPY':1.0855/174.98,'SEK':1.0855/11.2745}
corte=datetime.date(2026,12,11)
r=lambda x: x.get('raw') if isinstance(x,dict) else x
out=[]
for s,q in d.items():
  p=q['price'];fd=q['financialData'];ks=q['defaultKeyStatistics'];sd=q['summaryDetail']
  cur=p.get('currency'); fcur=fd.get('financialCurrency')
  mc=r(p['marketCap'])*fx[cur]/1e6
  ev=r(ks.get('enterpriseValue'))
  evu=ev*fx[fcur]/1e6 if ev else None
  rev=r(fd['totalRevenue']);eb=r(fd.get('ebitda'));debt=r(fd.get('totalDebt')) or 0;cash=r(fd.get('totalCash')) or 0;fcf=r(fd.get('freeCashflow'))
  tr={t['period']:t for t in q['earningsTrend']['trend']}
  e0=datetime.date.fromisoformat(tr['0y']['endDate']); m=max(0,(e0-corte).days/30.44); w=min(1,m/12)
  eps0=r(tr['0y']['earningsEstimate']['avg']);eps1=r(tr['+1y']['earningsEstimate']['avg'])
  rv0=r(tr['0y']['revenueEstimate']['avg']);rv1=r(tr['+1y']['revenueEstimate']['avg'])
  epsn=w*eps0+(1-w)*eps1
  revn=w*rv0+(1-w)*rv1
  price=r(p['regularMarketPrice'])
  # convert eps if price currency != financial currency
  epsn_p=epsn*fx[fcur]/fx[cur]
  per=price/epsn_p
  # growth NTM vs LTM annualised: NTM mid = corte+6m, LTM mid = last reported -6m; approx simple ratio
  g=(revn/rev-1)*100
  o=dict(sim=s,cur=cur,fcur=fcur,precio=price,fecha=datetime.datetime.utcfromtimestamp(p['regularMarketTime']).date().isoformat(),cap=round(mc),ev=round(evu) if evu else None,ev_ventas=round(evu/(rev*fx[fcur]/1e6),2),ev_ebitda_ltm=round(ev/eb,1) if eb else None,per_ntm=round(per,1),eps0=eps0,eps1=eps1,e0=str(e0),w=round(w,2),crec=round(g,1),margen=round(eb/rev*100,1) if eb else None,dn_ebitda=round((debt-cash)/eb,2) if eb else None,fcf_y=round(fcf*fx[fcur]/1e6/mc*100,1) if fcf else None, rev_ltm=round(rev*fx[fcur]/1e6), n=r(tr['+1y']['earningsEstimate'].get('numberOfAnalysts')))
  out.append(o); print(o)
json.dump(out,open(sys.argv[2],'w'),indent=1)
