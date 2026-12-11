// Parte del analista (Repsol, corte 2026-12-11; recoge el 3T26 del 29-oct-2026). Citas con la letra de la nota: [A1] = fuente 1 de
// A.json; [P1] = fuente 1 de propio. Base de BPA: AJUSTADA ((beneficio neto ajustado CCS − cupón de híbridos) ÷ acciones), la misma
// en la historia del PER, en el PER actual y en los tres escenarios.
import S, { bpa } from './supuestos.mjs';
let T = {};
try { T = (await import('./textos.mjs')).default; } catch (e) { console.error('textos.mjs:', e.message); T = {}; }
let R = null;
try { R = (await import('./resumen.mjs')).default; } catch (e) { console.error('resumen.mjs:', e.message); R = null; }

const r2 = (x) => Math.round(x * 100) / 100;
const PRECIO = 27.53; // cierre del 10-dic-2026 (el 11-dic aún sin cierre) [D1]
const B = { Bajista: bpa('Bajista', 3), Base: bpa('Base', 3), Alcista: bpa('Alcista', 3) };
const bpa27 = bpa('Base', 2).bpa;

// Historia del PER adelantado en base AJUSTADA: cierre de diciembre [D1] ÷ BPA ajustado real del año siguiente
// ((beneficio neto ajustado CCS − cupón de híbridos) ÷ acciones medias) [A4, A5, A6, A11].
// BPA ajustado: 2020 (600 − 54) ÷ 1.572 = 0,35; 2021 (2.454 − 60) ÷ 1.491 = 1,61; 2022 (6.774 − 94 − 60) ÷ 1.414 = 4,68; 2023 (5.011 − 116 − 60) ÷ 1.264 = 3,83;
// 2024 (3.025 − 60) ÷ 1.183 = 2,51; 2025 (2.568 − 67) ÷ 1.132 = 2,21.
const cierres = { 2019: 13.93, 2020: 8.25, 2021: 10.44, 2022: 14.85, 2023: 13.45, 2024: 11.69, 2025: 15.93 };
const bpaAj = { 2020: 0.35, 2021: 1.61, 2022: 4.68, 2023: 3.83, 2024: 2.51, 2025: 2.21 };
// Incluidos: 2020 (8,25 ÷ 1,61 = 5,1x), 2022 (14,85 ÷ 3,83 = 3,9x), 2023 (13,45 ÷ 2,51 = 5,4x), 2024 (11,69 ÷ 2,21 = 5,3x).
// Excluidos: 2019 (13,93 ÷ 0,35 = 40x, BPA de 2020 hundido por la COVID), 2021 (10,44 ÷ 4,68 = 2,2x, BPA de 2022 de pico) y
// 2025 (15,93 ÷ BPA de 2026e de pico por la guerra de Irán: 2,3x).
const adel = [[2020, 2021], [2022, 2023], [2023, 2024], [2024, 2025]].map(([c, b]) => cierres[c] / bpaAj[b]);
// v2 de control (cierre ÷ BPA ajustado del MISMO año): 2021 6,5x; 2023 3,5x; 2024 4,7x; 2025 7,2x. Excluidos 2020 (BPA hundido por la
// COVID: 23,6x) y 2022 (BPA de pico: 3,2x).
const cierre = [2021, 2023, 2024, 2025].map((a) => cierres[a] / bpaAj[a]);
const med = (v) => { const s = [...v].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const avg = (v) => v.reduce((x, y) => x + y, 0) / v.length;
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const Dn = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'D.json'), 'utf8'));
const compPER = r2(med(Dn.comparables.empresas.map((e) => e.per_ntm).filter((x) => x > 0)));
export const PERH = { adel, PRECIO, bpa27, B, compPER };

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'EUR', divisa_cotizacion: 'EUR', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 12, normas_contables: 'NIIF (UE), cuentas consolidadas', formato_cuenta: 'naturaleza',
    limitaciones: T.limitaciones ?? null,
    controles_explicados: T.controles_explicados ?? [],
  },
  huecos: T.huecos ?? [],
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
  suma_partes: { aplica: false, descuento_holding_pct: 0, partes: [], comentario: T.suma_partes_comentario ?? null, confianza: 'Media' },
  valoracion: {
    // Balance de 30-sep-2026 [A1]. Deuda neta de Repsol con arrendamientos: 2.038 M (sin arrendamientos, caja neta de 633 M).
    // Caja = efectivo 3.934 + otros activos financieros corrientes 5.802 = 9.736; arrendamientos 2.671; deuda financiera = 2.038 +
    // 9.736 − 2.671 = 9.103 (la que cuadra con la deuda neta publicada). Minoritarios a valor contable (2.572). Asociadas a valor
    // contable (4.244; su resultado, ≈ 450 M, a ≈ 9-10 veces da lo mismo). Otros ajustes: híbridos perpetuos 3.074 (deuda para el
    // accionista ordinario), recompra de octubre 162 (resto del segundo programa) y tercera recompra 950 (las acciones del puente,
    // 1.040 M, ya descuentan las que compra): 4.186.
    puente: { fecha: '2026-09-30', deuda_financiera: 9103, arrendamientos: 2671, caja: 9736, minoritarios: 2572, pensiones: 0, asociadas: 4244, otros_ajustes: 4186 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran; referencia de mercado desarrollado)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth [D6]' },
    pesos: S.pesos,
    objetivo_12m: {
      ejercicio: '2028e', base_bpa: 'ajustado',
      casos: ['Bajista', 'Base', 'Alcista'].map((e) => ({ escenario: e, metrica: 'PER 2028e', beneficio_por_accion: r2(B[e].bpa), multiplo: null, precio: null, justificacion: T.just12m?.[e] ?? null })),
      per_historico: {
        base: 'adelantado', base_bpa: 'ajustado', anios: adel.length,
        actual: r2(PRECIO / bpa27),
        mediana_5a: r2(med(adel)), minimo_5a: r2(Math.min(...adel)), media_larga: r2(avg(adel)),
        excluidos: T.per_excluidos ?? null,
        v2: { mediana_5a: r2(med(cierre)), minimo_5a: r2(Math.min(...cierre)), media_larga: r2(avg(cierre)), excluidos: T.per_excluidos_v2 ?? null },
      },
      comparables_per: { mediana: compPER },
      consenso: { bpa_ano1: 6.76, bpa_ano2: 5.01, objetivo_medio: 31.41, objetivo_min: 23.7, objetivo_max: 38.0, analistas: 23, tendencia_3m: 'subidas', fuente: 'Yahoo earningsTrend (BPA ajustado de 2026e de 19 analistas y de 2027e de 20) y objetivos (10-dic-2026) [D2]' },
      diferencia_consenso: T.diferencia_consenso ?? null,
      media: null,
      comentario: T.comentario_12m ?? null,
    },
    comentario: T.valoracion_comentario ?? null,
    confianza: 'Media',
  },
  ...(T.comparables_comentario ? { comparables: { comentario: T.comparables_comentario } } : {}),
  ...(R ? { resumen: R } : {}),
  fuentes: T.fuentes ?? [],
};
