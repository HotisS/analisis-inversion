// Parte del analista (Chemed, corte 2026-12-11). Citas con la letra de la nota: [A3] = fuente 3 de A.json; [P1] = fuente propia.
let T = {};
try { T = (await import('./textos.mjs')).default; } catch (e) { console.error('textos.mjs:', e.message); T = {}; }

// Supuestos del DCF (2026e-2032e). 2026e fijo: 9M26 publicados (2.021,7 M) + 4T26 del consenso (711 M) = 2.733 M (+8,0 %);
// margen EBITDA limpio 16,7 % (EBIT 9M 270,2 + D&A 51,3 + 4T estimado ≈ 126 M + 9,5 M de litigios y compras devueltos).
// 2027e: VITAS +5-7 % y margen 18,5-19,5 % (conferencia de BofA), Roto-Rooter con 30-35 M de franquicias a margen < 10 %.
// Capex con las compras de franquicias normales (≈ 0,4 % de las ventas al año); las de 2026 (96 M) ya están en el puente.
const g = [8.0, 6.3, 6.0, 5.5, 5.0, 4.5, 4.0];
const m = [16.7, 17.2, 17.5, 17.8, 18.0, 18.0, 18.0];
const cx = [3.0, 3.0, 3.0, 2.8, 2.8, 2.8, 2.8];
const anios = g.map((c, i) => ({ periodo: `${2026 + i}e`, crecimiento_pct: c, margen_ebitda_pct: m[i], amortizacion_pct_ventas: 2.6, capex_pct_ventas: cx[i], nwc_pct_ventas: 5.0, tasa_impositiva_pct: 25.0, fijo: i === 0 }));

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
    anios,
    wacc: { tasa_libre_pct: 4.93, beta: 0.70, prima_mercado_pct: 5.5, prima_adicional_pct: 0, coste_deuda_pct: 5.3, tasa_impositiva_pct: 25.0, peso_deuda_pct: 4 },
    terminal: { metodo: 'media', crecimiento_pct: 3.0, multiplo_salida: 13 },
    etapa2: { usar: false, anios: 10, margen_final_pct: null, justificacion: null },
    mitad_de_anio: true,
    justificacion: T.dcf_justificacion ?? null,
    sostenibilidad: {
      puente_ingresos: [
        { periodo: '2026e', volumen_pct: 4.5, precio_pct: 2.6, otros_pct: 0.9, comentario: T.puente?.[0] ?? null },
        { periodo: '2027e', volumen_pct: 3.2, precio_pct: 1.9, otros_pct: 1.2, comentario: T.puente?.[1] ?? null },
        { periodo: '2028e', volumen_pct: 3.2, precio_pct: 2.3, otros_pct: 0.5, comentario: T.puente?.[2] ?? null },
        { periodo: '2029e', volumen_pct: 3.0, precio_pct: 2.5, otros_pct: 0.0, comentario: T.puente?.[3] ?? null },
        { periodo: '2030e', volumen_pct: 2.5, precio_pct: 2.5, otros_pct: 0.0, comentario: T.puente?.[4] ?? null },
      ],
      mercado_final: null,
      veredicto: T.veredicto ?? 'Sí',
      justificacion: T.sostenibilidad_justificacion ?? null,
    },
    lectura: T.dcf_lectura ?? null,
    confianza: 'Media',
  },
  escenarios: {
    casos: [
      { escenario: 'Bajista', probabilidad_pct: 25, ajuste_crecimiento_pp: -2.0, ajuste_margen_pp: -1.5, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null, narrativa: T.narrativas?.Bajista ?? null },
      { escenario: 'Base', probabilidad_pct: 50, ajuste_crecimiento_pp: 0, ajuste_margen_pp: 0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null, narrativa: T.narrativas?.Base ?? null },
      { escenario: 'Alcista', probabilidad_pct: 25, ajuste_crecimiento_pp: 1.0, ajuste_margen_pp: 1.0, ajuste_wacc_pp: 0, crecimiento_terminal_pct: null, multiplo_salida: null, narrativa: T.narrativas?.Alcista ?? null },
    ],
    comentario: T.escenarios_comentario ?? null, confianza: 'Media',
  },
  suma_partes: {
    aplica: true, descuento_holding_pct: 0,
    partes: [
      { segmento: 'VITAS (hospicio)', metrica: 'EBITDA ajustado 2026e', valor_metrica: 333, multiplo: 12.0, ev_directo: null, justificacion: T.sdp?.vitas ?? null },
      { segmento: 'Roto-Rooter (fontanería)', metrica: 'EBITDA ajustado 2026e', valor_metrica: 197, multiplo: 14.0, ev_directo: null, justificacion: T.sdp?.roto ?? null },
      { segmento: 'Corporativo (gastos y opciones)', metrica: 'EBITDA 2026e', valor_metrica: -66, multiplo: 12.0, ev_directo: null, justificacion: T.sdp?.corp ?? null },
    ],
    comentario: T.sdp?.comentario ?? null, confianza: 'Media',
  },
  valoracion: {
    puente: { fecha: '2026-09-30', deuda_financiera: 236.0, arrendamientos: 0, caja: 48.4, minoritarios: 0, pensiones: 0, asociadas: 0, otros_ajustes: 0 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran, T12m with sustainable payout)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx [D5]' },
    pesos: { dcf: 45, comparables: 10, transacciones: 0, suma_partes: 15, escenarios: 30 },
    objetivo_12m: {
      ejercicio: '2028e',
      base_bpa: 'publicado',
      casos: [
        { escenario: 'Bajista', metrica: 'PER 2028e', beneficio_por_accion: 22.40, multiplo: null, precio: null, justificacion: T.casos12?.Bajista ?? null },
        { escenario: 'Base', metrica: 'PER 2028e', beneficio_por_accion: 25.90, multiplo: null, precio: null, justificacion: T.casos12?.Base ?? null },
        { escenario: 'Alcista', metrica: 'PER 2028e', beneficio_por_accion: 28.20, multiplo: null, precio: null, justificacion: T.casos12?.Alcista ?? null },
      ],
      per_historico: {
        base: 'adelantado', base_bpa: 'publicado', actual: 21.8, mediana_5a: 28.9, minimo_5a: 19.9, media_larga: 26.8,
        excluidos: T.per_excluidos ?? null,
        v2: { mediana_5a: 30.9, minimo_5a: 23.3, media_larga: 28.7, excluidos: '2020 excluido (BPA inflado por la COVID: ayudas CARES y precios de emergencia). Historia al cierre: precio de cierre ÷ BPA publicado del mismo año, 2018-2019 y 2021-2025.' },
      },
      comparables_per: { mediana: 19.5 },
      consenso: { bpa_ano1: 25.78, bpa_ano2: 27.88, objetivo_medio: 616.25, objetivo_min: 580, objetivo_max: 675, analistas: 4, tendencia_3m: 'subidas', fuente: 'Yahoo Finance (earningsTrend y objetivos, 10-dic-2026); BPA ajustado [D2]' },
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
