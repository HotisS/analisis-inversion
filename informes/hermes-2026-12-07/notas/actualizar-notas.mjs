// Notas A-E del análisis de Hermès con corte 2026-12-07 (análisis value completo nuevo, no refresco).
// Base: las notas del 28-oct (copiadas en notas/previo/), cuyas cifras se han vuelto a comprobar el 7-dic contra los documentos
// descargados de nuevo en notas/docs: URD 2025 (cuentas 2024-2025, págs. 364-367), comunicado del 1S26 y de los ingresos del 3T26
// (MFN), acciones y derechos de voto a 31-oct-2026 (MFN, nuevo), declaraciones de dirigentes de la BDIF posteriores al 28-oct
// (nuevas), Bund del 7-dic (Bundesbank), BCE del 7-dic, prima implícita de Damodaran de dic-2026, betas sectoriales de Damodaran
// (Europa, ene-2026), consenso y comparables de Yahoo del 7-dic, MarketScreener del 1-dic, Bain-Altagamma del 18-nov-2026,
// noticias desde el 28-oct y el foro de Boursorama hasta el 4-dic.
// Lo que no cambia (historia, oficios, gobierno estatutario, cuentas 2019-2025) se queda con sus fuentes, ya releídas.
// Uso: node informes/hermes-2026-12-07/notas/actualizar-notas.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const lee = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
const escribe = (f, o) => fs.writeFileSync(path.join(DIR, f), JSON.stringify(o, null, 1) + '\n');
const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
const fmt = (x, d = 2) => { const [e, f] = Math.abs(x).toFixed(d).split('.'); return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (f ? ',' + f : ''); };

// ---------------- A: cuentas comprobadas de nuevo (sin cambio de cifras); acciones a 31-oct ----------------
const A = lee('previo/A.json');
A._estado = 'terminado';
A.financieros.extra = [...(A.financieros.extra ?? []),
  'Comprobado el 7-dic-2026 contra el URD 2025 (págs. 364-367): ventas 2025 16.002 M EUR, resultado operativo 6.569 M, resultado financiero 207 M, impuestos 2.263 M, beneficio atribuido 4.524 M, BPA diluido 43,07 EUR; caja 12.239 M; flujo de explotación 5.374 M, inversiones operativas 1.161 M, arrendamientos pagados 332 M, dividendos 2.796 M [1]. Y contra el comunicado del 1S26: resultado operativo 3.351 M, beneficio atribuido 2.238 M, caja neta reexpresada 12.926 M, recompras 160 M [2].'];
escribe('A.json', A);

// ---------------- B: Bain-Altagamma de noviembre de 2026 ----------------
const B = lee('previo/B.json');
const nB = B.fuentes.length + 1;
B.fuentes.push({ id: nB, titulo: 'Global luxury holds steady at €1.5 trillion as experiences and new consumer priorities reshape growth (Bain-Altagamma, 25.ª edición del estudio)', editor: 'Bain & Company', tipo: 'Sectorial', fecha: '2026-11-18', url: 'https://www.bain.com/about/media-center/press-releases/2026/global-luxury-holds-steady-at-1.5-trillion-as-experiences-and-new-consumer-priorities-reshape-growth-bain-company' });
B.sector.serie = B.sector.serie.map((s) => (s.anio === '2026e' ? { anio: '2026e', tamano: 367000 } : s));
B.sector.tamano = `≈ 358.000 M EUR en 2025 (−2 % a tipos corrientes, +1 % a tipos constantes) y 367.000 M EUR estimados para 2026 (+1/3 % a tipos corrientes, +2/4 % a constantes); para 2027, entre 0 % y +4 % como escenario más probable [1, 2, ${nB}].`;
B.sector.extra = [...(B.sector.extra ?? []),
  `Bain-Altagamma (18-nov-2026): bienes personales de lujo 367.000 M EUR en 2026, +2/4 % a tipos constantes; China continental −1/−3 %; Américas +7/9 %; 2027 «lo más probable» 0/+4 %, con riesgo de caer por debajo de cero [${nB}].`];
B.sector.ciclo = { ...B.sector.ciclo, comentario: `${B.sector.ciclo.comentario} Bain cierra 2026 en +2/4 % a tipos constantes, con China continental en −1/−3 % y Américas en +7/9 %, y da para 2027 un 0/+4 % como escenario más probable [${nB}].` };
B._estado = 'terminado';
escribe('B.json', B);

// ---------------- C: declaraciones de dirigentes desde el 28-oct y alerta de la AFG ----------------
const C = lee('previo/C.json');
{
let nc = C.fuentes.length;
const fDD = ++nc; C.fuentes.push({ id: fDD, titulo: 'Déclarations 2026DD1147234 (H51, 28-oct-2026), 2026DD1150510 (Laurent Momméja, 10-nov-2026) y 2026DD1152624 (Éric du Halgouët, 25-nov-2026)', editor: 'AMF (BDIF)', tipo: 'Primaria', fecha: '2026-11-27', url: 'https://bdif.amf-france.org/back/api/v1/informations?RechercheTexte=HERMES%20INTERNATIONAL&TypesInformation=DD&From=0&Size=30' });
const fAFG = ++nc; C.fuentes.push({ id: fAFG, titulo: 'Alerte n° 11 – Hermès International, assemblée générale du 17 avril 2026', editor: 'AFG (Association française de la gestion financière)', tipo: 'Sectorial', fecha: '2026-04-02', url: 'https://www.afg.asso.fr/app/uploads/2026/04/Div-n°-6474_04_Alerte-n°-11-HERMES-INTERNATIONAL.pdf' });
const fVot = ++nc; C.fuentes.push({ id: fVot, titulo: 'Hermès International : Actions et droits de vote au 31 octobre 2026', editor: 'Hermès International (MFN)', tipo: 'Primaria', fecha: '2026-11-13', url: 'https://mfn.se/one/a/hermes/hermes-international-actions-et-droits-de-vote-au-31-octobre-2026-83bc293b' });
C.gobierno.insiders.push({ fecha: '2026-10-28', persona: 'H51, holding de la familia ligado al gerente Axel Dumas, a miembros del Comité Ejecutivo y del Consejo de Vigilancia (fuera de mercado)', operacion: 'Compra', acciones: 30000, importe: 39.63 });
C.gobierno.insiders_sin_operaciones = false;
C.gobierno.alertas = [...(C.gobierno.alertas ?? []).filter((x) => !/Ninguna relevante/.test(x)),
  `La AFG (gestoras francesas) emitió una alerta sobre la junta del 17-abr-2026: el programa de recompra se puede usar durante una opa (medida antiopa), las acciones gratuitas de hasta el 2 % del capital no tienen criterios de rendimiento y el quitus a los gerentes; además, señala la forma de comanditaria, los votos dobles y la falta de comités separados de remuneración y nombramientos [${fAFG}].`];
C.gobierno.extra = [
  ...(C.gobierno.extra ?? []).filter((x) => !/^Capital a 30-sep-2026|^Sin operaciones de directivos nuevas/.test(x)),
  `Capital a 31-oct-2026: 105.569.412 acciones, 179.172.027 derechos de voto teóricos y 178.205.597 ejercitables; la diferencia (966.430) es la autocartera, 132.566 acciones más que a 30-sep: la recompra siguió en octubre [${fVot}].`,
  `Tras el 28-oct: H51 (el holding de control) compró 30.000 acciones fuera de mercado a 1.321,01 EUR el 28-oct (39,6 M EUR), por encima del cierre de ese día (1.259,5 EUR); es una operación entre partes del grupo familiar, no una compra en bolsa. Laurent Momméja (gerencia de Émile Hermès SAS) donó 20.000 acciones el 10-nov y Éric du Halgouët (director financiero) 300 el 25-nov. Ninguna venta de dirigentes en 12 meses [${fDD}].`,
];
C.directivos.extra = [...(C.directivos.extra ?? []), `Éric du Halgouët, director financiero, donó 300 acciones el 25-nov-2026 (donación, no venta) [${fDD}].`];
C._estado = 'terminado';
escribe('C.json', C);
}

// ---------------- D: mercado, consenso, bolsa, comparables, WACC ----------------
const D = lee('previo/D.json');
const bol = lee('bolsa.json');
const qs = lee('docs/D_yahoo_quoteSummary_2026-12-07.json');
const qs2 = lee('docs/D_yahoo_quoteSummary_comp2_2026-12-07.json');
const Y = { ...qs, ...qs2 };
const v = (x) => (x && typeof x === 'object' ? x.raw : x);
const rms = Y['RMS.PA'].quoteSummary.result[0];
const tr = Object.fromEntries(rms.earningsTrend.trend.map((t) => [t.period, t]));
const y0 = tr['0y'], y1 = tr['+1y'];
const rt = rms.recommendationTrend.trend.find((t) => t.period === '0m');
const fd = rms.financialData;

const F = (id) => D.fuentes.find((f) => f.id === id);
Object.assign(F(1), { titulo: 'Históricos diarios de RMS.PA, CAC.PA y GLUX.PA con dividendos (bolsa.mjs, hasta el 7-dic-2026)', fecha: '2026-12-07' });
Object.assign(F(2), { titulo: 'Hermès International: estimaciones financieras 2026-2028 (página con datos de mercado del 30-nov-2026)', fecha: '2026-12-01' });
Object.assign(F(5), { fecha: '2026-12-07' });
Object.assign(F(6), { titulo: 'Implied ERP by month (ERPbymonth.xlsx), fila de diciembre de 2026', fecha: '2026-12' });
Object.assign(F(37), { titulo: 'Tipos de cambio de referencia del euro (7-dic-2026: USD 1,0865; CHF 0,9259; HKD 8,5116; GBP 0,8367)', fecha: '2026-12-07' });
let n = D.fuentes.length;
const nueva = (o) => { D.fuentes.push({ id: ++n, ...o }); return n; };
const fYahoo = nueva({ titulo: 'Hermès International (RMS.PA): price, financialData, earningsTrend, recommendationTrend y calendarEvents (S&P Global), leídos el 7-dic-2026 tras el cierre', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-07', url: 'https://query1.finance.yahoo.com/v10/finance/quoteSummary/RMS.PA?modules=price,financialData,earningsTrend,recommendationTrend,calendarEvents' });
const fComp = nueva({ titulo: 'Comparables: price, financialData, defaultKeyStatistics y earningsTrend de MC.PA, KER.PA, CFR.SW, 1913.HK, BC.MI, MONC.MI, OR.PA y RACE.MI, leídos el 7-dic-2026 tras el cierre', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-07', url: 'https://query1.finance.yahoo.com/v10/finance/quoteSummary/MC.PA?modules=price,financialData,defaultKeyStatistics,earningsTrend' });
const fBeta = nueva({ titulo: 'Betas by Sector (Europe), hoja Industry Averages: Apparel, beta desapalancada corregida por caja 0,78 (109 empresas)', editor: 'Aswath Damodaran (NYU Stern)', tipo: 'Datos de mercado', fecha: '2026-01', url: 'https://pages.stern.nyu.edu/~adamodar/pc/datasets/betaEurope.xls' });
const fRBC = nueva({ titulo: 'Hermès shares down 15.5% over three months after two price targets cut (RBC 1.500 → 1.400 EUR; HSBC 1.440 → 1.390 EUR)', editor: 'Idéal Investisseur', tipo: 'Prensa', fecha: '2026-12-03', url: 'https://www.ideal-investisseur.fr/en/stock-news/hermes-shares-down-15-5-over-three-months-after-two-price-targets-cut/30923.html' });
const f17n = nueva({ titulo: 'Hermès shares, CAC 40 laggard, drop nearly 5% this Tuesday (17-nov-2026)', editor: 'Idéal Investisseur', tipo: 'Prensa', fecha: '2026-11-17', url: 'https://www.ideal-investisseur.fr/en/stock-news/hermes-shares-cac-40-laggard-drop-nearly-5-this-tuesday/29477.html' });
const fBere = nueva({ titulo: 'Hermès Clings to Medium-Term Sales Target as Berenberg Questions Its Premium (Berenberg: Comprar → Mantener, 1.850 → 1.230 EUR)', editor: 'ad-hoc-news', tipo: 'Prensa', fecha: '2026-10-26', url: 'https://www.ad-hoc-news.de/boerse/news/unternehmensnachrichten/herm-s-clings-to-medium-term-sales-target-as-berenberg-questions-its-premium/70415023' });
const fMov = nueva({ titulo: 'Movimiento de RMS.PA (movimiento.mjs: 1-12 meses, máximos y mínimos, medias de 50 y 200 sesiones), cierre del 7-dic-2026', editor: 'Yahoo Finance (cálculo del repositorio)', tipo: 'Datos de mercado', fecha: '2026-12-07', url: 'https://finance.yahoo.com/quote/RMS.PA/history' });
const fVot = nueva({ titulo: 'Hermès International : Actions et droits de vote au 31 octobre 2026', editor: 'Hermès International (MFN)', tipo: 'Primaria', fecha: '2026-11-13', url: 'https://mfn.se/one/a/hermes/hermes-international-actions-et-droits-de-vote-au-31-octobre-2026-83bc293b' });
const fDD = nueva({ titulo: 'Déclarations 2026DD1147234 (H51, 28-oct), 2026DD1150510 (Momméja, 10-nov) y 2026DD1152624 (du Halgouët, 25-nov-2026)', editor: 'AMF (BDIF)', tipo: 'Primaria', fecha: '2026-11-27', url: 'https://bdif.amf-france.org/back/api/v1/informations?RechercheTexte=HERMES%20INTERNATIONAL&TypesInformation=DD&From=0&Size=30' });
const fBain = nueva({ titulo: 'Global luxury holds steady at €1.5 trillion (Bain-Altagamma, 18-nov-2026)', editor: 'Bain & Company', tipo: 'Sectorial', fecha: '2026-11-18', url: 'https://www.bain.com/about/media-center/press-releases/2026/global-luxury-holds-steady-at-1.5-trillion-as-experiences-and-new-consumer-priorities-reshape-growth-bain-company' });
const fCEB = nueva({ titulo: 'PLF 2027 : prorogation de la contribution exceptionnelle sur les bénéfices des grandes entreprises à taux bas (art. 15: 31,4 % del IS para ventas > 3.000 M EUR, ejercicio 2027)', editor: 'Légifiscal', tipo: 'Prensa', fecha: '2026-10-01', url: 'https://www.legifiscal.fr/actualites-fiscales/4660-plf-2027-prorogation-contribution-exceptionnelle-benefices-grandes-entreprises-taux-bas.html' });
const fCEB2 = nueva({ titulo: 'Contribution exceptionnelle : les députés suppriment la reconduction en 2027 (27-oct-2026, 79 votos contra 77)', editor: 'Légifiscal', tipo: 'Prensa', fecha: '2026-10-28', url: 'https://www.legifiscal.fr/actualites-fiscales/4706-contribution-exceptionnelle-benefices-grandes-entreprises-deputes-suppriment-reconduction-2027.html' });
const fCEB3 = nueva({ titulo: 'Budget : le Sénat reconduit la surtaxe sur les grandes entreprises, allégée de 2 milliards d’euros', editor: 'Public Sénat', tipo: 'Prensa', fecha: '2026-12', url: 'https://www.publicsenat.fr/actualites/politique/budget-le-senat-reconduit-la-surtaxe-sur-les-grandes-entreprises-allegee-de-2-milliards-deuros' });
const fLux = nueva({ titulo: 'European Luxury Stocks Shed 300 Billion Euros', editor: 'Wisevoter', tipo: 'Prensa', fecha: '2026-12-01', url: 'https://wisevoter.com/world/2026/12/01/european-luxury-stocks-lose-300-billion-euros' });

// Identificación: acciones a 31-oct (autocartera 966.430) + 0,21 M de planes = 104,81 M diluidas
const id = bol.identificacion;
const ACC = r2((105569412 - 966430) / 1e6 + 0.21);
Object.assign(D.identificacion, {
  precio: id.precio, fecha_precio: id.fecha_precio, max_52s: id.max_52s, min_52s: id.min_52s, acciones: ACC,
  capitalizacion_publicada: Math.round(v(rms.price.marketCap) / 1e6),
  volumen_medio_diario: `≈ ${String(Math.round(bol.volumen_3m.importe_dia_millones))} M EUR/día (${bol.volumen_3m.acciones_dia.toLocaleString('es-ES')} acciones, 3 meses)`,
  proximos_resultados: '2027-02-12',
  extra: [
    `Precio: cierre de Euronext París del lunes 7-dic-2026, 1.268,50 EUR (−2,5 % en la sesión; 1.301 EUR el 4-dic) [1, ${fYahoo}]. El análisis se cierra con la sesión ya terminada.`,
    `Acciones: 105.569.412 emitidas; autocartera 966.430 a 31-oct-2026 (derechos de voto teóricos 179.172.027 menos ejercitables 178.205.597) = 104,60 M en circulación; más 0,21 M de efecto dilutivo de los planes de acciones gratuitas (media diluida 105,003 M frente a 104,793 M básica en el 1S26) = ${fmt(ACC)} M diluidas [${fVot}, 8]. La autocartera sube 132.566 acciones en octubre: la recompra sigue [${fVot}, 29].`,
    `Máximo de 52 semanas 2.300 EUR (intradía) el 15-ene-2026; mínimo 1.213 EUR (intradía) el 20-nov-2026 [1].`,
  ],
});

// Consenso: S&P Global (Yahoo, 7-dic) y MarketScreener (datos de mercado del 30-nov)
D.consenso.estimaciones = [
  { periodo: '2026e', ingresos: Math.round(v(y0.revenueEstimate.avg) / 1e6), ebitda: 7482, ebit: 6632, bpa: r2(v(y0.earningsEstimate.avg)), dpa: 18.46, fuente: `Ventas y BPA: S&P Global vía Yahoo, ${v(y0.earningsEstimate.numberOfAnalysts)} analistas, 7-dic-2026 [${fYahoo}]; EBITDA, EBIT y DPA: MarketScreener, página con datos del 30-nov-2026 [2]` },
  { periodo: '2027e', ingresos: Math.round(v(y1.revenueEstimate.avg) / 1e6), ebitda: 8041, ebit: 7103, bpa: r2(v(y1.earningsEstimate.avg)), dpa: 20.65, fuente: `Ventas y BPA: S&P Global vía Yahoo, ${v(y1.earningsEstimate.numberOfAnalysts)} analistas, 7-dic-2026 [${fYahoo}]; EBITDA, EBIT y DPA: MarketScreener, 30-nov-2026 [2]` },
  { periodo: '2028e', ingresos: 19082, ebitda: 8608, ebit: 7603, bpa: 51.72, dpa: 22.48, fuente: 'MarketScreener, página con datos del 30-nov-2026 [2]' },
];
D.consenso.recomendaciones = { n_analistas: rt.strongBuy + rt.buy + rt.hold + rt.sell + rt.strongSell, comprar: rt.strongBuy + rt.buy, mantener: rt.hold, vender: rt.sell + rt.strongSell, po_medio: r2(v(fd.targetMeanPrice)), po_min: v(fd.targetLowPrice), po_max: v(fd.targetHighPrice) };
const t0 = y0.epsTrend, t1 = y1.epsTrend;
D.consenso.revisiones = `Los recortes siguen, más despacio. Según S&P Global, el BPA de 2026e baja de ${fmt(v(t0['90daysAgo']))} EUR hace 90 días a ${fmt(v(t0['30daysAgo']))} hace 30 y ${fmt(v(t0.current))} hoy, y el de 2027e de ${fmt(v(t1['90daysAgo']))} a ${fmt(v(t1['30daysAgo']))} y ${fmt(v(t1.current))} (−${fmt((1 - v(t1.current) / v(t1['90daysAgo'])) * 100, 1)} % en tres meses; −0,6 % en el último mes) [${fYahoo}]. El objetivo medio baja a ${fmt(v(fd.targetMeanPrice))} EUR (1.562,78 el 28-oct) con un rango de ${fmt(v(fd.targetLowPrice), 0)}-${fmt(v(fd.targetHighPrice), 0)} EUR; ${rt.strongBuy + rt.buy} compras, ${rt.hold} mantener y ${rt.sell + rt.strongSell} ventas, igual que hace un mes (11, 10 y 1 hace tres meses) [${fYahoo}]. Desde el 28-oct: RBC baja su objetivo de 1.500 a 1.400 EUR (Sector Perform) y HSBC de 1.440 a 1.390 (Mantener), ambos el 2-dic [${fRBC}]. MarketScreener (30-nov) da un BPA de 43,38 EUR en 2026e, 47,47 en 2027e y 51,72 en 2028e [2]. El BPA apenas se mueve; lo que sigue bajando es el objetivo.`;
D.consenso.extra = [
  D.consenso.extra[0].replace('7.495 M en 2025', '7.495 M en 2025'),
  D.consenso.extra[1], D.consenso.extra[2],
  `S&P Global (Yahoo, 7-dic-2026): ventas 2026e ${Math.round(v(y0.revenueEstimate.avg) / 1e6).toLocaleString('es-ES')} M EUR y 2027e ${Math.round(v(y1.revenueEstimate.avg) / 1e6).toLocaleString('es-ES')} M; BPA ${fmt(v(y0.earningsEstimate.avg))} y ${fmt(v(y1.earningsEstimate.avg))} EUR; ${rt.strongBuy + rt.buy + rt.hold + rt.sell + rt.strongSell} analistas (${rt.strongBuy} compra fuerte, ${rt.buy} compra, ${rt.hold} mantener, ${rt.sell} vender); objetivo medio ${fmt(v(fd.targetMeanPrice))} EUR (${v(fd.targetLowPrice)}-${v(fd.targetHighPrice)}, ${v(fd.numberOfAnalystOpinions)} objetivos) [${fYahoo}].`,
  `MarketScreener (página con datos del 30-nov-2026): ventas 16.613 / 17.868 / 19.082 M EUR, EBITDA 7.482 / 8.041 / 8.608 M, EBIT 6.632 / 7.103 / 7.603 M, BPA 43,38 / 47,47 / 51,72 EUR y DPA 18,46 / 20,65 / 22,48 EUR en 2026e-2028e [2].`,
];

// Bolsa
const bb = bol.bolsa;
Object.assign(D.bolsa, {
  tipo_rentabilidad: bb.tipo_rentabilidad, rentabilidades: bb.rentabilidades, anual: bb.anual,
  beta: bb.beta, volatilidad_pct: bb.volatilidad_pct, max_drawdown_pct: bb.max_drawdown_pct, posicion_corta_pct: null,
  comentario: `Hermès pierde un 39,6 % en 2026 con dividendos (hasta el 7-dic), frente al +5,5 % del CAC 40 y el −3,5 % del ETF de lujo mundial; a 3 y 5 años pierde un 12,5 % y un 3,9 % anual, frente a ganancias del índice del 7,1 % y del 6,5 % [1]. Es la peor caída de su historia bursátil: −55,9 % desde el máximo del 14-feb-2025 hasta el mínimo de cierre del 20-nov-2026 (1.225,50 EUR) [1]. Las caídas llegan con sus publicaciones (−8,2 % el 15-abr, −11,0 % el 29-jul, −4,9 % el 22-oct) y con el sector: −5,1 % el 17-nov con un dato chino de joyería (−28,7 %) y el lujo en bloque a la baja [1, ${f17n}]. Entre el 28-oct y el 5-nov rebotó un 10 % (1.387 EUR), sin noticia propia, y lo ha devuelto [1]. La caída es de múltiplo, no de beneficio: el BPA de los últimos doce meses (43,00 EUR) es casi el de 2024 [9]. Beta mensual a cinco años de 1,56 frente al CAC 40 con dividendos (1,22 la semanal ajustada) [1].`,
  extra: [
    'Rentabilidades y beta con el ETF del CAC 40 con dividendos (CAC.PA) y el ETF de lujo mundial (GLUX.PA), hasta el 7-dic-2026 [1].',
    `Betas frente al CAC 40: mensual 5 años ${bol.betas.mensual_5a}; semanal 5 años ${bol.betas.semanal_5a}; semanal 2 años ${bol.betas.semanal_2a}; ajustadas ${bol.betas.ajustada_mensual_5a} (mensual) y ${bol.betas.ajustada_semanal_5a} (semanal) [1]. Beta sectorial de Damodaran (Europa, confección y lujo, ene-2026): 0,78 desapalancada y corregida por caja [${fBeta}].`,
    'Posiciones cortas: sin posición corta neta publicada por la AMF (umbral del 0,5 %) en el registro consultado el 21-oct-2026; el 7-dic el repositorio de datos públicos no respondió [C9].',
  ],
});
D.bolsa.contexto = {
  movimiento: { fecha: '2026-12-07', var_1m_pct: -6.9, var_3m_pct: -10.0, var_6m_pct: -25.3, var_12m_pct: -40.4, dist_max_52s_pct: -43.4, dist_min_52s_pct: 3.5, dist_max_historico_pct: -55.3, tendencia: 'bajista', volatilidad_60d_pct: 30,
    avisos: ['P5 Un 18 % por debajo de la media de 200 sesiones (tendencia bajista); a un 3,5 % del mínimo de cierre de 52 semanas (1.225,50 EUR del 20-nov)'] },
  movimientos_fuertes: [
    { periodo: '2026-11-17 a 2026-11-20', var_pct: -9.2, causa: `Del 16 al 20-nov la acción pasa de 1.349,5 a 1.225,5 EUR (mínimo de cierre en 52 semanas): −5,1 % el 17-nov, con el lujo en bloque a la baja, un mal cierre de Wall Street y un dato chino de ventas de joyería del −28,7 % [1, ${f17n}]. No hubo noticia propia de Hermès. La causa (China y el sector) ya está en la tesis y en el bajista.`, veredicto: 'no cambia', condicion: null },
    { periodo: '2026-10-28 a 2026-11-05', var_pct: 10.1, causa: `Rebote de 1.259,5 a 1.387 EUR sin noticia propia, tras la compra de H51 del 28-oct y la de Thod 15 del 22-23 oct [1, ${fDD}]. Es una subida: no cambia el veredicto.`, veredicto: 'no cambia', condicion: null },
    { periodo: '2026-10-22 y 23', var_pct: -8.7, causa: 'Ingresos del 3T26 por debajo de lo esperado (+4,3 % a tipo constante frente al 5,2 %, Asia sin Japón plana) y siete recortes de objetivo; Berenberg rebajó a Mantener [28, 39, 40]. Ya analizado en el informe del 28-oct: está en los supuestos.', veredicto: 'no cambia', condicion: null },
    { periodo: 'sep-2026 (2-sep a 1-oct)', var_pct: -15, causa: 'Recortes de objetivo de Bernstein, RBC, Oddo, LBBW, Citi y HSBC y el impuesto chino sobre los fideicomisos en el extranjero [10, 32].', veredicto: 'no cambia', condicion: null },
    { periodo: '2026-07-29', var_pct: -11, causa: 'Resultados del 1S26: Asia sin Japón +2,5 % en el 2T frente al +4 % esperado y BPA algo inferior al consenso [9, 11].', veredicto: 'no cambia', condicion: null },
  ],
  noticias: [
    { fecha: '2026-12-02', tipo: 'recomendación', hecho: `RBC baja su objetivo de 1.500 a 1.400 EUR (Sector Perform) y HSBC de 1.440 a 1.390 EUR (Mantener) [${fRBC}]. Objetivo medio de 24 analistas: ${fmt(v(fd.targetMeanPrice))} EUR (1.562,78 el 28-oct) [${fYahoo}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-12-04', tipo: 'demanda o regulador', hecho: `Presupuesto francés de 2027: el Senado repone la contribución excepcional sobre los beneficios de las grandes empresas para el ejercicio 2027 (la Asamblea la había suprimido el 27-oct por 79 votos a 77), con un rendimiento de 5.000 M EUR frente a 7.000 M en 2026; el proyecto del Gobierno fija un 31,4 % del impuesto para ventas de más de 3.000 M (41,2 % en 2026). Falta la comisión mixta [${fCEB}, ${fCEB2}, ${fCEB3}]. Lo recogemos en el caso base: tipo impositivo del 32 % en 2027e en vez del 28,5 %.`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-25', tipo: 'directivos', hecho: `Éric du Halgouët (director financiero) dona 300 acciones el 25-nov y Laurent Momméja (gerencia de Émile Hermès SAS) 20.000 el 10-nov: donaciones, no ventas [${fDD}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-18', tipo: 'rumor', hecho: `Bain-Altagamma: el lujo personal crece un 2-4 % a tipos constantes en 2026 (367.000 M EUR), con China continental en −1/−3 % y Américas en +7/9 %; para 2027, 0/+4 % [${fBain}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-13', tipo: 'accionista de referencia', hecho: `La autocartera sube a 966.430 acciones a 31-oct (833.864 a 30-sep): la recompra para los planes de empleados siguió en octubre [${fVot}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-28', tipo: 'accionista de referencia', hecho: `H51, el holding de control de la familia (ligado a Axel Dumas, al Comité Ejecutivo y al Consejo de Vigilancia), compra 30.000 acciones fuera de mercado a 1.321,01 EUR (39,6 M EUR); antes, Thod 15 compró 4.000 el 22-23 oct. En 12 meses, solo compras y donaciones de la familia y del consejo; ninguna venta [${fDD}, 41].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-26', tipo: 'recomendación', hecho: `Berenberg rebaja de Comprar a Mantener (objetivo de 1.850 a 1.230 EUR); el 22-23 oct recortaron objetivo DZ Bank, LBBW, Bernstein, RBC, Oddo BHF, Goldman y UBS [${fBere}, 39, 40].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-22', tipo: 'resultados', hecho: 'Ingresos de los nueve meses: 12.300 M EUR (+6 % a tipo constante, +3 % publicado); 3T26 +4 % a tipo constante con Asia sin Japón plana y la Gran China «estable»; Marroquinería +10,8 % en el trimestre; confirma el «objetivo ambicioso» a medio plazo [28].', veredicto: 'no cambia', condicion: null },
    { fecha: '2027-02-12', tipo: 'resultados', hecho: 'Próximos resultados: ejercicio 2026, 12-feb-2027 (calendario del comunicado del 3T26; Yahoo da la misma fecha como no estimada) [28, ' + fYahoo + '].', veredicto: 'no cambia', condicion: null },
  ],
  proximos_resultados: '2027-02-12',
  veredicto: 'no cambia',
  condicion: null,
  comentario: `La acción cae un 40,4 % en doce meses, cotiza un 18 % por debajo de su media de 200 sesiones y a un 3,5 % de su mínimo de 52 semanas (20-nov): tendencia bajista, ahora movida por el sector (China, el dato de joyería del 17-nov) más que por noticias propias [1, ${fMov}, ${f17n}]. Desde el 28-oct no ha habido colocaciones, ampliaciones, ofertas ni ventas de dirigentes: H51 compró 39,6 M EUR fuera de mercado y la empresa siguió recomprando [${fDD}, ${fVot}]. El único hecho pendiente que toca las cifras es la contribución fiscal francesa de 2027, que ya incluimos en el caso base. Los resultados del 12-feb-2027 no aplazan nada (regla 11). Veredicto: no cambia.`,
};

// Comparables: Yahoo (S&P Global) del 7-dic, en euros con el BCE del 7-dic. NTM = meses del ejercicio en curso que quedan
// (1/12 en los de cierre en diciembre; 4/12 en Richemont, que cierra en marzo) + el resto del siguiente. El EBITDA NTM no lo da
// Yahoo: estimación propia con el margen EBITDA de los últimos 12 meses y las ventas NTM del consenso.
const FX = { EUR: 1, CHF: 0.9259, HKD: 8.5116, GBP: 0.8367 };
const LISTA = [['LVMH', 'MC.PA', 'FR'], ['Kering', 'KER.PA', 'FR'], ['Richemont', 'CFR.SW', 'CH'], ['Prada', '1913.HK', 'IT'], ['Brunello Cucinelli', 'BC.MI', 'IT'], ['Moncler', 'MONC.MI', 'IT'], ["L'Oréal", 'OR.PA', 'FR'], ['Ferrari', 'RACE.MI', 'IT']];
D.comparables.empresas = LISTA.map(([nombre, t, pais]) => {
  const r = Y[t].quoteSummary.result[0];
  const p = r.price, f = r.financialData;
  const trn = Object.fromEntries(r.earningsTrend.trend.map((x) => [x.period, x]));
  const fx = FX[p.currency], fxf = FX[f.financialCurrency];
  const pxEur = v(p.regularMarketPrice) / fx, capEur = v(p.marketCap) / fx / 1e6;
  const rev = v(f.totalRevenue) / fxf / 1e6, ebitda = v(f.ebitda) / fxf / 1e6, dn = (v(f.totalDebt) - v(f.totalCash)) / fxf / 1e6, fcf = v(f.freeCashflow) / fxf / 1e6;
  const fin0 = trn['0y'].endDate; const w0 = fin0.endsWith('-03-31') ? 4 / 12 : 1 / 12;
  const nt = (k) => w0 * v(trn['0y'][k].avg) + (1 - w0) * v(trn['+1y'][k].avg);
  const bpaEur = nt('earningsEstimate') / fxf, ventasNtm = nt('revenueEstimate') / fxf / 1e6;
  const ev = capEur + dn;
  return { nombre, ticker: t, pais, capitalizacion: Math.round(capEur), ev_ventas: r2(ev / rev), ev_ebitda_ltm: r1(ev / ebitda), ev_ebitda_ntm: r1(ev / (ebitda * ventasNtm / rev)), per_ntm: r1(pxEur / bpaEur),
    crecimiento_pct: r1((Math.pow(ventasNtm / rev, 12 / 14) - 1) * 100), margen_ebitda_pct: r1((ebitda / rev) * 100), roic_pct: null, dn_ebitda: r2(dn / ebitda), fcf_yield_pct: r1((fcf / capEur) * 100) };
});
D.comparables.criterio = `Seis grupos europeos de lujo en NIIF con venta directa mayoritaria (LVMH, Richemont, Kering, Moncler, Prada y Brunello Cucinelli), L'Oréal, que compite con Hermès en perfume y belleza con una marca de calidad, y Ferrari, el otro lujo de escasez con lista de espera (entra en esta iteración; en la anterior se quedó fuera por presupuesto). Burberry (margen EBITDA del 12,5 %, en reestructuración) y EssilorLuxottica (óptica) quedan fuera por negocio. Todas las cifras son de Yahoo (S&P Global) leídas el 7-dic-2026 tras el cierre, convertidas a euros con el BCE del 7-dic [${fComp}, 37]. El EBITDA de los últimos 12 meses es el de Yahoo, no el de cada informe anual; el de los próximos 12 meses es estimación propia (margen de los últimos 12 meses × ventas del consenso). Prada cotiza en Hong Kong y publica en euros.`;
D.huecos = D.huecos.filter((h) => !/Ferrari/.test(h.campo));

// Puente (30-jun-2026, sin cambios: el 3T no trae balance) y WACC
D.valoracion.referencia_mercado = { mercado: 'S&P 500, prima implícita de Damodaran (válida para mercados desarrollados)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, ERPbymonth.xlsx, columna «ERP (T12m with sustainable payout)», fila de diciembre de 2026 (4,20 % en octubre y 4,41 % en noviembre) [6]' };
D.valoracion.extra = [
  D.valoracion.extra[0].replace('Las recompras del 3T (parte de los 160 M de los nueve meses) no se restan: menos del 0,1 % de la capitalización [28].', `Las acciones son las de 31-oct; las recompras posteriores a junio (≈ 172.000 acciones, unos 230 M EUR, estimación propia con la autocartera de 31-oct y precios de 1.250-1.450 EUR) no se restan de la caja: un 0,2 % de la capitalización [${fVot}].`),
  `WACC, datos de mercado: Bund a 10 años (Bundesbank, curva de rendimientos, vida residual 10 años) 3,29 % el 7-dic-2026 (3,42 % el 27-oct) [5]. Prima implícita de Damodaran, dic-2026: 4,62 % [6]. Beta: 1,22-1,56 frente al CAC 40 con dividendos según frecuencia y ajuste [1]; beta sectorial de Damodaran (Europa, confección y lujo) 0,78 desapalancada y corregida por caja [${fBeta}]. Sin deuda financiera: coste de la deuda ≈ tipo de los arrendamientos (2,4 %) [9].`,
  `Consenso para objetivo_12m.consenso (solo contraste): BPA 2026e ${fmt(v(y0.earningsEstimate.avg))} y 2027e ${fmt(v(y1.earningsEstimate.avg))} EUR; objetivo medio ${fmt(v(fd.targetMeanPrice))} EUR (${v(fd.targetLowPrice)}-${v(fd.targetHighPrice)}), 24 analistas, tendencia de 3 meses: recortes [${fYahoo}].`,
];
D._estado = 'terminado';
escribe('D.json', D);

// ---------------- E: foro de Boursorama y Seeking Alpha hasta el 4-dic ----------------
const E = lee('previo/E.json');
let ne = E.fuentes.length;
const eB = ++ne; E.fuentes.push({ id: eB, titulo: 'Forum HERMES INTL (RMS): lista de hilos y mensajes de noviembre y diciembre de 2026 (hasta el 4-dic)', editor: 'Boursorama', tipo: 'Foros y redes', fecha: '2026-12-07', url: 'https://www.boursorama.com/bourse/forum/1rPRMS/' });
const eC = ++ne; E.fuentes.push({ id: eC, titulo: 'Hilos «PETIT CACHOTIER» (compra de H51) y «PLUS BAS DE 3 ANS»', editor: 'Boursorama', tipo: 'Foros y redes', fecha: '2026-11', url: 'https://www.boursorama.com/bourse/forum/1rPRMS/detail/468629971/' });
const eS = ++ne; E.fuentes.push({ id: eS, titulo: 'Hermès (HESAY): titulares de análisis de oct-dic 2026 («Premium Brand, Less Premium Valuation», 31-oct; «A Price Turnaround Can Take Its Time (Rating Downgrade)», 3-dic)', editor: 'Seeking Alpha (RSS)', tipo: 'Foros y redes', fecha: '2026-12-03', url: 'https://seekingalpha.com/api/sa/combined/HESAY.xml' });
E.sentimiento.revisadas = [
  { plataforma: 'Boursorama, foro de Hermès: hilos y mensajes de noviembre y diciembre de 2026', fecha: '2026-12', n_comentarios: 60, tono: 'Negativo', resumen: `Los títulos de noviembre son de capitulación: «Pessimiste», «PLUS BAS DE 3 ANS», «On aura pris grave», con algún «Rentre 1240» de quien compra en el mínimo. El debate es si la caída es el comienzo de una crisis del lujo o una ocasión para abrir una línea; varios esperan más claridad geopolítica [${eB}, ${eC}].` },
  { plataforma: 'Boursorama, hilo sobre la compra de H51 del 28-oct', fecha: '2026-11', n_comentarios: 6, tono: 'Dividido', resumen: `Los foreros leen la compra de 30.000 acciones a 1.321 EUR como una buena señal, y a la vez notan que se hizo por encima de la cotización de esos días, fuera de mercado [${eC}].` },
  { plataforma: 'Seeking Alpha: artículos de análisis (feed)', fecha: '2026-12', n_comentarios: 4, tono: 'Negativo', resumen: `Los dos artículos desde el 28-oct son de rebaja o de cautela: la marca sigue siendo premium pero la valoración ya no, y el giro de la cotización «puede tardar» [${eS}].` },
  ...E.sentimiento.revisadas.slice(0, 4),
];
E.sentimiento.tendencia = 'Empeora';
E.sentimiento.lectura = `${E.sentimiento.lectura} En noviembre el tono empeora del enfado a la capitulación (mínimo de tres años el 20-nov) y el debate se desplaza del crecimiento al sector y a la geopolítica; la compra de H51 es lo único que se lee en positivo [${eB}, ${eC}]. El sentimiento extremo de los particulares contrasta con un consenso de analistas que sigue en «mantener» con objetivos por encima del precio.`;
E._estado = 'terminado';
escribe('E.json', E);
console.log('Notas A-E escritas. D nuevas:', { fYahoo, fComp, fBeta, fRBC, f17n, fBere, fMov, fVot, fDD, fBain, fCEB, fCEB2, fCEB3, fLux }, 'B:', nB, 'C:', C.fuentes.length, 'E:', { eB, eC, eS });
console.table(D.comparables.empresas.map((e) => ({ n: e.nombre, cap: e.capitalizacion, evv: e.ev_ventas, ltm: e.ev_ebitda_ltm, ntm: e.ev_ebitda_ntm, per: e.per_ntm, g: e.crecimiento_pct, m: e.margen_ebitda_pct, dn: e.dn_ebitda, fcf: e.fcf_yield_pct })));
console.log('acciones', ACC);
