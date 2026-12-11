// Actualización de las notas A-E de Burckhardt Compression con el semestral 1S FY2026 (abr-sep 2026, publicado el 3-nov-2026)
// y el mercado del 10/11-dic-2026. Se aplica sobre los objetos de construir-notas.mjs (iteración del 15-oct) y sustituye lo que cambia.
// Cifras en millones de CHF. Las cifras anuales FY2020-FY2025 se han vuelto a comprobar contra los informes anuales (ar2021, ar2022,
// ar2024, ar2025 en notas/docs) y contra la columna FY2025 del semestral: coinciden.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const BC = 'https://www.burckhardtcompression.com/fileadmin/uploads/burckhardt/documents/reports/archive/';
const NEWS = 'https://www.burckhardtcompression.com/about/news-stories-and-whitepapers/article/';
const U = {
  h1: BC + 'half-year-results-2026-burckhardt-compression-en.pdf',
  h1p: BC + 'half-year-results-2026-presentation-burckhardt-compression-261103-en.pdf',
  adhoc: NEWS + 'burckhardt-compression-increases-order-intake-and-confirms-guidance/',
  uniper: NEWS + 'burckhardt-compression-to-electrify-key-compressor-infrastructure-at-unipers-bierwang-gas-storage-facility/',
  semis: NEWS + 'burckhardt-compression-secures-orders-for-semiconductor-hydrogen-application/',
  systems: NEWS + 'burckhardt-compression-announces-leadership-transition-in-systems-division/',
  cash1: 'https://www.cash.ch/news/top-news/ende-der-durststrecke-greifen-investierende-am-mittwoch-bei-diesem-schweizer-industrietitel-erneut-zu-982092',
  cash2: 'https://www.cash.ch/news/top-news/nach-konsolidierungsphase-experte-sieht-diesen-industriewert-wieder-in-die-uberholspur-zuruckfinden-983594',
  ft: 'https://www.finanztrends.de/news/burckhardt-compression-aktie-prognose-bleibt-trotz-sparprogramm-unveraendert/',
  six: 'https://www.ser-ag.com/en/resources/notifications-market-participants/management-transactions.html',
  sixss: 'https://www.ser-ag.com/en/resources/notifications-market-participants/significant-shareholders.html',
  sa: 'https://stockanalysis.com/quote/swx/BCHN/forecast/',
};
const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;

// Comparables: Stock Analysis (S&P Global Market Intelligence), páginas de estadísticas y previsiones del 11-dic-2026 (resumen en comparables-sa.json).
// CHF por unidad con el BCE del 10-dic-2026: EUR 0,9324; USD 0,9324/1,0855; SEK 0,9324/11,2745; INR 0,9324/100,7088; CAD 0,9324/1,5530.
const FX = { USD: 0.9324 / 1.0855, SEK: 0.9324 / 11.2745, EUR: 0.9324, INR: 0.9324 / 100.7088, CAD: 0.9324 / 1.5530, CHF: 1 };
const num = (s) => { if (s == null || s === 'n/a') return null; const m = String(s).replace(/,/g, '').match(/^(-?[\d.]+)([BMKT%]?)$/); if (!m) return null; const k = { B: 1e3, M: 1, K: 1e-3, T: 1e6, '%': 1, '': 1 }[m[2]]; return +m[1] * k; };
function comparables() {
  const sa = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-sa.json'), 'utf8'));
  // [clave, nombre, ticker, país, divisa, peso del ejercicio en curso en los próximos 12 meses]
  const L = [
    ['quote_sto_ATCO_A', 'Atlas Copco', 'ATCO A', 'SE', 'SEK', 0], ['stocks_ir', 'Ingersoll Rand', 'IR', 'US', 'USD', 0], ['stocks_dov', 'Dover', 'DOV', 'US', 'USD', 0],
    ['quote_swx_SUN', 'Sulzer', 'SUN', 'CH', 'CHF', 0], ['quote_hel_WRT1V', 'Wärtsilä', 'WRT1V', 'FI', 'EUR', 0], ['quote_sto_ALFA', 'Alfa Laval', 'ALFA', 'SE', 'SEK', 0],
    ['stocks_bkr', 'Baker Hughes', 'BKR', 'US', 'USD', 0], ['quote_etr_ENR', 'Siemens Energy', 'ENR', 'DE', 'EUR', 9.7 / 12], ['quote_nse_KIRLPNU', 'Kirloskar Pneumatic', 'KIRLPNU', 'IN', 'INR', 3.7 / 12],
    ['quote_tsx_EFX', 'Enerflex', 'EFX', 'CA', 'CAD', 0],
  ];
  return L.map(([k, nombre, ticker, pais, div, w]) => {
    const d = sa[k];
    const ev = num(d['Enterprise Value']), evEb = num(d['EV / EBITDA']), ebitda = ev / evEb;
    const ty = num(d.rev_ty[0]), ny = num(d.rev_ny);
    // Crecimiento: ventas estimadas del ejercicio siguiente sobre las del ejercicio en curso, del mismo proveedor y en la misma divisa
    // (las ventas de los últimos 12 meses de Enerflex van en CAD y sus estimaciones en USD: no se mezclan).
    return {
      nombre, ticker, pais, capitalizacion: Math.round(num(d['Market Cap']) * FX[div]), ev_ventas: num(d['EV / Sales']), ev_ebitda_ltm: evEb, ev_ebitda_ntm: null,
      per_ntm: num(d['Forward PE']), crecimiento_pct: r1((ny / ty - 1) * 100), margen_ebitda_pct: num(d['EBITDA Margin']), roic_pct: num(d['Return on Invested Capital (ROIC)']),
      dn_ebitda: r2(-num(d['Net Cash']) / ebitda), fcf_yield_pct: num(d['FCF Yield']),
    };
  });
}

export default function actualiza({ A, B, C, D, E }) {
  // ============================================================ A. Cuentas
  const a = A.fuentes.length; // 10
  A.fuentes.push(
    { id: a + 1, titulo: 'First-Half Results for Fiscal Year 2026 (abr-sep 2026): carta, cuenta, balance, flujos, segmentos, compra de Fornovo Gas (nota 4)', editor: 'Burckhardt Compression Holding AG', tipo: 'Primaria', fecha: '2026-11-03', url: U.h1 },
    { id: a + 2, titulo: 'Half-Year Results Fiscal Year 2026, presentación (pedidos por semestre, Oriente Medio, Fornovo, BOG100-2.0, semiconductores, caja, circulante, guía y plan a medio plazo)', editor: 'Burckhardt Compression Holding AG', tipo: 'Primaria', fecha: '2026-11-03', url: U.h1p },
    { id: a + 3, titulo: 'Ad hoc: Burckhardt Compression increases order intake and confirms guidance (3-nov-2026)', editor: 'Burckhardt Compression Holding AG', tipo: 'Primaria', fecha: '2026-11-03', url: U.adhoc },
    { id: a + 4, titulo: '«Ende der Durststrecke»: Jefferies ve el semestre por encima de un consenso bajo; la ZKB, ventas y beneficio «claramente» por encima de lo esperado', editor: 'cash.ch (AWP)', tipo: 'Prensa', fecha: '2026-11-04', url: U.cash1 },
    { id: a + 5, titulo: 'Burckhardt Compression Aktie: Prognose bleibt trotz Sparprogramm unverändert (ZKB y UBS sobre las previsiones)', editor: 'finanztrends.de', tipo: 'Prensa', fecha: '2026-11-03', url: U.ft },
  );
  const [H1, PR, AH, CA, FT] = [a + 1, a + 2, a + 3, a + 4, a + 5];
  // LTM a 30-sep-2026 = FY2025 − 1S FY2025 + 1S FY2026 (miles de CHF del semestral, p. 5 y 7).
  // Ventas 1.057,1 − 516,2 + 459,0 = 999,9; EBIT 141,0 − 65,5 + 55,5 = 131,0; amortizaciones 21,8 − 10,8 + 11,5 = 22,6; beneficio atribuido 110,1 − 48,7 + 43,0 = 104,5;
  // BPA 32,60 − 14,40 + 12,74 = 30,94; flujo operativo 149,4 − 30,3 + 59,9 = 179,0; capex (material + intangible) 22,9 − 13,5 + 6,9 = 16,3.
  A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 999.9, ebitda: 153.6, ebit: 131.0, beneficio_neto: 104.5, bpa: 30.94, dpa: 18.0, dpa_extraordinario: 0, fcf: 162.7, participadas_en_ebitda: null, no_recurrentes_en_ebitda: 3.4 };
  A.financieros.comentario = `Las ventas pasaron de 658,6 M CHF en FY2020 a 1.095,6 M en FY2024 (máximo) y bajaron a 1.057,1 M en FY2025 (−3,5 %; +1,3 % sin divisa) [A1, A6]. El crecimiento fue casi todo orgánico: cinco años seguidos con pedidos por encima de las ventas (GNL y GLP en buques, petroquímica en China, hidrógeno) [A1]. El margen EBIT subió de 9,2 % a 13,3 % por la mezcla, el aprovechamiento de las fábricas y el control de los gastos generales [A6]. FY2025 tiene un tipo impositivo bajo (20,3 %) que aporta ~1 CHF al BPA [A1]. En el primer semestre de FY2026 (abr-sep 2026) las ventas cayeron un 11,1 %, a 459,0 M (−13,6 % sin divisa ni compras), por la cartera más baja; el margen bruto subió 0,3 puntos, al 28,6 %, por el mayor peso de Services, y el margen EBIT fue del 12,1 % (12,8 % sin 3,4 M de reestructuración, frente al 12,7 %) [A${H1}]. El BPA del semestre fue de 12,74 CHF (14,40) con un tipo del 24,9 % [A${H1}]. La guía de FY2026 (900-1.000 M, margen EBIT ~12 %, segundo semestre más fuerte) se mantiene [A${AH}].`;
  A.financieros.ajustes = `Cifras publicadas en Swiss GAAP FER, sin ajustes. FY2023 reexpresado por el paso al grado de avance [A2]; en el semestral de nov-2026 la empresa reexpresó «otros ingresos y gastos de explotación» de 1S FY2025 para presentar netas las diferencias de cambio, sin efecto en el EBIT [A${H1}]. No recurrentes: 3,4 M de reestructuración en 1S FY2026 dentro del EBIT (220 puestos; ahorro de ~20 M al año desde FY2027), que van en no_recurrentes_en_ebitda del LTM [A${H1}, A8]. El fondo de comercio de Fornovo Gas (19,2 M) se compensa con el patrimonio y no pasa por la cuenta [A${H1}].`;
  A.trimestres.items = [
    A.trimestres.items[0], A.trimestres.items[1],
    { ...A.trimestres.items[2], ebitda: 76.3, margen_ebitda_pct: 14.8 },
    { ...A.trimestres.items[3], ebitda: 86.5, margen_ebitda_pct: 16.0 },
    { periodo: '1S FY26', ingresos: 459.0, crecimiento_pct: -11.1, crecimiento_organico_pct: -13.6, ebitda: 67.0, margen_ebitda_pct: 14.6, bpa: 12.74, vs_consenso: 'Superior' },
  ];
  A.trimestres.ultima_presentacion = `Semestres del ejercicio de abril a marzo; EBITDA = EBIT + amortizaciones del estado de flujos (1S FY25 65,5 + 10,8; 2S FY25 75,5 + 11,0; 1S FY26 55,5 + 11,5) [A${H1}, A7, A1]. En junio de 2026 la dirección presentó un año de caída (pedidos −31,9 %, plan 2027 aplazado sin fecha) [A6]. El 3-nov-2026 el discurso mejoró: los pedidos volvieron a crecer en las dos divisiones (422,5 M, +5,4 %; +2,9 % sin divisa ni Fornovo), con el GNL y el GLP marinos, el primer gran buque de CO2 (Northern Lights), 11 compresores de hidrógeno para semiconductores en Taiwán y Corea y pedidos grandes de servicio en China [A${H1}, A${PR}]. Las ventas bajan por la cartera de partida, no por la demanda, según la dirección; el servicio en Oriente Medio cae ~40 % por el cierre del estrecho de Ormuz y se espera una recuperación progresiva [A${PR}]. La dirección volvió a citar el plan a medio plazo (1.200 M de ventas y 12-15 % de margen EBIT) con el calendario «sujeto a la visibilidad» [A${PR}]. Jefferies y la ZKB vieron el semestre por encima de un consenso bajo; UBS cree que hay poco margen para subir las previsiones porque ya están en la mitad alta de la guía [A${CA}, A${FT}]. Lo que no se cuantificó: la cartera de pedidos en francos y el reparto de China entre astilleros y petroquímica.`;
  A.balance.liquidez = `Caja de 237,1 M a 30-sep-2026 y posición financiera neta positiva de 84,9 M (110,8 M a 31-mar-2026, tras pagar 60,9 M de dividendo y 31,2 M netos por Fornovo Gas); deuda de 152,2 M, casi toda el bono de 150 M que vence en septiembre de 2028 [A${H1}, A${PR}].`;
  A.balance.comentario = `El circulante comercial neto de anticipos bajó de 321,9 M (33 % de las ventas) en FY2023 a 183,6 M (17 %) en FY2025, por el cobro de ~100 M de clientes y más anticipos [A1, A6]. En el primer semestre de FY2026 las existencias bajaron 18,3 M (la obra en curso pasó de 237,5 M a 171,4 M en un año) y los anticipos de clientes 13,4 M, a 271,5 M; los proyectos siguen más que financiados por los clientes, con un saldo neto de +36,6 M (+54,1 M un año antes) [A${H1}, A${PR}]. Con existencias 366,8, clientes 254,9, proveedores 175,8 y anticipos 271,5, el circulante neto es de 174,4 M, el 17,4 % de las ventas de los últimos 12 meses: igual que en marzo, porque la caída de anticipos que temíamos se compensó con la ejecución de la obra [A${H1}]. La posición financiera neta pasó de −62,3 M en FY2023 a +84,9 M en sep-26 [A2, A${H1}].`;
  A.balance.otros_pasivos = `Sin NIIF 16: los alquileres van en gastos y no hay pasivos por arrendamiento en balance (Swiss GAAP FER) [A1]. Provisiones de 51,5 M a sep-26 (44,3 M a mar-26), con la reestructuración [A${H1}]. Los anticipos de clientes (271,5 M) se compensan con entregas del propio contrato: van al circulante y no a la deuda [A${H1}]. El 40,8 % de las cuentas a cobrar llevaba más de 90 días vencido a sep-26 (37,8 % un año antes; 36,4 % a mar-26), con el importe absoluto «estable en nivel alto» [A${PR}, A6]. ACT tiene 2,2 M de pago aplazado [A${H1}]. Planes de pensiones suizos sin déficit material en balance (Swiss GAAP FER 26) [A1].`;
  A.flujos.comentario = `El flujo operativo acumulado de FY2020-FY2025 fue de 757,6 M CHF, frente a 469,9 M de beneficio: la conversión es alta, pero muy irregular por los anticipos [A1, A2, A3, A5]. FY2023 (17,8 M) fue el año malo: clientes +122 M y existencias +77 M con la cartera en máximos; FY2024 (212,8 M) lo devolvió con 68 M más de anticipos [A2]. El capex es bajo y estable, 20-25 M al año (~2,2 % de las ventas), casi igual a la amortización [A6]. En el primer semestre de FY2026 el flujo operativo fue de 59,9 M (30,3 M un año antes): las existencias liberaron 63,3 M y los clientes 33,2 M, y los anticipos consumieron 44,4 M; el capex bajó a 6,9 M y Fornovo costó 31,2 M netos de caja [A${H1}]. Las adquisiciones de FY2020-FY2021 son sobre todo la compra de minoritarios de Shenyang (101,9 M en dos años) [A5].`;
  A.calidad.comentario = A.calidad.comentario.replace('Señal a vigilar: las cuentas vencidas a más de 90 días suben al 36,4 % de los clientes [6].', `Señal a vigilar: las cuentas vencidas a más de 90 días suben al 36,4 % de los clientes en marzo y al 40,8 % en septiembre de 2026, con el importe absoluto estable [A6, A${PR}].`);
  A.calidad.senales = A.calidad.senales.map((s) => (s.senal.startsWith('Cuentas a cobrar vencidas') ? { senal: 'Cuentas a cobrar vencidas > 90 días: 40,8 % a sep-26 (36,4 % a mar-26; 37,8 % a sep-25)', nivel: 'Media', comentario: `Importe absoluto estable «en nivel alto» según la empresa; concentrado en proyectos de China y EE. UU. [A1, A${PR}].` } : s));
  A.capital.adquisiciones = A.capital.adquisiciones.map((x) => {
    if (x.anio === '2025') return { ...x, importe: 10.5, resultado: `Comprada el 12-sep-2025 por 10,5 M (8,1 M netos de caja y 2,2 M aplazados; fondo de comercio de 8,7 M compensado con el patrimonio); integrada en la organización de EE. UU. en el 1S FY2026 [A${H1}, A${PR}].` };
    if (x.anio === '2026') return { ...x, importe: 44.4, resultado: `Cerrada el 14-jul-2026 por 44,4 M (31,2 M netos de 13,2 M de caja adquirida; activos netos de 25,2 M y fondo de comercio de 19,2 M compensado con el patrimonio) [A${H1}]. Da entrada a un mercado europeo de biogás y biometano de ~200 M; más de 70 peticiones de oferta cruzadas y el primer proyecto conjunto vendido desde julio [A${PR}].` };
    return x;
  });
  A.capital.politica = `Reparto del 50-70 % del BPA como dividendo durante el plan 2023-2027 (18,00 CHF por FY2025, 55 %; pagados 60,9 M en julio de 2026) [A6, A${H1}]. Recompras solo para planes de acciones (2,4 M en el 1S FY2026) [A${H1}]. Prioridades: crecimiento orgánico con capex de mantenimiento similar a la amortización, compras pequeñas con EBIT/precio > WACC y ratio de patrimonio > 30 % (29,2 % a sep-26, tras compensar el fondo de comercio de Fornovo) [A6, A${PR}].`;
  A.negocio.kpis = [
    { kpi: 'Pedidos del grupo por semestre (M CHF)', valor_anterior: '400,7 (1S FY25)', valor_actual: '422,5 (1S FY26)', variacion: '+5,4 % (+2,9 % sin divisa ni Fornovo)', comentario: `Systems 260,9 M (+6,3 %); Services 161,6 M (+4,1 %); 2S FY25 fue de 383,6 M [A${H1}, A1].` },
    { kpi: 'Relación pedidos/ventas del semestre', valor_anterior: '0,78 (1S FY25)', valor_actual: '0,92 (1S FY26)', variacion: '+0,14', comentario: `Sigue por debajo de 1: la cartera aún baja, más despacio [A${H1}].` },
    { kpi: 'Margen EBIT Systems', valor_anterior: '10,2 % (1S FY25)', valor_actual: '10,3 % (1S FY26)', variacion: '+0,1 pp', comentario: `Con la reestructuración dentro y ventas −15,2 % [A${H1}].` },
    { kpi: 'Margen EBIT Services', valor_anterior: '23,9 % (1S FY25)', valor_actual: '21,6 % (1S FY26)', variacion: '−2,3 pp', comentario: `Peor mezcla, menos uso de los talleres en Europa y servicio en Oriente Medio −40 % [A${PR}].` },
    { kpi: 'RONOA', valor_anterior: '36,2 % (1S FY25)', valor_actual: '40,1 % (1S FY26)', variacion: '+3,9 pp', comentario: `EBIT sobre activos operativos netos; objetivo del plan > 25 % [A${H1}].` },
    { kpi: 'Compresores de metaneros con contrato de servicio', valor_anterior: 'n.d.', valor_actual: '81 % de los operativos (2026)', variacion: 'sube', comentario: `Desde el 10 % en 2016; contratos a largo plazo renovados con operadores de metaneros [A${PR}].` },
  ];
  A.huecos = [
    { seccion: 'negocio', campo: 'cartera de pedidos en CHF', tipo: 'Complemento', intentos: '1) Semestral 1S FY2026 (solo «cartera más baja frente a máximos»); 2) presentación del 3-nov-2026 (gráfico de pedidos sin cartera); 3) derivarla de pedidos menos ventas no es fiable por divisa, compras y cancelaciones', decision: 'Omitido' },
  ];

  // ============================================================ B. Sector (sin cambios de fondo; se añade lo del semestral)
  const b = B.fuentes.length;
  B.fuentes.push(
    { id: b + 1, titulo: 'Half-Year Results Fiscal Year 2026, presentación: tendencias por mercado, mercado europeo de biogás (~200 M CHF), mercado de compresores para buques mercantes de GNL (~80-100 M CHF, ~100 buques al año)', editor: 'Burckhardt Compression Holding AG', tipo: 'Primaria', fecha: '2026-11-03', url: U.h1p },
    { id: b + 2, titulo: 'Burckhardt Compression to electrify key compressor infrastructure at Uniper\'s Bierwang gas storage facility', editor: 'Burckhardt Compression Holding AG', tipo: 'Primaria', fecha: '2026-12-03', url: U.uniper },
    { id: b + 3, titulo: 'Burckhardt Compression secures orders for semiconductor hydrogen application (SYCC, Taiwán y Corea)', editor: 'Burckhardt Compression Holding AG', tipo: 'Primaria', fecha: '2026-10-22', url: U.semis },
  );
  B.sector.ciclo = { posicion: 'Contracción', comentario: `Los pedidos de máquinas nuevas cayeron un 42 % en FY2025 tras cinco años con más pedidos que ventas y volvieron a crecer un 6,3 % en el 1S FY2026; las ventas siguen cayendo (−15,2 % en Systems) porque la cartera se vacía [B${b + 1}, B3]. El sector se comporta como un bien de equipo de energía: en 2015-2017 las ventas de Burckhardt cayeron y el margen EBIT bajó al 7,4 % en FY2018; en 2020 resistió por la cartera; en 2022-2024 vivió el ciclo de GNL y petroquímica china [B4]. Hoy el cierre del estrecho de Ormuz frena el servicio en el Golfo (~−40 %) y la petroquímica china, y a la vez empuja inversiones en almacenamiento, terminales y rutas alternativas (Arabia Saudí, EAU, Omán) [B${b + 1}].` };
  B.sector.tendencias = `${B.sector.tendencias} En el 1S FY2026 la empresa abrió aplicaciones nuevas: hidrógeno de alta pureza para semiconductores (11 compresores en Taiwán y Corea), el primer gran buque de CO2, bancos de prueba de turbinas de gas y la electrificación de almacenamientos de gas preparados para hidrógeno (Uniper, Bierwang) [B${b + 3}, B${b + 2}, B${b + 1}].`;

  // ============================================================ C. Equipo y gobierno
  const c = C.fuentes.length;
  C.fuentes.push(
    { id: c + 1, titulo: 'Notificaciones de operaciones de directivos de Burckhardt Compression (API pública de SIX Exchange Regulation, dic-2025 a dic-2026; anónimas)', editor: 'SIX Exchange Regulation', tipo: 'Primaria', fecha: '2026-12-11', url: U.six },
    { id: c + 2, titulo: 'First-Half Results for Fiscal Year 2026 (carta a los accionistas: relevo en Systems, guía confirmada, plan a medio plazo)', editor: 'Burckhardt Compression Holding AG', tipo: 'Primaria', fecha: '2026-11-03', url: U.h1 },
    { id: c + 3, titulo: 'Notificaciones de participaciones significativas (API pública de SIX Exchange Regulation, 15-oct a 11-dic-2026: ninguna de Burckhardt)', editor: 'SIX Exchange Regulation', tipo: 'Primaria', fecha: '2026-12-11', url: U.sixss },
  );
  C.gobierno.insiders = [
    { fecha: '2026-08-25', persona: 'Consejero no ejecutivo (anónimo en SIX)', operacion: 'Compra', acciones: 250, importe: 0.127 },
    { fecha: '2026-11-11', persona: 'Miembro ejecutivo del consejo o de la alta dirección (anónimo en SIX)', operacion: 'Venta', acciones: 750, importe: 0.391 },
  ];
  C.gobierno.insiders_sin_operaciones = false;
  C.gobierno.alertas = [
    'Límite estatutario de voto del 5 % por accionista (blindaje frente a una toma de control).',
    `Rotación de la cúpula: presidente (dic-2025), presidente de Services (abr-2026) y presidente de Systems (Daniel Meier desde el 1-nov-2026) [C3, C${c + 2}].`,
    `Venta de 750 acciones (0,39 M CHF, 0,02 % del capital) por un miembro de la dirección el 11-nov-2026, a 520,91 CHF, una semana después de los resultados; en agosto un consejero no ejecutivo compró 250 [C${c + 1}].`,
    'El 7,34 % votó en contra del informe de sostenibilidad en la junta de 2026 [C2].',
  ];
  C.directivos.equipo = C.directivos.equipo.map((p) => (p.cargo === 'Presidente de Systems' ? { nombre: 'Daniel Meier', cargo: 'Presidente de Systems', desde: '2026', participacion_pct: null, trayectoria: `Desde el 1-nov-2026, en sustitución de Andreas Brautsch (sale por motivos personales); 19 años en la casa, antes vicepresidente de Systems para EMEA y responsable de ingeniería, fabricación y cadena de suministro de compresores [C3, C${c + 2}].` } : p));
  C.directivos.historial_guidance = C.directivos.historial_guidance.concat([
    { anio: 'FY2026 (en curso)', guia: 'Ventas de 900-1.000 M y margen EBIT ~12 %, segundo semestre más fuerte (jun-2026; confirmada en ago y nov-2026)', real: '1S: 459,0 M y 12,1 % (12,8 % sin reestructuración); guía confirmada el 3-nov', cumplida: 'Parcial' },
  ]);
  C.directivos.comentario = `Equipo con trayectoria: el CEO viene de dirigir Systems y el CFO lleva 18 años, y cumplieron el plan de 2022 dos años antes de tiempo [C1, C5]. En 2025-2026 hay mucha rotación: presidente del consejo (dic-2025), presidente de Services (abr-2026) y presidente de Systems (nov-2026); la sucesión en Systems es interna (Meier, 19 años en la empresa) [C1, C3]. La guía de FY2025 se quedó corta en ventas (−3,9 %) pero no en margen; la de FY2026 va en camino tras el primer semestre (margen subyacente del 12,8 %) y la dirección volvió a citar el plan de 1.200 M con el calendario abierto [C${c + 2}].`;
  C.huecos = (C.huecos || []).filter((h) => !/insider|directivos/i.test(h.campo || ''));

  // ============================================================ D. Mercado y valoración
  const fid = (id, cambios) => { const i = D.fuentes.findIndex((f) => f.id === id); D.fuentes[i] = { ...D.fuentes[i], ...cambios }; };
  fid(1, { titulo: 'Yahoo Finance: históricos diarios de BCHN.SW, ^SSMI y CHSPI.SW hasta el 10-dic-2026 (rango, volumen, rentabilidades, beta, cierres de ejercicio; bolsa.mjs) y gráfico diario de 6 meses', fecha: '2026-12-11' });
  fid(2, { titulo: 'Burckhardt Compression Holding AG: estimaciones anuales (copia del 25-sep-2026): FY2027e (abr-27 a mar-28) ventas 970,5, EBITDA 151,3, EBIT 128,4, BPA 28,96; FY2028e ventas 1.004, EBITDA 157,9, EBIT 135,3, BPA 31,12, dividendo 18,8', fecha: '2026-09-25' });
  fid(3, { titulo: 'Burckhardt Compression: consenso de analistas (7 analistas, «Outperform», objetivo medio 579 CHF, mínimo 500, máximo 700; recorte de BPA el 16-nov)', fecha: '2026-11-24' });
  fid(4, { titulo: 'Stock Analysis (S&P Global Market Intelligence): estadísticas y previsiones de los diez comparables (capitalización, valor empresa, EV/ventas, EV/EBITDA, PER adelantado, margen EBITDA, ROIC, caja neta, rentabilidad por FCF, ventas estimadas)', editor: 'Stock Analysis', fecha: '2026-12-11', url: 'https://stockanalysis.com/' });
  fid(9, { titulo: 'Switzerland 10Y Bond Yield: 0,48 % el 11-dic-2026, 0,02 puntos menos que la sesión anterior (0,50 % el 10-dic)', fecha: '2026-12-11', url: 'https://tradingeconomics.com/switzerland/government-bond-yield' });
  fid(10, { titulo: 'Implied ERP by month (ERPbymonth.xlsx), diciembre de 2026: 4,62 % (T12m with sustainable payout)', fecha: '2026-12' });
  fid(11, { titulo: 'Tipos de cambio de referencia del BCE, 10-dic-2026 (0,9324 CHF, 1,0855 USD, 11,2745 SEK, 1,5530 CAD y 100,7088 INR por EUR)', fecha: '2026-12-10' });
  fid(12, { titulo: 'First-Half Results FY2026: BPA básico de 12,74 CHF con 43,0 M de beneficio atribuido (3,376 M de acciones medias), autocartera de 9,2 M a coste', fecha: '2026-11-03', url: U.h1 });
  fid(13, { titulo: 'Yahoo Finance: cotización intradía del 11-dic-2026 (519 CHF a mediodía; sesión no cerrada)', fecha: '2026-12-11', url: 'https://query1.finance.yahoo.com/v8/finance/chart/BCHN.SW?range=6mo&interval=1d' });
  fid(14, { titulo: 'Half-Year Results Fiscal Year 2026, presentación (guía FY2026 confirmada; plan a medio plazo de ~1.200 M y 12-15 % «sujeto a la visibilidad»)', fecha: '2026-11-03', url: U.h1p });
  D.fuentes.push(
    { id: 15, titulo: 'Burckhardt Compression (SWX:BCHN): previsiones de S&P Global (7 analistas; FY2026e ventas 963,0 M, EBIT 117,8 M, BPA 26,96, dividendo 16,83; FY2027e ventas 961,8 M, BPA 28,32; objetivo medio 579, mediana 569, mínimo 500, máximo 700; 3 «compra fuerte» y 4 «mantener» en noviembre)', editor: 'Stock Analysis (S&P Global Market Intelligence)', tipo: 'Datos de mercado', fecha: '2026-12-11', url: U.sa },
    { id: 16, titulo: '«Ende der Durststrecke»: subida del 12,2 % el 3-nov; Jefferies (Comprar), ZKB (consenso FY2026-FY2027 +10 %), Vontobel; AWP: 4 comprar, 5 mantener, objetivo medio 591 CHF', editor: 'cash.ch (AWP)', tipo: 'Prensa', fecha: '2026-11-04', url: U.cash1 },
    { id: 18, titulo: 'Burckhardt Compression Aktie: Prognose bleibt trotz Sparprogramm unverändert (UBS: poco margen para subir previsiones)', editor: 'finanztrends.de', tipo: 'Prensa', fecha: '2026-11-03', url: U.ft },
    { id: 17, titulo: 'Berenberg sube el objetivo de 620 a 630 CHF (Comprar); AWP: 5 comprar, 4 mantener, objetivo medio 590 CHF', editor: 'cash.ch (AWP)', tipo: 'Prensa', fecha: '2026-11-09', url: U.cash2 },
  );
  D.identificacion = { ...D.identificacion, precio: 528.0, fecha_precio: '2026-12-10', acciones: 3.376, capitalizacion_publicada: 1750, empleados: 3294, max_52s: 595.0, min_52s: 434.5, volumen_medio_diario: '≈ 3,7 M CHF/día (3 meses; 7.328 acciones)', proximos_resultados: '2027-06-03' };
  D.consenso = {
    guidance: `Guía FY2026 (abr-26 a mar-27), dada el 4-jun-2026 y confirmada el 19-ago y el 3-nov-2026: ventas de 900-1.000 M CHF y margen EBIT de ~12 %, con un segundo semestre más fuerte por el calendario de entregas y la cartera; sujeta a la geopolítica [D14, D12]. Plan a medio plazo: ~1.200 M de ventas y margen EBIT del 12-15 % (antes para FY2027); en junio se aplazó sin fecha y en noviembre la dirección lo volvió a presentar como «trayectoria» con el calendario «sujeto a la visibilidad» [D14]. Ahorro de ~20 M al año desde FY2027 por la reestructuración [D12].`,
    estimaciones: [
      { periodo: 'FY2026e', ingresos: 963.0, ebitda: 139.2, ebit: 117.8, bpa: 26.96, dpa: 16.83, fuente: 'S&P Global vía Stock Analysis, 7 analistas, 11-dic-2026 (ventas, EBIT, BPA, dividendo); EBITDA de MarketScreener del 25-sep [D15, D2]' },
      { periodo: 'FY2027e', ingresos: 961.8, ebitda: 151.3, ebit: 128.4, bpa: 28.32, dpa: 18.0, fuente: 'S&P Global vía Stock Analysis (ventas, BPA); EBITDA, EBIT y dividendo de MarketScreener del 25-sep [D15, D2]' },
      { periodo: 'FY2028e', ingresos: 1004.0, ebitda: 157.9, ebit: 135.3, bpa: 31.12, dpa: 18.8, fuente: 'MarketScreener, copia del 25-sep-2026 (anterior al semestral) [D2]' },
    ],
    recomendaciones: { n_analistas: 7, comprar: 3, mantener: 4, vender: 0, po_medio: 579.0, po_min: 500.0, po_max: 700.0 },
    revisiones: `Dos fuentes: S&P Global (Stock Analysis, al día) y MarketScreener (estimaciones de septiembre y consenso del 24-nov) [D15, D2, D3]. El BPA de FY2026e se mantiene en torno a 27 CHF (26,66 en octubre; 26,96 hoy) y el de FY2027e baja ligeramente (28,80 → 28,32): el semestral no movió las cifras pese a que la ZKB esperaba subidas de ~10 %; UBS ya veía las estimaciones en la mitad alta de la guía [D16, D18]. MarketScreener registró un recorte de BPA el 16-nov [D3]. El objetivo medio bajó de 604 a 579 CHF (mínimo de 485 a 500); Berenberg subió el suyo de 620 a 630 [D17]. AWP cuenta 9 analistas con un objetivo medio de ~590 CHF [D16, D17].`,
    base_ebitda: 'NIIF', ajuste_ebitda_pct_ventas: null,
    confianza: 'Media',
  };
  D.multiplos_historicos.serie = D.multiplos_historicos.serie; // cierres de marzo sin cambios (comprobados con bolsa.mjs)
  D.comparables.criterio = 'Diez fabricantes cotizados de compresores y equipos de proceso para energía y gas: los grandes de compresores (Atlas Copco, Ingersoll Rand, Baker Hughes, Siemens Energy con Dresser-Rand), los de bombas y equipos de proceso con negocio marino (Sulzer, Wärtsilä, Alfa Laval), Dover (Cook Compression, recambios de pistón) y dos de compresión de gas más pequeños (Kirloskar Pneumatic, Enerflex). No hay un comparable puro que cotice: Ariel y Hanwha Power Systems no cotizan aparte. Rehechos el 11-dic-2026 con un solo proveedor, S&P Global Market Intelligence a través de Stock Analysis (Yahoo no daba sesión): PER adelantado de 12 meses, EV/EBITDA de los últimos 12 meses, crecimiento de ventas del ejercicio siguiente sobre el ejercicio en curso según S&P (Atlas Copco +18,1 % y Alfa Laval +14,6 % parecen altos y no se usan para decidir; la regresión crecimiento-múltiplo no pesa) y capitalización en CHF con el BCE del 10-dic [D4, D11]. El ROIC de S&P de Siemens Energy (86 %) y Wärtsilä (62 %) está inflado por los anticipos de clientes, como el de Burckhardt; los estadounidenses publican BPA ajustado.';
  D.comparables.empresas = comparables();
  D.huecos = [
    { seccion: 'consenso', campo: 'BPA, EBITDA y EBIT de FY2028e posteriores al semestral', tipo: 'Complemento', intentos: '1) Stock Analysis (FY2028e de pago); 2) MarketScreener (copias de septiembre y octubre, anteriores al 3-nov); 3) Yahoo quoteSummary (sin sesión: «Too Many Requests»)', decision: 'Se usa la cifra de septiembre y se dice' },
    { seccion: 'comparables', campo: 'EV/EBITDA de los próximos 12 meses', tipo: 'Complemento', intentos: '1) Stock Analysis (sin EBITDA estimado gratis); 2) MarketScreener (de pago por comparable); 3) Yahoo (sin sesión)', decision: 'Omitido' },
  ];

  // ============================================================ E. Sentimiento
  E.fuentes = [
    { id: 1, titulo: '«Ende der Durststrecke»: la acción sube un 12,2 % con los resultados y recoge beneficios al día siguiente (artículo y sección de comentarios)', editor: 'cash.ch', tipo: 'Foros y redes', fecha: '2026-11-04', url: U.cash1 },
    { id: 2, titulo: '«Nach Konsolidierungsphase»: Berenberg ve la acción «de vuelta al carril rápido» (artículo y sección de comentarios)', editor: 'cash.ch', tipo: 'Foros y redes', fecha: '2026-11-09', url: U.cash2 },
    { id: 3, titulo: 'Burckhardt Compression Aktie: Prognose bleibt trotz Sparprogramm unverändert (ZKB y UBS sobre las previsiones)', editor: 'finanztrends.de', tipo: 'Foros y redes', fecha: '2026-11-03', url: U.ft },
    { id: 4, titulo: 'Foro de la acción Burckhardt Compression (CH0025536027)', editor: 'onvista', tipo: 'Foros y redes', fecha: '2026-12', url: 'https://www.onvista.de/aktien/BURCKHARDT-COMPRESSION-HOLDING-AG-Aktie-CH0025536027' },
  ];
  E.sentimiento = {
    tono: 'Dividido', tendencia: 'Mejora',
    revisadas: [
      { plataforma: 'cash.ch (artículo del 4-nov y comentarios)', fecha: '2026-11', n_comentarios: 0, tono: 'Positivo', resumen: 'El semestral rompe «la sequía»: subida del 12,2 % y recogida de beneficios al día siguiente; Vontobel ve un buen nivel para acumular a 2-3 años y la ZKB espera subidas del consenso [E1].' },
      { plataforma: 'cash.ch (artículo del 9-nov y comentarios)', fecha: '2026-11', n_comentarios: 0, tono: 'Positivo', resumen: 'Berenberg sube el objetivo y ve el GNL y el GLP marinos como crecimiento estructural, con prudencia sobre el ritmo de recuperación de las ventas [E2].' },
      { plataforma: 'finanztrends.de', fecha: '2026-11', n_comentarios: 0, tono: 'Neutro', resumen: 'Subraya que la guía no cambia y que el ahorro aún no se ve; recoge la opinión de UBS de que el consenso ya está en la mitad alta de la guía [E3].' },
    ],
    temas: [
      { tema: 'Vuelta al crecimiento de los pedidos', postura: 'Alcista', peso: 'Alto', contraste: 'Correcto pero modesto: +5,4 % (+2,9 % sin divisa ni Fornovo), con una relación pedidos/ventas del 0,92 que aún vacía cartera [E1].' },
      { tema: 'Ventas a la baja y guía sin cambios', postura: 'Dividida', peso: 'Medio', contraste: 'Las ventas caen un 11,1 % y el segundo semestre tiene que crecer ~9 % para el punto medio de la guía; el consenso (963 M) ya lo supone [E3].' },
      { tema: 'GNL marino y seguridad energética', postura: 'Alcista', peso: 'Medio', contraste: 'Plausible: 81 % de los compresores de metaneros operativos con contrato de servicio y un compresor nuevo (BOG100-2.0) para buques mercantes de GNL [E2].' },
    ],
    lectura: 'Sigue habiendo poco debate de particulares: el foro de onvista no tiene mensajes recientes y las páginas de cash.ch no muestran comentarios; lo que hay es prensa suiza con opiniones de analistas [E1, E2, E4]. El tono mejoró con el semestral (de «año de transición» a «fin de la sequía»), pero sin euforia: la acción devolvió parte de la subida en las sesiones siguientes y UBS advierte de que el consenso no tiene mucho recorrido al alza [E1, E3]. No aporta un riesgo que el informe no recoja; confirma que la tesis depende ahora de que las ventas del segundo semestre den la guía.',
    confianza: 'Baja',
  };
  E.huecos = [];
}
