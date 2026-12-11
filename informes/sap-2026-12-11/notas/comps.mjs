// Comparables de SAP rehechos con Yahoo quoteSummary (consenso posterior a sus últimos resultados). NODE_USE_ENV_PROXY=1 node comps.mjs
// Mismo criterio que el informe del 27-nov: BPA ajustado de Yahoo de los próximos 12 meses (ejercicio en curso y siguiente ponderados por los meses)
// menos los pagos en acciones del último 10-K en % de ventas (sin efecto fiscal); EBITDA NTM = LTM × (1 + crecimiento de ingresos NTM/LTM).
import { json } from '../../../herramientas/yahoo.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const CORTE = new Date('2026-12-11T00:00:00Z');
const USD = 1.0855; // BCE, 10-dic-2026 (USD por EUR)
const lista = [
  ['Microsoft', 'MSFT', 'US', 0], ['Oracle', 'ORCL', 'US', 7.14], ['Salesforce', 'CRM', 'US', 8.5], ['ServiceNow', 'NOW', 'US', 14.7],
  ['Adobe', 'ADBE', 'US', 8.2], ['Intuit', 'INTU', 'US', 9.6], ['Workday', 'WDAY', 'US', 17.0], ['Dassault Systèmes', 'DSY.PA', 'FR', 0],
];
const extra = ['SAP.DE'];
const mods = 'price,summaryDetail,financialData,defaultKeyStatistics,earningsTrend,recommendationTrend,calendarEvents';
const raw = {};
for (const s of [...lista.map((l) => l[1]), ...extra]) {
  try {
    const r = await json(`https://query2.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(s)}?modules=${mods}`);
    raw[s] = r?.quoteSummary?.result?.[0] ?? r;
  } catch (e) { console.log(s, 'error', e.message); }
}
fs.writeFileSync(path.join(dir, 'comparables-yahoo-raw.json'), JSON.stringify(raw, null, 1));
const v = (x) => (x && typeof x === 'object' ? x.raw : x);
const r1 = (x, d = 1) => (x == null || !isFinite(x) ? null : Math.round(x * 10 ** d) / 10 ** d);
const out = [];
for (const [nombre, t, pais, sbc] of lista) {
  const q = raw[t]; if (!q) continue;
  const fx = q.price.currency === 'USD' ? 1 / USD : 1;
  const precio = v(q.price.regularMarketPrice);
  const mcap = v(q.price.marketCap);
  const fd = q.financialData;
  const deuda = v(fd.totalDebt) ?? 0, caja = v(fd.totalCash) ?? 0, ebitda = v(fd.ebitda), ventas = v(fd.totalRevenue), fcf = v(fd.freeCashflow);
  const ev = mcap + deuda - caja;
  const tr = q.earningsTrend.trend;
  const e0 = tr.find((x) => x.period === '0y'), e1 = tr.find((x) => x.period === '+1y');
  const fin0 = new Date(e0.endDate + 'T00:00:00Z');
  const w0 = Math.max(0, Math.min(1, (fin0 - CORTE) / (365.25 * 864e5)));
  const bpa = w0 * v(e0.earningsEstimate.avg) + (1 - w0) * v(e1.earningsEstimate.avg);
  const ing = w0 * v(e0.revenueEstimate.avg) + (1 - w0) * v(e1.revenueEstimate.avg);
  const acciones = mcap / precio;
  const bpaSbc = bpa - (sbc / 100) * ing / acciones;
  const g = ing / ventas - 1;
  out.push({
    nombre, ticker: t, pais, capitalizacion: Math.round(mcap * fx / 1e6),
    ev_ventas: r1(ev / ventas, 2), ev_ebitda_ltm: r1(ev / ebitda), ev_ebitda_ntm: r1(ev / (ebitda * (1 + g))), per_ntm: r1(precio / bpaSbc),
    crecimiento_pct: r1(g * 100), margen_ebitda_pct: r1(ebitda / ventas * 100), roic_pct: null, dn_ebitda: r1((deuda - caja) / ebitda, 2), fcf_yield_pct: r1(fcf / mcap * 100),
    _precio: precio, _divisa: q.price.currency, _bpa_ntm_ajustado_yahoo: r1(bpa, 3), _bpa_ntm_con_sbc: r1(bpaSbc, 3), _sbc_pct: sbc, _peso_ej0: r1(w0, 3), _fin_ej0: e0.endDate,
  });
}
fs.writeFileSync(path.join(dir, 'D_comps.json'), JSON.stringify(out, null, 1));
const pers = out.map((c) => c.per_ntm).filter((x) => x != null).sort((a, b) => a - b);
const med = (a) => (a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2);
for (const c of out) console.log(c.ticker, c._precio, c.per_ntm, c.ev_ebitda_ntm, c.crecimiento_pct, c._peso_ej0);
console.log('Mediana PER NTM', med(pers));
const s = raw['SAP.DE'];
if (s) {
  const tr = s.earningsTrend.trend;
  for (const p of tr) console.log('SAP', p.period, p.endDate, v(p.earningsEstimate?.avg), v(p.earningsEstimate?.numberOfAnalysts), v(p.revenueEstimate?.avg), '90d', v(p.epsTrend?.['90daysAgo']), '30d', v(p.epsTrend?.['30daysAgo']));
  console.log('SAP objetivo', v(s.financialData.targetMeanPrice), v(s.financialData.targetLowPrice), v(s.financialData.targetHighPrice), v(s.financialData.numberOfAnalystOpinions), s.financialData.recommendationKey, 'mcap', v(s.price.marketCap), 'acciones', v(s.defaultKeyStatistics.sharesOutstanding));
  console.log('SAP rec', JSON.stringify(s.recommendationTrend?.trend?.[0]), JSON.stringify(s.calendarEvents?.earnings?.earningsDate));
}
