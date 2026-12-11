// Supuestos del DCF y de los escenarios (Deckers, corte 2026-12-11). Millones de USD; ejercicio a 31 de marzo, etiqueta «fin».
// Base: FY2026 real (ventas 5.472 M; EBITDA 1.338,7 M, 24,5 %; EBIT 1.262,9 M, 23,1 %).
// FY2027e (fijo: dos trimestres publicados y guía del 22-oct): ventas 5.700-5.725 M (+4,2-4,6 %), margen operativo ≈ 23 %
// con ≈ 88 M de devoluciones de aranceles IEEPA (≈ 21,5 % sin ellas), amortización ≈ 1,3 % (36 M en el 1S27), tipo 23 %.
// FY2028e: consenso de ventas +5,7 % (Yahoo, 10-dic); base +5,0 %: HOKA a un dígito alto y UGG a un dígito bajo, como en la
// guía revisada, y un 3T27 a un dígito bajo. Margen EBITDA 23,0 % (operativo ≈ 21,5 %, el subyacente de FY2027 sin devoluciones).
// FY2029e-FY2030e +5,5 %: algo por debajo del marco de mayo de 2026 (un dígito alto hasta FY2030), que la dirección no confirmó.
// Capex: guía de julio 145-155 M (2,5 %); 1S27 37 M. Circulante comercial a marzo 7,7 % (FY2026) y 8,2 % (FY2025).

export const modelo = [
  //  periodo     crec  margen amort capex  nwc  tasa  fijo
  ['FY2027e', 4.4, 24.3, 1.3, 2.5, 8.0, 23.0, true],
  ['FY2028e', 5.0, 23.0, 1.5, 2.4, 8.0, 23.0, false],
  ['FY2029e', 5.5, 23.0, 1.6, 2.3, 8.0, 23.0, false],
  ['FY2030e', 5.5, 23.0, 1.7, 2.2, 8.0, 23.0, false],
  ['FY2031e', 5.0, 23.0, 1.8, 2.1, 8.0, 23.0, false],
  ['FY2032e', 4.5, 23.0, 1.9, 2.0, 8.0, 23.0, false],
  ['FY2033e', 4.0, 23.0, 1.9, 2.0, 8.0, 23.0, false],
  ['FY2034e', 3.5, 23.0, 1.9, 2.0, 8.0, 23.0, false],
];

export const anios = modelo.map(([periodo, crecimiento_pct, margen_ebitda_pct, amortizacion_pct_ventas, capex_pct_ventas, nwc_pct_ventas, tasa_impositiva_pct, fijo]) => ({
  periodo, crecimiento_pct, margen_ebitda_pct, amortizacion_pct_ventas, capex_pct_ventas, nwc_pct_ventas, tasa_impositiva_pct, fijo,
}));

// Tasa libre: Tesoro a 10 años del 10-dic-2026, 4,93 % [D39]. Beta ajustada (Blume) mensual a 5 años frente al SPY, 1,11 [D45];
// Damodaran (calzado) 1,00 corregida por caja [D14]. Sin deuda financiera: peso de la deuda 0.
export const wacc = { tasa_libre_pct: 4.93, beta: 1.11, prima_mercado_pct: 5.5, prima_adicional_pct: 0, coste_deuda_pct: 6.0, tasa_impositiva_pct: 23.0, peso_deuda_pct: 0 };
export const terminal = { metodo: 'gordon', crecimiento_pct: 3.0, multiplo_salida: 9.0 };
export const etapa2 = { usar: false, anios: 10, margen_final_pct: null };

export const casos = [
  // Bajista: HOKA deja de crecer como Crocs con HEYDUDE o Nike en FY2025, UGG pasa de moda y las promociones de EE. UU. siguen:
  // ventas casi planas siete años y cuatro puntos menos de margen (el EBIT volvería al 16-18 % de FY2019-FY2022).
  { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -5.5, ajuste_margen_pp: -4.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: 2.5, multiplo_salida: null, perfil: [] },
  { escenario: 'Base', probabilidad_pct: 55, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null, perfil: [] },
  // Alcista: HOKA vuelve al +doble dígito fuera de EE. UU., se limpian las promociones y el margen recupera el 24 % sin devoluciones.
  { escenario: 'Alcista', probabilidad_pct: 20, ajuste_crecimiento_pp: 2.0, ajuste_margen_pp: 1.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null, perfil: [] },
];

export const pesos = { dcf: 55, comparables: 20, transacciones: 0, suma_partes: 0, escenarios: 25 };

export const referencia_mercado = { mercado: 'S&P 500 (prima implícita mensual de Damodaran, T12m con payout sostenible)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx, diciembre de 2026 [D40]' };

// ---- BPA propio de FY2029e (ejercicio objetivo a 12 meses: FY2028 cierra el 31-mar-2028, 15,6 meses después del corte) ----
// Fórmula: (ventas × margen EBITDA − amortización + resultado financiero) × (1 − 23 %) ÷ 133,92 M de acciones (30-sep-2026 con
// dilución), sin recompras futuras. Resultado financiero recurrente: +45 M (1S27: 27,7 M de ingresos financieros netos, de ellos
// 3,0 M de intereses de aranceles; caja menor tras las recompras). Cuadre con FY2026: (1.262,9 + 63,5) × 77,2 % ÷ 145,8 = 7,02 USD.
const ACC = 133.92, FIN = 45, T = 0.23;
const vFY27 = 5472.3 * 1.044;
function bpa(dg, dm) {
  let v = vFY27; const out = {};
  for (const [p, g, m, a] of [['FY2028e', 5.0, 23.0, 1.5], ['FY2029e', 5.5, 23.0, 1.6]]) {
    v *= 1 + (g + dg) / 100;
    const ebit = v * (m + dm - a) / 100;
    out[p] = { ventas: v, ebit, bn: (ebit + FIN) * (1 - T), bpa: (ebit + FIN) * (1 - T) / ACC };
  }
  return out;
}
export const bpa_casos = { Bajista: bpa(-5.5, -4.0), Base: bpa(0, 0), Alcista: bpa(2.0, 1.0) };
// FY2027e (en curso, para el último cierre de la historia adelantada): EBIT 23,0 % de 5.713 M; resultado financiero ≈ 55 M
// (1S27 27,7 M + 4,7 M de intereses de aranceles del 3T + ≈ 23 M del 2S); acciones medias ≈ 135,2 M (1S 136,9 M; 2S ≈ 133,5 M).
export const bpa_fy2027e = Math.round(((vFY27 * 0.23 + 55) * (1 - T) / 135.2) * 100) / 100;

if (process.argv[1] && process.argv[1].endsWith('supuestos.mjs')) {
  for (const [k, x] of Object.entries(bpa_casos)) console.log(k, Object.entries(x).map(([p, y]) => `${p}: ventas ${y.ventas.toFixed(0)} EBIT ${y.ebit.toFixed(0)} BN ${y.bn.toFixed(0)} BPA ${y.bpa.toFixed(2)}`).join(' | '));
  console.log('BPA FY2027e', bpa_fy2027e);
}
