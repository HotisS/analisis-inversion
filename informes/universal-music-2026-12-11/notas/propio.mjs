// Parte del analista (Universal Music Group, corte 2026-12-11). Citas [n] a la lista común de fuentes (construir-notas.mjs).
import S from './supuestos.mjs';

let T = {};
try { T = (await import('./textos-dic26.mjs')).default; } catch (e) { console.error('textos-dic26.mjs:', e.message); T = {}; }
let R = null;
try { R = (await import('./resumen.mjs')).default; } catch (e) { console.error('resumen.mjs:', e.message); }

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'EUR', divisa_cotizacion: 'EUR', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 12, etiqueta_ejercicio: 'fin', normas_contables: 'NIIF-UE', formato_cuenta: 'funcion',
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
  suma_partes: { aplica: false, descuento_holding_pct: 0, partes: [], comentario: T.suma_partes_comentario ?? null, confianza: 'Media' },
  valoracion: {
    puente: { fecha: '2026-06-30', deuda_financiera: 4131, arrendamientos: 570, caja: 0, minoritarios: 25, pensiones: 0, asociadas: 3211, otros_ajustes: 696 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran, T12m with sustainable payout; vale para mercados desarrollados)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx [27]' },
    pesos: S.pesos,
    objetivo_12m: {
      ejercicio: '2028e', base_bpa: 'ajustado',
      casos: ['Bajista', 'Base', 'Alcista'].map((e) => ({ escenario: e, metrica: 'PER 2028e', beneficio_por_accion: S.bpa_12m[e], multiplo: null, precio: null, justificacion: T.casos_12m?.[e] ?? null })),
      per_historico: {
        base: 'adelantado', base_bpa: 'ajustado', anios: 5, actual: 15.54, mediana_5a: 25.87, minimo_5a: 22.45, media_larga: 26.04, excluidos: T.per_excluidos ?? null,
        v2: { mediana_5a: 28.14, minimo_5a: 21.58, media_larga: 28.11, excluidos: T.per_excluidos_v2 ?? null },
      },
      comparables_per: { mediana: 15.4 },
      consenso: { bpa_ano1: 1.00, bpa_ano2: 1.10, objetivo_medio: 21.27, objetivo_min: 12.0, objetivo_max: 40.0, analistas: 21, tendencia_3m: 'estables', fuente: 'BPA ajustado y objetivos de Yahoo Finance (17-18 analistas de BPA, 21 de objetivo; BPA de 2026e y 2027e 1,000 y 1,094 hace 90 días) [7]; 21 analistas y objetivo medio de 21,27 EUR en MarketScreener (21,49 a mediados de octubre) [8]' },
      diferencia_consenso: T.diferencia_consenso ?? null,
      media: T.media_12m ?? null,
      comentario: T.objetivo_comentario ?? null,
    },
    comentario: T.valoracion_comentario ?? null,
    confianza: 'Media',
  },
  resumen: { ...(R ?? { recomendacion: 'Comprar', conviccion: 'Media', horizonte: '12 meses' }), confianza: 'Media' },
  fuentes: T.fuentes ?? [],
};
