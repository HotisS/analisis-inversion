// Notas A-E de Deckers (DECK; corte 2026-12-11; iteración tras los resultados del 2T FY2027 del 22-oct-2026).
// Parte de las notas del informe del 11-oct (copiadas en previo/; sus fuentes conservan la numeración para que las citas
// antiguas sigan valiendo) y sustituye todo lo que cambia con el 10-Q del 2T27 (30-sep-2026), el comunicado del 22-oct,
// la conferencia, el consenso y los comparables de Yahoo del 10-dic, el bono y la prima de diciembre, EDGAR y los foros.
// Cada dato de las notas viejas que entra en el cálculo se ha vuelto a comprobar: las cuentas anuales contra el XBRL de
// la SEC (cuentas-xbrl.json; solo difieren BPA y acciones de FY2017-FY2022, que el informe tiene reexpresados por el
// desdoblamiento 6x1 de sep-2024). Ejecutar: node informes/deckers-2026-12-11/notas/construir-notas.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tabla } from './comps-tabla.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const lee = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const guarda = (letra, obj) => fs.writeFileSync(path.join(dir, `${letra}.json`), JSON.stringify(obj, null, 2) + '\n', 'utf8');
const [A, B, C, D, E] = ['A', 'B', 'C', 'D', 'E'].map((l) => lee(`previo/${l}.json`));
const bolsa = lee('bolsa.json');
const EDGAR = 'https://www.sec.gov/Archives/edgar/data/910521';
const U = {
  q10: `${EDGAR}/000162828026068116/deck-20260930.htm`,
  pr: `${EDGAR}/000091052126000028/deckex991pressrelease-9302.htm`,
  k8: `${EDGAR}/000091052126000028/deck-20261020.htm`,
  tr: 'https://www.earningswhispers.com/transcript/DECK/Q22027',
  g13: `${EDGAR}/000116755726000274/xslSCHEDULE_13G_X02/primary_doc.xml`,
  f4: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000910521&type=4&dateb=&owner=include&count=40',
  yh: 'https://query2.finance.yahoo.com/v10/finance/quoteSummary/DECK',
  mb: 'https://www.marketbeat.com/stocks/NYSE/DECK/forecast/',
  ust: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve',
  erp: 'https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPbymonth.xlsx',
  bce: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml',
  ss: 'https://www.financialcontent.com/article/stockstory-2026-10-23-why-deckers-deck-shares-are-falling-today',
  stn: 'https://stocktwits.com/news-articles/markets/equity/deck-stock-tumbles-overnight-hoka-maker-sees-measured-growth-over-next-2-quarters-as-consumers-seek-discounts/cZxUCWgRBD8',
  tre: 'https://www.trefis.com/stock/deck/articles/632311/deckers-outdoor-stock-slides-13-over-7-straight-down-days/2026-12-09',
  sa: 'https://seekingalpha.com/api/sa/combined/DECK.xml',
  st: 'https://api.stocktwits.com/api/2/streams/symbol/DECK.json',
  yc: 'https://query1.finance.yahoo.com/v8/finance/chart/DECK?range=3mo&interval=1d',
};
const nueva = (nota, f) => { const id = nota.fuentes.length + 1; nota.fuentes.push({ id, ...f }); return id; };

// ================================================================ A. Cuentas
const aQ = nueva(A, { titulo: 'Deckers Outdoor Corporation, Form 10-Q del trimestre cerrado el 30-sep-2026 (2T FY2027): cuenta, balance, flujos de seis meses, segmentos por marca, devoluciones de aranceles IEEPA, demandas, recompras y acciones a 8-oct-2026', editor: 'Deckers Outdoor Corporation (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.q10 });
const aP = nueva(A, { titulo: 'Deckers Brands Reports Second Quarter Fiscal Year 2027 Financial Results (8-K, anexo 99.1): resultados del 2T27 y guía de FY2027 revisada', editor: 'Deckers Outdoor Corporation (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-22', url: U.pr });
const aT = nueva(A, { titulo: 'Deckers Outdoor (DECK) Q2 2027 Earnings Call Transcript (22-oct-2026)', editor: 'Earnings Whispers', tipo: 'Primaria', fecha: '2026-10-22', url: U.tr });

A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 5577.0, ebitda: 1388.5, ebit: 1315.9, beneficio_neto: 1059.8, bpa: 7.54, dpa: 0, dpa_extraordinario: 0, fcf: 1052.6, participadas_en_ebitda: null, no_recurrentes_en_ebitda: -46.0 };
A.financieros.comentario = A.financieros.comentario + ` En los seis meses a sep-2026 las ventas crecen un 4,4 % (2.500 M) y el resultado operativo un 10,8 % (545 M), con 46,0 M de devoluciones de aranceles IEEPA restados del coste de ventas en el 2T27: sin ellas, el margen operativo del semestre sería del 20,0 % frente al 20,5 % [${aQ}].`;
A.financieros.ajustes = A.financieros.ajustes + ` LTM a sep-2026 (estimación propia: FY2026 + 1S27 − 1S26): ventas 5.577 M, EBIT 1.316 M, EBITDA 1.388 M y beneficio 1.060 M; BPA de 7,54 USD como suma de los cuatro últimos trimestres (3,33 + 0,96 + 0,94 + 2,31) [${aQ}, 6, 5, 2]. Las devoluciones de aranceles IEEPA del 2T27 (46,0 M de coste de ventas y 3,0 M de intereses) no son recurrentes: van como no recurrentes negativos (−46,0 M) en el EBITDA LTM [${aQ}]. La guía de FY2027 incluye 87,9 M de devoluciones y 4,7 M de intereses cobrados hasta el 8-oct (≈ 0,52 USD por acción) y ninguna más [${aP}].`;
A.trimestres.items = A.trimestres.items.filter((x) => x.periodo !== '2T25').concat([
  { periodo: '2T27', ingresos: 1480.554, crecimiento_pct: 3.5, crecimiento_organico_pct: 2.8, ebitda: 407.779, margen_ebitda_pct: 27.5, bpa: 2.31, vs_consenso: 'Superior' },
]);
A.trimestres.ultima_presentacion = `2T27 (jul-sep 2026, publicado el 22-oct): ventas de 1.481 M (+3,5 %; +2,8 % a divisa constante), por debajo de los ≈ 1.500-1.510 M que esperaba el consenso, y BPA de 2,31 USD frente a 1,79 [${aP}, ${aT}]. HOKA +6,8 % (677 M; mayorista +9 %, directa +4 %), UGG +3,5 % (786 M; mayorista +7 %, directa −8 %), EE. UU. −0,4 % y exterior +9,0 %; ventas comparables de la venta directa −6,4 % y unidades −0,9 % [${aP}, ${aQ}]. El margen bruto sube al 60,5 % (56,2 %): 310 pb son devoluciones de aranceles y 120 pb, venta a precio completo y mezcla [${aT}]. La dirección recortó las ventas de FY2027 de 5.860-5.910 M a 5.700-5.725 M (HOKA de «un dígito alto a dos dígitos bajos» a «un dígito alto»; UGG de «un dígito medio» a «un dígito bajo») por un consumidor «cada vez más presionado» y un mercado estadounidense muy promocional, y subió el BPA a 7,80-7,95 USD con ≈ 0,52 USD de devoluciones [${aP}, ${aT}]. Dijo que no cambiará valor de marca por ventas a corto plazo ni entrará en «una carrera hacia abajo» en precios. Para el 3T27 guía ventas con crecimiento de un dígito bajo (HOKA un dígito bajo a medio) y BPA de 3,52-3,60 USD [${aT}]. Lo que no contestó: si el marco a varios años (ventas +un dígito alto hasta FY2030) sigue en pie para FY2028 («la visión sigue en gran parte intacta»), cuándo se limpian las promociones de EE. UU. («no tengo una bola de cristal»), si se frena la venta a mayoristas de UGG y las hipótesis de Navidad [${aT}]. 1T27 (23-jul): ventas +5,7 %, HOKA +7,7 % y BPA de 0,94 USD; el discurso ya era prudente con el consumidor europeo [19].`;
A.trimestres.confianza = 'Alta';
A.negocio.kpis = [
  ...A.negocio.kpis.filter((k) => !/comparables DTC|Unidades/.test(k.kpi)),
  { kpi: 'Ventas comparables DTC (trimestre, divisa constante)', valor_anterior: '+4,6 % (FY2026)', valor_actual: '−6,4 % (2T27)', variacion: 'empeora', comentario: `13 semanas al 27-sep-2026; la directa cae un 1,8 % con más tiendas [${aQ}]` },
  { kpi: 'Unidades vendidas (miles, trimestre)', valor_anterior: '22.700 (2T26)', valor_actual: '22.500 (2T27)', variacion: '−0,9 %', comentario: `Incluye las marcas retiradas en FY2026 (Koolaburra) [${aQ}]` },
  { kpi: 'HOKA y UGG en el 2T27 (M USD)', valor_anterior: 'HOKA 634,1; UGG 759,6 (2T26)', valor_actual: 'HOKA 677,2; UGG 786,4', variacion: '+6,8 % / +3,5 %', comentario: `Guía de FY2027: HOKA +un dígito alto, UGG +un dígito bajo [${aP}]` },
];
A.balance.otros_pasivos = A.balance.otros_pasivos.replace('Posible activo contingente no reconocido: devolución de unos 120 M de aranceles IEEPA pagados [2].', `Aranceles IEEPA: de ≈ 119 M pagados, 87,9 M cobrados hasta el 8-oct-2026 y ≈ 13 M en estudio; dos demandas colectivas de consumidores reclaman parte [${aQ}]. Arrendamientos operativos de 539,5 M a 30-sep-2026 [${aQ}].`);
A.balance.liquidez = `Caja de 1.209,7 M a 30-sep-2026 (1.907,2 M a 31-mar-2026, tras 637,5 M de recompras en el semestre) y ninguna deuda dispuesta; línea de crédito de 500 M ampliada y alargada hasta el 27-ago-2031 [${aQ}].`;
A.balance.comentario = A.balance.comentario.replace('Posible activo contingente', 'Activo contingente') + ` A 30-sep-2026 las existencias son de 860,8 M (+3 % interanual, con ventas +3,5 %) y las cuentas a cobrar de 675,2 M, por la campaña de UGG [${aQ}].`;
A.flujos.comentario = A.flujos.comentario + ` En el 1S27 el flujo operativo es de −9,3 M (44,2 M en el 1S26) por la campaña de UGG (existencias +374 M y cuentas a cobrar +367 M), como cada año; el capex baja a 37,2 M y las recompras suben a 637,5 M [${aQ}].`;
A.calidad.comentario = A.calidad.comentario + ` En el 2T27 la empresa empezó a cobrar los aranceles IEEPA: 46,0 M netos de lo compartido con los fabricantes (y 3,0 M de intereses) dentro del coste de ventas, y 87,9 M en total hasta el 8-oct; los registra cuando los cobra (contingencia de ganancia), sin reconocer nada de los 13 M que aún estudia reclamar [${aQ}]. Inflan el margen de FY2027 en ≈ 150 pb y no se repiten.`;
A.calidad.senales = [...(A.calidad.senales ?? []).filter((x) => !/IEEPA/.test(x.senal)), { senal: 'Devoluciones de aranceles IEEPA dentro del coste de ventas', nivel: 'Media', comentario: `De ≈ 119 M brutos pagados, reclamó ≈ 106 M y cobró 46,0 M netos en el 2T27 (87,9 M hasta el 8-oct, tras compartir parte con los fabricantes); se registran al cobrarse. Suben el margen bruto del 2T27 en 310 pb y el BPA de FY2027 en ≈ 0,52 USD; no son recurrentes [${aQ}, ${aP}].` }];
A.capital.politica = `Deckers no ha declarado ni pagado nunca un dividendo en efectivo [1]. Devuelve caja con recompras en mercado abierto: 1.075 M USD en FY2026 (10,5 millones de acciones a 102,43 USD de media) [1]. El consejo amplió la autorización en 2.250 M USD el 21-may-2025 y en 3.500 M USD el 20-may-2026 [1, 2]. La dirección dice que usará la caja para hacer crecer el negocio con rentabilidad, invertir (capex de 145-155 M USD previsto para FY2027) y recomprar acciones [1, 20]. No tiene deuda financiera: a 30-sep-2026 tenía 1.209,7 M USD de caja y una línea de crédito sin usar de 500 M USD hasta ago-2031 [${aQ}].` + ` En el 1S27 recompró 6,5 M de acciones por 637,5 M (98,77 USD de media; 3,2 M a 93,65 USD en el 2T27) y le quedan 4.400 M de autorización; la guía de FY2027 supone recompras por 1.000 M [${aP}].`;
A.capital.comentario = A.capital.comentario + ` Con el 1S27 la pauta se repite: 637,5 M recomprados a 98,77 USD de media, un 32 % por encima de los 74,63 USD de hoy [${aP}].`;
A.huecos = [...(A.huecos ?? []), { seccion: 'trimestres', campo: 'Consenso previo de ventas del 2T27 (cifra exacta)', tipo: 'Complemento', intentos: '1) Comunicado y 10-Q (no lo publican); 2) StockStory: 1.510 M; 3) Stocktwits/Fiscal.ai: 1.500 M', decision: 'Se citan las dos cifras de prensa, sin elegir' }];
A._estado = 'completo';

// ================================================================ B. Sector (sin cambios de fondo: se añade lo del 2T27)
const bQ = nueva(B, { titulo: 'Deckers Outdoor Corporation, Form 10-Q del 2T FY2027 (competencia, promociones en EE. UU., aranceles)', editor: 'Deckers Outdoor Corporation (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.q10 });
const bT = nueva(B, { titulo: 'Deckers Outdoor (DECK) Q2 2027 Earnings Call Transcript (22-oct-2026)', editor: 'Earnings Whispers', tipo: 'Primaria', fecha: '2026-10-22', url: U.tr });
B.historia.hitos = [...B.historia.hitos, { anio: '2026 (oct)', hito: `Recorte de la guía de ventas de FY2027 a 5.700-5.725 M (+4,2-4,6 %) por un consumidor más débil y un mercado estadounidense muy promocional; HOKA pasa a crecer a un dígito alto [${bT}].` }];
B.competencia.amenazas = B.competencia.amenazas + ` En el 2T27 la dirección dijo que HOKA gana cuota por encima de 120 USD y la pierde por debajo, y que la venta directa de HOKA en EE. UU. sufre porque el consumidor busca promociones en los multimarca [${bT}, ${bQ}].`;
B._estado = 'completo';

// ================================================================ C. Equipo y gobierno
const c8 = nueva(C, { titulo: 'Deckers Outdoor Corporation, Form 8-K de 22-oct-2026 (Item 5.02): Rati Sahi Levesque sustituye a Lauri Shanahan en el consejo desde el 1-dic-2026', editor: 'Deckers Outdoor Corporation (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-22', url: U.k8 });
const cF = nueva(C, { titulo: 'SEC EDGAR, Form 3 y Form 4 de Deckers presentados entre dic-2025 y dic-2026 (herramienta form4.mjs): ventas de 1,05 M USD, todas el 13-feb-2026; desde entonces solo concesiones a consejeros (código A, 18-nov-2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-12-11', url: U.f4 });
const cG = nueva(C, { titulo: 'Schedule 13G de AQR Capital Management sobre Deckers (6,09 % a 30-sep-2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-13', url: U.g13 });
const cP = nueva(C, { titulo: 'Deckers Brands Reports Second Quarter Fiscal Year 2027 Financial Results (guía de FY2027 revisada)', editor: 'Deckers Outdoor Corporation (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-22', url: U.pr });
const g = C.gobierno;
g.consejo = g.consejo.filter((x) => !/Shanahan/.test(x.nombre)).concat([{ nombre: 'Rati Sahi Levesque', cargo: 'Consejera', tipo: 'Independiente', desde: '2026', comisiones: 'Auditoría y Riesgos' }]);
g.consejo = g.consejo.map((x) => (/Grismer/.test(x.nombre) ? { ...x, comisiones: `${x.comisiones ?? ''}${x.comisiones ? '; ' : ''}Responsabilidad Corporativa, Sostenibilidad y Gobierno (desde dic-2026)` } : x));
g.insiders = (g.insiders ?? []).filter((x) => x.fecha >= '2025-12-11');
g.insiders_sin_operaciones = false;
g.cambios_cupula_24m = 0;
g.accionistas = [...g.accionistas.filter((x) => !/Consejeros/.test(x.nombre)), { nombre: 'AQR Capital Management', pct: 6.09, tipo: 'Gestora de fondos (cuantitativa)', variacion: `13G nuevo con 8,29 M de acciones a 30-sep-2026 [${cG}].` }, ...g.accionistas.filter((x) => /Consejeros/.test(x.nombre))];
g.alertas = [
  ...g.alertas.filter((x) => !/Ninguna compra/.test(x)),
  `Lauri Shanahan, la consejera con más votos en contra en 2026 (14 %), deja el consejo el 1-dic-2026; entra Rati Sahi Levesque (comisión de auditoría). El 8-K dice que no hay desacuerdo [${c8}].`,
  `Ninguna compra de consejeros ni directivos en el mercado en los 12 meses anteriores al corte; las únicas ventas, por 1,05 M USD, son del 13-feb-2026. El 10-Q del 2T27 no recoge planes 10b5-1 nuevos [${cF}].`,
];
C.directivos.historial_guidance = C.directivos.historial_guidance.map((h) => (h.anio === 'FY2027' ? { ...h, real: `En curso. En julio de 2026 mantuvo las ventas y subió el BPA a 7,35-7,50 USD; el 22-oct recortó las ventas a 5.700-5.725 M (−3 % en el punto medio) y subió el BPA a 7,80-7,95 USD con ≈ 0,52 USD de devoluciones de aranceles (≈ 7,28-7,43 USD sin ellas) [${cP}].`, cumplida: 'Parcial' } : h));
C.directivos.comentario = C.directivos.comentario + ` En FY2027 la dirección ha tenido que recortar la guía de ventas por primera vez desde que la recuperó en 2025, aunque mantiene el BPA subyacente [${cP}].`;
C._estado = 'completo';

// ================================================================ D. Mercado y valoración
const dY = nueva(D, { titulo: 'Yahoo Finance quoteSummary de Deckers y de 8 comparables (precio, capitalización, deuda, caja, EBITDA y ventas de 12 meses, estimaciones de BPA y ventas de los dos próximos ejercicios con su tendencia a 90 días, recomendaciones y cambios de objetivo)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: U.yh });
const dM = nueva(D, { titulo: 'Deckers Outdoor (DECK) Stock Forecast & Price Target: cambios de recomendación y objetivo oct-dic 2026', editor: 'MarketBeat', tipo: 'Datos de mercado', fecha: '2026-12-11', url: U.mb });
const dB = nueva(D, { titulo: 'Daily Treasury Par Yield Curve Rates 2026 (10 años: 4,93 % el 10-dic-2026)', editor: 'U.S. Department of the Treasury', tipo: 'Primaria', fecha: '2026-12-10', url: U.ust });
const dE = nueva(D, { titulo: 'Implied ERP by month (ERPbymonth.xlsx): diciembre de 2026, 4,62 % (T12m with sustainable payout)', editor: 'Aswath Damodaran, NYU Stern', tipo: 'Datos de mercado', fecha: '2026-12-01', url: U.erp });
const dX = nueva(D, { titulo: 'Tipos de cambio de referencia del euro (USD 1,0855; JPY 174,98; CHF 0,9324)', editor: 'Banco Central Europeo', tipo: 'Primaria', fecha: '2026-12-10', url: U.bce });
const dQ = nueva(D, { titulo: 'Deckers Outdoor Corporation, Form 10-Q del 2T FY2027 (balance a 30-sep-2026, acciones en circulación, recompras)', editor: 'Deckers Outdoor Corporation (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.q10 });
const dP = nueva(D, { titulo: 'Deckers Brands Reports Second Quarter Fiscal Year 2027 Financial Results (guía de FY2027 revisada)', editor: 'Deckers Outdoor Corporation (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-22', url: U.pr });
const dS = nueva(D, { titulo: 'Why Deckers (DECK) Shares Are Falling Today (ventas del 2T27 frente al consenso de 1.510 M; guía un 2,8 % bajo el consenso)', editor: 'StockStory (FinancialContent)', tipo: 'Prensa', fecha: '2026-10-23', url: U.ss });
const dK = nueva(D, { titulo: 'Yahoo Finance, históricos diarios de DECK, SPY y XLY (bolsa.mjs y movimiento.mjs) y de NKE, ONON, CROX y BIRK para comparar las caídas diarias', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: U.yc });
const dR = nueva(D, { titulo: 'Deckers Outdoor Stock Slides 13% Over 7 Straight Down Days', editor: 'Trefis', tipo: 'Prensa', fecha: '2026-12-09', url: U.tre });
const dT = nueva(D, { titulo: 'Seeking Alpha, titulares de noticias y análisis de DECK (RSS): previsión de FY2027, cambios de recomendación, Michael Burry (posición nueva en oct-2026 y lista de candidatas a ventas por pérdidas fiscales)', editor: 'Seeking Alpha', tipo: 'Prensa', fecha: '2026-11-27', url: U.sa });

const tb = tabla();
const dk = tb.find((x) => x.simbolo === 'DECK');
const id = D.identificacion;
Object.assign(id, {
  precio: bolsa.identificacion.precio, fecha_precio: bolsa.identificacion.fecha_precio,
  acciones: 133.92, capitalizacion_publicada: dk.capitalizacion, free_float_pct: 99.2,
  max_52s: bolsa.identificacion.max_52s, min_52s: bolsa.identificacion.min_52s,
  volumen_medio_diario: '≈ 311 M USD/día (3,79 M de acciones; 3 meses)', proximos_resultados: '2027-01-28',
});
id.extra = [
  `Precio: cierre del jueves 10-dic-2026, 74,63 USD (la sesión del 11-dic no había abierto a la hora del corte); máximo de 52 semanas de 122,29 USD (20-feb-2026) y mínimo de 74,13 USD (10-dic-2026, intradía) [${dK}].`,
  `Acciones: 133,667 M en circulación a 30-sep-2026 más 0,256 M de efecto dilutivo de los planes en acciones (135,300 M diluidas frente a 135,044 M básicas en el 2T27) = 133,92 M, de la misma fecha que la caja del puente; a 8-oct-2026 había 133,480 M [${dQ}].`,
  `Capitalización de Yahoo: 9.962 M USD con 133,48 M de acciones; insiders 0,76 % (flotante ≈ 99,2 %); posición corta de 10,85 M de acciones, el 8,1 % del capital y el 9,2 % del flotante [${dY}].`,
  `Próximos resultados (3T27, oct-dic 2026): 28-ene-2027 según Yahoo (fecha estimada; la empresa no la ha anunciado) [${dY}].`,
  ...((id.extra ?? []).filter((x) => /ISIN|GICS|Fundada/.test(x))),
];

D.consenso.guidance = `El 22-oct-2026, con el 2T27, Deckers recortó las ventas de FY2027 (a 31-mar-2027) de 5.860-5.910 M a 5.700-5.725 M USD (+4,2-4,6 %): HOKA crecerá «un dígito alto» (antes «un dígito alto a dos dígitos bajos») y UGG «un dígito bajo» (antes «un dígito medio») [${dP}]. Subió el BPA diluido de 7,35-7,50 a 7,80-7,95 USD, con ≈ 0,52 USD de devoluciones de aranceles IEEPA ya cobradas (87,9 M y 4,7 M de intereses hasta el 8-oct): sin ellas, 7,28-7,43 USD, un 1 % por debajo de la guía de julio [${dP}]. Margen bruto ≈ 58,5 % (≈ 57 % sin devoluciones), gastos generales ≈ 35,5 % de las ventas, margen operativo ≈ 23 % («algo mejor que el 21,5 %» sin devoluciones), tipo del 23 % y recompras por 1.000 M [${dP}]. Para el 3T27: ventas +un dígito bajo y BPA de 3,52-3,60 USD. El marco a varios años de mayo (ventas +un dígito alto hasta FY2030) no se ha retirado, pero la dirección no lo confirmó para FY2028 [${dP}].`;
D.consenso.estimaciones = [
  { periodo: 'FY2027e', ingresos: 5703, ebitda: 1386, ebit: 1312, bpa: 7.85, dpa: 0, fuente: `Yahoo Finance, 26 analistas (ventas) y 23 (BPA), 10-dic-2026 [${dY}]; EBITDA y EBIT: estimación propia con la guía de margen operativo (≈ 23 %) y una amortización del 1,3 % [${dP}]` },
  { periodo: 'FY2028e', ingresos: 6026, ebitda: 1386, ebit: 1296, bpa: 8.11, dpa: 0, fuente: `Yahoo Finance, 26 analistas (ventas) y 23 (BPA), 10-dic-2026 [${dY}]; EBITDA y EBIT: estimación propia con el margen operativo subyacente de FY2027 (21,5 %) y una amortización del 1,5 %` },
];
D.consenso.recomendaciones = { n_analistas: 29, comprar: 12, mantener: 13, vender: 4, po_medio: 96.33, po_min: 70, po_max: 137 };
D.consenso.revisiones = `En los 90 días a 10-dic-2026 el BPA de consenso de FY2027 sube de 7,51 a 7,85 USD (+4,5 %) por las devoluciones de aranceles, y el de FY2028 baja de 8,35 a 8,11 USD (−2,9 %): 16 revisiones a la baja y 1 al alza en 30 días [${dY}]. Las ventas de FY2027 quedan en 5.703 M (5.881 M en MarketScreener en octubre) [5, ${dY}]. Tras los resultados, 15 de 20 casas recortaron su objetivo (Barclays 133 → 100, Needham 125 → 96, Stifel 133 → 113, Wells Fargo 85 → 70) y Piper Sandler bajó a infraponderar (100 → 75); Cantor empezó en neutral (89) en noviembre [${dM}, ${dY}]. Objetivo medio de 96,33 USD (Yahoo, 23 analistas) y 98,77 USD (MarketBeat); recomendación media «mantener» (2,59 sobre 5) [${dY}, ${dM}]. No hay estimación gratuita de FY2029 ni de EBITDA.`;
D.consenso.base_ebitda = 'NIIF';
D.consenso.ajuste_ebitda_pct_ventas = null;
D.consenso.confianza = 'Media';

D.bolsa = {
  ...D.bolsa,
  tipo_rentabilidad: bolsa.bolsa.tipo_rentabilidad,
  rentabilidades: bolsa.bolsa.rentabilidades,
  anual: bolsa.bolsa.anual,
  beta: bolsa.bolsa.beta,
  volatilidad_pct: bolsa.bolsa.volatilidad_pct,
  max_drawdown_pct: bolsa.bolsa.max_drawdown_pct,
  posicion_corta_pct: 9.2,
  comentario: `Deckers cae un 28,0 % en 2026 (total) frente al +4,0 % del S&P 500 y el −3,6 % del consumo discrecional, tras un −49 % en 2025; a 3 años pierde un 13,7 % anual frente al +16,4 % del índice [${dK}]. La caída máxima desde el pico de enero de 2025 es del 66,6 %. Desde el informe del 11-oct (82,89 USD) baja otro 10 %: −4,9 % el 23-oct por el recorte de la guía de ventas, −5,6 % el 19-nov con todo el sector (Nike −5,5 %, On −5,0 %) y siete sesiones seguidas a la baja a primeros de diciembre (−12,9 %), sin noticia propia, en plena temporada de ventas por pérdidas fiscales [${dS}, ${dR}, ${dK}]. La beta mensual a 5 años es de 1,16 (ajustada 1,11; semanal a 2 años 1,26) y la volatilidad del 42,1 % [${dK}]. La posición corta es del 9,2 % del flotante [${dY}].`,
  extra: undefined,
};
delete D.bolsa.extra;

D.multiplos_historicos.serie = bolsa.cierres_ejercicio.filter((c) => c.anio >= 'FY2017').map((c) => ({ anio: c.anio, precio_cierre: c.precio_cierre, ev_ebitda_ntm: null, per_ntm: null, excluir: false }));

D.comparables.empresas = tb.filter((x) => x.simbolo !== 'DECK').map((x) => ({
  nombre: x.nombre, ticker: x.simbolo, pais: x.pais, capitalizacion: x.capitalizacion, ev_ventas: x.ev_ventas, ev_ebitda_ltm: x.ev_ebitda_ltm, ev_ebitda_ntm: x.ev_ebitda_ntm,
  per_ntm: x.per_ntm, crecimiento_pct: x.crecimiento_pct, margen_ebitda_pct: x.margen_ebitda_pct, roic_pct: null, dn_ebitda: x.dn_ebitda, fcf_yield_pct: x.fcf_yield_pct,
}));
D.comparables.confianza = 'Media';

D.dcf = { ...D.dcf, wacc: { ...D.dcf.wacc, tasa_libre_pct: 4.93, beta: 1.11 }, extra: [
  `Tasa libre: Tesoro de EE. UU. a 10 años del 10-dic-2026, 4,93 % (curva diaria del Tesoro) [${dB}].`,
  `Beta: ajustada (Blume) mensual a 5 años frente al SPY, 1,11; sin ajustar 1,16; semanal a 2 años 1,26 y a 5 años 1,03 [${dK}]. Damodaran (calzado, corregida por caja): 1,00 [14].`,
  `Prima implícita de Damodaran de diciembre de 2026: 4,62 % [${dE}].`,
  `Deuda: ninguna dispuesta a 30-sep-2026; línea de 500 M hasta ago-2031 [${dQ}].`,
] };
D.valoracion = { ...D.valoracion, puente: { fecha: '2026-09-30', deuda_financiera: 0, arrendamientos: 0, caja: 1209.7, minoritarios: 0, pensiones: 0, asociadas: 0, otros_ajustes: 0 },
  referencia_mercado: { mercado: 'S&P 500 (prima implícita de Damodaran, T12m con payout sostenible)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: `Damodaran, ERPbymonth.xlsx, fila de diciembre de 2026 [${dE}]` },
  extra: [
    `Caja a 30-sep-2026: 1.209,7 M USD, estacionalmente baja (existencias y cuentas a cobrar de la campaña de UGG); sin deuda financiera [${dQ}].`,
    `Arrendamientos operativos de 539,5 M (80,2 M a corto y 459,3 M a largo) fuera del puente: su gasto está en el EBITDA (US GAAP) [${dQ}].`,
    `Sin otros ajustes: las acciones (133,92 M) son las del 30-sep, la misma fecha que la caja. Las devoluciones de aranceles cobradas del 1 al 8 de octubre (≈ 42 M antes de impuestos) no se suman: van en el FY2027e de la proyección [${dQ}].`,
  ] };
D.huecos = [...(D.huecos ?? []).filter((h) => !/estimaciones/.test(h.campo ?? '')), { seccion: 'consenso', campo: 'Estimaciones de FY2029e y de EBITDA y EBIT de consenso', tipo: 'Complemento', intentos: '1) Yahoo quoteSummary (solo BPA y ventas de FY2027-FY2028); 2) MarketScreener (WebFetch devuelve otra empresa); 3) Stock Analysis (FY2028-FY2029 de pago; copia del 23-oct)', decision: 'FY2029e omitido; EBITDA y EBIT de FY2027e-FY2028e calculados con la guía y marcados como estimación propia' }];
D._estado = 'completo';

// Contexto (regla 13): se escribe en propio (bolsa.contexto) con las cifras de movimiento.mjs.

// ================================================================ E. Sentimiento
const e1 = nueva(E, { titulo: 'Stocktwits, flujo de mensajes de $DECK (30 mensajes del 8 al 11-dic-2026)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-12-11', url: U.st });
const e2 = nueva(E, { titulo: 'Seeking Alpha, análisis de lectores y autores sobre DECK (RSS, 22-oct a 27-nov-2026: «Time To Dip A Toe In», «Sharp DTC Slowdown Offset By Cheap Price (Downgrade)», «Refusing To Discount… Priced For Worse», «HOKA\'s Recovery… 10x Valuation»)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-11-27', url: U.sa });
const e3 = nueva(E, { titulo: 'DECK Stock Tumbles Overnight: HOKA Maker Sees «Measured Growth» Over Next 2 Quarters (con el sentimiento de Stocktwits tras los resultados)', editor: 'Stocktwits News', tipo: 'Foros y redes', fecha: '2026-10-22', url: U.stn });
E.sentimiento.tono = 'Dividido';
E.sentimiento.tendencia = 'Empeora';
E.sentimiento.revisadas = [
  { plataforma: 'Stocktwits', fecha: '2026-12', n_comentarios: 30, tono: 'Dividido', resumen: `Ocho mensajes alcistas y uno bajista entre los que marcan postura; se habla de «comprar un cuchillo que cae», de ventas por pérdidas fiscales y de la salida de Lululemon del calzado como algo que apenas mueve a HOKA [${e1}].` },
  { plataforma: 'Seeking Alpha (autores y comentarios)', fecha: '2026-11', n_comentarios: 6, tono: 'Positivo', resumen: `Cinco de seis análisis desde los resultados ven la acción barata (≈ 10 veces el beneficio) y uno la rebaja por el frenazo de la venta directa [${e2}].` },
  { plataforma: 'Stocktwits News (resultados del 2T27)', fecha: '2026-10', n_comentarios: 1, tono: 'Dividido', resumen: `Tras la caída nocturna del 6 %, el sentimiento de los particulares pasó de bajista a alcista [${e3}].` },
  ...E.sentimiento.revisadas.slice(0, 2),
];
E.sentimiento.temas = [
  { tema: 'Valoración en mínimos: ≈ 9-10 veces el beneficio', postura: 'Alcista', peso: 'Alto', contraste: `Los datos lo confirman: 74,63 USD son 9,3 veces el BPA de consenso de los próximos 12 meses, con caja neta y un flujo libre del 8,2 % sobre la capitalización. Pero el BPA de FY2027 lleva 0,52 USD de devoluciones de aranceles que no se repiten.` },
  { tema: 'Frenazo de la venta directa y promociones en EE. UU.', postura: 'Bajista', peso: 'Alto', contraste: `Tienen razón: ventas comparables directas −6,4 % y EE. UU. −0,4 % en el 2T27; la dirección habla de «carrera hacia abajo» en precios en calzado deportivo.` },
  { tema: 'Ventas por pérdidas fiscales y «cuchillo que cae»', postura: 'Dividida', peso: 'Medio', contraste: `La caída de diciembre (siete sesiones, −12,9 %) no tiene noticia propia; coincide con la temporada fiscal en EE. UU. y con la debilidad del sector.` },
  { tema: 'Recompras como soporte', postura: 'Alcista', peso: 'Medio', contraste: `637,5 M en el 1S27 a 98,77 USD de media y 1.000 M previstos en el año: un 10 % de la capitalización actual.` },
];
E.sentimiento.lectura = `El sentimiento de los particulares es más optimista que el de los analistas (recomendación media «mantener» y 15 recortes de objetivo tras los resultados) y más que el precio, que marca mínimos de 52 semanas. No hay euforia: hay quien compra «el cuchillo que cae» y quien vende por motivos fiscales. Los foros recogen bien el riesgo central del informe (venta directa y promociones en EE. UU.) y apenas mencionan que el BPA de FY2027 está inflado por las devoluciones de aranceles. No cambia la decisión.`;
E.sentimiento.confianza = 'Media';
E._estado = 'completo';

for (const [l, n] of Object.entries({ A, B, C, D, E })) guarda(l, n);
console.log('Notas A-E escritas. Fuentes:', Object.fromEntries(Object.entries({ A, B, C, D, E }).map(([l, n]) => [l, n.fuentes.length])));
console.log('Citas nuevas', { aQ, aP, aT, dY, dM, dB, dE, dX, dQ, dP, dS, dK, dR, dT, c8, cF, cG, cP, e1, e2, e3 });
