// Notas A-E de Chemed con corte 2026-12-11. Parte de las notas del 15-oct (notas/previo/, copiadas de
// informes/chemed-2026-10-15/notas) y cambia todo lo que mueve el 3T26: LTM, trimestres, balance y puente al 30-sep,
// flujos, segmentos y KPI, guía, consenso, comparables rehechos con Yahoo del 10-dic, bolsa, gobierno (Form 4, 13G),
// sector (moratoria prorrogada, tarifa de Florida) y sentimiento. Las series anuales 2018-2025 se han vuelto a
// comprobar contra el XBRL bajado hoy (cuentas-xbrl.json idéntico en la cuenta). Ejecutar: node notas/actualizacion-dic26.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const lee = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const guarda = (letra, obj) => fs.writeFileSync(path.join(dir, `${letra}.json`), JSON.stringify(obj, null, 2) + '\n', 'utf8');
const r1 = (v) => (v == null ? null : Math.round(v * 10) / 10);
const r2 = (v) => (v == null ? null : Math.round(v * 100) / 100);
const EDGAR = 'https://www.sec.gov/Archives/edgar/data/19584';
const X = lee('cuentas-xbrl.json');
const B = lee('bolsa.json');
const Y = lee('comparables-yahoo-raw.json');
const A = lee('previo/A.json'), Bn = lee('previo/B.json'), C = lee('previo/C.json'), D = lee('previo/D.json'), E = lee('previo/E.json');

// Comprobación: la cuenta anual del XBRL de hoy es la misma que la de la nota anterior (2018-2025).
for (const c of A.financieros.cuenta) {
  const x = X.financieros.cuenta.find((z) => z.periodo === c.periodo);
  for (const k of ['ingresos', 'ebit', 'beneficio_neto', 'bpa']) if (x && Math.abs((x[k] ?? 0) - (c[k] ?? 0)) > 0.11) console.log('DIFERENCIA', c.periodo, k, x[k], c[k]);
}

// ------------------------------------------------------------------ A. Cuentas
A.fuentes.push(
  { id: 17, titulo: 'Chemed Reports Third-Quarter 2026 Results (8-K, anexo 99)', editor: 'Chemed Corporation (SEC)', tipo: 'Primaria', fecha: '2026-10-27', url: `${EDGAR}/000001958426000022/che-20261027xex99.htm` },
  { id: 18, titulo: 'Chemed Corporation, Form 10-Q del tercer trimestre de 2026 (balance, recompras, litigios, concentración de cobros, compras de franquicias)', editor: 'Chemed Corporation (SEC)', tipo: 'Primaria', fecha: '2026-10-29', url: `${EDGAR}/000001958426000024/che-20260930x10q.htm` },
  { id: 19, titulo: 'Chemed (CHE) Q3 2026 Earnings Call Transcript', editor: 'The Motley Fool', tipo: 'Prensa', fecha: '2026-10-28', url: 'https://www.fool.com/earnings/call-transcripts/2026/10/28/chemed-che-q3-2026-earnings-call-transcript/' },
  { id: 20, titulo: 'Chemed at BofA home care conference: growth balanced with caution (resumen de la conferencia del 8-dic-2026)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.investing.com/news/transcripts/chemed-at-bofa-home-care-conference-growth-balanced-with-caution-93CH-5074530' },
  { id: 21, titulo: 'Chemed at UBS Global Healthcare Conference: growth offsets pressure (conferencia del 9-nov-2026)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-11-09', url: 'https://uk.investing.com/news/stock-market-news/chemed-at-ubs-global-healthcare-conference-growth-offsets-pressure-93CH-4968942' },
);
// LTM a sep-26 = 2025 + 9M26 − 9M25 [1, 17]. EBIT = resultado de explotación; EBITDA = EBIT + amortizaciones (D&A del estado de flujos).
// No recurrentes en el LTM: 6,8 (2025) + 9,5 (litigios 7,56 y costes de compras 1,96 en 9M26) − 5,5 (litigios 2,85 y «otros» 2,67 en 9M25) = 10,8.
A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 2661.1, ebitda: 438.4, ebit: 370.8, beneficio_neto: 282.4, bpa: 20.88, dpa: 2.50, dpa_extraordinario: 0, fcf: 295.5, participadas_en_ebitda: null, no_recurrentes_en_ebitda: 10.8 };
A.financieros.comentario = 'Chemed pasó de 1.783 M USD de ventas en 2018 a 2.530 M en 2025 (5,1 % anual), casi todo orgánico: las compras son pequeñas (Covenant Care en 2024 por 85 M y franquicias de Roto-Rooter) [1, 4]. El crecimiento no ha sido lineal: VITAS saltó en 2020 con la pandemia (1.335 M y 294,9 M de EBIT), cayó en 2021-2022 por la falta de personal de enfermería (155,1 M de EBIT en 2022) y volvió a 1.630 M en 2025; Roto-Rooter creció de 745 M en 2020 a 949 M en 2023 y después se quedó plano (900 M en 2024 y 2025) con el EBIT del segmento a la baja: 226,8 M en 2023, 194,5 M en 2024 y 160,8 M en 2025 [1, 2, 3]. El margen EBIT del grupo bajó del 15,1 % de 2024 al 13,4 % de 2025 por el tope de Medicare de Florida (27,2 M de ingresos menos) y por la publicidad en internet de Roto-Rooter [1, 7]. **2026 se acelera**: en los nueve primeros meses las ventas suben un 6,9 % (2.021,7 M) y el resultado de explotación un 13,7 % (270,2 M); en el 3T26, un 10,6 % y un 29,0 %, con VITAS +12,2 % (censo +9,4 %) y Roto-Rooter +7,5 % (5,5 % a tiendas iguales, el resto franquicias recompradas) [17]. Los doce meses hasta septiembre suman 2.661 M de ventas, 370,8 M de EBIT y un BPA publicado de 20,88 USD.';
A.financieros.ajustes = 'Usamos las cifras publicadas (US GAAP). La empresa da un BPA ajustado que suma el gasto en opciones sobre acciones (24,3 M en 9M26; 32,7 M en 2025), la amortización de derechos de franquicia recomprados (7,1 M en 9M26), el incentivo a largo plazo (6,9 M), litigios (7,6 M) y costes de compras (2,0 M), y quita efectos fiscales: 18,47 USD frente a 15,43 publicados en 9M26 y 21,55 frente a 18,34 en 2025 [17, 7]. No lo usamos: las opciones son un coste recurrente (≈ 1,2 % de las ventas). Como no recurrentes dentro del EBITDA solo devolvemos litigios, indemnizaciones, costes de compras y «otros»: 2,1 M en 2023, 6,5 M en 2024, 6,8 M en 2025 y 10,8 M en el LTM a septiembre de 2026 (7,5 M de acuerdos judiciales en el 3T26, uno de 6,0 M por un siniestro de responsabilidad civil) [7, 11, 17, 18]. El ajuste a valor de mercado de la compensación diferida va en gastos generales y se compensa con el mismo importe en otros ingresos financieros (9,7 M en 9M26) [17]. 2018-2025 sin cambios de perímetro relevantes; las franquicias recompradas en 2026 (96 M) entran en el balance del 30-sep y solo en parte en la cuenta [18].';
A.trimestres.items = [
  { periodo: '4T24', ingresos: 640.0, crecimiento_pct: 9.2, crecimiento_organico_pct: null, ebitda: 136.5, margen_ebitda_pct: 21.3, bpa: 6.02, vs_consenso: null },
  { periodo: '1T25', ingresos: 646.9, crecimiento_pct: 9.8, crecimiento_organico_pct: null, ebitda: 112.0, margen_ebitda_pct: 17.3, bpa: 4.86, vs_consenso: null },
  { periodo: '2T25', ingresos: 618.8, crecimiento_pct: 3.8, crecimiento_organico_pct: null, ebitda: 87.8, margen_ebitda_pct: 14.2, bpa: 3.57, vs_consenso: 'Inferior' },
  { periodo: '3T25', ingresos: 624.9, crecimiento_pct: 3.1, crecimiento_organico_pct: null, ebitda: 100.2, margen_ebitda_pct: 16.0, bpa: 4.46, vs_consenso: null },
  { periodo: '4T25', ingresos: 639.3, crecimiento_pct: -0.1, crecimiento_organico_pct: null, ebitda: 122.3, margen_ebitda_pct: 19.1, bpa: 5.48, vs_consenso: 'Inferior' },
  { periodo: '1T26', ingresos: 657.5, crecimiento_pct: 1.6, crecimiento_organico_pct: null, ebitda: 106.2, margen_ebitda_pct: 16.2, bpa: 4.84, vs_consenso: 'Superior' },
  { periodo: '2T26', ingresos: 673.3, crecimiento_pct: 8.8, crecimiento_organico_pct: null, ebitda: 110.1, margen_ebitda_pct: 16.4, bpa: 5.13, vs_consenso: 'Superior' },
  { periodo: '3T26', ingresos: 690.9, crecimiento_pct: 10.6, crecimiento_organico_pct: null, ebitda: 116.2, margen_ebitda_pct: 16.8, bpa: 5.45, vs_consenso: 'Superior' },
];
A.trimestres.ultima_presentacion = 'EBITDA de los trimestres = el que publica la empresa (beneficio + intereses + impuestos + amortizaciones), sin sus ajustes; «vs consenso» compara el BPA ajustado con el consenso previo (3T26: 6,75 USD frente a 6,44 de Yahoo y 6,44 de Seeking Alpha) [17, 5-12]. En el 3T26 (27-28-oct) VITAS volvió a ser el motor: censo medio diario +9,4 % (24.428), altas +7,2 %, estancia media de 103,5 días frente a 109,7 y margen EBITDA ajustado sin tope del 20,2 % (+318 pb) gracias a contener los gastos centrales (−2,1 M) y a ajustar plantillas con herramientas electrónicas [17, 19]. Florida cerró el año del tope 2026 con más de 34 M de colchón y la empresa no espera tope allí en el año 2027; el resto de programas quedó 3 M por debajo de lo previsto [19]. La guía de BPA ajustado pasa a «en o algo por encima» de la parte alta (25,75 USD), sin desglose por negocio: la dirección dijo que no quiere seguir cambiando la guía cada trimestre [17, 19]. Roto-Rooter creció un 7,5 % (5,5 % a tiendas iguales), pero su margen ajustado bajó 213 pb al 20,6 %: los contactos gratuitos cayeron otro 11,8 %, los de pago son el 60 % (56 % un año antes) y el marketing subió 4,3 M; además, 1,4 M más de combustible y las franquicias recompradas, con márgenes de un dígito [19]. Los analistas preguntaron por la presión salarial de enfermería (la dirección dice que no tiene problemas para contratar), por la cartera de franquicias por recomprar (quedan «un puñado» de las grandes) y por la IA en la captación; McNamara respondió que el trabajo medio de 1.500 USD es de urgencia y no de bricolaje, y que la mitad de los clientes repite [19]. Evitaron dar cifras de 2027: el presupuesto no está hecho [19]. Frente al 2T26, el discurso de Roto-Rooter pasa de «nueva normalidad» a crecer por compras; en la conferencia de BofA del 8-dic añadieron que el margen de VITAS volverá al 18,5-19,5 % en 2027 y su crecimiento al 5-7 % [20].';
A.balance.vencimientos = [{ anio: '2031', importe: 236 }];
A.balance.liquidez = 'Caja de 48,4 M al 30-sep-2026 y 166,7 M sin disponer de la línea revolving de 450 M (abril de 2026, cinco años, SOFR + 100 pb, con 250 M de ampliación posible) tras 47,3 M de avales; 236 M dispuestos [17, 18]. La dirección habló de unos 130 M de deuda a principios de diciembre [20].';
A.balance.otros_pasivos = 'Los arrendamientos son operativos (144 M de pasivo al cierre de 2025 y 156,2 M en septiembre de 2026); su gasto está dentro del EBITDA y no van al puente [1, 17]. Los planes de compensación diferida (142,4 M de pasivo) están cubiertos por inversiones en fideicomiso de 144,8 M [17]. Seguros devengados de 77,0 M (responsabilidad profesional, accidentes de trabajo y flota; +15 M en 2026 por un acuerdo de 6,0 M en un siniestro) [18]. El crédito exige un apalancamiento máximo de 3,5 veces y una cobertura de intereses mínima, con holgura amplia (deuda de 236 M frente a un EBITDA de 438 M) [18]. La auditoría de nivel de cuidados de 2022 (50,3 M) se resolvió a favor de VITAS en 2025; las demandas por el ciberataque de octubre de 2025 se han pactado por un importe no material cubierto por el seguro [18]. Más revisiones de expedientes por parte de reguladores estatales y federales (12-14 M de ingresos revisados de más) elevan las deducciones contractuales a 7,7 M en el 3T26 frente a 3,6 M [17, 19].';
A.balance.comentario = 'El circulante comercial es pequeño (clientes 254,9 M y proveedores 65,3 M en septiembre de 2026) y depende del calendario de pagos de Medicare, que paga más de 63 M cada dos viernes: los clientes suben 72,3 M desde diciembre por esa fecha [18]. El 72 % de los cobros pendientes de VITAS es de Medicare y el 25 % de Medicaid [18]. La deuda va y viene con las recompras y las compras: 185 M en 2021 tras recomprar 576 M, cero de 2023 a 2025 y 236 M en septiembre de 2026 tras recomprar 353,6 M y gastar 96,1 M en franquicias en nueve meses [4, 18]. El patrimonio neto baja (1.119 M en 2024, 979 M en 2025 y 861,4 M en septiembre de 2026) porque la autocartera acumulada ya suma 4.008 M [17]. Deuda neta de 187,6 M en septiembre de 2026, 0,43 veces el EBITDA de los últimos doce meses.';
A.flujos.comentario = 'La conversión de beneficio en caja es alta y estable: flujo operativo de 388 M en 2025 frente a 265 M de beneficio, con un capex de 62,8 M (2,5 % de las ventas, por debajo de las amortizaciones de 64,8 M) [1, 4]. En 9M26 el flujo operativo baja a 229,6 M (254,7 M en 9M25) por el calendario de cobros de Medicare (clientes +71,3 M), que se compensa en los meses siguientes [17, 18]; en los doce meses a septiembre el flujo libre es de 295,5 M (363,2 M operativos menos 67,7 M de capex). 2020 está inflado (489 M) por el aplazamiento de cotizaciones y los fondos de la ley CARES; 2024 incluye 97,4 M de compras (Covenant Care, 85 M) [1, 4]. El capex es casi todo de mantenimiento (vehículos, equipos y sistemas de Roto-Rooter; oficinas y unidades de VITAS); la recompra de franquicias es la inversión de crecimiento: 96,1 M en 9M26, de ellos 62,5 M por territorios de California con 12 millones de habitantes y 50-55 M de ventas [17, 19]. Entre 2018 y 2025 la empresa generó unos 2.830 M de flujo operativo y dedicó 1.981 M a recompras y 216 M a dividendos [4].';
A.calidad.comentario = 'Cuentas sin cambios de criterio relevantes en 2018-2025 ni en 2026. Las partidas de juicio son el tope de Medicare (la empresa estima por número de proveedor la devolución y la resta de los ingresos: 27,2 M en 2025, 3,7 M en 9M26), las concesiones implícitas de precio y las deducciones contractuales en los cobros de Medicare y Medicaid (7,7 M en el 3T26 frente a 3,6 M, por más revisiones de expedientes) y los seguros de responsabilidad [1, 17, 19]. El gasto en opciones (24,3 M en 9M26, 12 % del beneficio) y el incentivo a largo plazo se excluyen del BPA ajustado que usa la empresa y que mide el variable de la dirección [17, 1]. No hay deterioros del fondo de comercio (754,8 M en septiembre, +87,8 M por seis compras de franquicias en 2026) [18]. El tipo efectivo es estable (25,7 % en 9M26, 24-25 % en 2020-2025) [17, 4].';
A.calidad.senales = [
  { senal: 'BPA ajustado de la empresa muy por encima del publicado', nivel: 'Media', comentario: 'Diferencia de 3,04 USD por acción en 9M26 (19,7 %) y de 3,21 en 2025, casi toda por opciones; el variable se mide con el ajustado [17, 7].' },
  { senal: 'Más deducciones por revisiones de reguladores', nivel: 'Baja', comentario: 'Deducciones contractuales de 7,7 M en el 3T26 frente a 3,6 M; la empresa espera que sigan un tiempo y dice que suele ganar los recursos [17, 19].' },
  { senal: 'Tope de Medicare como estimación contable', nivel: 'Baja', comentario: 'Se estima por proveedor y año del Gobierno; 3,7 M en 9M26 y cinco números de proveedor con tope (6,1 M en el año) [17].' },
  { senal: 'Ciberataque de octubre de 2025 con acceso a datos de pacientes', nivel: 'Baja', comentario: 'Demandas colectivas pactadas por un importe no material cubierto por el seguro [18].' },
];
A.capital.politica = 'Prioridades declaradas: compras de franquicias de Roto-Rooter y de hospicios en estados con licencia previa, recompras cuando la oportunidad lo justifica y un dividendo creciente [19]. El dividendo trimestral pasó de 0,60 a 0,70 USD en agosto de 2026 (+16,7 %) y se repitió en noviembre [16, 17]. En los doce meses hasta septiembre de 2026 recompró 1.235.000 acciones a 427,62 USD de media (el 8,7 % del capital); en el 3T26, 125.000 a 528,24 USD; quedaban 73,7 M de autorización [17, 18]. La dirección dice que comprará 50.000-100.000 acciones cada trimestre sea cual sea el precio [20, 21].';
A.capital.adquisiciones = [
  { anio: '2026', objetivo: 'Territorios de franquicia de Roto-Rooter en California (Sacramento, San Diego y otros; 12 millones de habitantes)', importe: 62.5, ev_ebitda: null, financiacion: 'Línea de crédito', resultado: '50-55 M de ventas anuales antes de la compra y margen EBITDA inferior al 10 %: en 2027 añaden 30-35 M de ventas y menos de 4 M de EBITDA; integración en 12-18 meses [19].' },
  { anio: '2026', objetivo: 'Otras cinco franquicias de Roto-Rooter (Texas, California, Nueva York)', importe: 33.5, ev_ebitda: null, financiacion: 'Caja y línea de crédito', resultado: 'San Francisco y Fort Worth aportan 5-5,5 M de ventas en 2026 [6, 18].' },
  { anio: '2024', objetivo: 'Covenant Care (hospicios y una residencia en el norte de Florida)', importe: 85.0, ev_ebitda: null, financiacion: 'Caja', resultado: 'Integrada en VITAS Florida; las altas de hospital en Florida llevaron al tope de Medicare de 2025 (27,2 M) [1, 7].' },
  { anio: '2024', objetivo: 'Tres franquicias de Roto-Rooter (Nueva Jersey, Texas, Kentucky)', importe: 12.4, ev_ebitda: null, financiacion: 'Caja', resultado: 'Integradas como sucursales propias [1].' },
  { anio: '2019', objetivo: 'Franquicias de Roto-Rooter (incluida la de mayor tamaño)', importe: 138.0, ev_ebitda: null, financiacion: 'Caja y deuda', resultado: 'Roto-Rooter creció de 745 M de ventas en 2020 a 949 M en 2023 [3, 4].' },
];
A.capital.comentario = 'Chemed es una asignadora de capital consistente: entre 2018 y 2025 recompró 1.981 M y redujo las acciones diluidas de 16,8 a 14,5 M, y a 13,1 M en el 3T26 [4, 17]. Las compras son pequeñas y cerca del negocio; la de 2026 (96 M en franquicias) es la mayor desde 2019 y la dirección pide no extrapolarla [19]. El punto débil es el precio de las recompras: compró a 459 USD de media en 2025, a 395 en el 1T26 y a 528 en el 3T26, este último por encima de nuestro valor intrínseco [1, 18]. Sin dilución para comprar; la deuda subió a 236 M (0,5 veces el EBITDA) para financiar recompras y franquicias [18].';
const seg = (n) => A.negocio.segmentos.find((s) => s.nombre === n);
// Segmentos: los ejercicios cerrados (2020-2025) no cambian; se añade el LTM en los KPI y en el comentario, no en la serie anual.
A.negocio.kpis = [
  { kpi: 'VITAS: censo medio diario (pacientes)', valor_anterior: '22.327 (3T25)', valor_actual: '24.428 (3T26)', variacion: '+9,4 %', comentario: 'Cerca de 25.000 en noviembre según la dirección [17, 21].' },
  { kpi: 'VITAS: altas de pacientes', valor_anterior: '17.714 (3T25)', valor_actual: '18.995 (3T26)', variacion: '+7,2 %', comentario: 'Hospitales 42,3 % de las altas en Florida (objetivo 42-45 %); el resto de orígenes +11,1 % [19].' },
  { kpi: 'VITAS: estancia media (días)', valor_anterior: '109,7 (3T25)', valor_actual: '103,5 (3T26)', variacion: '−5,7 %', comentario: 'Mediana de 17 días; estancias más cortas alejan el tope de Medicare [17].' },
  { kpi: 'VITAS: tope de Medicare (M USD, 9 meses)', valor_anterior: '24,8 (9M25)', valor_actual: '3,7 (9M26)', variacion: '−85 %', comentario: 'Florida cerró el año del tope 2026 con más de 34 M de colchón [17, 19].' },
  { kpi: 'VITAS: margen EBITDA ajustado sin tope', valor_anterior: '17,0 % (3T25)', valor_actual: '20,2 % (3T26)', variacion: '+318 pb', comentario: 'La dirección lo ve en el 18,5-19,5 % en 2027 [17, 20].' },
  { kpi: 'Roto-Rooter: contactos de pago sobre el total', valor_anterior: '56 % (3T25)', valor_actual: '60 % (3T26)', variacion: '+4 pp', comentario: 'Contactos gratuitos −11,8 %; contactos totales planos [19].' },
  { kpi: 'Roto-Rooter: margen EBITDA ajustado', valor_anterior: '22,7 % (3T25)', valor_actual: '20,6 % (3T26)', variacion: '−213 pb', comentario: 'Marketing +4,3 M, combustible +1,4 M y franquicias con margen de un dígito [17, 19].' },
  { kpi: 'Roto-Rooter: ventas comerciales de sucursales (M USD)', valor_anterior: '55,0 (3T25)', valor_actual: '59,9 (3T26)', variacion: '+9,0 %', comentario: 'Residencial +5,2 % (158,8 M) [17].' },
];
A.huecos = (A.huecos ?? []).concat([
  { seccion: 'negocio', campo: 'segmentos del LTM a septiembre de 2026', tipo: 'Complemento', intentos: '1) 8-K del 3T26 (segmentos de 3 y 9 meses, sin LTM); 2) 10-Q del 3T26 (igual); 3) cálculo propio posible, pero la serie anual solo admite ejercicios cerrados', decision: 'Omitido' },
]);
guarda('A', A);

// ------------------------------------------------------------------ B. Sector y competencia
Bn.fuentes.push(
  { id: 9, titulo: 'CMS Extends Medicare Home Health, Hospice Moratorium (seis meses más; permite nuevos centros a los ya inscritos)', editor: 'Home Health Care News', tipo: 'Prensa', fecha: '2026-11-12', url: 'https://homehealthcarenews.com/2026/11/cms-extends-medicare-home-health-hospice-moratorium/' },
  { id: 10, titulo: 'Chemed at UBS Global Healthcare Conference: growth offsets pressure (suspensión de 800 números de proveedor de hospicio)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-11-09', url: 'https://uk.investing.com/news/stock-market-news/chemed-at-ubs-global-healthcare-conference-growth-offsets-pressure-93CH-4968942' },
  { id: 11, titulo: 'Chemed at BofA home care conference: growth balanced with caution (tarifa de Florida 2027 +0,9 %)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.investing.com/news/transcripts/chemed-at-bofa-home-care-conference-growth-balanced-with-caution-93CH-5074530' },
  { id: 12, titulo: 'Yahoo Finance: cuentas de los últimos doce meses de ADUS, PNTG, EHC, ROL y FTDR (10-dic-2026)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/' },
  { id: 13, titulo: 'Chemed (CHE) Q3 2026 Earnings Call Transcript', editor: 'The Motley Fool', tipo: 'Prensa', fecha: '2026-10-28', url: 'https://www.fool.com/earnings/call-transcripts/2026/10/28/chemed-che-q3-2026-earnings-call-transcript/' },
);
Bn.negocio.clientes = 'En VITAS el cliente que paga es el Gobierno: más del 90 % de los ingresos viene de Medicare y más del 95 % de Medicare y Medicaid [3]. No hay contratos plurianuales: el poder de precio es nulo (la tarifa la fija la CMS: +2,3 % de media nacional para el año fiscal 2027, pero solo +0,9 % en Florida, su mayor mercado, por el índice salarial) y la palanca es el volumen y la mezcla de altas [2, 11]. Los pacientes llegan de hospitales (42,3 % de las altas en Florida en el 3T26), domicilios, residencias asistidas y residencias de mayores [13]. En Roto-Rooter, clientes particulares muy dispersos (más de la mitad repite) y empresas atendidas por 36 gestores comerciales, cuyas sucursales crecen un 10,9 % en comercial frente al 4,8 % de las demás [13]. Roto-Rooter subió precios por encima de la inflación en 2021-2023; para 2027 la dirección espera una subida media del 1,5-2 % [3, 11].';
Bn.sector.drivers = Bn.sector.drivers.map((d) => d.driver.startsWith('Lucha contra el fraude')
  ? { ...d, evidencia: 'Moratoria nacional a nuevos hospicios desde el 13-may-2026, prorrogada seis meses en noviembre (ahora deja abrir centros nuevos a los ya inscritos, como VITAS); la CMS ha suspendido unos 800 números de proveedor, casi 600 en California [4, 9, 10].' }
  : d.driver.startsWith('Tarifas de Medicare') ? { ...d, evidencia: '+2,3 % para el año fiscal 2027 (cesta 3,2 % menos 0,9 de productividad), pero +0,9 % en Florida; MedPAC pidió congelar la de 2027 por un margen medio del 8,0 % en 2023 [1, 2, 11].' }
  : d.driver.startsWith('Captación digital') ? { ...d, evidencia: 'Roto-Rooter: contactos gratuitos −11,8 % y de pago 60 % del total en el 3T26; marketing del 7 % al 9 % de las ventas [13, 10].' } : d);
Bn.sector.regulacion = 'Lo que mueve las cifras: la tarifa anual de la CMS (+2,3 % de media desde el 1-oct-2026, +0,9 % en Florida) y el tope por beneficiario (36.174,75 USD en el año del Gobierno 2027) [2, 11]; la recomendación de MedPAC de congelar la tarifa de 2027, que la CMS no siguió [1, 2]; la moratoria a nuevos hospicios desde el 13-may-2026, prorrogada en noviembre otros seis meses y suavizada para los ya inscritos [4, 9]; la suspensión de unos 800 números de proveedor por fraude, sobre todo en California [10]; el índice de variación de servicios (SSVI) y el anexo obligatorio a la elección de hospicio, que aumentan la vigilancia de las estancias largas [2]; y la Ley de Reclamaciones Falsas, con la que VITAS pactó 75 M en 2017 [3]. La próxima propuesta de tarifa (año fiscal 2028) se espera en abril de 2027.';
Bn.competencia.amenazas = 'Tres amenazas, de más a menos probable. Primero, la captación de Roto-Rooter: los contactos gratuitos siguen cayendo (−11,8 % en el 3T26) y los de pago ya son el 60 %; el marketing pasó del 7 % al 9 % de las ventas y la dirección lo llama «nueva normalidad» [13, 10]. Cada punto de margen del segmento son unos 9 M de EBITDA. Segundo, la regulación de Medicare: una congelación de tarifas como la que pidió MedPAC, o la subida baja de Florida (+0,9 % en 2027), toca directamente dos tercios del beneficio de los segmentos [1, 11]. Tercero, más auditorías: la lucha contra el fraude ya eleva las revisiones de expedientes de VITAS en 12-14 M de ingresos [13].';
Bn.sector.tendencias = Bn.sector.tendencias.replace('Roto-Rooter ya paga el 59 % de sus contactos', 'Roto-Rooter ya paga el 60 % de sus contactos').replace('[7, 8]', '[13, 8]');
Bn.negocio.como_gana_dinero = Bn.negocio.como_gana_dinero.replace('(rutinario a domicilio 188,62 USD de media en el 2T26; cuidados intensivos 1.152 USD)', '(rutinario a domicilio 187,69 USD de media en el 3T26; cuidados intensivos 1.147 USD)').replace('la publicidad (77,1 M en 2025)', 'la publicidad (77,1 M en 2025, ya un 9 % de las ventas en 2026)');
// Competidores cotizados: ventas y margen EBIT de los últimos doce meses a sep-26 (Yahoo, 10-dic) [12].
for (const c of Bn.competencia.competidores) {
  if (!c.ticker || !Y[c.ticker]) continue;
  const rev = Y[c.ticker].q.financialData.totalRevenue.raw, oi = Y[c.ticker].ts.trailingOperatingIncome?.at(-1)?.v;
  c.ingresos = Math.round(rev / 1e6); if (oi) c.margen_ebit_pct = r1(100 * oi / rev);
  c.comentario = c.comentario.replace('[6]', '[12]').replace('[6, 8]', '[12, 8]');
}
Bn.fuentes = Bn.fuentes.filter((f) => f.id !== 6);
guarda('B', Bn);

// ------------------------------------------------------------------ C. Equipo y gobierno
C.fuentes.push(
  { id: 8, titulo: 'SEC EDGAR: Form 4 de Chemed presentados entre el 11-dic-2025 y el 11-dic-2026 (herramientas/form4.mjs)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-12-11', url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000019584&type=4' },
  { id: 9, titulo: 'Schedule 13G de AQR Capital Management sobre Chemed (7,25 % a 30-jun-2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-08-12', url: `${EDGAR}/000116755726000134/xslSCHEDULE_13G_X02/primary_doc.xml` },
  { id: 10, titulo: 'Chemed Reports Third-Quarter 2026 Results (8-K; guía de BPA ajustado en o algo por encima de 25,75)', editor: 'Chemed Corporation (SEC)', tipo: 'Primaria', fecha: '2026-10-27', url: `${EDGAR}/000001958426000022/che-20261027xex99.htm` },
  { id: 11, titulo: 'Chemed at BofA home care conference: growth balanced with caution (activista sin pedir la separación)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.investing.com/news/transcripts/chemed-at-bofa-home-care-conference-growth-balanced-with-caution-93CH-5074530' },
);
C.directivos.historial_guidance = [
  { anio: '2024', guia: 'BPA ajustado 23,00-23,15 USD (revisada en el 3T)', real: '23,13 USD', cumplida: 'Sí' },
  { anio: '2025', guia: 'BPA ajustado 24,95-25,45 USD (febrero), rebajada a 22,00-22,30 (julio)', real: '21,55 USD', cumplida: 'No' },
  { anio: '2026', guia: 'BPA ajustado 23,25-24,25 USD (febrero), subida a 24,00-24,75 (abril), a 25,00-25,75 (julio) y a «en o algo por encima» de 25,75 (octubre)', real: '18,47 USD en 9M26 (en curso; consenso del año 25,78)', cumplida: 'Parcial' },
];
C.directivos.comentario = 'Equipo muy estable y de larga trayectoria, con un historial de cumplir la guía salvo en 2025, cuando el tope de Medicare de Florida obligó a rebajarla un 12 % en julio y la empresa tampoco llegó a la parte baja [5]. El cambio en VITAS (julio de 2025) ha funcionado: tres subidas de guía en 2026 y un margen de VITAS del 20,2 % en el 3T26 [10]. La sucesión sigue siendo la gran pregunta: el consejero delegado tiene 72 años, lleva 25 en el cargo y no hay un sucesor anunciado; su hijo es vicepresidente y director de estrategia [1]. El rechazo del voto de remuneración en mayo de 2026 y la entrada de Barington apuntan a que los accionistas quieren cambios [2, 6]; en diciembre la dirección dijo que el activista no pide separar los negocios [11].';
C.gobierno.accionistas = [
  { nombre: 'The Vanguard Group', pct: 11.28, tipo: 'Institucional', variacion: 'Según 13G de feb-2024 [1]' },
  { nombre: 'BlackRock', pct: 9.4, tipo: 'Institucional', variacion: 'Según 13G de ene-2024 [1]' },
  { nombre: 'AQR Capital Management', pct: 7.25, tipo: 'Institucional', variacion: 'Nuevo 13G de ago-2026 (a 30-jun-2026) [9]' },
  { nombre: 'Consejeros y directivos (con opciones y fundación)', pct: 3.33, tipo: 'Directivos', variacion: 'Ventas periódicas del consejero delegado [1, 8]' },
  { nombre: 'Barington Capital', pct: null, tipo: 'Activista', variacion: 'Entra en junio de 2026 y pide una revisión estratégica en julio; sin 13D en EDGAR [6]' },
];
C.gobierno.insiders = [
  { fecha: '2026-11-27', persona: 'George J. Walsh III (presidente del consejo)', operacion: 'Venta', acciones: 300, importe: 0.17 },
  { fecha: '2026-11-11', persona: 'Spencer S. Lee (vicepresidente ejecutivo)', operacion: 'Venta', acciones: 1000, importe: 0.55 },
  { fecha: '2026-11-03', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 2000, importe: 1.08 },
  { fecha: '2026-11-02', persona: 'Spencer S. Lee (vicepresidente ejecutivo)', operacion: 'Venta', acciones: 920, importe: 0.49 },
  { fecha: '2026-09-28', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 2000, importe: 1.03 },
  { fecha: '2026-09-18', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 2000, importe: 1.00 },
  { fecha: '2026-08-21', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 2000, importe: 1.08 },
  { fecha: '2026-08-21', persona: 'Spencer S. Lee (vicepresidente ejecutivo)', operacion: 'Venta', acciones: 1000, importe: 0.54 },
  { fecha: '2026-08-03', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 2000, importe: 1.08 },
  { fecha: '2026-07-31', persona: 'Patrick P. Grace (consejero)', operacion: 'Venta', acciones: 190, importe: 0.10 },
  { fecha: '2026-06-09', persona: 'Andrea R. Lindell (consejera)', operacion: 'Venta', acciones: 1347, importe: 0.60 },
  { fecha: '2026-05-29', persona: 'George J. Walsh III (presidente del consejo)', operacion: 'Venta', acciones: 500, importe: 0.22 },
  { fecha: '2026-05-01', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 2000, importe: 0.84 },
  { fecha: '2026-03-27', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 1500, importe: 0.55 },
  { fecha: '2026-03-12', persona: 'Kevin J. McNamara (consejero delegado)', operacion: 'Venta', acciones: 2000, importe: 0.81 },
];
C.gobierno.control_y_defensas = C.gobierno.control_y_defensas.replace(/Ventas de directivos sin compras en doce meses:.*$/, 'Ventas de directivos sin compras en los doce meses hasta el 11-dic-2026: 10,17 M USD, 7,47 M del consejero delegado, en paquetes de 2.000 acciones, ninguna con plan 10b5-1 declarado [8].');
C.gobierno.alertas = [
  'Voto consultivo de remuneración rechazado en la junta de 2026 (61,1 % en contra) [2].',
  'Barington, fondo activista, pidió una revisión estratégica (julio de 2026); no hay revisión anunciada [6, 11].',
  'Sucesión no anunciada de un consejero delegado de 72 años con 25 en el cargo; su hijo trabaja en la dirección [1].',
  'Consejo muy veterano: presidente desde 1995 y vicepresidente ejecutivo en el consejo desde 1985 [1].',
  'Ventas continuas de directivos sin ninguna compra en doce meses (10,17 M USD) [8].',
];
guarda('C', C);

// ------------------------------------------------------------------ D. Mercado y valoración
const fD = [
  { id: 1, titulo: 'Yahoo Finance, históricos diarios (CHE, SPY, XLV) hasta el 10-dic-2026 (herramientas/bolsa.mjs y movimiento.mjs)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/CHE/history/' },
  { id: 2, titulo: 'Yahoo Finance: consenso de BPA y ventas 2026-2027 (earningsTrend), objetivos y recomendaciones de CHE y comparables', editor: 'Yahoo Finance', tipo: 'Analistas', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/CHE/analysis/' },
  { id: 3, titulo: 'Chemed (CHE) Stock Forecast & Price Target (copia del 22-oct-2026, sin actualizar tras el 3T26)', editor: 'Stock Analysis', tipo: 'Analistas', fecha: '2026-10-22', url: 'https://stockanalysis.com/stocks/che/forecast/' },
  { id: 4, titulo: 'Daily Treasury Par Yield Curve Rates 2026 (10 años: 4,93 % el 10-dic-2026)', editor: 'U.S. Department of the Treasury', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=2026' },
  { id: 5, titulo: 'Implied ERP by month (ERPbymonth.xlsx), diciembre de 2026: 4,62 %', editor: 'A. Damodaran (NYU Stern)', tipo: 'Datos de mercado', fecha: '2026-12', url: 'https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPbymonth.xlsx' },
  { id: 6, titulo: 'Yahoo Finance: capitalización, cuentas de los últimos doce meses, deuda y flujo libre de los comparables (quoteSummary y fundamentals-timeseries)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/' },
  { id: 7, titulo: 'Yahoo Finance: estadísticas de CHE (acciones, flotante, posición corta 6,9 % del flotante)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/CHE/key-statistics/' },
  { id: 8, titulo: 'Yahoo Finance: calendario de CHE (próximos resultados estimados el 24-feb-2027; dividendo pagado el 4-dic)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/CHE/' },
  D.fuentes.find((f) => f.id === 9), D.fuentes.find((f) => f.id === 10), D.fuentes.find((f) => f.id === 11),
  { id: 12, titulo: 'Chemed Reports Third-Quarter 2026 Results (8-K, anexo 99; guía de BPA ajustado)', editor: 'Chemed Corporation (SEC)', tipo: 'Primaria', fecha: '2026-10-27', url: `${EDGAR}/000001958426000022/che-20261027xex99.htm` },
  { id: 13, titulo: 'Chemed Corporation, Form 10-Q 3T26 (13.014.915 acciones al 30-sep-2026; deuda 236 M, caja 48,4 M)', editor: 'Chemed Corporation (SEC)', tipo: 'Primaria', fecha: '2026-10-29', url: `${EDGAR}/000001958426000024/che-20260930x10q.htm` },
  { id: 14, titulo: 'Chemed Non-GAAP EPS of $6.75 beats by $0.31, revenue of $690.9M beats by $5.86M', editor: 'Seeking Alpha', tipo: 'Prensa', fecha: '2026-10-27', url: 'https://seekingalpha.com/api/sa/combined/CHE.xml' },
  { id: 16, titulo: 'Chemed at BofA home care conference: growth balanced with caution (8-dic-2026)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://www.investing.com/news/transcripts/chemed-at-bofa-home-care-conference-growth-balanced-with-caution-93CH-5074530' },
  { id: 17, titulo: 'Chemed at UBS Global Healthcare Conference: growth offsets pressure (9-nov-2026)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-11-09', url: 'https://uk.investing.com/news/stock-market-news/chemed-at-ubs-global-healthcare-conference-growth-offsets-pressure-93CH-4968942' },
  { id: 18, titulo: 'Seeking Alpha: noticias de CHE (Barington, caída del 27-ago por un informe sobre VITAS, dividendo)', editor: 'Seeking Alpha', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://seekingalpha.com/api/sa/combined/CHE.xml' },
  { id: 19, titulo: 'SEC EDGAR: Form 4 y Form 144 de Chemed (oct-dic 2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-12-11', url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000019584&type=4' },
];
// Comparables: Yahoo del 10-dic-2026. PER NTM = precio ÷ (0,05 × BPA 2026e + 0,95 × BPA 2027e) del consenso de Yahoo (BPA ajustado).
// Crecimiento = ventas NTM ÷ ventas LTM (a sep-26), anualizado a 1,25 años. ROIC = EBIT 2025 × (1 − t) ÷ (deuda + patrimonio − caja) de 2025.
// Deuda neta / EBITDA y flujo libre: últimos doce meses de Yahoo (la deuda de Yahoo incluye arrendamientos).
const NOMBRES = { ADUS: 'Addus HomeCare', PNTG: 'The Pennant Group', BTSG: 'BrightSpring Health Services', EHC: 'Encompass Health', ENSG: 'The Ensign Group', AVAH: 'Aveanna Healthcare', OPCH: 'Option Care Health', ROL: 'Rollins', FTDR: 'Frontdoor' };
const last = (ts, k) => ts[k]?.at(-1)?.v;
const comps = Object.entries(NOMBRES).map(([t, nombre]) => {
  const { q, ts } = Y[t]; const f = q.financialData, k = q.defaultKeyStatistics, p = q.price;
  const tr = q.earningsTrend.trend; const y0 = tr.find((x) => x.period === '0y'), y1 = tr.find((x) => x.period === '+1y');
  const epsN = 0.05 * y0.earningsEstimate.avg.raw + 0.95 * y1.earningsEstimate.avg.raw;
  const revN = (0.05 * y0.revenueEstimate.avg.raw + 0.95 * y1.revenueEstimate.avg.raw) / 1e6;
  const rev = f.totalRevenue.raw / 1e6, ebitda = f.ebitda.raw / 1e6, ev = k.enterpriseValue.raw / 1e6, mcap = p.marketCap.raw / 1e6;
  const capInv = (last(ts, 'annualTotalDebt') + last(ts, 'annualStockholdersEquity') - last(ts, 'annualCashAndCashEquivalents'));
  const roic = 100 * last(ts, 'annualOperatingIncome') * (1 - (last(ts, 'annualTaxRateForCalcs') ?? 0.25)) / capInv;
  const fcf = last(ts, 'trailingFreeCashFlow') ?? f.freeCashflow?.raw;
  return { nombre, ticker: t, pais: 'US', capitalizacion: Math.round(mcap), ev_ventas: r2(ev / rev), ev_ebitda_ltm: r1(ev / ebitda), ev_ebitda_ntm: null,
    per_ntm: r1(p.regularMarketPrice.raw / epsN), crecimiento_pct: r1(100 * (Math.pow(revN / rev, 1 / 1.25) - 1)), margen_ebitda_pct: r1(100 * ebitda / rev),
    roic_pct: r1(roic), dn_ebitda: r1((f.totalDebt.raw - f.totalCash.raw) / 1e6 / ebitda), fcf_yield_pct: r1(100 * fcf / 1e6 / mcap) };
});
const ms = (y) => B.cierres_ejercicio.find((c) => c.anio === y)?.precio_cierre ?? null;
const tc = Y.CHE.q.earningsTrend.trend;
const fd = Y.CHE.q.financialData;
D.identificacion = { ...D.identificacion, precio: B.identificacion.precio, fecha_precio: B.identificacion.fecha_precio, acciones: 13.01, capitalizacion_publicada: Math.round(Y.CHE.q.price.marketCap.raw / 1e6), free_float_pct: 91.8,
  max_52s: B.identificacion.max_52s, min_52s: B.identificacion.min_52s, volumen_medio_diario: `≈ ${String(B.volumen_3m.importe_dia_millones).replace('.', ',')} M USD/día (3 meses)`, proximos_resultados: '2027-02-24', empleados: D.identificacion.empleados };
D.consenso = {
  guidance: 'Guía de 2026 (27-oct-2026, tercera subida del año): BPA ajustado «en o algo por encima» de la parte alta de 25,00-25,75 USD (23,25-24,25 en febrero; 24,00-24,75 en abril; 25,00-25,75 en julio), sin desglose nuevo por negocio [12]. La de julio daba a VITAS un censo +5,75-6,25 %, ventas sin tope +8,25-9,25 % y margen EBITDA ajustado sin tope del 19-19,5 %, y a Roto-Rooter ventas +3,0-3,5 % y margen del 21,5-22,5 %; en el 3T26 VITAS fue por encima y Roto-Rooter por debajo [12]. Para 2027 no hay guía (llegará con los resultados de febrero), pero en las conferencias de UBS (9-nov) y BofA (8-dic) la dirección adelantó: crecimiento de VITAS normalizado al 5-7 % (alto de un dígito en volumen), margen de VITAS del 18,5-19,5 %, tarifa de Florida +0,9 %, marketing de Roto-Rooter en el 9-9,2 % de las ventas y subidas de precio del 1,5-2 %, más 30-35 M de ventas de las franquicias de California con menos de 4 M de EBITDA [16, 17].',
  estimaciones: [
    { periodo: '2026e', ingresos: Math.round(tc.find((x) => x.period === '0y').revenueEstimate.avg.raw / 1e6), ebitda: null, ebit: null, bpa: r2(tc.find((x) => x.period === '0y').earningsEstimate.avg.raw), dpa: 2.70, fuente: 'Yahoo (5 analistas, BPA ajustado) [2]' },
    { periodo: '2027e', ingresos: Math.round(tc.find((x) => x.period === '+1y').revenueEstimate.avg.raw / 1e6), ebitda: null, ebit: null, bpa: r2(tc.find((x) => x.period === '+1y').earningsEstimate.avg.raw), dpa: null, fuente: 'Yahoo (4 analistas, BPA ajustado) [2]' },
  ],
  recomendaciones: { n_analistas: 4, comprar: 2, mantener: 2, vender: 0, po_medio: fd.targetMeanPrice.raw, po_min: fd.targetLowPrice.raw, po_max: fd.targetHighPrice.raw },
  revisiones: 'Al alza tras el 3T26. El BPA ajustado de 2026 pasó de 25,52 USD hace 90 días a 25,78 (+1,0 %) y el de 2027 de 27,53 a 27,88 (+1,3 %); el del 4T26 se queda en 7,36 [2]. El 3T26 batió el consenso (6,75 frente a 6,44) [14]. Objetivos tras los resultados: Jefferies sube a comprar y a 620 (desde 520), UBS a 675 (650), Oppenheimer a 625 (590) y RBC a 585 (548), en neutral [2]. El objetivo medio de Yahoo (4 analistas) es 616,25, frente a 571,60 en octubre. Stock Analysis no se ha actualizado desde el 22-oct (5 analistas, 571,60 de media) y no sirve de segunda fuente [3]. El BPA del consenso es ajustado (sin opciones ni amortización de franquicias recompradas), unos 3-3,5 USD por encima del publicado.',
  base_ebitda: 'ajustado', ajuste_ebitda_pct_ventas: 1.5,
  confianza: 'Media',
};
D.bolsa = { ...B.bolsa, posicion_corta_pct: 6.9, comentario: '', confianza: 'Alta' };
D.multiplos_historicos.serie = ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'].map((y) => ({ anio: y, precio_cierre: ms(y), ev_ebitda_ntm: null, per_ntm: null, excluir: y === '2020' }));
D.comparables.criterio = 'No hay otro hospicio cotizado puro en EE. UU. desde que UnitedHealth compró Amedisys. Usamos proveedores de servicios de salud pagados sobre todo por Medicare y Medicaid (Pennant, Addus, Encompass, Ensign, Aveanna, BrightSpring, Option Care) y servicios al hogar con captación residencial (Rollins, Frontdoor). Enhabit queda fuera porque Yahoo no da sus cuentas. Todos rehechos con Yahoo al 10-dic-2026 (cuentas de los últimos doce meses tras sus resultados del 3T26 y consenso posterior); el PER de los próximos 12 meses es sobre BPA ajustado del consenso [2, 6].';
D.comparables.empresas = comps;
D.fuentes = fD;
D.huecos = [
  { seccion: 'transacciones', campo: 'EV/EBITDA de las compras de hospicios de 2021-2026', tipo: 'Complemento', intentos: '1) prensa sectorial (Hospice News: importes sin EBITDA); 2) documentos de la fusión UnitedHealth-Amedisys (sin múltiplo de EBITDA); 3) compras de franquicias de Chemed de 2026 (62,5 M por 50-55 M de ventas con margen < 10 %: múltiplo de EBITDA no publicado)', decision: 'Omitido' },
  { seccion: 'consenso', campo: 'EBITDA de consenso, estimaciones de 2028 y segunda fuente de BPA actualizada', tipo: 'Complemento', intentos: '1) Yahoo (solo BPA y ventas); 2) Stock Analysis (copia del 22-oct, 2027-2028 de pago); 3) MarketScreener (no consultado por presupuesto; sirve copias viejas tras resultados)', decision: 'Omitido' },
];
guarda('D', D);

// ------------------------------------------------------------------ E. Sentimiento
const fE = [
  { id: 1, titulo: 'Seeking Alpha: artículos y noticias de CHE (RSS, ago-dic 2026)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-12-08', url: 'https://seekingalpha.com/api/sa/combined/CHE.xml' },
  { id: 2, titulo: 'Stocktwits: flujo de mensajes de $CHE (jul-oct 2026)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-10-28', url: 'https://api.stocktwits.com/api/2/streams/symbol/CHE.json' },
  { id: 3, titulo: 'Chemed Corporation: Why A Spin-Off Could Unlock Its Hidden Value (artículo de autor)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-08-05', url: 'https://seekingalpha.com/article/4930610-chemed-corporation-why-a-spin-off-could-unlock-its-hidden-value' },
  { id: 4, titulo: 'Did Earnings Beat Just Shift Chemed\'s (CHE) Investment Narrative? / Why Is Chemed (CHE) Up 5.6% Since Last Earnings Report?', editor: 'Yahoo Finance (Simply Wall St, Zacks)', tipo: 'Foros y redes', fecha: '2026-11-27', url: 'https://finance.yahoo.com/quote/CHE/news/' },
  { id: 5, titulo: '5 insightful analyst questions from Chemed\'s Q3 earnings call', editor: 'Yahoo Finance (StockStory)', tipo: 'Foros y redes', fecha: '2026-10-30', url: 'https://finance.yahoo.com/quote/CHE/news/' },
];
E.sentimiento = {
  tono: 'Positivo', tendencia: 'Estable',
  revisadas: [
    { plataforma: 'Seeking Alpha (artículos de autores y noticias)', fecha: '2026-12', n_comentarios: 15, tono: 'Positivo', resumen: 'Tras el 3T26 dominan los titulares de batir previsiones y la recompra de franquicias; la tesis de «suma de partes» con Barington sigue presente, aunque sin noticias nuevas del activista desde julio [1, 3].' },
    { plataforma: 'Stocktwits ($CHE)', fecha: '2026-10', n_comentarios: 30, tono: 'Positivo', resumen: 'Pocos mensajes, casi todos alcistas («refugio», objetivos de 600-660 USD) y resúmenes del 3T26 que atribuyen casi todo el crecimiento a VITAS; en febrero dominaba el castigo por el 4T25 [2].' },
    { plataforma: 'Yahoo Finance (artículos con comentarios de lectores)', fecha: '2026-11', n_comentarios: 10, tono: 'Dividido', resumen: 'Se pregunta si el «compounder» ha vuelto (Jefferies) o si Roto-Rooter, con márgenes a la baja por Google y por las franquicias recompradas, frena la historia [4, 5].' },
  ],
  temas: [
    { tema: 'VITAS ha dejado atrás el tope de Medicare de Florida', postura: 'Alcista', peso: 'Alto', contraste: '' },
    { tema: 'Google e IA encarecen los contactos de Roto-Rooter', postura: 'Bajista', peso: 'Medio', contraste: '' },
    { tema: 'Separar VITAS y Roto-Rooter (activista Barington)', postura: 'Alcista', peso: 'Medio', contraste: '' },
    { tema: 'Fraude en hospicios y regulación de Medicare', postura: 'Dividida', peso: 'Medio', contraste: '' },
  ],
  lectura: '',
  confianza: 'Media',
};
E.fuentes = fE;
guarda('E', E);
console.log('Notas A-E escritas;', comps.length, 'comparables');
console.log(JSON.stringify(comps.map((c) => [c.ticker, c.per_ntm, c.crecimiento_pct, c.ev_ebitda_ltm, c.roic_pct])));
