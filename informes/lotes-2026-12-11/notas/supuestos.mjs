// Supuestos numéricos (Lotes, corte 2026-12-11). Base: 2025 real (33.783,4 M TWD de ventas) [A1, A20].
// 2026e fijo: enero-noviembre 35.405,9 M (ventas mensuales oficiales) + diciembre ≈ 3.500 M (guía de un 4T26 algo por encima
// del 3T26: 9.957,6 M) = 38.906 M (+15,2 %).
// 2027e +22 % (la empresa espera que servidores, el 53 % de las ventas, crezcan más que en 2026 (+63 % en 9M26); PC −10 %;
// consenso +30 %); 2028e +10 %; 2029e −8 % (digestión del ciclo de servidores, como 2023: −9,7 %); después 5, 5, 4,5, 4, 3,5 y 3 %.
const crec = [15.2, 22, 10, -8, 5, 5, 4.5, 4, 3.5, 3];
// Margen EBITDA: 9M26 34,0 % (EBIT 7.094,6 + D&A 2.722,4 sobre 28.854,0); 4T26 con margen bruto del 45,5 % y gastos ≈ 2.300 M →
// 2026e 33,8 %. 2027e 35 %: margen bruto ≈ 46 % (no vuelve al 50 % por QD) y gastos de 2.200-2.500 M por trimestre (guía);
// 2028e 36 % con Venice y Oak Stream a volumen; 34 % en la digestión de 2029 y 35 % después (2021-2025: 27,6-41,6 %; media 36,3 %).
const margen = [33.8, 35, 36, 34, 35, 35, 35, 35, 35, 35];
// Amortización: 7,7 % de las ventas en 2025 y 9,4 % en 9M26 (Vietnam, derechos de uso); baja hacia el 8 %.
const amort = [9.6, 9.2, 8.9, 9.5, 9.0, 8.7, 8.5, 8.3, 8.1, 8.0];
// Capex (con altas de derechos de uso): 9M26 4.454,8 M + 302,6 M de derechos de uso; 2026e ≈ 5.850 M (15 %); 12 % y 10 % en
// 2027-2028 (Vietnam, QD al doble, NPO); 8 % en la digestión; 8,5 % después (por encima de la amortización del último año).
const capex = [15.0, 12.0, 10.0, 8.0, 8.5, 8.5, 8.5, 8.5, 8.5, 8.5];
const anios = crec.map((g, i) => ({
  periodo: `${2026 + i}e`,
  crecimiento_pct: g,
  margen_ebitda_pct: margen[i],
  amortizacion_pct_ventas: amort[i],
  capex_pct_ventas: capex[i],
  nwc_pct_ventas: 44,
  tasa_impositiva_pct: 22,
  fijo: i === 0,
}));

export default {
  anios,
  wacc: { tasa_libre_pct: 1.88, beta: 1.1, prima_mercado_pct: 5.5, prima_adicional_pct: 1.5, coste_deuda_pct: 2.0, tasa_impositiva_pct: 22, peso_deuda_pct: 0 },
  terminal: { metodo: 'gordon', crecimiento_pct: 1.4, multiplo_salida: 10 },
  etapa2: { usar: false, anios: 5, margen_final_pct: null },
  puente_ingresos: [
    { periodo: '2026e', volumen_pct: 10, precio_pct: 3, otros_pct: 2.2 },
    { periodo: '2027e', volumen_pct: 12, precio_pct: 8, otros_pct: 2 },
    { periodo: '2028e', volumen_pct: 7, precio_pct: 3, otros_pct: 0 },
    { periodo: '2029e', volumen_pct: -6, precio_pct: -2, otros_pct: 0 },
    { periodo: '2030e', volumen_pct: 4, precio_pct: 1, otros_pct: 0 },
  ],
  mercado_final: null,
  casos: [
    { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -2, ajuste_margen_pp: -3, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null,
      perfil: [{ periodo: '2027e', crecimiento_pp: -14, margen_pp: -4 }, { periodo: '2028e', crecimiento_pp: -12, margen_pp: -5 }] },
    { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
    { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 1, ajuste_margen_pp: 2, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null,
      perfil: [{ periodo: '2027e', crecimiento_pp: 8, margen_pp: 2 }, { periodo: '2028e', crecimiento_pp: 6, margen_pp: 2 }] },
  ],
  pesos: { dcf: 40, comparables: 30, transacciones: 0, suma_partes: 0, escenarios: 30 },
};
