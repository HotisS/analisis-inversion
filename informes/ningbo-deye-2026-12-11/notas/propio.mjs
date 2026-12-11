// Parte del analista (Ningbo Deye, corte 2026-12-11; iteración tras el 3T26 del 30-oct-2026 y el incendio del 10-dic).
// Citas con la letra de la nota: [A16] = fuente 16 de A.json; [P1] = fuente propia.
import S, { bpa } from './supuestos.mjs';

let T = {};
try { T = (await import(`./textos.mjs?t=${Date.now()}`)).default; } catch (e) { console.error('textos.mjs:', e.message); T = {}; }

const r2 = (x) => Math.round(x * 100) / 100;
const PRECIO = 67.5; // cierre del 11-dic-2026 en Shanghái [D1]
const B = { Bajista: bpa('Bajista', 2), Base: bpa('Base', 2), Alcista: bpa('Alcista', 2) };
const bpa26 = bpa('Base', 0).bpa; // 4,66 (nuestro 2026e, casi cerrado)
const bpa27 = bpa('Base', 1).bpa; // 5,28
// Historia del PER adelantada (precio de cierre ÷ BPA real del año siguiente, por acción de hoy) [D1, A1-A5, A9]:
// 2021 39,59 ÷ 1,29 = 30,7 y 2022 67,06 ÷ 1,52 = 44,1 (fuera: burbuja solar); 2023 30,58 ÷ 2,44 = 12,53; 2024 43,27 ÷ 2,51 = 17,24;
// 2025 61,57 ÷ 4,66 (nuestro 2026e; el real de 9M26 ya es 3,36) = 13,21.
const adel = [30.58 / 2.44, 43.27 / 2.51, 61.57 / bpa26];
const med = (v) => { const s = [...v].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const avg = (v) => v.reduce((x, y) => x + y, 0) / v.length;
export const PERH = { adel, PRECIO, bpa26, bpa27, B, actual: r2(PRECIO / bpa27) };

const objetivo_12m = {
  ejercicio: '2028e',
  base_bpa: 'publicado',
  casos: ['Bajista', 'Base', 'Alcista'].map((e) => ({ escenario: e, metrica: 'PER 2028e', beneficio_por_accion: B[e].bpa, multiplo: null, precio: null, justificacion: T.just12m?.[e] ?? null })),
  per_historico: {
    base: 'adelantado', base_bpa: 'publicado', actual: r2(PRECIO / bpa27), mediana_5a: r2(med(adel)), minimo_5a: r2(Math.min(...adel)), media_larga: r2(avg(adel)),
    excluidos: T.per_excluidos ?? null,
    v2: { mediana_5a: 20.1, minimo_5a: 17.7, media_larga: 20.8, excluidos: 'Al cierre (precio ÷ BPA del mismo año): 2021 74,7 y 2022 52,0 (fuera, burbuja); 2023 20,1; 2024 17,7; 2025 24,5.' },
  },
  comparables_per: { mediana: 12.4 },
  consenso: { bpa_ano1: 5.97, bpa_ano2: 7.13, objetivo_medio: 135.48, objetivo_min: 91.0, objetivo_max: 187.86, analistas: 5, tendencia_3m: 'estables', fuente: 'Media de cinco brókeres tras el 3T26 (Eastmoney, 30-oct a 9-dic-2026) para el BPA; objetivos de MarketScreener del 24-sep-2026, sin actualizar [D2, D3, D4]' },
  diferencia_consenso: T.diferencia_consenso ?? null,
  media: null,
  comentario: T.objetivo_comentario ?? null,
};

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'CNY', divisa_cotizacion: 'CNY', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 12, etiqueta_ejercicio: 'fin', normas_contables: 'NIIF (2023-2025, folleto de Hong Kong) y normas chinas CAS (2021-2022 y 2026)', formato_cuenta: 'funcion',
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
  suma_partes: { aplica: false, descuento_holding_pct: 0, partes: [], comentario: 'No aplica: los electrodomésticos y los intercambiadores de calor ya solo suman el 17 % de las ventas de 2025 y el 4 % de las de 9M26 (deshumidificadores 680 M de 17.180 M), y la empresa no publica el resultado por segmento; el valor está en inversores y baterías, que comparten clientes, canal y electrónica [A1, A18].', confianza: 'Media' },
  valoracion: {
    // Balance a 30-sep-2026 (CAS) [A16, D13]: deuda = préstamos a corto 1.256,9 + largo 88,5 + parte corriente de la deuda a largo y
    // arrendamientos 75,2 = 1.420,6; arrendamientos no corrientes 13,9. Caja = tesorería 6.146,2 + productos financieros 4.926,9 +
    // depósitos ≈ 3.424 (958,3 a menos de un año + ≈ 1.341 en otros activos corrientes + ≈ 1.125 en otros no corrientes, con el reparto de la
    // nota del 1S26: estimación) = 14.497. Participadas 190,9 + otros activos financieros no corrientes 70,0. Otros ajustes: dividendo a
    // cuenta pendiente de pago a 30-sep (809,6, pagado el 14-oct) + recompra pagada después del balance (200,0) [A20].
    puente: { fecha: '2026-09-30', deuda_financiera: 1420.6, arrendamientos: 13.9, caja: 14497.0, minoritarios: 15.2, pensiones: 0, asociadas: 260.9, otros_ajustes: 1009.6 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran, válida para mercados desarrollados; el riesgo de China va en la prima adicional)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx [D9]' },
    pesos: S.pesos,
    objetivo_12m,
    comentario: T.valoracion_comentario ?? null,
    confianza: 'Media',
  },
  catalizadores: T.catalizadores ?? null,
  riesgos: T.riesgos ?? null,
  preguntas: T.preguntas ?? null,
  resumen: T.resumen ?? null,
  fuentes: T.fuentes ?? [],
};
