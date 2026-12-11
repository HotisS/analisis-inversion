// Parte del analista (Burckhardt Compression, corte 2026-12-11; tras el semestral 1S FY2026 del 3-nov-2026).
// Citas con la letra de la nota: [A11] = fuente 11 de A.json; [P1] = fuente propia.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import S, { bpa } from './supuestos.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const B = JSON.parse(fs.readFileSync(path.join(dir, 'bolsa.json'), 'utf8'));
const Dn = JSON.parse(fs.readFileSync(path.join(dir, 'D.json'), 'utf8'));
let T = {};
try { T = (await import('./textos.mjs')).default; } catch (e) { console.error('textos.mjs:', e.message); T = {}; }

const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;
const med = (v) => { const s = [...v].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const avg = (v) => v.reduce((x, y) => x + y, 0) / v.length;

const PRECIO = 528.0; // cierre del 10-dic-2026 en SIX (bolsa.mjs; la sesión del 11-dic no había cerrado) [D1]
const base = bpa('Base');
const bpa26 = base.FY2026e.bpa, bpa27 = base.FY2027e.bpa;
// Historia del PER adelantada: cierre de marzo ÷ BPA real del ejercicio siguiente (publicado); mar-26 ÷ nuestro FY2026e (con el 1S real).
// Cierres de bolsa.mjs (cierres_ejercicio) [D1]; BPA de los informes anuales [A1-A5].
const hist = [
  ['mar-19', 271.6, 9.56], ['mar-20', 192.4, 13.00], ['mar-21', 315.0, 14.82], ['mar-22', 489.0, 20.64],
  ['mar-23', 568.0, 24.98], ['mar-24', 565.0, 31.20], ['mar-25', 593.0, 32.60], ['mar-26', 472.0, bpa26],
].map(([c, p, e]) => [c, p, e, p / e]);
const ult5 = hist.slice(-5).map((h) => h[3]);
// v2 (control): cierre ÷ BPA del ejercicio que acaba (mar-19: FY2018 8,15... fuera de la ventana; se usan mar-19 a mar-26).
const v2 = [['mar-19', 271.6, 8.15], ['mar-20', 192.4, 9.56], ['mar-21', 315.0, 13.00], ['mar-22', 489.0, 14.82], ['mar-23', 568.0, 20.64], ['mar-24', 565.0, 24.98], ['mar-25', 593.0, 31.20], ['mar-26', 472.0, 32.60]].map(([c, p, e]) => [c, p, e, p / e]);
const v2u5 = v2.slice(-5).map((h) => h[3]);
const compPER = r2(med(Dn.comparables.empresas.map((e) => e.per_ntm).filter((x) => x > 0)));
export const PERH = { hist, v2, PRECIO, bpa26, bpa27, compPER, actual: PRECIO / bpa27, mediana: med(ult5), minimo: Math.min(...ult5), media: avg(hist.map((h) => h[3])) };

const casosBpa = { Bajista: bpa('Bajista').FY2028e.bpa, Base: base.FY2028e.bpa, Alcista: bpa('Alcista').FY2028e.bpa };

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'CHF', divisa_cotizacion: 'CHF', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 3, etiqueta_ejercicio: 'inicio', normas_contables: 'Swiss GAAP FER', formato_cuenta: 'funcion',
    limitaciones: T.limitaciones ?? null,
    controles_explicados: T.controles_explicados ?? [],
    huecos: T.huecos ?? [],
  },
  _parches: [...(T.parches ?? [])],
  huecos_resueltos: T.huecos_resueltos ?? [],
  ...(T.secciones ?? {}),
  bolsa: { ...B.bolsa, posicion_corta_pct: null, comentario: T.bolsa_comentario ?? null, contexto: T.contexto ?? null, confianza: 'Alta' },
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
  suma_partes: { aplica: false, descuento_holding_pct: 0, partes: [], comentario: 'No aplica: Systems y Services comparten base instalada, fábricas y clientes, y Services vive de las máquinas que vende Systems; valorarlas por separado (Services a múltiplos de servicio industrial) exageraría el valor de una parte que no existe sin la otra.', confianza: 'Media' },
  valoracion: {
    // Balance a 30-sep-2026 del semestral: deuda financiera 152,1 a largo + 0,1 a corto; caja 237,1; minoritarios 0,4 [A11].
    puente: { fecha: '2026-09-30', deuda_financiera: 152.2, arrendamientos: 0, caja: 237.1, minoritarios: 0.4, pensiones: 0, asociadas: 0, otros_ajustes: 2.2 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran, T12m with sustainable payout; vale para mercados desarrollados)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx [D10]' },
    pesos: S.pesos,
    objetivo_12m: {
      ejercicio: 'FY2028e',
      base_bpa: 'publicado',
      casos: (T.casos_12m ?? []).map((c) => ({ ...c, beneficio_por_accion: r2(casosBpa[c.escenario]) })),
      per_historico: {
        base: 'adelantado', base_bpa: 'publicado', actual: r1(PERH.actual), mediana_5a: r1(PERH.mediana), minimo_5a: r1(PERH.minimo), media_larga: r1(PERH.media), excluidos: T.per_excluidos ?? null,
        v2: { mediana_5a: r1(med(v2u5)), minimo_5a: r1(Math.min(...v2u5)), media_larga: r1(avg(v2.map((h) => h[3]))), excluidos: T.per_excluidos_v2 ?? null },
      },
      comparables_per: { mediana: compPER },
      consenso: { bpa_ano1: 26.96, bpa_ano2: 28.32, objetivo_medio: 579.0, objetivo_min: 500.0, objetivo_max: 700.0, analistas: 7, tendencia_3m: 'recortes', fuente: 'S&P Global vía Stock Analysis, 7 analistas, 11-dic-2026; MarketScreener, 24-nov-2026 [D15, D3]' },
      diferencia_consenso: T.diferencia_consenso ?? null,
      media: null,
      comentario: T.objetivo_comentario ?? null,
    },
    comentario: T.valoracion_comentario ?? null,
    confianza: 'Media',
  },
  catalizadores: T.catalizadores ?? null,
  riesgos: T.riesgos ?? null,
  preguntas: T.preguntas ?? null,
  resumen: { ...(T.resumen ?? {}), confianza: 'Media' },
  fuentes: T.fuentes ?? [],
};
