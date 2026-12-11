// Parte del analista (Hershey, corte 2026-12-11; tras el 3T26 del 29-oct y la compra de BUILT del 3-dic). Citas con la letra de la nota:
// [A22] = fuente 22 de A.json; [P1] = fuente propia.
import S from './supuestos.mjs';

let T = {};
try { T = (await import('./textos.mjs')).default; } catch (e) { console.error('textos.mjs:', e.message); T = {}; }

const PRECIO = 178.69; // cierre del 10-dic-2026 (la sesión del 11-dic no había abierto a la hora del corte) [D1]
// Historia del PER adelantada con el BPA AJUSTADO (cierre de cada año ÷ BPA ajustado real del año siguiente) [D1, A4, A9-A14]
const cierres = { 2018: 107.18, 2019: 146.98, 2020: 152.33, 2021: 193.47, 2022: 231.57, 2023: 186.44, 2024: 169.35, 2025: 181.98 };
const bpaSig = { 2018: 5.78, 2019: 6.29, 2020: 7.19, 2021: 8.52, 2022: 9.59, 2023: 9.37, 2024: 6.31, 2025: S.bpa26 };
const per = Object.fromEntries(Object.keys(cierres).map((y) => [y, cierres[y] / bpaSig[y]]));
const usados5 = ['2020', '2021', '2022', '2023', '2025'].map((y) => per[y]); // 2024 fuera (BPA de 2025 hundido por el cacao)
const usados8 = ['2018', '2019', '2020', '2021', '2022', '2023', '2025'].map((y) => per[y]);
const med = (v) => { const s = [...v].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const r1 = (x) => Math.round(x * 10) / 10;
export const PERH = { per, actual: r1(PRECIO / S.bpa27), mediana: r1(med(usados5)), minimo: r1(Math.min(...usados5)), media: r1(usados8.reduce((a, b) => a + b, 0) / usados8.length) };

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'USD', divisa_cotizacion: 'USD', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 12, etiqueta_ejercicio: 'fin', normas_contables: 'US GAAP', formato_cuenta: 'funcion',
    limitaciones: T.limitaciones ?? null,
    controles_explicados: T.controles_explicados ?? [],
    huecos: T.huecos ?? [],
  },
  _parches: [...(T.parches ?? [])],
  huecos_resueltos: T.huecos_resueltos ?? [],
  ...(T.secciones ?? {}),
  dcf: {
    anios: S.anios, wacc: S.wacc, terminal: S.terminal,
    etapa2: { ...S.etapa2, justificacion: null }, mitad_de_anio: true,
    justificacion: T.dcf_justificacion ?? null,
    sostenibilidad: {
      puente_ingresos: S.puente_ingresos.map((p) => ({ ...p, comentario: T.puente_comentarios?.[p.periodo] ?? null })),
      mercado_final: S.mercado_final,
      veredicto: T.veredicto ?? 'Sí',
      justificacion: T.sostenibilidad_justificacion ?? null,
    },
    lectura: T.dcf_lectura ?? null,
    confianza: 'Media',
  },
  escenarios: { casos: S.casos.map((c) => ({ ...c, narrativa: T.narrativas?.[c.escenario] ?? null })), comentario: T.escenarios_comentario ?? null, confianza: 'Media' },
  suma_partes: { aplica: false, descuento_holding_pct: 0, partes: [], comentario: 'No aplica: la confitería de Norteamérica da el 91 % del resultado de los segmentos y los snacks salados (9 %) no cambian el valor lo bastante para justificar una valoración por partes con comparables propios. BUILT (proteína) aún no está cerrada.', confianza: 'Alta' },
  valoracion: {
    puente: { fecha: '2026-09-27', deuda_financiera: 5126.5, arrendamientos: 0, caja: 676.7, minoritarios: 0, pensiones: 66, asociadas: 0, otros_ajustes: 0 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran, T12m with sustainable payout)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx [P2]' },
    pesos: S.pesos,
    objetivo_12m: {
      ejercicio: '2028e',
      base_bpa: 'ajustado',
      casos: ['Bajista', 'Base', 'Alcista'].map((e) => ({ escenario: e, metrica: 'PER 2028e', beneficio_por_accion: S.bpa12m[e], multiplo: null, precio: null, justificacion: T.casos_12m?.[e] ?? null })),
      per_historico: {
        base: 'adelantado', base_bpa: 'ajustado', actual: PERH.actual, mediana_5a: PERH.mediana, minimo_5a: PERH.minimo, media_larga: PERH.media,
        excluidos: T.per_excluidos ?? null,
        v2: { mediana_5a: 24.2, minimo_5a: 18.1, media_larga: 23.2, excluidos: 'Historia al cierre con el BPA ajustado (cierre ÷ BPA ajustado del mismo año): 2017 24,2x (BPA 2017 de 4,69 USD derivado del +14,3 % de 2018); 2018 20,0x; 2019 25,4x; 2020 24,2x; 2021 26,9x; 2022 27,2x; 2023 19,4x; 2024 18,1x. Fuera 2025 (28,8x sobre un BPA de 6,31 USD hundido por el cacao récord).' },
      },
      comparables_per: { mediana: 19.4 },
      consenso: { bpa_ano1: 8.68, bpa_ano2: 9.45, objetivo_medio: 180.81, objetivo_min: 154, objetivo_max: 228, analistas: 21, tendencia_3m: 'recortes', fuente: 'Yahoo Finance (earningsTrend y objetivos, 11-dic-2026) [D2]; cambios de objetivo en Benzinga [D11]' },
      diferencia_consenso: T.diferencia_consenso ?? null,
      media: null,
      comentario: T.objetivo_comentario ?? null,
    },
    comentario: T.valoracion_comentario ?? null,
    confianza: 'Media',
  },
  bolsa: { contexto: T.contexto ?? null },
  catalizadores: T.catalizadores ?? null,
  riesgos: T.riesgos ?? null,
  preguntas: T.preguntas ?? null,
  resumen: { ...(T.resumen ?? {}), confianza: 'Media' },
  fuentes: [
    { id: 1, titulo: 'Daily Treasury Par Yield Curve Rates: 10 años al 4,93 % el 10-dic-2026', editor: 'U.S. Department of the Treasury', tipo: 'Primaria', fecha: '2026-12-10', url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026&page&_format=csv' },
    { id: 2, titulo: 'Implied ERP by month (ERPbymonth.xlsx): 4,62 % en diciembre de 2026', editor: 'Aswath Damodaran (NYU Stern)', tipo: 'Datos de mercado', fecha: '2026-12', url: 'https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPbymonth.xlsx' },
    { id: 3, titulo: 'Betas by sector (US): Food Processing', editor: 'Aswath Damodaran (NYU Stern)', tipo: 'Datos de mercado', fecha: '2026-01', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/Betas.html' },
    { id: 4, titulo: 'Informe value de Lindt & Sprüngli del 14-oct-2026 (ROIC y comparación directa)', editor: 'Elaboración propia (repositorio)', tipo: 'Analistas', fecha: '2026-10-14', url: 'informes/lindt-2026-10-14/' },
    { id: 5, titulo: 'Informe value de Hershey del 14-oct-2026 (iteración anterior)', editor: 'Elaboración propia (repositorio)', tipo: 'Analistas', fecha: '2026-10-14', url: 'informes/hershey-2026-10-14/' },
  ],
};
