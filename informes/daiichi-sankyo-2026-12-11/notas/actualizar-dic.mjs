// actualizar-dic.mjs — Daiichi Sankyo, iteración del 11-dic-2026 (sin resultados nuevos: el 3T FY2026 sale el 29-ene-2027).
// Parte de las notas A-E del informe del 9-nov (copiadas a esta carpeta) y cambia lo que mueven el mercado y las noticias
// del 9-nov al 11-dic: precio, bolsa, consenso, comparables (rehechos con Yahoo del 11-dic), tasa libre, fecha de
// resultados, hechos de gobierno, competencia (SABCS) y sentimiento. Las cuentas (A) se han vuelto a comprobar contra el
// Tanshin del 2T (notas/docs/tanshin-2T26.txt): no cambian. Se ejecuta UNA vez:
//   node informes/daiichi-sankyo-2026-12-11/notas/actualizar-dic.mjs
// Nota: tras ejecutarlo, las citas con letra dentro de cada nota se pasaron a su numeración propia ([D33] → [33] en D.json) y en E.json se quitaron las citas a fuentes de D (un sed a mano, 11-dic 12:05).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const leer = (f) => JSON.parse(readFileSync(join(dir, f), 'utf8'));
const escribir = (f, o) => writeFileSync(join(dir, f), JSON.stringify(o, null, 2));
const A = leer('A.json'), B = leer('B.json'), C = leer('C.json'), D = leer('D.json'), E = leer('E.json');
const bolsa = leer('bolsa.json');
const nueva = (nota, f) => { const id = Math.max(...nota.fuentes.map((x) => x.id)) + 1; nota.fuentes.push({ id, ...f }); return id; };

// ───────────── A. Cuentas: sin cambios de cifras; fecha de resultados ─────────────
const a1 = nueva(A, { titulo: 'Investors (calendario IR: FY2026 Q3 Earnings Call, 29-ene-2027, 17:30-18:30 JST)', editor: 'Daiichi Sankyo', tipo: 'Primaria', fecha: '2026-12-11', url: 'https://www.daiichisankyo.com/investors/' });
A.trimestres.ultima_presentacion = (A.trimestres.ultima_presentacion || '') + ` Sin resultados nuevos desde el 30-oct: el 3T FY2026 se publica el 29-ene-2027 [${a1}].`;

// ───────────── B. Competencia: SABCS de diciembre de 2026 ─────────────
const b1 = nueva(B, { titulo: '2026 SABCS: Efficacy and Biomarker Insights From ARIADNE, ASCENT-07, NATALEE, and DESTINY-Breast11', editor: 'Targeted Oncology', tipo: 'Prensa', fecha: '2026-12-09', url: 'https://www.targetedonc.com/view/sabcs-ariadne-ascent-07-natalee-destiny-breast11-breast-cancer-her2' });
const b2 = nueva(B, { titulo: 'Datroway shrank no tumors in 28 breast cancer patients whose disease progressed on Enhertu (TRADE-DXd / TBCRC 064, SABCS)', editor: 'Medical Daily', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.medicaldaily.com/datroway-after-enhertu-breast-cancer-trial-482177' });
B.competencia.amenazas = (B.competencia.amenazas || '') + ` En la SABCS de diciembre de 2026, ASCENT-07 (Trodelvy de Gilead, ADC anti-TROP2 rival de Datroway, en primera línea de mama HR+ tras hormonoterapia) no alcanzó su objetivo principal: supervivencia libre de progresión de 8,3 frente a 8,2 meses (HR 0,86; p = 0,138) [${b1}]; un rival directo menos en mama. En sentido contrario, el fase 2 TRADE-DXd no obtuvo ninguna respuesta con Datroway en 28 pacientes que ya habían progresado con Enhertu (2,1 meses de mediana sin progresión): dos ADC con la misma carga útil no se suman en secuencia [${b2}].`;

// ───────────── C. Gobierno: hechos del 9-nov al 11-dic ─────────────
const c1 = nueva(C, { titulo: 'Daiichi Sankyo Appoints Shizuko Ueno as Chief Operating Officer to Drive Execution of Current Five-Year Business Plan', editor: 'Daiichi Sankyo', tipo: 'Primaria', fecha: '2026-12-01', url: 'https://www.daiichisankyo.com/files/news/pressrelease/pdf/202612/20261201_E.pdf' });
const c2 = nueva(C, { titulo: 'Enhertu Supplemental New Drug Application Submitted in Japan for HER2 Expressing Uterine Carcinosarcoma', editor: 'Daiichi Sankyo', tipo: 'Primaria', fecha: '2026-11-12', url: 'https://www.daiichisankyo.com/files/news/pressrelease/pdf/202611/20261112_E.pdf' });
const c3 = nueva(C, { titulo: 'Press Releases (Daiichi Sankyo US): 30-oct y 1-dic-2026, sin otros comunicados hasta el 10-dic', editor: 'Daiichi Sankyo, Inc.', tipo: 'Primaria', fecha: '2026-12-10', url: 'https://daiichisankyo.us/press-releases' });
const c4 = nueva(C, { titulo: 'Kabutan: noticias de 4568 del 9-nov al 11-dic-2026 (sin informes de participación significativa)', editor: 'Kabutan', tipo: 'Prensa', fecha: '2026-12-11', url: 'https://kabutan.jp/stock/news?code=4568' });
C.gobierno.alertas.push(
  `**Nuevo director de operaciones (1-dic-2026).** Shizuko Ueno, consejera representante y jefa del negocio de Japón, será Executive Vice President y COO desde el 1-abr-2027, un cargo nuevo que reporta al CEO Okuzawa y preside el equipo de funciones corporativas; Atsushi Tsukamoto será director de estrategia (sustituye a Nobuo Murakami) y Ari Fujishiro, director de asuntos corporativos [${c1}]. Es una sucesión interna anunciada con cuatro meses de antelación, no un cambio de CEO.`,
  `**Hechos relevantes del 9-nov al 11-dic-2026 (comprobados uno a uno)**: solicitud en Japón de Enhertu para carcinosarcoma uterino HER2 (12-nov) [${c2}] y nombramientos del 1-dic [${c1}]; ningún otro comunicado en la web de EE. UU. ni en Japón [${c3}]. Sin informes de participación significativa nuevos ni cambios en el consejo; sin recompras anunciadas [${c4}].`,
);
C.directivos.comentario += ` El 1-dic-2026 la empresa nombró a Shizuko Ueno directora de operaciones (COO) desde abril de 2027, al lado del CEO, para ejecutar el plan a cinco años [${c1}]: refuerza la ejecución tras un año de sorpresas, pero añade otro cambio a una cúpula ya muy renovada.`;

// ───────────── D. Mercado ─────────────
const d1 = nueva(D, { titulo: 'Históricos diarios de 4568.T, 1305.T (TOPIX) y 1621.T (TOPIX-17 farmacéutico), hasta el 11-dic-2026', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/4568.T/history' });
const d2 = nueva(D, { titulo: 'Daiichi Sankyo (4568.T): earningsTrend, financialData, recommendationTrend y calendarEvents (quoteSummary)', editor: 'Yahoo Finance', tipo: 'Analistas', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/4568.T/analysis' });
const d3 = nueva(D, { titulo: 'Chugai (4519.T), Takeda (4502.T), Astellas (4503.T), Otsuka (4578.T), AstraZeneca (AZN), Merck (MRK), Pfizer (PFE) y Roche (RO.SW): price, financialData, defaultKeyStatistics y earningsTrend (quoteSummary)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://query2.finance.yahoo.com/v10/finance/quoteSummary/4519.T?modules=price,financialData,defaultKeyStatistics,earningsTrend' });
const d4 = nueva(D, { titulo: 'Interest Rate (JGB constant maturity yields), diciembre de 2026', editor: 'Ministerio de Hacienda de Japón', tipo: 'Primaria', fecha: '2026-12-10', url: 'https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/jgbcme.csv' });
const d5 = nueva(D, { titulo: 'Euro foreign exchange reference rates (USD 1,0855; JPY 174,98; CHF 0,9324)', editor: 'Banco Central Europeo', tipo: 'Primaria', fecha: '2026-12-10', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' });
const d6 = nueva(D, { titulo: 'レーティング日報 (17-nov y 11-dic-2026): Morgan Stanley MUFG 4.850 → 4.450 JPY; Mizuho 4.100 → 3.600 JPY', editor: 'Kabutan', tipo: 'Analistas', fecha: '2026-12-11', url: 'https://kabutan.jp/stock/news?code=4568&b=n202612111144' });
const d7 = nueva(D, { titulo: '前日に動いた銘柄 part1 (25-nov-2026: 第一三共 +158,5, «医薬品セクターが上昇率トップ»)', editor: 'Kabutan', tipo: 'Prensa', fecha: '2026-11-26', url: 'https://kabutan.jp/stock/news?code=4568&b=n202611260111' });

const id = bolsa.identificacion;
Object.assign(D.identificacion, {
  precio: id.precio, fecha_precio: id.fecha_precio, max_52s: id.max_52s, min_52s: id.min_52s,
  capitalizacion_publicada: 5320433,
  volumen_medio_diario: '≈ 7,4 M acciones/día, ≈ 20.700 M JPY/día (3 meses)',
  proximos_resultados: '2027-01-29',
});
D.notas_integrador += ` | 11-DIC: precio 2.920 (cierre del 11-dic, Yahoo; −3,4 % en la sesión con el TOPIX −3,1 %); acciones 1.822,07 M (sin cambios: no hay balance nuevo ni recompras); capitalización de Yahoo 5.320.433 M = 2.920 × 1.822,07; próximos resultados 29-ene-2027 (calendario de la empresa).`;

// Consenso (Yahoo, 11-dic): BPA FY2026e 154,62 (16 analistas), FY2027e 186,38; ventas 2.375.700 y 2.403.172; objetivo 3.933,75.
D.consenso.estimaciones[0] = { ...D.consenso.estimaciones[0], ingresos: 2375700, bpa: 154.62, fuente: `Yahoo Finance, 16 analistas, 11-dic-2026 [${d2}]; EBITDA, EBIT y DPA de MarketScreener, sin actualizar desde octubre [9]` };
D.consenso.estimaciones[1] = { ...D.consenso.estimaciones[1], ingresos: 2403172, bpa: 186.38, fuente: `Yahoo Finance, 16 analistas, 11-dic-2026 [${d2}]; EBITDA, EBIT y DPA de MarketScreener [9]` };
D.consenso.estimaciones[2].fuente = 'MarketScreener (columna «2029», ejercicio a marzo de 2029), sin actualizar desde octubre de 2026 (comprobado el 11-dic) [9]';
D.consenso.recomendaciones = { n_analistas: 16, comprar: 13, mantener: 3, vender: 0, po_medio: 3933.75, po_min: 2750, po_max: 5200 };
D.consenso.revisiones = `Un mes después de los resultados del 2T el consenso de BPA sube poco: FY2026e 154,62 JPY (153,03 hace 30 días y 151,21 hace 90) y FY2027e 186,38 (185,85 hace 30 días y 180,76 hace 90) [${d2}]. Lo que baja son los objetivos: el medio pasa de 4.021,25 a 3.933,75 JPY (16 analistas; 2.750-5.200) [${d2}], con dos recortes con nombre: Morgan Stanley MUFG de 4.850 a 4.450 (17-nov, mantiene sobreponderar) y Mizuho de 4.100 a 3.600 (11-dic, mantiene comprar) [${d6}]. La distribución no cambia en tres meses: 13 comprar (3 compra fuerte) y 3 mantener. El consenso de FY2026e queda un 12,1 % por encima de la guía (137,94), que la empresa no ha tocado. MarketScreener sigue sin actualizar (cabecera del 6-oct) [9].`;
D.consenso.guidance = D.consenso.guidance.replace('Guía confirmada el 30-oct-2026 sin cambios [31].', `Guía confirmada el 30-oct-2026 sin cambios [31] y sin revisión posterior hasta el 11-dic (el Tanshin no se ha modificado; próxima ocasión, el 29-ene-2027) [${d2}].`);

// Bolsa (bolsa.mjs, 11-dic).
D.bolsa = { ...D.bolsa, ...bolsa.bolsa, posicion_corta_pct: null };
delete D.bolsa.tramo_drawdown;

// Comparables rehechos con Yahoo del 11-dic (cálculo en /tmp con notas/comps.mjs; divisas BCE 10-dic: 161,20 JPY/USD, 187,67 JPY/CHF).
const roic = { '4519': 43.7, '4502': 5.1, '4503': 16.2, '4578': 12.1, AZN: 16.1, MRK: 14.1, PFE: 13.5, ROG: 28.1 };
const fila = (nombre, ticker, pais, capitalizacion, ev_ventas, ev_ebitda_ltm, per_ntm, crecimiento_pct, margen_ebitda_pct, dn_ebitda, fcf_yield_pct) =>
  ({ nombre, ticker, pais, capitalizacion, ev_ventas, ev_ebitda_ltm, ev_ebitda_ntm: null, per_ntm, crecimiento_pct, margen_ebitda_pct, roic_pct: roic[ticker], dn_ebitda, fcf_yield_pct });
D.comparables.empresas = [
  fila('Chugai Pharmaceutical', '4519', 'JP', 11871194, 7.93, 15.8, 20.44, 7.3, 50.2, -0.93, 1.8),
  fila('Takeda Pharmaceutical', '4502', 'JP', 11345083, 3.51, 12.0, null, 2.3, 29.1, 3.74, 6.0),
  fila('Astellas Pharma', '4503', 'JP', 5001916, 2.22, 7.0, 9.42, -4.0, 31.9, 0.38, 7.0),
  fila('Otsuka Holdings', '4578', 'JP', 6535197, 2.46, 10.9, 17.08, 4.4, 22.6, 0.16, 1.2),
  fila('AstraZeneca', 'AZN', 'GB', 45980982, 4.99, 14.6, 16.43, 7.5, 34.1, 1.23, 2.0),
  fila('Merck & Co.', 'MRK', 'US', 55428191, 5.76, 13.2, 16.25, 2.7, 43.8, 1.5, 4.1),
  fila('Pfizer', 'PFE', 'US', 25772416, 3.29, 8.4, 9.51, -4.2, 39.2, 1.98, 8.1),
  fila('Roche Holding', 'ROG', 'CH', 60707577, 5.59, 14.7, 18.46, 5.3, 38.1, 1.2, 3.2),
];
D.comparables.criterio = D.comparables.criterio.replace(/\*\*Rehechas el 9-nov-2026[^*]*\*\*[^[]*\[30\]\./, `**Rehechas el 11-dic-2026 con los datos de cada empresa en Yahoo Finance, no escaladas** [${d3}].`);
D.comparables.comentario = `Fuente: Yahoo Finance, 11-dic-2026 (cierre del 11-dic en Tokio y Zúrich; del 10-dic en Nueva York) [${d3}]. Capitalización, EV/ventas, EV/EBITDA y margen EBITDA de los últimos 12 meses publicados; deuda neta sobre EBITDA = (EV − capitalización) / EBITDA; rentabilidad por flujo libre = flujo libre de 12 meses / capitalización. **PER de los próximos 12 meses calculado por nosotros**: precio ÷ (BPA de consenso del ejercicio en curso y del siguiente ponderados por los meses que caen en los próximos 12: 3,6 meses del ejercicio a marzo de 2027 para Takeda, Astellas y Daiichi; 0,7 meses de 2026 para las de año natural). Crecimiento: ventas de consenso de los próximos 12 meses frente a las de los últimos 12. Divisas del BCE del 10-dic: 161,20 JPY/USD y 187,67 JPY/CHF [${d5}]. ROIC: Stock Analysis del 8-oct (la web no se deja leer sin navegador). **Takeda sin PER**: Yahoo ha pasado su consenso a BPA «core» (494 JPY para FY2026e, 453 hace 30 días), que no es la base publicada que usamos para Daiichi y para el objetivo a 12 meses; con él saldría a 13,8 veces y la mediana bajaría de 16,43 a 16,34. Roche, con la acción al portador (RO.SW) y un solo analista en Yahoo.`;

// Bolsa: contexto se redacta en iteracion.mjs (propio). Tasa libre en notas_integrador.
D.notas_integrador += ` | WACC 11-DIC: JGB a 10 años 2,681 % el 10-dic-2026 (MOF; el del 11-dic aún no publicado) [${d4}].`;

// ───────────── E. Sentimiento ─────────────
const e1 = nueva(E, { titulo: '第一三共(株)【4568】：掲示板 (página del 11-dic-2026, unos 80 mensajes del 10 y 11-dic; «みんなの評価» de la semana)', editor: 'Yahoo!ファイナンス', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://finance.yahoo.co.jp/quote/4568.T/forum' });
const e2 = nueva(E, { titulo: 'DSNKY: análisis y noticias (RSS): «Rising Oncology Pureplay Investment At Tantalizing Value» (19-nov) y sesión ESG del 25-nov', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-11-27', url: 'https://seekingalpha.com/api/sa/combined/DSNKY.xml' });
const e3 = nueva(E, { titulo: '＜みんかぶ・個人投資家の予想から＞＝「売り予想数上昇」４位に第一三共', editor: 'Kabutan (Minkabu)', tipo: 'Foros y redes', fecha: '2026-11-11', url: 'https://kabutan.jp/stock/news?code=4568&b=n202611110554' });
const e4 = nueva(E, { titulo: 'DSNKY stream (revisado el 11-dic: sin mensajes desde el 28-sep)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://api.stocktwits.com/api/2/streams/symbol/DSNKY.json' });
const S = E.sentimiento;
S.revisadas = [
  { plataforma: 'Yahoo!ファイナンス (Japón), foro de 4568', fecha: '2026-12', n_comentarios: 80, tono: 'Dividido', resumen: `En la semana, el indicador del propio foro da un 70 % de «comprar» o «comprar con fuerza» y un 20 % de «vender» [${e1}]. Pero el día 11 domina el cansancio: la acción vuelve a caer en cuanto pasa de 3.000 JPY («3日天下»), la caída es mayor que la de otros farmacéuticos, el recorte del objetivo de Mizuho a 3.600 JPY escuece y vuelven las quejas contra el CEO y por la falta de recompras. Los alcistas hablan de rentabilidad por dividendo y de comprar en las caídas [${e1}].` },
  { plataforma: 'Seeking Alpha (titulares y artículos de DSNKY)', fecha: '2026-11', n_comentarios: 6, tono: 'Positivo', resumen: `Un artículo de opinión nuevo (19-nov) la presenta como una farmacéutica de oncología pura «a un valor tentador»; además, la transcripción y las diapositivas de la sesión de sostenibilidad del 25-nov, sin cifras nuevas de negocio [${e2}].` },
  { plataforma: 'Minkabu (previsiones de particulares, vía Kabutan)', fecha: '2026-11', n_comentarios: 10, tono: 'Negativo', resumen: `El 11-nov Daiichi era la cuarta acción en aumento de previsiones de venta de los particulares de Minkabu, tras la caída del 6-nov y el rebote posterior [${e3}].` },
  { plataforma: 'Stocktwits (DSNKY)', fecha: '2026-12', n_comentarios: 25, tono: 'Positivo', resumen: `Sin mensajes nuevos desde el 28-sep; los anteriores, casi todos alcistas («la japonesa más infravalorada») [${e4}].` },
  ...S.revisadas.filter((r) => /conferencia|ESMO/i.test(r.plataforma)),
];
S.tendencia = 'Estable';
S.temas = [
  { tema: 'La acción no aguanta por encima de 3.000 JPY', postura: 'Bajista', peso: 'Alto', contraste: `Es cierto en el precio: el 11-dic cae un 3,4 % (TOPIX −3,1 %) justo después de tres sesiones por encima de 3.000; pero el día fue de caída general del mercado japonés, con vencimiento de derivados, y el sector farmacéutico había liderado las subidas del 25-nov [E${e1}, D${d7}].` },
  { tema: 'Recortes de objetivos de los analistas', postura: 'Bajista', peso: 'Medio', contraste: `Dos recortes con nombre (Morgan Stanley MUFG a 4.450 y Mizuho a 3.600), sin cambiar la recomendación; el objetivo medio baja un 2,2 %, hasta 3.933,75, mientras el BPA de consenso sube algo [D${d2}, D${d6}].` },
  { tema: 'Retraso de AVANZAR y rivales de Datroway en pulmón', postura: 'Bajista', peso: 'Medio', contraste: 'Sigue siendo el hito binario de enero-marzo de 2027; el informe lo deja en el escenario alcista, no en el base.' },
  { tema: 'Barata frente a su historia y con dividendo creciente', postura: 'Alcista', peso: 'Medio', contraste: 'El PER adelantado está muy por debajo de su mediana de cinco años (desrateada); por eso el método usa la regla v2, que no supone que vuelva el múltiplo antiguo. El dividendo previsto (100 JPY) da un 3,4 % al precio de hoy.' },
  { tema: 'Quejas contra el CEO y por la falta de recompras', postura: 'Bajista', peso: 'Bajo', contraste: 'El voto en contra de Okuzawa subió al 12,1 % en la junta de 2026; la empresa no ha anunciado recompras desde la de FY2025 y está emitiendo bonos para financiar existencias.' },
];
S.lectura = `El sentimiento sigue partido y no es extremo. Los particulares japoneses están cansados del precio (no se sostiene por encima de 3.000 JPY) y culpan al CEO y a la falta de recompras; los foros en inglés la ven barata. Desde el 9-nov no ha aparecido ningún riesgo nuevo que el informe no recoja: los dos recortes de objetivos de los analistas no tocan su BPA, la caída del 11-dic fue de mercado y el resultado negativo de un rival (ASCENT-07, de Gilead) favorece a Datroway en mama. El hito que mueve la cotización sigue siendo AVANZAR (enero-marzo de 2027), binario para el precio y no para el caso base.`;
S.confianza = 'Media';
E.huecos = [{ seccion: 'sentimiento', campo: 'Reddit, みんかぶ (foro), 株予報 y X', tipo: 'Complemento', intentos: '1) Reddit: bloquea el acceso automático (9-nov); 2) みんかぶ y 株予報: error del sitio o límite de peticiones (9-nov); se usa la nota de Kabutan sobre las previsiones de Minkabu (11-nov); 3) X: no accesible sin cuenta.', decision: 'Se cubre con el foro de Yahoo!ファイナンス, Seeking Alpha, Minkabu vía Kabutan, Stocktwits, la conferencia de resultados y la prensa de la ESMO.' }];

for (const [f, o] of [['A.json', A], ['B.json', B], ['C.json', C], ['D.json', D], ['E.json', E]]) escribir(f, o);
console.log('Notas puestas al día. Fuentes nuevas:', { A: [a1], B: [b1, b2], C: [c1, c2, c3, c4], D: [d1, d2, d3, d4, d5, d6, d7], E: [e1, e2, e3, e4] });
