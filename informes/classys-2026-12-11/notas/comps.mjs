// Descarga de Yahoo quoteSummary (CLASSYS y comparables) en el formato condensado de comparables-yahoo-raw.json
// (el que lee construir-notas.mjs). Ejecutar con NODE_USE_ENV_PROXY=1 desde la raíz del repo.
import { json } from '../../../herramientas/yahoo.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const sims = ['214150.KQ', 'INMD', '300896.SZ', '145020.KQ', '214450.KQ', '336570.KQ', '149980.KQ', '086900.KQ', '1696.HK'];
const mods = 'price,summaryDetail,financialData,defaultKeyStatistics,earningsTrend';
const v = (x) => (x && typeof x === 'object' ? (x.raw ?? null) : x ?? null);
const out = [];
for (const s of sims) {
  try {
    const r = await json(`https://query2.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(s)}?modules=${mods}`);
    const q = r?.quoteSummary?.result?.[0];
    if (!q) { console.log(s, 'sin datos'); continue; }
    const p = q.price || {}, f = q.financialData || {}, k = q.defaultKeyStatistics || {}, d = q.summaryDetail || {};
    out.push({
      s, name: p.shortName ?? p.longName, cur: p.currency, fcur: f.financialCurrency, price: v(p.regularMarketPrice), time: p.regularMarketTime,
      mcap: v(p.marketCap), ev: v(k.enterpriseValue), evRev: v(k.enterpriseToRevenue), evEbitda: v(k.enterpriseToEbitda),
      fpe: v(d.forwardPE ?? k.forwardPE), tpe: v(d.trailingPE), rev: v(f.totalRevenue), ebitda: v(f.ebitda), ebitdaM: v(f.ebitdaMargins),
      opM: v(f.operatingMargins), revG: v(f.revenueGrowth), cash: v(f.totalCash), debt: v(f.totalDebt), fcf: v(f.freeCashflow), roe: v(f.returnOnEquity),
      tgt: v(f.targetMeanPrice), nA: v(f.numberOfAnalystOpinions), rec: f.recommendationKey, beta: v(d.beta),
      et: (q.earningsTrend?.trend || []).filter((t) => ['0q', '+1q', '0y', '+1y'].includes(t.period)).map((t) => ({ p: t.period, end: t.endDate, eps: v(t.earningsEstimate?.avg), rev: v(t.revenueEstimate?.avg), n: v(t.earningsEstimate?.numberOfAnalysts) })),
    });
    console.log(s, 'ok', v(p.regularMarketPrice), p.currency);
  } catch (e) { console.log(s, 'error', e.message); }
}
fs.writeFileSync(path.join(dir, 'comparables-yahoo-raw.json'), JSON.stringify(out, null, 1));
