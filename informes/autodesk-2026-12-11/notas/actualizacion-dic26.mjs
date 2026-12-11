// Actualización de las notas A-E de Autodesk con los resultados del 3T FY27 (trimestre a 31-oct-2026, publicados el 24-nov-2026;
// 10-Q del 25-nov) y el mercado del 10-dic-2026 (último cierre antes del corte del 11-dic). Se aplica sobre los objetos de
// construir-notas.mjs (iteración del 15-oct) y sustituye todo lo que cambia. Cifras en millones de USD.
const EDGAR = 'https://www.sec.gov/Archives/edgar/data/769397';
const SA = (p) => `https://stockanalysis.com/${p}`;

export default function actualiza({ A, B, C, D, E }) {
  // ============================================================ A. Cuentas
  A._estado = 'Completo. Cuentas anuales del XBRL de la SEC (sin cambios: el último 10-K sigue siendo el de FY2026), comprobadas con el 10-K; LTM, trimestre y balance a 31-oct-2026 del 10-Q del 3T FY27 y de su nota de resultados.';
  A.fuentes.find((f) => f.id === 5).fecha = '2026-12-11';
  A.fuentes.push(
    { id: 18, titulo: 'Autodesk, Inc. announces fiscal 2027 third quarter results (nota de resultados, anexo 99.1 del 8-K)', editor: 'Autodesk / SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-24', url: `${EDGAR}/000076939726000069/q327pressrelease.htm` },
    { id: 19, titulo: 'Autodesk, Form 10-Q del trimestre cerrado el 31-oct-2026 (3T FY27)', editor: 'Autodesk / SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-25', url: `${EDGAR}/000076939726000071/adsk-20261031.htm` },
    { id: 20, titulo: 'Autodesk (ADSK) Q3 FY2027 earnings call transcript', editor: 'roic.ai', tipo: 'Prensa', fecha: '2026-11-24', url: 'https://www.roic.ai/quote/ADSK/transcripts/2027-year/3-quarter' },
  );
  // LTM a oct-26 = FY2026 + 9M FY27 − 9M FY26 [1, 18]. EBIT 1.578 + 1.691 − 1.147; amortizaciones 195 + 190 − 145; beneficio 1.124 + 1.546 − 808.
  // no_recurrentes: LTM jul-26 (134) + 3T FY27 (reestructuración 1 + costes de adquisición ≈44, 0,21 USD por acción) − 3T FY26 (reestructuración 5): ≈174 (estimación).
  A.financieros.ltm = { periodo: 'LTM oct-26', fecha_fin: '2026-10-31', ingresos: 8097, ebitda: 2362, ebit: 2122, beneficio_neto: 1862, bpa: 8.80, dpa: 0, dpa_extraordinario: 0, fcf: 2881, participadas_en_ebitda: null, no_recurrentes_en_ebitda: 174 };
  A.financieros.cambios_perimetro = [
    { periodo: 'FY2025', descripcion: 'Compra de PIX4D, Payapps y otras por 825 M USD en caja; pequeñas frente a unas ventas de 6.131 M.' },
    { periodo: 'FY2027', descripcion: 'MaintainX, consolidada desde el 3-ago-2026 (3.540 M USD sin la caja adquirida): entra en el LTM de oct-26 con tres meses; fondo de comercio de 4.295 a 7.445 M.' },
  ];
  A.trimestres.items = A.trimestres.items.filter((x) => x.periodo !== '3T FY25').concat([
    { periodo: '3T FY27', ingresos: 2160, crecimiento_pct: 16.6, crecimiento_organico_pct: null, ebitda: null, margen_ebitda_pct: null, bpa: 2.68, vs_consenso: 'Superior' },
  ]);
  A.balance.vencimientos = [
    { anio: 'FY2027-FY2028 (pagarés)', importe: 1000 },
    { anio: 'FY2028 (bono jun-2027)', importe: 500 },
    { anio: 'FY2030', importe: 1000 },
    { anio: 'FY2032+', importe: 2000 },
  ];
  A.balance.liquidez = 'Caja e inversiones financieras de 1.901 M USD a 31-oct-2026 (1.677 de caja, 36 a corto y 188 a largo) [18]. Línea de crédito de 2.000 M USD hasta mayo de 2030 sin disponer, que respalda el programa de pagarés: con 1.000 M de pagarés vivos (4,30 %), quedan ≈1.000 M disponibles [19]. El préstamo puente de 1.000 M de MaintainX se devolvió con los bonos de septiembre [19].';
  A.balance.coste_deuda_pct = 3.3;
  A.balance.vida_media_anios = 3.7;
  A.balance.confianza = 'Alta';
  // Segmentos: desde el 3T FY27 la empresa agrupa medios y entretenimiento con las soluciones de operaciones (MaintainX) en «Other products»
  // y reparte el antiguo «Other» entre las familias (inmaterial, según la empresa [18]). Los años FY2022-FY2026 se presentan con M&E y Otros sumados.
  const segs = A.negocio.segmentos;
  const me = segs.find((s) => s.nombre.startsWith('Medios'));
  const ot = segs.find((s) => s.nombre === 'Otros');
  const otros = { nombre: 'Otros productos (M&E, operaciones y otros)', descripcion: 'Maya, 3ds Max y Flow; MaintainX desde ago-2026; servicios', tipo_resultado: null, historico: me.historico.map((h, i) => ({ periodo: h.periodo, ingresos: Math.round((h.ingresos + ot.historico[i].ingresos) * 10) / 10, resultado: null })) };
  A.negocio.segmentos = segs.filter((s) => s !== me && s !== ot).concat([otros]);
  A.negocio.kpis = [
    { kpi: 'Ingresos recurrentes / ingresos', valor_anterior: '97 % (3T FY26)', valor_actual: '97 % (3T FY27)', variacion: '0 pp', comentario: 'Suscripción, mantenimiento y parte de «otros» [19].' },
    { kpi: 'Retención neta de ingresos (NR3, divisa constante)', valor_anterior: 'Algo por encima del 100-110 % (oct-25)', valor_actual: 'En el techo del 100-110 % (oct-26)', variacion: 'Ligera bajada', comentario: 'La empresa solo da el rango [19].' },
    { kpi: 'Billings (facturación) del trimestre', valor_anterior: '1.848 M USD (3T FY26, estim. por diferencia)', valor_actual: '2.070 M USD (3T FY27)', variacion: '+12 %', comentario: 'Crecen menos que los ingresos (+17 %): ya no hay efecto del nuevo modelo de transacción y la reorganización de ventas pesa en Europa occidental [18, 20].' },
    { kpi: 'Obligaciones de ejecución pendientes (RPO) / RPO corriente', valor_anterior: '7.371 / 4.820 M USD (oct-25, estim. por diferencia)', valor_actual: '7.592 / 5.302 M USD (oct-26)', variacion: '+3 % / +10 %', comentario: 'La retirada de descuentos plurianuales frena la RPO total; la corriente crece en línea con los ingresos [18].' },
    { kpi: 'Ventas a través de TD Synnex', valor_anterior: '16 % (9M FY26)', valor_actual: '8 % (9M FY27)', variacion: '−8 pp', comentario: 'El nuevo modelo de transacción factura directamente al cliente [19].' },
    { kpi: 'Costes de obtención de contratos activados (comisiones)', valor_anterior: '913 M USD (ene-26)', valor_actual: '794 M USD (oct-26)', variacion: '−13 %', comentario: 'Bajan por primera vez: la amortización (520 M en nueve meses) supera a las altas; el salto del nuevo modelo de transacción ya se ha absorbido [19].' },
  ];

  // ============================================================ B. Sector y competencia
  B._estado = 'Completo. Sector y competidores de la iteración del 15-oct (cifras anuales de las cuentas de cada competidor, sin cambios); se actualizan el ciclo y las tendencias con lo publicado hasta el 10-dic-2026.';
  B.fuentes.push(
    { id: 18, titulo: 'Autodesk, Inc. announces fiscal 2027 third quarter results (familias de producto y regiones del 3T FY27)', editor: 'Autodesk / SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-24', url: `${EDGAR}/000076939726000069/q327pressrelease.htm` },
  );
  B.sector.ciclo = { posicion: 'Madurez del ciclo', comentario: 'Con suscripción, el ciclo pesa poco: Autodesk creció un 16 % en FY2021 (pandemia) y un 14 % en FY2023 pese a la subida de tipos [3]. En el 3T FY27 la construcción y los emergentes tiran del grupo (AEC +19 %) [18]. Lo que mueve al sector es el múltiplo: el miedo a la IA ha desrateado todo el software de diseño (Autodesk −23 % en un año frente al +3 % del S&P 500 y el −11 % del ETF de software). Indicadores: billings, RPO corriente y NR3 trimestrales.' };

  // ============================================================ C. Equipo y gobierno
  C._estado = 'Completo con el proxy 2026, el 8-K de la junta, los Form 4 hasta el 11-dic-2026 (sin operaciones nuevas desde junio), los Form 144 y el Item 5 del 10-Q del 3T FY27.';
  const c3 = C.fuentes.find((f) => f.id === 3);
  Object.assign(c3, { titulo: 'Form 4 de directivos y consejeros (dic-2025 a dic-2026), agregados con herramientas/form4.mjs: 4 compras en mercado (2,17 M USD), ninguna venta', fecha: '2026-12-11' });
  C.fuentes.push(
    { id: 10, titulo: 'Autodesk, Form 10-Q del 3T FY27 (Item 5: plan 10b5-1 de la directora de personas; litigios)', editor: 'Autodesk / SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-25', url: `${EDGAR}/000076939726000071/adsk-20261031.htm` },
    { id: 11, titulo: 'Form 144 de la Milligan Family Trust (avisos de venta del exconsejero Stephen Milligan, 13 a 27-ago-2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-08-27', url: `${EDGAR}/000195004726008741/xsl144X01/primary_doc.xml` },
    { id: 12, titulo: 'Autodesk announces fiscal 2027 third quarter results (guía FY2027 elevada)', editor: 'Autodesk / SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-24', url: `${EDGAR}/000076939726000069/q327pressrelease.htm` },
  );
  const hg = C.directivos.historial_guidance.find((h) => h.anio === 'FY2027');
  Object.assign(hg, { real: 'Elevada a 8.295-8.345 M en agosto y a 8.360-8.375 M en noviembre (incluye MaintainX); sin MaintainX, ≈8.300 M', cumplida: 'Parcial' });
  C.directivos.historial_guidance = C.directivos.historial_guidance.map((h) => (h.anio === 'FY2027' ? { ...h, guia: 'Ingresos de 8.100-8.170 M USD (feb-26) [12]' } : h));

  // ============================================================ D. Mercado y valoración
  D._estado = 'Completo. Precio de bolsa.mjs (cierre del 10-dic-2026; el 11-dic no había abierto). Consenso de Stock Analysis (S&P Global, 10-dic) y, para el BPA GAAP y el EBITDA de FY2028-FY2029, MarketScreener (última versión accesible, 18-oct). Comparables rehechos con Stock Analysis (1-11 dic).';
  const setF = (id, o) => Object.assign(D.fuentes.find((f) => f.id === id), o);
  setF(1, { titulo: 'Históricos diarios de ADSK, SPY e IGV (herramientas/bolsa.mjs y movimiento.mjs), hasta el 10-dic-2026', fecha: '2026-12-10' });
  setF(2, { titulo: 'Autodesk, Inc.: Financial data, forecasts, estimates (consenso FY2027-FY2029; última versión accesible, precio del 16-oct)', fecha: '2026-10-18' });
  setF(3, { titulo: 'Daily Treasury Par Yield Curve Rates (10 años: 4,93 % el 10-dic-2026)', fecha: '2026-12-10', url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026' });
  setF(4, { titulo: 'Implied ERP by month (ERPbymonth.xlsx): 4,62 % en diciembre de 2026', fecha: '2026-12' });
  setF(5, { titulo: 'Synopsys y Cadence: estadísticas y previsiones (múltiplos, márgenes, ROIC, consenso)', editor: 'Stock Analysis (S&P Global)', fecha: '2026-12-10', url: SA('stocks/snps/statistics/') });
  setF(6, { titulo: 'Nemetschek y Trimble: estadísticas y previsiones', editor: 'Stock Analysis (S&P Global)', fecha: '2026-12-11', url: SA('quote/etr/NEM/statistics/') });
  setF(7, { titulo: 'Dassault Systèmes: estadísticas y previsiones', editor: 'Stock Analysis (S&P Global)', fecha: '2026-12-01', url: SA('quote/epa/DSY/statistics/') });
  setF(8, { titulo: 'Bentley Systems, PTC, Procore y Hexagon: estadísticas y previsiones', editor: 'Stock Analysis (S&P Global)', fecha: '2026-11-17', url: SA('stocks/bsy/statistics/') });
  setF(9, { titulo: 'Tipos de cambio de referencia del euro (10-dic-2026: 1,0855 USD/EUR)', editor: 'Banco Central Europeo', fecha: '2026-12-10', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' });
  setF(19, { titulo: 'ADSK statistics: posición corta 9,36 M de acciones (4,5 % del capital), acciones en circulación, valor empresa', editor: 'Stock Analysis', fecha: '2026-12-10', url: SA('stocks/adsk/statistics/') });
  setF(20, { titulo: 'Autodesk, Inc. (ADSK): noticias y análisis (titulares sep-dic 2026: mejora de Loop Capital, resultados del 3T, conferencias de UBS y Barclays)', fecha: '2026-12-09' });
  setF(22, { titulo: 'Autodesk announces fiscal 2027 third quarter results (guía FY2027 elevada)', fecha: '2026-11-24', url: `${EDGAR}/000076939726000069/q327pressrelease.htm` });
  setF(23, { titulo: 'Autodesk (ADSK) Q3 FY2027 earnings call transcript', editor: 'roic.ai', fecha: '2026-11-24', url: 'https://www.roic.ai/quote/ADSK/transcripts/2027-year/3-quarter' });
  D.fuentes.push(
    { id: 24, titulo: 'Autodesk (ADSK) stock forecast & analyst price targets (36 analistas; consenso de ingresos y BPA non-GAAP FY2027-FY2028)', editor: 'Stock Analysis (S&P Global, TipRanks)', tipo: 'Datos de mercado', fecha: '2026-12-10', url: SA('stocks/adsk/forecast/') },
    { id: 25, titulo: 'Autodesk shares fall 3.8 % as billings growth and AI monetisation concerns overshadow earnings beat', editor: 'Finviz (Alliance News)', tipo: 'Prensa', fecha: '2026-11-25', url: 'https://finviz.com/news/427221/autodesk-shares-fall-38-as-billings-growth-and-ai-monetisation-concerns-overshadow-earnings-beat' },
    { id: 26, titulo: 'Autodesk Q3 CY2026 deep dive: AI strategy and sales reorganization shape outlook (consenso previo: ingresos 2.130 M, BPA 3,07)', editor: 'StockStory', tipo: 'Prensa', fecha: '2026-11-25', url: 'https://stockstory.org/us/stocks/nasdaq/adsk/news/earnings-call/autodesk-q3-cy2026-deep-dive-ai-strategy-and-sales-reorganization-shape-outlook' },
  );
  Object.assign(D.identificacion, {
    precio: 230.95, fecha_precio: '2026-12-10', acciones: 209.0, capitalizacion_publicada: 48040, free_float_pct: 99.7,
    max_52s: 303.79, min_52s: 185.5, volumen_medio_diario: '≈ 475 M USD/día (3 meses)', proximos_resultados: '2027-02-25',
  });
  D.consenso = {
    guidance: null,
    estimaciones: [
      { periodo: 'FY2027e', ingresos: 8370, ebitda: 3444, ebit: 3280, bpa: 12.81, dpa: 0, fuente: 'Stock Analysis, 10-dic (ingresos, EBIT y BPA non-GAAP, 30 analistas) [24]; EBITDA ajustado de MarketScreener, 18-oct [2]' },
      { periodo: 'FY2028e', ingresos: 9260, ebitda: 3856, ebit: 3661, bpa: 14.27, dpa: 0, fuente: 'Stock Analysis, 10-dic (ingresos y BPA non-GAAP) [24]; EBITDA y EBIT ajustados de MarketScreener, 18-oct [2]' },
      { periodo: 'FY2029e', ingresos: 10241, ebitda: 4355, ebit: 4193, bpa: null, dpa: 0, fuente: 'MarketScreener, 18-oct [2]' },
    ],
    recomendaciones: { n_analistas: 36, comprar: 30, mantener: 6, vender: 0, po_medio: 308.42, po_min: 215, po_max: 370 },
    revisiones: null,
    base_ebitda: 'ajustado', ajuste_ebitda_pct_ventas: 10.8,
    confianza: 'Media',
  };
  D.bolsa = {
    tipo_rentabilidad: 'total (con dividendos)',
    rentabilidades: [
      { periodo: 'En el año', accion_pct: -22.0, indice_pct: 4.0, sector_pct: -7.5 },
      { periodo: '1 año', accion_pct: -23.3, indice_pct: 3.2, sector_pct: -11.0 },
      { periodo: '3 años (anual.)', accion_pct: 0.7, indice_pct: 16.4, sector_pct: 7.1 },
      { periodo: '5 años (anual.)', accion_pct: -3.0, indice_pct: 9.8, sector_pct: 3.8 },
      { periodo: '10 años (anual.)', accion_pct: 11.0, indice_pct: 13.8, sector_pct: 16.0 },
    ],
    anual: [
      { anio: '2019', accion_pct: 42.6, indice_pct: 31.2 }, { anio: '2020', accion_pct: 66.4, indice_pct: 18.3 }, { anio: '2021', accion_pct: -7.9, indice_pct: 28.7 },
      { anio: '2022', accion_pct: -33.5, indice_pct: -18.2 }, { anio: '2023', accion_pct: 30.3, indice_pct: 26.2 }, { anio: '2024', accion_pct: 21.4, indice_pct: 24.9 }, { anio: '2025', accion_pct: 0.1, indice_pct: 17.7 },
    ],
    beta: 1.21, volatilidad_pct: 41.5, max_drawdown_pct: -42.6, posicion_corta_pct: 4.5,
    confianza: 'Alta',
  };
  // Comparables rehechos con Stock Analysis (S&P Global) a 1-11 dic: capitalización (EUR → USD a 1,0855), EV/ventas y EV/EBITDA de los últimos
  // 12 meses, PER adelantado (BPA non-GAAP del consenso), crecimiento de ingresos del consenso para los próximos 12 meses (ejercicio que cae en
  // ellos), margen EBITDA, ROIC y deuda neta / EBITDA de los últimos 12 meses, rentabilidad por caja libre. Sin EV/EBITDA NTM (no lo da gratis).
  // Fuera: PTC (cotiza anclada a la oferta de Schneider), Hexagon (escisión de Octave: perímetro y divisa mezclados en el consenso) y Procore (EBITDA del 7 %: EV/EBITDA de 116 veces).
  const usd = (x) => Math.round(x * 1.0855);
  D.comparables.empresas = [
    { nombre: 'Synopsys', ticker: 'SNPS', pais: 'US', capitalizacion: 84280, ev_ventas: 9.36, ev_ebitda_ltm: 28.3, ev_ebitda_ntm: null, per_ntm: 23.0, crecimiento_pct: 14.4, margen_ebitda_pct: 33.1, roic_pct: 2.8, dn_ebitda: 2.23, fcf_yield_pct: 3.6 },
    { nombre: 'Cadence Design Systems', ticker: 'CDNS', pais: 'US', capitalizacion: 81580, ev_ventas: 13.51, ev_ebitda_ltm: 37.3, ev_ebitda_ntm: null, per_ntm: 31.6, crecimiento_pct: 14.5, margen_ebitda_pct: 36.2, roic_pct: 21.4, dn_ebitda: 0.57, fcf_yield_pct: 2.2 },
    { nombre: 'Dassault Systèmes', ticker: 'DSY', pais: 'FR', capitalizacion: usd(29710), ev_ventas: 4.62, ev_ebitda_ltm: 15.1, ev_ebitda_ntm: null, per_ntm: 16.0, crecimiento_pct: 7.9, margen_ebitda_pct: 29.3, roic_pct: 17.0, dn_ebitda: -0.57, fcf_yield_pct: 5.7 },
    { nombre: 'Bentley Systems', ticker: 'BSY', pais: 'US', capitalizacion: 12640, ev_ventas: 8.31, ev_ebitda_ltm: 27.5, ev_ebitda_ntm: null, per_ntm: 27.5, crecimiento_pct: 8.9, margen_ebitda_pct: 30.2, roic_pct: 14.9, dn_ebitda: 2.13, fcf_yield_pct: 3.9 },
    { nombre: 'Nemetschek', ticker: 'NEM', pais: 'DE', capitalizacion: usd(5940), ev_ventas: 5.37, ev_ebitda_ltm: 18.9, ev_ebitda_ntm: null, per_ntm: 18.8, crecimiento_pct: 21.6, margen_ebitda_pct: 27.3, roic_pct: 11.1, dn_ebitda: 1.28, fcf_yield_pct: 6.9 },
    { nombre: 'Trimble', ticker: 'TRMB', pais: 'US', capitalizacion: 12200, ev_ventas: 3.51, ev_ebitda_ltm: 15.3, ev_ebitda_ntm: null, per_ntm: 13.2, crecimiento_pct: 6.4, margen_ebitda_pct: 23.0, roic_pct: 10.3, dn_ebitda: 1.49, fcf_yield_pct: 6.6 },
  ];
  D.transacciones.operaciones = D.transacciones.operaciones.map((o) => (o.objetivo === 'PTC' ? { ...o, comentario: '205 USD por acción en efectivo; 22.600 M de capital y ≈23.700 M con deuda; ventas de FY2025 de 2.739 M USD; ≈21 veces el EBITA ajustado de 2027e según la prensa [10, 11]. Pendiente de aprobación; PTC cotiza ≈13 % por debajo del precio ofrecido (capitalización de 21.390 M USD el 10-dic) [8].' } : o));
  D.huecos = [
    { seccion: 'consenso', campo: 'BPA GAAP y EBITDA de FY2028-FY2029 posteriores a los resultados del 3T', tipo: 'Complemento', intentos: '1) MarketScreener (la página de consenso da 403 a curl; WebFetch sirve la versión del 18-oct); 2) Yahoo quoteSummary (429 «Too Many Requests» al pedir la sesión, tres intentos); 3) Stock Analysis (solo FY2027-FY2028 non-GAAP gratis)', decision: 'Se usa MarketScreener del 18-oct para FY2028-FY2029 GAAP y se dice' },
    { seccion: 'comparables', campo: 'EV/EBITDA de los próximos 12 meses', tipo: 'Complemento', intentos: '1) Stock Analysis (solo LTM); 2) Yahoo quoteSummary (429); 3) MarketScreener de cada comparable (403)', decision: 'Omitido; se usa el PER adelantado' },
    { seccion: 'balance', campo: 'rating', tipo: 'Complemento', intentos: '1) 10-Q del 3T FY27 (solo «Public Debt Rating» sin nota); 2) folleto 424B2 de sept-2026 (sin nota); 3) búsqueda de acciones de Moody\'s y S&P de 2026 (sin resultado)', decision: 'Omitido' },
  ];

  // ============================================================ E. Sentimiento
  E._estado = 'Completo. Reddit da 403; se leen el RSS de Seeking Alpha (titulares de autores y noticias sep-dic), Stocktwits (30 mensajes del 26-nov al 10-dic) y la prensa de la reacción a los resultados.';
  E.fuentes = [
    { id: 1, titulo: 'Autodesk, Inc.: noticias y análisis (titulares oct-dic 2026, RSS)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-12-09', url: 'https://seekingalpha.com/api/sa/combined/ADSK.xml' },
    { id: 2, titulo: 'Stream $ADSK (30 mensajes, 26-nov a 10-dic-2026)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-12-10', url: 'https://api.stocktwits.com/api/2/streams/symbol/ADSK.json' },
    { id: 3, titulo: 'Autodesk shares fall 3.8 % as billings growth and AI monetisation concerns overshadow earnings beat', editor: 'Finviz (Alliance News)', tipo: 'Prensa', fecha: '2026-11-25', url: 'https://finviz.com/news/427221/autodesk-shares-fall-38-as-billings-growth-and-ai-monetisation-concerns-overshadow-earnings-beat' },
    { id: 4, titulo: 'Autodesk Q3 CY2026 deep dive: AI strategy and sales reorganization shape outlook', editor: 'StockStory', tipo: 'Foros y redes', fecha: '2026-11-25', url: 'https://stockstory.org/us/stocks/nasdaq/adsk/news/earnings-call/autodesk-q3-cy2026-deep-dive-ai-strategy-and-sales-reorganization-shape-outlook' },
  ];
  E.sentimiento = {
    tono: 'Dividido', tendencia: 'Estable',
    revisadas: [
      { plataforma: 'Seeking Alpha (artículos de autores)', fecha: '2026-11', n_comentarios: 6, tono: 'Dividido', resumen: 'En octubre dominan los títulos alcistas («líder con descuento y mucha caja», «el crecimiento empieza donde acaba la obra»); tras el 3T aparece uno crítico con la rentabilidad del capital y la asignación (compras caras) [1].' },
      { plataforma: 'Seeking Alpha (noticias de analistas)', fecha: '2026-11', n_comentarios: 6, tono: 'Positivo', resumen: 'Loop Capital sube a Comprar (13-nov); tras el 3T «batida menor que de costumbre», pero los analistas siguen positivos con las nuevas oportunidades [1].' },
      { plataforma: 'Stocktwits', fecha: '2026-12', n_comentarios: 30, tono: 'Dividido', resumen: 'Mucho mensaje automático sobre la caída del 3,5 % tras los resultados; debate de si la IA sustituye al software «determinista» de pago; alguno especula, sin fuente, con que Autodesk compre Procore [2].' },
      { plataforma: 'Prensa y blogs de mercado (Finviz, StockStory)', fecha: '2026-11', n_comentarios: 4, tono: 'Negativo', resumen: 'La caída tras batir previsiones se explica por billings que crecen menos que los ingresos, la caja libre sin elevar y la falta de un calendario para cobrar la IA [3, 4].' },
    ],
    temas: [
      { tema: 'Billings frente a ingresos', postura: 'Bajista', peso: 'Alto', contraste: 'Cierto: billings +12 % frente a ingresos +17 % en el 3T, por el fin del empuje del nuevo modelo de transacción y la reorganización de ventas; la RPO corriente crece un 10 %.' },
      { tema: 'Cómo y cuándo cobrará la IA', postura: 'Dividida', peso: 'Alto', contraste: 'La dirección no cobra aparte la automatización y no da calendario; es la incógnita del bajista del informe.' },
      { tema: 'Acción barata frente a su historia', postura: 'Alcista', peso: 'Medio', contraste: 'Cierto en múltiplo: 24 veces nuestro BPA de FY2028e frente a una mediana de 46,5 veces; pero el DCF con nuestro WACC no paga el precio.' },
      { tema: 'Compras caras (MaintainX) y rentabilidad del capital', postura: 'Bajista', peso: 'Bajo', contraste: 'MaintainX costó 3.540 M por un negocio de ≈135 M de ARR; el ROIC con el balance de oct-26 baja, pero sigue muy por encima del WACC.' },
    ],
    confianza: 'Media',
  };
  E.huecos = [
    { seccion: 'sentimiento', campo: 'Reddit (r/stocks, r/investing)', tipo: 'Complemento', intentos: '1) reddit.com (403); 2) old.reddit.com (403); 3) búsqueda de hilos recientes (sin acceso)', decision: 'Omitido' },
  ];
}
