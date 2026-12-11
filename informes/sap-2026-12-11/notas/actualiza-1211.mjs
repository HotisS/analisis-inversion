// Puesta al día de las notas A-E del 27-nov al corte del 11-dic-2026 (SAP). Se ejecuta una vez: node actualiza-1211.mjs
// Sin trimestre nuevo: cuentas del 3T26 comprobadas contra el Quarterly Statement Q3 2026 descargado de sap.com (docs/sap-q3-2026-statement.pdf).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir = dirname(fileURLToPath(import.meta.url));
const lee = (f) => JSON.parse(readFileSync(join(dir, f), 'utf8'));
const escribe = (f, o) => writeFileSync(join(dir, f), JSON.stringify(o, null, 1));
const A = lee('A.json'), C = lee('C.json'), D = lee('D.json'), E = lee('E.json');
const bolsa = lee('bolsa.json'), comps = lee('D_comps.json');
if (D.fuentes.some((f) => f.id === 56)) { console.log('Ya actualizado'); process.exit(0); }

// ---------- D: fuentes (las de mercado se ponen al día en su mismo número; las nuevas desde la 56) ----------
const fD = (id, o) => Object.assign(D.fuentes.find((f) => f.id === id), o);
fD(41, { titulo: 'Estructura temporal de tipos de la deuda federal cotizada (Svensson), 10 años, 10-dic-2026: 3,24 %', fecha: '2026-12-10' });
fD(43, { titulo: 'SAP SE: previsiones financieras (finances), página del 4-dic-2026 (cierre 191,06 EUR)', fecha: '2026-12-04' });
fD(44, { titulo: 'SAP SE: consenso de analistas y cambios de recomendación, página del 7-dic-2026', fecha: '2026-12-07' });
fD(45, { titulo: 'quoteSummary (earningsTrend, financialData, recommendationTrend, calendarEvents) de SAP.DE, MSFT, ORCL, CRM, NOW, ADBE, INTU, WDAY y DSY.PA, 11-dic-2026', fecha: '2026-12-11' });
fD(46, { titulo: 'Históricos diarios SAP.DE, EXS1.DE (DAX) y EXV3.DE (Stoxx Europe 600 Technology), hasta el 10-dic-2026 (y sesión en curso del 11-dic)', fecha: '2026-12-10' });
fD(47, { titulo: 'Implied ERP by month (ERPbymonth.xlsx), diciembre 2026: 4,62 %', fecha: '2026-12' });
fD(48, { titulo: 'Tipo de cambio de referencia EUR/USD, 10-dic-2026 (1,0855)', fecha: '2026-12-10' });
fD(53, { titulo: 'Históricos diarios de MSFT, ORCL, CRM, NOW, ADBE, INTU, WDAY, DSY.PA, IGV y EXV3.DE (21-oct a 10-dic-2026)', fecha: '2026-12-10' });
D.fuentes.push(
  { id: 56, titulo: 'EQS-CMS: SAP SE, Release of a capital market information (recompra del 30-nov al 4-dic-2026; 12.180.531 acciones acumuladas)', editor: 'SAP SE vía EQS (ad-hoc-news)', tipo: 'Primaria', fecha: '2026-12-08', url: 'https://www.ad-hoc-news.de/boerse/news/kapitalmarktinformation/eqs-cms-sap-se-release-of-a-capital-market-information/70657485' },
  { id: 57, titulo: 'Software: Nach IT-Sicherheitsvorfall häufen sich Probleme bei SAP-Produkten', editor: 'Handelsblatt', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.handelsblatt.com/technik/it-internet/software-nach-it-sicherheitsvorfall-haeufen-sich-probleme-bei-sap-produkten/100274362.html' },
  { id: 58, titulo: 'SAP-Kunden beklagen nach Cybervorfall Störungen und mangelhafte Kommunikation', editor: 'ChannelPartner', tipo: 'Prensa', fecha: '2026-12-10', url: 'https://www.channelpartner.de/article/4258991/sap-kunden-beklagen-nach-cybervorfall-storungen-und-mangelhafte-kommunikation.html' },
  { id: 59, titulo: 'IT-Sicherheitsvorfall bei SAP: DSAG im Austausch mit SAP über mögliche Folgen für Anwenderunternehmen (nota de prensa)', editor: 'DSAG (asociación de usuarios de SAP de habla alemana)', tipo: 'Sectorial', fecha: '2026-11-27', url: 'https://impulsant.dsag.de/formate/pressemeldung/dsag-im-austausch-mit-sap-ueber-mogliche-folgen-fur-anwenderunternehmen/' },
  { id: 60, titulo: 'SAP stays tight-lipped on breach of its GitHub environment', editor: 'Help Net Security', tipo: 'Prensa', fecha: '2026-11-30', url: 'https://www.helpnetsecurity.com/2026/11/30/sap-breach-github/' },
  { id: 61, titulo: 'SAP Project Granite Incident: What We Know So Far (actualizado el 30-nov)', editor: 'SecurityBridge', tipo: 'Sectorial', fecha: '2026-11-30', url: 'https://securitybridge.com/blog/sap-project-granite-incident/' },
  { id: 62, titulo: 'SAP erwägt trotz Wachstum den Abbau von 10.000 Stellen (Reuters, Bloomberg, Handelsblatt; respuesta de SAP)', editor: 'ms-aktuell (dpa/SWR)', tipo: 'Prensa', fecha: '2026-12-02', url: 'https://ms-aktuell.de/welt/sap-stellenabbau-02-12-2026/' },
  { id: 63, titulo: 'SAP-Aktie: Adobe reißt SAP ans DAX-Ende – kein Kursziel unter 199 Euro', editor: 'Investing.com Deutschland', tipo: 'Prensa', fecha: '2026-12-11', url: 'https://de.investing.com/news/stock-market-news/sapaktie-adobe-reist-sap-ans-daxende--kein-kursziel-unter-199-euro-3808271' },
  { id: 64, titulo: 'Software Stocks Hand Back Tuesday\'s Rally: Why the Sell-Off Returned', editor: 'Kalkine Media', tipo: 'Prensa', fecha: '2026-12-09', url: 'https://kalkine.com/news/general-news/software-stocks-hand-back-tuesdays-rally-why-the-sell-off-returned' },
  { id: 65, titulo: 'SAP News aktuell: Störungen nach dem Sicherheitsvorfall, Banken bleiben zuversichtlich (JPMorgan, Jefferies, UBS, BofA)', editor: 'aktiencheck.de', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://aktiencheck.de/artikel/sap-news-aktuell' },
  { id: 66, titulo: 'SAP at UBS tech conference: AI push meets cautious outlook (charla del director financiero, 1-dic-2026)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-12-01', url: 'https://za.investing.com/news/stock-market-news/sap-at-ubs-tech-conference-ai-push-meets-cautious-outlook-93CH-4604508' },
  { id: 67, titulo: 'SAP stock: BofA lifts target to EUR 247; SAP Buyback Passes 12 Million Shares as BofA and Jefferies Both Lift Targets', editor: 'ad-hoc-news', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.ad-hoc-news.de/boerse/news/unternehmensnachrichten/sap-buyback-passes-12-million-shares-as-bofa-and-jefferies-both-lift-targets/70658351' },
);

// ---------- D: identificación y puente ----------
// Acciones: 1.149,6 M a 20-nov − ≈ 0,05 M (23-27-nov) − 0,54 M (30-nov a 4-dic) = 1.149,0 M (acumulado del programa 12,18 M a 4-dic).
const ACC = 1149.0;
Object.assign(D.identificacion, {
  precio: bolsa.identificacion.precio, fecha_precio: bolsa.identificacion.fecha_precio, acciones: ACC,
  capitalizacion_publicada: 209511, max_52s: bolsa.identificacion.max_52s, min_52s: bolsa.identificacion.min_52s,
  volumen_medio_diario: `≈ ${bolsa.volumen_3m.importe_dia_millones.toLocaleString('es-ES')} M EUR/día (3 meses; ${(bolsa.volumen_3m.acciones_dia / 1e6).toFixed(2).replace('.', ',')} M acciones/día en Xetra)`,
  proximos_resultados: '2027-01-28',
});
D.identificacion.extra = [
  'Precio: cierre de Xetra del jueves 10-dic-2026, 186,60 EUR; la sesión del 11-dic no había cerrado a la hora del corte (181,50 EUR hacia las 11:10, −2,7 %) [46].',
  'Máximo de 52 semanas 219,65 EUR (intradía, 5-nov-2026; 215,75 al cierre); mínimo 127,50 EUR (intradía, 23-jul-2026) [46].',
  'Acciones diluidas: estimación propia de 1.149,0 M = 1.149,6 M del 20-nov (informe del 27-nov) − ≈ 0,05 M recompradas del 23 al 27-nov − 0,54 M del 30-nov al 4-dic; el programa acumula 12.180.531 acciones a 4-dic [56, 42].',
  'Recompra: del 30-nov al 4-dic, 540.000 acciones a 189,55 EUR de media (101,8 M EUR), 500.000 de ellas el 2-dic; el resto de días, 10.000 acciones diarias [56]. El tramo 2 (hasta 2.600 M EUR) termina el 27-ene-2027; el programa total es de hasta 10.000 M EUR hasta el 31-dic-2027.',
  'Capitalización publicada por Yahoo (11-dic, sesión en curso, con 1.154,2 M acciones de su ficha): 209.511 M EUR; con 186,60 EUR y 1.149,0 M acciones, 214.403 M [45].',
  'Próximos resultados (4T26 y año 2026): 28-ene-2027 según el calendario de Yahoo (calendarEvents) [45].',
];
D.valoracion.puente.otros_ajustes = 633;
D.valoracion.referencia_mercado = { mercado: 'S&P 500 (prima implícita de Damodaran, válida para mercados desarrollados)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx, diciembre 2026, columna ERP (T12m with sustainable payout) [47]' };
D.valoracion.comentario = 'Puente del balance a 30-sep-2026 del Quarterly Statement [30], con el desglose de la deuda del semestral [2]. Otros ajustes: 633 M de recompras pagadas del 1-oct al 4-dic (522 M hasta el 20-nov, ≈ 9 M del 23 al 27-nov y 101,8 M del 30-nov al 4-dic), porque las acciones son de después del balance [42, 56].';
D.valoracion.extra = (D.valoracion.extra || []).filter((x) => !/^Acciones y caja del mismo momento/.test(x) && !/^Bund a 10/.test(x) && !/^Otros ajustes: 0/.test(x));
D.valoracion.extra.push('Acciones y caja del mismo momento: acciones estimadas a 4-dic (1.149,0 M) y caja a 30-sep menos las recompras pagadas desde entonces (633 M en otros ajustes; los ≈ 9 M del 23-27-nov son estimación propia: 10.000 acciones diarias a ≈ 190 EUR) [42, 56]. El flujo libre del 4T no se suma: no se conoce.');
D.valoracion.extra.push('Bund a 10 años (curva de Svensson del Bundesbank, vencimiento residual de 10 años) del 10-dic-2026: 3,24 % (3,32 % el 26-nov) [41]. Prima implícita de Damodaran de diciembre: 4,62 % (4,41 % en noviembre) [47].');

// ---------- D: consenso ----------
D.consenso.estimaciones = [
  { periodo: '2026e', ingresos: 40452, ebitda: 13043, ebit: 11845, bpa: 7.121, dpa: 2.688, fuente: 'MarketScreener, página del 4-dic-2026 [43]' },
  { periodo: '2027e', ingresos: 45323, ebitda: 14967, ebit: 13815, bpa: 8.106, dpa: 3.02, fuente: 'MarketScreener, página del 4-dic-2026 [43]' },
  { periodo: '2028e', ingresos: 50887, ebitda: 17140, ebit: 16080, bpa: 9.542, dpa: 3.397, fuente: 'MarketScreener, página del 4-dic-2026 [43]' },
];
D.consenso.recomendaciones = { n_analistas: 29, comprar: 24, mantener: 5, vender: 0, po_medio: 243.65, po_min: 198.84, po_max: 290 };
D.consenso.revisiones = 'Consenso a 4-7-dic-2026. Frente al 27-nov, BPA ligeramente más bajo en MarketScreener: 2026e de 7,18 a 7,12 EUR (−0,8 %), 2027e de 8,18 a 8,11 (−0,8 %) y 2028e de 9,64 a 9,54 (−1,0 %); ingresos casi iguales (2027e 45.323 M) [43]. Yahoo da 7,17 y 8,44 EUR para 2026e y 2027e (24 analistas; hace 90 días, 7,13 y 8,37; hace 30 días, 7,16 y 8,49): al alza en tres meses y plano en el último mes [45]. Objetivo medio 243,65 EUR (29 analistas en MarketScreener; 27 en Yahoo, entre 198,84 y 290 EUR): 24 comprar, 5 mantener y ningún vender [44, 45, 63]. Cambios desde el 27-nov: JPMorgan pone a SAP en «Positive Catalyst Watch» (sobreponderar, 275 EUR) el 30-nov, Jefferies sube de 250 a 260 EUR (comprar) el 2-3-dic, Bank of America de 244 a 247 EUR (comprar) el 7-dic y UBS sigue en neutral con 215 EUR [44, 65, 67]. Ningún analista ha rebajado por el ciberataque.';

// ---------- D: bolsa ----------
Object.assign(D.bolsa, {
  rentabilidades: bolsa.bolsa.rentabilidades, anual: bolsa.bolsa.anual, beta: bolsa.bolsa.beta, volatilidad_pct: bolsa.bolsa.volatilidad_pct, max_drawdown_pct: bolsa.bolsa.max_drawdown_pct,
  comentario: `Rentabilidad total a 10-dic-2026 de la acción, del DAX (EXS1.DE) y del sector (Stoxx Europe 600 Technology, EXV3.DE) [46]. SAP pierde un 8,9 % en el año frente al +3,8 % del DAX y el +11,5 % del sector, y un 9,3 % a un año. Tras los resultados del 3T26 marcó máximo de 52 semanas el 5-nov (219,65 EUR intradía), cayó un 13,9 % entre el 17 y el 20-nov en la venta general del software, rebotó hasta 195,64 EUR el 27-nov (subió un 2 % el 26-nov con la noticia del recorte de plantilla) y desde entonces oscila entre 186 y 193 EUR; el 10-dic perdió un 3,4 % por la guía de Adobe, que arrastró a todo el software, y el 11-dic seguía cayendo (−2,7 % a media mañana, con el Stoxx 600 Technology −2,1 %) [46, 63, 64]. A cinco y diez años sigue batiendo al DAX (11,2 % y 10,6 % anual frente a 9,7 % y 8,0 %) [46].`,
  extra: [
    'Rentabilidad total en el año a 10-dic-2026: SAP −8,9 %, DAX +3,8 %, Stoxx Europe 600 Technology +11,5 %; a un año: −9,3 %, +4,8 % y +10,5 % [46].',
    'Beta mensual a 5 años frente al DAX (EXS1.DE) 1,15 [46].',
    'Volatilidad diaria anualizada a un año 42,3 %; de 60 sesiones, 29,5 % [46].',
    'Mayores caídas diarias de 12 meses: −16,1 % el 29-ene-2026 (resultados del 4T25), −6,8 % el 9-abr, −6,5 % el 11-jun, −6,1 % el 23-abr y −5,6 % el 17-nov (precio) [46].',
    'Del 27-nov al 10-dic: SAP −4,6 % (195,64 → 186,60 EUR); Microsoft −10,4 %, Salesforce −14,5 %, ServiceNow −13,9 %, Oracle −9,6 %; Stoxx Europe 600 Technology −0,8 % desde el 30-nov [53, 46].',
  ],
  contexto: {
    movimiento: { fecha: '2026-12-11', var_1m_pct: -14.6, var_3m_pct: -3.0, var_6m_pct: 34.6, var_12m_pct: -12.8, dist_max_52s_pct: -15.9, dist_min_52s_pct: 41.4, dist_max_historico_pct: -35.3, tendencia: 'alcista', volatilidad_60d_pct: 29.5, avisos: [] },
    movimientos_fuertes: [
      { periodo: 'jun-2026', var_pct: -20.2, causa: 'Caída de un mes hasta el 30-jun dentro de la venta de todo el software de aplicaciones por el temor a que los agentes de IA canibalicen las licencias por usuario; sin causa propia de SAP (informe del 21-oct) [32].', veredicto: 'no cambia', condicion: null },
      { periodo: '24-jul a 21-ago-2026', var_pct: 46.6, causa: 'Rebote desde el mínimo de 127,50 EUR: 2T26 mejor de lo temido (backlog +27 %) y arranque del tramo 2 de la recompra el 27-jul [1, 39, 32].', veredicto: 'no cambia', condicion: null },
      { periodo: '17 a 20-nov-2026', var_pct: -13.9, causa: 'Cuatro sesiones a la baja (−5,6 %, −3,8 %, −3,6 % y −1,8 %) en una venta general de la tecnología y del software por el temor al gasto en IA financiado con deuda; los rivales cayeron igual o más (Salesforce −15,9 %, Oracle −15,0 %, Dassault −13,3 %) [52, 53]. El primer día coincidió con la salida anunciada del director de clientes, que no cambia cifras [49]. Ningún dato propio nuevo de SAP; el banco de la recompra aceleró las compras [42].', veredicto: 'no cambia', condicion: null },
      { periodo: '11-nov a 11-dic-2026 (un mes)', var_pct: -14.6, causa: 'El mes suma la venta del 17-20-nov y la del 9-11-dic: el 10-dic SAP perdió un 3,4 % (186,60 EUR) cuando Adobe dio una guía de ingresos de 2027 (27.900-28.100 M USD) por debajo de lo esperado (≈ 29.000 M) y reavivó el temor a la IA en el software; el día antes Microsoft había caído un 4 % y ServiceNow y Salesforce un 2-5 % [63, 64, 53]. El 11-dic, a media mañana, −2,7 % con el Stoxx Europe 600 Technology −2,1 % [46]. Entre el 27-nov y el 10-dic SAP (−4,6 %) cae menos que el software de EE. UU. (Salesforce −14,5 %, ServiceNow −13,9 %, Microsoft −10,4 %) [53]: no hay causa propia.', veredicto: 'no cambia', condicion: null },
    ],
    noticias: [
      { fecha: '2026-12-08', tipo: 'demanda o regulador', hecho: 'Ciberataque («Project Granite»), dos semanas después. Lo que SAP ha dicho: el 26-27-nov, que investiga «actividades sospechosas» en un entorno de desarrollo y entrega de software y que «hasta ahora» no hay indicios de acceso a datos de negocio de clientes [50, 60]; según Handelsblatt (8-dic), en una carta a clientes, que **no tiene pruebas de que los atacantes pudieran alterar código** a través de ese entorno, que la investigación sigue y que contactará directamente a los clientes afectados si los hay [57, 58]. Lo que no ha dicho en público: qué repositorios, desde cuándo y si alguna versión o servicio entregado está afectado (las tres preguntas de la DSAG del 27-nov siguen sin respuesta pública; el Trust Center no tenía comunicado el 30-nov) [59, 61]. No hay comunicado del BSI sobre SAP, ni clientes que digan haber sido atacados a través de software de SAP, ni demandas ni investigaciones de supervisores publicadas a 11-dic (búsquedas en alemán e inglés). Aparte, Handelsblatt cuenta 193 incidencias de servicio en el Trust Center el 19-nov, sobre todo en la Business Technology Platform, sin vínculo probado con el ataque [57]. Ningún analista ha rebajado por el incidente y la acción no ha reaccionado (−0,7 % el 27-nov; desde entonces se mueve con el sector) [46, 65].', veredicto: 'no cambia', condicion: 'Vuelve a «retrasa» (o a «descarta» si hay daño cuantificable) si SAP, el BSI o un cliente confirman código alterado en software o servicios entregados, o si aparece una demanda o una investigación de un supervisor.' },
      { fecha: '2026-12-02', tipo: 'rumor', hecho: 'Recorte de plantilla: Bloomberg (26-nov) habla de al menos 10.000 empleos, Reuters confirma que se prepara un recorte importante y Handelsblatt cita hasta 15.000; SAP no lo confirma: dice que la IA cambia el entorno, que revisa su organización con regularidad y que no hay decisiones tomadas [62]. El director financiero dijo el 1-dic en la conferencia de UBS que la plantilla «está en su máximo» y no crecerá más [66]. El comité de empresa y la IG Metall se oponen [62]. La acción subió un 2 % el 26-nov con la noticia [46]. Si se anuncia (probablemente con los resultados del 28-ene), el cargo pesaría en el BPA NIIF de 2027 (la reestructuración de 2024 costó 3.144 M) y no en el de 2028, que es el del objetivo; el ahorro casa con las eficiencias de hasta 3.000 M citadas en la conferencia del 3T [55].', veredicto: 'no cambia', condicion: null },
      { fecha: '2026-12-10', tipo: 'recomendación', hecho: 'JPMorgan pone a SAP en «Positive Catalyst Watch» (sobreponderar, 275 EUR) el 30-nov y la mantiene el 10-dic; Jefferies sube el objetivo de 250 a 260 EUR (comprar) el 2-3-dic; Bank of America de 244 a 247 EUR (comprar) el 7-dic, con SAP entre sus favoritas de 2027; UBS sigue en neutral con 215 EUR (27-nov). Objetivo medio 243,65 EUR, 24 comprar, 5 mantener, 0 vender [44, 63, 65, 67].', veredicto: 'no cambia', condicion: null },
      { fecha: '2026-12-04', tipo: 'directivos', hecho: 'Recompra: 540.000 acciones del 30-nov al 4-dic a 189,55 EUR de media (101,8 M EUR), 500.000 el 2-dic; 12,18 M acciones acumuladas en el programa [56]. No se han encontrado notificaciones de operaciones de directivos (EQS-DD) fechadas desde el 27-nov.', veredicto: 'no cambia', condicion: null },
      { fecha: '2026-11-17', tipo: 'directivos', hecho: 'Thomas Saueressig, director de clientes y miembro del Executive Board, deja SAP a finales de marzo de 2027; Emmanuel Raptopoulos asume sus funciones de forma interina desde enero [49].', veredicto: 'no cambia', condicion: null },
      { fecha: '2026-10-21', tipo: 'resultados', hecho: 'Resultados del 3T26: ingresos 10.270 M (+13 %), current cloud backlog 24.144 M (+26 % a divisa constante), resultado operativo no NIIF 3.030 M (+18 %); el 1-dic el director financiero repitió que el 4T concentra la mitad de la contratación del año y que la nube crecerá en torno al 24 % en el trimestre [30, 66]. Próximos resultados: 28-ene-2027 [45].', veredicto: 'no cambia', condicion: null },
    ],
    proximos_resultados: '2027-01-28',
    veredicto: 'no cambia',
    condicion: null,
    comentario: 'La acción baja un 14,6 % en un mes (sin aviso P1-P5) y queda un 15,9 % bajo el máximo de 52 semanas, con tendencia aún alcista (7,6 % sobre la media de 200 sesiones). Las dos caídas del periodo (17-20-nov y 9-11-dic) son de sector: Adobe, Microsoft, Salesforce y ServiceNow cayeron más [53, 63, 64]. El hecho que retrasaba la compra el 27-nov era el ciberataque. Dos semanas después SAP ha dicho a sus clientes que no tiene pruebas de que se alterara código y que les avisará directamente si alguno está afectado; no ha aparecido ningún cliente afectado, ni demanda, ni actuación del BSI o de otro supervisor, y los analistas suben objetivos [57, 58, 65]. La aclaración es parcial (no es pública ni forense) y la DSAG sigue sin respuesta pública [59], pero ya no hay un hecho pendiente con fecha que pueda mover el precio más de un 5 %: el veredicto vuelve a «no cambia», con la condición de volver a «retrasa» si se confirma código alterado en software entregado. El recorte de plantilla, sin confirmar, tampoco cambia. Próximos resultados: 28-ene-2027 [45].',
  },
});

// ---------- D: comparables (rehechos el 11-dic con Yahoo) ----------
D.comparables.empresas = comps.map(({ _precio, _divisa, _bpa_ntm_ajustado_yahoo, _bpa_ntm_con_sbc, _sbc_pct, _peso_ej0, _fin_ej0, ...c }) => c);
D.comparables.comentario = 'Rehechos el 11-dic-2026 con el consenso de Yahoo Finance posterior a los resultados de cada una (earningsTrend: BPA e ingresos del ejercicio en curso y del siguiente, ponderados por la parte del año que cae en los próximos 12 meses; Adobe ya con su guía de 2027 del 9-dic) y su precio, deuda, caja, EBITDA, ingresos y flujo libre de los últimos 12 meses [45]; los de EE. UU. convertidos a 1,0855 USD/EUR [48]. Para medir lo mismo que el BPA de SAP (cuyo no NIIF incluye los pagos en acciones), al BPA ajustado de las americanas se le restan los pagos en acciones de su último 10-K en porcentaje de las ventas (Oracle 7,1 %, Salesforce 8,5 %, ServiceNow 14,7 %, Adobe 8,2 %, Intuit 9,6 %, Workday 17,0 %; Microsoft no ajusta) [21]; Dassault queda sin corregir. El EBITDA de los próximos 12 meses es estimación propia: el de los últimos 12 por el crecimiento de los ingresos esperado (margen constante). Mediana del PER de los próximos 12 meses: 16,9x (17,9x el 27-nov): el software de EE. UU. ha seguido cayendo [53].';

// ---------- A: comprobación del 3T26 con la fuente oficial ----------
const nA = A.fuentes.length;
A.fuentes.push({ id: nA + 1, titulo: 'SAP Quarterly Statement Q3 2026 (PDF de sap.com, descargado el 11-dic-2026 y cotejado: ingresos 10.270 M, resultado operativo NIIF 2.930 M, BPA diluido 1,94 EUR; nueve meses 29.703 M, 8.313 M y 6.360 M atribuidos; caja 9.364 M; flujo libre 7.968 M)', editor: 'SAP SE', tipo: 'Primaria', fecha: '2026-10-21', url: 'https://www.sap.com/docs/download/investors/2026/sap-2026-q3-statement.pdf' });
A.financieros.ajustes = (A.financieros.ajustes || '') + ` Los últimos doce meses a sep-26 se han vuelto a cuadrar el 11-dic con el Quarterly Statement del 3T26: ingresos 36.800 + 29.703 − 27.116 = 39.387 M; EBIT 9.617 + 8.313 − 7.276 = 10.654 M; beneficio atribuido 7.161 + 6.360 − 5.481 = 8.040 M [${nA + 1}].`;

// ---------- C: alertas ----------
const nC = C.fuentes.length;
C.fuentes.push({ id: nC + 1, titulo: 'Software: Nach IT-Sicherheitsvorfall häufen sich Probleme bei SAP-Produkten', editor: 'Handelsblatt', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.handelsblatt.com/technik/it-internet/software-nach-it-sicherheitsvorfall-haeufen-sich-probleme-bei-sap-produkten/100274362.html' });
C.gobierno.alertas = C.gobierno.alertas.map((a) => (a.startsWith('Noviembre de 2026: ciberataque') ? `Noviembre de 2026: ciberataque confirmado por SAP («Project Granite»; código fuente copiado y alterado en GitHub según Der Spiegel). SAP no ve acceso a datos de clientes y, según una carta a clientes citada por Handelsblatt el 8-dic, no tiene pruebas de que se alterara código; según el mismo diario lo detectó al menos una semana antes de confirmarlo y la comunicación pública sigue siendo escasa [${nC + 1}] (nota D, fuentes 50, 57 y 59).` : a));

// ---------- E: sentimiento ----------
const nE = E.fuentes.length;
E.fuentes.push(
  { id: nE + 1, titulo: 'Stocktwits: flujo de mensajes de $SAP (30 últimos, 27-nov a 11-dic-2026)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://api.stocktwits.com/api/2/streams/symbol/SAP.json' },
  { id: nE + 2, titulo: 'Seeking Alpha: titulares y artículos de SAP (RSS, hasta el 1-dic-2026)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-12-01', url: 'https://seekingalpha.com/api/sa/combined/SAP.xml' },
);
E.sentimiento.revisadas = [
  { plataforma: 'Stocktwits ($SAP)', fecha: '2026-12', n_comentarios: 30, tono: 'Dividido', resumen: `Poco debate propio de SAP: la mitad de los mensajes son de seguidores de Palantir que celebran la herramienta de migración de datos de Palantir dentro del catálogo de SAP; el resto, la caída del 10-dic por Adobe, el recorte de 10.000 empleos leído como bueno para los costes y la idea de que los «viejos» del software acabarán comprando a las nuevas de IA. El ciberataque casi no aparece [${nE + 1}].` },
  { plataforma: 'Seeking Alpha (artículos y noticias)', fecha: '2026-12', n_comentarios: 6, tono: 'Positivo', resumen: `Titulares de Bank of America que sitúa a SAP y Microsoft entre los grandes del software que ganan con la IA (1-dic), la charla del director financiero en UBS y las noticias del ciberataque y del recorte de plantilla de finales de noviembre; ningún artículo de opinión nuevo desde el 9-nov [${nE + 2}].` },
  ...E.sentimiento.revisadas.filter((r) => !/^Stocktwits \(\$SAP\)|^Seeking Alpha/.test(r.plataforma)).slice(0, 4),
];
E.sentimiento.tendencia = 'Estable';
E.sentimiento.temas = E.sentimiento.temas.map((t) => (t.tema.startsWith('Ciberataque') ? { ...t, peso: 'Bajo', contraste: `En diciembre el ciberataque casi desaparece de los foros [${nE + 1}]. Los hechos: SAP no ve acceso a datos de clientes y, según Handelsblatt, ha dicho a los clientes que no tiene pruebas de código alterado; no hay clientes afectados ni demandas conocidas (nota D). El recorte de plantilla sigue sin confirmar; si llega, pesa en el BPA NIIF de 2027 y no en el de 2028 del objetivo.` } : t));
E.sentimiento.lectura = `El sentimiento sigue dividido y sin extremos. Los analistas suben objetivos (Jefferies, Bank of America) y la prensa financiera presenta a SAP como ganadora de la IA [${nE + 2}], mientras los particulares siguen con la duda de fondo de si la IA abarata el software de aplicaciones, reavivada por la guía de Adobe del 9-dic [${nE + 1}]. El ciberataque, que el 27-nov era el tema nuevo, ha perdido peso en la conversación. No hay euforia ni capitulación: el foro no anticipa nada que el informe no recoja.`;

escribe('A.json', A); escribe('C.json', C); escribe('D.json', D); escribe('E.json', E);
console.log('Notas actualizadas; A nueva fuente', nA + 1, 'C', nC + 1, 'E', nE + 1, nE + 2);
