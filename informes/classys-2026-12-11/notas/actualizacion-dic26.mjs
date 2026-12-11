// Iteración del 11-dic-2026 (corte 2026-12-11, cierre del 11-dic en Seúl). Se ejecuta DESPUÉS de construir-notas.mjs y de
// actualizar-notas.mjs (13-nov) y vuelve a escribir lo que cambia o se ha vuelto a comprobar: el informe trimestral del 3T26
// presentado en DART el 16-nov (balance y flujos a 30-sep, deuda, clientes, ventas por canal, accionistas), LTM, consenso y
// objetivos posteriores (FnGuide 10-dic, IBK, Eugene, Mirae, Yahoo), bolsa al 11-dic, comparables rehechos con Yahoo del 11-dic,
// noticias del 13-nov al 11-dic (Bain, China, EE. UU., APR) y el foro de Naver. Cada nota cita solo con [n] de su propia lista.
// Ejecutar: node construir-notas.mjs && node actualizar-notas.mjs && node actualizacion-dic26.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const lee = (l) => JSON.parse(fs.readFileSync(path.join(dir, `${l}.json`), 'utf8'));
const guarda = (l, o) => fs.writeFileSync(path.join(dir, `${l}.json`), JSON.stringify(o, null, 2) + '\n', 'utf8');
const DART = (r) => `https://dart.fss.or.kr/dsaf001/main.do?rcpNo=${r}`;
const NAV = (o, a) => `https://n.news.naver.com/mnews/article/${o}/${a}`;
const nueva = (lista, f) => { const id = lista.length + 1; lista.push({ id, ...f }); return id; };
const Q3 = '20261116000298';

// ============================================================ A. Cuentas
const A = lee('A');
const a21 = nueva(A.fuentes, { titulo: 'DART: 분기보고서 (informe trimestral) a 30-sep-2026: balance, cuenta y flujos consolidados de 9M26 y 9M25, notas de clientes, existencias, préstamos, resultado financiero, BPA, ventas por canal y región y cliente principal', editor: 'CLASSYS Inc.', tipo: 'Primaria', fecha: '2026-11-16', url: DART(Q3) });
const a22 = nueva(A.fuentes, { titulo: 'IBK Investment & Securities, «실적 눈높이 낮추고 직영 안정화를 확인할 때» (3T26: exportaciones 64.500 M +22 %, equipos en Corea 6.400 M −45 %, consumibles en Corea 11.200 M −29 %; 4T26e 94.500 M y 35.700 M)', editor: 'IBK Investment & Securities', tipo: 'Analistas', fecha: '2026-11-17', url: 'https://stock.pstatic.net/stock-research/company/40/20261117_company_855685000.pdf' });
const a23 = nueva(A.fuentes, { titulo: 'Eugene Investment & Securities, «3Q26P Review: 해외 수출은 여전히 증가세 지속» (consenso previo del 3T26: ventas 108.300 M y beneficio operativo 43.800 M; 4T26e 110.500 M y 49.600 M)', editor: 'Eugene Investment & Securities', tipo: 'Analistas', fecha: '2026-11-16', url: 'https://stock.pstatic.net/stock-research/company/63/20261116_company_881949000.pdf' });

// LTM a 30-sep-2026 = 2025 − 9M25 + 9M26 [A1, a21]. EBITDA = beneficio operativo + amortización del inmovilizado, de las
// inversiones inmobiliarias y de los intangibles (9M26: 5.849 + 123 + 6.222 = 12.194 M; 9M25: 4.835 + 129 + 5.942 = 10.906 M).
// FCF = flujo operativo − capex − arrendamientos: 2025 94.338; 9M25 72.449 − 17.128 − 437 = 54.884; 9M26 23.611 − 34.303 − 306 = −10.998.
A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-30', ingresos: 369140, ebitda: 175263, ebit: 159334, beneficio_neto: 110905, bpa: 1693, dpa: 1000, dpa_extraordinario: 0, fcf: 28456, participadas_en_ebitda: null, no_recurrentes_en_ebitda: null };
A.financieros.comentario = A.financieros.comentario.replace('Los últimos doce meses suman 369.123 M de ventas, 175.900 M de EBITDA y 159.304 M de EBIT (43,2 %).',
  'El informe trimestral presentado en DART el 16-nov confirma las cifras del avance (ventas de 9M26 275.714 M, beneficio operativo 108.144 M, beneficio atribuido 68.264 M, BPA diluido 1.043 KRW) [' + a21 + ']. Los últimos doce meses a 30-sep suman 369.140 M de ventas, 175.263 M de EBITDA (47,5 %) y 159.334 M de EBIT (43,2 %).');
A.financieros.ajustes = A.financieros.ajustes + ' El informe trimestral desglosa el resultado financiero de 9M26: −17.072 M netos, con 14.082 M de pérdidas por operaciones en divisa y 8.979 M por conversión frente a 5.109 M y 5.787 M de ganancias, y 7.636 M de intereses pagados (1.812 M en 9M25) frente a 3.914 M cobrados [' + a21 + '].';

A.trimestres.items = A.trimestres.items.map((t) => (t.periodo === '3T26'
  ? { ...t, ebitda: 31238, margen_ebitda_pct: 37.6 } // D&A del 3T26 = 12.194 (9M) − 7.960 (1S: 3.800 + 4.160) = 4.234 M
  : t));
A.trimestres.ultima_presentacion = A.trimestres.ultima_presentacion + ' Después de los resultados el nuevo primer ejecutivo (Yoon Jun-oh) habló por primera vez en público en la conferencia de Jefferies en Londres: 2027 será el «segundo año de expansión» (de uno a cinco productos en EE. UU., un producto aprobado en China en diciembre y dos más en el 2T27, dos productos nuevos en Europa desde octubre), Brasil tocará fondo en el 4T26 o, «siendo conservadores», en el 1T27, mantiene el objetivo de 1.000 M USD de ventas en 2030 y no descarta compras [' + a22 + '].';

A.balance.vencimientos = [{ anio: '2026-27', importe: 114044 }, { anio: '2027+', importe: 25459 }];
A.balance.liquidez = 'A 30-sep-2026: efectivo 13.919 M, depósitos a corto 98.472 M, activos financieros a valor razonable corrientes 981 M y depósitos a largo 2.945 M (116.317 M en total), frente a 139.503 M de préstamos (114.044 M a corto, de los que 113.526 M son vencimientos de préstamos a largo, y 25.459 M a largo) [' + a21 + ']. Deuda neta de 23.186 M sin arrendamientos (10.559 M a junio). Los préstamos son dos: 62.850 M de KB Kookmin al 3,4-3,5 % con garantía sobre los edificios de la sede, y unos 55.000 M de bancos brasileños (Banco do Brasil, Citibank, Safra, Bradesco, Daycoval, Santander, Itaú) al 4-21 %, que financian el circulante de MedSystems [' + a21 + ']. Sin rating.';
A.balance.coste_deuda_pct = 9.1; // intereses de 9M26 (7.636 M) anualizados ÷ deuda media (84.100 M a dic-25 y 139.503 M a sep-26) [a21]
A.balance.otros_pasivos = 'Sin pensiones de prestación definida relevantes [1]. Provisiones de 2.330 M (garantías) a 30-sep-2026 [' + a21 + ']. La compra de JL Health (77,5 %) incluye una opción de venta de los vendedores sobre el 22,5 % restante y un pago condicionado, sin importe publicado [12]; en 9M26 la entrada de minoritarios aportó 9.677 M de caja [' + a21 + ']. **Clientes**: a 30-sep la cartera bruta es de 154.692 M (140.575 M a corto y 14.117 M a largo) con 56.218 M de provisión (36 %): neto, 98.473 M, frente a 48.372 M a cierre de 2025 [' + a21 + ']. La provisión baja desde los 62.314 M de junio, pero la cartera bruta sigue subiendo, y el gasto por insolvencias de 9M26 es de 3.464 M [' + a21 + ', 5]. Existencias de 62.937 M (30.096 M a cierre de 2025). Impuesto diferido activo de 23.499 M y nuevo cliente principal («A») con 32.674 M de ventas en 9M26 (11,9 %), sin identificar [' + a21 + '].';
A.balance.comentario = 'Hasta 2025 el balance era de caja neta: 207.561 M de caja y depósitos frente a 86.515 M de deuda (121.046 M netos) [1]. A 30-sep-2026 hay 23.186 M de deuda neta: en 9M26 se pagaron 65.153 M de dividendo, 46.298 M de impuestos (los de un 2025 récord), 34.303 M de capex, 7.896 M de la compra de Sudamérica (neto de caja) y 9.035 M de intereses, y la deuda de los distribuidores pasó al balance [' + a21 + ']. El circulante comercial (existencias + clientes − proveedores) pasó de 73.874 M (21,9 % de las ventas de 2025) a 156.750 M, el 42 % de las ventas de los últimos doce meses: el negocio directo en Brasil vende a plazos a las clínicas (MedSystems tiene una filial de financiación) y lleva el inventario caro de antes de la compra [' + a21 + ', 12]. La deuda bruta equivale a 0,8 veces el EBITDA de los últimos doce meses; el riesgo no es la deuda sino la caja que absorben los cobros.';
A.balance.confianza = 'Alta';
A.flujos.comentario = A.flujos.comentario.replace('Los flujos trimestrales no se publican en las hojas de datos.',
  '**9M26 (informe trimestral)**: flujo operativo de 23.611 M frente a 72.449 M en 9M25 (−67 %), por 46.298 M de impuestos pagados (29.479 M), 9.035 M de intereses y 38.821 M de circulante (clientes 10.604 M, existencias 11.324 M, acreedores 15.874 M); capex de 34.303 M (25.277 M de inmovilizado y 9.026 M de intangibles), 7.896 M por la compra de Sudamérica y 65.153 M de dividendo [' + a21 + ']. FCF de 9M26 de −10.998 M y de los últimos doce meses de 28.456 M (estimación propia: 2025 − 9M25 + 9M26). La caja de 2026 la consumen el dividendo extraordinario de 2025, los impuestos de un año récord y el circulante de Brasil; el capex sube por la nueva fábrica.');
A.flujos.confianza = 'Alta';
A.calidad.comentario = A.calidad.comentario + ' El informe del 3T26 lo revisó EY Hanyoung (revisión limitada, sin opinión) [' + a21 + ']. A 30-sep: clientes brutos de 154.692 M con 56.218 M de provisión; existencias de 62.937 M; impuesto diferido activo de 23.499 M que no estaba en 2025 [' + a21 + '].';
A.calidad.senales = A.calidad.senales.map((s) => (s.senal.startsWith('Cartera de clientes')
  ? { ...s, comentario: 'Cartera bruta de 154.692 M con 56.218 M de provisión a 30-sep-2026 (36 %), frente a 50.111 M y 1.739 M a cierre de 2025; cambio de condiciones de cobro aprobado en febrero [' + a21 + ', 5, ' + 18 + '].' }
  : s));
A.calidad.senales.push({ senal: 'Flujo operativo muy por debajo del beneficio en 9M26', nivel: 'Media', comentario: 'Flujo operativo de 23.611 M frente a 64.571 M de beneficio: impuestos de 2025, circulante de Brasil e intereses [' + a21 + '].' });
A.negocio.kpis = A.negocio.kpis.filter((k) => !/Base instalada/.test(k.kpi));
A.negocio.kpis.push({ kpi: 'Ventas fuera de Corea según DART (millones de KRW)', valor_anterior: '158.939 (9M25)', valor_actual: '210.968 (9M26)', variacion: '+32,7 %; 76,5 % de las ventas', comentario: 'Venta directa en Japón y Sudamérica: 49.452 M; distribuidores: 161.103 M [' + a21 + '].' });
A.negocio.kpis.push({ kpi: 'Circulante comercial sobre ventas de 12 meses', valor_anterior: '21,9 % (dic-2025)', valor_actual: '42,5 % (sep-2026)', variacion: '+20,6 puntos', comentario: 'Existencias 62.937 M y clientes netos 98.473 M a 30-sep [' + a21 + '].' });
A.negocio.clientes = (A.negocio.clientes || '') + ' Novedad del informe del 3T26: un cliente («A», sin nombre) supone 32.674 M de ventas en 9M26, el 11,9 % del total, cuando en 9M25 ninguno pasaba del 10 % [' + a21 + '].';
A.huecos = A.huecos.filter((h) => !/30-sep-2026|FCF de los últimos/.test(h.campo));
A.huecos.push({ seccion: 'negocio', campo: 'Exportaciones mensuales de CLASSYS (aduanas)', tipo: 'Complemento', intentos: '1) Servicio de aduanas: publica por producto (HS) y no por empresa; 2) prensa coreana de noviembre y diciembre (solo agregados de aparatos de belleza para casa: +45,2 % en 9M26); 3) informes de analistas de noviembre (solo exportaciones trimestrales de la empresa: 64.500 M, +22 % en el 3T26)', decision: 'Omitido; se usan las ventas fuera de Corea del informe trimestral' });
A._estado = 'completa (11-dic)';
guarda('A', A);

// ============================================================ B. Sector y competencia
const B = lee('B');
const b12 = nueva(B.fuentes, { titulo: 'Newsis: «"텃밭 뺏아라"…에이피알 vs 클래시스 정면 승부» (APR lanza el HIFU profesional Maxtree el 1-dic; CLASSYS entra en aparatos para casa)', editor: 'Newsis', tipo: 'Prensa', fecha: '2026-11-29', url: NAV('003', '0014351014') });
const b13 = nueva(B.fuentes, { titulo: 'iNews24: los fabricantes de equipos estéticos frente a las marcas de K-beauty (APR, Amorepacific); CLASSYS y Wontech pierden margen', editor: 'iNews24', tipo: 'Prensa', fecha: '2026-12-02', url: NAV('031', '0001080365') });
const b14 = nueva(B.fuentes, { titulo: 'Seoul Economic Daily: «수출 날개 단 K미용의료…직판·증설로 승부수» (ventas fuera de Corea de 9M26 +32,7 %; Volnewmer en China, aprobación prevista en diciembre; Ultraformer y Viclara en 2027)', editor: 'Seoul Economic Daily', tipo: 'Prensa', fecha: '2026-12-01', url: NAV('011', '0004687894') });
const b15 = nueva(B.fuentes, { titulo: 'Seoul Economic Daily: exportaciones de aparatos de belleza para casa de 9M26 de 172,8 M USD (+45,2 %), según el servicio de aduanas', editor: 'Seoul Economic Daily', tipo: 'Prensa', fecha: '2026-12-11', url: NAV('011', '0004691859') });
const b16 = nueva(B.fuentes, { titulo: 'News1: «성장통 겪은 미용의료기기» (PER de los próximos 12 meses del sector estético coreano de 12-14 veces frente a 20,8 de media de cuatro años, según Mirae Asset)', editor: 'News1', tipo: 'Prensa', fecha: '2026-12', url: NAV('421', '0009329552') });
B.competencia.amenazas = B.competencia.amenazas + ' Nueva desde el 1-dic: APR (Medicube, 800 millones... ver nota) lanzó Maxtree, su primer HIFU para clínicas, el mismo principio que Shurink, con fábrica propia y marca de consumo; anuncia otro equipo en 2027 y exportación a Asia [' + b12 + ', ' + b13 + ']. Amorepacific invierte en fabricantes de radiofrecuencia (Viol, Hyer) [' + b13 + ']. Es competencia en el canal de clínicas coreanas, el que ya cae un 36 %.';
B.competencia.amenazas = B.competencia.amenazas.replace('APR (Medicube, 800 millones... ver nota)', 'APR (Medicube, más de 8 millones de aparatos para casa vendidos)');
B.sector.tendencias = B.sector.tendencias + ' Datos recientes: las exportaciones coreanas de aparatos de belleza para casa crecieron un 45,2 % en 9M26 (172,8 M USD) [' + b15 + '], y el sector estético coreano cotiza a 12-14 veces el beneficio de los próximos doce meses frente a 20,8 de media en cuatro años [' + b16 + ']. La posible relajación de las restricciones chinas a lo coreano tras la cumbre de noviembre anima al sector, pero los equipos de clase III necesitan aprobación en China [' + b14 + '].';
B._estado = 'completa (11-dic)';
guarda('B', B);

// ============================================================ C. Equipo y gobierno
const C = lee('C');
const c20 = nueva(C.fuentes, { titulo: 'DART: 분기보고서 a 30-sep-2026, accionista mayoritario: BCPE Centur Investments, LP con 30.072.418 acciones (46,10 %; 54,16 % a cierre de 2025); préstamo de 26-sep-2025 con Hana, Daishin, Samsung y Mirae garantizado con las acciones y cuentas; auditoría de EY Hanyoung', editor: 'CLASSYS Inc.', tipo: 'Primaria', fecha: '2026-11-16', url: DART(Q3) });
const c21 = nueva(C.fuentes, { titulo: 'Seoul Economic Daily (Signal): «주가 밀리자 매각도 지연…자금 묶인 PEF» (Bain frena la venta de CLASSYS por la caída; Citi y JPMorgan como asesores desde 2025; ha recuperado casi todo lo invertido)', editor: 'Seoul Economic Daily', tipo: 'Prensa', fecha: '2026-11-19', url: NAV('011', '0004684055') });
const c22 = nueva(C.fuentes, { titulo: 'Bloter: «[클래시스 줌인] 외형 성장에도 수익성 후퇴…베인캐피탈 엑시트 변수» (la empresa dice no conocer ningún proceso de venta, OPA ni exclusión; dividendo, recompras y compras abiertas)', editor: 'Bloter', tipo: 'Prensa', fecha: '2026-11-16', url: NAV('293', '0000093299') });
const c23 = nueva(C.fuentes, { titulo: 'Maeil Business: OPA al mismo precio que el control en cuatro operaciones de 2026, todas con exclusión de bolsa; reforma de la OPA obligatoria («50 % + 1 acción», se estudia el 75 %) en tramitación', editor: 'Maeil Business Newspaper', tipo: 'Prensa', fecha: '2026-12-10', url: NAV('009', '0005776252') });
const c24 = nueva(C.fuentes, { titulo: 'Maeil Business: entrevista con Yoon Jun-oh, primer ejecutivo (conferencia de Jefferies en Londres): cinco productos en EE. UU. en 2027, tres en China, Brasil toca fondo en el 4T26-1T27, objetivo de 1.000 M USD en 2030', editor: 'Maeil Business Newspaper', tipo: 'Prensa', fecha: '2026-11-24', url: NAV('009', '0005768315') });
C.gobierno.accionistas = C.gobierno.accionistas.map((a) => {
  if (/BCPE/.test(a.nombre)) return { ...a, pct: 49.08, variacion: 'BCPE Centur sola: 30.072.418 acciones (46,10 %) a 30-sep-2026 según DART (54,16 % a cierre de 2025); con una parte vinculada, 32.015.719 acciones (49,08 %) según FnGuide a 10-dic. Del 60,84 % (2022) bajó por las ventas en bloque de mayo de 2025 (6 %) y febrero de 2026 (8,25 % a 60.000 KRW). Las acciones de BCPE Centur garantizan un préstamo de adquisición de 950.000 M KRW [' + c20 + ', ' + 13 + ']' };
  if (/Autocartera/.test(a.nombre)) return { ...a, pct: 0.02, variacion: '15.964 acciones a 10-dic-2026 (82.170 tras la amortización de febrero; el resto se entregó por opciones) [' + c20 + ']' };
  if (/flotante/i.test(a.nombre)) return { ...a, pct: 35.9, variacion: 'Estimación propia: 100 − 49,08 − 9,86 − 5,10 − 0,02; FnGuide da un 40,36 % de capital flotante' };
  return a;
});
C.gobierno.control_y_defensas = C.gobierno.control_y_defensas.replace('A 23.800 KRW las acciones de Bain valen ≈ 762.000 M.', 'A 22.000 KRW las 30,1 M de acciones prendadas valen ≈ 662.000 M, un 70 % del préstamo de 950.000 M (sin contar caja u otras garantías del vehículo, que no se publican).') +
  ' **Desde el 13-nov**: la prensa financiera informa de que Bain frena la venta porque la acción vale un tercio de lo que se llegó a pedir (3 billones KRW); ha recuperado casi todo lo invertido con las ventas en bloque y las recapitalizaciones, y esperaría a la entrada en China para vender [' + c21 + ']. La empresa dice no conocer ningún proceso de venta, OPA ni exclusión de bolsa [' + c22 + ']. En Corea se tramita una OPA obligatoria («50 % + 1 acción», con un 75 % en estudio) y en 2026 cuatro compradores de control (Bain entre ellos, con Ecomarketing) ofrecieron a los minoritarios el mismo precio, siempre para excluir la empresa de bolsa [' + c23 + ']. No hay comunicación de ejecución de la prenda ni de un nuevo bloque.';
C.gobierno.alertas = C.gobierno.alertas.map((x) => (x.startsWith('Ratio de garantía') ? 'Ratio de garantía del préstamo de Bain estimado por encima del 80 % frente al 70 % pactado (Kiwoom, 13-nov, estimación); a 22.000 KRW las acciones prendadas cubren ≈ el 70 % del préstamo [' + 17 + ', ' + c20 + '].' : x));
C.gobierno.insiders_sin_operaciones = false;
C.directivos.comentario = C.directivos.comentario + ' El 24-nov el primer ejecutivo reiteró en público el objetivo de 1.000 M USD de ventas en 2030 y fechó la recuperación de Brasil en el 4T26-1T27 [' + c24 + ']; la guía de 2026 (430.000-460.000 M) sigue sin retirarse [' + c20 + '].';
C._estado = 'completa (11-dic)';
guarda('C', C);

// ============================================================ D. Mercado y valoración
const D = lee('D');
const bolsa = JSON.parse(fs.readFileSync(path.join(dir, 'bolsa.json'), 'utf8'));
D.fuentes[0] = { ...D.fuentes[0], fecha: '2026-12-11', titulo: 'Históricos diarios de 214150.KQ, del índice KOSDAQ (^KQ11) y del ETF TIGER Healthcare (143860.KS) hasta el 11-dic-2026; cierres de cada ejercicio, betas y volatilidad' };
D.fuentes[1] = { ...D.fuentes[1], fecha: '2026-12-10', titulo: 'Consenso anual 2026e-2028e de FnGuide a 10-dic-2026: ventas 379.610 / 461.040 / 559.320 M; beneficio operativo 146.440 / 189.210 / 242.230 M; BPA 1.485 / 2.215 / 2.838 KRW; dividendo de 2026e 879 KRW', url: 'https://navercomp.wisereport.co.kr/company/ajax/c1050001_data.aspx?flag=2&cmp_cd=214150&finGubun=MAIN&frq=0&sDT=20261210' };
D.fuentes[2] = { ...D.fuentes[2], fecha: '2026-11-30', titulo: 'Lista de informes de analistas con recomendación y objetivo hasta el 30-nov-2026 (Samsung, IBK, Eugene, Sangsangin, Mirae, DB, KIS, Kyobo, Shinhan, NH, Kiwoom, Daol, Daishin; KB del 29-oct)' };
D.fuentes[5] = { ...D.fuentes[5], fecha: '2026-12-11', titulo: 'Fichas de comparables de Yahoo Finance a 11-dic-2026 (precio, capitalización, valor empresa, ventas y EBITDA de los últimos doce meses, estimaciones de BPA y ventas); consenso de Yahoo de CLASSYS (BPA 1.500 / 2.579 KRW, 11 y 16 analistas; objetivo 42.000 KRW)' };
D.fuentes[6] = { ...D.fuentes[6], fecha: '2026-10', titulo: 'Long-Term Government Bond Yields: 10-year for Korea (IRLTLT01KRM156N), octubre de 2026: 4,210 %' };
D.fuentes[7] = { ...D.fuentes[7], fecha: '2026-12-11', titulo: 'Tipos de cambio KRW=X (1.324,02) y CNYKRW=X (198,34), 11-dic-2026' };
D.fuentes[8] = { ...D.fuentes[8], fecha: '2026-12', titulo: 'Implied ERP by month (ERPbymonth.xlsx): diciembre de 2026, 4,62 % (T12m with sustainable payout)' };
const d22 = nueva(D.fuentes, { titulo: 'IBK Investment & Securities (17-nov-2026): objetivo de 62.000 a 30.000 KRW; ventas 370.200 / 423.700 / 483.800 M y BPA 1.467 / 2.198 / 2.502 KRW en 2026e-2028e', editor: 'IBK Investment & Securities', tipo: 'Analistas', fecha: '2026-11-17', url: 'https://stock.pstatic.net/stock-research/company/40/20261117_company_855685000.pdf' });
const d23 = nueva(D.fuentes, { titulo: 'Eugene Investment & Securities (16-nov-2026): objetivo de 67.000 a 34.000 KRW; ventas 386.200 / 470.600 M y BPA 1.620 / 2.486 KRW en 2026e-2027e', editor: 'Eugene Investment & Securities', tipo: 'Analistas', fecha: '2026-11-16', url: 'https://stock.pstatic.net/stock-research/company/63/20261116_company_881949000.pdf' });
const d24 = nueva(D.fuentes, { titulo: 'Hankyung: el objetivo medio de los analistas de CLASSYS cae de 54.000 a 36.643 KRW en una semana (12 de 14 casas lo recortan; DB a 26.000)', editor: 'Hankyung', tipo: 'Prensa', fecha: '2026-11-22', url: NAV('015', '0005356800') });
const d25 = nueva(D.fuentes, { titulo: 'Bloter: múltiplos de las compras de fabricantes coreanos de estética (Viol 21,6x, Jeisys 22,9x y CLASSYS 20,2x el EBITDA; Vaim, en venta, a ≈ 23x)', editor: 'Bloter', tipo: 'Prensa', fecha: '2026-11-20', url: NAV('293', '0000093576') });
const d26 = nueva(D.fuentes, { titulo: 'DART: informe trimestral del 3T26 (balance a 30-sep-2026 para el puente; 65.219.695 acciones en circulación de media en el 3T26)', editor: 'CLASSYS Inc.', tipo: 'Primaria', fecha: '2026-11-16', url: DART(Q3) });
const d27 = nueva(D.fuentes, { titulo: 'DART: fijación de la fecha de registro del dividendo de 2026 (31-dic-2026; importe pendiente del consejo y la junta)', editor: 'CLASSYS Inc.', tipo: 'Primaria', fecha: '2026-12-10', url: DART('20261210900324') });
const d28 = nueva(D.fuentes, { titulo: 'DART: presentaciones a inversores del 24 al 27-nov (KOSDAQ Global IR, Mirae, KIS, Singapur, Hong Kong y Seúl) y del 8 y 9-dic (IBK, Eugene)', editor: 'CLASSYS Inc.', tipo: 'Primaria', fecha: '2026-12-03', url: DART('20261203900251') });
const d29 = nueva(D.fuentes, { titulo: 'Seoul Economic Daily (Signal): Bain frena la venta de CLASSYS por la caída del precio', editor: 'Seoul Economic Daily', tipo: 'Prensa', fecha: '2026-11-19', url: NAV('011', '0004684055') });
const d30 = nueva(D.fuentes, { titulo: 'Seoul Economic Daily: Volnewmer, aprobación en China prevista para diciembre de 2026', editor: 'Seoul Economic Daily', tipo: 'Prensa', fecha: '2026-12-01', url: NAV('011', '0004687894') });

D.identificacion = {
  ...D.identificacion,
  precio: bolsa.identificacion.precio, fecha_precio: bolsa.identificacion.fecha_precio,
  acciones: 65.22, capitalizacion_publicada: 1464500, free_float_pct: 40.4,
  max_52s: bolsa.identificacion.max_52s, min_52s: bolsa.identificacion.min_52s,
  volumen_medio_diario: '≈ 5.970 M KRW/día (3 meses; 237.225 acciones)', proximos_resultados: '2027-02-12',
};
D.consenso.guidance = D.consenso.guidance.replace('Tras el 3T26 (9M26: 275.714 M) la empresa no la ha retirado ni cambiado [' + 18 + ']', 'Tras el 3T26 (9M26: 275.714 M) la empresa no la ha retirado ni cambiado, tampoco en el informe trimestral del 16-nov [' + d26 + ', 18]');
D.consenso.estimaciones = [
  { periodo: '2026e', ingresos: 379610, ebitda: 161380, ebit: 146440, bpa: 1485, dpa: 879, fuente: 'FnGuide, 10-dic-2026 (EBITDA de la ficha de FnGuide) [2]' },
  { periodo: '2027e', ingresos: 461040, ebitda: null, ebit: 189210, bpa: 2215, dpa: null, fuente: 'FnGuide, 10-dic-2026 [2]' },
  { periodo: '2028e', ingresos: 559320, ebitda: null, ebit: 242230, bpa: 2838, dpa: null, fuente: 'FnGuide, 10-dic-2026 [2]' },
];
D.consenso.recomendaciones = { n_analistas: 13, comprar: 12, mantener: 1, vender: 0, po_medio: 35846, po_min: 26000, po_max: 45000 };
D.consenso.revisiones = 'Recortes fuertes tras el 3T26. El consenso de FnGuide del 10-dic, ya con los informes posteriores, da un BPA de 1.485 / 2.215 / 2.838 KRW para 2026e-2028e, frente a 2.176 / 2.798 / 3.591 KRW del 12-nov (−32 %, −21 % y −21 %) [2]; Yahoo da 1.500 y 2.579 KRW [6]. Los informes del 16 y 17-nov van en la misma línea: IBK 1.467 / 2.198 / 2.502 KRW y Eugene 1.620 / 2.486 KRW [' + d22 + ', ' + d23 + ']. El objetivo medio de las casas que publicaron tras el 3T26 cayó de 54.000 a 36.643 KRW en una semana (12 de 14 lo recortaron) [' + d24 + ']; con los últimos de cada casa hasta el 30-nov (trece, sin KB, que es del 29-oct) la media es de 35.846 KRW (26.000-45.000), con doce compras y un mantener (DB) [3]. Ninguna casa ha cambiado de objetivo desde el 30-nov (Samsung reiteró 30.000 KRW). En tres meses: recortes.';
D.consenso.confianza = 'Alta';
D.bolsa = {
  ...D.bolsa, ...bolsa.bolsa, posicion_corta_pct: null,
  comentario: 'La acción subió de 18.400 KRW (fin de 2022) a un máximo de cierre de 75.600 KRW el 29-ene-2026 y desde entonces ha caído un 70,9 %, hasta 22.000 KRW el 11-dic [1]. En el año pierde un 59,6 % frente al −23,5 % del KOSDAQ y el −29,7 % del ETF de salud coreano [1]. Causas, por orden: (1) las ventas en bloque de Bain con descuento (8,25 % a 60.000 KRW el 25-feb, −11,1 % ese día) y la prenda de sus acciones [10, 21]; (2) tres trimestres por debajo del consenso, con la guía recortada el 12-ago (−27,9 % en cinco sesiones) y un 3T26 un 40 % por debajo en beneficio operativo (12 y 13-nov) [3, 20]; (3) la caída del KOSDAQ (−26 % en seis meses) y del sector estético coreano [1, 6]. Desde el informe anterior (13-nov, 23.800 KRW) cae un 7,6 %: mínimo de 52 semanas el 23-nov (19.770 KRW en la sesión, cierre 20.300; −6,9 % con el KOSDAQ a −1,6 %, sin noticia) y rebote hasta 23.700 con el sector a finales de noviembre [1]. A 22.000 KRW cotiza a 13 veces el BPA de los últimos doce meses (1.693 KRW) y a 9,6 veces el EBITDA.',
  confianza: 'Alta',
};
D.multiplos_historicos.comentario = D.multiplos_historicos.comentario.replace('Hoy, a 23.800 KRW, cotiza a unas 12,7 veces nuestro BPA de 2027e y a 14 veces el de los últimos doce meses', 'Hoy, a 22.000 KRW, cotiza a unas 11,9 veces nuestro BPA de 2027e y a 13 veces el de los últimos doce meses');
D.comparables.comentario = 'El sector estético coreano entero cotiza barato: según Mirae Asset, a 12-14 veces el beneficio de los próximos doce meses frente a 20,8 de media en cuatro años [B16 de la nota B; aquí 6]. PharmaResearch a 11 veces y Hugel a 14 (con un 2027e que sube un 45 %); Wontech a 6. CLASSYS cotiza a unas 11,9 veces nuestro BPA de 2027e, algo por debajo de la mediana del grupo, pero hoy crece menos (9M26 +13 % con Sudamérica; −14 % sin ella en el 3T) y su margen ha caído por debajo del de Hugel y PharmaResearch. InMode, el fabricante occidental más parecido, cotiza a 9 veces con ventas planas y margen hundido: es el precedente de lo que pasa cuando un fabricante de equipos estéticos deja de crecer. La regresión múltiplo-crecimiento no tiene poder explicativo con tan pocos datos.';
D.comparables.comentario = D.comparables.comentario.replace('[B16 de la nota B; aquí 6]', '[6]');
D.transacciones.comentario = 'Las compras de fabricantes coreanos de equipos estéticos por capital privado se pagaron a 20-23 veces el EBITDA: Viol (VIG, 2025) 21,6x, Jeisys (Archimed, 2024) 22,9x y CLASSYS (Bain, 2022) 20,2x; Vaim, en venta, se negocia a unas 23 veces [' + d25 + ', 11]. Hoy CLASSYS vale en bolsa ≈ 1,49 billones de valor empresa, unas 8,5 veces el EBITDA de los últimos doce meses. Es candidata natural a una operación (Bain quiere salir y su préstamo pesa), pero el intento de 2024-2025 (Citi y JPMorgan) no encontró el precio pedido y, según la prensa, Bain lo ha frenado hasta que el precio se recupere [' + d29 + ']; la ley coreana todavía no obliga a extender el precio de control a los minoritarios, aunque se tramita [' + d26 + '].';
D.transacciones.comentario = D.transacciones.comentario.replace('aunque se tramita [' + d26 + ']', 'aunque se tramita una reforma');
D.huecos = (D.huecos || []).filter((h) => !/consenso/i.test(h.campo));
D._estado = 'completa (11-dic)';
guarda('D', D);

// ============================================================ E. Sentimiento
const E = lee('E');
const e6 = nueva(E.fuentes, { titulo: 'Foro de Naver (종목토론실) de 214150: 318 mensajes del 13-nov al 11-dic-2026 (API pública front-api/discussion)', editor: 'Naver Pay Securities', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://m.stock.naver.com/domestic/stock/214150/discussion' });
E.sentimiento.tono = 'Negativo';
E.sentimiento.tendencia = 'Estable';
E.sentimiento.revisadas = [
  { plataforma: 'Foro de Naver, 13-nov a 11-dic-2026', fecha: '2026-12', n_comentarios: 318, tono: 'Negativo', resumen: 'Insultos a la acción («acción basura»), burla de los objetivos de los analistas y comparaciones con APR y PharmaResearch, que rebotan; quejas porque la acción no sigue al sector en el rebote de China. Una minoría compra para cobrar el dividendo (piden 1.000-1.200 KRW) y espera la aprobación de Volnewmer en China en diciembre («si sale, 38.000»); otros creen que la caída del 23-nov anticipa malas noticias de China [' + e6 + '].' },
  ...E.sentimiento.revisadas.slice(0, 3),
];
E.sentimiento.temas = [
  { tema: 'Aprobación de Volnewmer en China (diciembre)', postura: 'Dividida', peso: 'Alto', contraste: 'La empresa la espera en diciembre y prepara distribuidor (nota B); a 11-dic no hay comunicación. Nuestro base no cuenta con ventas en China en 2027 más allá de un arranque pequeño.' },
  { tema: 'Bain y su préstamo: venta forzosa o venta del control', postura: 'Bajista', peso: 'Alto', contraste: 'La prensa dice que Bain frena la venta (nota C); no hay ejecución de la prenda ni bloque nuevo. Es el riesgo que más puede mover el precio.' },
  { tema: 'Dividendo de 2026', postura: 'Alcista', peso: 'Medio', contraste: 'La fecha de registro es el 31-dic; el importe lo decide el consejo en febrero (FnGuide espera 879 KRW). Con un flujo operativo de 23.611 M en 9M26 y deuda neta, repetir 1.000 KRW (65.000 M) exigiría más deuda.' },
  { tema: 'APR y la competencia en Corea', postura: 'Bajista', peso: 'Medio', contraste: 'APR lanzó su HIFU para clínicas el 1-dic (nota B). Es una amenaza real en el canal coreano, que ya cae un 36 %.' },
  { tema: 'La guía no se cumple: dirección poco creíble', postura: 'Bajista', peso: 'Medio', contraste: 'Cierto: la guía sigue sin retirarse y es inalcanzable (nota A).' },
];
E.sentimiento.lectura = 'El foro sigue en capitulación un mes después de los resultados: no hay euforia que temer, y el único catalizador que discuten es la aprobación en China. Los analistas siguen casi todos en comprar con objetivos de 26.000-45.000 KRW. Ningún tema del foro trae un hecho que no esté en las notas A-D; la venta de Bain y la competencia de APR están en riesgos y en el contexto de bolsa.';
E._estado = 'completa (11-dic)';
guarda('E', E);
console.log('Notas actualizadas al 11-dic: A', A.fuentes.length, 'fuentes; B', B.fuentes.length, '; C', C.fuentes.length, '; D', D.fuentes.length, '; E', E.fuentes.length);
