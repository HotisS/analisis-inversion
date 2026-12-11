// Supuestos del DCF, escenarios y pesos de Hershey (corte 2026-12-11). USD, US GAAP, ejercicio natural.
// Margen EBITDA AJUSTADO (beneficio operativo ajustado + amortizaciones): el año base 2025 lleva 528,9 M de derivados y reorganización
// devueltos (no_recurrentes_en_ebitda). 2026e fijo con la guía del 29-oct-2026 (ventas ≈+5 %, BPA ajustado 8,58-8,74 USD con 0,25 de
// aranceles devueltos); tres trimestres publicados.
// Estimación del 2026e: beneficio operativo ajustado de 9M26 2.004 M + 4T26 implícito en la guía (≈530 M) = ≈2.534 M (20,6 %) + amortización
// ≈545 M (405 M en 9M26) = EBITDA ajustado ≈3.079 M, 25,1 % de 12.277 M. 0,5 puntos son aranceles devueltos que no se repiten.
// BUILT Brands (firmada el 30-nov-2026, cierre previsto en el 1T27) NO está en el DCF ni en el puente: se trata como neutra en valor
// (2.300 M netos de ventajas fiscales por un negocio que crece a doble dígito con margen EBITDA ≈35 %); sí se suma su aportación estimada
// al BPA de 2028e (ver bpa12m).
// Capex: guía 2026 ≈450 M (3,7 %); sube hacia la amortización (4,3 %) en el estado estacionario.
const a = (periodo, g, m, am, cx, fijo = false, t = 25.0) => ({ periodo, crecimiento_pct: g, margen_ebitda_pct: m, amortizacion_pct_ventas: am, capex_pct_ventas: cx, nwc_pct_ventas: 8.0, tasa_impositiva_pct: t, fijo });
export default {
  anios: [
    a('2026e', 5.0, 25.1, 4.4, 3.7, true),
    a('2027e', 2.5, 25.8, 4.4, 4.0),
    a('2028e', 3.0, 26.5, 4.3, 4.2),
    a('2029e', 3.0, 27.0, 4.3, 4.3),
    a('2030e', 3.0, 27.2, 4.3, 4.3),
    a('2031e', 3.0, 27.2, 4.3, 4.3),
    a('2032e', 3.0, 27.2, 4.3, 4.3),
    a('2033e', 2.5, 27.2, 4.3, 4.4),
  ],
  wacc: { tasa_libre_pct: 4.93, beta: 0.65, prima_mercado_pct: 5.5, prima_adicional_pct: 0, coste_deuda_pct: 5.0, tasa_impositiva_pct: 25.0, peso_deuda_pct: 14.0 },
  terminal: { metodo: 'gordon', crecimiento_pct: 2.5, multiplo_salida: 14 },
  etapa2: { usar: false, anios: 10, margen_final_pct: null },
  casos: [
    { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -2.0, ajuste_margen_pp: -2.5, ajuste_wacc_pp: 0.5, crecimiento_terminal_pct: null, multiplo_salida: null },
    { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
    { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 1.5, ajuste_margen_pp: 1.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
  ],
  pesos: { dcf: 50, comparables: 20, transacciones: 0, suma_partes: 0, escenarios: 30 },
  puente_ingresos: [
    { periodo: '2026e', volumen_pct: -7.0, precio_pct: 10.0, otros_pct: 2.0 },
    { periodo: '2027e', volumen_pct: 0.5, precio_pct: 1.5, otros_pct: 0.5 },
    { periodo: '2028e', volumen_pct: 1.0, precio_pct: 1.5, otros_pct: 0.5 },
    { periodo: '2029e', volumen_pct: 1.0, precio_pct: 1.5, otros_pct: 0.5 },
    { periodo: '2030e', volumen_pct: 1.0, precio_pct: 1.5, otros_pct: 0.5 },
  ],
  mercado_final: null,
  // BPA ajustado del ejercicio objetivo (2028e) = negocio actual + BUILT.
  // Negocio actual: ventas × margen EBITDA − amortización − intereses y otros gastos (≈215 M) − impuestos (25 %) ÷ 201,0 M acciones diluidas
  // (201,0 M en circulación a 26-oct-2026 + ≈0,7 M de dilución, menos recompras solo para compensarla: con BUILT la prioridad es reducir deuda).
  //   Base: 12.277 × 1,025 × 1,03 = 12.961 M; × 26,5 % = 3.435 − 557 − 215 = 2.663 × 0,75 = 1.997 / 201,0 = 9,94 USD.
  //   Bajista: 12.277 × 1,005 × 1,01 = 12.462; × 24,0 % = 2.991 − 536 − 215 = 2.240 × 0,75 / 201,0 = 8,36 USD.
  //   Alcista: 12.277 × 1,04 × 1,045 = 13.343; × 27,5 % = 3.669 − 574 − 215 = 2.880 × 0,75 / 201,0 = 10,75 USD.
  // BUILT en 2028e (estimación propia): ventas ≈640 M (500 × 1,15 × 1,12), EBITDA ≈35 % = 225 M, amortización ≈60 M, intereses de 2.800 M
  //   al ≈4,6 % = 129 M → ≈36 M antes de impuestos, 27 M netos = +0,13 USD (base); 0 en el bajista (crecimiento que se frena) y +0,20 en el alcista.
  // Cuadre con 2026e: 12.277 × 25,1 % = 3.082 − 540 − 205 = 2.337 × 0,75 / 201,7 = 8,69 USD (guía 8,58-8,74).
  // 2027e base: 12.584 × 25,8 % = 3.247 − 554 − 210 = 2.483 × 0,75 / 201,3 = 9,25 USD + ≈0,05 de BUILT (tres trimestres) = 9,30 USD.
  bpa26: 8.69,
  bpa27: 9.30,
  bpa12m: { Bajista: 8.36, Base: 10.07, Alcista: 10.95 },
};
