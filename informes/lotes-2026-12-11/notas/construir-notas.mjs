// Notas A-E de Lotes (corte 2026-12-11) a partir de las del 20-oct, con todo lo que cambia tras el 3T26
// (cuentas oficiales de MOPS), las ventas de octubre y noviembre, el consenso y los comparables de Yahoo del 11-dic,
// la bolsa del 11-dic y la regla 13. Los años 2021-2025 se han vuelto a comprobar con el XBRL de MOPS (2024 y 2025).
// Ejecutar desde la raíz del repo: node informes/lotes-2026-12-11/notas/construir-notas.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const viejo = path.join(dir, '..', '..', 'lotes-2026-10-20', 'notas');
const leer = (f) => JSON.parse(fs.readFileSync(path.join(viejo, f), 'utf8'));
const escribir = (f, o) => fs.writeFileSync(path.join(dir, f), JSON.stringify(o, null, 1));
const bolsa = JSON.parse(fs.readFileSync(path.join(dir, 'bolsa.json'), 'utf8'));
const comp = JSON.parse(fs.readFileSync(path.join(dir, 'comp-calc.json'), 'utf8'));
const siguiente = (n) => Math.max(...n.fuentes.map((f) => f.id)) + 1;
const nueva = (n, f) => { const id = siguiente(n); n.fuentes.push({ id, ...f }); return id; };

// ───────────────────────────── A. Cuentas ─────────────────────────────
const A = leer('A.json');
A._estado = 'Completa, 11-dic-2026: cuentas 2021-2025 de la nota anterior comprobadas con el XBRL de MOPS (2024 y 2025 cuadran al millar); 3T26 y 9M26 del XBRL oficial de MOPS (consejo del 12-nov-2026); ventas de octubre y noviembre de la web de la empresa.';
const aQ3 = nueva(A, { titulo: '嘉澤 2026Q3 合併財務報告 (XBRL de MOPS: balance a 30-sep-2026, cuenta del 3T26 y de 9M26, flujos de 9M26, notas)', editor: 'MOPS (Bolsa de Taiwán)', tipo: 'Primaria', fecha: '2026-11-12', url: 'https://mopsov.twse.com.tw/server-java/t164sb01?step=1&CO_ID=3533&SYEAR=2026&SSEASON=3&REPORT_ID=C' });
const aQ2 = nueva(A, { titulo: '嘉澤 2026Q2 合併財務報告 (XBRL de MOPS: cuenta y flujos del 1S26)', editor: 'MOPS (Bolsa de Taiwán)', tipo: 'Primaria', fecha: '2026-08-13', url: 'https://mopsov.twse.com.tw/server-java/t164sb01?step=1&CO_ID=3533&SYEAR=2026&SSEASON=2&REPORT_ID=C' });
const aQ4 = nueva(A, { titulo: '嘉澤 2025Q4 合併財務報告 (XBRL de MOPS: cuentas anuales 2025 y 2024, para comprobar la serie)', editor: 'MOPS (Bolsa de Taiwán)', tipo: 'Primaria', fecha: '2026-03-11', url: 'https://mopsov.twse.com.tw/server-java/t164sb01?step=1&CO_ID=3533&SYEAR=2025&SSEASON=4&REPORT_ID=C' });
const aCall = nueva(A, { titulo: '【嘉澤法說會重點內容備忘錄】未來展望趨勢 20261113 (conferencia del 3T26)', editor: 'Fugle (富果研究部)', tipo: 'Analistas', fecha: '2026-11-13', url: 'https://blog.fugle.tw/post/earnings-call-3533-2026-11-13' });
const aNov = nueva(A, { titulo: '嘉澤11月營收月增5.6% (ventas de noviembre de 2026)', editor: 'TechNews', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://finance.technews.tw/2026/12/08/lotes-3533-202611-financial-report/' });
const f7 = A.fuentes.find((f) => f.id === 7); f7.fecha = '2026-12-08'; f7.titulo = 'Monthly Sales (ventas mensuales 2017-2026, hasta noviembre de 2026)';

// LTM a 30-sep-2026 = 2025 − 9M25 + 9M26 (MOPS). EBITDA = resultado de explotación + depreciación + amortización.
// Ventas 33.783,4 − 24.523,5 + 28.854,0 = 38.113,9; EBIT 10.344,4 − 7.573,8 + 7.094,6 = 9.865,2;
// D&A 2.610,1 − 1.877,4 + 2.722,4 = 3.455,1 → EBITDA 13.320,3; beneficio atribuido 7.866,0 − 5.343,1 + 6.299,9 = 8.822,8;
// BPA diluido 70,06 − 47,58 + 56,05 = 78,53; FCF = flujo operativo 9.801,9 − capex 5.811,8 − arrendamientos 360,9 = 3.629,2.
A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 38113.9, ebitda: 13320.3, ebit: 9865.2, beneficio_neto: 8822.8, bpa: 78.53, dpa: 35.0, dpa_extraordinario: 0, fcf: 3629.2, participadas_en_ebitda: null, no_recurrentes_en_ebitda: null };
A.financieros.comentario += ` En los nueve meses de 2026 las ventas crecieron un 17,7 % (28.854,0 M) y el resultado de explotación cayó un 6,3 % (7.094,6 M): el margen bruto bajó del 51,2 % al 46,6 % y los gastos de explotación subieron un 27,2 %, con la I+D +32 % y las subidas de sueldo en China del 2T26 [${aQ3}, ${aCall}]. El beneficio atribuido subió un 17,9 % (6.299,9 M) solo por el resultado financiero: +885,1 M frente a −600,9 M, con 611,2 M de ganancia en acciones cotizadas y 235,4 M de pérdida de cambio [${aQ3}].`;
A.financieros.ajustes += ` En 9M26 los pagos en acciones suman 296,3 M y la ganancia de valor razonable de la cartera de acciones 611,2 M, dentro del resultado financiero [${aQ3}].`;
A.financieros.ajustes += ` Las cuentas de 2024 y 2025 se han vuelto a comprobar con el XBRL oficial de MOPS: ventas, resultado de explotación, beneficio atribuido y BPA cuadran [${aQ4}].`;

const tq = A.trimestres.items.filter((t) => t.periodo !== '3T24');
tq.push({ periodo: '3T26', ingresos: 9957.6, crecimiento_pct: 18.2, crecimiento_organico_pct: null, ebitda: 3276.4, margen_ebitda_pct: 32.9, bpa: 17.05, vs_consenso: 'Inferior' });
A.trimestres.items = tq;
A.trimestres.ultima_presentacion = `En la conferencia del 13-ago-2026 la dirección presentó un margen bruto del 45,5 % (49,6 % en el 1T26) por el fin del inventario de materias primas baratas y no supo decir si 2027 volvería al margen anterior [10, 15]. En la del 13-nov el tono fue más optimista para 2027 pero más lento para el corto plazo: ventas récord del 3T26 (9.958 M, +18,2 %), servidores ya el 53,1 % (+55 %), margen bruto del 44,8 % por la mezcla y la falta de componentes de los clientes, y un 4T26 con ventas un poco por encima del 3T26 y margen de vuelta al nivel del 2T26 [${aCall}]. Reconoció que las plataformas nuevas entran más despacio de lo previsto: Venice de AMD por debajo del 5 % del parque, con una media del 20 % esperada en 2027; Oak Stream de Intel desde finales del 1T27 y un 10-15 % en el 2S27 [${aCall}]. Para 2027 espera que las ventas de servidores crezcan más que en 2026 (mercado +10-15 % en unidades, precio medio más alto, QD cerca del 10 % de las ventas) y gastos de 2.200-2.500 M por trimestre, pero dijo que el margen bruto «difícilmente» volverá al 50 %, porque QD rinde menos que la media [${aCall}]. Las preguntas se centraron otra vez en el margen y en los gastos (sueldos en China, permanentes); la dirección no dio cifra de margen para 2027 [${aCall}].`;
A.trimestres.confianza = 'Alta';

A.balance.vencimientos = [{ anio: '2027', importe: 4256.6 }];
A.balance.liquidez = `Caja y equivalentes de 17.222,1 M TWD a 30-sep-2026, más 2.173,4 M de activos financieros a valor razonable a corto (sobre todo acciones cotizadas): 19.395,5 M; deuda bancaria a corto de 4.256,6 M y arrendamientos de 926,2 M [${aQ3}]. La deuda a corto subió desde 507 M en junio: 4.043,3 M de préstamos nuevos en 9M26, el año en que pagó 3.927,8 M de dividendo en agosto [${aQ3}].`;
A.balance.otros_pasivos = `No hay covenants relevantes: la deuda bancaria es a corto plazo y se renueva [${aQ3}]. Los bonos convertibles de 2025 (294,3 M) ya no están en el balance desde el 1S26 [${aQ2}]. Pagarés de garantía emitidos por préstamos y líneas: 7.014,8 M a 30-sep-2026 (2.800,1 M a dic-25) [${aQ3}]. Compromisos de construcción de plantas y compra de inmuebles por 371,0 M [${aQ3}]. Pasivos por reembolso (rebajas pactadas con clientes) de 685,7 M, provisiones no corrientes de 108,6 M y pensiones de 43,0 M [${aQ3}, 1]. Sin factoring ni garantías relevantes a terceros.`;
A.balance.comentario = `La empresa tiene caja neta: 14.212,7 M a 30-sep-2026 (caja e inversiones líquidas menos deuda y arrendamientos), frente a 12.494,6 M a dic-25 [${aQ3}, 1]. En 2026 se ha endeudado a corto (4.256,6 M) en vez de repatriar caja para el dividendo; el coste es bajo (47,3 M de intereses en 9M26) [${aQ3}]. El circulante pesa: clientes de 13.701,8 M y existencias de 5.486,1 M a sep-26 (4.374,9 M a dic-25), que suben por la materia prima cara y las plataformas nuevas [${aQ3}]. Los días de cobro son altos por las condiciones de los ODM, no por impagos [1].`;
A.balance.confianza = 'Alta';

A.flujos.comentario += ` En 9M26 el flujo operativo fue de 8.329,9 M (+18,1 %) y la inversión de 4.454,8 M en inmovilizado e intangibles más 302,6 M en derechos de uso: en los doce meses a sep-26 el flujo libre después de arrendamientos fue de 3.629 M [${aQ3}].`;

const k = A.negocio.kpis;
k[0] = { kpi: 'Peso de servidores en las ventas', valor_anterior: '39,6 % (2025)', valor_actual: '53,1 % (3T26)', variacion: '+13,5 pp', comentario: `Servidores +55 % interanual en el 3T26 y +63 % en 9M26; la empresa espera más del 60 % en 2027 [${aCall}].` };
k[1] = { kpi: 'Margen bruto trimestral', valor_anterior: '51,2 % (3T25)', valor_actual: '44,8 % (3T26)', variacion: '−6,4 pp', comentario: `2T26 45,5 %; guía de un 4T26 de vuelta al nivel del 2T26 y ningún regreso al 50 % en 2027 [${aQ3}, ${aCall}].` };
k[2] = { kpi: 'Ventas enero-noviembre', valor_anterior: '30.310,1 M TWD (2025)', valor_actual: '35.405,9 M TWD (2026)', variacion: '+16,8 %', comentario: `Octubre 3.196,4 M (+12,5 %) y noviembre 3.374,3 M (+15,1 %) [7, ${aNov}].` };
k.push({ kpi: 'QD (conector de refrigeración líquida) en las ventas', valor_anterior: '1 % (jul-26)', valor_actual: '2 % (ago-26)', variacion: '+1 pp', comentario: `Objetivo de 3-5 % a final de 2026 y cerca del 10 % en 2027; margen inferior a la media; capacidad que se duplica en un trimestre [${aCall}].` });
A.negocio.clientes = A.negocio.clientes.replace('El margen bruto pasó del 51,0 % del 2T25 al 45,5 % del 2T26 [8].', `El margen bruto pasó del 51,2 % del 3T25 al 44,8 % del 3T26 [${aQ3}].`);
A.negocio.confianza = 'Alta';
A.capital.politica += ` En 9M26 pagó 3.927,8 M de dividendo, vendió autocartera a empleados por 239,4 M (la autocartera baja a 101.000 acciones) y los minoritarios aportaron 1.156,1 M en la ampliación de capital de la filial Lintes [${aQ3}].`;
A.calidad.senales[1].comentario = `Inversiones a valor razonable de 2.173,4 M a sep-26; ganancia de 611,2 M en 9M26, que explica casi todo el crecimiento del beneficio [${aQ3}].`;
escribir('A.json', A);

// ───────────────────────────── B. Sector (sin cambios de fondo) ─────────────────────────────
const B = leer('B.json');
B._estado = 'Completa (20-oct-2026), revisada el 11-dic-2026: sin datos nuevos de tamaño de mercado; el ciclo se lee con la conferencia del 3T26 y la corrección de las tecnológicas de noviembre-diciembre en propio.';
escribir('B.json', B);

// ───────────────────────────── C. Gobierno ─────────────────────────────
const C = leer('C.json');
C._estado = 'Completa (20-oct-2026), revisada el 11-dic-2026: participaciones y pignoraciones de consejeros y directivos de la OpenAPI de la TWSE con datos de octubre de 2026 (publicados el 20-nov): la familia fundadora sigue igual y sin acciones pignoradas.';
const c10 = C.fuentes.find((f) => f.id === 10); c10.fecha = '2026-11-20'; c10.titulo = 'OpenAPI de la Bolsa de Taiwán: participaciones y pignoraciones de consejeros y directivos (t187ap11_L, datos de octubre de 2026)';
escribir('C.json', C);

// ───────────────────────────── D. Mercado y valoración ─────────────────────────────
const D = leer('D.json');
D._estado = 'Completa, 11-dic-2026: precio, bolsa y movimiento de Yahoo (bolsa.mjs, movimiento.mjs) al cierre del 11-dic; consenso, objetivos y comparables de Yahoo quoteSummary del 11-dic (notas/comps.mjs); bono de Taiwán de Trading Economics; transacciones y múltiplos históricos de la nota anterior (precios de cierre comprobados con bolsa.mjs).';
const fD = (id, cambio) => Object.assign(D.fuentes.find((f) => f.id === id), cambio);
fD(1, { titulo: 'Históricos diarios 3533.TW, 0050.TW y SOXX (bolsa.mjs y movimiento.mjs)', fecha: '2026-12-11' });
fD(3, { titulo: 'Fichas y estimaciones de Lotes y de sus comparables (quoteSummary, notas/comps.mjs)', fecha: '2026-12-11' });
fD(14, { titulo: 'Taiwan 10-year government bond yield (1,88 % el 11-dic-2026)', fecha: '2026-12-11' });
fD(15, { titulo: 'USD/TWD (TWD=X), 33,043 el 11-dic-2026', fecha: '2026-12-11' });
const dQ3 = nueva(D, { titulo: '嘉澤 2026Q3 合併財務報告 (XBRL de MOPS)', editor: 'MOPS (Bolsa de Taiwán)', tipo: 'Primaria', fecha: '2026-11-12', url: 'https://mopsov.twse.com.tw/server-java/t164sb01?step=1&CO_ID=3533&SYEAR=2026&SSEASON=3&REPORT_ID=C' });
const dCall = nueva(D, { titulo: '【嘉澤法說會重點內容備忘錄】未來展望趨勢 20261113', editor: 'Fugle (富果研究部)', tipo: 'Analistas', fecha: '2026-11-13', url: 'https://blog.fugle.tw/post/earnings-call-3533-2026-11-13' });
const dMes = nueva(D, { titulo: 'Monthly Sales (ventas mensuales, hasta noviembre de 2026)', editor: 'Lotes', tipo: 'Primaria', fecha: '2026-12-08', url: 'https://www.lotes.cc/en/investor.php?act=finance_month' });
const dCna1 = nueva(D, { titulo: '限空令難擋賣壓　台股重挫逾2200點史上第5大盤中跌點', editor: 'Agencia Central de Noticias (CNA)', tipo: 'Prensa', fecha: '2026-11-20', url: 'https://www.cna.com.tw/news/afe/202611200056.aspx' });
const dCna2 = nueva(D, { titulo: '台積電跌120元　台股重挫2077點寫史上收盤第4大跌點', editor: 'Agencia Central de Noticias (CNA)', tipo: 'Prensa', fecha: '2026-12-07', url: 'https://www.cna.com.tw/news/afe/202612070112.aspx' });
const dComp = nueva(D, { titulo: 'Cotizaciones diarias del ETF 0050, TAIEX, BizLink, Alchip, Wiwynn, AMD e Intel (comparación de los días de caída)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/0050.TW/history' });
const dOpen = nueva(D, { titulo: 'OpenAPI de la Bolsa de Taiwán: participaciones y pignoraciones de consejeros (t187ap11_L)', editor: 'TWSE', tipo: 'Primaria', fecha: '2026-11-20', url: 'https://openapi.twse.com.tw/v1/opendata/t187ap11_L' });

Object.assign(D.identificacion, { precio: 1410, fecha_precio: '2026-12-11', acciones: 112.43, capitalizacion_publicada: 160364, max_52s: 2955, min_52s: 1250, volumen_medio_diario: '≈ 2.458 M TWD/día (3 meses)', proximos_resultados: '2027-03-11' });

const yl = comp.tabla.find((t) => t.ticker === '3533.TW');
D.consenso = {
  guidance: `La empresa no da guía de ventas ni de beneficio. En la conferencia del 13-nov-2026 dijo que el 4T26 crecerá un poco frente al 3T26 (falta de componentes en los clientes) con el margen bruto de vuelta al del 2T26 (45,5 %); para 2027, servidores creciendo más que en 2026, un mercado de servidores +10-15 % en unidades, Venice en el 20 % del parque de AMD, Oak Stream en el 10-15 % del de Intel en el 2S27, QD cerca del 10 % de las ventas, gastos de 2.200-2.500 M por trimestre (20-23 % de las ventas) y un margen bruto que difícilmente volverá al 50 % [${dCall}]. Ventas de enero-noviembre: 35.405,9 M (+16,8 %) [${dMes}].`,
  estimaciones: [
    { periodo: '2026e', ingresos: Math.round(yl._ventas0 / 1e6), ebitda: null, ebit: null, bpa: 75.81, dpa: null, fuente: `Yahoo (S&P Global), 5 analistas para 2026 [3]` },
    { periodo: '2027e', ingresos: Math.round(yl._ventas1 / 1e6), ebitda: null, ebit: null, bpa: 109.49, dpa: null, fuente: `Yahoo (S&P Global), 16 analistas [3]` },
  ],
  recomendaciones: { n_analistas: 16, comprar: 13, mantener: 3, vender: 0, po_medio: 2286.56, po_min: 1640, po_max: 2720 },
  revisiones: `A la baja: el BPA de 2026 pasó de 84,60 hace 90 días a 80,13 hace 30 y a 75,81 hoy; el de 2027 de 116,66 a 114,46 y a 109,49 (−6,1 % en tres meses) [3]. El objetivo medio baja de 2.422,19 (20-oct) a 2.286,56 y el máximo de 3.200 a 2.720 [3, 2]. El 3T26 quedó por debajo de lo esperado (BPA de 17,05 frente a 19,57) [${dQ3}, 2]. Para el 4T26 Yahoo espera un BPA de 19,70 con ventas de 10.292 M (21,85 hace 30 días). StockAnalysis solo sirve su página del 7-oct (sin 2027e gratis): las estimaciones salen de una sola fuente [2].`,
  base_ebitda: 'NIIF', ajuste_ebitda_pct_ventas: null, confianza: 'Media',
};

D.bolsa = { ...bolsa.bolsa, posicion_corta_pct: null };
D.bolsa.comentario = `En diez años Lotes ha dado un 35,3 % anual con dividendos, por encima del ETF 0050 (20,5 %) y de SOXX (26,5 %), pero en 2025-2026 va muy por detrás: −31,8 % en 2025 frente a +36,9 % del 0050, y +10,8 % en 2026 frente a +34,0 % [1]. El castigo propio es el margen (bruto del 51 % al 44,8 % en un año) [${dQ3}]; desde noviembre se suma la corrección de las tecnológicas ligadas a la IA: el TAIEX cae un 14,6 % en un mes y SOXX un 41 % desde su máximo [${dComp}]. La beta mensual de 5 años frente al 0050 es baja (0,68), pero la semanal de 5 años es 1,13 y la de 2 años 1,22, con una volatilidad del 67 % anual [1].`;
const mv = { fecha: '2026-12-11', var_1m_pct: -19.0, var_3m_pct: -13.2, var_6m_pct: -35.2, var_12m_pct: 8.0, dist_max_52s_pct: -50.5, dist_min_52s_pct: 11.5, dist_max_historico_pct: -50.5, tendencia: 'bajista', volatilidad_60d_pct: 76, avisos: ['P5 Un 29 % por debajo de la media de 200 sesiones (tendencia bajista).'] };
D.bolsa.contexto = {
  movimiento: mv,
  movimientos_fuertes: [
    { periodo: 'may-sep 2026', var_pct: -48.9, causa: 'Del máximo de 2.955 (7-may) al mínimo de 1.510 (16-sep): caída del margen bruto del 2T26 (45,5 %) y guía de un 3T26 igual; el 13-ago cae un 10 % (límite) tras la conferencia [4, 5, 6].', veredicto: 'no cambia', condicion: null },
    { periodo: 'sep-oct 2026', var_pct: 29.5, causa: `De 1.510 (16-sep) a 1.955 (28-oct): ventas de agosto (+19,6 %) y septiembre (+16,1 %) y previsiones de inversión de los proveedores de nube para 2027 [9, 13].`, veredicto: 'no cambia', condicion: null },
    { periodo: 'nov-dic 2026', var_pct: -27.9, causa: `De 1.955 (28-oct) a 1.410 (11-dic), con caídas de −9,4 % el 16-nov, −9,7 % el 20-nov y −9,3 % el 11-dic. Son días de caída general de las tecnológicas de Taiwán: el 0050 cayó un 5,9 %, un 6,4 % y un 5,4 % esos días y BizLink, Wiwynn y Alchip entre un 5 % y un 10 % [${dComp}]. El 20-nov el TAIEX llegó a caer más de 2.200 puntos con el fondo bajista en IA y un informe de un bajista contra AMD (cliente de zócalos de Lotes) por supuestos lazos con empresas chinas en lista negra [${dCna1}]; el 7-dic el índice cerró con su cuarta mayor caída en puntos [${dCna2}]. El 3T26 (margen bruto del 44,8 %, BPA de 17,05 frente a 19,57 esperado) pesa también: el BPA de 2027 del consenso baja un 4,3 % en un mes [${dQ3}, 3].`, veredicto: 'no cambia', condicion: null },
  ],
  noticias: [
    { fecha: '2026-12-08', tipo: 'resultados', hecho: `Ventas de noviembre de 3.374,3 M (+15,1 %; +5,6 % frente a octubre); enero-noviembre 35.405,9 M (+16,8 %) [${dMes}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-20', tipo: 'rumor', hecho: `Un bajista acusa a AMD de relaciones con empresas chinas de la lista negra de EE. UU.; AMD cae un 13,2 % ese día. AMD es uno de los dos clientes de plataforma de Lotes en zócalos de servidor (Venice); no hay medida oficial contra AMD [${dCna1}, ${dComp}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-20', tipo: 'directivos', hecho: `Participaciones de consejeros y directivos a octubre de 2026: la familia fundadora sigue con las mismas acciones y nadie tiene acciones pignoradas [${dOpen}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-13', tipo: 'resultados', hecho: `Conferencia del 3T26: plataformas nuevas más lentas de lo previsto en 2026, 4T26 con ventas algo por encima del 3T26 y margen bruto de vuelta al 45,5 %, 2027 con servidores creciendo más que en 2026 y margen bruto lejos del 50 % [${dCall}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-12', tipo: 'resultados', hecho: `3T26: ventas de 9.957,6 M (+18,2 %), margen bruto del 44,8 %, resultado de explotación −9,6 % y BPA de 17,05 (19,57 esperado) [${dQ3}, 2].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-10', tipo: 'resultados', hecho: `Ventas de octubre de 3.196,4 M (+12,5 %) [${dMes}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-08-12', tipo: 'ampliación o convertible', hecho: 'El consejo aprueba suscribir la ampliación de capital en efectivo de su filial Lintes (6715); es una emisión de la filial, no de Lotes [8].', veredicto: 'no cambia', condicion: null },
  ],
  proximos_resultados: '2027-03-11',
  veredicto: 'no cambia',
  condicion: null,
  comentario: `La acción cae un 19,0 % en un mes y está un 50,5 % por debajo del máximo de mayo y un 29 % por debajo de su media de 200 sesiones [1]. Los tres días de caída fuerte desde el informe anterior coinciden con caídas generales de las tecnológicas de Taiwán (0050 −5,4 % a −6,4 %) y no con noticias propias [${dComp}]; lo propio es el 3T26, ya en las cuentas que usamos. No hay hecho pendiente con fecha que pueda mover el precio más de un 5 % por causa de la empresa: sin colocaciones ni convertibles de Lotes, la familia no vende ni pignora y los resultados anuales llegan hacia el 11-mar-2027 (fecha estimada: los de 2025 se publicaron el 11-mar-2026), a más de 15 días. La tendencia bajista es de mercado. Veredicto: no cambia.`,
};

D.comparables.empresas = comp.tabla.filter((t) => t.ticker !== '3533.TW').map(({ _precio, _divisa, _divisa_cuentas, _bpa0, _bpa1, _n0, _n1, _ventas0, _ventas1, _objetivo, _obj_min, _obj_max, _n_obj, _recom, _bpa_90d, _bpa_30d, ...e }) => e);
D.comparables.criterio = 'Fabricantes de conectores y cables de interconexión con clientes de servidores y PC: Amphenol y TE (los dos grandes del mundo), Foxconn Interconnect (FIT, el rival directo en zócalos de CPU; cotiza en Hong Kong), Hirose y JAE (conectores japoneses de margen alto), BizLink, Sinbon y Aces (cables y conectores taiwaneses de servidores), Alltop (conectores de servidor, Taiwán) y Luxshare (gran ensamblador chino de conectores y cables). Ninguno es un fabricante puro de zócalos. Estimaciones de Yahoo a 11-dic-2026; PER de los próximos 12 meses = 0,05 × 2026e + 0,95 × 2027e (TE: ejercicio a septiembre, 0,8 × sep-27 + 0,2 × sep-28; japonesas: 0,3 × mar-27 + 0,7 × mar-28). Divisas a 11-dic: 33,043 TWD por dólar, 4,2251 por HKD, 0,2027 por yen, 4,9523 por yuan. Alltop tiene un solo analista.';
escribir('D.json', D);

// ───────────────────────────── E. Sentimiento ─────────────────────────────
const E = leer('E.json');
E._estado = 'Sin debate reciente, 11-dic-2026: la sección va a null (protocolo de huecos).';
E.sentimiento = null;
E.fuentes = [];
E.huecos = [{ seccion: 'sentimiento', campo: 'sentimiento', tipo: 'Complemento', intentos: '1) buscador de PTT Stock (嘉澤): el último hilo es de mayo de 2026, nada de septiembre-diciembre; 2) CMoney 股市爆料同學會 (foro de 3533): «目前沒有任何討論», sin mensajes; 3) Reddit y Stocktwits: sin hilos de 3533 (como en octubre)', decision: 'Omitido' }];
escribir('E.json', E);
console.log('Notas A-E escritas. Fuentes nuevas A:', aQ3, aQ2, aQ4, aCall, aNov, '· D:', dQ3, dCall, dMes, dCna1, dCna2, dComp, dOpen);
