// Supuestos del DCF, escenarios y pesos de ResMed (corte 2026-12-11). Ejercicio a 30 de junio, etiqueta «fin», USD.
// FY2027e incluye la salida de MatrixCare (≈ 220 M de ingresos en FY2026, vendida el 1-sep-2026) y la suspensión del Astral (−75 M):
// +2,6 % publicado (punto medio de la guía, 5.800 M), ≈ +6-7 % comparable. Margen EBITDA «limpio» (sin no recurrentes): 38,3 % en FY2026,
// 37,7 % en el 1T27 (38,2 % en el 1T26). Igual que el 14-oct salvo la tasa libre (4,93 %), la beta (0,83) y el resultado financiero del BPA.
const a = (periodo, g, m, am, fijo = false) => ({ periodo, crecimiento_pct: g, margen_ebitda_pct: m, amortizacion_pct_ventas: am, capex_pct_ventas: 3.3, nwc_pct_ventas: 29.5, tasa_impositiva_pct: 21.5, fijo });
const S = {
  anios: [
    a('2027e', 2.6, 38.7, 3.4),
    a('2028e', 5.5, 39.2, 3.3),
    a('2029e', 5.5, 39.4, 3.3),
    a('2030e', 5.0, 39.5, 3.3),
    a('2031e', 4.5, 39.5, 3.3),
    a('2032e', 4.0, 39.5, 3.3),
    a('2033e', 3.5, 39.5, 3.3),
  ],
  wacc: { tasa_libre_pct: 4.93, beta: 0.83, prima_mercado_pct: 5.0, prima_adicional_pct: 0, coste_deuda_pct: 4.6, tasa_impositiva_pct: 21.5, peso_deuda_pct: 2 },
  terminal: { metodo: 'gordon', crecimiento_pct: 3.0, multiplo_salida: 15 },
  etapa2: { usar: false, anios: 10, margen_final_pct: null },
  casos: [
    { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -3.0, ajuste_margen_pp: -2.5, ajuste_wacc_pp: 0, crecimiento_terminal_pct: 2.0, multiplo_salida: null },
    { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
    { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 1.5, ajuste_margen_pp: 1.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
  ],
  pesos: { dcf: 60, comparables: 10, transacciones: 0, suma_partes: 0, escenarios: 30 },
  puente_ingresos: [
    { periodo: '2027e', volumen_pct: 5.0, precio_pct: 1.5, otros_pct: -3.9 },
    { periodo: '2028e', volumen_pct: 4.0, precio_pct: 1.0, otros_pct: 0.5 },
    { periodo: '2029e', volumen_pct: 4.0, precio_pct: 1.0, otros_pct: 0.5 },
    { periodo: '2030e', volumen_pct: 4.0, precio_pct: 1.0, otros_pct: 0 },
    { periodo: '2031e', volumen_pct: 3.5, precio_pct: 1.0, otros_pct: 0 },
  ],
  mercado_final: null,
};
export default S;

// BPA propio (GAAP sin no recurrentes) del escenario para el año i (0 = FY2027e): ventas × (margen EBITDA − amortización)
// + resultado financiero recurrente, impuesto del 21,5 %, acciones: FY2027e 140,0 M de media; FY2028e 138,4 M
// (140,7 M de hoy menos ≈ 2,3 M con los ≈ 540 M de recompras que faltan de la guía de más de 1.850 M devueltos en FY2027).
const V26 = 5653.4;
const FIN = [35, 20]; // FY2027e: intereses netos del 1T27 (16 M) y menos caja después; FY2028e: ≈ 1.000 M de caja al 4 % − 20 M de intereses
const ACC = [140.0, 138.4];
export function bpa(esc, n) {
  const c = S.casos.find((x) => x.escenario === esc);
  let v = V26; let r = null;
  for (let i = 0; i < n; i++) {
    const y = S.anios[i];
    const g = y.crecimiento_pct + (y.fijo ? 0 : c.ajuste_crecimiento_pp);
    const m = y.margen_ebitda_pct + (y.fijo ? 0 : c.ajuste_margen_pp);
    v *= 1 + g / 100;
    const ebit = v * (m - y.amortizacion_pct_ventas) / 100;
    const bn = (ebit + FIN[i]) * (1 - y.tasa_impositiva_pct / 100);
    r = { ventas: Math.round(v), margen: m, ebit: Math.round(ebit), bn: Math.round(bn), bpa: Math.round(bn / ACC[i] * 100) / 100 };
  }
  return r;
}
