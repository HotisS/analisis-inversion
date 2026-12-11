// Viscofan, iteración del 11-dic-2026. Parte de las notas A-E del informe del 23-oct (copiadas en previo/) y
// escribe las notas nuevas con lo que cambia: precio y bolsa (cierre del 10-dic), dividendo flexible de diciembre
// (1,434 €; ex 25-nov; acciones nuevas el 23-dic con amortización de autocartera), compra de Haiaos (IP 5-nov,
// contrato 18-nov, cierre 1T27), recompra semanal, consenso posterior al 3T26, comparables rehechos con Yahoo,
// Bund del 10-dic, prima de Damodaran de diciembre y sentimiento de noviembre. Ejecutar: node actualizacion-dic26.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const lee = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const escribe = (f, o) => fs.writeFileSync(path.join(dir, f), JSON.stringify(o, null, 1));
const A = lee('previo/A.json'), B = lee('previo/B.json'), C = lee('previo/C.json'), D = lee('previo/D.json'), E = lee('previo/E.json');
const bolsa = lee('bolsa.json');
const comps = lee('comps.json');
const nuevaFuente = (nota, f) => { const id = Math.max(...nota.fuentes.map((x) => x.id)) + 1; nota.fuentes.push({ id, ...f }); return id; };

// ---------- Fuentes nuevas comunes ----------
const F = {
  ip: { titulo: 'Información privilegiada 3405: principio de acuerdo para adquirir hasta el 85 % de Shandong Haiaos Biotechnology', editor: 'Viscofan / CNMV', tipo: 'Primaria', fecha: '2026-11-05', url: 'https://www.cnmv.es/portal/Informacion-Privilegiada/Resultado-IP?nreg=3405' },
  oirContrato: { titulo: 'Otra información relevante 43716: firma del contrato de compraventa de Haiaos (cierre previsto en el 1T27)', editor: 'Viscofan / CNMV', tipo: 'Primaria', fecha: '2026-11-18', url: 'https://www.cnmv.es/Portal/Otra-Informacion-Relevante/Resultado-OIR?nreg=43716' },
  calendario: { titulo: 'OIR: aprobación del dividendo a cuenta de 2026 y calendario de la segunda ejecución de «Viscofan Retribución Flexible»', editor: 'Viscofan / CNMV', tipo: 'Primaria', fecha: '2026-10-22', url: 'https://public.viscofan.com/investor-relations/financialinformation/es/OIR%20Calendario%20estimado%202026%20Dic.pdf' },
  docInf: { titulo: 'Documento informativo de la segunda edición de «Viscofan Retribución Flexible» 2026 (aumento de capital y reducción por amortización de autocartera)', editor: 'Viscofan / CNMV', tipo: 'Primaria', fecha: '2026-11-12', url: 'https://public.viscofan.com/investor-relations/financialinformation/es/OIR%20Documento%20Informativo%202026%20Dic.pdf' },
  complemento: { titulo: 'Complemento al documento informativo: 1,434 € por acción, 38 derechos por acción nueva, máximo de 1.210.526 acciones', editor: 'Viscofan / CNMV', tipo: 'Primaria', fecha: '2026-11-20', url: 'https://public.viscofan.com/investor-relations/financialinformation/es/OIR%20Complemento%20Doc%20Informativo%202026%20Diciembre.pdf' },
  recompra: { titulo: 'OIR 43876: ejecución del programa de recompra del 23 al 27 de noviembre (37.725 acciones a 53,55-54,38 €)', editor: 'Viscofan / CNMV', tipo: 'Primaria', fecha: '2026-11-30', url: 'https://www.cnmv.es/portal/Otra-Informacion-Relevante/Resultado-OIR?nreg=43876' },
  junio: { titulo: 'El 30,3 % de los accionistas de Viscofan elige cobrar en efectivo el dividendo complementario (1.001.717 acciones nuevas y otras tantas amortizadas)', editor: 'Bolsamanía', tipo: 'Prensa', fecha: '2026-06-23', url: 'https://www.bolsamania.com/noticias/empresas/303-accionistas-viscofan-elige-cobrar-efectivo-dividendo-complementario--22810062.html' },
  capital: { titulo: 'La acción y capital social: 46.000.000 acciones de 0,70 € tras la amortización de mayo de 2026', editor: 'Viscofan', tipo: 'Primaria', fecha: '2026-12-11', url: 'https://www.viscofan.com/es/relacion-con-inversores/la-accion-y-capital-social' },
  r4: { titulo: 'Viscofan 3T26: por debajo de las estimaciones por menores volúmenes y costes energéticos (Sobreponderar, 72,7 €)', editor: 'Renta 4 Banco', tipo: 'Analistas', fecha: '2026-10-23', url: 'https://www.r4.com/articulos-y-analisis/valores/viscofan-3t26-por-debajo-de-las-estimaciones-por-menores-volumenes-y-costes-energeticos' },
  ocu: { titulo: 'Dividendo flexible de Viscofan: 1,434 euros o nuevas acciones', editor: 'OCU Inversiones', tipo: 'Prensa', fecha: '2026-11-25', url: 'https://www.ocu.org/inversiones/invertir/acciones/articulos/viscofan-dividendo-flexible-diciembre-2026' },
  yahoo: { titulo: 'Viscofan y comparables: quoteSummary (precio, capitalización, valor empresa, EBITDA y FCF de 12 meses, consenso de BPA e ingresos, objetivos y recomendaciones)', editor: 'Yahoo Finance', tipo: 'Datos de mercado', fecha: '2026-12-11', url: 'https://query2.finance.yahoo.com/v10/finance/quoteSummary/VIS.MC' },
  bce: { titulo: 'Tipos de cambio de referencia del euro (USD 1,0855; GBP 0,83418; SEK 11,2745) del 10-dic-2026', editor: 'Banco Central Europeo', tipo: 'Datos de mercado', fecha: '2026-12-10', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
};

// ---------- D: mercado y valoración ----------
const fD = {}; for (const k of Object.keys(F)) fD[k] = nuevaFuente(D, F[k]);
const fuenteD = (id, cambios) => Object.assign(D.fuentes.find((x) => x.id === id), cambios);
fuenteD(3, { titulo: 'VIS.MC, ^IBEX y EXH3.DE: históricos diarios hasta el 10-dic-2026 y cotización de la sesión del 11-dic', fecha: '2026-12-10' });
fuenteD(4, { titulo: 'Viscofan: estimaciones de consenso 2026-2028 (10 analistas) y precio objetivo medio, tras los resultados de 9M26', fecha: '2026-12-11', url: 'https://www.marketscreener.com/quote/stock/VISCOFAN-39429052/finances/' });
fuenteD(6, { fecha: '2026-12-10' });
fuenteD(15, { titulo: 'Implied Equity Risk Premiums by month (ERPbymonth.xlsx): prima implícita del S&P 500, diciembre de 2026 (4,62 %)', fecha: '2026-12' });
fuenteD(18, { titulo: 'Comparables del informe del 6-oct-2026 (ROIC de las cuentas anuales de cada una)' });

const id = D.identificacion;
Object.assign(id, {
  precio: bolsa.identificacion.precio, fecha_precio: bolsa.identificacion.fecha_precio,
  acciones: 45.8, capitalizacion_publicada: 2387,
  max_52s: bolsa.identificacion.max_52s, min_52s: bolsa.identificacion.min_52s,
  volumen_medio_diario: `≈ ${String(bolsa.volumen_3m.importe_dia_millones).replace('.', ',')} M EUR/día (78.900 acciones, media de 3 meses a 10-dic-2026)`,
  proximos_resultados: '2027-02-25',
});

// Consenso posterior a los resultados (MarketScreener y Yahoo, 11-dic).
const cons = D.consenso;
cons.estimaciones = [
  { periodo: '2026e', ingresos: 1318, ebitda: 288.7, ebit: 203.2, bpa: 3.41, dpa: 3.27, fuente: `MarketScreener, 10 analistas, 11-dic-2026 [4]` },
  { periodo: '2027e', ingresos: 1411, ebitda: 321.8, ebit: 228.5, bpa: 3.74, dpa: 3.37, fuente: `MarketScreener, 10 analistas, 11-dic-2026 [4]` },
  { periodo: '2028e', ingresos: 1489, ebitda: 348.7, ebit: 250.7, bpa: 4.06, dpa: 3.52, fuente: `MarketScreener, 10 analistas, 11-dic-2026 [4]` },
];
cons.recomendaciones = { n_analistas: 10, comprar: 7, mantener: 3, vender: 0, po_medio: 67.68, po_min: 56.5, po_max: 75 };
cons.revisiones = `Tras los resultados de 9M26 el consenso ha recortado poco el corto plazo y algo más 2027-2028: el EBITDA de 2026 baja de 296,3 M a 288,7 M (por debajo de la nueva guía de 290-295 M) y el BPA de 2028 de 4,18 € a 4,06 € (−2,9 %); el de 2026 se queda en 3,41 € [4]. En Yahoo, el BPA medio de 2026 pasa de 3,47 € hace 90 días a 3,38 € y el de 2027 de 3,84 € a 3,74 € (9 analistas) [${fD.yahoo}]. El objetivo medio apenas se mueve (67,90 € → 67,68 €), pero el mínimo baja de 58,70 € a 56,50 € [${fD.yahoo}][10]. Recomendaciones: 2 compra fuerte, 5 compra y 3 mantener [${fD.yahoo}]. Renta 4 mantuvo Sobreponderar y 72,7 € tras el 3T26, con un trimestre por debajo de lo esperado en EBITDA [${fD.r4}]. Las estimaciones aún no incluyen la compra de Haiaos, que cierra en el 1T27 [${fD.ip}].`;
cons.guidance = cons.guidance.replace('y habrá un dividendo a cuenta de al menos 1,40 € en diciembre [1].', `y el dividendo a cuenta de diciembre quedó fijado en 1,434 € brutos por acción (1,483 € en dic-25), en efectivo o en acciones nuevas (38 derechos por acción) [1][${fD.complemento}].`) + ` El 5-nov anunció la compra de hasta el 85 % de la china Haiaos (envolturas de colágeno; 57,5 M de ventas y 16,5 M de EBITDA en 2025) por un valor empresa del 100 % de 133 M; dice que no afecta materialmente a su situación financiera ni a la retribución al accionista [${fD.ip}].`;
cons.confianza = 'Alta';
D.huecos = (D.huecos || []).filter((h) => h.campo !== 'estimaciones posteriores a los resultados de 9M26');

// Bolsa y contexto (regla 13).
D.bolsa = { ...D.bolsa, ...bolsa.bolsa, posicion_corta_pct: D.bolsa.posicion_corta_pct };
delete D.bolsa.tramo_drawdown;
D.bolsa.comentario = `Viscofan baja un 0,9 % en el año en precio y sube un 1,0 % a un año, frente al +11,2 % y +14,0 % del IBEX y el +14,6 % y +15,6 % del índice europeo de alimentación y bebidas [3]. A cinco años pierde un 0,6 % anual en precio (sin dividendos, que suman ≈ 6 % al año) frente al +18,1 % del IBEX, empujado por la banca. Lo explican el margen, que lleva dos años bajo por energía y divisa, las dos rebajas de guía de octubre y los flujos vendedores de 2025-2026 (salida de APG y Setanta, baja del STOXX Europe 600 en septiembre, cortos) [1][24][12]. La acción se mueve poco: beta de 0,20 frente al IBEX, volatilidad del 15,8 % y caída máxima del 23 % en cinco años (marzo-octubre de 2023) [3].`;
D.bolsa.contexto = {
  movimiento: { fecha: '2026-12-11', var_1m_pct: -5.2, var_3m_pct: -3.5, var_6m_pct: -7.7, var_12m_pct: 0.0, dist_max_52s_pct: -14.7, dist_min_52s_pct: 0.2, dist_max_historico_pct: -22.2, tendencia: 'bajista', volatilidad_60d_pct: 15, avisos: ['P4 En mínimos de 52 semanas (0 % sobre el mínimo)'] },
  movimientos_fuertes: [
    { periodo: '25-nov-2026', var_pct: -2.7, causa: `No es una caída: es la fecha ex del dividendo flexible. Desde el 25-nov la acción cotiza sin el derecho de asignación (1,434 € por acción, el 2,6 % del cierre del 24-nov) [${fD.complemento}][${fD.ocu}][3]. Explica la mitad del −5,2 % del último mes y el aviso P4 (mínimo de 52 semanas): sin el dividendo, la acción estaría en torno a 54,3 €, un 4 % sobre el mínimo.`, veredicto: 'no cambia', condicion: null },
  ],
  noticias: [
    { fecha: '2026-11-25', tipo: 'ampliación o convertible', hecho: `Dividendo flexible de diciembre: 1,434 € brutos por acción (−3,3 % frente a dic-25) o una acción nueva por cada 38 derechos; derechos negociados del 25-nov al 9-dic; efectivo el 21-dic y acciones nuevas en bolsa el 23-dic [${fD.complemento}][${fD.calendario}][${fD.ocu}]. Se emiten como mucho 1.210.526 acciones y se amortiza la misma cantidad de autocartera, comprada antes en el mercado: el capital sigue en 46,0 M de acciones [${fD.docInf}][${fD.capital}]. En junio eligió efectivo el 30,3 % [${fD.junio}]; el resultado de diciembre no estaba publicado al cierre del 10-dic. Efecto en el informe: 45,8 M de acciones en circulación tras la ejecución (estimación propia) y 36,7 M menos de caja en el puente (efectivo del dividendo y recompras del 4T).`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-18', tipo: 'fusión u oferta', hecho: `Firmado el contrato para comprar hasta el 85 % de Shandong Haiaos (Zibo, China; envolturas de colágeno; cotiza en el NEEQ) sobre un valor empresa del 100 % de 1.000 M de RMB (133 M €): 8,1 veces su EBITDA de 2025 (16,5 M €) y 2,3 veces sus ventas (57,5 M €). Cierre previsto en el 1T27 si se alcanza el 80 % del capital; el 15 % restante, a los tres años; se paga con caja y deuda local [${fD.ip}][${fD.oirContrato}]. Es el 5 % del valor empresa de Viscofan y se paga por debajo de su propio múltiplo: entra en la proyección desde el 2T27 y en el puente.`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-30', tipo: 'directivos', hecho: `Recompra semanal en marcha para cubrir las acciones del dividendo flexible: 37.725 acciones a 53,55-54,38 € entre el 23 y el 27-nov y 42.975 entre el 9 y el 11-nov [${fD.recompra}]. Con Yahoo, 44,97 M de acciones en circulación antes de la ejecución (autocartera de ≈ 1,03 M) [${fD.yahoo}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-23', tipo: 'recomendación', hecho: `Renta 4 mantiene Sobreponderar con 72,7 € tras un 3T26 por debajo de lo esperado en EBITDA (−3,5 % frente a su estimación) y por encima en beneficio neto; el consenso recorta el BPA de 2028 un 2,9 % y el objetivo mínimo baja de 58,70 € a 56,50 € [${fD.r4}][4][${fD.yahoo}].`, veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-22', tipo: 'resultados', hecho: 'Resultados 9M26: ingresos +3,1 % (+4,5 % comparable), EBITDA −4,9 % (+1,6 % comparable), neto +2,9 %; guía de EBITDA rebajada a 290-295 M; ingresos y neto se mantienen [1].', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-21', tipo: 'accionista de referencia', hecho: 'Posiciones cortas comunicadas a la CNMV en octubre: AKO Capital 1,24 %, Marble Bar 0,81 %, White Creek 0,55 % y PDT 0,50 % (total ≈ 3,1 %) [12][13]. No se ha podido leer el registro actualizado a diciembre (la página de la CNMV carga con JavaScript).', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-09-21', tipo: 'accionista de referencia', hecho: 'Baja del STOXX Europe 600 efectiva el 21-sep: venta forzosa de fondos indexados, ya ejecutada [24].', veredicto: 'no cambia', condicion: null },
  ],
  proximos_resultados: '2027-02-25',
  veredicto: 'no cambia',
  condicion: null,
  comentario: `La acción cae un 5,2 % en un mes y está en mínimos de 52 semanas (52,90 €), pero la mitad es el dividendo de 1,434 € que se separó el 25-nov [${fD.complemento}][3]; el resto es la tendencia bajista que arrastra desde abril (6,7 % bajo la media de 200 sesiones), sin movimientos de más del 10 % en un mes. Desde el informe anterior hay dos hechos: la compra de Haiaos, pequeña, a 8,1 veces EBITDA y ya firmada [${fD.ip}][${fD.oirContrato}], y el dividendo flexible, que no cambia el número de acciones porque la empresa amortiza la autocartera que recompra [${fD.docInf}]. No hay colocaciones, ampliaciones con dinero ni ventas de directivos conocidas; los resultados de 2026 llegan a finales de febrero (fecha estimada). Veredicto: no cambia.`,
};

// Comparables rehechos.
D.comparables.empresas = comps;
D.comparables.criterio = `No hay comparables puros cotizados: Devro salió de bolsa en 2023, Viskase pertenece en un 93 % a Icahn y Shenguan es pequeña y tiene pérdidas [19][23]; Haiaos, que Viscofan va a comprar, cotiza en el NEEQ chino sin consenso [${fD.ip}]. Usamos ocho empresas de ingredientes alimentarios (Kerry, Symrise, Tate & Lyle, Ingredion, Corbion, AAK) y de envases para alimentación (Huhtamäki, Amcor), con clientes, ciclo de costes y exposición a divisa parecidos. Descartamos Darling (los biocombustibles distorsionan su EBITDA) y Sealed Air (comprada por CD&R) [20]. Cifras rehechas el 11-dic con Yahoo: valor empresa, EBITDA y FCF de 12 meses, consenso de BPA e ingresos posterior a sus resultados del 3T; EBITDA NTM = el de 12 meses × el crecimiento de ingresos del consenso (estimación propia, igual para todas); capitalización al tipo del BCE del 10-dic [${fD.yahoo}][${fD.bce}]. El ROIC es el de sus cuentas anuales [18].`;
D.comparables.comentario = `Con las cifras rehechas, la mediana del grupo queda en 9,2x EV/EBITDA NTM y 13,4x PER NTM (14,8x en octubre, con estimaciones del 6-oct llevadas al precio) [${fD.yahoo}]. La dispersión es grande: Kerry y Symrise cotizan a 15-19x EBITDA con márgenes del 15-17 %; Ingredion, Amcor y Huhtamäki a 6-10x. Viscofan cotiza a unas 9,6x el EBITDA de 12 meses y a 14,4x nuestro BPA de 2027e, en la mediana, con mejores fundamentales: margen EBITDA del 22 % frente a una mediana del 15 %, ROIC del 13-16 % frente al 7,5 % y deuda de 1,0x EBITDA frente a 2,4x [1][18]. Por calidad merecería 1-2 veces más de EBITDA; usaríamos 9-10x EV/EBITDA NTM. La regresión múltiplo-crecimiento no sirve con estos comparables.`;
D.comparables.confianza = 'Media';

// Transacciones: Haiaos.
D.transacciones.operaciones.unshift({ fecha: '2026-11', objetivo: 'Shandong Haiaos Biotechnology (China, envolturas de colágeno; hasta el 85 %)', comprador: 'Viscofan', ev: 133, ev_ventas: 2.31, ev_ebitda: 8.1, prima_pct: null, excluir: false, comentario: `Valor empresa del 100 % de 1.000 M de RMB (133 M €) sobre ventas de 57,5 M € y EBITDA de 16,5 M € de 2025; cierre en el 1T27 [${fD.ip}][${fD.oirContrato}].` });
D.transacciones.comentario = (D.transacciones.comentario || '') + ` La compra de Haiaos (8,1x EBITDA) [${fD.ip}] es la referencia más directa: un fabricante chino de colágeno sin la escala ni la tecnología de Viscofan, comprado por debajo de Devro (11,3x) [19].`;

// DCF: tasa libre, Haiaos en la proyección.
const anios = D.dcf.anios;
const set = (p, o) => Object.assign(anios.find((a) => a.periodo === p), o);
set('2027e', { crecimiento_pct: 8.8, margen_ebitda_pct: 23.2 });
set('2028e', { crecimiento_pct: 6.6, margen_ebitda_pct: 23.8 });
set('2029e', { margen_ebitda_pct: 24.1 });
set('2030e', { margen_ebitda_pct: 24.3 });
set('2031e', { margen_ebitda_pct: 24.3 });
set('2032e', { margen_ebitda_pct: 24.3 });
D.dcf.wacc.tasa_libre_pct = 3.24;
const j = D.dcf.justificacion;
j.crecimiento = j.crecimiento.replace('Para 2027-2028, +5,5 % anual (consenso: +6,6 % y +6,1 %) [4], con las subidas de precio de mayo-junio y volumen al ritmo del mercado; convergencia al 3 % en 2032.', `Para 2027-2028, +5,5 % anual orgánico (consenso: +7,1 % y +5,5 %, sin Haiaos) [4], con las subidas de precio de mayo-junio y volumen al ritmo del mercado, más la compra de Haiaos: 57,5 M de ventas en 2025 [${fD.ip}], que entran desde el 2T27 (+3,3 puntos en 2027 y +1,1 en 2028, estimación propia con un 5 % de crecimiento anual de Haiaos). Convergencia al 3 % en 2032.`);
j.margenes = j.margenes + ` Haiaos tiene un margen EBITDA del 28,7 % (16,5 M sobre 57,5 M en 2025) [${fD.ip}]: suma 0,2 puntos al margen del grupo en 2027 y 0,3 desde 2028.`;
j.wacc = j.wacc.replace('Tasa libre del 3,44 %, el **Bund alemán a 10 años** del 22-oct-2026 [6] (el informe anterior usaba por error el bono español al 4,08 %; el método pide el Bund para flujos en euros).', 'Tasa libre del 3,24 %, el **Bund alemán a 10 años** del 10-dic-2026 [6] (3,44 % el 22-oct).');
const sost = D.dcf.sostenibilidad;
const pi = (p) => sost.puente_ingresos.find((x) => x.periodo === p);
Object.assign(pi('2027e'), { otros_pct: 3.3, comentario: pi('2027e').comentario + ` Otros: Haiaos desde el 2T27 (≈ 45 M de ventas en tres trimestres, estimación propia sobre [${fD.ip}]).` });
Object.assign(pi('2028e'), { otros_pct: 1.6, comentario: pi('2028e').comentario + ` Otros incluye el primer trimestre de Haiaos que falta en 2027 (+1,1 puntos) [${fD.ip}].` });
sost.justificacion = sost.justificacion + ` La compra de Haiaos añade 4,4 puntos de crecimiento en 2027-2028 que no salen de la reinversión orgánica sino de 133 M de caja y deuda [${fD.ip}]: es crecimiento comprado, pagado en el puente.`;

// Puente y referencia de mercado.
const vp = D.valoracion.puente;
vp.otros_ajustes = Math.round((24.1 + 133 + 36.7) * 10) / 10; // 193,8
D.valoracion.referencia_mercado = { mercado: 'S&P 500, prima implícita de Damodaran (T12m con payout sostenible)', prima_implicita_pct: 4.62, fecha: '2026-12', fuente: 'Damodaran, prima implícita mensual, diciembre de 2026 [15]' };
D.valoracion.notas_integrador = `Puente a 30-sep-2026 [1]: deuda financiera 340,4 M, arrendamientos 11,9 M, caja 73,8 M, pensiones 11,2 M, minoritarios 4,9 M. otros_ajustes 193,8 M = 24,1 M (préstamos CDTI, proveedores de inmovilizado, pendiente de Brasfibra) + 133 M de Haiaos (valor empresa del 100 %, incluido el 15 % que se compra a los tres años) + 36,7 M de caja que sale tras el 30-sep por el dividendo de diciembre (efectivo ≈ 30 % de 44,97 M × 1,434 € = 19,3 M) y por las recompras del 4T (≈ 0,32 M de acciones × 54,6 € = 17,4 M). Acciones 45,8 M = 44,97 M antes de la ejecución [Yahoo] + ≈ 0,83 M de acciones nuevas netas (70 % de los derechos ÷ 38; con la amortización de la misma cantidad de autocartera): estimación propia hasta que Viscofan publique el resultado de la elección.`;

const o12 = D.valoracion.objetivo_12m;
o12.casos = [
  { escenario: 'Bajista', metrica: 'PER 2028e', beneficio_por_accion: 3.38, multiplo: null, precio: null, justificacion: 'La energía y la divisa no remiten: crecimiento orgánico del 3,5 % anual en 2027-2028 y margen EBITDA del 21,2-21,8 % con Haiaos, como en 2022-2023. Ventas de 1.452 M y EBITDA de 317 M en 2028; financiero de −16,6 M (con la deuda de Haiaos); neto de 155 M con 45,8 M de acciones (estimación propia).' },
  { escenario: 'Base', metrica: 'PER 2028e', beneficio_por_accion: 4.03, multiplo: null, precio: null, justificacion: 'Las subidas de precio de 2026 recuperan el margen al 23,8 % en 2028 (23,5 % sin Haiaos) y el volumen crece al ritmo del mercado; Haiaos aporta ≈ 66 M de ventas. Ventas de 1.508 M, EBITDA de 359 M, financiero de −16,6 M, impuestos del 22 % y neto de 185 M (estimación propia; cuadra con el BPA de 3,52 € de 2025).' },
  { escenario: 'Alcista', metrica: 'PER 2028e', beneficio_por_accion: 4.41, multiplo: null, precio: null, justificacion: 'Beat\'30 en marcha: crecimiento orgánico del 7 % anual con la nueva capacidad de colágeno y celulósica, Haiaos integrado y margen del 24,8 % por ahorros y precio. Ventas de 1.550 M, EBITDA de 384 M y neto de 202 M en 2028 (estimación propia).' },
];
o12.per_historico.actual = 14.4;
o12.per_historico.excluidos = 'Ninguno. PER adelantado = cierre de cada año ÷ BPA real del año siguiente [3][7]: 2018 21,2x (48,12/2,27); 2019 17,9x (47,10/2,63); 2020 20,3x (58,05/2,86); 2021 19,0x (56,90/3,00); 2022 19,8x (60,20/3,04); 2023 15,6x (53,60/3,44); 2024 17,3x (61,00/3,52); 2025 15,7x (53,40/3,40, nuestro BPA de 2026e). Últimos 5 (2021-2025): mediana 17,3x, mínimo 15,6x; media larga de 8 años 18,4x. Actual: 52,90/3,67 (nuestro BPA de 2027e, con Haiaos desde el 2T27 y 45,8 M de acciones) = 14,4x. Sin años de pérdidas ni atípicos.';
o12.per_historico.base_bpa = 'publicado';
o12.per_historico.v2 = { actual: 14.7, mediana_5a: 17.7, minimo_5a: 15.2, media_larga: 18.1, base: 'cierre' };
o12.base_bpa = 'publicado';
o12.comparables_per = { mediana: 13.4 };
o12.consenso = { bpa_ano1: 3.74, bpa_ano2: 4.06, objetivo_medio: 67.68, objetivo_min: 56.5, objetivo_max: 75, analistas: 10, tendencia_3m: 'recortes', fuente: `MarketScreener (BPA 2027e y 2028e, objetivo medio) y Yahoo (mínimo, máximo, recomendaciones y BPA de hace 90 días), 11-dic-2026 [4][${fD.yahoo}]` };
D._estado = 'terminado';
escribe('D.json', D);

// ---------- A: capital ----------
const fA = { ip: nuevaFuente(A, F.ip), contrato: nuevaFuente(A, F.oirContrato), docInf: nuevaFuente(A, F.docInf), complemento: nuevaFuente(A, F.complemento), junio: nuevaFuente(A, F.junio) };
A.capital.adquisiciones.unshift({ anio: '2026', objetivo: 'Shandong Haiaos Biotechnology (China, envolturas de colágeno; hasta el 85 %, el 15 % restante a los tres años)', importe: 133, ev_ebitda: 8.1, financiacion: 'Caja y deuda local', resultado: `Contrato firmado el 18-nov; cierre previsto en el 1T27 si se alcanza el 80 % del capital. Valor empresa del 100 % de 133 M sobre 16,5 M de EBITDA y 57,5 M de ventas de 2025 (margen del 28,7 %) [${fA.ip}][${fA.contrato}].` });
A.capital.politica = A.capital.politica.replace('Para diciembre de 2026 ha aprobado un dividendo a cuenta de al menos 1,40 € (1,483 € en dic-25) [12][1].', `El dividendo a cuenta de diciembre de 2026 es de 1,434 € (1,483 € en dic-25), en efectivo o en acciones nuevas (una por cada 38 derechos); la empresa emite como mucho 1.210.526 acciones y amortiza la misma cantidad de autocartera, de modo que el capital sigue en 46,0 M de acciones [${fA.complemento}][${fA.docInf}]. En el complementario de junio eligió efectivo el 30,3 % del capital [${fA.junio}].`);
A.capital.comentario = (A.capital.comentario || '') + ` La compra de Haiaos (133 M, 8,1x EBITDA) es la mayor desde 2019 y la primera en China: se paga por debajo del múltiplo de la propia Viscofan y añade un 4,6 % a las ventas y un 5,7 % al EBITDA de 2025 [${fA.ip}].`;
A._estado = 'terminado';
escribe('A.json', A);

// ---------- B: historia y competencia ----------
const fB = nuevaFuente(B, F.ip);
const h26 = B.historia.hitos.find((h) => h.anio === '2026');
h26.hito = h26.hito.replace(/\.?$/, '') + `; acuerdo para comprar el 85 % de la china Haiaos (noviembre, cierre en el 1T27) [${fB}].`;
B.competencia.amenazas = (B.competencia.amenazas || '') + ` En China, la respuesta de Viscofan a los fabricantes locales de colágeno es comprar uno: Haiaos (57,5 M de ventas y un 28,7 % de margen EBITDA en 2025) [${fB}].`;
B._estado = 'terminado';
escribe('B.json', B);

// ---------- C: sin cambios de consejo; nota de fecha ----------
C._estado = 'terminado';
escribe('C.json', C);

// ---------- E: sentimiento de noviembre ----------
const fE = nuevaFuente(E, { titulo: 'Viscofan (VIS): seguimiento de la acción (hilo, páginas 133-134, del 23-oct al 26-nov-2026)', editor: 'Rankia', tipo: 'Foros y redes', fecha: '2026-11-26', url: 'https://www.rankia.com/foros/bolsa/temas/561971-viscofan-vis-seguimiento-accion?page=134' });
E.sentimiento.revisadas.unshift({ plataforma: 'Rankia, hilo «Viscofan (VIS): seguimiento de la acción» (páginas 133-134)', fecha: '2026-11', n_comentarios: 8, tono: 'Positivo', resumen: `Poco debate y casi todo informativo: se cuelgan la compra de Haiaos, la nota de 9M26 y las recompras semanales. La única opinión propia la ve «sólida y predecible», con «balance sano» y retribución atractiva, siempre que recupere margen; nadie discute el precio pagado por Haiaos [${fE}].` });
E.sentimiento.temas.unshift({ tema: 'Compra de Haiaos en China', postura: 'Alcista', peso: 'Bajo', contraste: `Se lee como un paso de Beat'30 sin coste para el dividendo. Los datos le dan la razón en precio (8,1x EBITDA, por debajo del múltiplo de Viscofan), pero el riesgo de integración en China no aparece en el foro [${fE}].` });
E.sentimiento.lectura = (E.sentimiento.lectura || '') + ` En noviembre el hilo de Rankia se ha calmado: más noticias que opiniones y ningún tema bajista nuevo [${fE}].`;
E._estado = 'terminado';
escribe('E.json', E);
console.log('notas escritas; fuentes D', D.fuentes.length, 'A', A.fuentes.length, 'B', B.fuentes.length, 'E', E.fuentes.length);
