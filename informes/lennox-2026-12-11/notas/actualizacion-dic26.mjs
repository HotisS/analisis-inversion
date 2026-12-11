// Iteración del 11-dic-2026 sin resultados nuevos (el 3T26 del 28-oct ya estaba en el informe del 29-oct).
// Parte de las notas A-E del 29-oct (copiadas, cuentas XBRL idénticas a las de entonces) y aplica lo que cambia:
// precio y bolsa (bolsa.mjs y movimiento.mjs, cierre del 10-dic), consenso revisado (Yahoo, 11-dic), comparables rehechos
// (Yahoo, misma fecha), bono y prima de mercado de diciembre, transcripción del 3T26, envíos AHRI de septiembre, 3T26 de Carrier,
// relevo en Building Climate Solutions (8-K del 2-nov), Form 4 de noviembre, 13G/A de Viking y sentimiento de nov-dic.
// Ejecutar una sola vez desde las copias del 29-oct: node actualizacion-dic26.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
const lee = (n) => JSON.parse(readFileSync(join(dir, n), 'utf8'));
const escribe = (n, o) => writeFileSync(join(dir, n), JSON.stringify(o, null, 1));
const bolsa = lee('bolsa.json');
const comps = lee('comparables-calculo.json');

// ---------------- A ----------------
const A = lee('A.json');
if (A._dic26) throw new Error('A.json ya actualizado');
A._dic26 = true;
A.fuentes.push({ id: 17, titulo: 'Lennox International (LII) Q3 2026 earnings call transcript (28-oct-2026)', editor: 'Earnings Whispers', tipo: 'Primaria', fecha: '2026-10-28', url: 'https://www.earningswhispers.com/transcript/LII/Q32026' });
A.trimestres.ultima_presentacion = `**3T26 (28-oct-2026, antes de la apertura).** BPA ajustado de 6,84 USD frente a 7,34 de consenso (MarketBeat, 23-oct) y ventas de 1.573 M, en línea con los 1.570 M esperados [3, 16]. La sorpresa es el margen: residencial pierde 4,9 puntos (18,7 %) por bajadas de precio selectivas «para defender y recuperar cuota», inflación y aranceles [3]. En la conferencia la dirección explicó el giro a una política de precios «dinámica» en residencial, con 47 M USD de aranceles e inflación netos de productividad en el trimestre y aranceles 232 sobre derivados del 25 % que no esperaba; dio por terminado el cambio a refrigerantes A2L, situó el inventario propio un 15 % por debajo y dijo que lo peor de la menor absorción de costes ya ha pasado [17]. Sobre 2027 adelantó «más ventas, más BPA y más EBIT en dólares» y una subida de precios a principios de año, sin cifras hasta la guía de enero; los centros de datos no están en ese plan [17]. La guía de BPA ajustado 2026 baja a 21,00-21,50 USD (antes 23,00-24,00), la de flujo libre a 700-750 M y la de ventas a +6 % (residencial −4 %, comercial +23 %) [3, 5, 17]. Implica un 4T26 de 3,11-3,61 USD de BPA ajustado frente a 4,45 en el 4T25 (estimación propia: guía menos 17,89 USD de nueve meses), con ventas orgánicas cayendo un dígito medio [17]. **Qué preguntaron y qué no contestó.** Casi todas las preguntas fueron sobre la cuota perdida (dónde, frente a quién, cuánto cuesta recuperarla), el margen del 4T y cuánto precio hará falta en 2027; la dirección no cuantificó la cuota, ni el recorte de capacidad, ni la guía de 2027 («demasiado pronto») [17]. **2T26 (29-jul).** Ya había recortado la guía (de 23,50-25,00 a 23,00-24,00), dio por normalizado el inventario de los distribuidores y retrasó a 2027 la recuperación residencial [15].`;
A.huecos = A.huecos.filter((h) => !/Transcripción de la conferencia del 3T26/.test(h.campo));
A.capital.politica = A.capital.politica.replace('En 2025 se recompraron 482 M (0,9 millones de acciones) y en nueve meses de 2026, 302 M (0,65 millones) [1, 4].',
  'En 2025 se recompraron 482 M (0,9 millones de acciones) y en nueve meses de 2026, 301,9 M (0,65 millones); en el 3T26, 150,0 M (354.046 acciones a 445,30 USD en agosto y 386,18 en septiembre) [1, 4]. La dirección dice que seguirá recomprando de forma oportunista cuando la acción cotice por debajo de su valor intrínseco, sin pasar de su objetivo de deuda neta sobre EBITDA [4, 17].');
escribe('A.json', A);

// ---------------- B ----------------
const B = lee('B.json');
B.fuentes.push(
  { id: 28, titulo: 'Cooling equipment shipments extend growth streak to eight months (envíos AHRI de septiembre de 2026)', editor: 'The ACHR News', tipo: 'Sectorial', fecha: '2026-11-13', url: 'https://www.achrnews.com/articles/167004-cooling-equipment-shipments-extend-growth-streak-to-eight-months' },
  { id: 29, titulo: 'Carrier residential HVAC rebounds but price hikes loom (3T26 de Carrier)', editor: 'The ACHR News', tipo: 'Prensa', fecha: '2026-11-02', url: 'https://www.achrnews.com/articles/166938-carrier-residential-hvac-rebounds-but-price-hikes-loom' },
);
const s = B.sector;
s.tamano = s.tamano.replace('y 6,39 millones hasta agosto de 2026 (+6,2 %) [4, 5].', 'y 7,06 millones hasta septiembre de 2026 (+7,9 %) [4, 28].');
s.ciclo.comentario = `Los envíos de AHRI tocaron fondo en 2025 (−20,0 %, 7,75 millones) tras el adelanto de compras de 2024; en 2026 suman ocho meses seguidos de subida: +27,3 % en septiembre y +7,9 % en el año (7,06 millones) [4, 28]. Carrier vendió en el 3T26 más de un 30 % más en residencial de las Américas, eleva su previsión del mercado de 2026 a 7,5-8 millones de unidades y subirá precios un 8 % en residencial a final de año, con el inventario del canal igual que hace un año [29]; Watsco ve el residencial estabilizado (unidades +5 % en el 3T26) [10]. Lennox, en cambio, aún no ve una recuperación amplia [19]: el mercado se recupera y ella pierde cuota. En 2020 los envíos subieron un 10,1 % y en 2021 un 9,3 % [6]; en 2022-2023 la normalización llevó de 10,2 a 8,7 millones [4, 6]. No tenemos la serie de 2008-09 en fuente primaria.`;
s.drivers[0].evidencia = s.drivers[0].evidencia.replace('[4, 6].', '[4, 6]; en 2026 vuelve a crecer (+7,9 % hasta septiembre) [28].');
B.huecos = B.huecos.map((h) => /Carrier y Trane/.test(h.campo)
  ? { ...h, campo: 'Comentario de Trane sobre el residencial en el 3T26', intentos: '1) EDGAR (8-K del 3T26 de Trane sin desglose residencial por unidades); 2) prensa sectorial (ACHR News: solo Carrier y Lennox); 3) se usa el 3T26 de Carrier y de Watsco', decision: 'Omitido; Carrier y Watsco cubren el residencial' }
  : h);
escribe('B.json', B);

// ---------------- C ----------------
const C = lee('C.json');
C.fuentes[4] = { id: 5, titulo: 'Form 4 de consejeros y directivos presentados entre el 11-dic-2025 y el 10-dic-2026 (form4.mjs)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-12-10', url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001069202&type=4' };
const nC = C.fuentes.length;
C.fuentes.push(
  { id: nC + 1, titulo: 'Form 8-K (Items 5.02 y 7.01): jubilación de Joseph F. Nassab y nombramiento de Geoffrey Dethlefsen en Building Climate Solutions', editor: 'Lennox International (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-11-02', url: 'https://www.sec.gov/Archives/edgar/data/1069202/000106920226000102/lii-20261030.htm' },
  { id: nC + 2, titulo: 'Schedule 13G/A (enmienda n.º 1) de Viking Global Investors: 2.279.244 acciones, 6,7 % a 30-sep-2026', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-16', url: 'https://www.sec.gov/Archives/edgar/data/1069202/000090514826004960/xslSCHEDULE_13G_X02/primary_doc.xml' },
);
const c8k = nC + 1, c13g = nC + 2;
const eq = C.directivos.equipo;
const iN = eq.findIndex((e) => /Nassab/.test(e.nombre));
eq[iN].cargo = 'Presidente de Building Climate Solutions (comercial) hasta el 31-dic-2026';
eq[iN].trayectoria += ` Se jubila el 31-dic-2026 y pasa a asesor estratégico hasta febrero de 2028 (180.000 USD al año, con no competencia de 24 meses); le sucede Geoffrey Dethlefsen, director general del comercial de Lennox [${c8k}].`;
C.directivos.comentario += ` El 30-oct el presidente del comercial, Joe Nassab, anunció su jubilación a 31-dic-2026; le sustituye un directivo de la casa, Geoffrey Dethlefsen, y Nassab se queda como asesor hasta 2028 [${c8k}]. No cambia el primer ejecutivo ni el presidente.`;
const g = C.gobierno;
g.insiders = [
  { fecha: '2026-11-09', persona: 'Daniel M. Sessa (director de personas)', operacion: 'Venta', acciones: 829, importe: 0.29 },
  { fecha: '2026-11-09', persona: 'Joseph F. Nassab (presidente del comercial)', operacion: 'Venta', acciones: 245, importe: 0.09 },
  ...g.insiders.filter((x) => x.fecha >= '2025-12-11'),
];
const iV = g.accionistas.findIndex((a) => /Viking/.test(a.nombre));
g.accionistas[iV] = { nombre: 'Viking Global Investors', pct: 6.7, tipo: 'Fondo de inversión', variacion: `Sube del 5,2 % (13G de abril de 2026) al 6,7 % a 30-sep-2026 (13G/A del 16-nov): compró en plena caída [7, ${c13g}]` };
g.alertas = g.alertas.map((t) => /Ningún consejero ni directivo ha comprado/.test(t)
  ? `Ningún consejero ni directivo ha comprado acciones en mercado en los últimos 12 meses pese a la caída al mínimo de 52 semanas; ventas pequeñas (1,47 M USD), ninguna con plan 10b5-1; las últimas, 0,38 M el 9-nov tras ejercer opciones (directores de personas y del comercial) [5].`
  : t);
g.alertas.push(`Relevo en el segmento comercial: Joe Nassab se jubila el 31-dic-2026 y le sustituye Geoffrey Dethlefsen, de la casa [${c8k}]. A 10-dic no constaban ventas de John W. Norris III con su plan 10b5-1 (activo desde el 19-nov) [5].`);
escribe('C.json', C);

// ---------------- D ----------------
const D = lee('D.json');
const id = D.identificacion;
Object.assign(id, { precio: 354.55, fecha_precio: '2026-12-10', max_52s: bolsa.identificacion.max_52s, min_52s: bolsa.identificacion.min_52s, capitalizacion_publicada: 12129,
  volumen_medio_diario: '≈ 243 M USD/día (3 meses; 0,68 M de acciones)', proximos_resultados: '2027-02-02' });
const F = (i, o) => { D.fuentes[i - 1] = { id: i, ...o }; };
F(1, { titulo: 'Históricos diarios de LII, SPY y XLI hasta el 10-dic-2026 (bolsa.mjs y movimiento.mjs): precio, rango, rentabilidades, betas, volatilidad, caída máxima y cierres de ejercicio', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/LII/history' });
F(2, { titulo: 'Lennox International: quoteSummary (earningsTrend, recomendaciones, objetivos, cambios de recomendación, calendario, posición corta)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://query2.finance.yahoo.com/v10/finance/quoteSummary/LII' });
F(11, { titulo: 'Lennox International (LII): titulares de noticias, recomendaciones y operaciones de directivos (1-nov a 5-dic-2026)', editor: 'MarketBeat', tipo: 'Datos de mercado', fecha: '2026-12-05', url: 'https://www.marketbeat.com/stocks/NYSE/LII/news/' });
F(13, { titulo: 'Daily Treasury Par Yield Curve Rates 2026: 10 años al 4,93 % el 10-dic-2026', editor: 'U.S. Department of the Treasury', tipo: 'Primaria', fecha: '2026-12-10', url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026' });
F(14, { titulo: 'Implied ERP by month (ERPbymonth.xlsx), diciembre de 2026: 4,62 %', editor: 'Damodaran Online (NYU Stern)', tipo: 'Datos de mercado', fecha: '2026-12', url: 'https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPbymonth.xlsx' });
F(16, { titulo: 'Fichas de Lennox, Trane, Carrier, Johnson Controls, Daikin, AAON, Watsco, A. O. Smith y NIBE (quoteSummary: precio, capitalización, valor empresa, EBITDA, ventas y BPA estimados)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/LII' });
const n0 = D.fuentes.length;
D.fuentes.push(
  { id: n0 + 1, titulo: 'New analyst forecast: $LII given $320 price target (Morgan Stanley, 2-dic-2026)', editor: 'Quiver Quantitative', tipo: 'Prensa', fecha: '2026-12-02', url: 'https://www.quiverquant.com/news/New+Analyst+Forecast%3A+%24LII+Given+%24320+Price+Target' },
  { id: n0 + 2, titulo: 'Lennox International (LII): titulares de noticias y artículos (RSS, octubre-diciembre de 2026)', editor: 'Seeking Alpha', tipo: 'Prensa', fecha: '2026-12-02', url: 'https://seekingalpha.com/api/sa/combined/LII.xml' },
  { id: n0 + 3, titulo: 'Form 8-K (Items 5.02 y 7.01): relevo en la presidencia de Building Climate Solutions', editor: 'Lennox International (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-11-02', url: 'https://www.sec.gov/Archives/edgar/data/1069202/000106920226000102/lii-20261030.htm' },
);
const dMS = n0 + 1, dSA = n0 + 2, d8K = n0 + 3;

D.consenso.guidance = D.consenso.guidance.replace('No hay guía de 2027 publicada.', 'No hay guía de 2027: en la conferencia el consejero delegado adelantó «más ventas, más BPA y más EBIT en dólares» y una subida de precios a principios de año, y dejó las cifras para la presentación de enero-febrero; desde entonces no ha publicado ninguna actualización (8-K y notas hasta el 10-dic) [2, 3].');
D.consenso.estimaciones = [
  { periodo: '2026e', ingresos: 5495.1, ebitda: null, ebit: null, bpa: 21.37, dpa: null, fuente: 'Yahoo Finance, 18 analistas de BPA ajustado y de ventas, 11-dic-2026 [2]' },
  { periodo: '2027e', ingresos: 5792.6, ebitda: null, ebit: null, bpa: 23.2, dpa: null, fuente: 'Yahoo Finance, 18 analistas de BPA ajustado y de ventas, 11-dic-2026 [2]' },
];
D.consenso.recomendaciones = { n_analistas: 18, comprar: 2, mantener: 15, vender: 1, po_medio: 369.62, po_min: 320, po_max: 524 };
D.consenso.revisiones = `El consenso ya recoge la guía del 28-oct: el BPA de 2026e bajó de 23,61 USD hace 90 días a 21,37 (−9,5 %), dentro de la guía (21,00-21,50), y el de 2027e de 26,20 a 23,20 (−11,4 %), con 17 rebajas y una subida en 30 días [2]. El BPA del 4T26 esperado es de 3,47 USD (3,24-3,73), en la guía implícita (3,11-3,61) [2]. Recomendaciones: de 1 compra fuerte, 4 compras, 12 mantener y 1 venta hace tres meses a 1, 1, 15 y 1 [2]. Tras los resultados rebajaron Oppenheimer (a igual que el mercado, 29-oct) y Stephens (a igual ponderación, 350 USD) y recortaron objetivo RBC (378), Wells Fargo (355), BNP Paribas (350) y Morgan Stanley (infraponderar, 320 el 2-dic) [2, 11, ${dMS}]. El objetivo medio de 13 analistas es 369,62 USD (mediana 359) frente a 438,07 el 29-oct [2].`;

const b = bolsa.bolsa;
Object.assign(D.bolsa, { rentabilidades: b.rentabilidades, anual: b.anual, beta: bolsa.betas.mensual_5a, volatilidad_pct: b.volatilidad_pct, max_drawdown_pct: b.max_drawdown_pct, posicion_corta_pct: 7.65 });
D.bolsa.comentario = `Lennox pierde un 30,3 % en un año frente al +3,2 % del S&P 500 (SPY) y el +4,2 % de la industria estadounidense (XLI), y un 26,3 % en 2026 [1]. Tres golpes explican casi toda la caída: la demanda colectiva por pactar precios (26-mar, −9 %), el recorte de la guía del 2T (29-jul, −21 %) y el del 3T (28-oct, −10,6 %) [1, 12, 22, 23]. Desde el mínimo de 52 semanas del 29-oct (322 USD intradía) rebota un 10 % y se mueve de lado alrededor de la media de 50 sesiones (354 USD), todavía un 21 % por debajo de la de 200 [1]. Rentabilidades totales con dividendos; beta mensual a 5 años frente a SPY; posición corta del 7,65 % del capital flotante (FINRA, vía Yahoo), por debajo del 9,5 % de mediados de octubre [2].`;
const mv = { fecha: '2026-12-10', var_1m_pct: 1.9, var_3m_pct: -3.1, var_6m_pct: -31.4, var_12m_pct: -29.2, dist_max_52s_pct: -38.1, dist_min_52s_pct: 6.7, dist_max_historico_pct: -47.7, tendencia: 'bajista', volatilidad_60d_pct: 39.9, avisos: ['P5 Un 21 % por debajo de la media de 200 sesiones (tendencia bajista).'] };
const ctx = D.bolsa.contexto;
ctx.movimiento = mv;
ctx.movimientos_fuertes = [
  { periodo: '28-oct-2026', var_pct: -10.6, causa: 'Resultados del 3T26 antes de la apertura: BPA ajustado de 6,84 USD frente a 7,33 esperado, margen residencial −490 pb por bajadas de precio para recuperar cuota, inflación y aranceles, y guía 2026 recortada a 21,00-21,50 USD [5, 11, 12]. Mínimo de 52 semanas al día siguiente (322 USD intradía); desde entonces, +10 % [1].', veredicto: 'no cambia', condicion: null },
  ...ctx.movimientos_fuertes.slice(1),
];
ctx.noticias = [
  { fecha: '2026-12-02', tipo: 'recomendación', hecho: `Morgan Stanley mantiene infraponderar y baja el objetivo a 320 USD; Zacks sube a mantener; Jefferies mantiene mantener (5-dic) [11, ${dMS}].`, veredicto: 'no cambia', condicion: null },
  { fecha: '2026-11-26', tipo: 'recomendación', hecho: `Seeking Alpha incluye a Lennox entre las grandes industriales con calificación cuantitativa de venta (13 y 26-nov, 2-dic) [${dSA}].`, veredicto: 'no cambia', condicion: null },
  { fecha: '2026-11-09', tipo: 'directivos', hecho: 'Los directores de personas (Sessa) y del comercial (Nassab) ejercen opciones y venden 1.074 acciones en mercado (0,38 M USD), sin plan 10b5-1; el plan de venta del consejero Norris (hasta 35.000 acciones desde el 19-nov) no ha generado ventas a 10-dic [11, 3].', veredicto: 'no cambia', condicion: null },
  { fecha: '2026-11-02', tipo: 'directivos', hecho: `El presidente del comercial, Joe Nassab, se jubila el 31-dic-2026; le sucede Geoffrey Dethlefsen, de la casa [${d8K}].`, veredicto: 'no cambia', condicion: null },
  { fecha: '2026-10-29', tipo: 'recomendación', hecho: 'Tras el 3T26 rebajan Oppenheimer y Stephens y recortan objetivo RBC, Wells Fargo y BNP Paribas (350-378 USD); el objetivo medio baja de 438 a 370 USD [2, 11].', veredicto: 'no cambia', condicion: null },
  { fecha: '2026-10-28', tipo: 'resultados', hecho: '3T26: ventas de 1.572 M USD (+10 %), BPA ajustado 6,84 (−7 %), guía de BPA 2026 de 21,00-21,50 y de flujo libre de 700-750 M [5].', veredicto: 'no cambia', condicion: null },
  ...ctx.noticias.filter((n) => n.fecha < '2026-10-28' && n.fecha >= '2026-07-01'),
];
ctx.proximos_resultados = '2027-02-02';
ctx.veredicto = 'no cambia';
ctx.condicion = null;
// el comentario lo escribe propio (textos.mjs)

// comparables
const nombres = { TT: ['Trane Technologies', 'IE'], CARR: ['Carrier Global', 'US'], JCI: ['Johnson Controls', 'IE'], '6367.T': ['Daikin Industries', 'JP'], AAON: ['AAON', 'US'], WSO: ['Watsco', 'US'], AOS: ['A. O. Smith', 'US'], 'NIBE-B.ST': ['NIBE Industrier', 'SE'] };
const roicPrev = Object.fromEntries(D.comparables.empresas.map((e) => [e.ticker, e.roic_pct]));
D.comparables.empresas = comps.filter((c) => c.sim !== 'LII').map((c) => ({
  nombre: nombres[c.sim][0], ticker: c.sim, pais: nombres[c.sim][1], capitalizacion: c.cap, ev_ventas: c.ev_ventas, ev_ebitda_ltm: c.ev_ebitda_ltm, ev_ebitda_ntm: null,
  per_ntm: c.per_ntm, crecimiento_pct: c.sim === 'AOS' ? 4.0 : c.crec, margen_ebitda_pct: c.margen, roic_pct: roicPrev[c.sim] ?? null, dn_ebitda: c.dn_ebitda, fcf_yield_pct: c.fcf_y,
}));
D.comparables.criterio = `Fabricantes de climatización con peso en Norteamérica (Trane, Carrier, Johnson Controls, Daikin, AAON), el mayor distribuidor de EE. UU. (Watsco, cliente y rival del canal propio de Lennox) y dos fabricantes de equipos residenciales de calor y agua (A. O. Smith, NIBE). Fuera Modine y Vertiv (más de la mitad del negocio en refrigeración de centros de datos) y Schneider (eléctrico). Cifras de Yahoo rehechas a la misma fecha (cierre del 10-dic; Daikin y NIBE, sesión del 11-dic), con el consenso posterior a sus resultados del 3T [16]: PER sobre el BPA del consenso de los próximos 12 meses (ponderando los dos ejercicios por los meses; en Daikin, Watsco, AAON y NIBE el publicado, que apenas difiere), EBITDA de los últimos 12 meses de Yahoo y conversión a USD con el tipo del BCE del 10-dic. En A. O. Smith el crecimiento es el de 2027e sobre 2026e (4,0 %): sus ventas estimadas de 2026 quedan un 12 % por debajo de las de los últimos 12 meses y la comparación directa no mide crecimiento. ROIC del último ejercicio, el del informe del 29-oct. Sin EBITDA de consenso gratuito, EV/EBITDA NTM en blanco.`;
D.comparables.comentario = `Lennox cotiza a 15,3 veces el BPA de los próximos 12 meses del consenso (ya revisado, 23,11 USD) y a 15,5 veces nuestro BPA de 2027e, frente a una mediana de 20,7 veces de los ocho comparables (22,5 el 29-oct: los rivales también han bajado), con un margen EBITDA (21,6 %) y un ROIC (34 %) que solo igualan Trane y A. O. Smith [16]. El descuento tiene dos explicaciones: crecimiento (Trane, Carrier y Johnson Controls venden a centros de datos y edificios comerciales; Lennox depende en dos tercios del residencial de EE. UU., donde pierde cuota) y riesgo de margen. El comparable más cercano por negocio, A. O. Smith (residencial, mismo canal), cotiza a 16,9 veces. Usaríamos 15-17 veces, no la mediana del grupo.`;

D.multiplos_historicos.comentario = D.multiplos_historicos.comentario.replace('Lennox cotiza a 14,5 veces', 'Lennox cotiza a 15,5 veces').replace('Lo que ha cambiado: el bono a 10 años al 5,05 %', 'Lo que ha cambiado: el bono a 10 años al 4,93 %');

D.dcf.wacc.tasa_libre_pct = 4.93;
D.dcf.justificacion.wacc = `Tasa libre: bono de EE. UU. a 10 años al 4,93 % el 10-dic-2026 (Tesoro) [13]. Beta de 1,07: la de Damodaran para materiales de construcción desapalancada y corregida por caja (0,96) reapalancada con la deuda de Lennox a valor de mercado (≈13 %) [15]; la mensual de 5 años da 1,15, la semanal de 5 años 1,07 y la semanal de 2 años 0,79 [1]. Prima de mercado del 5,5 %. Coste de la deuda del 5,6 % antes de impuestos (bonos de 2028 al 5,50 %; los de 2027 al 1,70 % se refinanciarán a precios de hoy [4]) con un peso del 12,4 % a valor de mercado. Con la prima implícita del mercado de diciembre (4,62 %) [14] el WACC baja ≈1 punto.`;
D.dcf.justificacion.terminal = D.dcf.justificacion.terminal.replace('(4,55 %)', '(4,43 %)').replace('11,5 veces a las que cotiza hoy', '12 veces a las que cotiza hoy');
D.dcf.lectura = null;
D.valoracion.referencia_mercado = { mercado: 'S&P 500 (prima implícita de Damodaran, T12m with sustainable payout)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx [14]' };
const o = D.valoracion.objetivo_12m;
o.per_historico.actual = 15.5;
o.per_historico.excluidos = o.per_historico.excluidos.replace('PER actual: 332,64 ÷ 22,88', 'PER actual: 354,55 ÷ 22,88');
o.comparables_per = { mediana: 20.7, base_bpa: 'ajustado' };
o.consenso = { bpa_ano1: 21.37, bpa_ano2: 23.2, objetivo_medio: 369.62, objetivo_min: 320, objetivo_max: 524, analistas: 13, tendencia_3m: 'recortes', fuente: 'Yahoo Finance, 11-dic-2026 (BPA de 18 analistas; objetivos de 13) [2]' };
D.huecos = D.huecos.filter((h) => !/consenso revisado tras los resultados/.test(h.campo));
D.huecos.push({ seccion: 'consenso', campo: 'contenido de la presentación en la conferencia de Baird (10-nov-2026)', tipo: 'Complemento', intentos: `1) Seeking Alpha (transcripción y presentación tras registro); 2) búsqueda de resúmenes de prensa de la conferencia (sin resultados con cifras); 3) EDGAR (no se presentó 8-K con la presentación)`, decision: 'Omitido; no consta cambio de guía' });
escribe('D.json', D);

// ---------------- E ----------------
const E = lee('E.json');
E.fuentes = [
  { id: 1, titulo: 'Lennox International Inc.: noticias y artículos de análisis (RSS, junio-diciembre de 2026)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-12-02', url: 'https://seekingalpha.com/api/sa/combined/LII.xml' },
  { id: 2, titulo: 'Stream $LII (30 mensajes, agosto a 10-dic-2026)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-12-10', url: 'https://api.stocktwits.com/api/2/streams/symbol/LII.json' },
  { id: 3, titulo: 'Lennox International (LII) news: titulares de noviembre y diciembre de 2026', editor: 'MarketBeat', tipo: 'Foros y redes', fecha: '2026-12-05', url: 'https://www.marketbeat.com/stocks/NYSE/LII/news/' },
  ...E.fuentes.filter((f) => [4, 5, 7, 8].includes(f.id)).map((f) => ({ ...f, id: { 4: 4, 5: 5, 7: 6, 8: 7 }[f.id] })),
];
E.sentimiento = {
  tono: 'Negativo',
  tendencia: 'Estable',
  revisadas: [
    { plataforma: 'Stocktwits', fecha: '2026-12', n_comentarios: 30, tono: 'Dividido', resumen: 'Tras la avalancha de mensajes del 28-oct (fallo del BPA, nuevo mínimo, volumen seis veces el normal), el debate se apaga: en noviembre y diciembre hay pocos mensajes, alguno que ve una señal técnica de compra a finales de noviembre y otro que espera volver a comprar a 330-340 USD. Ya no aparecen las apuestas bajistas de septiembre [2].' },
    { plataforma: 'Seeking Alpha (artículos y noticias)', fecha: '2026-12', n_comentarios: 12, tono: 'Negativo', resumen: 'Tras la rebaja de Oppenheimer (29-oct) los titulares de noviembre y diciembre son de calificación cuantitativa: Lennox aparece entre las grandes industriales con calificación de venta (13 y 26-nov, 2-dic); el último artículo de opinión de un autor, de octubre, era moderadamente favorable («empezando a gustarme la idea») [1].' },
    { plataforma: 'MarketBeat (noticias y resumen del día)', fecha: '2026-12', n_comentarios: 23, tono: 'Negativo', resumen: 'Los titulares de noviembre y diciembre son recortes de objetivo (Morgan Stanley a 320 USD), ventas de gestoras (Voya, State Street) y «los inversores siguen sopesando la guía más baja y la presión de márgenes» (1-dic); una nota aislada sostiene que cotiza por debajo de su valor por flujo de caja (27-nov) [3].' },
    { plataforma: 'Motley Fool (claves de la conferencia del 3T)', fecha: '2026-10', n_comentarios: 1, tono: 'Dividido', resumen: 'Lectura de largo plazo: la dirección cambia margen por volumen en residencial para recuperar cuota, renueva la gama de entrada y apuesta por el comercial; destaca que el plan de 2027 no depende de que el mercado mejore [4].' },
    { plataforma: 'Insider Monkey (comentario)', fecha: '2026-09', n_comentarios: 2, tono: 'Dividido', resumen: '«¿Ganga o trampa de valor?»: la valoración es razonable y el comercial va bien, pero la acción no tiene motivo para subir hasta que el volumen residencial gire [5].' },
    { plataforma: '24/7 Wall St y Simply Wall St (vía Yahoo Finanzas)', fecha: '2026-10', n_comentarios: 2, tono: 'Dividido', resumen: 'Tras el 3T, unos subrayan que aranceles e inflación ya recortan la capacidad de beneficio [6]; otros ven la acción por debajo de su valor con flujos descontados, aunque admiten que el mercado desconfía de los márgenes [7].' },
  ],
  temas: [
    { tema: 'Guerra de precios y pérdida de cuota en residencial', postura: 'Bajista', peso: 'Alto', contraste: 'Los datos dan la razón a los pesimistas en el diagnóstico: con los envíos del sector un 27 % arriba en septiembre y Carrier vendiendo un 30 % más en residencial, el residencial de Lennox cae; la dirección baja precios para recuperar cuota [4]. Lo que no está claro es si es permanente: Carrier sube precios un 8 % a final de año, lo que da margen a Lennox para recuperar sin seguir bajando.' },
    { tema: 'Residencial: reposición aplazada', postura: 'Bajista', peso: 'Medio', contraste: 'El argumento pierde fuerza: el mercado ya crece (+7,9 % en el año) y el problema es de Lennox, no del ciclo [5].' },
    { tema: 'Valoración: ganga o trampa de valor', postura: 'Dividida', peso: 'Medio', contraste: 'Los comentaristas de valor la ven barata por PER y por flujos [5, 7]; las casas de análisis y las calificaciones cuantitativas esperan pruebas [1, 3]. El informe la contrasta con su propio DCF y con el consenso ya revisado.' },
    { tema: 'Comercial y centros de datos', postura: 'Alcista', peso: 'Bajo', contraste: 'El comercial crece un 24 %, pero la dirección deja los centros de datos fuera de su plan de 2027; los particulares lo sobrevaloran [4].' },
    { tema: 'Plan de 2027 sin depender del mercado', postura: 'Dividida', peso: 'Bajo', contraste: 'La dirección promete más ventas, BPA y EBIT en 2027 con ahorro de costes y la gama de entrada [4]; el catalizador es la guía de principios de febrero.' },
  ],
  lectura: 'El sentimiento sigue negativo pero ya no es de capitulación: tras el mínimo del 29-oct el debate se ha apagado, las apuestas bajistas desaparecen y la acción rebota un 10 %, mientras las calificaciones cuantitativas y las casas de análisis siguen en contra (un solo «comprar» fuerte y otro «comprar» de 18). No contradice al consenso de analistas: lo acompaña. Lo que aporta a la decisión es que el tema dominante, la pérdida de cuota con el mercado al alza, ya está en el informe y en su escenario bajista; no hay entusiasmo que haga temer una subida ya descontada ni una venta forzada en curso.',
  confianza: 'Media',
};
E.huecos = [];
escribe('E.json', E);
console.log('Notas A-E actualizadas', { c8k, c13g, dMS, dSA, d8K });
