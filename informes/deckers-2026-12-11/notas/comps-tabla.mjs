// Tabla de comparables (Yahoo quoteSummary del 10/11-dic-2026) en millones de USD. NTM = media de los dos ejercicios
// estimados ponderada por los meses que caen en los próximos 12 (desde el 11-dic-2026). EBITDA NTM = EBITDA LTM × (ventas NTM / LTM):
// estimación propia (Yahoo no da EBITDA estimado). EV = capitalización + deuda total de Yahoo (con arrendamientos) − caja.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const R = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-yahoo-raw.json'), 'utf8'));
const FX = { USD: 1, EUR: 1.0855, JPY: 1.0855 / 174.98, CHF: 1.0855 / 0.9324 }; // BCE 10-dic-2026
const v = (x) => (x && typeof x === 'object' ? x.raw : x);
const corte = new Date('2026-12-11');
const nombres = { ONON: ['On Holding', 'CH'], NKE: ['Nike', 'US'], 'ADS.DE': ['adidas', 'DE'], BIRK: ['Birkenstock', 'GB'], CROX: ['Crocs', 'US'], '7936.T': ['Asics', 'JP'], LULU: ['Lululemon', 'US'], AS: ['Amer Sports', 'US'], DECK: ['Deckers', 'US'] };
export function tabla() {
  const out = [];
  for (const [s, r] of Object.entries(R)) {
    const p = r.price, f = r.financialData, k = r.defaultKeyStatistics;
    const fx = FX[p.currency] ?? null; const fxf = FX[f.financialCurrency] ?? fx;
    const mcap = v(p.marketCap) * fx / 1e6;
    const deuda = (v(f.totalDebt) ?? 0) * fxf / 1e6, caja = (v(f.totalCash) ?? 0) * fxf / 1e6;
    const ev = mcap + deuda - caja;
    const ebitda = v(f.ebitda) * fxf / 1e6, ventas = v(f.totalRevenue) * fxf / 1e6;
    const t0 = r.earningsTrend.trend.find((t) => t.period === '0y'), t1 = r.earningsTrend.trend.find((t) => t.period === '+1y');
    const fin0 = new Date(t0.endDate);
    const m0 = Math.max(0, Math.min(12, (fin0 - corte) / (30.4375 * 864e5)));
    const w0 = m0 / 12, w1 = 1 - w0;
    const fxe = (FX[t0.earningsEstimate.earningsCurrency] ?? fxf) / fx; // BPA estimado a la divisa de cotización
    const eps = (w0 * v(t0.earningsEstimate.avg) + w1 * v(t1.earningsEstimate.avg)) * fxe;
    const fxr = FX[t0.revenueEstimate.revenueCurrency] ?? fxf;
    const rev = (w0 * v(t0.revenueEstimate.avg) + w1 * v(t1.revenueEstimate.avg)) * fxr / 1e6;
    const crec = rev / ventas - 1;
    const r1 = (x, d = 1) => (x == null || !isFinite(x) ? null : Math.round(x * 10 ** d) / 10 ** d);
    out.push({
      simbolo: s, nombre: nombres[s][0], pais: nombres[s][1], fin_ej: t0.endDate, peso_ej0: r1(w0, 2),
      precio: v(p.regularMarketPrice), divisa: p.currency,
      capitalizacion: Math.round(mcap), ev: Math.round(ev), ev_ventas: r1(ev / ventas, 2), ev_ebitda_ltm: r1(ev / ebitda), ev_ebitda_ntm: r1(ev / (ebitda * (1 + crec))),
      per_ntm: r1(v(p.regularMarketPrice) / eps), bpa_ntm: r1(eps, 2), crecimiento_pct: r1(crec * 100), margen_ebitda_pct: r1(v(f.ebitdaMargins) * 100),
      dn_ebitda: r1((deuda - caja) / ebitda, 2), fcf_yield_pct: r1((v(f.freeCashflow) * fxf / 1e6) / mcap * 100), roe_pct: r1(v(f.returnOnEquity) * 100),
    });
  }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const x of tabla()) console.log(JSON.stringify(x));
