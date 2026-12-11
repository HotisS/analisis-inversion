// Comparables de Auto Trader con un solo proveedor (Yahoo quoteSummary, descargado el 11-dic-2026 con comps.mjs).
// Precio: cierre del 10-dic-2026 (regularMarketPreviousClose si la sesión del 11-dic estaba abierta). Divisas a GBP con Yahoo (11-dic, 10:57 UTC).
// NTM: los dos ejercicios estimados ponderados por los meses que caen en los 12 meses desde el 11-dic-2026.
// EBITDA NTM = EBITDA LTM × ventas NTM / ventas LTM (margen constante: estimación propia). Crecimiento anualizado entre los puntos medios.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const r = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-yahoo-raw.json'), 'utf8'));
const v = (o) => (o && o.raw !== undefined ? o.raw : (typeof o === 'number' ? o : null));
const corte = new Date('2026-12-11T00:00:00Z');
const fx = { GBP: 1, GBp: 100, EUR: v(r['GBPEUR=X'].price.regularMarketPrice), USD: v(r['GBPUSD=X'].price.regularMarketPrice), AUD: v(r['GBPAUD=X'].price.regularMarketPrice), SEK: v(r['GBPSEK=X'].price.regularMarketPrice) };
const lista = [['Rightmove', 'RMV.L', 'GB'], ['Scout24', 'G24.DE', 'DE'], ['REA Group', 'REA.AX', 'AU'], ['CAR Group', 'CAR.AX', 'AU'], ['CarGurus', 'CARG', 'US'], ['Cars.com', 'CARS', 'US'], ['Hemnet', 'HEM.ST', 'SE'], ['Auto Trader', 'AUTO.L', 'GB']];
const r1 = (x, d = 1) => (x == null || !isFinite(x) ? null : Math.round(x * 10 ** d) / 10 ** d);
export const empresas = []; export const detalle = [];
for (const [nombre, t, pais] of lista) {
  const x = r[t]; const p = x.price, f = x.financialData, k = x.defaultKeyStatistics;
  const cur = p.currency; const sesionHoy = new Date(v(p.regularMarketTime) * 1000).toISOString().slice(0, 10) === '2026-12-11';
  const precio = sesionHoy ? v(p.regularMarketPreviousClose) : v(p.regularMarketPrice);
  const capY = v(p.marketCap); const cap = capY * precio / v(p.regularMarketPrice);
  const ev = v(k.enterpriseValue) + (cap - capY);
  const ebitda = v(f.ebitda), rev = v(f.totalRevenue), fcf = v(f.freeCashflow), dn = v(f.totalDebt) - v(f.totalCash);
  const tr = x.earningsTrend.trend; const y0 = tr.find((q) => q.period === '0y'), y1 = tr.find((q) => q.period === '+1y');
  const fin0 = new Date(y0.endDate + 'T00:00:00Z');
  let m0 = (fin0 - corte) / (30.4375 * 864e5); m0 = Math.max(0, Math.min(12, m0)); const w0 = m0 / 12, w1 = 1 - w0;
  const epsN = w0 * v(y0.earningsEstimate.avg) + w1 * v(y1.earningsEstimate.avg);
  const revN = w0 * v(y0.revenueEstimate.avg) + w1 * v(y1.revenueEstimate.avg);
  const mrq = new Date(v(k.mostRecentQuarter) * 1000);
  const gap = ((corte - mrq) / 864e5) / 365.25 + 1;
  const crec = (Math.pow(revN / rev, 1 / gap) - 1) * 100;
  const precioEps = cur === 'GBp' ? precio / 100 : precio;
  const div = fx[cur]; const aGBP = (m) => (cur === 'GBp' ? m : m / div) / 1e6;
  const fila = { nombre, ticker: t, pais, capitalizacion: Math.round(aGBP(cap)), ev_ventas: r1(ev / rev, 2), ev_ebitda_ltm: r1(ev / ebitda), ev_ebitda_ntm: r1(ev / (ebitda * revN / rev)), per_ntm: r1(precioEps / epsN), crecimiento_pct: r1(crec), margen_ebitda_pct: r1(ebitda / rev * 100), roic_pct: null, dn_ebitda: r1(dn / ebitda, 2), fcf_yield_pct: fcf ? r1(fcf / cap * 100) : null };
  if (t === 'AUTO.L') { fila._eps = [v(y0.earningsEstimate.avg), v(y1.earningsEstimate.avg)]; }
  empresas.push(fila);
  detalle.push(`${nombre}: precio ${precio} ${cur} (cierre del ${sesionHoy ? '10-dic' : '10-dic (EE. UU.)'}), capitalización ${Math.round(cap / 1e6)} M, valor empresa ${Math.round(ev / 1e6)} M, EBITDA LTM ${Math.round(ebitda / 1e6)} M, ventas LTM ${Math.round(rev / 1e6)} M (${cur === 'GBp' ? 'GBP' : cur}); BPA consenso ${y0.endDate} ${v(y0.earningsEstimate.avg).toFixed(3)} y ${y1.endDate} ${v(y1.earningsEstimate.avg).toFixed(3)} (${v(y0.earningsEstimate.numberOfAnalysts)} analistas); NTM con ${r1(m0)} y ${r1(12 - m0)} meses.`);
}
if (process.argv[1] && process.argv[1].endsWith('comparables-calc.mjs')) { console.table(empresas); console.log(detalle.join('\n')); console.log(fx); }
