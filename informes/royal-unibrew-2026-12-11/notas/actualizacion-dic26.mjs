// Actualización de las notas A-E de Royal Unibrew con el Trading Statement Q3 2026 (CA 58/2026, 11-nov-2026), las recompras
// hasta el 4-dic-2026 (CA 62/2026) y el mercado del 10-dic-2026. Se aplica sobre los objetos de construir-notas.mjs (iteración
// del 21-oct) y sustituye todo lo que cambia. Cada dato que se arrastra del 21-oct se ha vuelto a mirar en su documento.
// Millones de DKK salvo que se diga otra cosa.
import { readFileSync } from 'node:fs';
const r1 = (x) => Math.round(x * 10) / 10;
const TS = 'https://ml-eu.globenewswire.com/Resource/Download/b84dd7f6-4c62-4ecc-b319-448508ae8249';
const CA58 = 'https://www.inderes.dk/en/releases/trading-statement-q3-2026-continued-profitable-growth';
const CA62 = 'https://via.ritzau.dk/pressemeddelelse/15334776/royal-unibrew-as?publisherId=90446';
const CA51 = 'https://in.marketscreener.com/news/share-buy-back-program-ce785adddb8bf520';
const HCA = 'https://www.inderes.dk/en/analyst-comments/hca-red-flag-royal-unibrew-lowers-the-top-end-of-its-full-year-guidance-by-dkk-45m-ai';
const MS = 'https://www.marketscreener.com/news/dnb-carnegie-raises-target-price-for-royal-unibrew-to-670-danish-kroner-reiterates-buy-ce7d5edadd8df62d';

// Comparables (Yahoo quoteSummary del 10/11-dic-2026; cierre del 10-dic; tipos BCE del 10-dic: DKK 7,4740 por EUR,
// USD 1,0855, GBP 0,83418, JPY 174,98). Calculado con /tmp/rbrew-compcalc.mjs sobre notas/comparables-yahoo-raw.json:
// EV = capitalización + deuda total − caja de Yahoo; PER NTM = precio ÷ (0,7/12 × BPA 2026e + 11,3/12 × BPA 2027e).
// Carlsberg: Yahoo no da capitalización; 132,2 M de acciones (las del 21-oct) × 1.009 DKK.
const COMPS = [
  { nombre: 'Carlsberg', ticker: 'CARL-B.CO', pais: 'DK', capitalizacion: 133393, ev_ventas: 2.04, ev_ebitda_ltm: 10.0, ev_ebitda_ntm: null, per_ntm: 14.4, crecimiento_pct: 4.6, margen_ebitda_pct: 20.4, roic_pct: null, dn_ebitda: 2.7, fcf_yield_pct: 5.8 },
  { nombre: 'Heineken', ticker: 'HEIA.AS', pais: 'NL', capitalizacion: 357499, ev_ventas: 2.23, ev_ebitda_ltm: 11.9, ev_ebitda_ntm: null, per_ntm: 15.1, crecimiento_pct: 3.9, margen_ebitda_pct: 18.8, roic_pct: null, dn_ebitda: 3.2, fcf_yield_pct: 6.3 },
  { nombre: 'AB InBev', ticker: 'ABI.BR', pais: 'BE', capitalizacion: 1053757, ev_ventas: 3.4, ev_ebitda_ltm: 10.7, ev_ebitda_ntm: null, per_ntm: 16.2, crecimiento_pct: 3.1, margen_ebitda_pct: 31.7, roic_pct: null, dn_ebitda: 3.2, fcf_yield_pct: null },
  { nombre: 'Coca-Cola Europacific Partners', ticker: 'CCEP', pais: 'GB', capitalizacion: 360079, ev_ventas: 2.73, ev_ebitda_ltm: 16.5, ev_ebitda_ntm: null, per_ntm: 22.3, crecimiento_pct: 4.3, margen_ebitda_pct: 16.5, roic_pct: null, dn_ebitda: 2.9, fcf_yield_pct: 3.3 },
  { nombre: 'Olvi', ticker: 'OLVAS.HE', pais: 'FI', capitalizacion: 4318, ev_ventas: 0.87, ev_ebitda_ltm: 5.4, ev_ebitda_ntm: null, per_ntm: 8.4, crecimiento_pct: 4.5, margen_ebitda_pct: 15.9, roic_pct: null, dn_ebitda: 0.5, fcf_yield_pct: 3.3 },
  { nombre: 'Molson Coors', ticker: 'TAP', pais: 'US', capitalizacion: 48420, ev_ventas: 1.14, ev_ebitda_ltm: 5.8, ev_ebitda_ntm: null, per_ntm: 8.7, crecimiento_pct: -0.5, margen_ebitda_pct: 19.7, roic_pct: null, dn_ebitda: 2.6, fcf_yield_pct: 12.8 },
  { nombre: 'Asahi Group', ticker: '2502.T', pais: 'JP', capitalizacion: 114018, ev_ventas: 1.31, ev_ebitda_ltm: 8.6, ev_ebitda_ntm: null, per_ntm: 13.2, crecimiento_pct: 4.7, margen_ebitda_pct: 15.2, roic_pct: null, dn_ebitda: 2.8, fcf_yield_pct: 5.7 },
];

export default function actualiza({ A, B, C, D, E, bolsa }) {
  // ============================================================ A. Cuentas
  const a = A.fuentes.length; // 8
  A.fuentes.push(
    { id: a + 1, titulo: 'Trading Statement Q3 2026 (Company Announcement No 58/2026): cuenta, balance y flujos a 30-sep-2026, segmentos, guía de 2026 y calendario de 2027', editor: 'Royal Unibrew A/S (GlobeNewswire)', tipo: 'Primaria', fecha: '2026-11-11', url: TS },
    { id: a + 2, titulo: 'Share buy-back program (Company Announcement No 62/2026): 2.401.202 acciones propias de 49.300.000; 618.614 acciones por 269,0 M acumuladas en el programa', editor: 'Royal Unibrew A/S (Ritzau)', tipo: 'Primaria', fecha: '2026-12-07', url: CA62 },
    { id: a + 3, titulo: 'Share buy-back program (Company Announcement No 51/2026): 108,9 M acumulados en el programa a 25-sep-2026', editor: 'Royal Unibrew A/S (MarketScreener)', tipo: 'Primaria', fecha: '2026-09-29', url: CA51 },
  );
  const [Q3, BB, BB51] = ['A' + (a + 1), 'A' + (a + 2), 'A' + (a + 3)];

  A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 15860, ebitda: 3095, ebit: 2311, beneficio_neto: 1646, bpa: 33.8, dpa: 16.0, dpa_extraordinario: 0, fcf: 1604, participadas_en_ebitda: null, no_recurrentes_en_ebitda: null };
  A.financieros.comentario += ` En los nueve meses a septiembre de 2026 las ventas suben un 1,1 % (orgánico +0,8 %; ≈ +4 % sin los negocios de poco margen que abandona), el EBIT un 6,3 %, a 1.845 M (margen del 15,3 %, +80 pb), y el BPA un 10,2 %, a 26,9 DKK [${Q3}]. El tercer trimestre (EBIT 820 M, +5,5 %) mantuvo el ritmo, pero la empresa estrechó la guía de EBIT de 2026 a 2.325-2.380 M (antes 2.325-2.425) por Finlandia, problemas de suministro en el Benelux y más inflación de costes [${Q3}].`;
  A.trimestres.items = A.trimestres.items.filter((x) => x.periodo !== '3T24').map((x) => (x.periodo === '3T25' ? { ...x, bpa: 11.2 } : x)).concat([
    { periodo: '3T26', ingresos: 4345, crecimiento_pct: 1.0, crecimiento_organico_pct: 1.0, ebitda: 1016, margen_ebitda_pct: 23.4, bpa: 12.4, vs_consenso: 'Superior' },
  ]);
  A.trimestres.ultima_presentacion = `En el semestral (17-ago-2026) la dirección repitió la guía de 2026 (EBIT orgánico +6-10 %, 2.325-2.425 M), destacó el margen EBIT del 13,3 % (+80 pb) y avisó de inflación en energía, materias primas, consumibles y transporte [A2]. En el tercer trimestre (11-nov-2026) el discurso se endurece: el EBIT sube un 5,5 % (820 M, margen del 18,9 %) y el margen bruto un 0,5 puntos (46,3 %), pero la guía se estrecha a +6-8 % (2.325-2.380 M) por la debilidad del mercado finlandés (volumen del mercado −5 % en el trimestre por el verano frío), los problemas de la nueva línea de latas de Países Bajos y la inflación; incluye 12 M de amortización acelerada ligada a PepsiCo [${Q3}]. La empresa dice que necesitará más subidas de precio en el cuarto trimestre y en 2027 y que la confianza del consumidor puede sufrir [${Q3}]. Sobre 2029 solo dice que los planes «avanzan según lo previsto» y que explora nuevas alianzas, sin nombrar un sustituto de PepsiCo [${Q3}]. El EBIT superó lo esperado (820 M frente a 817 M) y las ventas también (4.345 frente a 4.309 M), con el margen bruto por debajo (46,3 % frente al 47,0 % esperado) [D14]. No hemos podido leer la transcripción de la conferencia del 12-nov (hueco).`;
  A.balance.liquidez = `Caja de 73 M a 30-sep-2026 y líneas de crédito comprometidas; deuda neta con intereses de 6.160 M (2,0 veces el EBITDA de 12 meses) [${Q3}]. La caja es casi nula por política: la empresa se financia con líneas bancarias e hipotecas (hipotecas 1.009 M; entidades de crédito 5.224 M, de ellas 1.068 a corto) y reparte la caja libre.`;
  A.balance.comentario = `La deuda neta subió de 3.536 M en 2021 a 6.426 M en 2023 (2,9 veces el EBITDA) por las compras de Hansa Borg y Vrumona, y bajó a 5.730 M en 2025 (2,0 veces) [A1]. A 30-sep-2026 es de 6.160 M (2,0 veces), tras pagar 818 M de recompras y 777 M de dividendo en nueve meses [${Q3}]. El objetivo es menos de 2,5 veces. El circulante comercial es negativo en la definición de la empresa (−1.076 M en 2025): los proveedores y los impuestos especiales cobrados financian existencias y clientes [A1]; en los nueve meses consumió 254 M por la estacionalidad [${Q3}]. Entre el 30-sep y el 4-dic-2026 la empresa recompró ≈ 360.000 acciones más por unos 150 M (estimación propia: 269,0 M acumulados en el programa a 4-dic menos ≈ 118 M a 30-sep) [${BB}, ${BB51}].`;
  A.balance.otros_pasivos = A.balance.otros_pasivos.replace('a 30-jun-2026 [A2]', 'a 30-jun-2026 [A2] (1.294 M y 1.966 M a 30-sep-2026 [' + Q3 + '])');
  A.flujos.comentario += ` En los nueve meses de 2026 la caja libre sube un 19,6 %, a 1.164 M (1.604 M en 12 meses), por más beneficio y menos inversión: la guía de capex baja del 7 % al 6 % de las ventas porque parte de los proyectos pasa a 2027, sin cambiar el plan total [${Q3}].`;
  A.capital.politica = A.capital.politica.replace('[A2, A8].', `[A2, A8]. El programa de 300 M terminará en diciembre: 1.000 M de recompras en 2026 frente a 550 M en 2025 [${Q3}]; a 4-dic-2026 llevaba 618.614 acciones por 269,0 M y la autocartera era de 2.401.202 acciones (4,9 %) [${BB}].`);
  A.negocio.kpis = [
    { kpi: 'Volumen (millones de hectolitros)', valor_anterior: '13,7 (9M25)', valor_actual: '14,0 (9M26)', variacion: '+1,6 % (orgánico +1,5 %)', comentario: `3T26: 5,0 (+1,4 %); 2025: 18,1 [A1, ${Q3}]` },
    { kpi: 'Margen EBIT', valor_anterior: '14,5 % (9M25)', valor_actual: '15,3 % (9M26)', variacion: '+0,8 puntos', comentario: `2025: 14,0 %; 3T26: 18,9 % (+0,8) [A1, ${Q3}]` },
    { kpi: 'Margen bruto', valor_anterior: '43,9 % (9M25)', valor_actual: '44,7 % (9M26)', variacion: '+0,8 puntos', comentario: `3T26: 46,3 % (+0,5), por debajo del 47,0 % esperado [${Q3}, D14]` },
    { kpi: 'ROIC con fondo de comercio (12 meses)', valor_anterior: '12,5 % (sep-25)', valor_actual: '13,0 % (sep-26)', variacion: '+0,5 puntos', comentario: `Medida de la empresa [${Q3}]` },
    { kpi: 'Deuda neta / EBITDA', valor_anterior: '2,1 veces (sep-25)', valor_actual: '2,0 veces (sep-26)', variacion: '−0,1', comentario: `Objetivo < 2,5 [${Q3}]` },
    { kpi: 'Peso de PepsiCo (Dinamarca, Finlandia y bálticos) en las ventas', valor_anterior: 'n. p.', valor_actual: '≈ 13 % (abr-26)', variacion: 'Sale a final de 2028', comentario: `Sin sustituto anunciado a 11-nov-2026 [A7, ${Q3}]` },
  ];
  A.huecos = A.huecos.concat([
    { seccion: 'trimestres', campo: 'Transcripción de la conferencia del 3T26 (12-nov-2026)', tipo: 'Complemento', intentos: '1) Webcast de la empresa (media-server.com, solo con registro); 2) Stock Analysis (sin la del 3T26 en su lista) y Quartr (solo un resumen automático); 3) prensa danesa e Inderes (solo el comentario del día del resultado)', decision: 'Omitido' },
  ]);

  // ============================================================ B. Sector (sin cambios de fondo: se citan los hechos del 3T26)
  const b = B.fuentes.length;
  B.fuentes.push({ id: b + 1, titulo: 'Trading Statement Q3 2026 (mercados: Finlandia con el mercado −5 % en el 3T26, Italia, Noruega, bálticos y exportación)', editor: 'Royal Unibrew A/S', tipo: 'Primaria', fecha: '2026-11-11', url: TS });
  if (B.competencia?.amenazas) B.competencia.amenazas += ` En el 3T26 la empresa dice ganar cuota en la mayoría de sus mercados, con Finlandia estable o algo mejor en un mercado que cayó más de un 5 % y el long drink (Original Long Drink) en retroceso frente a seltzers y cócteles [B${b + 1}].`;

  // ============================================================ C. Gobierno
  const c = C.fuentes.length;
  C.fuentes.push({ id: c + 1, titulo: 'Company Announcements No 55-62/2026 (recompras semanales y Trading Statement Q3; ninguna operación de directivos desde la No 45/2026)', editor: 'Royal Unibrew A/S (Ritzau, Inderes)', tipo: 'Primaria', fecha: '2026-12-07', url: CA62 });
  C.directivos.historial_guidance = C.directivos.historial_guidance.map((x) => (x.anio === '2026' ? { ...x, guia: 'EBIT orgánico +6-10 % (2.325-2.425 M); ventas planas (inicial y hasta agosto)', real: `En curso: EBIT +6,3 % en nueve meses; guía estrechada el 11-nov-2026 a +6-8 % (2.325-2.380 M), recortando el techo [C${c + 1}]`, cumplida: 'Parcial' } : x));
  C.gobierno.accionistas = C.gobierno.accionistas.map((x) => (x.nombre === 'Autocartera' ? { ...x, pct: 4.9, variacion: `2.401.202 acciones el 4-dic-2026 (2.180.245 el 16-oct) [C${c + 1}]` } : x));
  C.gobierno.alertas = C.gobierno.alertas.concat([`Sin operaciones de directivos comunicadas desde el 18-ago-2026: la numeración de los anuncios entre el 19-oct y el 7-dic (No 54 a 62) solo deja recompras semanales y el trimestral [C${c + 1}].`]);

  // ============================================================ D. Mercado y valoración
  D.identificacion = { ...D.identificacion, precio: 501.5, fecha_precio: '2026-12-10', acciones: 47.14, capitalizacion_publicada: 23520, max_52s: bolsa.identificacion.max_52s, min_52s: bolsa.identificacion.min_52s, volumen_medio_diario: '≈ 67 M DKK/día (3 meses; 148.000 acciones)', proximos_resultados: '2027-02-25' };
  D.consenso.guidance = `Guía de 2026 estrechada el 11-nov-2026: EBIT orgánico +6-8 % (antes +6-10 %), 2.325-2.380 M frente a 2.202 M en 2025; ventas algo por encima de las de 2025 (antes, parecidas); gastos financieros de unos 250 M; tipo impositivo del 22 %; capex de un 6 % de las ventas (antes 7 %; parte pasa a 2027); sin compras relevantes [A9]. Objetivo a largo plazo: EBIT orgánico +6-8 % al año, deuda < 2,5 veces el EBITDA y dividendo del 40-60 % [A1]. Con PepsiCo (21-abr-2026): EBIT en línea con el +6-8 % hasta 2028, caída de ventas y volumen en 2029, ≈ 300 M de costes de transición y EBIT de 2030 por encima del de 2028 [A7]; el 11-nov la empresa dijo que los planes hacia 2029 avanzan según lo previsto [A9]. Próximos resultados: informe anual de 2026 el 25-feb-2027 [A9].`;
  D.consenso.estimaciones = [
    { periodo: '2026e', ingresos: 15877, ebitda: null, ebit: null, bpa: 34.01, dpa: null, fuente: 'S&P Global vía Yahoo Finance (12 analistas), 11-dic-2026 [D2]' },
    { periodo: '2027e', ingresos: 16526, ebitda: null, ebit: null, bpa: 37.63, dpa: null, fuente: 'S&P Global vía Yahoo Finance (14 analistas), 11-dic-2026 [D2]' },
  ];
  D.consenso.recomendaciones = { n_analistas: 15, comprar: 5, mantener: 8, vender: 2, po_medio: 503.6, po_min: 420, po_max: 570 };
  D.consenso.revisiones = `Tras el tercer trimestre el BPA de consenso casi no se mueve: 2026e de 34,09 DKK hace 90 días a 34,01 hoy y 2027e de 37,68 a 37,63 [D2]. El objetivo medio sube de 489,27 DKK (21-oct) a 503,60 (15 analistas; 420-570) y las recomendaciones pasan de 4 comprar, 10 mantener y 1 vender a 5, 8 y 2 [D2]. Titulares de MarketScreener sin fecha de año clara citan a DNB Carnegie subiendo su objetivo a 495 y 520 DKK (comprar) y a Jyske Bank bajándolo a 460 (mantener) en noviembre [D15]; no los usamos como cifra. El primer comentario tras la publicación (HC Andersen Capital) vio el EBIT en línea, la guía rebajada por arriba y el margen bruto por debajo de lo esperado [D14]. En abril, tras PepsiCo, los bancos habían rebajado recomendación y objetivo (BNP, Deutsche Bank, Goldman, Nordea, Citi, Morgan Stanley) [D3]. Una sola fuente da estimaciones completas (S&P Global); no hay EBITDA ni 2028e gratis.`;
  D.bolsa = { ...D.bolsa, rentabilidades: bolsa.bolsa.rentabilidades, beta: bolsa.bolsa.beta, volatilidad_pct: bolsa.bolsa.volatilidad_pct, max_drawdown_pct: bolsa.bolsa.max_drawdown_pct };
  D.comparables.criterio = 'Cerveceras y embotelladores europeos y grandes cotizadas del sector, con cifras de Yahoo Finance rehechas el 11-dic-2026 (cierre del 10-dic) y convertidas a DKK con los tipos del BCE del 10-dic: Carlsberg (rival directo y nuevo embotellador de PepsiCo), Heineken (socio y rival), AB InBev, Coca-Cola Europacific Partners (refrescos en Escandinavia y Benelux), Olvi (Finlandia y bálticos), Molson Coors y Asahi. Fuera: Coca-Cola HBC (la compra de Coca-Cola Beverages Africa distorsiona el crecimiento y Yahoo mezcla peniques y libras) y Harboes (sin consenso). Valor empresa = capitalización + deuda − caja de Yahoo (sin minoritarios). PER de los próximos 12 meses = 0,7/12 del BPA de 2026e + 11,3/12 del de 2027e. Carlsberg: Yahoo no da capitalización y usamos 132,2 M de acciones [D12].';
  D.comparables.empresas = COMPS;
  const fx = D.fuentes;
  const set = (id, campos) => { const f = fx.find((x) => x.id === id); Object.assign(f, campos); };
  set(1, { fecha: '2026-12-10' });
  set(2, { fecha: '2026-12-11' });
  set(4, { fecha: '2026-12-11' });
  set(5, { titulo: 'Rendimiento de la deuda federal alemana a 10 años, diario: 3,24 % el 10-dic-2026', fecha: '2026-12-10' });
  set(6, { titulo: 'Tipos de cambio de referencia del euro del 10-dic-2026 (DKK 7,4740; USD 1,0855; GBP 0,83418; JPY 174,98)', fecha: '2026-12-10' });
  set(7, { titulo: 'Implied ERP by month (ERPbymonth.xlsx): 4,62 % en diciembre de 2026', fecha: '2026-12' });
  set(12, { fecha: '2026-12-11' });
  set(13, { titulo: 'Share buy-back program (Company Announcement No 62/2026)', fecha: '2026-12-07', url: CA62 });
  fx.push(
    { id: fx.length + 1, titulo: 'HCA Red Flag: Royal Unibrew lowers the top end of its full-year guidance by DKK 45m (primera lectura del 3T26 frente a las estimaciones; contenido generado con IA)', editor: 'HC Andersen Capital (Inderes)', tipo: 'Analistas', fecha: '2026-11-11', url: HCA },
    { id: fx.length + 2, titulo: 'Titulares de cambios de objetivo de Royal Unibrew (DNB Carnegie, Jyske Bank, SEB, Goldman Sachs, Bernstein; fechas ambiguas)', editor: 'MarketScreener (Finwire)', tipo: 'Prensa', fecha: '2026-11', url: MS },
  );
  D.huecos = D.huecos.filter((h) => h.campo !== 'posición corta').concat([
    { seccion: 'bolsa', campo: 'posición corta', tipo: 'Complemento', intentos: '1) Stock Analysis (n.d.); 2) registro de la Finanstilsynet (xlsx mensual, solo ≥ 0,5 %: no figura en octubre); 3) Inderes (página de posiciones cortas sin la empresa)', decision: 'Omitido' },
  ]);

  B.sector.drivers = (B.sector.drivers ?? []).map((x) => ({ ...x, evidencia: x.evidencia.replace('el 1S26 tuvo inflación en energía, materias primas y transporte cubierta en parte [B2]', `los nueve meses de 2026 tuvieron inflación en energía, materias primas, consumibles y transporte, cubierta en parte, y la empresa pide más subidas de precio en el 4T26 y en 2027 [B${b + 1}]`) }));
  // ============================================================ E. Sentimiento
  const e = E.fuentes.length;
  E.fuentes.push({ id: e + 1, titulo: 'HCA Red Flag (comentario de HC Andersen Capital en Inderes tras el 3T26)', editor: 'Inderes', tipo: 'Prensa', fecha: '2026-11-11', url: HCA });
  E.sentimiento.revisadas = (E.sentimiento.revisadas ?? []).concat([
    { plataforma: 'Inderes (comentario de analista y reacciones del foro)', fecha: '2026-11', n_comentarios: 1, tono: 'Negativo', resumen: `La primera lectura del 3T26 fue «negativa» por la rebaja del techo de la guía y el margen bruto, aunque el EBIT y las ventas superaron lo esperado; la acción subió un 3,8 % al día siguiente y un 11,7 % hasta el 10-dic [E${e + 1}].` },
  ]);
  E.sentimiento.tendencia = 'Mejora';
  E.sentimiento.lectura = `Desde el 21-oct la acción sube un 13,7 % (de 441,2 a 501,5 DKK) sin noticia propia más allá del trimestre y de las recompras: el mercado ha leído el 3T26 como «menos malo» de lo temido (EBIT y caja por encima, guía en el centro del consenso) [E${e + 1}]. En los foros que abren (getquin, Simply Wall St) no hay debate nuevo apreciable desde agosto; el sentimiento del particular seguía dividido entre «valor defensivo barato» y miedo a perder más licencias tras PepsiCo. No aporta una señal de euforia ni de capitulación; el riesgo es que la subida ya recoja la recuperación de múltiplo que esperábamos.`;
  E.huecos = (E.huecos ?? []).concat([
    { seccion: 'sentimiento', campo: 'Debate de foros posterior al 3T26 (nov-dic de 2026)', tipo: 'Complemento', intentos: '1) getquin (últimos mensajes de agosto); 2) Simply Wall St (actualizaciones automáticas, sin fecha útil); 3) Inderes (solo el comentario de analista; foro sin hilo de la empresa)', decision: 'Omitido' },
  ]);
  return { A, B, C, D, E };
}
