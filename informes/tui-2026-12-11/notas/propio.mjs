// Parte del analista (TUI AG, corte 2026-12-11; tras los resultados de FY2026 del 9-dic-2026). Citas con la letra de la nota: [A1] = fuente 1 de A.json; [P1] = fuente 1 de propio.
import S, { bpa } from './supuestos.mjs';

let T = {};
try { T = (await import('./textos.mjs')).default; } catch (e) { console.error('textos.mjs:', e.message); T = {}; }
let R = null;
try { R = (await import('./resumen.mjs')).default; } catch (e) { console.error('resumen.mjs:', e.message); R = null; }

const r2 = (x) => Math.round(x * 100) / 100;
const B = { Bajista: bpa('Bajista', 2), Base: bpa('Base', 2), Alcista: bpa('Alcista', 2) };
const bpa27 = bpa('Base', 1).bpa;
const bpa26 = 1.08; // BPA básico real de FY2026 [A16]
const PRECIO = 7.246; // cierre del 10-dic-2026 en Xetra (Yahoo, regularMarketPrice; la barra diaria del 10-dic aún sin cierre) [D1]

// Historia del PER [D1, A1, A5, A6]. Cierres de septiembre (ajustados por la agrupación 10:1 y la ampliación de 2023); BPA básico publicado.
const cierres = { FY2022: 6.54, FY2023: 5.22, FY2024: 6.84, FY2025: 7.74, FY2026: 6.91 };
const bpaReal = { FY2023: 0.80, FY2024: 1.00, FY2025: 1.25, FY2026: bpa26 };
// v3 (adelantado: cierre ÷ BPA real del ejercicio siguiente). FY2021 excluido (BPA de FY2022 negativo); FY2026 excluido (sin BPA real de FY2027).
const adel = [['FY2022', 'FY2023'], ['FY2023', 'FY2024'], ['FY2024', 'FY2025'], ['FY2025', 'FY2026']].map(([c, b]) => cierres[c] / bpaReal[b]);
// v2 (cierre ÷ BPA del propio ejercicio). FY2021-FY2022 excluidos (pérdidas).
const cierre = ['FY2023', 'FY2024', 'FY2025', 'FY2026'].map((a) => cierres[a] / bpaReal[a]);
const med = (v) => { const s = [...v].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const avg = (v) => v.reduce((x, y) => x + y, 0) / v.length;
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const Dn = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'D.json'), 'utf8'));
const compPER = r2(med(Dn.comparables.empresas.map((e) => e.per_ntm).filter((x) => x > 0)));
export const PERH = { adel, cierre, PRECIO, bpa26, bpa27, B, compPER };

export default {
  meta: {
    fecha_corte: '2026-12-11', divisa: 'EUR', divisa_cotizacion: 'EUR', tipo_cambio: 1, unidades: 'millones',
    cierre_ejercicio_mes: 9, etiqueta_ejercicio: 'fin', normas_contables: 'NIIF (UE), cuentas consolidadas', formato_cuenta: 'funcion',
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
  suma_partes: { aplica: false, descuento_holding_pct: 0, partes: [], comentario: T.suma_partes_comentario ?? null, confianza: 'Media' },
  valoracion: {
    // Balance de 30-sep-2026 [A16]: deuda financiera 2.512,6 (bonos de 2029, convertible de 2031, Schuldschein, bancos); arrendamientos
    // 2.153,6; caja 3.085,2 + 12,0 de inversiones a corto, MENOS 500 M de ajuste estacional (el que usa TUI para su capital invertido:
    // septiembre es el punto alto de caja) = 2.597,2. Pensiones 509,5 + 26,3. Minoritarios a mercado: ≈ 8 veces su beneficio (199,1 M en
    // FY2026) = 1.600 M (en libros 960,7 M). Asociadas: TUI Cruises (50 %) a 9 veces su resultado para TUI de FY2026 (355 M) = 3.195 M,
    // y resto de participadas (≈ 123 M: hoteles con Riu, otras) a 6 veces = 740 M: 3.935 M (en libros 1.939,2 M).
    puente: { fecha: '2026-09-30', deuda_financiera: 2512.6, arrendamientos: 2153.6, caja: 2597.2, minoritarios: 1600, pensiones: 535.8, asociadas: 3935, otros_ajustes: 0 },
    rab: null,
    referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran; referencia de mercado desarrollado)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth [D6]' },
    pesos: S.pesos,
    objetivo_12m: {
      ejercicio: 'FY2028e', base_bpa: 'publicado',
      casos: ['Bajista', 'Base', 'Alcista'].map((e) => ({ escenario: e, metrica: 'PER FY2028e', beneficio_por_accion: r2(B[e].bpa), multiplo: null, precio: null, justificacion: T.just12m?.[e] ?? null })),
      per_historico: {
        base: 'adelantado', base_bpa: 'publicado', anios: adel.length,
        actual: r2(PRECIO / bpa27),
        mediana_5a: r2(med(adel)), minimo_5a: r2(Math.min(...adel)), media_larga: r2(avg(adel)),
        excluidos: T.per_excluidos ?? null,
        v2: { mediana_5a: r2(med(cierre)), minimo_5a: r2(Math.min(...cierre)), media_larga: r2(avg(cierre)), excluidos: T.per_excluidos_v2 ?? null },
      },
      comparables_per: { mediana: compPER },
      consenso: { bpa_ano1: 1.25, bpa_ano2: 1.5, objetivo_medio: 9.76, objetivo_min: 7.0, objetivo_max: 12.85, analistas: 13, tendencia_3m: 'recortes', fuente: 'Yahoo earningsTrend (BPA de FY2027 de 12 analistas, 1,33 hace 30 días; FY2028 de 13) y objetivos de Yahoo (10-dic-2026) [D2]' },
      diferencia_consenso: T.diferencia_consenso ?? null,
      media: null,
      comentario: T.comentario_12m ?? null,
    },
    comentario: T.valoracion_comentario ?? null,
    confianza: 'Media',
  },
  ...(T.comparables_comentario ? { comparables: { comentario: T.comparables_comentario } } : {}),
  ...(T.bolsa_contexto ? { bolsa: { contexto: T.bolsa_contexto } } : {}),
  ...(R ? { resumen: R } : {}),
  fuentes: T.fuentes ?? [],
};
