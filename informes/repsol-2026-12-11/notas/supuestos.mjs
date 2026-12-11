// Supuestos numéricos del analista (Repsol, corte 2026-12-11, tras el 3T26 del 29-oct). Millones de EUR; ejercicio natural.
// BASE DE BPA: AJUSTADA, la misma en la historia del PER y en los escenarios:
//   BPA ajustado = (beneficio neto ajustado CCS − cupón de los híbridos) ÷ acciones.
//   Beneficio ajustado CCS = sin efecto inventario (valoración a coste de reposición) ni partidas especiales (deterioros, provisiones).
// El DCF parte de 2025 (ventas 54.861 M). El margen EBITDA de la proyección es el ajustado CCS (2025: 6.171 M = 11,2 %), no el
// publicado de las cuentas (5.148 M, con efecto inventario negativo y deterioros) [A1, A4].
// Cuadre del BPA con 2025: (6.171 − 2.439 − ≈ −18 de financiero) × (1 − 36 %) + 476 participadas − 310 minoritarios − 67 cupón
//   = 2.501 M ÷ 1.132 M acciones = 2,21 € (real ajustado 2025: (2.568 − 67) ÷ 1.132 = 2,21 €) [A4].
// Brent: 2026e ≈ 92 $ (9M 93,9 $); 2027e ≈ 80 $ y 2028e ≈ 73 $ (futuros del 10-dic: dic-27 77,7 $; dic-28 72,0 $) [B7].
// Margen de refino (indicador España): 3T26 36,2 $, 9M 20,6 $; 2027e ≈ 15 $ (la dirección planifica con 19 $); 2028e ≈ 10 $
//   (media 2022-2025: 10,3 $) [A1, A9].
const crec = [32.0, -12.0, -7.0, 1.5, 1.5, 1.5, 1.5, 1.5];
const margen = [18.5, 15.0, 13.0, 12.8, 12.6, 12.5, 12.5, 12.5];
const amort = [3.5, 4.0, 4.4, 4.5, 4.6, 4.6, 4.6, 4.6];
const capex = [4.9, 6.0, 6.0, 5.6, 5.3, 5.0, 4.9, 4.8];
export const anios = crec.map((g, i) => ({
  periodo: `${2026 + i}e`,
  crecimiento_pct: g,
  margen_ebitda_pct: margen[i],
  amortizacion_pct_ventas: amort[i],
  capex_pct_ventas: capex[i],
  nwc_pct_ventas: i === 0 ? 5.0 : (i === 1 ? 4.0 : 3.5),
  tasa_impositiva_pct: i === 0 ? 33 : 32,
  fijo: i === 0,
}));

const S = {
  anios,
  // Beta 1,0: la medida frente al IBEX (0,21 mensual; 0,47 ajustada) no recoge el riesgo del crudo; usamos la del sector europeo
  // de integradas (≈ 1,0). Prima adicional 1,5 puntos por la exposición a materias primas y a la regulación española (impuestos
  // extraordinarios de 2023-2024).
  wacc: { tasa_libre_pct: 3.24, beta: 1.0, prima_mercado_pct: 5.5, prima_adicional_pct: 1.5, coste_deuda_pct: 4.0, tasa_impositiva_pct: 25, peso_deuda_pct: 15 },
  terminal: { metodo: 'gordon', crecimiento_pct: 1.0, multiplo_salida: 4.0 },
  etapa2: { usar: false, anios: 5, margen_final_pct: null },
  puente_ingresos: [
    { periodo: '2026e', volumen_pct: 4.0, precio_pct: 28.0, otros_pct: 0 },
    { periodo: '2027e', volumen_pct: 1.0, precio_pct: -13.0, otros_pct: 0 },
    { periodo: '2028e', volumen_pct: 1.0, precio_pct: -8.0, otros_pct: 0 },
    { periodo: '2029e', volumen_pct: 0.5, precio_pct: 1.0, otros_pct: 0 },
    { periodo: '2030e', volumen_pct: 0.0, precio_pct: 1.5, otros_pct: 0 },
  ],
  mercado_final: null,
  casos: [
    { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -3.0, ajuste_margen_pp: -2.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: 0.5, multiplo_salida: null },
    { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
    { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 3.0, ajuste_margen_pp: 2.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
  ],
  pesos: { dcf: 45, comparables: 10, transacciones: 0, suma_partes: 0, escenarios: 45 },
  // Bajo el EBIT ajustado: resultado financiero recurrente (−150 M: caja neta sin arrendamientos de 633 M, intereses de
  // arrendamientos y bonos [A1]); impuesto efectivo ajustado (33 % en 2026, 32 % después: upstream con tipos altos; 2025: 36 %);
  // participadas (Libia, YPF Gas, Perú… ≈ 450 M; 2025: 476 M); minoritarios ajustados (EIG en upstream, Renovables; 2025: 310 M,
  // más con el crudo alto); cupón de los híbridos (3.074 M de obligaciones perpetuas: ≈ 70 M).
  // Acciones: 1.072,2 M tras la amortización del 26-oct, menos ≈ 32 M de la tercera recompra (950 M anunciados antes de fin de
  // año; 13,05 M compradas hasta el 17-nov por 390,8 M): 1.040 M [A1, C3].
  bpa: {
    fin: -150,
    participadas: { Bajista: { '2027e': 400, '2028e': 380 }, Base: { '2027e': 450, '2028e': 420 }, Alcista: { '2027e': 480, '2028e': 460 } },
    minoritarios: { Bajista: { '2027e': 330, '2028e': 290 }, Base: { '2027e': 380, '2028e': 340 }, Alcista: { '2027e': 420, '2028e': 380 } },
    cupon_hibridos: 70,
    impuesto_pct: { '2026e': 33, '2027e': 32, '2028e': 32 },
    acciones: 1040,
  },
};
export default S;

export const VENTAS_2025 = 54861;
export function bpa(caso = 'Base', hasta = 3) {
  const c = S.casos.find((x) => x.escenario === caso);
  let v = VENTAS_2025; let r = null;
  for (let i = 0; i < hasta; i++) {
    const a = S.anios[i];
    const k = a.fijo ? 0 : 1;
    v = v * (1 + (a.crecimiento_pct + k * c.ajuste_crecimiento_pp) / 100);
    const ebitda = v * (a.margen_ebitda_pct + k * c.ajuste_margen_pp) / 100;
    const am = v * a.amortizacion_pct_ventas / 100;
    const ebit = ebitda - am;
    const bai = ebit + S.bpa.fin;
    const imp = bai * (S.bpa.impuesto_pct[a.periodo] ?? 32) / 100;
    const part = S.bpa.participadas[caso]?.[a.periodo] ?? 450;
    const mino = S.bpa.minoritarios[caso]?.[a.periodo] ?? 380;
    const neto = bai - imp + part - mino - S.bpa.cupon_hibridos;
    r = { periodo: a.periodo, ventas: v, ebitda, ebit, bai, neto, acciones: S.bpa.acciones, bpa: neto / S.bpa.acciones };
  }
  return r;
}
