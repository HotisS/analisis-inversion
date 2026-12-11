// Actualización de las notas A-E de Hershey con el 3T26 (10-Q y comunicado del 29-oct-2026), la compra de BUILT Brands
// (8-K del 3-dic-2026) y el mercado del 10-dic-2026. Se aplica sobre los objetos de construir-notas.mjs (iteración del 14-oct)
// y sustituye todo lo que cambia. USD, millones; BPA ajustado de la empresa (misma base que el informe anterior).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const E = 'https://www.sec.gov/Archives/edgar/data/47111';
const U = {
  pr3: `${E}/000162828026068046/exhibit991_2026xq3.htm`,
  q3: `${E}/000162828026068136/hsy-20260927.htm`,
  k8built: `${E}/000162828026076897/hsy-20261130.htm`,
  prbuilt: `${E}/000162828026076897/exhibit991-wonkapressrelea.htm`,
  merger: `${E}/000162828026076897/ex21-projectwonkaxmergerag.htm`,
  f3almond: `${E}/000004711126000270/form3.xml`,
};

export default function actualiza({ A, B, C, D, E: Es, bj }) {
  // ============================================================ A. Cuentas
  const a = A.fuentes.length; // 21
  A.fuentes.push(
    { id: a + 1, titulo: 'Press release: Third-Quarter 2026 Financial Results (guía 2026 actualizada, conciliación del BPA ajustado, segmentos, balance a 27-sep-2026)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.pr3 },
    { id: a + 2, titulo: 'Form 10-Q del 3T26 (flujos de nueve meses, nota 4 de deuda, recompras, acciones a 26-oct-2026, cacao, Item 5)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.q3 },
    { id: a + 3, titulo: 'Form 8-K: acuerdo de fusión para comprar BUILT Brands (Item 1.01) y nota de prensa (2.800 M en caja, hasta 400 M de pago aplazado, ventajas fiscales de ≈500 M, cierre previsto en el 1T27)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-12-03', url: U.k8built },
    { id: a + 4, titulo: 'The Hershey Company Q3 2026 earnings call (transcripción): 2027, aranceles devueltos, cacao, 4T26', editor: 'ROIC.ai', tipo: 'Datos de mercado', fecha: '2026-10-29', url: 'https://www.roic.ai/quote/HSY/transcripts/2026-year/3-quarter' },
    { id: a + 5, titulo: 'Hershey Q3 2026 Earnings Call Transcript (preguntas de los analistas sobre cuota, margen del 4T y BPA de 2027)', editor: 'Webull', tipo: 'Datos de mercado', fecha: '2026-10-29', url: 'https://www.webull.com/news/15831751791289344' },
    { id: a + 6, titulo: 'The Hershey Company (HSY) M&A announcement summary: BUILT, margen EBITDA ajustado «en la zona media del 30 %»', editor: 'Quartr', tipo: 'Datos de mercado', fecha: '2026-12-03', url: 'https://quartr.com/events/the-hershey-company-hsy-m-a-announcement_3gheYc7M' },
    { id: a + 7, titulo: 'One Hershey begins to show its mettle (3T26: BPA ajustado 2,64 USD frente a 2,23 esperado)', editor: 'Food Business News', tipo: 'Prensa', fecha: '2026-10-30', url: 'https://www.foodbusinessnews.net/articles/31273-one-hershey-begins-to-show-its-mettle' },
  );
  const [PR3, Q3, BU, TR, TR2, QB, FBN] = [a + 1, a + 2, a + 3, a + 4, a + 5, a + 6, a + 7];

  A.negocio.descripcion = A.negocio.descripcion.replace('y ONE y Fulfil en barritas de proteína [1].', `y ONE y Fulfil en barritas de proteína [1]. El 30-nov-2026 firmó la compra de BUILT Brands (barritas y «puffs» de proteína, n.º 2 de las barritas de proteína en EE. UU.; ≈500 M de ventas en 2026, +17 %) por 2.800 M en caja más hasta 400 M de pagos aplazados; cierre previsto en el 1T27 [${BU}].`);
  A.negocio.como_gana_dinero = A.negocio.como_gana_dinero.replace('subida del 6 % en 2025 y de unos 11-12 puntos en el 1S26, con volumen del −5 % en el semestre [1, 3].', `subida del 6 % en 2025 y de 11 puntos en los nueve primeros meses de 2026, con volumen del −7 % (−10 % en el 3T26) [1, ${PR3}].`);
  A.negocio.clientes = 'Concentración alta: McLane Company compró el 27 % de las ventas en 2025, el 27 % en 2024 y el 28 % en 2023, y es el canal de Walmart y de la conveniencia [1]. No hay contratos de duración larga: se vende por pedido a mayoristas, cadenas, farmacias, tiendas de dólar y clubes. El poder de precios está demostrado: en 2022 subió precios un 8 % con volumen positivo, y en 2025-2026 trasladó el cacao (precio +6 % en 2025 y +11 % en los nueve meses de 2026) [15, 1, ' + PR3 + ']. El límite está a la vista: el volumen de Confitería de Norteamérica cayó un 11 % en el 3T26 y la cuota de caramelos, chicles y caramelos de menta (CMG) bajó en las 12 semanas a 27-sep-2026 frente al lanzamiento de Reese\'s del año anterior [' + PR3 + ']. La dirección dice que no devolverá precio: usará promociones de formato y precio, con un precio de un solo dígito en el 4T26 y un arrastre bajo en 2027 [' + TR2 + '].';
  A.negocio.kpis = [
    { kpi: 'Crecimiento orgánico', valor_anterior: '5,8 % (1S26)', valor_actual: '0,8 % (3T26); 4,0 % en 9M26; guía 2026 ≈3 %', variacion: 'Se frena', comentario: `Precio +11 puntos y volumen −10 en el 3T26 [${PR3}]` },
    { kpi: 'Volumen de Confitería de Norteamérica', valor_anterior: '−10 % (2T26)', valor_actual: '−11 % (3T26)', variacion: 'Igual de malo', comentario: `Elasticidad y calendario de envíos; la mitad de las marcas de chocolate moderan la caída de unidades [${PR3}, ${FBN}]` },
    { kpi: 'Margen bruto ajustado', valor_anterior: '41,6 % (2T26)', valor_actual: '42,7 % (3T26); 41,6 % en 9M26', variacion: '+1.090 pb en el 3T', comentario: `Con aranceles devueltos; 2026: ≈+370 pb (+330 sin devoluciones) [${PR3}, ${TR}]` },
    { kpi: 'Cuota de CMG en EE. UU. (Circana)', valor_anterior: 'Pierde cuota (2T26)', valor_actual: 'Pierde cuota (12 semanas a 27-sep-2026); venta al consumidor +0,8 %', variacion: 'Empeora', comentario: `Frente al lanzamiento de Reese\'s del año anterior [${PR3}]` },
    { kpi: 'Venta al consumidor de snacks salados (sin LesserEvil)', valor_anterior: '+6,5 % (2T26)', valor_actual: '+4,0 % (12 semanas a 27-sep-2026)', variacion: 'Se frena', comentario: `Gana cuota; margen del segmento del 12,1 % (18,0 %) por logística y fabricación [${PR3}]` },
    { kpi: 'BPA ajustado', valor_anterior: '6,31 USD (2025)', valor_actual: '6,89 USD en 9M26 (+49,1 %); guía 2026: 8,58-8,74', variacion: '+36-38,5 %', comentario: `Incluye 0,25 USD de aranceles devueltos (no se repiten) [${PR3}]` },
  ];

  // LTM a 27-sep-2026 = 2025 + 9M26 − 9M25 [1, PR3, Q3]
  A.financieros.ltm = { periodo: 'LTM sep-26', fecha_fin: '2026-09-27', ingresos: 12258.0, ebitda: 3083.8, ebit: 2545.9, beneficio_neto: 1793.7, bpa: 8.58, dpa: 5.726, dpa_extraordinario: 0, fcf: 2048.7, participadas_en_ebitda: null, no_recurrentes_en_ebitda: -12.6 };
  A.financieros.comentario = A.financieros.comentario.replace(/En 2026 se recupera:.*\[3\]\./, `En 2026 se recupera: 21,9 % de margen operativo ajustado en los nueve meses frente al 16,8 % del mismo periodo de 2025, y 23,0 % en el 3T26 (13,3 %), con 57 M de aranceles devueltos en el trimestre [${PR3}, ${TR}].`);
  A.financieros.ajustes += ` En los últimos doce meses a septiembre de 2026 (LTM) la diferencia entre beneficio operativo ajustado y publicado es de −12,6 M (2025: +528,9 M; 9M26: −97,0 M, con 186,1 M de ganancias de derivados; 9M25: +444,5 M) [${PR3}]. El BPA ajustado de 2026 incluye 0,25 USD de aranceles devueltos (0,22 en el 3T y 0,03 en el 2T), que la empresa quitará de la base de 2027 [${PR3}, ${TR}].`;

  A.trimestres.items = A.trimestres.items.filter((x) => x.periodo !== '4T24').concat([
    { periodo: '3T26', ingresos: 3275.5, crecimiento_pct: 3.0, crecimiento_organico_pct: 0.8, ebitda: null, margen_ebitda_pct: null, bpa: 2.64, vs_consenso: 'Superior' },
  ]);
  A.trimestres.ultima_presentacion = `En el 3T26 (29-oct-2026) el BPA ajustado fue de 2,64 USD (+103 %) frente a 2,23 esperado, con 0,22 USD de aranceles devueltos; ventas de 3.275,5 M (+3,0 %; orgánico +0,8 %: precio +11 y volumen −10) [${PR3}, ${FBN}]. La dirección subió la guía de BPA ajustado a 8,58-8,74 USD (+36-38,5 %) solo por los aranceles devueltos: sin ellos la deja igual; bajó la de ventas orgánicas a ≈3 % (3-3,5 %) y avisó de un consumidor «más cauto», de la conveniencia a la baja (−5 % en septiembre) y de un Halloween presionado por los precios [${PR3}, ${TR}, ${FBN}]. Para 2027 mantiene ventas +2-4 % (parte baja si la categoría sigue floja) y una recuperación del BPA «de doble dígito bajo» sobre una base sin aranceles devueltos (8,41 USD en el punto medio), pero el nuevo director financiero dijo que la logística y los insumos distintos del cacao podrían dejarla por debajo del marco del día del inversor [${TR}, ${TR2}]. Las preguntas se centraron en la cuota perdida, la distancia de precio con la marca blanca, el margen bruto implícito del 4T (≈39 %, que no confirmó) y el BPA de 2027; no dio cifras de volumen hasta febrero [${TR2}]. Frente al 2T26 (30-jul) cambia el tono: entonces «primer semestre fuerte» y marco de 2027 intacto; ahora recuperación del margen sí, pero con volumen débil y 2027 con riesgo a la baja [3, 19].`;

  A.balance.vencimientos = [
    { anio: '2026', importe: 0 }, { anio: '2027', importe: 193.6 }, { anio: '2028', importe: 850 }, { anio: '2029', importe: 300 }, { anio: '2030', importe: 850 }, { anio: '2031+', importe: 2450 },
  ];
  A.balance.liquidez = `Caja de 676,7 M al 27-sep-2026, papel comercial de 269,1 M y créditos bancarios de 166,9 M a corto; línea de crédito comprometida de 1.875 M hasta octubre de 2030, sin disponer, que respalda el papel comercial [${Q3}]. La compra de BUILT (2.800 M) se pagará con caja y papel comercial, con financiación a largo plazo por decidir [${BU}].`;
  A.balance.comentario = `La deuda bruta bajó de 5.610,7 M en junio a 5.126,5 M el 27-sep-2026 al devolver en agosto los bonos de 500 M al 2,30 %: 436,0 M a corto, 197,8 M de parte corriente (debentures al 7,2 % de 2027) y 4.492,6 M a largo, con 75,6 M de arrendamientos financieros dentro [${Q3}]. Deuda neta de 4.449,8 M, 1,4 veces el EBITDA ajustado de los últimos doce meses (≈3.072 M) [${PR3}]. Con BUILT la deuda subirá en ≈2.800 M en el 1T27: la deuda neta pasaría a unas 2,3 veces el EBITDA (con el de BUILT), y la empresa dice que vuelve a su apalancamiento objetivo en 24 meses sin cambio de rating [${BU}]. El circulante sube con la estacionalidad: clientes de 1.113,4 M y existencias de 1.608,8 M en septiembre frente a 729,5 M y 1.429,3 M en diciembre [${PR3}].`;
  A.flujos.comentario = `El flujo de explotación fue de 2.277,4 M en 2025 (2.531,6 M en 2024) pese al beneficio publicado de 883,3 M, porque las pérdidas de valor razonable de los derivados no son caja [1]. En los nueve meses de 2026 sube a 1.638,8 M (1.350,8 M), con 385,7 M más de clientes por la estacionalidad; el capex fue de 305,0 M y la guía del año es de ≈450 M (3,7 % de las ventas) [${Q3}, ${PR3}]. Flujo libre de 1.749 M en 2025 y de 2.049 M en los últimos doce meses a septiembre [1, ${Q3}]. En los nueve meses pagó 859,2 M de dividendos y recompró 439,4 M de acciones (200 M del programa y 239,4 M para compensar dilución, todo en el 1S) [${Q3}]. Estimación propia: el capex de mantenimiento ronda la amortización del inmovilizado material (328,5 M en 2025, el 2,8 % de las ventas) [17].`;
  A.calidad.senales = [
    { senal: 'BPA publicado y ajustado muy distintos por los derivados de cacao', nivel: 'Media', comentario: `2025: 4,34 frente a 6,31 USD; en 2026 al revés (3T26: 2,88 frente a 2,64) [4, ${PR3}]` },
    { senal: 'Aranceles devueltos dentro del BPA ajustado de 2026', nivel: 'Baja', comentario: `0,25 USD (66 M) que no se repiten en 2027; la empresa los quita de la base [${PR3}, ${TR}]` },
    { senal: 'Costes de reorganización y de integración recurrentes excluidos del ajustado', nivel: 'Baja', comentario: `0,30-0,35 y 0,35-0,40 USD previstos en 2026; con BUILT seguirán en 2027 [${PR3}]` },
    { senal: 'Fondo de comercio e intangibles del 39 % del activo (subirá con BUILT)', nivel: 'Baja', comentario: `5.408 M a 27-sep-2026; BUILT añadirá la mayor parte de sus 2.800 M [${PR3}, ${BU}]` },
  ];
  A.capital.politica = `Dividendo creciente y prioritario: 5,48 USD por acción en 2025 y 1,452 trimestral en 2026 (5,81 anualizado, +6 %); el del 4T26 se declaró el 29-oct [1, ${PR3}]. Recompras: 439,4 M en el 1S26; quedan ≈270 M del programa de 2023 y 500 M del de junio de 2026 [${Q3}]. Con BUILT la prioridad pasa a devolver el apalancamiento a su objetivo en 24 meses [${BU}]. Prioridades declaradas: invertir en el negocio, dividendo, compras que encajen (snacks salados, proteína y «mejor para ti») y recompras [1, 18].`;
  A.capital.adquisiciones = A.capital.adquisiciones.concat([
    { anio: '2027 (pendiente)', objetivo: 'BUILT Brands (barritas y «puffs» de proteína)', importe: 2800, ev_ebitda: null, financiacion: 'Caja y papel comercial; hasta 400 M de pagos aplazados por objetivos', resultado: `Firmada el 30-nov-2026; cierre previsto en el 1T27 (Hart-Scott-Rodino). ≈5,6 veces las ventas de 2026 (≈4,6 netas de 500 M de ventajas fiscales); margen EBITDA ajustado «en la zona media del 30 %» según la presentación (≈16 veces el EBITDA, ≈13 neto: estimación propia). La empresa espera que aumente el BPA el primer año [${BU}, ${QB}]` },
  ]);
  A.capital.comentario = `Asignador de capital correcto, sin errores grandes: en 2021-2025 devolvió 5.826 M (dividendos y recompras) y compró por 2.598 M, sobre todo snacks salados, que hoy dan el 11 % de las ventas y el 9 % del resultado de los segmentos [1]. El rendimiento de lo comprado es modesto: 241,8 M de resultado de segmento en 2025 sobre unos 3.600 M invertidos en el salado desde 2018 (≈ 6,7 % antes de impuestos y de costes centrales), y el margen del salado cayó al 12,1 % en el 3T26 [1, ${PR3}]. BUILT es la compra más cara de su historia: 2.800 M por ≈500 M de ventas (≈2.300 M netos de ventajas fiscales); con un margen EBITDA en la zona media del 30 % pagaría unas 16 veces el EBITDA de 2026 (≈13 veces neto), más que las 13 veces a las que cotiza la propia Hershey (estimación propia) [${BU}, ${QB}]. El rendimiento antes de impuestos del primer año rondará el 6-7 %, por debajo del WACC: la compra crea valor solo si BUILT sigue creciendo a doble dígito.`;
  A.huecos = (A.huecos || []).concat([
    { seccion: 'capital', campo: 'EBITDA de BUILT y múltiplo pagado', tipo: 'Complemento', intentos: `1) 8-K y nota de prensa del 3-dic-2026 (solo ventas y precio); 2) presentación a inversores (anexo 99.2, en imágenes) y resumen de Quartr (margen «en la zona media del 30 %»); 3) prensa (Jefferies, Stocktwits: sin EBITDA)`, decision: 'Calculado y marcado como estimación' },
  ]);

  // ============================================================ B. Sector y competencia
  const b = B.fuentes.length;
  B.fuentes.push(
    { id: b + 1, titulo: 'Cocoa futures (CC=F) y azúcar (SB=F), cierres mensuales 2025-2026: 5.453 USD/t en oct-2026 y 5.261 el 11-dic-2026', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/CC%3DF/history/' },
    { id: b + 2, titulo: 'Form 10-Q del 3T26: cacao medio de 2,08 USD/lb en 9M26 (−43 % frente a 2025), excedente histórico en 2025/26 y campaña 2026/27 equilibrada', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.q3 },
    { id: b + 3, titulo: 'Press release: Third-Quarter 2026 Results (cuota de CMG, snacks salados, Internacional)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.pr3 },
    { id: b + 4, titulo: 'Hershey Announces Intent to Acquire BUILT Brands (n.º 2 en barritas de proteína en EE. UU., Circana)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-12-03', url: U.prbuilt },
    { id: b + 5, titulo: 'Supreme Court IEEPA tariff refunds (devoluciones de aranceles tras la sentencia)', editor: 'KPMG', tipo: 'Sectorial', fecha: '2026-02', url: 'https://kpmg.com/kpmg-us/content/dam/kpmg/taxnewsflash/pdf/2026/02/kpmg-report-supreme-court-ieepa-tariff-refunds.pdf' },
  );
  const [CC, Q3B, PR3B, BUB, KP] = [b + 1, b + 2, b + 3, b + 4, b + 5];
  B.historia.hitos = B.historia.hitos.map((h) => (h.anio === '2026' ? { anio: '2026', hito: `Día del inversor (31-mar), venta de ordinarias del fideicomiso, nuevo director financiero (sep) y compra de BUILT Brands por 2.800 M (firmada el 30-nov) [11, ${BUB}]` } : h));
  B.sector.drivers = B.sector.drivers.map((d) => {
    if (d.driver === 'Precio del cacao') return { ...d, evidencia: `Futuro de 10.987 USD/t en ene-2025, 3.494 en abr-2026, 6.650 en ago-2026 y 5.261 el 11-dic-2026 [5, ${CC}]; media de 9M26 un 43 % por debajo de la de 2025 [${Q3B}]` };
    if (d.driver.startsWith('Elasticidad')) return { ...d, evidencia: `Volumen de confitería de Hershey −11 % en el 3T26 (−10 % en el 2T26) y −6,6 % en Lindt en 2025 [${PR3B}, 6]` };
    if (d.driver.startsWith('Snacks salados')) return { ...d, driver: 'Snacks salados, proteína y «mejor para ti»', evidencia: `Venta al consumidor de snacks salados de Hershey +4,0 % en el 3T26; BUILT crece un 17 % en 2026 [${PR3B}, ${BUB}]` };
    return d;
  });
  B.sector.ciclo.comentario = `El ciclo que importa es el del cacao, no el económico: el margen bruto ajustado de Hershey cayó al 37,2 % en 2025 y vuelve al 42,7 % en el 3T26 con el cacao a la mitad que en 2025 [${PR3B}, ${Q3B}]. El chocolate aguanta las recesiones: en 2008-09 y en 2020 Hershey creció (ventas +2,0 % en 2020) [3]. En 2022 subió precios un 8 % con volumen positivo; el problema llegó en 2024-2026, con subidas de doble dígito y volumen a la baja [10, ${PR3B}]. La campaña 2025/26 cierra con un excedente histórico y la 2026/27 se espera equilibrada [${Q3B}]; el futuro está en 5.261 USD/t, por debajo de los 5.728 del informe anterior [${CC}].`;
  B.sector.regulacion = `Aranceles de EE. UU.: el cacao quedó fuera de los aranceles recíprocos en noviembre de 2025 y, tras la sentencia del Tribunal Supremo sobre los aranceles de la IEEPA, Hershey recibe devoluciones (66 M en 2026, 0,25 USD por acción) que no se repiten [${KP}, ${PR3B}]. La guía no incluye devoluciones futuras [${PR3B}]. Reglamento europeo de deforestación (EUDR), con diligencia sobre cacao, palma y soja, que afecta poco a Hershey (12 % de ventas fuera de EE. UU.) [3]. Etiquetado y publicidad de productos con azúcar y estudios sobre metales pesados en el chocolate negro (2022-2023) [1]. La compra de BUILT necesita el visto bueno de competencia (Hart-Scott-Rodino) [${BUB}].`;
  B.sector.tendencias = B.sector.tendencias.replace('el salado y la proteína son ya el 11 % de sus ventas [3].', `el salado y la proteína son ya el 11 % de sus ventas y, con BUILT (≈500 M), pasarán de un 15 % [3, ${BUB}].`);
  B.competencia.amenazas = `Tres amenazas, de mayor a menor. Primera, que la caída de volumen deje de ser elasticidad pasajera y se convierta en pérdida de hábito: el volumen de confitería cayó un 11 % en el 3T26 y la cuota de CMG volvió a bajar [${PR3B}]; probabilidad media. Segunda, los GLP-1: menos consumo de dulces entre los usuarios, que crecen cada año [9]; probabilidad media y efecto lento; la compra de BUILT (proteína) es en parte una defensa. Tercera, la marca blanca y Mars reforzada con Kellanova en el canal de conveniencia [1]; probabilidad baja-media. El foso de marca no se ha estrechado en precio, pero sí en volumen.`;
  B.esg.controversias = B.esg.controversias.replace('En septiembre de 2026 ganó', 'En septiembre de 2026 ganó') ;

  // ============================================================ C. Equipo y gobierno
  const c = C.fuentes.length;
  C.fuentes.push(
    { id: c + 1, titulo: 'Form 4 de Hershey, 11-dic-2025 a 11-dic-2026 (herramienta form4.mjs sobre EDGAR: 177 presentaciones)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-12-11', url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000047111&type=4' },
    { id: c + 2, titulo: 'Form 3: Amanda C. Almond, President International (desde el 12-oct-2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-10-19', url: U.f3almond },
    { id: c + 3, titulo: 'Press release: Third-Quarter 2026 Results (guía de 2026)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.pr3 },
    { id: c + 4, titulo: 'Form 10-Q del 3T26, Item 5 (ningún plan 10b5-1 nuevo ni terminado en el 3T26)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.q3 },
  );
  const [F4, F3, PR3C, Q3C] = [c + 1, c + 2, c + 3, c + 4];
  C.directivos.equipo = C.directivos.equipo.map((p) => {
    if (p.nombre === 'Rohit Grover') return { nombre: 'Amanda C. Almond', cargo: 'Presidenta de Internacional', desde: '2026', participacion_pct: 0.0, trayectoria: `Nombrada el 12-oct-2026 (Form 3) con contrato de Hershey UK Finance; sustituye a Rohit Grover. Hereda un segmento con pérdidas: margen del −13,3 % en el 3T26 y ventas orgánicas −9,7 % [${F3}, ${PR3C}].` };
    if (p.nombre === 'Kirk Tanner') return { ...p, trayectoria: `Consejero delegado de Wendy\'s (2024-2025) y antes de PepsiCo Beverages North America; llegó el 18-ago-2025 [1]. Compró 2.000 acciones en noviembre de 2025 (≈0,37 M USD) [7]. Primer año: margen recuperado con el cacao y guía de 2026 subida en octubre; primera gran compra (BUILT, 2.800 M) en diciembre [${PR3C}].` };
    return p;
  });
  C.directivos.historial_guidance = C.directivos.historial_guidance.map((h) => (h.anio === '2026' ? { anio: '2026', guia: 'BPA ajustado de 8,20-8,52 USD (feb); 8,36-8,52 (jul); 8,58-8,74 con 0,25 de aranceles devueltos (oct)', real: '6,89 USD en 9M26 (+49,1 %)', cumplida: 'Parcial' } : h));
  C.directivos.comentario = `Equipo casi nuevo: consejero delegado desde agosto de 2025, presidente de EE. UU. que se fue en mayo de 2026, director de cadena de suministro desde junio, director financiero desde septiembre (Voskuil se jubila en el 1T27) y presidenta de Internacional desde octubre de 2026 [1, 3, 4, 5, ${F3}]. Los relevos de finanzas y suministro son ordenados, pero cinco cambios en catorce meses son muchos. El historial de guías es bueno: cumplió o batió en 2022, 2023 y 2025, falló por poco en 2024 y en 2026 la sube [9, ${PR3C}]. El riesgo es de ejecución: un equipo que no ha cerrado un ejercicio completo junto integra en 2027 la compra más cara de su historia y defiende un 2027 que el propio director financiero ve por debajo del marco del día del inversor.`;
  C.gobierno.accionistas = C.gobierno.accionistas.map((x) => (x.nombre.startsWith('Hershey Trust') ? { ...x, variacion: `Vende ordinarias desde marzo de 2026 a un ritmo de ≈210.000 al mes: 1,87 M acciones por 339 M USD hasta el 9-dic-2026 [${F4}, 8]` } : x));
  C.gobierno.insiders = [
    { fecha: '2026-03 a 2026-12', persona: 'Hershey Trust Company (accionista de control)', operacion: 'Venta', acciones: 1870000, importe: 339.31 },
    { fecha: '2025-12 a 2026-08', persona: 'Steven Voskuil (director financiero hasta sep-2026; plan 10b5-1)', operacion: 'Venta', acciones: 12950, importe: 2.49 },
    { fecha: '2026-02', persona: 'Rohit Grover (presidente de Internacional; plan 10b5-1)', operacion: 'Venta', acciones: 3500, importe: 0.79 },
    { fecha: '2026-02', persona: 'Jason Reiman (cadena de suministro; plan 10b5-1)', operacion: 'Venta', acciones: 2000, importe: 0.45 },
    { fecha: '2026', persona: 'Jennifer McCalman (directora contable; plan 10b5-1)', operacion: 'Venta', acciones: 710, importe: 0.13 },
    { fecha: '2026', persona: 'Cordel Robbin-Coker (consejero; plan 10b5-1)', operacion: 'Venta', acciones: 383, importe: 0.07 },
  ];
  C.gobierno.alertas = [
    `Venta continuada de ordinarias del accionista de control: 1,87 M acciones (339 M USD) entre marzo y el 9-dic-2026, unas 210.000 al mes; sin compras de directivos en 12 meses [${F4}].`,
    `Rotación de la cúpula: consejero delegado (ago-2025), presidente de EE. UU. (salida en mayo de 2026), cadena de suministro (jun-2026), director financiero (sep-2026) y presidenta de Internacional (oct-2026) [1, 3, 4, 5, ${F3}].`,
    'Voto contra la remuneración del capital libre del 20,4 % en 2026 y cerca del 28 % entre las ordinarias en 2025 [1, 2].',
  ];
  C.gobierno.cambios_cupula_24m = 1;

  // ============================================================ D. Mercado y valoración
  const raw = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-yahoo-raw.json'), 'utf8'));
  const comps = JSON.parse(fs.readFileSync(path.join(dir, 'comparables-calc.json'), 'utf8')).filter((x) => x.ticker !== 'HSY')
    .map((x) => (x.ticker === 'BARN' ? { ...x, fcf_yield_pct: null } : x));
  const v = (x) => (x && typeof x === 'object' ? x.raw : x);
  const h = raw.HSY; const tr = Object.fromEntries(h.earningsTrend.trend.map((t) => [t.period, t]));
  D.fuentes = [
    { id: 1, titulo: 'Históricos diarios de HSY, ^GSPC y XLP (herramientas/bolsa.mjs y movimiento.mjs, cierre del 10-dic-2026)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://finance.yahoo.com/quote/HSY/history/' },
    { id: 2, titulo: 'HSY quoteSummary: earningsTrend (BPA 2026-2027 de 22 analistas, revisiones a 30 y 90 días), recommendationTrend (23) y objetivos (21)', editor: 'Yahoo Finance', tipo: 'Analistas', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/HSY/analysis/' },
    { id: 3, titulo: 'Fichas quoteSummary de siete comparables (Lindt, Mondelez, Nestlé, Barry Callebaut, Meiji, Ezaki Glico, Orion), 11-dic-2026', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/MDLZ/key-statistics/' },
    { id: 4, titulo: 'Tipos de cambio USD/CHF 0,8581, USD/JPY 161,242 y USD/KRW 1.323,74 (11-dic-2026)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://finance.yahoo.com/quote/CHF%3DX/' },
    { id: 5, titulo: 'J.M. Smucker confirms deal to buy Hostess Brands for $5.6bn (≈17,2 veces el EBITDA ajustado de 2023)', editor: 'Just Food', tipo: 'Prensa', fecha: '2023-09-11', url: 'https://www.just-food.com/news/j-m-smucker-confirms-deal-to-buy-hostess-brands-for-5-6bn' },
    { id: 6, titulo: 'Ficha sectorial «Chocolate»: Mars–Kellanova (35.900 M USD, 16,4 veces el EBITDA ajustado, prima del 44 %)', editor: 'Elaboración propia (repositorio)', tipo: 'Sectorial', fecha: '2026-10-14', url: 'sectores/chocolate-2026-10-14.md' },
    { id: 7, titulo: 'Hershey To Acquire LesserEvil Snacks For Reported $750M', editor: 'NOSH', tipo: 'Prensa', fecha: '2025-04', url: 'https://www.nosh.com/news/2025/hershey-to-acquire-lesserevil-snacks' },
    { id: 8, titulo: 'Form 10-K 2022 (compras de 2021: Lily\'s, Dot\'s y Pretzels por 1.601 M)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2023-02-17', url: `${E}/000004711123000012/hsy-20221231.htm` },
    { id: 9, titulo: 'Form 10-Q del 3T26 (acciones en circulación a 26-oct-2026: 146,37 M ordinarias y 54,61 M clase B; deuda y caja a 27-sep-2026)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.q3 },
    { id: 10, titulo: 'Press release: Third-Quarter 2026 Results (guía 2026 actualizada)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-10-29', url: U.pr3 },
    { id: 11, titulo: 'HSY analyst ratings: cambios de recomendación y objetivo del 15-oct al 18-nov-2026', editor: 'Benzinga', tipo: 'Analistas', fecha: '2026-12-11', url: 'https://www.benzinga.com/stock/HSY/ratings' },
    { id: 12, titulo: 'Form 8-K: acuerdo de compra de BUILT Brands (2.800 M; cierre previsto en el 1T27; comisión de ruptura de 98 M por competencia)', editor: 'The Hershey Company (SEC EDGAR)', tipo: 'Primaria', fecha: '2026-12-03', url: U.k8built },
    { id: 13, titulo: 'Hershey\'s $2.8B Protein Snack Bet Is «Both Offensive And Defensive», Jefferies Says (mantener, 170 USD)', editor: 'Stocktwits News', tipo: 'Prensa', fecha: '2026-12-03', url: 'https://stocktwits.com/news-articles/markets/equity/hershey-protein-snack-bet-is-both-offensive-and-defensive-jefferies-says/cN55UHfR9Aj' },
    { id: 14, titulo: 'The Hershey Company (HSY) M&A announcement summary (BUILT: margen EBITDA ajustado en la zona media del 30 %)', editor: 'Quartr', tipo: 'Datos de mercado', fecha: '2026-12-03', url: 'https://quartr.com/events/the-hershey-company-hsy-m-a-announcement_3gheYc7M' },
    { id: 15, titulo: 'Hershey raised its 2026 outlook but 2027 still looks tight (RBC: objetivo 206 → 190 USD)', editor: 'Finimize', tipo: 'Prensa', fecha: '2026-10-30', url: 'https://finimize.com/content/hershey-raised-its-2026-outlook-but-2027-still-looks-tight' },
    { id: 16, titulo: 'Seeking Alpha, titulares de HSY (BofA la incluye en su lista Global Defenders, 2-dic-2026; USANA cobra ≈180 M por su parte de BUILT, 8-dic-2026)', editor: 'Seeking Alpha', tipo: 'Prensa', fecha: '2026-12-08', url: 'https://seekingalpha.com/symbol/HSY' },
    { id: 17, titulo: 'Hershey Q3 2026 Earnings Call Transcript (2027: ventas +2-4 %, BPA quizá por debajo del marco)', editor: 'Webull', tipo: 'Datos de mercado', fecha: '2026-10-29', url: 'https://www.webull.com/news/15831751791289344' },
  ];
  D.identificacion = {
    ...D.identificacion,
    precio: bj.identificacion.precio, fecha_precio: bj.identificacion.fecha_precio, acciones: 201.0, capitalizacion_publicada: Math.round(v(h.price.marketCap) / 1e6),
    max_52s: bj.identificacion.max_52s, min_52s: bj.identificacion.min_52s,
    volumen_medio_diario: `≈ ${String(bj.volumen_3m.importe_dia_millones).replace('.', ',')} M USD/día (${(bj.volumen_3m.acciones_dia / 1e6).toFixed(2).replace('.', ',')} M acciones, 3 meses)`,
    proximos_resultados: '2027-02-04',
  };
  const e0 = tr['0y'], e1 = tr['+1y'];
  const n = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
  D.consenso = {
    guidance: `Guía 2026 del 29-oct-2026: ventas ≈+5 % (2 puntos de LesserEvil), orgánico ≈3 % (antes 3-3,5 %), BPA ajustado +36-38,5 % (8,58-8,74 USD, con 0,25 de aranceles devueltos; sin ellos, la guía anterior de 8,36-8,52), BPA publicado de 8,00-8,26, tipo efectivo ≈25 %, intereses ≈200 M, capex ≈450 M y ≈100 M de ahorros del programa AAA [10]. Confirmada el 3-dic-2026 con la compra de BUILT [12]. Para 2027: ventas +2-4 % (parte baja si la categoría sigue floja) y una recuperación del BPA de doble dígito bajo sobre la base sin aranceles devueltos, con riesgo de quedarse por debajo del marco del día del inversor por logística e insumos; guía formal en febrero de 2027 [17, 15]. BUILT, con cierre en el 1T27, aumentaría el BPA el primer año (Jefferies: un poco) [12, 13].`,
    estimaciones: [
      { periodo: '2026e', ingresos: Math.round(v(e0.revenueEstimate.avg) / 1e6), ebitda: null, ebit: null, bpa: Math.round(v(e0.earningsEstimate.avg) * 100) / 100, dpa: null, fuente: `Yahoo, ${v(e0.earningsEstimate.numberOfAnalysts)} analistas (${n(v(e0.epsTrend['90daysAgo']))} hace 90 días) [2]` },
      { periodo: '2027e', ingresos: Math.round(v(e1.revenueEstimate.avg) / 1e6), ebitda: null, ebit: null, bpa: Math.round(v(e1.earningsEstimate.avg) * 100) / 100, dpa: null, fuente: `Yahoo, ${v(e1.earningsEstimate.numberOfAnalysts)} analistas (${n(v(e1.epsTrend['90daysAgo']))} hace 90 días) [2]` },
    ],
    recomendaciones: { n_analistas: 23, comprar: 7, mantener: 15, vender: 1, po_medio: Math.round(v(h.financialData.targetMeanPrice) * 100) / 100, po_min: v(h.financialData.targetLowPrice), po_max: v(h.financialData.targetHighPrice) },
    revisiones: `Recortes. El BPA de 2027 bajó de 9,87 USD hace 90 días a 9,45 hoy (−4 %), y el del 4T26 de 2,14 a 1,79, porque la guía subida solo recoge los aranceles devueltos y la dirección rebajó el tono de 2027 [2, 17]. El de 2026 sube de 8,49 a 8,68 por esos aranceles [2]. Los objetivos bajaron tras el 3T26: JPMorgan 183 → 166, Wells Fargo 170 → 160, RBC 206 → 190, Evercore 210 → 200, BNP Paribas 195 → 190, UBS 178 → 175, Barclays 178 → 171 y TD Cowen pasó de comprar a mantener (198 → 173) [11]. Jefferies mantiene 170 tras BUILT [13]. Objetivo medio de Yahoo: 180,81 USD (mediana 173; 21 analistas), frente a 201,05 de Stock Analysis en octubre [2]. Recomendación mayoritaria: mantener (15 de 23) [2].`,
    base_ebitda: 'ajustado', ajuste_ebitda_pct_ventas: null,
    confianza: 'Media',
  };
  D.bolsa = {
    ...bj.bolsa,
    beta: bj.betas.mensual_5a,
    posicion_corta_pct: null,
    comentario: `La acción cotiza a 178,69 USD (cierre del 10-dic-2026), un 8,8 % por encima del cierre del informe anterior (164,25 el 14-oct) y un 24,4 % por debajo del máximo de 52 semanas (239,48 USD el 2-mar-2026) [1]. En un año cae un 1,6 % frente al +2,1 % del S&P 500 y el +14,1 % del ETF de consumo básico (XLP); a cinco años, −0,9 % anual [1]. Desde el mínimo del 30-sep (157,61) sube un 13 %: los resultados del 3T26 cayeron el día (−2,1 %) y rebotaron los dos siguientes (+3,3 % y +3,4 %), y en noviembre la rotación hacia valores defensivos la llevó a 182,77 [1]. La compra de BUILT apenas la movió (−0,6 % el 3-dic) [1]. La beta mensual a cinco años es casi nula (${String(bj.betas.mensual_5a).replace('.', ',')}; ${String(bj.betas.ajustada_mensual_5a).replace('.', ',')} ajustada): el precio lo mueven el cacao y el volumen, no el mercado [1].`,
    contexto: null, // lo rellena propio
    confianza: 'Alta',
  };
  D.multiplos_historicos = {
    serie: bj.cierres_ejercicio.filter((x) => +x.anio >= 2019).map((x) => ({ anio: x.anio, precio_cierre: x.precio_cierre, ev_ebitda_ntm: null, per_ntm: null, excluir: x.anio === '2025' })),
    comentario: 'Con el BPA ajustado, Hershey cotizó a 19-27 veces el BPA del mismo año en 2019-2024 y a 20-24 veces el del año siguiente (mediana de cinco años de la historia adelantada: 21,2 veces) [1]. Hoy cotiza a unas 19 veces nuestro BPA de 2027 (18,9 veces el del consenso): un descuento del 10 % frente a su historia adelantada, la mitad que en octubre. Excluimos 2025 al cierre (28,8 veces sobre un BPA hundido por el cacao) y 2024 en la historia adelantada (26,8 veces el BPA de 2025). El descuento tiene motivos: la tasa a 10 años está en el 4,9 % (1,5-2 % en 2019-2021), el volumen cae y los GLP-1 ponen en duda el crecimiento a largo plazo.',
    confianza: 'Media',
  };
  D.comparables = {
    criterio: 'Fabricantes cotizados de chocolate y confitería de marca: Lindt (prémium, rival en EE. UU.), Mondelez, Nestlé, Meiji, Ezaki Glico y Orion, y Barry Callebaut como termómetro del cacao [3]. Fuera: Mars y Ferrero (no cotizan) y PepsiCo (snacks salados, otro perfil). Cifras rehechas con Yahoo el 11-dic-2026 (no llevadas al precio desde octubre): capitalización convertida a USD [3, 4]; valor empresa = capitalización + deuda − caja; EV/EBITDA de los próximos 12 meses = EV ÷ (EBITDA de los últimos 12 meses × ventas estimadas de los próximos 12 ÷ ventas de los últimos 12), estimación propia; PER de los próximos 12 meses con el BPA del consenso ponderado por los meses de cada ejercicio (Barry a agosto, Meiji a marzo). FCF de Barry Callebaut fuera (dato de Yahoo anómalo).',
    empresas: comps,
    comentario: 'Hershey cotiza a 18,9 veces el BPA del consenso de los próximos 12 meses, por debajo de la mediana del grupo (19,4) y de Lindt (25,3), y en línea con Mondelez (19,4) y Nestlé (18,2), con el margen EBITDA más alto del grupo (25,6 % en los últimos 12 meses frente al 19,8 % de Lindt y el 18,1 % de Mondelez) [3]. En EV/EBITDA es la más barata de las grandes (13,0 veces frente a 14,4 Mondelez, 17,0 Nestlé y 17,4 Lindt). El descuento frente a Lindt se explica por el crecimiento (Lindt vende prémium y se expande fuera de Europa; Hershey depende de EE. UU. con volumen negativo) y por la tasa libre en dólares. Barry Callebaut y Ezaki Glico tienen PER inflados por beneficios deprimidos y Orion (8,9) está en el otro extremo; la mediana no depende de ellas.',
    confianza: 'Media',
  };
  D.transacciones.operaciones = [
    { fecha: '2026-11', objetivo: 'BUILT Brands (barritas de proteína)', comprador: 'Hershey', ev: 2800, ev_ventas: 5.6, ev_ebitda: null, prima_pct: null, excluir: false, comentario: 'Pendiente de cierre (1T27). ≈2.300 M netos de ventajas fiscales; margen EBITDA en la zona media del 30 % (≈16 veces el EBITDA, estimación propia) [12, 14]' },
    ...D.transacciones.operaciones,
  ];
  D.transacciones.comentario = 'Las compras de marcas de snacks con escala se pagan a 16-17 veces el EBITDA (Kellanova, Hostess) [5, 6], y la propia Hershey paga ≈5,6 veces las ventas por BUILT (≈16 veces su EBITDA, estimación propia) [12, 14]; Hershey cotiza a 13 veces el EBITDA de los últimos 12 meses. El valor de control no es operativo: el fideicomiso, con el 79 % de los votos, ha rechazado ofertas antes (Mondelez en 2016) y su venta de ordinarias no toca las clase B. Por eso no damos peso a las transacciones en el valor objetivo.';
  D.huecos = [
    { seccion: 'consenso', campo: 'EBITDA y EBIT del consenso y estimaciones de 2028', tipo: 'Complemento', intentos: '1) Yahoo quoteSummary (solo BPA y ventas 2026-2027); 2) Stock Analysis (2027-2028 de pago; página del 22-oct); 3) MarketBeat y Benzinga (solo objetivos)', decision: 'Omitido' },
    { seccion: 'comparables', campo: 'ROIC de los comparables', tipo: 'Complemento', intentos: '1) Yahoo (no lo da); 2) Stock Analysis (de pago); 3) ficha sectorial (solo Lindt, de octubre)', decision: 'Omitido' },
    { seccion: 'bolsa', campo: 'posición corta', tipo: 'Complemento', intentos: '1) NYSE (de pago); 2) Stock Analysis (de pago); 3) Seeking Alpha (titular de las más cortas de consumo básico sin Hershey)', decision: 'Omitido' },
  ];

  // ============================================================ E. Sentimiento
  Es.fuentes = [
    { id: 1, titulo: 'Seeking Alpha: titulares y análisis de HSY (RSS, oct-dic 2026)', editor: 'Seeking Alpha', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://seekingalpha.com/api/sa/combined/HSY.xml' },
    { id: 2, titulo: 'Stocktwits: mensajes de $HSY (nov-dic 2026)', editor: 'Stocktwits', tipo: 'Foros y redes', fecha: '2026-12-11', url: 'https://api.stocktwits.com/api/2/streams/symbol/HSY.json' },
    { id: 3, titulo: 'Hershey\'s $2.8B Protein Snack Bet (sentimiento de los particulares en Stocktwits el día de la compra)', editor: 'Stocktwits News', tipo: 'Foros y redes', fecha: '2026-12-03', url: 'https://stocktwits.com/news-articles/markets/equity/hershey-protein-snack-bet-is-both-offensive-and-defensive-jefferies-says/cN55UHfR9Aj' },
    { id: 4, titulo: 'Hershey Stock Is 26% Off Its High. Can a $2.8 Billion Protein Bar Deal Help?', editor: '24/7 Wall St.', tipo: 'Foros y redes', fecha: '2026-12-04', url: 'https://247wallst.com/investing/2026/12/04/hershey-stock-is-26-off-its-high-can-a-2-8-billion-protein-bar-deal-help/' },
  ];
  Es.sentimiento = {
    tono: 'Dividido', tendencia: 'Estable',
    revisadas: [
      { plataforma: 'Seeking Alpha (análisis y titulares)', fecha: '2026-11', n_comentarios: 25, tono: 'Positivo', resumen: 'Tres análisis de noviembre suben la recomendación o la ven infravalorada ante la recuperación del margen de 2027 y el dividendo del 3,3 %; los titulares de octubre destacan el recorte de la guía de ventas orgánicas y un Halloween presionado por los precios [1].' },
      { plataforma: 'Stocktwits', fecha: '2026-12', n_comentarios: 30, tono: 'Neutro', resumen: 'Poco debate y sobre todo enlaces; el día de BUILT, sentimiento «neutral» y comentarios sobre el precio pagado («2.800 M por 500 M de ventas») y marcas rivales; algunos ven un doble suelo técnico en noviembre [2, 3].' },
      { plataforma: '24/7 Wall St. y prensa con comentarios', fecha: '2026-12', n_comentarios: 10, tono: 'Dividido', resumen: 'La compra se lee como defensa frente a los GLP-1 y como crecimiento caro; la acción sigue un 26 % por debajo del máximo [4].' },
    ],
    temas: [
      { tema: 'Recuperación del margen en 2027 con el cacao más barato', postura: 'Alcista', peso: 'Alto', contraste: 'Cierto en 2026 (margen bruto ajustado del 42,7 % en el 3T26), pero la dirección avisa de que el BPA de 2027 puede quedarse por debajo de su marco y el consenso de 2027 bajó un 4 % en 90 días.' },
      { tema: 'BUILT: precio alto por la proteína', postura: 'Dividida', peso: 'Alto', contraste: '≈5,6 veces las ventas y ≈16 veces el EBITDA (estimación propia), más que lo que cotiza Hershey; aporta crecimiento del 17 % y poco BPA el primer año.' },
      { tema: 'Volumen y precio de los dulces', postura: 'Bajista', peso: 'Medio', contraste: 'Real: volumen de confitería −11 % en el 3T26 y cuota de CMG a la baja.' },
      { tema: 'Dividendo y carácter defensivo', postura: 'Alcista', peso: 'Medio', contraste: 'Dividendo de 5,81 USD (3,3 %); BofA la incluye en su lista de valores defensivos (2-dic) y la rotación a consumo básico la subió en noviembre.' },
    ],
    lectura: 'El sentimiento sigue dividido, sin euforia ni capitulación. Los análisis de particulares en Seeking Alpha son compradores por margen y dividendo, mientras los analistas profesionales se han vuelto más prudentes (objetivos recortados y mayoría de mantener). La compra de BUILT no ha cambiado el tono: se discute el precio, no la estrategia. No señala un riesgo que el informe no recoja; confirma que la tesis depende de 2027 y del volumen.',
    confianza: 'Media',
  };
}
