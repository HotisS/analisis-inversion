// Comparables rehechos con Yahoo quoteSummary del 10/11-dic-2026 (consenso posterior a sus resultados del 3T) y tipos del BCE del 10-dic.
// EBITDA NTM = EBITDA LTM de Yahoo × (1 + crecimiento de ingresos NTM del consenso): estimación propia, misma base para todos.
// ROIC: el del informe anterior (cuentas anuales de cada una), no cambia sin cuentas nuevas.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const raw = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-yahoo-raw.json'), 'utf8'));
const prev = JSON.parse(fs.readFileSync(path.join(dir, 'previo', 'D.json'), 'utf8')).comparables.empresas;
const fx = { EUR: 1, SEK: 11.2745, GBP: 0.83418, GBp: 83.418, USD: 1.0855, CHF: 0.9324 }; // unidades por 1 EUR
const v = (x) => (x && typeof x === 'object' ? x.raw : x);
const lista = [['KRZ', 'KRZ.IR'], ['SY1', 'SY1.DE'], ['AAK', 'AAK.ST'], ['TATE', 'TATE.L'], ['INGR', 'INGR'], ['CRBN', 'CRBN.AS'], ['HUH1V', 'HUH1V.HE'], ['AMCR', 'AMCR']];
const corte = new Date('2026-12-11');
const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
const out = [];
for (const [t, s] of lista) {
  const d = raw[s]; const p = d.price, f = d.financialData, k = d.defaultKeyStatistics;
  const precio = v(p.regularMarketPrice) / (p.currency === 'GBp' ? 100 : 1);
  const tr = d.earningsTrend.trend; const y0 = tr.find((x) => x.period === '0y'), y1 = tr.find((x) => x.period === '+1y');
  const fin0 = new Date(y0.endDate); const meses0 = Math.max(0, (fin0 - corte) / (30.44 * 864e5)); const w0 = Math.min(12, meses0) / 12;
  const epsN = w0 * v(y0.earningsEstimate.avg) + (1 - w0) * v(y1.earningsEstimate.avg);
  const revN = w0 * v(y0.revenueEstimate.avg) + (1 - w0) * v(y1.revenueEstimate.avg);
  const revL = v(f.totalRevenue), ebitdaL = v(f.ebitda), ev = v(k.enterpriseValue);
  const g = revN / revL - 1; const cur = f.financialCurrency;
  const curCap = p.currency === 'GBp' ? 'GBP' : p.currency; // Yahoo da la capitalización de Londres en libras
  const capEUR = v(p.marketCap) / fx[curCap] / 1e6;
  const mesesLTM = 15; // LTM hasta sep-26 frente a NTM (≈ ejercicio 2027): 15 meses entre los dos periodos
  const gAnual = Math.pow(1 + g, 12 / mesesLTM) - 1;
  const e0 = prev.find((x) => x.ticker === t);
  out.push({ nombre: e0.nombre, ticker: t, pais: e0.pais, capitalizacion: Math.round(capEUR), ev_ventas: r2(ev / revL), ev_ebitda_ltm: r1(ev / ebitdaL), ev_ebitda_ntm: r1(ev / (ebitdaL * (1 + g))), per_ntm: r1(precio / epsN), crecimiento_pct: r1(gAnual * 100), margen_ebitda_pct: r1(ebitdaL / revL * 100), roic_pct: e0.roic_pct, dn_ebitda: r1((v(f.totalDebt) - v(f.totalCash)) / ebitdaL), fcf_yield_pct: r2(v(f.freeCashflow) / v(p.marketCap) * 100) });
}
fs.writeFileSync(path.join(dir, 'comps.json'), JSON.stringify(out, null, 1));
const med = (a) => { a = [...a].sort((x, y) => x - y); const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
for (const e of out) console.log(e.ticker, e.capitalizacion, e.ev_ebitda_ltm, e.ev_ebitda_ntm, e.per_ntm, e.crecimiento_pct, e.margen_ebitda_pct, e.dn_ebitda, e.fcf_yield_pct);
console.log('medianas: EV/EBITDA NTM', med(out.map((e) => e.ev_ebitda_ntm)), 'PER NTM', med(out.map((e) => e.per_ntm)), 'LTM', med(out.map((e) => e.ev_ebitda_ltm)));
