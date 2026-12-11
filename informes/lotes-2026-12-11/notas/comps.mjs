// Descarga de Yahoo quoteSummary (Lotes y comparables) y cálculo de la tabla de comparables para la nota D.
// Ejecutar con NODE_USE_ENV_PROXY=1 desde la raíz del repo: node informes/lotes-2026-12-11/notas/comps.mjs
import { json } from '../../../herramientas/yahoo.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const SIMS = ['3533.TW', 'APH', 'TEL', '6088.HK', '6806.T', '6807.T', '3665.TW', '3526.TWO', '3023.TW', '002475.SZ', '3605.TW'];
const FX = ['TWD=X', 'HKDTWD=X', 'JPYTWD=X', 'CNYTWD=X'];
const mods = 'price,summaryDetail,financialData,defaultKeyStatistics,earningsTrend,recommendationTrend,incomeStatementHistory';
const raw = {};
for (const s of [...SIMS, ...FX]) {
  try {
    const r = await json(`https://query2.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(s)}?modules=${mods}`);
    raw[s] = r?.quoteSummary?.result?.[0] ?? r;
    console.log(s, 'ok');
  } catch (e) { console.log(s, 'error', e.message); }
}
fs.writeFileSync(path.join(dir, 'yahoo-comp.json'), JSON.stringify(raw, null, 1));

const v = (x) => (x && typeof x === 'object' ? x.raw : x) ?? null;
const usd = v(raw['TWD=X']?.price?.regularMarketPrice);
const fx = { TWD: 1, USD: usd, HKD: v(raw['HKDTWD=X']?.price?.regularMarketPrice), JPY: v(raw['JPYTWD=X']?.price?.regularMarketPrice), CNY: v(raw['CNYTWD=X']?.price?.regularMarketPrice) };
// Peso del ejercicio en curso en los próximos 12 meses (corte 11-dic-2026).
const PESO = { dic: 0.05, sep: 0.8, mar: 0.3 };
const cierre = { TEL: 'sep', '6806.T': 'mar', '6807.T': 'mar' };
const nombres = { '3533.TW': 'Lotes', APH: 'Amphenol', TEL: 'TE Connectivity', '6088.HK': 'Foxconn Interconnect (FIT Hon Teng)', '6806.T': 'Hirose Electric', '6807.T': 'Japan Aviation Electronics', '3665.TW': 'BizLink', '3526.TWO': 'Alltop Technology', '3023.TW': 'Sinbon Electronics', '002475.SZ': 'Luxshare Precision', '3605.TW': 'Aces Electronic' };
const pais = { '3533.TW': 'TW', APH: 'US', TEL: 'IE', '6088.HK': 'TW', '6806.T': 'JP', '6807.T': 'JP', '3665.TW': 'TW', '3526.TWO': 'TW', '3023.TW': 'TW', '002475.SZ': 'CN', '3605.TW': 'TW' };
const tabla = [];
for (const s of SIMS) {
  const r = raw[s]; if (!r?.price) continue;
  const fd = r.financialData ?? {};
  const fpx = fx[r.price.currency] ?? null;
  const ffin = fx[fd.financialCurrency ?? r.price.currency] ?? null;
  const cap = v(r.price.marketCap) * fpx / 1e6;
  const caja = v(fd.totalCash), deuda = v(fd.totalDebt), ventas = v(fd.totalRevenue), ebitda = v(fd.ebitda), fcf = v(fd.freeCashflow);
  const dn = (deuda ?? 0) - (caja ?? 0);
  const ev = cap + dn * ffin / 1e6;
  const tr = r.earningsTrend?.trend ?? [];
  const t0 = tr.find((t) => t.period === '0y'), t1 = tr.find((t) => t.period === '+1y');
  const w = PESO[cierre[s] ?? 'dic'];
  const e0 = v(t0?.earningsEstimate?.avg), e1 = v(t1?.earningsEstimate?.avg);
  const r0 = v(t0?.revenueEstimate?.avg), r1 = v(t1?.revenueEstimate?.avg);
  const epsNtm = e0 != null && e1 != null ? w * e0 + (1 - w) * e1 : null;
  const revNtm = r0 != null && r1 != null ? w * r0 + (1 - w) * r1 : null;
  const precio = v(r.price.regularMarketPrice);
  // El BPA de Yahoo va en la divisa de las cuentas; el precio en la de cotización.
  const per = epsNtm ? (precio * fpx) / (epsNtm * ffin) : null;
  const red = (x, d = 1) => (x == null || !isFinite(x) ? null : Math.round(x * 10 ** d) / 10 ** d);
  tabla.push({
    nombre: nombres[s], ticker: s, pais: pais[s], capitalizacion: Math.round(cap),
    ev_ventas: red(ventas ? ev / (ventas * ffin / 1e6) : null, 2),
    ev_ebitda_ltm: red(ebitda ? ev / (ebitda * ffin / 1e6) : null),
    ev_ebitda_ntm: null,
    per_ntm: red(per),
    crecimiento_pct: red(revNtm && ventas ? (revNtm / ventas - 1) * 100 : null),
    margen_ebitda_pct: red(ebitda && ventas ? ebitda / ventas * 100 : null),
    roic_pct: null,
    dn_ebitda: red(ebitda ? dn / ebitda : null, 2),
    fcf_yield_pct: red(fcf != null ? fcf * ffin / 1e6 / cap * 100 : null),
    _precio: precio, _divisa: r.price.currency, _divisa_cuentas: fd.financialCurrency, _bpa0: e0, _bpa1: e1, _n0: v(t0?.earningsEstimate?.numberOfAnalysts), _n1: v(t1?.earningsEstimate?.numberOfAnalysts), _ventas0: r0, _ventas1: r1,
    _objetivo: v(fd.targetMeanPrice), _obj_min: v(fd.targetLowPrice), _obj_max: v(fd.targetHighPrice), _n_obj: v(fd.numberOfAnalystOpinions), _recom: r.recommendationTrend?.trend?.[0] ?? null,
    _bpa_90d: [v(t0?.epsTrend?.['90daysAgo']), v(t1?.epsTrend?.['90daysAgo'])], _bpa_30d: [v(t0?.epsTrend?.['30daysAgo']), v(t1?.epsTrend?.['30daysAgo'])],
  });
}
fs.writeFileSync(path.join(dir, 'comp-calc.json'), JSON.stringify({ fx, tabla }, null, 1));
console.log(JSON.stringify(fx));
for (const t of tabla) console.log(t.ticker, t.capitalizacion, t.ev_ventas, t.ev_ebitda_ltm, t.per_ntm, t.crecimiento_pct, t.margen_ebitda_pct, t.dn_ebitda, t.fcf_yield_pct, '|', t._precio, t._bpa0, t._bpa1, t._n1, t._objetivo);
