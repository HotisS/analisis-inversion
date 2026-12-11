// Supuestos del DCF, escenarios y pesos de Burckhardt Compression (corte 2026-12-11, tras el semestral 1S FY2026). CHF, Swiss GAAP FER.
// Ejercicio de abril a marzo con la etiqueta de la empresa («FY2026» = abr-26 a mar-27: etiqueta «inicio»).
// Sin NIIF 16: los alquileres están en el EBITDA y no hay pasivos por arrendamiento (como en US GAAP).
// Circulante = existencias + clientes − proveedores − anticipos de clientes (pasivos_contrato): 17,4 % en FY2025 y 17,4 % de las ventas
// de los últimos 12 meses a sep-26 (los anticipos bajaron 13 M pero la obra en curso bajó más). Proyección: 18 %, 19 % y 20 %.
// FY2026e fijo: hay un semestre publicado (dos trimestres) y la guía (900-1.000 M, margen EBIT ~12 %) confirmada el 3-nov lo deja casi cerrado.
const a = (periodo, g, m, cx = 2.4, nwc = 20, fijo = false) => ({ periodo, crecimiento_pct: g, margen_ebitda_pct: m, amortizacion_pct_ventas: 2.2, capex_pct_ventas: cx, nwc_pct_ventas: nwc, tasa_impositiva_pct: 23, fijo });
const anios = [
  a('FY2026e', -9.0, 14.3, 2.4, 18, true),
  a('FY2027e', 2.0, 15.0, 2.6, 19),
  a('FY2028e', 5.0, 15.5),
  a('FY2029e', 5.0, 16.0),
  a('FY2030e', 4.0, 16.0),
  a('FY2031e', 3.0, 16.0),
  a('FY2032e', 2.0, 16.0),
];
const casos = [
  { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -2.5, ajuste_margen_pp: -2.0, ajuste_wacc_pp: 0.5, crecimiento_terminal_pct: null, multiplo_salida: null, perfil: [{ periodo: 'FY2027e', crecimiento_pp: -8.0, margen_pp: -3.0 }] },
  { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
  { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 2.0, ajuste_margen_pp: 1.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
];

// BPA propio por escenario y ejercicio, con la misma proyección del DCF: ventas × margen EBITDA − amortización (2,2 %) + resultado financiero
// recurrente (−1,5 M: cupón del bono de 150 M menos intereses de la caja; el +1,8 M del 1S FY2026 lleva diferencias de cambio) − impuesto
// del 23 % (24,9 % en el 1S FY2026; 20,3 % en FY2025), sin minoritarios relevantes, ÷ 3,376 M de acciones (las medias del 1S FY2026).
// Cuadre con FY2025: (141,0 − 2,9) × (1 − 20,3 %) = 110,1 M ÷ 3,378 = 32,60 CHF, el publicado.
// FY2026e lleva el semestre real: resultado financiero +0,5 M (1S +1,8; 2S −1,3) e impuesto del 24 %.
export const VENTAS_FY2025 = 1057.1;
export const ACCIONES = 3.376;
export function bpa(escenario, hasta = 'FY2028e') {
  const c = casos.find((x) => x.escenario === escenario);
  let v = VENTAS_FY2025; const out = {};
  for (const y of anios) {
    const p = (c.perfil || []).find((q) => q.periodo === y.periodo);
    const dg = y.fijo ? 0 : p ? p.crecimiento_pp : c.ajuste_crecimiento_pp;
    const dm = y.fijo ? 0 : p ? p.margen_pp : c.ajuste_margen_pp;
    v *= 1 + (y.crecimiento_pct + dg) / 100;
    const ebitda = v * (y.margen_ebitda_pct + dm) / 100, ebit = ebitda - v * 0.022;
    const fin = y.periodo === 'FY2026e' ? 0.5 : -1.5, t = y.periodo === 'FY2026e' ? 0.24 : 0.23;
    const bn = (ebit + fin) * (1 - t);
    out[y.periodo] = { ventas: v, ebitda, ebit, beneficio: bn, bpa: bn / ACCIONES };
    if (y.periodo === hasta) break;
  }
  return out;
}

export default {
  anios,
  wacc: { tasa_libre_pct: 0.50, beta: 0.93, prima_mercado_pct: 5.5, prima_adicional_pct: 1.5, coste_deuda_pct: 1.8, tasa_impositiva_pct: 23, peso_deuda_pct: 8 },
  terminal: { metodo: 'gordon', crecimiento_pct: 1.0, multiplo_salida: 10 },
  etapa2: { usar: false, anios: 10, margen_final_pct: null },
  casos,
  pesos: { dcf: 40, comparables: 20, transacciones: 0, suma_partes: 0, escenarios: 40 },
  puente_ingresos: [
    { periodo: 'FY2026e', volumen_pct: -13.5, precio_pct: 2.0, otros_pct: 2.5 },
    { periodo: 'FY2027e', volumen_pct: -1.0, precio_pct: 2.0, otros_pct: 1.0 },
    { periodo: 'FY2028e', volumen_pct: 3.0, precio_pct: 2.0, otros_pct: 0 },
    { periodo: 'FY2029e', volumen_pct: 3.0, precio_pct: 2.0, otros_pct: 0 },
    { periodo: 'FY2030e', volumen_pct: 2.0, precio_pct: 2.0, otros_pct: 0 },
  ],
  mercado_final: null,
};
