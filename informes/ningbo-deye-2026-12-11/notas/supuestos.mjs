// Supuestos del DCF, escenarios y pesos de Ningbo Deye (corte 2026-12-11). CNY, ejercicio natural, base NIIF 2025.
// 2026e casi cerrado: 9M26 publicado (17.180 M de ventas, +94 %) y un 4T26 de ≈ 7.270 M (3T26 6.539 M; la empresa programaba
// más de 200.000 inversores al mes en el 4T, frenado al final por el incendio de Beilun del 10-dic). Ventas 2026e ≈ 24.450 M (+100 %).
// Margen EBITDA de 9M26 ≈ 29,8 % (EBIT 28,5 % + amortización); el 4T baja por la mezcla (baterías) y el incendio.
const a = (periodo, g, m, am, cx, tx, nwc, fijo = false) => ({ periodo, crecimiento_pct: g, margen_ebitda_pct: m, amortizacion_pct_ventas: am, capex_pct_ventas: cx, nwc_pct_ventas: nwc, tasa_impositiva_pct: tx, fijo });
const anios = [
  a('2026e', 100.0, 29.3, 1.3, 5.0, 13.5, -13.0, true),
  a('2027e', 22.0, 27.0, 1.5, 5.0, 14.0, -12.0),
  a('2028e', 12.0, 26.0, 1.8, 4.0, 14.0, -11.0),
  a('2029e', 8.0, 25.5, 2.1, 3.5, 14.5, -10.0),
  a('2030e', 6.0, 25.0, 2.3, 3.0, 15.0, -10.0),
  a('2031e', 4.0, 25.0, 2.5, 2.8, 15.0, -10.0),
];
const casos = [
  { escenario: 'Bajista', probabilidad_pct: 30, ajuste_crecimiento_pp: -8.0, ajuste_margen_pp: -4.0, ajuste_wacc_pp: 0.5, crecimiento_terminal_pct: null, multiplo_salida: null, perfil: [{ periodo: '2027e', crecimiento_pp: -35.0, margen_pp: -5.0 }] },
  { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
  { escenario: 'Alcista', probabilidad_pct: 20, ajuste_crecimiento_pp: 6.0, ajuste_margen_pp: 2.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
];

// BPA propio por escenario (estimación): ventas × margen EBITDA − amortización + resultado financiero recurrente (intereses de una caja
// neta de ≈ 13.000 M menos diferencias de cambio medias) − impuestos, ÷ 1.270,41 M de acciones (1.273,28 emitidas − 2,87 de autocartera).
// Cuadre con 2025 (NIIF): EBIT 3.389 + financiero 246 − impuestos 467 + minoritarios 2 = 3.171 M → 2,51 CNY por acción de hoy.
const VENTAS_2025 = 12223.7;
const ACCIONES = 1270.41;
const FIN = { '2026e': 0, '2027e': 200, '2028e': 200 };
export function bpa(escenario, hasta = 2) {
  const c = casos.find((x) => x.escenario === escenario);
  let v = VENTAS_2025;
  let out = null;
  anios.slice(0, hasta + 1).forEach((y) => {
    const p = (c.perfil ?? []).find((q) => q.periodo === y.periodo);
    const g = y.fijo ? y.crecimiento_pct : y.crecimiento_pct + (p ? p.crecimiento_pp : c.ajuste_crecimiento_pp);
    const m = y.fijo ? y.margen_ebitda_pct : y.margen_ebitda_pct + (p ? p.margen_pp : c.ajuste_margen_pp);
    v *= 1 + g / 100;
    const ebitda = v * m / 100;
    const ebit = ebitda - v * y.amortizacion_pct_ventas / 100;
    const fin = (FIN[y.periodo] ?? 200) * (escenario === 'Bajista' ? 0.75 : escenario === 'Alcista' ? 1.25 : 1);
    const neto = (ebit + fin) * (1 - y.tasa_impositiva_pct / 100);
    out = { periodo: y.periodo, ventas: Math.round(v), margen: m, ebitda: Math.round(ebitda), neto: Math.round(neto), bpa: Math.round((neto / ACCIONES) * 100) / 100 };
  });
  return out;
}

export default {
  anios,
  wacc: { tasa_libre_pct: 1.5173, beta: 1.2, prima_mercado_pct: 5.5, prima_adicional_pct: 1.0, coste_deuda_pct: 2.5, tasa_impositiva_pct: 15.0, peso_deuda_pct: 2 },
  terminal: { metodo: 'gordon', crecimiento_pct: 1.0, multiplo_salida: 10 },
  etapa2: { usar: false, anios: 10, margen_final_pct: null },
  casos,
  pesos: { dcf: 40, comparables: 20, transacciones: 0, suma_partes: 0, escenarios: 40 },
  puente_ingresos: [
    { periodo: '2026e', volumen_pct: 108.0, precio_pct: -6.0, otros_pct: -2.0 },
    { periodo: '2027e', volumen_pct: 27.0, precio_pct: -5.0, otros_pct: 0 },
    { periodo: '2028e', volumen_pct: 15.0, precio_pct: -3.0, otros_pct: 0 },
    { periodo: '2029e', volumen_pct: 10.0, precio_pct: -2.0, otros_pct: 0 },
    { periodo: '2030e', volumen_pct: 7.5, precio_pct: -1.5, otros_pct: 0 },
  ],
  // Mercado final 2031e: almacenamiento residencial (290.600 M) + comercial e industrial (200.700 M), Frost & Sullivan.
  mercado_final: { periodo: '2031e', tamano: 491300 },
};
