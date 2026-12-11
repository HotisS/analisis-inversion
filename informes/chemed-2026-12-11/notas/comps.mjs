// Descarga de Yahoo (quoteSummary + fundamentals-timeseries) de Chemed y comparables para la nota D (corte 2026-12-11).
// Ejecutar con NODE_USE_ENV_PROXY=1 node notas/comps.mjs
import { json } from '../../../herramientas/yahoo.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const sims = ['CHE', 'ADUS', 'PNTG', 'BTSG', 'EHC', 'ENSG', 'AVAH', 'OPCH', 'ROL', 'FTDR'];
const mods = 'price,summaryDetail,financialData,defaultKeyStatistics,earningsTrend,recommendationTrend,upgradeDowngradeHistory';
const tipos = ['annualOperatingIncome', 'annualTotalDebt', 'annualStockholdersEquity', 'annualCashAndCashEquivalents', 'annualTaxRateForCalcs', 'annualTotalRevenue',
  'trailingTotalRevenue', 'trailingEBITDA', 'trailingOperatingIncome', 'trailingFreeCashFlow', 'trailingNetIncome'];
const out = {};
for (const s of sims) {
  try {
    const r = await json(`https://query2.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(s)}?modules=${mods}`);
    const q = r?.quoteSummary?.result?.[0] ?? r;
    const now = Math.floor(Date.now() / 1000);
    const f = await json(`https://query2.finance.yahoo.com/ws/fundamentals-timeseries/v1/finance/timeseries/${s}?type=${tipos.join(',')}&period1=1600000000&period2=${now}`);
    const ts = {};
    for (const x of f?.timeseries?.result ?? []) {
      const k = x.meta?.type?.[0]; const v = x[k];
      if (Array.isArray(v)) ts[k] = v.filter(Boolean).map((e) => ({ fecha: e.asOfDate, v: e.reportedValue?.raw }));
    }
    out[s] = { q, ts };
    console.log(s, 'ok');
  } catch (e) { console.log(s, 'error', e.message); }
}
fs.writeFileSync('/tmp/che1211/comps-raw.json', JSON.stringify(out, null, 1));
