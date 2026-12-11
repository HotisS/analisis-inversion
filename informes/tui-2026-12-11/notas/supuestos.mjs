// Supuestos numéricos del analista (TUI AG, corte 2026-12-11, tras los resultados de FY2026). Cuentas consolidadas NIIF en millones
// de EUR; ejercicio a 30-sep. El DCF es el de las sociedades consolidadas SIN el resultado de las participadas (TUI Cruises,
// sociedades conjuntas de hoteles), que el motor saca del EBITDA y se valoran en el puente (asociadas) por múltiplo de su beneficio.
// Margen EBITDA sin participadas (EBITDA publicado − participadas + no recurrentes): FY2023 7,0 %, FY2024 7,6 %, FY2025 7,5 %,
// FY2026 7,3 % (1.704 M, con ≈ 70 M de costes puntuales de Irán y Jamaica: 7,6 % sin ellos) [A16, A17].
// FY2027e: guía de EBIT subyacente de 1.300-1.500 M [A17]; nuestro base, 1.374 M (parte media-baja).
// Capex = inversión en inmovilizado (920 M en FY2026, 3,9 % de las ventas) + altas de derechos de uso (aviones arrendados).
const crec = [1.5, 3.5, 4.0, 3.5, 3.0, 3.0, 2.5, 2.5];
const margen = [7.55, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7];
const capex = [4.9, 4.8, 4.6, 4.5, 4.4, 4.3, 4.3, 4.3];
export const anios = crec.map((g, i) => ({
  periodo: `FY${2027 + i}e`,
  crecimiento_pct: g,
  margen_ebitda_pct: margen[i],
  amortizacion_pct_ventas: 4.0,
  capex_pct_ventas: capex[i],
  nwc_pct_ventas: -20.5,
  tasa_impositiva_pct: 20,
  fijo: false,
}));

const S = {
  anios,
  wacc: { tasa_libre_pct: 3.24, beta: 1.30, prima_mercado_pct: 5.5, prima_adicional_pct: 1.5, coste_deuda_pct: 6.0, tasa_impositiva_pct: 20, peso_deuda_pct: 45 },
  terminal: { metodo: 'gordon', crecimiento_pct: 2.0, multiplo_salida: 6.0 },
  etapa2: { usar: false, anios: 5, margen_final_pct: null },
  puente_ingresos: [
    { periodo: 'FY2027e', volumen_pct: -0.5, precio_pct: 2.0, otros_pct: 0 },
    { periodo: 'FY2028e', volumen_pct: 1.5, precio_pct: 2.0, otros_pct: 0 },
    { periodo: 'FY2029e', volumen_pct: 2.0, precio_pct: 2.0, otros_pct: 0 },
    { periodo: 'FY2030e', volumen_pct: 1.5, precio_pct: 2.0, otros_pct: 0 },
    { periodo: 'FY2031e', volumen_pct: 1.0, precio_pct: 2.0, otros_pct: 0 },
  ],
  // Mercado final: ingresos por exportación turística de Europa (707.000 M EUR en 2025 [B3]) creciendo un 4 % al año hasta 2031.
  mercado_final: { periodo: 'FY2031e', tamano: 895000 },
  casos: [
    { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -1.0, ajuste_margen_pp: -1.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: 1.5, multiplo_salida: null },
    { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
    { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 1.0, ajuste_margen_pp: 0.7, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null },
  ],
  pesos: { dcf: 50, comparables: 15, transacciones: 0, suma_partes: 0, escenarios: 35 },
  // BPA publicado (básico), igual que la historia del PER. Por año:
  // ajustes = partidas separadas + amortización de compras (FY2026: 34,8 + 18,9 = 53,7 M [A16]; costes del programa de ahorros en FY2027);
  // participadas = resultado por puesta en equivalencia (FY2026: 478,0 M, de ellos TUI Cruises 355 M con 40 M de coste de la guerra de
  // Irán; Mein Schiff Flow todo el año en FY2027 [A17]); fin = resultado financiero neto (FY2026: −293 M sin coberturas de tipos;
  // la deuda neta sube 400-500 M en FY2027 [A16]); impuesto del 19 % (FY2026: 19,4 %); minoritarios (familia Riu: 199 M en FY2026).
  bpa: {
    ajustes: { FY2027e: 50, FY2028e: 40 },
    participadas: { Bajista: { FY2027e: 500, FY2028e: 510 }, Base: { FY2027e: 530, FY2028e: 560 }, Alcista: { FY2027e: 545, FY2028e: 590 } },
    fin: { FY2027e: -310, FY2028e: -320 },
    minoritarios: { Bajista: { FY2027e: 195, FY2028e: 200 }, Base: { FY2027e: 205, FY2028e: 212 }, Alcista: { FY2027e: 212, FY2028e: 225 } },
    impuesto_pct: 19,
    acciones: 507.4,
  },
};
export default S;

const VENTAS_FY2026 = 23433.6;
export function bpa(caso = 'Base', hasta = 2) {
  const c = S.casos.find((x) => x.escenario === caso);
  let v = VENTAS_FY2026; let r = null;
  for (let i = 0; i < hasta; i++) {
    const a = S.anios[i];
    const k = a.fijo ? 0 : 1;
    v = v * (1 + (a.crecimiento_pct + k * c.ajuste_crecimiento_pp) / 100);
    const ebitda = v * (a.margen_ebitda_pct + k * c.ajuste_margen_pp) / 100;
    const amort = v * a.amortizacion_pct_ventas / 100;
    const ebitSin = ebitda - amort;
    const part = S.bpa.participadas[caso][a.periodo];
    const ebitSub = ebitSin + part;
    const ebitPub = ebitSub - S.bpa.ajustes[a.periodo];
    const bai = ebitPub + S.bpa.fin[a.periodo];
    const imp = Math.max(0, bai * S.bpa.impuesto_pct / 100);
    const neto = bai - imp - S.bpa.minoritarios[caso][a.periodo];
    r = { periodo: a.periodo, ventas: v, ebitda, ebit_sin_participadas: ebitSin, participadas: part, ebit_subyacente: ebitSub, ebit: ebitPub, bai, neto, acciones: S.bpa.acciones, bpa: neto / S.bpa.acciones };
  }
  return r;
}
