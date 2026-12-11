// Supuestos del DCF, escenarios, pesos y BPA propio de Graco (corte 2026-12-11). USD, ejercicio natural (cierra el último viernes de diciembre), US GAAP.
// 2026e casi cerrado (fijo): 9M26 1.717,1 M + guía del 4T26 (610-640 M con Valco Melton; punto medio 625) = 2.342 M (+4,7 %).
//   EBITDA 9M26 = EBIT 461,0 + D&A 77,6 = 538,6 (31,4 %); 4T26 con ≈29,5 % (Valco y mezcla, como el 3T26) → ≈31,0 % del año.
// 2027e: Valco Melton ocho meses más (≈100 M, +4,3 puntos) + orgánico ≈2,7 % (pedidos +7 % en el 3T26, cartera +18 %); margen 31,0 % (Valco con ≈18 % de EBITDA resta ≈0,8 puntos).
// 2028e-2029e: Valco hacia el 25 % de margen (objetivo de la dirección a tres años) y vuelta al 32 %. Desde 2028e, crecimiento casi orgánico;
// las compras pequeñas (≈0,4 puntos) se pagan dentro del capex (+0,8 % de las ventas), como pide la lección de compradores en serie.
// D&A: sube a 4,7 % en 2027e por la amortización de los intangibles de Valco (29,7 M de amortización prevista en 2027 frente a ≈27 M en 2025) [41].
const a = (periodo, g, m, da, cx, nwc, fijo = false) => ({ periodo, crecimiento_pct: g, margen_ebitda_pct: m, amortizacion_pct_ventas: da, capex_pct_ventas: cx, nwc_pct_ventas: nwc, tasa_impositiva_pct: 20.5, fijo });
const anios = [
  a('2026e', 4.7, 31.0, 4.6, 3.4, 29.0, true),
  a('2027e', 7.0, 31.0, 4.7, 4.2, 29.0),
  a('2028e', 4.5, 31.5, 4.6, 4.8, 28.5),
  a('2029e', 4.0, 32.0, 4.5, 4.8, 28.5),
  a('2030e', 3.5, 32.0, 4.4, 4.8, 28.5),
  a('2031e', 3.5, 32.0, 4.3, 4.8, 28.5),
  a('2032e', 3.0, 32.0, 4.2, 4.8, 28.5),
  a('2033e', 3.0, 32.0, 4.2, 4.8, 28.5),
];
const casos = [
  { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -1.0, ajuste_margen_pp: -0.5, ajuste_wacc_pp: 0.5, crecimiento_terminal_pct: null, multiplo_salida: null,
    perfil: [{ periodo: '2027e', crecimiento_pp: -12.0, margen_pp: -2.5 }, { periodo: '2028e', crecimiento_pp: -3.0, margen_pp: -1.5 }] },
  { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
  { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 1.5, ajuste_margen_pp: 0.5, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
];
// BPA propio: ventas × (margen EBITDA − D&A) + resultado financiero, × (1 − 20,5 % de impuesto normalizado, sin ventajas fiscales por opciones), ÷ acciones.
// Resultado financiero: 9M26 +12,9 M (otros ingresos 15,4 − intereses 2,5) → 2026e +13; 2027e −15 (≈735 M de deuda bruta tras la recompra acelerada
// de 600 M, al ≈5 %, que se va pagando con la caja libre: sin recompras no anunciadas); 2028e ≈0.
// Acciones: 2026e 164,2 M de media (165,7 en 9M26 y ≈158,5 en el 4T26 con la primera entrega de la recompra); desde 2027e 153,7 M
// (160,4 en circulación a 7-oct-26 − ≈8,6 M de la recompra acelerada de 600 M a ≈70 USD + ≈1,9 M de opciones con efecto dilutivo).
// Cuadre con 2025: 2.236,6 × (32,1 % normalizado − 4,8 %) = 610,7 (EBIT sin la ganancia contingente) + 16,4 = 627,1 × 0,795 = 498,5 → 2,95 con 169,2 M (BPA publicado 3,08 con la ganancia contingente y las ventajas fiscales de opciones).
const VENTAS_2025 = 2236.6;
const FIN = { '2026e': 13, '2027e': -15, '2028e': 0 };
const ACC = { '2026e': 164.2, '2027e': 153.7, '2028e': 153.7 };
export function bpa(caso, hasta = '2028e') {
  let v = VENTAS_2025; const out = {};
  for (const y of anios) {
    const p = (caso.perfil || []).find((q) => q.periodo === y.periodo);
    const dg = y.fijo ? 0 : p ? p.crecimiento_pp : caso.ajuste_crecimiento_pp;
    const dm = y.fijo ? 0 : p ? p.margen_pp : caso.ajuste_margen_pp;
    v *= 1 + (y.crecimiento_pct + dg) / 100;
    const ebit = v * (y.margen_ebitda_pct + dm - y.amortizacion_pct_ventas) / 100;
    if (FIN[y.periodo] != null) out[y.periodo] = { ventas: Math.round(v), ebit: Math.round(ebit), bpa: Math.round(((ebit + FIN[y.periodo]) * 0.795) / ACC[y.periodo] * 100) / 100 };
    if (y.periodo === hasta) break;
  }
  return out;
}
export default {
  anios,
  // WACC: bono a 10 años 4,93 % (Tesoro, 10-dic-26); beta 0,90 (ajustada mensual de 5 años 0,89; semanal de 5 años 0,85; semanal de 2 años 0,68);
  // deuda ≈6 % del valor a mercado tras la recompra acelerada (≈735 M de deuda bruta sobre ≈11.400 M), coste 5,0 % (SOFR + diferencial de la línea).
  wacc: { tasa_libre_pct: 4.93, beta: 0.9, prima_mercado_pct: 5.5, prima_adicional_pct: 0, coste_deuda_pct: 5.0, tasa_impositiva_pct: 21, peso_deuda_pct: 6 },
  terminal: { metodo: 'media', crecimiento_pct: 3.0, multiplo_salida: 17 },
  etapa2: { usar: false, anios: 10, margen_final_pct: null },
  casos,
  pesos: { dcf: 40, comparables: 20, transacciones: 0, suma_partes: 0, escenarios: 40 },
  puente_ingresos: [
    { periodo: '2026e', volumen_pct: -1.5, precio_pct: 1.5, otros_pct: 4.7 },
    { periodo: '2027e', volumen_pct: 1.0, precio_pct: 1.7, otros_pct: 4.3 },
    { periodo: '2028e', volumen_pct: 2.0, precio_pct: 2.0, otros_pct: 0.5 },
    { periodo: '2029e', volumen_pct: 1.5, precio_pct: 2.0, otros_pct: 0.5 },
    { periodo: '2030e', volumen_pct: 1.0, precio_pct: 2.0, otros_pct: 0.5 },
  ],
  mercado_final: null,
};

if (process.argv[1] && process.argv[1].endsWith('supuestos.mjs')) {
  for (const c of casos) console.log(c.escenario, JSON.stringify(bpa(c)));
}
