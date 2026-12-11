// Comparables de Lindt a 11-dic-2026 desde comparables-yahoo-raw.json (Yahoo quoteSummary), en millones de CHF.
// NTM = ejercicios 0y y +1y ponderados por los meses que caen en los próximos 12 (desde el 11-dic-2026).
// EV/EBITDA NTM = EV ÷ (EBITDA LTM × ventas NTM / ventas LTM): margen constante (Yahoo no da EBITDA estimado).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const d = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-yahoo-raw.json'), 'utf8'));
const v = (x) => (x && typeof x === 'object' ? x.raw : x);
const fx = { CHF: 1, USD: 0.85341, JPY: 0.005297, KRW: 0.000647, EUR: 0.9294 }; // Yahoo, cierre del 10-dic-2026
const corte = new Date('2026-12-11');
const lista = [
  ['Hershey', 'HSY', 'US'], ['Mondelez', 'MDLZ', 'US'], ['Nestlé', 'NESN.SW', 'CH'], ['Barry Callebaut', 'BARN.SW', 'CH'],
  ['Meiji Holdings', '2269.T', 'JP'], ['Ezaki Glico', '2206.T', 'JP'], ['Orion', '271560.KS', 'KR'],
];
const r1 = (x) => (x == null || !isFinite(x) ? null : Math.round(x * 10) / 10);
const r2 = (x) => (x == null || !isFinite(x) ? null : Math.round(x * 100) / 100);
const out = [];
for (const [nombre, sim, pais] of lista) {
  const r = d[sim];
  const fd = r.financialData, pr = r.price, ks = r.defaultKeyStatistics;
  const cur = pr.currency; const f = fx[cur];
  const tr = Object.fromEntries((r.earningsTrend?.trend ?? []).map((t) => [t.period, t]));
  const fin0 = new Date(tr['0y'].endDate);
  const w0 = Math.max(0, Math.min(1, (fin0 - corte) / (365.25 * 864e5)));
  const ntm = (k) => w0 * v(tr['0y'][k].avg) + (1 - w0) * v(tr['+1y'][k].avg);
  const epsN = ntm('earningsEstimate'); const revN = ntm('revenueEstimate');
  const mcap = v(pr.marketCap) * f / 1e6;
  const deuda = v(fd.totalDebt) / 1e6, caja = v(fd.totalCash) / 1e6;
  const ev = v(ks.enterpriseValue) * f / 1e6;
  const rev = v(fd.totalRevenue) / 1e6, ebitda = v(fd.ebitda) / 1e6;
  const fcf = v(fd.freeCashflow);
  out.push({
    nombre, ticker: sim.split('.')[0], pais, capitalizacion: Math.round(mcap),
    ev_ventas: r2(ev / (rev * f)), ev_ebitda_ltm: r1(ev / (ebitda * f)), ev_ebitda_ntm: r1(ev / (ebitda * f * (revN / 1e6) / rev)),
    per_ntm: r1(v(pr.regularMarketPrice) / epsN), crecimiento_pct: r1(((revN / 1e6) / rev - 1) * 100),
    margen_ebitda_pct: r1((ebitda / rev) * 100), roic_pct: null, dn_ebitda: r1((deuda - caja) / ebitda),
    fcf_yield_pct: fcf == null ? null : r1((fcf / 1e6 * f) / mcap * 100), _peso_0y: r2(w0),
  });
}
fs.writeFileSync(path.join(dir, 'comparables-2026-12-11.json'), JSON.stringify(out, null, 1));
console.table(out);
