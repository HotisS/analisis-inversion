// Parte del analista (Deckers, corte 2026-12-11). Citas con la letra de la nota: [A22] = fuente 22 de A.json; [P1] = fuente propia.
import { anios, wacc, terminal, etapa2, casos, pesos, referencia_mercado, bpa_casos, bpa_fy2027e } from './supuestos.mjs';

let T = {};
try { T = await import('./textos.mjs'); } catch (e) { if (!/Cannot find module|ERR_MODULE_NOT_FOUND/.test(String(e))) throw e; T = {}; }

const r2 = (x) => Math.round(x * 100) / 100;
const B29 = Object.fromEntries(Object.entries(bpa_casos).map(([k, v]) => [k, r2(v.FY2029e.bpa)]));
const B28 = r2(bpa_casos.Base.FY2028e.bpa);
const PRECIO = 74.63;
import { tabla } from './comps-tabla.mjs';
const pers = tabla().filter((x) => x.simbolo !== 'DECK').map((x) => x.per_ntm).sort((a, b) => a - b);
const MEDIANA_PER = Math.round(((pers[3] + pers[4]) / 2) * 10) / 10;

// Historia ADELANTADA del PER: cierre de cada ejercicio (31-mar) ÷ BPA real del ejercicio siguiente (publicado, diluido; el
// del informe, reexpresado por el desdoblamiento 6x1). Para el último cierre (FY2026, 100,09 USD), nuestro BPA de FY2027e.
const hist = [
  ['FY2017', 9.95, 0.60], ['FY2018', 15.01, 1.47], ['FY2019', 24.5, 1.60], ['FY2020', 22.33, 2.25], ['FY2021', 55.07, 2.71],
  ['FY2022', 45.63, 3.23], ['FY2023', 74.93, 4.86], ['FY2024', 156.88, 6.33], ['FY2025', 111.81, 7.02], ['FY2026', 100.09, bpa_fy2027e],
].map(([a, p, b]) => [a, Math.round((p / b) * 10) / 10]);
const ult5 = hist.slice(-5).map((x) => x[1]).sort((a, b) => a - b);
const ult8 = hist.slice(-8).map((x) => x[1]);
const mediana5 = ult5[2], minimo5 = ult5[0], media8 = Math.round((ult8.reduce((s, x) => s + x, 0) / 8) * 10) / 10;

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'USD', divisa_cotizacion: 'USD', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 3, etiqueta_ejercicio: 'fin', normas_contables: 'US GAAP', formato_cuenta: 'funcion',
    limitaciones: T.limitaciones ?? null,
    controles_explicados: T.controles_explicados ?? [],
  },
  identificacion: { fundacion: '1973' },
  _parches: T.parches ?? [],
  huecos_resueltos: T.huecos_resueltos ?? [],
  ...(T.secciones ?? {}),
  bolsa: { contexto: T.contexto ?? null },
  dcf: {
    anios, wacc, terminal, etapa2: { ...etapa2, justificacion: T.etapa2_justificacion ?? null }, mitad_de_anio: true,
    justificacion: T.dcf_justificacion ?? null,
    sostenibilidad: T.sostenibilidad ?? null,
    lectura: T.dcf_lectura ?? null,
    confianza: 'Media',
  },
  escenarios: { casos: casos.map((c) => ({ ...c, narrativa: T.narrativas?.[c.escenario] ?? null })), comentario: T.escenarios_comentario ?? null, confianza: 'Media' },
  suma_partes: T.suma_partes ?? { aplica: false, descuento_holding_pct: 0, partes: [], comentario: null, confianza: 'Media' },
  valoracion: {
    referencia_mercado,
    pesos,
    comentario: T.valoracion_comentario ?? null,
    objetivo_12m: {
      ejercicio: 'FY2029e',
      base_bpa: 'publicado',
      casos: [
        { escenario: 'Bajista', metrica: 'PER FY2029e', beneficio_por_accion: B29.Bajista, multiplo: null, precio: null, justificacion: T.j12?.Bajista ?? null },
        { escenario: 'Base', metrica: 'PER FY2029e', beneficio_por_accion: B29.Base, multiplo: null, precio: null, justificacion: T.j12?.Base ?? null },
        { escenario: 'Alcista', metrica: 'PER FY2029e', beneficio_por_accion: B29.Alcista, multiplo: null, precio: null, justificacion: T.j12?.Alcista ?? null },
      ],
      per_historico: {
        base: 'adelantado', base_bpa: 'publicado',
        actual: Math.round((PRECIO / B28) * 10) / 10, mediana_5a: mediana5, minimo_5a: minimo5, media_larga: media8, anios: 5,
        excluidos: `Historia ADELANTADA (cierre del 31-mar de cada ejercicio ÷ BPA diluido publicado del ejercicio siguiente; para FY2026, nuestro BPA de FY2027e de ${String(bpa_fy2027e).replace('.', ',')} USD, que incluye las devoluciones de aranceles como el de la guía): ${hist.map(([a, x]) => `${a} ${String(x).replace('.', ',')}x`).join('; ')}. Sin años de pérdidas, PER ≥ 150x ni atípicos (a más de 3 veces o menos de un tercio de la mediana del resto). Mediana y mínimo de FY2022-FY2026; media larga de FY2019-FY2026. PER actual = 74,63 ÷ nuestro BPA de FY2028e (${String(B28).replace('.', ',')} USD).`,
        v2: { actual: Math.round((PRECIO / B28) * 10) / 10, mediana_5a: 17.7, minimo_5a: 14.3, media_larga: 18.2, base: 'cierre' },
      },
      comparables_per: { mediana: MEDIANA_PER },
      consenso: { bpa_ano1: 7.85, bpa_ano2: 8.11, objetivo_medio: 96.33, objetivo_min: 70, objetivo_max: 137, analistas: 23, tendencia_3m: 'recortes', fuente: 'Yahoo Finance (10-dic-2026) y MarketBeat (11-dic-2026) [D37, D38]' },
      diferencia_consenso: T.diferencia_consenso ?? null,
      media: null,
      comentario: T.objetivo_comentario ?? null,
    },
    confianza: 'Media',
  },
  catalizadores: T.catalizadores ?? null,
  riesgos: T.riesgos ?? null,
  preguntas: T.preguntas ?? null,
  resumen: T.resumen ?? null,
  fuentes: T.fuentes ?? [],
  huecos: T.huecos ?? [],
};
