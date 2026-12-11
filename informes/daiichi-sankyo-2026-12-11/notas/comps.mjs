// Descarga de Yahoo quoteSummary (Daiichi Sankyo y comparables) para la nota D del corte 2026-12-11.
// Ejecutar con NODE_USE_ENV_PROXY=1. Deja comparables-yahoo-raw.json en /tmp (temporal) y un resumen por pantalla.
import { json } from '../../../herramientas/yahoo.mjs';
import fs from 'node:fs';
const sims = process.argv.slice(2).length ? process.argv.slice(2) : ['4568.T', '4519.T', '4502.T', '4503.T', '4578.T', 'AZN', 'MRK', 'PFE', 'ROG.SW'];
const mods = 'price,summaryDetail,financialData,defaultKeyStatistics,earningsTrend,recommendationTrend,calendarEvents,incomeStatementHistory';
const out = {};
for (const s of sims) {
  try {
    const r = await json(`https://query2.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(s)}?modules=${mods}`);
    out[s] = r?.quoteSummary?.result?.[0] ?? r;
    console.log(s, 'ok');
  } catch (e) { console.log(s, 'error', e.message); }
}
fs.writeFileSync('/tmp/ds-comparables-yahoo-raw.json', JSON.stringify(out, null, 1));
const v = (x) => (x && typeof x === 'object' ? x.raw : x);
for (const [s, r] of Object.entries(out)) { if (!r) continue;
  const p = r.price || {}, f = r.financialData || {}, k = r.defaultKeyStatistics || {}, sd = r.summaryDetail || {};
  const tr = (r.earningsTrend?.trend || []).filter((t) => /y$/.test(t.period));
  console.log(JSON.stringify({
    s, divisa: p.currency, precio: v(p.regularMarketPrice), hora: p.regularMarketTime, cap: v(p.marketCap), ev: v(k.enterpriseValue),
    ventas: v(f.totalRevenue), ebitda: v(f.ebitda), fcf: v(f.freeCashflow), deuda: v(f.totalDebt), caja: v(f.totalCash),
    objetivo: [v(f.targetMeanPrice), v(f.targetLowPrice), v(f.targetHighPrice), v(f.numberOfAnalystOpinions)], rec: f.recommendationKey,
    trend: tr.map((t) => ({ p: t.period, fin: t.endDate, bpa: v(t.earningsEstimate?.avg), n: v(t.earningsEstimate?.numberOfAnalysts), ventas: v(t.revenueEstimate?.avg),
      bpa7: v(t.epsTrend?.['7daysAgo']), bpa30: v(t.epsTrend?.['30daysAgo']), bpa90: v(t.epsTrend?.['90daysAgo']) })),
    recs: (r.recommendationTrend?.trend || []).slice(0, 2),
    resultados: r.calendarEvents?.earnings?.earningsDate?.map((d) => d.fmt),
    dpa: v(sd.dividendRate),
  }));
}
