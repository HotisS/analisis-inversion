// Parte del analista (ResMed, corte 2026-12-11; iteración tras el 1T FY2027). Citas con la letra de la nota: [A3] = fuente 3 de A.json; [P1] = fuente propia.
import S, { bpa } from './supuestos.mjs';

// Historia adelantada del PER (cierre a 30 de junio ÷ BPA normalizado del ejercicio siguiente, sin no recurrentes) [D1, A1, A2]:
// FY2019 28,6x; FY2020 39,9x; FY2021 46,5x; FY2022 34,4x; FY2023 29,8x; FY2024 20,9x; FY2025 23,8x (iteración del 14-oct, sin cambios);
// FY2026: cierre de 194,88 USD ÷ nuestro BPA de FY2027e.
const PRECIO = 231.33; // cierre del 10-dic-2026 (la sesión del 11-dic no había abierto a la hora del corte) [D1]
const b27 = bpa('Base', 1).bpa;
const adel = { FY2019: 28.6, FY2020: 39.9, FY2021: 46.5, FY2022: 34.4, FY2023: 29.8, FY2024: 20.9, FY2025: 23.8, FY2026: Math.round(194.88 / b27 * 10) / 10 };
const cinco = ['FY2022', 'FY2023', 'FY2024', 'FY2025', 'FY2026'].map((k) => adel[k]).sort((x, y) => x - y);
export const PERH = { adel, b27, actual: Math.round(PRECIO / b27 * 10) / 10, mediana: cinco[2], minimo: cinco[0], media: Math.round(Object.values(adel).reduce((x, y) => x + y, 0) / 8 * 10) / 10 };

let T = {};
try { T = (await import('./textos.mjs')).default; } catch (e) { console.error('textos.mjs:', e.message); T = {}; }

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'USD', divisa_cotizacion: 'USD', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 6, etiqueta_ejercicio: 'fin', normas_contables: 'US GAAP', formato_cuenta: 'funcion',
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
      veredicto: T.veredicto ?? 'En parte',
      justificacion: T.sostenibilidad_justificacion ?? null,
    },
    lectura: T.dcf_lectura ?? null,
    confianza: 'Media',
  },
  escenarios: { casos: S.casos.map((c) => ({ ...c, narrativa: T.narrativas?.[c.escenario] ?? null })), comentario: T.escenarios_comentario ?? null, confianza: 'Media' },
  suma_partes: { aplica: false, descuento_holding_pct: 0, partes: [], comentario: 'No aplica: el software (12 % de las ventas, y menos tras vender MatrixCare) no cambia la valoración; MatrixCare se valora en el puente por su precio de venta.', confianza: 'Media' },
  valoracion: {
    // Puente al 30-sep-2026 (10-Q del 1T27). Acciones: 140,66 M en circulación el 26-oct-2026 (sin recompras entre el 30-sep y el 26-oct:
    // la autocartera no cambia) + 0,42 M de dilución (diluidas − básicas del 1T27) − ≈ 0,39 M que faltan por entregar de la recompra acelerada (90 M ya pagados) = 140,7 M.
    // otros_ajustes = dividendo de 0,66 USD declarado el 29-oct y pagadero el 17-dic (≈ 93 M), ya fuera del precio (ex-dividendo el 11-nov) y todavía en la caja.
    puente: { fecha: '2026-09-30', deuda_financiera: 409.6, arrendamientos: 0, caja: 1010.7, minoritarios: 0, pensiones: 0, asociadas: 0, otros_ajustes: 93 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran, T12m with sustainable payout)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx [D7]' },
    pesos: S.pesos,
    objetivo_12m: {
      ejercicio: '2028e',
      casos: T.casos_12m ?? [],
      per_historico: {
        base: 'adelantado', base_bpa: 'ajustado', actual: PERH.actual, mediana_5a: PERH.mediana, minimo_5a: PERH.minimo, media_larga: PERH.media, excluidos: T.per_excluidos ?? null,
        v2: { mediana_5a: 28.2, minimo_5a: 18.0, media_larga: 36.0, excluidos: T.per_excluidos_v2 ?? null },
      },
      comparables_per: { mediana: 15.3 },
      base_bpa: 'ajustado',
      consenso: { bpa_ano1: 12.14, bpa_ano2: 13.2, objetivo_medio: 267.18, objetivo_min: 233, objetivo_max: 320, analistas: 12, tendencia_3m: 'subidas', fuente: 'Zacks vía Nasdaq (BPA no GAAP, 8 y 7 analistas; objetivos de 12 analistas, 10-dic-2026) [D3]' },
      diferencia_consenso: T.diferencia_consenso ?? null,
      media: null,
      comentario: T.objetivo_comentario ?? null,
    },
    comentario: T.valoracion_comentario ?? null,
    confianza: 'Media',
  },
  resumen: { ...(T.resumen ?? {}), confianza: 'Media' },
  fuentes: T.fuentes ?? [],
};
