// Actualización de las notas A-E de Ningbo Deye (605117.SS) al corte del 11-dic-2026: informe del 3T26 (30-oct-2026),
// balance a 30-sep-2026, recompra terminada, plan de dividendos 2026-2028, renovación del consejo, incendio del 10-dic,
// consenso de los brókeres posterior al 3T26 (Eastmoney), comparables rehechos (Yahoo + Eastmoney), bono y prima de diciembre.
// Se aplica sobre los objetos de construir-notas.mjs (iteración del 19-oct) y sustituye lo que cambia. Millones de CNY.
import fs from 'node:fs';
import path from 'node:path';

const CN = 'http://static.cninfo.com.cn/finalpage';
const DF = 'https://pdf.dfcfw.com/pdf/H3_';
const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;

export default function actualiza({ A, B, C, D, E, bolsa, dir }) {
  // ============================================================ A. Cuentas
  A.fuentes.push(
    { id: 16, titulo: '2026年第三季度报告 (informe del 3T26, CAS sin auditar: cuenta de 9M26 y del 3T26, balance a 30-sep-2026, flujos de 9M26, diez primeros accionistas)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-10-30', url: `${CN}/2026-10-30/1225642304.PDF` },
    { id: 17, titulo: 'China Galaxy Securities (中国银河): «德业股份2026年第三季度业绩点评：业绩持续兑现，Q4景气度上行» (envíos del 3T26: ≈ 410.000 inversores de almacenamiento; 13,45 GWh de baterías en 9M26; márgenes brutos 48,75 % y 26,3 %; producción prevista > 200.000 inversores al mes en el 4T26)', editor: 'China Galaxy Securities (vía Stockstar)', tipo: 'Analistas', fecha: '2026-11-05', url: 'https://wap.stockstar.com/detail/JC2026110500025781' },
    { id: 18, titulo: 'China Post Securities (中邮证券): «户储优势持续巩固，多元市场与新品类打开成长空间» (ventas de 9M26 por producto: inversores 8.180 M, baterías 7.990 M, deshumidificadores 680 M; márgenes brutos de 9M26; previsiones 2026-2028e)', editor: 'China Post Securities', tipo: 'Analistas', fecha: '2026-12-09', url: `${DF}AP202612091832533581_1.pdf` },
    { id: 19, titulo: 'Guosen Securities (国信证券): «户储及工商储业务快速增长，逆变器与电池包协同发展» (margen bruto del 3T26 34,51 %; previsiones 2026-2028e)', editor: 'Guosen Securities', tipo: 'Analistas', fecha: '2026-11-06', url: `${DF}AP202611061831483794_1.pdf` },
    { id: 20, titulo: '关于股份回购实施结果暨股份变动的公告 (recompra terminada el 4-nov-2026: 2,87 M acciones, 199,98 M CNY, precio medio 69,70 CNY; en autocartera para incentivos)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-11-05', url: `${CN}/2026-11-05/1225657972.PDF` },
    { id: 21, titulo: '未来三年（2026-2028年）股东分红回报规划 (dividendo en efectivo de al menos el 70 % del beneficio de cada año de 2026-2028; aprobado en la junta del 3-dic-2026)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-11-18', url: `${CN}/2026-11-18/1225675640.PDF` },
    { id: 22, titulo: '关于全资子公司竞得土地使用权暨对外投资进展的公告 (terreno de 246.635 m² en Cixi por 103,6 M CNY para la fábrica de 16 GWh de almacenamiento comercial)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-10-23', url: `${CN}/2026-10-23/1225615220.PDF` },
    { id: 23, titulo: '关于全资子公司发生火灾的公告 (incendio del 10-dic-2026 en la planta de Ningbo Deye Frequency Conversion en Beilun; pérdidas en evaluación)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-12-11', url: `${CN}/2026-12-11/1225719764.PDF` },
  );
  // LTM a 30-sep-2026 = 2025 (NIIF) + 9M26 − 9M25 (CAS) [A9, A16]. EBIT: beneficio antes de impuestos menos el resultado
  // financiero (gastos financieros netos con diferencias de cambio, rendimiento de inversiones y valor razonable): 9M26 4.941,9 − 37,5 = 4.904,4;
  // 9M25 2.737,1 − 164,5 = 2.572,6. Amortización del LTM estimada (≈ 300 M: los trimestrales no la publican).
  A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 20557.2, ebitda: 6021.1, ebit: 5721.1, beneficio_neto: 5096.0, bpa: 4.01, dpa: 2.89, dpa_extraordinario: 0, fcf: 6862.5, participadas_en_ebitda: null, no_recurrentes_en_ebitda: null };
  A.trimestres.items = A.trimestres.items.filter((t) => t.periodo !== '3T24').concat([
    { periodo: '3T26', ingresos: 6538.7, crecimiento_pct: 97.5, crecimiento_organico_pct: null, ebitda: null, margen_ebitda_pct: null, bpa: 1.22, vs_consenso: 'En línea' },
  ]);
  A.balance.vencimientos = [{ anio: '2026-2027 (corto plazo)', importe: 1332.1 }, { anio: '2028+', importe: 88.5 }];
  A.balance.liquidez = 'A 30-sep-2026: tesorería de 6.146 M CNY, productos financieros de 4.927 M y depósitos a plazo y certificados estimados en ≈ 3.424 M (958 M a menos de un año en no corrientes, ≈ 1.341 M en otros activos corrientes y ≈ 1.125 M en otros no corrientes; reparto estimado con la nota del 1S26), ≈ 14.497 M en total, frente a 1.257 M de préstamos a corto, 88 M a largo y 75 M de la parte corriente de la deuda a largo y los arrendamientos [A16, A6]. Parte de la tesorería y de los depósitos está pignorada para los efectos a pagar (1.569 M a 30-jun-2026) [A6].';
  A.calidad.anios_auditor = 9;
  A.negocio.kpis = [
    { kpi: 'Inversores de almacenamiento vendidos (miles)', valor_anterior: '561 (2024)', valor_actual: '772 (2025)', variacion: '+37,5 %', comentario: 'Más de 1 millón en 9M26; ≈ 410.000 en el 3T26 (+59 % interanual, +7 % trimestral); la empresa programa más de 200.000 al mes en el 4T26 [A17].' },
    { kpi: 'Baterías vendidas', valor_anterior: '777.000 paquetes (2025)', valor_actual: '13,45 GWh (9M26)', variacion: 'más del doble de todo 2025', comentario: '9,1 GWh residenciales y 4,35 GWh comerciales en 9M26; ventas de baterías de 7.990 M CNY (+229 %), ya el 46,5 % de las ventas [A17, A18].' },
    { kpi: 'Margen bruto inversores de almacenamiento', valor_anterior: '51,1 % (2025)', valor_actual: '48,75 % (9M26)', variacion: '−2,4 pp', comentario: 'Por el encarecimiento de la electrónica; el del conjunto de inversores es del 45,6 % en 9M26 [A17, A18].' },
    { kpi: 'Margen bruto de las baterías', valor_anterior: '31,8 % (2025)', valor_actual: '26,3-27,8 % (9M26)', variacion: '−4 a −5,5 pp', comentario: 'Precio a la baja, celdas más caras en el 1S26 y recorte de la devolución del IVA a la exportación [A17, A18].' },
    { kpi: 'Margen bruto del grupo', valor_anterior: '38,0 % (2025)', valor_actual: '36,45 % (9M26); 34,51 % (3T26)', variacion: '−2,1 pp', comentario: 'El 3T26 cede 5,8 pp interanual por el mayor peso de las baterías [A16, A19].' },
    { kpi: 'Peso de las ventas fuera de China', valor_anterior: '70,9 % (2024)', valor_actual: '79,7 % (2025)', variacion: '+8,8 pp', comentario: '87,6 % en enero-abril de 2026 [A9, A18].' },
  ];
  A.capital.adquisiciones = A.capital.adquisiciones.concat([
    { anio: '2026', objetivo: 'Terreno de 246.635 m² en Cixi para la fábrica de 16 GWh de almacenamiento comercial', importe: 103.6, ev_ebitda: null, financiacion: 'Caja', resultado: 'Inversión en capacidad, no compra de empresa; fase 1 (7 GWh) en obra [A22]' },
  ]);

  // ============================================================ B. Sector
  B.fuentes.push(
    { id: 11, titulo: 'EU to target magnets, inverters as first step to cut reliance on China (Reuters; el comisario Šefčovič: imanes e inversores, primeros de la lista; medidas cuando se apruebe la ley, hacia mediados de 2027; posibles aranceles, cuotas o exclusión de contratos públicos en semanas)', editor: 'Reuters (vía GMA News)', tipo: 'Prensa', fecha: '2026-12-10', url: 'https://www.gmanetwork.com/news/money/economy/1012173/eu-to-target-magnets-inverters-as-first-step-to-cut-reliance-on-china/story/' },
    { id: 12, titulo: 'Soochow Securities: «新能源月报：2026年9-10月报» (exportaciones chinas de inversores de enero-septiembre de 2026: 8.810 M USD, +30 %; septiembre 1.182 M USD, +66 %; Europa +111 % en septiembre)', editor: 'Soochow Securities', tipo: 'Sectorial', fecha: '2026-11-06', url: `${DF}AP202611061831499356_1.pdf` },
    { id: 13, titulo: 'China Post Securities: estudio de Deye (precios del gas en Europa, reservas de gas al 65 % a finales de noviembre, Ucrania, Pakistán, devolución del IVA a la exportación, fábrica de Malasia en enero de 2027)', editor: 'China Post Securities', tipo: 'Analistas', fecha: '2026-12-09', url: `${DF}AP202612091832533581_1.pdf` },
  );
  B.historia.hitos = B.historia.hitos.concat([
    { anio: '2026', hito: 'Ventas de 9M26 de 17.180 M CNY (+94 %); el 10-dic un incendio en la planta de inversores de Beilun deja 3 muertos y 33 heridos [A16, A23].' },
  ]);

  // ============================================================ C. Gobierno
  C.fuentes.push(
    { id: 11, titulo: '关于董事会完成换届选举及聘任高级管理人员和证券事务代表的公告 (cuarto consejo, 4-dic-2026: mismos ocho consejeros; Zhang Dong Ye consejero delegado, Tan Zui director financiero, Liu Shujian secretario del consejo)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-12-05', url: `${CN}/2026-12-05/1225708600.PDF` },
    { id: 12, titulo: '2026年第三次临时股东会决议公告 (junta del 3-dic-2026: 74,18 % del capital presente; consejeros elegidos con el 95,3-98,9 %; plan de dividendos con el 99,99 %)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-12-04', url: `${CN}/2026-12-04/1225705588.PDF` },
    { id: 13, titulo: '关于2025年员工持股计划锁定期届满暨解锁条件成就的提示性公告 (2,66 M acciones de 746 empleados desbloqueadas el 25-nov-2026)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-11-26', url: `${CN}/2026-11-26/1225687507.PDF` },
    { id: 14, titulo: '2026年第三季度报告: diez primeros accionistas a 30-sep-2026 (69.575 accionistas)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-10-30', url: `${CN}/2026-10-30/1225642304.PDF` },
    { id: 15, titulo: '关于股份回购实施结果暨股份变动的公告 (sin compras ni ventas de consejeros, directivos ni del accionista de control durante la recompra)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-11-05', url: `${CN}/2026-11-05/1225657972.PDF` },
  );
  C.gobierno.consejo = C.gobierno.consejo.filter((c) => c.nombre !== 'Lo Chi Chiu');
  C.gobierno.accionistas = [
    { nombre: 'Ningbo Meishan Aisirui Investment (99 % de Zhang Hejun, 1 % de su esposa)', pct: 35.19, tipo: 'Control (sociedad del fundador)', variacion: 'Sin ventas en 12 meses [C14]' },
    { nombre: 'Zhang Hejun', pct: 22.26, tipo: 'Control (directa)', variacion: 'Sin cambios en el 3T26 [C14, C15]' },
    { nombre: 'HKSCC (inversores de Stock Connect)', pct: 8.71, tipo: 'Institucional extranjero (nominee)', variacion: '110,8 M acciones a 30-sep-2026 (7,98 % a 30-jun) [C14, C3]' },
    { nombre: 'Hengli (vehículo de los empleados; socio gestor Zhang Hejun)', pct: 1.60, tipo: 'Empleados', variacion: 'Sin cambios desde la venta de ene-2026 [C14, C6]' },
    { nombre: 'Fondo de la Seguridad Social 103', pct: 0.94, tipo: 'Público', variacion: '12,0 M acciones (+1,0 M en el 3T26) [C14]' },
    { nombre: 'Lu Yazhu (esposa del fundador)', pct: 0.70, tipo: 'Control (familia)', variacion: 'Sin cambios [C14]' },
    { nombre: 'Autocartera (recompra para incentivos)', pct: 0.23, tipo: 'Autocartera', variacion: '2,87 M acciones compradas del 15-oct al 4-nov-2026 [C15]' },
  ];
  C.gobierno.insiders = [
    { fecha: '2026-01-15', persona: 'Hengli (vehículo de empleados; socio gestor Zhang Hejun)', operacion: 'Venta', acciones: 1580428, importe: null },
    { fecha: '2026-11-04', persona: 'La sociedad (recompra propuesta por el presidente, terminada)', operacion: 'Compra', acciones: 2869160, importe: 200.0 },
  ];
  C.huecos = C.huecos.filter((h) => h.campo !== 'voto_remuneracion_pct').concat([
    { seccion: 'gobierno', campo: 'voto_remuneracion_pct', tipo: 'Complemento', intentos: '1) Actas de las juntas de 2025 y 2026 (CNINFO): la de abril de 2026 no separa la remuneración y la del 3-dic-2026 solo vota estatutos, dividendos y consejeros; 2) dictamen del abogado de las juntas: solo valida; 3) prensa: sin dato', decision: 'Omitido; se usa como referencia la reelección de los consejeros ejecutivos (95,3-97,5 % a favor)' },
  ]);

  // ============================================================ D. Mercado
  const comps = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-eastmoney.json'), 'utf8'));
  const set = (id, o) => Object.assign(D.fuentes.find((f) => f.id === id), o);
  set(1, { titulo: 'Yahoo Finance, históricos diarios de 605117.SS, 510300.SS (ETF del CSI 300) y 159915.SZ (ETF de ChiNext): precio, rango, rentabilidades, beta, volatilidad y cierres de ejercicio (bolsa.mjs, corte 11-dic-2026)', fecha: '2026-12-11' });
  set(2, { titulo: 'Notas de brókeres posteriores al 3T26 con previsiones de ventas, EBITDA y BPA 2026-2028e: Sinolink/Guojin (30-oct), Guosen (6-nov), Huaan (7-nov), Huaxin (10-nov) y China Post (9-dic)', editor: 'Eastmoney (reportapi, 研报中心)', tipo: 'Analistas', fecha: '2026-12-09', url: 'https://data.eastmoney.com/report/stock.jshtml?code=605117' });
  set(3, { titulo: 'MarketScreener: consenso de 10 analistas, objetivo medio 135,48 CNY (máx. 187,86, mín. 91,00); página con cotización del 24-sep-2026, sin actualizar tras el 3T26', fecha: '2026-09-24' });
  set(4, { titulo: 'Eastmoney, centro de informes de analistas: 8 informes sobre 605117 de oct-dic 2026 (5 posteriores al 3T26) con BPA 2026-2028e y recomendación', fecha: '2026-12-09', url: 'https://data.eastmoney.com/report/stock.jshtml?code=605117' });
  set(7, { titulo: 'Curva de rendimientos de la deuda pública china (中债国债收益率曲线), 11-dic-2026: 10 años 1,5173 % (POST a czbChartSearch)', fecha: '2026-12-11' });
  set(8, { titulo: 'Tipos de cambio de referencia del euro, 10-dic-2026 (CNY 7,2427; USD 1,0855)', fecha: '2026-12-10' });
  set(9, { titulo: 'Implied ERP by month (ERPbymonth.xlsx): prima implícita del S&P 500, diciembre de 2026 (4,62 %, T12m with sustainable payout)', fecha: '2026-12' });
  set(10, { titulo: 'CNINFO, anuncios de 605117: el informe anual de 2025 salió el 10-abr-2026; el calendario del de 2026 aún no está publicado; las normas de la SSE exigen un avance del beneficio anual antes del 31-ene si varía más del 50 %', fecha: '2026-12-11', url: 'http://www.cninfo.com.cn/new/disclosure/stock?stockCode=605117&orgId=9900039788' });
  set(11, { titulo: 'Yahoo Finance (gráficos diarios) y Eastmoney (datos financieros F10): precio del 11-dic-2026 de los comparables y sus ventas y beneficio de los últimos doce meses a 30-sep-2026; márgenes, ROIC y deuda neta de las fichas de Yahoo del 19-oct', fecha: '2026-12-11', url: 'https://datacenter.eastmoney.com/securities/api/data/v1/get?reportName=RPT_F10_FINANCE_MAINFINADATA' });
  set(12, { titulo: 'Eastmoney: BPA 2026-2028e de los informes de analistas posteriores al 25-oct-2026 de Sungrow (6), GoodWe (3), Ginlong (1), Kstar (3), Pylontech (1), CATL (3) y Kehua (1)', fecha: '2026-12-11' });
  set(13, { titulo: '2026年第三季度报告: balance a 30-sep-2026 (caja, productos financieros, depósitos, deuda, arrendamientos, dividendo pendiente, minoritarios, participadas)', fecha: '2026-10-30', url: `${CN}/2026-10-30/1225642304.PDF` });
  set(15, { titulo: 'movimiento.mjs sobre 605117.SS (Yahoo): variación a 1-12 meses, media de 200 sesiones; cierres diarios de oct-dic 2026 de Deye y de Sungrow, GoodWe, Ginlong, Kstar, Pylontech y CATL', fecha: '2026-12-11' });
  set(16, { titulo: '2026年第三季度报告 (ventas del 3T26 6.539 M, +97,5 %; beneficio 1.555 M, +88,5 %; 9M26 4.272 M, +82,0 %)', fecha: '2026-10-30', url: `${CN}/2026-10-30/1225642304.PDF` });
  set(19, { titulo: '关于股份回购实施结果暨股份变动的公告 (recompra terminada el 4-nov-2026: 2,87 M acciones por 199,98 M CNY)', fecha: '2026-11-05', url: `${CN}/2026-11-05/1225657972.PDF` });
  D.fuentes.push(
    { id: 21, titulo: '关于全资子公司发生火灾的公告 (incendio del 10-dic-2026 a las 14:52 en la frontera entre la planta de Ningbo Deye Frequency Conversion en Beilun y la fábrica vecina; heridos al hospital; causa y pérdidas en evaluación)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-12-11', url: `${CN}/2026-12-11/1225719764.PDF` },
    { id: 22, titulo: '宁波北仑通报“3死33伤火灾” 储能逆变器龙头德业股份紧急公告 (parte de la Oficina de Emergencias de Beilun: incendio en un taller de Ningbo Deye y en Ningbo Ruinuo Packaging, extinguido el 11-dic a las 3:39; 3 muertos y 33 heridos; responsables de las empresas bajo control; revisión especial de seguridad en el distrito; la acción abrió a 66,70 y cerró a 67,50, −2,32 %)', editor: 'Eastmoney (finance.eastmoney.com)', tipo: 'Prensa', fecha: '2026-12-11', url: 'https://finance.eastmoney.com/a/202612113953524472.html' },
    { id: 26, titulo: '宁波北仑厂房火灾致3死33伤，涉事方包含上市公司德业股份子公司与宁波睿诺包装，相关企业涉事人员已被控制', editor: 'Eastmoney (con Shenzhen Commercial Daily)', tipo: 'Prensa', fecha: '2026-12-11', url: 'https://finance.eastmoney.com/a/202612113953390021.html' },
    { id: 23, titulo: 'EU to target magnets, inverters as first step to cut reliance on China', editor: 'Reuters (vía GMA News)', tipo: 'Prensa', fecha: '2026-12-10', url: 'https://www.gmanetwork.com/news/money/economy/1012173/eu-to-target-magnets-inverters-as-first-step-to-cut-reliance-on-china/story/' },
    { id: 24, titulo: '关于2025年员工持股计划锁定期届满暨解锁条件成就的提示性公告 (2,66 M acciones desbloqueadas el 25-nov-2026)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-11-26', url: `${CN}/2026-11-26/1225687507.PDF` },
    { id: 25, titulo: '关于召开2026年第三季度业绩说明会的公告 (conferencia del 3T26 el 26-nov-2026 en el Roadshow de la SSE)', editor: 'Ningbo Deye Technology (CNINFO/SSE)', tipo: 'Primaria', fecha: '2026-11-19', url: `${CN}/2026-11-19/1225677297.PDF` },
  );
  // Acciones: 1.273,28 M emitidas menos 2,87 M de autocartera [A20].
  Object.assign(D.identificacion, { acciones: 1270.41, capitalizacion_publicada: 85947, proximos_resultados: '2027-04-10', empleados: 6044 });
  D.identificacion.volumen_medio_diario = `≈ ${bolsa.volumen_3m.importe_dia_millones.toLocaleString('es-ES', { maximumFractionDigits: 0 })} M CNY/día (3 meses)`;
  // Consenso: media de las notas posteriores al 3T26 [D2]. Ventas sin Sinolink/Guojin (su 2026e de 20.247 M queda por debajo de lo ya
  // vendido en 9M26 más un 4T normal: modelo sin actualizar); EBITDA de Huaan, China Post y Guosen (margen × ventas); BPA de las cinco.
  D.consenso.estimaciones = [
    { periodo: '2026e', ingresos: 24772, ebitda: 7567, ebit: null, bpa: 4.78, dpa: null, fuente: 'Media de 5 brókeres tras el 3T26 (ventas 4, EBITDA 3) [D2]' },
    { periodo: '2027e', ingresos: 31751, ebitda: 9144, ebit: null, bpa: 5.97, dpa: null, fuente: 'Media de 5 brókeres tras el 3T26 (ventas 4, EBITDA 3) [D2]' },
    { periodo: '2028e', ingresos: 38986, ebitda: 10904, ebit: null, bpa: 7.13, dpa: null, fuente: 'Media de 5 brókeres tras el 3T26 (ventas 4, EBITDA 3) [D2]' },
  ];
  D.consenso.recomendaciones = { n_analistas: 5, comprar: 5, mantener: 0, vender: 0, po_medio: 135.48, po_min: 91.0, po_max: 187.86 };
  // Comparables: precio del 11-dic (Yahoo) y LTM a 30-sep-2026 (Eastmoney); EBITDA LTM = margen EBITDA de la ficha del 19-oct × ventas
  // LTM nuevas (estimación); deuda neta de la ficha del 19-oct; PER NTM con el BPA medio de los brókeres posteriores al 25-oct
  // (NTM ≈ 5 % 2026e + 95 % 2027e). Enphase sale de la muestra (sin datos del mismo proveedor).
  const viejo = Object.fromEntries(D.comparables.empresas.map((e) => [e.ticker, e]));
  const nuevas = [];
  for (const e of D.comparables.empresas) {
    const c = comps[e.ticker];
    const evOld = e.capitalizacion / (1 - e.dn_ebitda / e.ev_ebitda_ltm);
    const ndOld = evOld - e.capitalizacion;
    const ventasOld = evOld / e.ev_ventas;
    if (!c) continue; // Enphase: sin LTM ni BPA de brókeres en la misma base; sale de la muestra
    const cap = e.capitalizacion * c.p / c.p1019;
    const ventas = c.ltm_rev;
    const ebitda = ventas * e.margen_ebitda_pct / 100;
    const ev = cap + ndOld;
    const bpaNtm = c.e26 != null && c.e27 != null ? 0.05 * c.e26 + 0.95 * c.e27 : null;
    nuevas.push({
      nombre: e.nombre, ticker: e.ticker, pais: e.pais, capitalizacion: Math.round(cap),
      ev_ventas: r2(ev / ventas), ev_ebitda_ltm: r1(ev / ebitda), ev_ebitda_ntm: null,
      per_ntm: bpaNtm && bpaNtm > 0 ? r1(c.p / bpaNtm) : null,
      crecimiento_pct: null, margen_ebitda_pct: e.margen_ebitda_pct, roic_pct: e.roic_pct,
      dn_ebitda: r1(ndOld / ebitda), fcf_yield_pct: r1(e.fcf_yield_pct * e.capitalizacion / cap),
      _ventas_ltm_previas: Math.round(ventasOld),
    });
  }
  D.comparables.empresas = nuevas.map(({ _ventas_ltm_previas, ...x }) => x);
  D.multiplos_historicos.serie = D.multiplos_historicos.serie.map((s) => ({ ...s, precio_cierre: Object.fromEntries(bolsa.cierres_ejercicio.map((c) => [c.anio, c.precio_cierre]))[s.anio] }));
  D.huecos = D.huecos.concat([
    { seccion: 'bolsa', campo: 'causa de la caída del 8-dic-2026 (−9,8 %)', tipo: 'Complemento', intentos: '1) CNINFO/SSE: ningún anuncio entre el 5 y el 8-dic salvo la renovación del consejo; 2) Guba de Eastmoney: los propios inversores preguntan por la causa sin respuesta; 3) comparación con el sector: Sungrow +0,3 %, GoodWe +1,9 %, Ginlong +2,0 % y el ETF de ChiNext +1,3 % ese día, así que es propia', decision: 'Omitido: causa no identificada; se cita como hecho' },
    { seccion: 'consenso', campo: 'precios objetivo posteriores al 3T26', tipo: 'Complemento', intentos: '1) Notas de los cinco brókeres tras el 3T26: dan PER, no objetivo; 2) MarketScreener: página sin actualizar desde el 24-sep-2026; 3) Yahoo quoteSummary: bloqueado por límite de peticiones (429) el 11-dic', decision: 'Se usa el objetivo de MarketScreener del 24-sep, marcado como antiguo' },
  ]);

  // ============================================================ E. Sentimiento
  E.fuentes = [
    { id: 1, titulo: 'Eastmoney Guba (股吧) de 605117: hilos de particulares del 10 y 11-dic-2026 (incendio de Beilun), páginas 1-2', editor: 'Eastmoney Guba', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://guba.eastmoney.com/list,605117.html' },
    { id: 2, titulo: 'Eastmoney Guba de 605117: hilos del 4 al 10-dic-2026 (caída del 8-dic, comparación con Sigenergy, plan de dividendos)', editor: 'Eastmoney Guba', tipo: 'Foros y redes', fecha: '2026-12-10', url: 'https://guba.eastmoney.com/list,605117_4.html' },
    { id: 3, titulo: 'Eastmoney Guba: noticias de prensa enlazadas en el foro sobre el incendio y sobre los resultados del 3T26', editor: 'Eastmoney Guba', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://guba.eastmoney.com/list,605117_2.html' },
  ];
  E.sentimiento = {
    tono: 'Negativo', tendencia: 'Empeora',
    revisadas: [
      { plataforma: 'Eastmoney Guba (incendio del 10-dic)', fecha: '2026-12', n_comentarios: 250, tono: 'Negativo', resumen: 'Debate dividido entre quienes esperan varias sesiones de caída al conocerse los 3 muertos y 33 heridos y una posible parada de la planta, y quienes compran porque el fuego empezó en la fábrica vecina y la acción solo cedió un 2,3 % el 11-dic; se critica que el anuncio no mencionara las víctimas [E1].' },
      { plataforma: 'Eastmoney Guba (4-10 de diciembre)', fecha: '2026-12', n_comentarios: 120, tono: 'Negativo', resumen: 'Desconcierto por la caída del 9,8 % del 8-dic con volumen triple sin noticia y con el sector al alza; pequeños inversores atrapados a 80-92 CNY y comparaciones con Sigenergy, la rival que cotiza en Hong Kong [E2].' },
      { plataforma: 'Eastmoney Guba (noticias enlazadas)', fecha: '2026-12', n_comentarios: 60, tono: 'Neutro', resumen: 'Se comparten las notas del 3T26 (ventas +97 %, PER de 14-15 veces) y la cobertura del incendio de Cailian, Xinhua y The Paper; los comentarios piden saber qué parte de la producción de inversores sale de la planta afectada [E3].' },
    ],
    temas: [
      { tema: 'Incendio de Beilun: víctimas, sanción y parada', postura: 'Bajista', peso: 'Alto', contraste: null },
      { tema: 'Beneficio que crece y acción que cae', postura: 'Dividida', peso: 'Alto', contraste: null },
      { tema: 'Caída del 8-dic sin explicación', postura: 'Bajista', peso: 'Medio', contraste: null },
      { tema: 'Valoración baja (PER de 14-15 veces) y dividendo del 70 %', postura: 'Alcista', peso: 'Medio', contraste: null },
    ],
    lectura: null,
    confianza: 'Baja',
  };
}
