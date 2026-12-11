// Actualización de las notas A-E de Auto Trader (AUTO.L) para el corte del 11-dic-2026.
// Parte de las notas del 13-nov-2026 (base-13nov/, que ya recogían los resultados del 1S FY2027 publicados el 5-nov-2026)
// y sustituye lo que cambia desde entonces: precio y bolsa (cierre del 10-dic), recompras y acciones (RNS del 16-nov al 7-dic),
// accionistas (TR-1 de FIL y Orbis), consenso (informe de consenso de la empresa del 24-nov y Yahoo del 11-dic), comparables
// (Yahoo, 10-dic), gilt (BoE, 9-dic), prima implícita (Damodaran, diciembre), cortos (FCA, 7-dic), Amazon Autos (25-nov) y sentimiento.
// No hay cuentas nuevas: el siguiente informe periódico son los resultados de FY2027 (27-may-2027).
// Ejecutar: node informes/auto-trader-2026-12-11/notas/actualizacion-dic26.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { empresas as compsCalc, detalle as compsDetalle } from './comparables-calc.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const lee = (l) => JSON.parse(fs.readFileSync(path.join(dir, 'base-13nov', `${l}.json`), 'utf8'));
const guarda = (l, o) => fs.writeFileSync(path.join(dir, `${l}.json`), JSON.stringify(o, null, 2) + '\n', 'utf8');
const bolsa = JSON.parse(fs.readFileSync(path.join(dir, 'bolsa.json'), 'utf8'));
const mov = JSON.parse(fs.readFileSync(path.join(dir, 'movimiento.json'), 'utf8'))['AUTO.L'];
const A = lee('A'), B = lee('B'), C = lee('C'), D = lee('D'), E = lee('E');
const INV = 'https://www.investegate.co.uk/announcement/rns/autotrader-group-plc--auto';
const CDM = 'https://cardealermagazine.co.uk';
const nuevo = (nota, f) => { const id = nota.fuentes.length + 1; nota.fuentes.push({ id, ...f }); return id; };
const estado = { fecha: '2026-12-11', nota: 'Actualizada con actualizacion-dic26.mjs sobre la nota del 13-nov-2026' };

// ================================================================ A. Cuentas (sin periodo nuevo; capital y recompras)
const aT1 = nuevo(A, { titulo: 'Transaction in Own Shares (RNS semanales del 16-nov, 23-nov, 30-nov y 7-dic-2026: 6,22 M de acciones del 9-nov al 4-dic)', editor: 'Autotrader Group plc', tipo: 'Primaria', fecha: '2026-12-07', url: `${INV}/transaction-in-own-shares/9912215` });
A.capital.politica = A.capital.politica.replace(/ Las acciones con derecho de voto eran 760,6 M el 30-oct-2026 \[17\]\./, '') +
  ` Tras el periodo cerrado reanudó las recompras el 9-nov: 6,22 M de acciones hasta el 4-dic por ≈34,2 M (≈549 p de media), a un ritmo de ≈8,5 M a la semana, menor que el de abril-octubre; con las de octubre (≈35 M) lleva ≈339 M de los c. 500 M del ejercicio y quedan ≈161 M para diciembre-marzo [${aT1}, 16]. Derechos de voto: 755,17 M el 4-dic-2026 (759,86 M emitidas menos 4,69 M en autocartera) [${aT1}].`;
A._estado = estado;

// ================================================================ B. Sector y competencia (Amazon Autos)
const bAm1 = nuevo(B, { titulo: 'Exclusive: Amazon Autos boss says there\'s room for «more competition» in UK ad market', editor: 'Car Dealer Magazine', tipo: 'Prensa', fecha: '2026-11-25', url: `${CDM}/exclusive-amazon-autos-boss-says-theres-room-for-more-competition-in-uk-ad-market/329068` });
const bAm2 = nuevo(B, { titulo: 'Amazon takes on Auto Trader as it prepares to sell cars in the UK', editor: 'Retail Gazette', tipo: 'Prensa', fecha: '2026-11-25', url: 'https://www.retailgazette.co.uk/blog/2026/11/amazon-takes-on-auto-trader-as-it-prepares-to-sell-cars-in-the-uk/' });
const bAm3 = nuevo(B, { titulo: 'Car retail rivals fire warning to Amazon as retail giant prepares UK Autos launch', editor: 'Car Dealer Magazine', tipo: 'Prensa', fecha: '2026-11-27', url: `${CDM}/car-retail-rivals-fire-warning-to-amazon-as-retail-giant-prepares-uk-autos-launch/329134` });
const bIa = nuevo(B, { titulo: 'More than half of car buyers now use AI to research their next vehicle, says Autotrader (encuesta a más de 1.000 compradores)', editor: 'Car Dealer Magazine', tipo: 'Prensa', fecha: '2026-12-10', url: `${CDM}/more-than-half-of-car-buyers-now-use-ai-to-research-their-next-vehicle-says-autotrader/329488` });
B.competencia.amenazas = B.competencia.amenazas.replace(/La tercera, un entrante con capital: la empresa espera que Amazon lance Amazon Autos en el Reino Unido \[1\]\./,
  `La tercera, un entrante con capital, ya tiene fecha: el 25-nov-2026 Amazon confirmó que lanzará Amazon Autos en el Reino Unido a principios de 2027, su primer mercado fuera de EE. UU., con Hyundai y el grupo cotizado Vertu Motors como primeros socios, solo con concesionarios oficiales elegidos por Amazon al principio y sin desvelar cuánto cobrará [${bAm1}, ${bAm2}]. En EE. UU. llegó a más de 150 ciudades desde diciembre de 2024 [${bAm2}]. Auto Trader responde con su profundidad de datos y con que los compradores pasan en ella 12 veces más tiempo que en el siguiente portal [${bAm3}].`);
B.sector.tendencias = (B.sector.tendencias ?? '') + ` En una encuesta de Auto Trader (dic-2026), el 56 % de los compradores usa IA en algún momento de la compra, pero el 81 % de ellos sigue pasando por los portales y el 73 % se fía más de un portal que de un asistente (63 %) [${bIa}].`;
B._estado = estado;

// ================================================================ C. Equipo y gobierno (accionistas, RNS hasta el 11-dic)
const cF1 = nuevo(C, { titulo: 'Holding(s) in Company: FIL Limited baja al 5,04 % (24-nov-2026)', editor: 'Autotrader Group plc (RNS)', tipo: 'Primaria', fecha: '2026-11-25', url: `${INV}/holding-s-in-company/9894206` });
const cF2 = nuevo(C, { titulo: 'Holding(s) in Company: FIL Limited baja al 4,83 % (26-nov-2026)', editor: 'Autotrader Group plc (RNS)', tipo: 'Primaria', fecha: '2026-11-30', url: `${INV}/holding-s-in-company/9900377` });
const cOr = nuevo(C, { titulo: 'Holding(s) in Company: Allan & Gill Gray Foundation / Orbis supera el 5 % (5,08 %, 30-nov-2026)', editor: 'Autotrader Group plc (RNS)', tipo: 'Primaria', fecha: '2026-12-03', url: `${INV}/holding-s-in-company/9908078` });
const cTv = nuevo(C, { titulo: 'Total Voting Rights (30-nov-2026) y Transaction in Own Shares (7-dic-2026)', editor: 'Autotrader Group plc (RNS)', tipo: 'Primaria', fecha: '2026-12-07', url: `${INV}/transaction-in-own-shares/9912215` });
const cLi = nuevo(C, { titulo: 'Listado de anuncios regulatorios de AUTO (13-nov a 11-dic-2026)', editor: 'Investegate', tipo: 'Primaria', fecha: '2026-12-11', url: 'https://www.investegate.co.uk/company/AUTO' });
C.gobierno.accionistas = C.gobierno.accionistas.map((a) => {
  if (/^FIL/.test(a.nombre)) return { ...a, pct: 4.83, variacion: `${a.variacion.replace(/ \[1, 18\]$/, '')}; baja al 5,04 % el 24-nov y al 4,83 % el 26-nov-2026 [1, 18, ${cF1}, ${cF2}]` };
  if (/^Autocartera/.test(a.nombre)) return { ...a, pct: 0.62, variacion: `4.694.576 acciones en autocartera sobre 759.863.424 emitidas el 4-dic-2026 (5,48 M el 30-oct: se entregan a los planes de empleados); 55,7 M recompradas en el 1S27 y 6,22 M del 9-nov al 4-dic, amortizadas [33, ${cTv}]` };
  return a;
});
C.gobierno.accionistas.splice(2, 0, { nombre: 'Allan & Gill Gray Foundation (Orbis Investment Management)', pct: 5.08, tipo: 'Gestora (institucional)', variacion: `Supera el 5 % el 30-nov-2026 (38.436.163 acciones) [${cOr}]` });
C.gobierno.alertas = C.gobierno.alertas.map((t) => (/^Sin anuncios de operaciones de consejeros/.test(t)
  ? `Sin anuncios de operaciones de consejeros ni de cambios en el consejo entre el 1-sep y el 11-dic-2026 en los RNS (del 13-nov al 11-dic solo hay recompras, derechos de voto y participaciones significativas de FIL y Orbis) [34, ${cLi}].` : t));
C._estado = estado;

// ================================================================ D. Mercado y valoración
const d = (f) => nuevo(D, f);
const dBol = d({ titulo: 'Históricos diarios de AUTO.L, ^FTSE e ISF.L (bolsa.mjs y movimiento.mjs, hasta el cierre del 10-dic-2026)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/AUTO.L/history' });
const dTios = d({ titulo: 'Transaction in Own Shares (RNS del 16-nov, 23-nov, 30-nov y 7-dic-2026)', editor: 'Autotrader Group plc', tipo: 'Primaria', fecha: '2026-12-07', url: `${INV}/transaction-in-own-shares/9912215` });
const dTvr = d({ titulo: 'Total Voting Rights (30-nov-2026)', editor: 'Autotrader Group plc', tipo: 'Primaria', fecha: '2026-12-01', url: `${INV}/total-voting-rights/9902608` });
const dCons = d({ titulo: 'Analyst consensus: FY27 & FY28 (17 analistas; consenso compilado por la empresa, 24-nov-2026; cobertura con objetivos y recomendaciones)', editor: 'Autotrader Group plc', tipo: 'Analistas', fecha: '2026-11-24', url: 'https://plc.autotrader.co.uk/media/wkydpwvw/analyst-estimates-241126.pdf' });
const dYah = d({ titulo: 'Autotrader Group (AUTO.L): quoteSummary (earningsTrend, recommendationTrend, financialData)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://query2.finance.yahoo.com/v10/finance/quoteSummary/AUTO.L?modules=earningsTrend,financialData,recommendationTrend' });
const dComp = d({ titulo: 'quoteSummary de Rightmove, Scout24, REA Group, CAR Group, CarGurus, Cars.com y Hemnet, y tipos de cambio GBPUSD, GBPEUR, GBPAUD y GBPSEK (10-11 dic-2026)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://query2.finance.yahoo.com/v10/finance/quoteSummary/RMV.L?modules=price,financialData,defaultKeyStatistics,earningsTrend' });
const dGilt = d({ titulo: 'Rentabilidad nominal a la par del gilt a 10 años (serie IUDMNPY), 1-9 dic-2026', editor: 'Bank of England', tipo: 'Primaria', fecha: '2026-12-09', url: 'https://www.bankofengland.co.uk/boeapps/database/_iadb-fromshowcolumns.asp?csv.x=yes&Datefrom=01/Dec/2026&Dateto=11/Dec/2026&SeriesCodes=IUDMNPY&CSVF=TN&UsingCodes=Y&VPD=Y&VFD=N' });
const dErp = d({ titulo: 'Implied ERP by month (ERPbymonth.xlsx), diciembre de 2026', editor: 'Aswath Damodaran (NYU Stern)', tipo: 'Datos de mercado', fecha: '2026-12', url: 'https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPbymonth.xlsx' });
const dFca = d({ titulo: 'Aggregated current net short positions (AUTO: 4,26 % el 7-dic-2026)', editor: 'Financial Conduct Authority', tipo: 'Primaria', fecha: '2026-12-07', url: 'https://www.fca.org.uk/publication/documents/aggregated-current-net-short-positions.csv' });
const dAm = d({ titulo: 'Autotrader sees share price fall after Amazon reveals rival UK plan', editor: 'Car Dealer Magazine', tipo: 'Prensa', fecha: '2026-11-26', url: `${CDM}/autotrader-shares-fall-after-amazon-reveals-rival-uk-plan/329117` });
const dAm2 = d({ titulo: 'Amazon takes on Auto Trader as it prepares to sell cars in the UK', editor: 'Retail Gazette', tipo: 'Prensa', fecha: '2026-11-25', url: 'https://www.retailgazette.co.uk/blog/2026/11/amazon-takes-on-auto-trader-as-it-prepares-to-sell-cars-in-the-uk/' });
const dOr = d({ titulo: 'Holding(s) in Company: FIL (25 y 30-nov) y Orbis (3-dic-2026)', editor: 'Autotrader Group plc', tipo: 'Primaria', fecha: '2026-12-03', url: `${INV}/holding-s-in-company/9908078` });
const dTyc = d({ titulo: 'Autotrader announces major shake-up of dealer terms and conditions (en vigor el 10-nov-2026)', editor: 'Car Dealer Magazine', tipo: 'Prensa', fecha: '2026-10-27', url: `${CDM}/autotrader-announces-major-shake-up-of-dealer-terms-and-conditions/328489` });

const P = bolsa.identificacion; const precio = P.precio / 100;
D.identificacion = {
  ...D.identificacion,
  precio: Math.round(precio * 1000) / 1000, fecha_precio: P.fecha_precio, acciones: 757.3, capitalizacion_publicada: 4326,
  max_52s: Math.round(P.max_52s * 10) / 1000, min_52s: Math.round(P.min_52s * 10) / 1000,
  volumen_medio_diario: `≈ ${(bolsa.volumen_3m.importe_dia_millones / 100).toFixed(1).replace('.', ',')} M GBP/día (${(bolsa.volumen_3m.acciones_dia / 1e6).toFixed(1).replace('.', ',')} M de acciones; 3 meses)`,
  proximos_resultados: '2027-05-27',
  extra: {
    ...D.identificacion.extra,
    acciones: `755,17 M de derechos de voto el 4-dic-2026 (759,86 M emitidas menos 4,69 M en autocartera) [${dTios}, ${dTvr}]; se restan 0,28 M del ESOT y se suman 2,40 M de opciones dilutivas (diferencia entre las medias diluida y básica del 1S27) [29]: 757,3 M diluidas.`,
    recompras: `En el 1S27 compró 55,7 M de acciones por 269,6 M GBP (483,4 p de media) [29]; del 1 al 16-oct, ≈7,4 M a 461-495 p [34, 4]; tras el periodo cerrado, del 9-nov al 4-dic, 6,22 M por ≈34,2 M (≈549 p de media; ≈8,5 M a la semana) [${dTios}]. Quedan ≈161 M de los ≈500 M previstos para FY2027 [29].`,
    precio: `Cierre del jueves 10-dic-2026: 571,8 p. La sesión del 11-dic no había cerrado al hacer el análisis (573,6-573,8 p a media mañana) [${dBol}].`,
    rango: `Máximo de 52 semanas 6,234 GBP (15-dic-2025) y mínimo 4,186 GBP (28-may-2026), cierres diarios [${dBol}].`,
    capitalizacion: `Yahoo da 4.326 M GBP a 573,0 p (≈754,9 M de acciones) [${dYah}].`,
  },
};
const puenteOtros = 69.8;
D.valoracion.puente = { ...D.valoracion.puente, otros_ajustes: puenteOtros };
D.valoracion.extra = { ...D.valoracion.extra, otros_ajustes: `Recompras posteriores al balance del 30-sep-2026: del 1 al 16-oct ≈7,4 M de acciones por ≈35,3 M [34, 4] y del 9-nov al 4-dic 6,22 M por ≈34,2 M [${dTios}], más el timbre del 0,5 %: 69,8 M (estimación propia), para que la caja corresponda a las acciones del 4-dic. El dividendo a cuenta de 4,2 p se paga el 25-ene-2027 a las acciones de hoy: no se resta.` };
D.valoracion.referencia_mercado = { mercado: 'S&P 500 (prima implícita de Damodaran, válida para mercados desarrollados)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: `Damodaran, ERPbymonth.xlsx, columna «ERP (T12m with sustainable payout)» de diciembre de 2026 [${dErp}]` };

// Consenso: el de la empresa (24-nov, 17 analistas) para FY2027e-FY2028e; FY2029e sigue siendo el de MarketScreener (página de septiembre).
D.consenso.estimaciones = [
  { periodo: 'FY2027e', ingresos: 636.1, ebitda: 422.5, ebit: 398.8, bpa: 0.374, dpa: 0.129, fuente: `Consenso compilado por la empresa, 17 analistas, 24-nov-2026 (EBITDA = beneficio operativo 403,2 − Dealer Auction 4,4 + amortizaciones 23,7; EBIT sin Dealer Auction) [${dCons}]` },
  { periodo: 'FY2028e', ingresos: 666.8, ebitda: 447.0, ebit: 426.0, bpa: 0.428, dpa: 0.146, fuente: `Consenso compilado por la empresa, 17 analistas, 24-nov-2026 (beneficio operativo 430,6 − 4,6 + 21,0) [${dCons}]` },
  { periodo: 'FY2029e', ingresos: 714.4, ebitda: 476.2, ebit: 459.3, bpa: 0.4871, dpa: 0.1683, fuente: 'MarketScreener (S&P Global), página servida con datos del 21-sep-2026 [10]' },
];
D.consenso.recomendaciones = { n_analistas: 17, comprar: 8, mantener: 6, vender: 3, po_medio: 6.0, po_min: 4.31, po_max: 7.94 };
D.consenso.guidance = D.consenso.guidance.replace(/^El 5-nov-2026/, 'El 5-nov-2026 (último resultado publicado; no hay actualización de negocio hasta los resultados del 27-may-2027)');
D.consenso.revisiones = `El consenso compilado por la empresa el 24-nov (17 analistas) da para FY2027e ingresos de 636,1 M (610,5 M sin venta de vehículos, +2,7 %), beneficio operativo de 403,2 M (guía 395-415 M), ARPR de 3.097 GBP (+3,4 %), forecourts medios de 13.817 (−0,9 %) y BPA de 37,4 p; para FY2028e, 42,8 p, ARPR +5,4 % y forecourts +0,3 % [${dCons}]. En Yahoo el BPA de FY2027e baja de 0,3850 hace 90 días a 0,3816 (−0,9 %) y el de FY2028e de 0,4378 a 0,4330 (−1,1 %), recortes pequeños por los intereses de la deuda y la menor venta de vehículos [${dYah}, 11]. Objetivos (cobertura de la empresa): 8 comprar, 6 neutral y 3 vender; media de 6,00 GBP, mínimo 4,31 (Stifel, de septiembre) y máximo 7,94 (Deutsche Numis, 17-nov) [${dCons}]; Yahoo da 6,06 GBP con 19 analistas [${dYah}]. Tras resultados subieron a Comprar Panmure (630 p), y Berenberg, Peel Hunt, Investec y Exane publicaron objetivos de 660-700 p; JPMorgan (445 p) y UBS (443 p) siguen en vender [${dCons}, 35]. MarketScreener y Stock Analysis siguen sirviendo páginas de septiembre: el FY2029e (0,4871) es de entonces [10].`;
D.consenso.extra = { ...D.consenso.extra, contraste: `Yahoo (11-dic): BPA FY2027e 0,3816 y FY2028e 0,4330 (18 analistas), objetivo medio 6,06 GBP (19) [${dYah}]. La cobertura de la empresa (24-nov) da la lista de objetivos: BofA 600, Barclays 580, Berenberg 660, Bernstein 525, Citi 625, Deutsche Numis 794, Exane 665, Goldman 591, Investec 700, Jefferies 645, JPMorgan 445, Morgan Stanley 575, Panmure 630, Peel Hunt 690, Rothschild Redburn 600, Stifel 431 y UBS 443 peniques [${dCons}].` };

// Bolsa
D.bolsa = {
  ...D.bolsa, ...bolsa.bolsa,
  posicion_corta_pct: 4.26,
  comentario: `La acción cae un 3,9 % en un año frente a una subida del 12,1 % del FTSE 100 (rentabilidades de precio), pero sube un 37 % desde el mínimo de 4,186 GBP del 28-may-2026 [${dBol}]. La caída máxima de cinco años, del 53 %, va del 23-may-2025 al 28-may-2026: el rechazo de parte de los concesionarios a Deal Builder (noviembre de 2025) y el miedo a la IA en los portales (febrero de 2026) [${dBol}, 1]. Desde el informe anterior (566,0 p el 12-nov) se ha movido en un rango de 530-578 p, casi en paralelo con Rightmove: bajó a 532,2 p el 25-nov con la confirmación de Amazon Autos (−3,3 %, Rightmove −2,0 %) y recuperó en diciembre hasta 571,8 p [${dAm}, ${dBol}, ${dComp}]. Beta mensual a 5 años de 0,83 frente al FTSE 100 (ajustada 0,89) y volatilidad de un año del 30,5 % [${dBol}]. Posición corta agregada del 4,26 % (7-dic), casi igual que el 4,21 % del 6-nov [${dFca}, 7].`,
  extra: {
    ...D.bolsa.extra,
    beta: `Beta mensual a 5 años frente al FTSE 100 de 0,83 (ajustada 0,89); semanal a 5 años 0,87 (ajustada 0,91) y semanal a 2 años 0,65 [${dBol}].`,
    volumen: `Media de ${(bolsa.volumen_3m.acciones_dia / 1e6).toFixed(1).replace('.', ',')} M de acciones al día en los últimos tres meses, ≈${(bolsa.volumen_3m.importe_dia_millones / 100).toFixed(1).replace('.', ',')} M GBP diarios [${dBol}].`,
    cortos: `Posición corta agregada neta del 4,26 % el 7-dic-2026 (registro agregado de la FCA) [${dFca}].`,
  },
  contexto: {
    movimiento: { fecha: mov.fecha, var_1m_pct: mov.var_1m_pct, var_3m_pct: mov.var_3m_pct, var_6m_pct: mov.var_6m_pct, var_12m_pct: mov.var_12m_pct, dist_max_52s_pct: mov.dist_max_52s_pct, dist_min_52s_pct: mov.dist_min_52s_pct, dist_max_historico_pct: mov.dist_max_historico_pct, tendencia: mov.tendencia, volatilidad_60d_pct: mov.volatilidad_60d_pct, avisos: mov.avisos },
    movimientos_fuertes: [
      { periodo: 'oct-nov-2026', var_pct: 22.9, causa: `Rebote desde ≈465 p (2-oct) hasta 570,8 p (4-nov): recompras diarias en octubre, cierre de posiciones cortas (6,55 % → 4,21 % del capital) y revalorización de todo el sector tras el giro de Jefferies sobre la IA en los portales; Rightmove hizo lo mismo (492 → 564 p del 12-oct al 4-nov) [34, 4, 7, 30, ${dComp}].`, veredicto: 'no cambia', condicion: null },
      { periodo: 'ago-sep-2026', var_pct: -16.3, causa: 'Venta de los portales británicos en septiembre por el miedo a los agentes de IA, sin noticia propia en los RNS (Rightmove cae a la vez); incluye el ex-dividendo de 7,8 p del 28-ago [6, 13, 9].', veredicto: 'no cambia', condicion: null },
      { periodo: '21-may-2026', var_pct: -8.8, causa: 'Resultados de FY2026 por debajo del consenso, con ingresos de abril planos [1].', veredicto: 'no cambia', condicion: null },
    ],
    noticias: [
      { fecha: '2026-11-25', tipo: 'demanda o regulador', hecho: `Amazon confirma que lanzará Amazon Autos en el Reino Unido a principios de 2027 (Hyundai y Vertu Motors como primeros socios; solo concesionarios oficiales al principio; tarifas sin desvelar); la acción cae un 3,3 % a 532,2 p y ya la ha recuperado (571,8 p el 10-dic) [${dAm}, ${dAm2}]. Es la competencia que el escenario bajista ya recoge; la señal a vigilar son los forecourts y las visitas del 2S27.`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-11-24', tipo: 'recomendación', hecho: `Consenso compilado por la empresa: 8 comprar, 6 neutral y 3 vender, objetivo medio 6,00 GBP; tras el semestre suben objetivos Deutsche Numis (794 p), Investec (700), Peel Hunt (690), Exane (665) y Berenberg (660); JPMorgan (445) y UBS (443) en vender [${dCons}].`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-12-03', tipo: 'accionista de referencia', hecho: `FIL baja del 5,27 % al 4,83 % (24-26 nov) y Orbis sube por encima del 5 % (5,08 %, 30-nov): rotación entre institucionales, sin colocaciones ni ventas en bloque [${dOr}].`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-12-07', tipo: 'accionista de referencia', hecho: `Recompras reanudadas el 9-nov: 6,22 M de acciones (≈34,2 M GBP) hasta el 4-dic; quedan ≈161 M de los c. 500 M de FY2027 [${dTios}, 29].`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-11-10', tipo: 'demanda o regulador', hecho: `Entran en vigor las nuevas condiciones para concesionarios: Deal Builder, llamadas, indicadores de precio y Retail Check pasan al contrato principal; los anuncios Economy pueden cubrir el 100 % del stock contratado (antes el 50 %) [${dTyc}].`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-11-05', tipo: 'resultados', hecho: '1S FY2027: ingresos −1 %, beneficio operativo −1 % (198,5 M), BPA +5 %; guía de 395-415 M mantenida; forecourts medios −2,3 % y visitas −3 %; la acción cae un 2,2 % [29, 31].', veredicto: 'no cambia', condicion: null },
      { fecha: '2026-03-27', tipo: 'demanda o regulador', hecho: 'Investigación de la CMA sobre opiniones de consumidores (con Feefo); próxima actualización prevista en el invierno 2026-27, sin provisión; sin novedades publicadas al 11-dic [29].', veredicto: 'no cambia', condicion: null },
      { fecha: '2027-05-27', tipo: 'resultados', hecho: 'Resultados de FY2027 y evento de precios del 1-abr-2027 [29].', veredicto: 'no cambia', condicion: null },
    ],
    proximos_resultados: '2027-05-27',
    veredicto: 'no cambia',
    condicion: null,
    comentario: `Desde el informe del 13-nov la acción apenas se ha movido (566,0 → 571,8 p) y sigue a Rightmove casi día a día; la única noticia propia con efecto en el precio fue la confirmación de Amazon Autos (25-nov, −3,3 %), ya recuperada. No hay resultados nuevos (el 1S27 se publicó el 5-nov y el siguiente es el 27-may-2027), ni colocaciones, ampliaciones, ventas de directivos u ofertas pendientes; la CMA no tiene fecha ni importe. Amazon entra en el riesgo que el bajista ya recoge, no es un hecho nuevo para la tesis. Se buscó en los RNS de Investegate (13-nov a 11-dic), el registro de cortos de la FCA, Yahoo, el consenso de la empresa y la prensa sectorial (Car Dealer Magazine, Retail Gazette). Veredicto: no cambia.`,
  },
};

// Comparables (Yahoo, cierre del 10-dic)
D.comparables.empresas = compsCalc.filter((c) => c.ticker !== 'AUTO.L');
D.comparables.criterio = D.comparables.criterio.replace(/Rehechos al 13-nov-2026[^\[]*\[13-20\]\./, `Rehechos con el cierre del 10-dic-2026 y un solo proveedor (Yahoo Finance: precio, valor empresa, EBITDA y ventas de los últimos 12 meses y consenso de BPA y ventas de los dos próximos ejercicios, ponderados por los meses de los próximos 12), convertidos a GBP con los tipos del 11-dic [${dComp}].`);
D.comparables.extra = { ...D.comparables.extra, detalle: compsDetalle.filter((t) => !t.startsWith('Auto Trader')) };
D.comparables.comentario = null; // lo escribe propio

// Mercado para el WACC
D.dcf = { ...D.dcf, extra: { ...(D.dcf?.extra ?? {}), tasa_libre: `Gilt a 10 años del Banco de Inglaterra: 5,09 % el 9-dic-2026, último publicado (5,23 % el 1-dic) [${dGilt}].`, beta: `Beta ajustada (Blume) mensual a 5 años frente al FTSE 100: 0,89 [${dBol}].` } };
D._estado = estado;

// ================================================================ E. Sentimiento
const eAm = nuevo(E, { titulo: 'Autotrader sees share price fall after Amazon reveals rival UK plan (artículo y comentarios del sector)', editor: 'Car Dealer Magazine', tipo: 'Foros y redes', fecha: '2026-11-26', url: `${CDM}/autotrader-shares-fall-after-amazon-reveals-rival-uk-plan/329117` });
const eRv = nuevo(E, { titulo: 'Car retail rivals fire warning to Amazon as retail giant prepares UK Autos launch', editor: 'Car Dealer Magazine', tipo: 'Foros y redes', fecha: '2026-11-27', url: `${CDM}/car-retail-rivals-fire-warning-to-amazon-as-retail-giant-prepares-uk-autos-launch/329134` });
E.sentimiento.revisadas = [
  { plataforma: 'Car Dealer Magazine (Amazon Autos y reacción del sector)', fecha: '2026-11', n_comentarios: null, tono: 'Dividido', resumen: `Los concesionarios y los portales rivales reciben a Amazon como una alternativa para negociar con Auto Trader; Auto Trader y CarGurus defienden sus datos y su relación con los concesionarios [${eAm}, ${eRv}].` },
  ...E.sentimiento.revisadas,
];
E.sentimiento.temas = [
  { tema: 'Amazon Autos', postura: 'Bajista', peso: 'Alto', contraste: 'Tiene base pero es lento: llega a principios de 2027 solo con concesionarios oficiales elegidos y sin tarifas públicas; en EE. UU. tardó dos años en llegar a 150 ciudades. La cifra que lo diría son los forecourts y las visitas del 2S27 (27-may-2027).' },
  ...E.sentimiento.temas,
];
E.sentimiento.tendencia = 'Estable';
E._estado = estado;

for (const [l, o] of Object.entries({ A, B, C, D, E })) guarda(l, o);
console.log('Notas A-E escritas. Fuentes:', Object.fromEntries(Object.entries({ A, B, C, D, E }).map(([l, o]) => [l, o.fuentes.length])));
