// Actualización de las notas A-E de ResMed con el 1T FY2027 (trimestre a 30-sep-2026, publicado el 29-oct-2026),
// la junta del 18-nov-2026 y el mercado del 10-dic-2026. Se aplica sobre los objetos de construir-notas.mjs (iteración del 14-oct).
// Cifras en millones de USD salvo indicación.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const r1 = (x) => (x === null || x === undefined || !isFinite(x) ? null : Math.round(x * 10) / 10);
const r2 = (x) => (x === null || x === undefined || !isFinite(x) ? null : Math.round(x * 100) / 100);
const leer = (f) => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch { return null; } };

export default function actualiza({ A, B, C, D, E, bolsa, EDGAR }) {
  const q10 = `${EDGAR}/000094381926000089/rmd-20260930.htm`;
  const nota = `${EDGAR}/000119312526437783/d170451dex991.htm`;
  const junta = `${EDGAR}/000119312526468603/d44582d8k.htm`;
  const transcr = 'https://www.webull.com/news/15837795540100096';

  // ============================================================ A. Cuentas
  const a = A.fuentes.length; // 10
  A.fuentes.push(
    { id: a + 1, titulo: 'Form 10-Q del trimestre cerrado el 30-sep-2026 (1T FY2027): cuentas, deuda, recompras y ASR, venta de MatrixCare, planes 10b5-1, acciones a 26-oct-2026', editor: 'ResMed Inc. (SEC)', tipo: 'Primaria', fecha: '2026-10-29', url: q10 },
    { id: a + 2, titulo: 'Resmed Inc. announces results for the first quarter of fiscal year 2027 (Exhibit 99.1): ventas por producto y región, conciliación no GAAP, reclasificación de reestructuración y amortización, guía FY2027', editor: 'ResMed Inc. (SEC)', tipo: 'Primaria', fecha: '2026-10-29', url: nota },
    { id: a + 3, titulo: 'ResMed (RMD) Q1 2027 earnings call transcript', editor: 'The Motley Fool (vía Webull)', tipo: 'Prensa', fecha: '2026-10-29', url: transcr },
    { id: a + 4, titulo: 'Form 8-K: resultados de la junta del 18-nov-2026 (votos) y nuevo diseño de las acciones por objetivos de FY2027', editor: 'ResMed Inc. (SEC)', tipo: 'Primaria', fecha: '2026-11-19', url: junta },
  );
  const [Q, N1, T1, J] = [a + 1, a + 2, a + 3, a + 4];

  A.trimestres.items = A.trimestres.items.filter((t) => t.periodo !== '1T25').concat([
    { periodo: '1T27', ingresos: 1414.8, crecimiento_pct: 5.9, crecimiento_organico_pct: 7.0, ebitda: 494.7, margen_ebitda_pct: 35.0, bpa: 2.92, vs_consenso: 'Superior' },
  ]);
  A.trimestres.ultima_presentacion = `1T27 (29-oct-2026): ventas de 1.414,8 M (+5,9 %; +7 % en base comparable, sin MatrixCare ni Noctrix y a divisa constante), margen bruto no GAAP del 62,5 % (+50 pb) y BPA no GAAP de 2,91 USD (+14 %), 0,24 USD por encima del consenso; el BPA GAAP (2,92) lleva 62 M de plusvalía por la venta de MatrixCare y 29 M de reestructuración y «transformación» [${N1}, ${Q}]. Equipos de sueño: Américas +6 % y resto del mundo +13 % a divisa constante, este último con una renovación de flota en Francia concentrada en el primer semestre; mascarillas +10 %; la aportación del precio fue «mínima» [${T1}]. La guía de FY2027 no cambia (ventas de 5.750-5.850 M, BPA no GAAP de 12,00-12,25 USD, ligera subida del margen operativo, más de 1.850 M devueltos al accionista) pese a batir el trimestre; para el 2T avisan de un margen bruto algo menor por costes de ampliación de fábricas e inflación de componentes, más gasto comercial y unos 10 M menos de otros ingresos [${T1}]. El nuevo director financiero dijo que la productividad sostiene mejoras de margen bruto «de dos dígitos de puntos básicos cada año hasta 2030» [${T1}]. Los analistas preguntaron por qué no se sube la guía (respuesta: es el primer año con guía anual y hay variabilidad trimestral), por la competencia de React y el posible regreso de Philips (la dirección no dio cifras de cuota: «nos encanta la competencia») y por los GLP-1 en pastilla (la dirección cree que traerán más pacientes a la consulta de atención primaria) [${T1}]. Frente a la conferencia del 4T26, el discurso pasa del «ya no compensamos la inflación con productividad» a un margen mejor de lo previsto. La acción cayó un 9,1 % al día siguiente.`;

  A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 5732.6, ebitda: 2088.6, ebit: 1893.2, beneficio_neto: 1593.2, bpa: 10.98, dpa: 2.46, dpa_extraordinario: 0, fcf: 1609.5, participadas_en_ebitda: null, no_recurrentes_en_ebitda: 98.7 };
  A.financieros.cambios_perimetro = A.financieros.cambios_perimetro.concat([
    { periodo: 'LTM sep-26', descripcion: `MatrixCare vendida el 1-sep-2026 (470 M cobrados más 8 M en depósito; plusvalía de 62 M en otros ingresos): los últimos 12 meses llevan 11 meses de MatrixCare, que facturó unos 220 M en FY2026 [${Q}, 6].` },
  ]);
  A.financieros.ajustes += ` Últimos 12 meses a sep-26: no recurrentes dentro del EBIT de 98,7 M (los 75,1 M de FY2026 más 39,4 M del 1T27 —reestructuración y «transformación» 29 M y costes de la venta de MatrixCare 10 M— menos los 15,8 M de reestructuración del 1T26) [${N1}, ${Q}]. Desde el 1T27 ResMed reparte la reestructuración y la amortización de intangibles comprados entre coste de ventas, I+D y gastos generales (antes iban en líneas propias); el EBIT, el beneficio y el BPA no cambian [${N1}]. El BPA de los últimos 12 meses (10,98 USD) incluye 0,38 USD de plusvalía de MatrixCare.`;

  A.balance.vencimientos = [{ anio: '2027', importe: 160 }, { anio: '2028', importe: 0 }, { anio: '2029', importe: 250 }];
  A.balance.liquidez = `Caja de 1.011 M y línea de crédito no dispuesta de 1.500 M a 30-sep-2026: 2.511 M de liquidez [${Q}]. Deuda bruta de 410 M: 250 M de bonos privados al 3,45 % con vencimiento en julio de 2029 y 160 M de préstamo de la filial australiana, que vence con la línea de crédito el 29-jun-2027 [${Q}].`;
  A.balance.coste_deuda_pct = 4.6; A.balance.vida_media_anios = 1.8;
  A.balance.otros_pasivos += ` A 30-sep-2026 ya se habían pagado los bonos de 250 M al 3,24 % (10-jul) y la recompra acelerada de 450 M (1,6 M de acciones entregadas al principio; el resto, unas 0,4 M al precio del 2-sep, se liquida como tarde el 29-dic-2026 con descuento sobre la media ponderada) [${Q}]. El dividendo de 0,66 USD declarado el 29-oct (≈ 93 M) se paga el 17-dic [${N1}].`;
  A.balance.comentario = `ResMed se ha desendeudado tras dos compras grandes: la deuda bruta bajó de 1.441 M en FY2023 (MEDIFOX DAN) a 659 M en FY2026 y a 410 M a 30-sep-2026 [1, ${Q}]. En el 1T27 la caja bajó de 1.469 M a 1.011 M: entraron 451 M netos por MatrixCare y 374 M de caja libre, y salieron 936 M en recompras, 250 M de deuda y 95 M de dividendos [${N1}]. La caja neta queda en 601 M. El circulante comercial (existencias + clientes − proveedores) era el 30 % de las ventas en FY2026; en el 1T27 las existencias subieron a 1.021 M (+76 M) porque la empresa ha hecho acopio «a la vista del entorno exterior» (aranceles y componentes) [${N1}, ${T1}].`;

  A.flujos.comentario += ` En el 1T27 la caja de explotación fue de 422 M (−8 %) y la caja libre de 374 M (−10 %), por más existencias y por los pagos anticipados de impuestos, que en FY2025-FY2026 se compensaban con devoluciones de EE. UU. [${N1}, ${T1}]. La guía de capex de FY2027 sigue en 160-180 M (fábrica de Atlanta y centro de distribución de Indianápolis) [${T1}].`;

  A.negocio.kpis = [
    { kpi: 'Equipos de sueño en las Américas (divisa constante)', valor_anterior: '+7 % (FY2026)', valor_actual: '+6 % (1T27)', variacion: '−1 punto', comentario: `Primer indicador de los GLP-1 y de la competencia; el 1T26 creció un 9 % total [2, ${N1}].` },
    { kpi: 'Equipos de sueño en el resto del mundo (divisa constante)', valor_anterior: '+6 % (FY2026)', valor_actual: '+13 % (1T27)', variacion: '+7 puntos', comentario: `Ayudado por una renovación de flota en Francia, concentrada en el primer semestre [${T1}].` },
    { kpi: 'Mascarillas y otros (divisa constante)', valor_anterior: '+12 % (FY2026)', valor_actual: '+10 % (1T27)', variacion: '−2 puntos', comentario: `Reposición de la base instalada; Américas +10 %, resto del mundo +11 % [${N1}].` },
    { kpi: 'Margen bruto no GAAP', valor_anterior: '62,0 % (1T26)', valor_actual: '62,5 % (1T27)', variacion: '+50 pb', comentario: `Guía FY2027: subida «de dos dígitos bajos» en puntos básicos; algo menor en el 2T [${N1}, ${T1}].` },
    { kpi: 'Margen operativo no GAAP', valor_anterior: '36,1 % (1T26)', valor_actual: '35,8 % (1T27)', variacion: '−30 pb', comentario: `Divisa, Noctrix e inversión en marketing; guía de «ligera subida» en el año [${N1}, ${T1}].` },
    { kpi: 'Retribución al accionista (dividendos + recompras)', valor_anterior: '238 M (1T26)', valor_actual: '1.031 M (1T27)', variacion: '×4,3', comentario: `Guía FY2027: más de 1.850 M [${T1}].` },
  ];
  A.negocio.segmentos[1].descripcion = 'Software de gestión para proveedores fuera del hospital: Brightree (EE. UU.) y MEDIFOX DAN (Alemania); MatrixCare se vendió el 1-sep-2026.';

  A.calidad.auditor = 'PricewaterhouseCoopers LLP desde FY2027 (ratificado en la junta del 18-nov-2026 con un 97,5 % a favor); KPMG hasta FY2026';
  A.calidad.comentario += ` Desde el 1T27 la reestructuración pasa a llamarse «reestructuración y transformación del negocio» y se reparte entre coste de ventas, I+D y gastos generales, igual que la amortización de intangibles comprados; el EBIT no cambia, pero estas partidas se ven menos en la cuenta [${N1}]. En el 1T27 sumaron 29 M (16 M un año antes), más 10 M de costes de la venta de MatrixCare: la empresa ha anunciado un «viaje de crecimiento y transformación» y esperamos que se repitan [${N1}, ${T1}].`;
  A.calidad.senales = A.calidad.senales.concat([
    { senal: 'Reestructuración y «transformación» repartida entre las líneas de la cuenta desde el 1T27', nivel: 'Media', comentario: `29 M en el 1T27; ya no aparece en una línea propia [${N1}].` },
  ]);

  A.capital.politica = `Dividendo trimestral de 0,66 USD (2,64 anualizados; +10 % desde agosto de 2026) [${N1}]. Recompras: 936 M pagados en el 1T27 (3,6 M de acciones a 232,29 USD de media, incluida la recompra acelerada de 450 M con 1,6 M de acciones entregadas y el resto pendiente hasta el 29-dic-2026), con el dinero de MatrixCare y la caja; quedan 4,3 M de acciones autorizadas en el programa de 2014 [${Q}]. Guía: más de 1.850 M devueltos en FY2027 entre dividendos y recompras «oportunistas», de los que ya se han hecho 1.031 M [${T1}]. Compras: piezas de 100-500 M que encajen en sueño y respiración («el dinero no nos quema en el bolsillo») [${T1}].`;
  A.capital.adquisiciones = A.capital.adquisiciones.map((x) => (x.anio === '2018' ? { ...x, resultado: `Vendida el 1-sep-2026 por 478 M (470 M cobrados y 8 M en depósito), con 62 M de plusvalía sobre su valor en libros ya deteriorado: un tercio menos de lo pagado en 2018 [${Q}].` } : x));
  A.capital.comentario = A.capital.comentario.replace('y se vende por 490 M', 'y se vendió por 478 M en septiembre de 2026') + ` En el 1T27 la dirección devolvió 1.031 M, más del doble de la caja libre del trimestre, con la acción a una media de 232 USD; las acciones en circulación bajaron a 140,66 M el 26-oct-2026 (146,9 M diluidas en el 1T26) [${Q}].`;
  A._estado = 'Completo. Base del 14-oct (XBRL de la SEC FY2019-FY2026 comprobado con el 10-K) más el 10-Q del 1T27 y su nota de resultados.';

  // ============================================================ B. Sector y competencia
  const b = B.fuentes.length; // 13
  B.fuentes.push(
    { id: b + 1, titulo: 'ResMed (RMD) Q1 2027 earnings call transcript (GLP-1: cohorte de 3,3 M de pacientes; producción en Atlanta; React y Philips)', editor: 'The Motley Fool (vía Webull)', tipo: 'Prensa', fecha: '2026-10-29', url: transcr },
    { id: b + 2, titulo: 'Philips reports positive Q3, outlines €288m recall settlement with DoJ (Jakobs: la vuelta a EE. UU. «la tiene que conceder la FDA»)', editor: 'Medical Device Network', tipo: 'Prensa', fecha: '2026-11-04', url: 'https://www.medicaldevice-network.com/news/philips-reports-positive-q3-outlines-e288m-recall-settlement-with-doj/' },
    { id: b + 3, titulo: 'FDA approves Lilly\'s Foundayo (orforglipron), the only GLP-1 pill for weight loss', editor: 'Eli Lilly and Company', tipo: 'Primaria', fecha: '2026-04-01', url: 'https://investor.lilly.com/news-releases/news-release-details/fda-approves-lillys-foundayotm-orforglipron-only-glp-1-pill' },
  );
  const [BT, BP, BL] = [b + 1, b + 2, b + 3];
  B.sector.drivers = B.sector.drivers.map((d) => {
    if (d.driver.startsWith('Fármacos GLP-1')) return { ...d, evidencia: `Cohorte de ResMed actualizada en oct-2026 (3,3 M de pacientes): con receta de PAP y de GLP-1, un 11 % más de inicios de terapia y un 7 % más de reposición a 3 años; a largo plazo, menos gravedad de la apnea en quien pierde peso y lo mantiene [4, ${BL}, ${BT}].` };
    if (d.driver.startsWith('Ausencia de Philips')) return { ...d, evidencia: `Consentimiento judicial: sin fecha de vuelta a nov-2026; Philips dice que depende de la FDA y ha provisionado 288 M EUR para cerrar la investigación del Departamento de Justicia [5, ${BP}].` };
    if (d.driver.startsWith('Reembolso y aranceles')) return { ...d, evidencia: `Exención del Protocolo de Nairobi vigente; investigación de la Sección 232 abierta. ResMed fabrica ya AirSense 11 en Atlanta y acumula existencias por el entorno arancelario [9, 10, ${BT}].` };
    return d;
  });
  B.sector.regulacion = B.sector.regulacion.replace('[5].', `[5]; en noviembre de 2026 Philips seguía sin fecha y dijo que la decisión es de la FDA [${BP}].`);
  B.sector.tendencias += ` En octubre de 2026 la FDA autorizó la detección de apnea en el anillo Galaxy Ring de Samsung, otra vía de diagnóstico que lleva pacientes al embudo [${BT}].`;
  B.competencia.amenazas = `Tres amenazas con probabilidad creciente. El regreso de Philips a los equipos nuevos de EE. UU.: en noviembre de 2026 seguía sin fecha y Philips dice que depende de la FDA; el mercado lo descuenta desde la rebaja de Morgan Stanley de junio y los analistas suponen que recuperaría hasta un 20 % de los equipos [5, ${BP}, 13]. React Health ya compite en precio y la dirección no da cifras de cuota [${BT}]. Los GLP-1 orales (Foundayo de Lilly desde abril de 2026) pueden reducir el número de apneas graves a 3-5 años, aunque hasta ahora suman pacientes [${BL}, ${BT}]. Y los sustitutos: Inspire para quien no tolera la CPAP y el fármaco AD109 si la FDA lo aprueba en febrero de 2027 [6]. La mascarilla y la plataforma de datos, que se reponen con cualquier causa de la demanda, son la parte más protegida.`;
  B.negocio.clientes = B.negocio.clientes.replace(/\[12\]\. La recurrencia/, `[12]. En el 1T27 la aportación del precio fue «mínima» [${BT}]. La recurrencia`);
  B.historia.hitos = B.historia.hitos.map((h) => (h.anio === '2026' ? { ...h, hito: 'Compra de Noctrix (piernas inquietas), venta de MatrixCare (cerrada el 1-sep), relevo del director financiero, suspensión de ventas del Astral y primera fabricación de CPAP en EE. UU. (Atlanta).' } : h));

  // ============================================================ C. Equipo y gobierno
  const c = C.fuentes.length; // 5
  C.fuentes.push(
    { id: c + 1, titulo: 'Form 8-K: resultados de la junta del 18-nov-2026 (votos de consejeros, auditor y remuneración) y nuevo diseño de las acciones por objetivos de FY2027', editor: 'ResMed Inc. (SEC)', tipo: 'Primaria', fecha: '2026-11-19', url: junta },
    { id: c + 2, titulo: 'Form 4 de directivos y consejeros (1-dic-2025 a 1-dic-2026), resumidos con herramientas/form4.mjs', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-12-01', url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000943819&type=4' },
    { id: c + 3, titulo: 'Form 10-Q del 1T27, Item 5: planes 10b5-1 adoptados en el trimestre (Jan De Witte y Justin Leong)', editor: 'ResMed Inc. (SEC)', tipo: 'Primaria', fecha: '2026-10-29', url: q10 },
    { id: c + 4, titulo: 'ResMed (RMD) Q1 2027 earnings call transcript', editor: 'The Motley Fool (vía Webull)', tipo: 'Prensa', fecha: '2026-10-29', url: transcr },
  );
  const [CJ, CF, CQ, CT] = [c + 1, c + 2, c + 3, c + 4];
  C.gobierno.consejo = C.gobierno.consejo.filter((x) => x.nombre !== 'Ronald Taylor');
  C.gobierno.voto_remuneracion_pct = 84.0; // el más bajo de las tres últimas juntas (2024); 2026: 88,0 %
  C.gobierno.variable_ligado_rentabilidad = false;
  C.gobierno.remuneracion = `El consejero delegado devengó 16,2 M USD en FY2026: 1,27 M de fijo, 1,74 M de variable anual y 13,0 M en acciones y opciones [1]. Hasta FY2026 la mitad de las acciones con objetivos dependía del rendimiento total para el accionista (absoluto y relativo frente al S&P 500 a tres años), y el sistema castigó de verdad: las de FY2022 se perdieron y las de FY2025 y FY2026 no pagarían nada a 30-jun-2026 [1]. **Desde FY2027 cambia el diseño**: las acciones por objetivos se ganan con el BPA ajustado y los ingresos ajustados de cada uno de los tres ejercicios (mitad y mitad, del 50 % al 200 %), y el rendimiento relativo frente al S&P 500 queda como modificador de 0,75 a 1,25 [${CJ}]. Premia más el crecimiento contable y menos la rentabilidad para el accionista, y el BPA ajustado excluye la reestructuración que la empresa repite. Hay cláusula de recuperación desde 2023. El voto consultivo sobre la remuneración obtuvo un 84 % a favor en 2024, un 90 % en 2025 y un 88,0 % en 2026 (12,9 M de votos en contra sobre 108,0 M) [1, ${CJ}].`;
  C.gobierno.insiders = [
    { fecha: '2026-11-25', persona: 'Michael Farrell (presidente y CEO), acumulado 1-dic-2025 a 1-dic-2026', operacion: 'Venta', acciones: 0, importe: 13.78 },
    { fecha: '2026-06-01', persona: 'Peter Farrell (consejero), acumulado', operacion: 'Venta', acciones: 0, importe: 4.50 },
    { fecha: '2026-05-04', persona: 'Brett Sandercock (ex director financiero), acumulado', operacion: 'Venta', acciones: 0, importe: 1.22 },
    { fecha: '2026-11-24', persona: 'Justin Leong (director de producto), acumulado', operacion: 'Venta', acciones: 0, importe: 0.60 },
    { fecha: '2026-11-20', persona: 'Michael Rider (director jurídico), acumulado', operacion: 'Venta', acciones: 0, importe: 0.14 },
    { fecha: '2026-11-13', persona: 'Jan De Witte (consejero), acumulado', operacion: 'Venta', acciones: 0, importe: 0.10 },
  ];
  C.gobierno.control_y_defensas = C.gobierno.control_y_defensas.replace('El consejo tiene 8 independientes de 10 candidatos', 'Tras la junta del 18-nov-2026 el consejo tiene 10 miembros, 8 independientes,').replace('Ron Taylor, consejero coordinador durante 13 años y 21 en el consejo, se retira en noviembre de 2026 [3].', `Ron Taylor dejó el consejo en la junta y Carol Burt es consejera coordinadora desde el 15-nov [3, ${CJ}]. En la junta, el consejero delegado obtuvo el apoyo más bajo de los diez (94,2 % a favor) [${CJ}].`);
  C.gobierno.alertas = [
    'Presidente y consejero delegado en la misma persona desde 2022, con el fundador (su padre) en el consejo.',
    `Ventas continuadas de directivos: 20,3 M USD del 1-dic-2025 al 1-dic-2026, todas con planes 10b5-1 y ninguna compra; 2,0 M desde el 14-oct [${CF}, ${CQ}].`,
    `Las acciones por objetivos de FY2027 pasan a medirse con BPA e ingresos ajustados, con el rendimiento para el accionista solo como modificador [${CJ}].`,
    'Relevo del director financiero (mayo de 2026) y cambio de auditor (de KPMG a PwC desde FY2027).',
  ];
  C.directivos.comentario += ` En la primera conferencia completa del nuevo director financiero (29-oct) la empresa batió su propia previsión de margen bruto del 1T y mantuvo la guía anual [${CT}].`;

  // ============================================================ D. Mercado y valoración
  const s = (id, o) => { const i = D.fuentes.findIndex((f) => f.id === id); D.fuentes[i] = { id, ...o }; };
  s(1, { titulo: 'Históricos diarios de RMD, ^GSPC e IHI (herramientas/bolsa.mjs y movimiento.mjs), hasta el 10-dic-2026', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/RMD/history/' });
  s(3, { titulo: 'RMD: consenso de BPA por ejercicio (Zacks: FY2027-FY2030) y precio objetivo (12 analistas, 5 comprar y 7 mantener)', editor: 'Nasdaq (datos de Zacks)', tipo: 'Analistas', fecha: '2026-12-10', url: 'https://www.nasdaq.com/market-activity/stocks/rmd/earnings' });
  s(5, { titulo: 'Daily Treasury Par Yield Curve Rates: 10 años al 4,93 % el 10-dic-2026', editor: 'U.S. Department of the Treasury', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve' });
  s(6, { titulo: 'Tipos de cambio de referencia del euro (USD 1,0855; NZD 2,0067) del 10-dic-2026', editor: 'Banco Central Europeo', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' });
  s(7, { titulo: 'Implied ERP by month (ERPbymonth.xlsx): 4,62 % en diciembre de 2026', editor: 'Aswath Damodaran (NYU Stern)', tipo: 'Datos de mercado', fecha: '2026-12', url: 'https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPbymonth.xlsx' });
  s(8, { titulo: 'ResMed: próxima publicación de resultados (2T FY2027) prevista el 27-ene-2027 (fecha no confirmada por la empresa)', editor: 'Bullstory', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://bullstory.io/en/stocks/rmd/earnings/2027-q2' });
  const d = 13;
  D.fuentes.push(
    { id: d + 1, titulo: 'Resmed Inc. announces results for the first quarter of fiscal year 2027 (Exhibit 99.1)', editor: 'ResMed Inc. (SEC)', tipo: 'Primaria', fecha: '2026-10-29', url: nota },
    { id: d + 2, titulo: 'ResMed (RMD) Q1 2027 earnings call transcript', editor: 'The Motley Fool (vía Webull)', tipo: 'Prensa', fecha: '2026-10-29', url: transcr },
    { id: d + 3, titulo: 'Form 10-Q del 1T27 (acciones en circulación a 26-oct-2026: 140.657.071; recompra acelerada)', editor: 'ResMed Inc. (SEC)', tipo: 'Primaria', fecha: '2026-10-29', url: q10 },
    { id: d + 4, titulo: 'ResMed Non-GAAP EPS of $2.91 beats by $0.24, revenue of $1.4B beats by $10M (y feed de noticias de RMD)', editor: 'Seeking Alpha', tipo: 'Prensa', fecha: '2026-10-29', url: 'https://seekingalpha.com/symbol/RMD/news' },
    { id: d + 5, titulo: 'What sent ResMed stock lower? (caída del 9,1 % el 30-oct-2026; mercado −1,8 %, Stryker −6,4 %)', editor: 'Trefis', tipo: 'Prensa', fecha: '2026-11-01', url: 'https://www.trefis.com/stock/rmd/articles2/621888/what-sent-resmed-stock-lower/2026-11-01' },
    { id: d + 6, titulo: 'Philips reports positive Q3, outlines €288m recall settlement with DoJ', editor: 'Medical Device Network', tipo: 'Prensa', fecha: '2026-11-04', url: 'https://www.medicaldevice-network.com/news/philips-reports-positive-q3-outlines-e288m-recall-settlement-with-doj/' },
    { id: d + 7, titulo: 'PHG, INSP, SYK, MDT, BDX: cierre, capitalización y consenso de BPA por ejercicio (Zacks)', editor: 'Nasdaq (datos de Zacks)', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://www.nasdaq.com/market-activity/stocks/syk/earnings' },
    { id: d + 8, titulo: 'Form 4 de directivos (oct-dic 2026) y Form 8-K de la junta del 18-nov-2026', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-12-01', url: junta },
  );
  const [DN, DT, DQ, DS, DTR, DPH, DZ, DF] = [d + 1, d + 2, d + 3, d + 4, d + 5, d + 6, d + 7, d + 8];
  D.identificacion.acciones = 140.7;
  D.identificacion.capitalizacion_publicada = 32490;
  D.identificacion.proximos_resultados = '2027-01-27';
  D.identificacion.volumen_medio_diario = `≈ ${String(bolsa.volumen_3m.importe_dia_millones).replace('.', ',')} M USD/día (3 meses)`;
  D.identificacion.empleados = 11370;

  // Consenso: Zacks vía Nasdaq (10-dic-2026). BPA no GAAP.
  const nq = leer('docs/nasdaq/nq-earnings-forecast.json')?.data?.yearlyForecast?.rows ?? [];
  const tp = leer('docs/nasdaq/nq-targetprice.json')?.data?.consensusOverview ?? {};
  const bpaZ = (fy) => nq.find((r) => r.fiscalEnd === fy) ?? {};
  D.consenso.guidance = `Guía de FY2027 (6-ago-2026, repetida sin cambios el 29-oct): ingresos de 5.750-5.850 M USD (crecimiento del 5-7 % en base comparable, sin MatrixCare, con ≈ 75 M menos del Astral y 60 pb de efecto divisa), BPA no GAAP de 12,00-12,25 USD (+7-10 %; +12-14 % sin la dilución de la venta de MatrixCare y de Noctrix), subida del margen bruto «de dos dígitos bajos» en puntos básicos, «ligera subida» del margen operativo, capex de 160-180 M y más de 1.850 M devueltos al accionista [${DN}, ${DT}]. Para el 2T27: ventas un «porcentaje medio de un dígito» por encima del 1T sin MatrixCare, margen bruto algo menor, I+D plana y más gasto comercial [${DT}]. Objetivo a medio plazo: mejorar el margen bruto cada año hasta 2030 [${DT}].`;
  D.consenso.estimaciones = [
    { periodo: '2027e', ingresos: 5800, ebitda: null, ebit: null, bpa: bpaZ('Jun 2027').consensusEPSForecast ?? 12.14, dpa: 2.64, fuente: `Zacks vía Nasdaq, ${bpaZ('Jun 2027').noOfEstimates ?? 8} analistas, BPA no GAAP (10-dic-2026) [3]; ingresos: punto medio de la guía [${DN}]` },
    { periodo: '2028e', ingresos: null, ebitda: null, ebit: null, bpa: bpaZ('Jun 2028').consensusEPSForecast ?? 13.2, dpa: null, fuente: `Zacks vía Nasdaq, ${bpaZ('Jun 2028').noOfEstimates ?? 7} analistas [3]` },
    { periodo: '2029e', ingresos: null, ebitda: null, ebit: null, bpa: bpaZ('Jun 2029').consensusEPSForecast ?? 14.54, dpa: null, fuente: `Zacks vía Nasdaq, ${bpaZ('Jun 2029').noOfEstimates ?? 3} analistas [3]` },
  ];
  D.consenso.recomendaciones = { n_analistas: (tp.buy ?? 5) + (tp.hold ?? 7) + (tp.sell ?? 0), comprar: tp.buy ?? 5, mantener: tp.hold ?? 7, vender: tp.sell ?? 0, po_medio: tp.priceTarget ?? 267.18, po_min: tp.lowPriceTarget ?? 233, po_max: tp.highPriceTarget ?? 320 };
  D.consenso.revisiones = `Tras el 1T27, que batió en 0,24 USD el BPA no GAAP esperado (2,67) y en 10 M las ventas [${DS}], el consenso de FY2027 apenas sube (12,09 USD antes de los resultados en Yahoo; 12,14 en Zacks el 10-dic) y el de FY2028 se queda en 13,20-13,26 [3]: los analistas aceptan que la guía sin cambios implica menos beneficio en el resto del año. Ninguna revisión en las últimas cuatro semanas en Zacks [3]. El objetivo medio de 12 analistas es de 267,18 USD (233-320), por encima de los 250,52 de octubre en Stock Analysis (otra muestra) [3]. Fuente única de estimaciones completas: Yahoo no respondió (límite de peticiones) y MarketScreener y Stock Analysis servían páginas de octubre.`;
  D.consenso.base_ebitda = 'NIIF';

  D.bolsa = { ...bolsa.bolsa, posicion_corta_pct: null, tipo_rentabilidad: bolsa.bolsa.tipo_rentabilidad, confianza: 'Alta' };
  D.bolsa.comentario = `ResMed cotiza a 231,33 USD (cierre del 10-dic-2026), un 16 % por debajo del máximo de 52 semanas (277,67 el 10-feb) y un 28 % por encima del mínimo (180,27 el 2-jun) [1]. En un año pierde un 8,3 % frente al +2,1 % del S&P 500 (de precio) y el −12,1 % del ETF de tecnología médica IHI: la caída es de sector más que propia [1]. Del mínimo de junio subió hasta 252,86 USD el 23-oct con el 4T26, las recompras y la mejora de RBC; el 30-oct cayó un 9,1 % pese a batir el 1T27, el día que el S&P 500 bajó un 1,8 % y Stryker un 6,4 % por su guía [1, ${DTR}]. Desde entonces está plana (−1,2 % en un mes). La beta mensual a cinco años frente al S&P 500 es de 0,75 (0,87 semanal; 0,52 semanal a dos años) [1].`;
  D.bolsa.contexto = {
    movimiento: { fecha: '2026-12-10', var_1m_pct: -1.2, var_3m_pct: 6.0, var_6m_pct: 20.2, var_12m_pct: -6.2, dist_max_52s_pct: -16.2, dist_min_52s_pct: 26.5, dist_max_historico_pct: -21.2, tendencia: 'alcista', volatilidad_60d_pct: 31.0, avisos: [] },
    movimientos_fuertes: [
      { periodo: 'jun-ago 2026', var_pct: 20.7, causa: `Subida del 20,7 % en un mes hasta el 21-ago: resultados del 4T26 con guía de FY2027, venta de MatrixCare y 1.500 M de recompras, tras el mínimo de junio por la rebaja de Morgan Stanley (Philips y GLP-1) [1, 9]`, veredicto: 'no cambia', condicion: null },
      { periodo: '30-oct-2026', var_pct: -9.1, causa: `Caída del 9,1 % al día siguiente del 1T27, pese a batir BPA (+0,24 USD) y ventas: la guía anual sin cambios implica menos en el resto del año, el resto del mundo creció con una renovación de flota puntual en Francia, avisaron de menor margen bruto en el 2T y el mercado cayó un 1,8 % con Stryker −6,4 % [${DS}, ${DT}, ${DTR}]. La acción venía de subir un 40 % desde junio`, veredicto: 'no cambia', condicion: null },
    ],
    noticias: [
      { fecha: '2026-10-29', tipo: 'resultados', hecho: `1T27 por encima del consenso y guía sin cambios; 1.031 M devueltos al accionista en el trimestre [${DN}, ${DS}]`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-11-04', tipo: 'demanda o regulador', hecho: `Philips provisiona 288 M EUR para cerrar con el Departamento de Justicia la investigación de la retirada de 2021 y dice que su vuelta a la venta de equipos en EE. UU. depende de la FDA, sin fecha [${DPH}]`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-11-18', tipo: 'directivos', hecho: `Junta: remuneración aprobada con un 88,0 %; nuevo diseño de las acciones por objetivos (BPA e ingresos ajustados); ventas de directivos con planes 10b5-1 por 2,0 M desde el 14-oct, sin compras [${DF}]`, veredicto: 'no cambia', condicion: null },
      { fecha: '2026-12-29', tipo: 'resultados', hecho: `Liquidación de la recompra acelerada de 450 M (≈ 0,4 M de acciones más) como tarde el 29-dic [${DQ}]`, veredicto: 'no cambia', condicion: null },
      { fecha: '2027-01-27', tipo: 'resultados', hecho: `Resultados del 2T27 previstos a finales de enero (fecha no confirmada) [8]`, veredicto: 'no cambia', condicion: null },
      { fecha: '2027-02-28', tipo: 'demanda o regulador', hecho: `Decisión de la FDA sobre AD109 de Apnimed, primer fármaco para la apnea (ResMed tiene una participación en Apnimed, que salió a bolsa en 2026) [${DT}]`, veredicto: 'no cambia', condicion: null },
    ],
    proximos_resultados: '2027-01-27',
    veredicto: 'no cambia',
    condicion: null,
    comentario: `Movimiento con movimiento.mjs a 10-dic-2026: −1,2 % en un mes, +6,0 % en tres, +20,2 % en seis y −6,2 % en doce; un 4,2 % por encima de la media de 200 sesiones (tendencia alcista), sin avisos P1-P5 [1]. La caída del 30-oct se explica por la lectura de la guía y por un mal día de la tecnología médica, no por un hecho nuevo contra la tesis. Se buscó en EDGAR (8-K, Form 4 y Form 144 desde el 14-oct: solo ventas pequeñas con planes 10b5-1), en el feed de Seeking Alpha, en Nasdaq/Zacks y en la prensa de Philips: no hay colocaciones, ampliaciones, ofertas ni litigios nuevos con fecha que puedan mover el precio más de un 5 %. Veredicto: no cambia.`,
  };

  // Comparables: PER NTM rehecho con el consenso de Zacks del 10-dic (ponderado por los meses de los próximos 12) y el cierre del 10-dic.
  // EV/EBITDA, márgenes, ROIC, DN/EBITDA y FCF del 14-oct (Yahoo y Stock Analysis) con el valor empresa llevado a la capitalización del 10-dic (estimación propia).
  const sum = (t) => leer(`docs/nasdaq/sum-${t}.json`)?.data?.summaryData ?? {};
  const ef = (t) => leer(`docs/nasdaq/ef-${t}.json`)?.data?.yearlyForecast?.rows ?? [];
  const num = (v) => (v ? Number(String(v).replace(/[$,]/g, '')) : null);
  const viejos = Object.fromEntries(D.comparables.empresas.map((e) => [e.ticker, e]));
  // peso del primer ejercicio en los próximos 12 meses desde el 11-dic-2026: dic → 0,05; abr → 0,38; sep → 0,80
  const pesos = { PHG: 0.05, INSP: 0.05, SYK: 0.05, MDT: 0.38, BDX: 0.80 };
  const nuevo = (t, nombre, pais) => {
    const sm = sum(t); const rows = ef(t); const cap = num(sm.MarketCap?.value) / 1e6; const px = num(sm.PreviousClose?.value);
    const w = pesos[t]; const ntm = rows.length >= 2 ? w * rows[0].consensusEPSForecast + (1 - w) * rows[1].consensusEPSForecast : null;
    const v = viejos[t];
    let ev_ltm = null, ev_ntm = null, ev_v = null;
    if (v && v.ev_ebitda_ltm) {
      const m = v.ev_ebitda_ltm; const dn = v.dn_ebitda ?? 0; const evOld = v.capitalizacion / (1 - dn / m); const f = (evOld + (cap - v.capitalizacion)) / evOld;
      ev_ltm = r1(m * f); ev_ntm = r1((v.ev_ebitda_ntm ?? m) * f); ev_v = r2(v.ev_ventas * f);
    }
    return { nombre, ticker: t, pais, capitalizacion: Math.round(cap), ev_ventas: ev_v, ev_ebitda_ltm: ev_ltm, ev_ebitda_ntm: ev_ntm, per_ntm: ntm ? r1(px / ntm) : null, crecimiento_pct: v?.crecimiento_pct ?? null, margen_ebitda_pct: v?.margen_ebitda_pct ?? null, roic_pct: v?.roic_pct ?? null, dn_ebitda: v?.dn_ebitda ?? null, fcf_yield_pct: v?.fcf_yield_pct ?? null };
  };
  D.comparables.empresas = [
    nuevo('PHG', 'Philips', 'NL'), nuevo('INSP', 'Inspire Medical Systems', 'US'), nuevo('SYK', 'Stryker', 'US'), nuevo('MDT', 'Medtronic', 'US'),
    { ...nuevo('BDX', 'Becton Dickinson', 'US'), ev_ventas: null, ev_ebitda_ltm: null, ev_ebitda_ntm: null, crecimiento_pct: null, margen_ebitda_pct: null, roic_pct: null, dn_ebitda: null, fcf_yield_pct: null },
    { ...viejos.INGN },
  ];
  D.comparables.criterio = `Seis cotizadas: competidores en sueño y respiración (Philips, Inspire, Inogen) y grandes de tecnología médica de EE. UU. como referencia de múltiplo (Stryker, Medtronic y, nueva, Becton Dickinson). Fisher & Paykel sale de la lista: sin consenso actualizado accesible (Yahoo no respondió y Zacks no la cubre), y su PER de 45 veces no reflejaba su beneficio. PER de los próximos 12 meses rehecho con el cierre y el consenso de BPA de Zacks del 10-dic-2026, ponderando los dos ejercicios por los meses que caen en los próximos 12 [${DZ}]. Los múltiplos de valor empresa, márgenes, ROIC, deuda y caja libre son los del 14-oct (Yahoo y Stock Analysis [2, 4]) con el valor empresa llevado a la capitalización del 10-dic (estimación propia; EBITDA sin actualizar); Becton Dickinson solo aporta PER. Inogen tiene pérdidas y no aporta múltiplos. El PER de los comparables es sobre BPA ajustado (sin amortización de intangibles comprados), más favorable que nuestra base GAAP.`;

  // ============================================================ E. Sentimiento
  const e = E.fuentes.length; // 5
  E.fuentes.push(
    { id: e + 1, titulo: 'Stocktwits: mensajes sobre $RMD (octubre-diciembre de 2026, API pública)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-12-10', url: 'https://stocktwits.com/symbol/RMD' },
    { id: e + 2, titulo: 'Seeking Alpha: «ResMed: A Quality Compounder, But Not Yet A Bargain» y feed de RMD (oct-nov de 2026)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-11-03', url: 'https://seekingalpha.com/article/4961554-resmed-rmd-a-quality-compounder-but-not-yet-a-bargain' },
    { id: e + 3, titulo: 'Simply Wall St (vía Webull): «ResMed stock drops after Q1 results fail to impress»', editor: 'Simply Wall St', tipo: 'Foros y redes', fecha: '2026-10-31', url: 'https://www.webull.com/news/15840764336643072' },
  );
  E.sentimiento.tono = 'Dividido'; E.sentimiento.tendencia = 'Estable';
  E.sentimiento.revisadas = [
    { plataforma: 'Stocktwits ($RMD)', fecha: '2026-12', n_comentarios: 30, tono: 'Positivo', resumen: `Antes y después del 1T27 dominan los mensajes alcistas («muy infravalorada», «compro en la caída») y alguno espera volver a 200 USD para entrar; queda algún bajista por Philips, React y los GLP-1 [${e + 1}].` },
    { plataforma: 'Seeking Alpha (artículos y comentarios)', fecha: '2026-11', n_comentarios: 20, tono: 'Dividido', resumen: `Tras el 1T27 la tesis más leída es «compuesto de calidad, pero todavía no una ganga»: buen negocio, precio justo [${e + 2}].` },
    { plataforma: 'Simply Wall St (comunidad, vía Webull)', fecha: '2026-10', n_comentarios: 10, tono: 'Dividido', resumen: `Leen la caída del 30-oct como dudas sobre márgenes y suministro (inflación de componentes, Astral), no sobre la demanda [${e + 3}].` },
    { plataforma: 'Seeking Alpha (junio-septiembre de 2026)', fecha: '2026-09', n_comentarios: 25, tono: 'Positivo', resumen: 'Tras el 4T26 predominaban las tesis de valor: la caída por miedo deja margen de seguridad y la amenaza de los GLP-1 está exagerada [2, 3, 4].' },
  ];
  E.sentimiento.temas = [
    { tema: 'GLP-1 y fármacos orales contra la obesidad', postura: 'Dividida', peso: 'Alto', contraste: 'Los datos de ResMed (cohorte de 3,3 M de pacientes: +11 % de inicios y +7 % de reposición a 3 años) y las mascarillas (+10 % en el 1T27) no muestran daño; el riesgo es a 3-5 años y está en el bajista.' },
    { tema: 'Regreso de Philips y competencia de React', postura: 'Bajista', peso: 'Medio', contraste: 'Philips seguía sin fecha en noviembre de 2026 y dice que depende de la FDA; los equipos de las Américas crecieron un 6 % en el 1T27.' },
    { tema: 'Valoración y recompras', postura: 'Alcista', peso: 'Alto', contraste: 'Cierto que el PER está en mínimos de diez años (≈ 19 veces nuestro BPA de FY2027) y que se devolvieron 1.031 M en un trimestre; nuestro DCF, aun así, queda por debajo del precio.' },
    { tema: 'Márgenes, inflación de componentes y aranceles', postura: 'Dividida', peso: 'Medio', contraste: 'El margen bruto no GAAP subió 50 pb en el 1T27, pero la dirección avisa de menos margen en el 2T y de inflación de componentes durante todo el año.' },
  ];
  E.sentimiento.lectura = 'El sentimiento del particular es algo más positivo que el de los analistas (5 comprar y 7 mantener): en los foros se ve la caída del 30-oct como oportunidad, y los artículos más leídos hablan de «calidad a precio justo», no de ganga. No es euforia ni capitulación. No aporta un riesgo que el informe no recoja; confirma que la discusión se ha movido de los GLP-1 a los márgenes y a la competencia en equipos de EE. UU.';
}
