// Textos del analista (SAP, corte 2026-12-11). Citas: [A3] = fuente 3 de A.json; [D13] = fuente 13 de D.json; [P1] = fuente propia.
let R = {};
try { R = await import('./resumen.mjs'); } catch (e) { if (!/Cannot find module|ERR_MODULE_NOT_FOUND/.test(String(e))) throw e; }
export const resumen = R.resumen ?? null;
export * from './textos_b.mjs';

// Pasivos de contrato (cobros anticipados de nube y soporte) y beneficio de actividades continuadas: XBRL de EDGAR [A2].
const pc = { 2: 4355, 3: 4032, 4: 4444, 5: 5342, 6: 5008, 7: 6066, 8: 6725 };
export const parches = [
  // 2021-2023: beneficio y BPA de actividades continuadas (Qualtrics, interrumpida); minoritarios de las continuadas.
  { ruta: 'financieros.cuenta[4].beneficio_neto', valor: 6429 }, { ruta: 'financieros.cuenta[4].minoritarios', valor: 395 }, { ruta: 'financieros.cuenta[4].bpa', valor: 5.45 },
  { ruta: 'financieros.cuenta[5].beneficio_neto', valor: 3278 }, { ruta: 'financieros.cuenta[5].minoritarios', valor: -210 }, { ruta: 'financieros.cuenta[5].bpa', valor: 2.79 },
  { ruta: 'financieros.cuenta[6].beneficio_neto', valor: 3633 }, { ruta: 'financieros.cuenta[6].minoritarios', valor: -33 }, { ruta: 'financieros.cuenta[6].bpa', valor: 3.08 },
  ...Object.entries(pc).map(([i, v]) => ({ ruta: `balance.historico[${i}].pasivos_contrato`, valor: v })),
  // Transacciones: valor de la operación entre los ingresos del último ejercicio completo del objetivo (XBRL de EDGAR) [P1]. Estimación propia.
  { ruta: 'identificacion.empleados', valor: 109211 },
  { ruta: 'transacciones.operaciones[0].ev_ventas', valor: 15.4 },
  { ruta: 'transacciones.operaciones[1].ev', valor: 26328 }, { ruta: 'transacciones.operaciones[1].ev_ventas', valor: 7.7 },
  { ruta: 'transacciones.operaciones[2].ev', valor: 7045 }, { ruta: 'transacciones.operaciones[2].ev_ventas', valor: 4.9 },
  { ruta: 'transacciones.operaciones[3].ev', valor: 11676 }, { ruta: 'transacciones.operaciones[3].ev_ventas', valor: 8.6 },
  { ruta: 'transacciones.operaciones[4].ev_ventas', valor: 11.0 },
];

export const huecos_resueltos = [{ seccion: 'transacciones', campo: 'ev_ventas y ev_ebitda' }, { seccion: 'consenso', campo: 'estimaciones tras el 3T26' }];

export const fuentes = [
  { id: 1, titulo: 'Ingresos anuales de Ansys, Splunk, Informatica, Qualtrics y Coupa (XBRL de sus 10-K)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2025-02', url: 'https://data.sec.gov/api/xbrl/companyconcept/CIK0001013462/us-gaap/Revenues.json' },
];

export const sostenibilidad = {
  puente_ingresos: [
    { periodo: '2026e', volumen_pct: 7.5, precio_pct: 3.0, otros_pct: -1.5, comentario: 'Guía: nube +23-25 % a divisa constante, soporte −7 % y servicios −2 %; ingresos totales +10,6 % a divisa constante y −1,5 puntos de divisa a tipos de junio [A4]. Reparto entre migraciones (volumen) y subida del ingreso por cliente al pasar del soporte a RISE (precio): estimación propia.' },
    { periodo: '2027e', volumen_pct: 8.0, precio_pct: 3.5, otros_pct: 0.0, comentario: 'SAP espera que el crecimiento de los ingresos acelere en 2027 por la nube y la Cloud ERP Suite; el consenso da +12,0 % [A4, D43]. El fin del mantenimiento estándar de ECC en 2027 empuja las migraciones [B13].' },
    { periodo: '2028e', volumen_pct: 8.0, precio_pct: 3.5, otros_pct: 0.0, comentario: 'El current cloud backlog (24.144 M, +26 % a divisa constante) cubre la mayor parte de la nube de los próximos 12 meses; el consenso da +12,3 % en 2028 [A14, D43].' },
    { periodo: '2029e', volumen_pct: 7.5, precio_pct: 3.0, otros_pct: 0.0, comentario: 'La migración de la base instalada de ECC se acerca a su fin (soporte ampliado hasta 2030); el soporte, que se convierte en nube, pesa cada vez menos.' },
    { periodo: '2030e', volumen_pct: 6.5, precio_pct: 3.0, otros_pct: 0.0, comentario: 'Crecimiento por encima del mercado de ERP (+7,1 % anual previsto) por la venta de IA y datos sobre la base de clientes [B2].' },
  ],
  mercado_final: null,
  veredicto: 'Sí',
  justificacion: `Sí. El 8,3 % anual del caso base no necesita capital (capex del 2,8 % con arrendamientos y circulante negativo por los cobros anticipados de la nube). El motor lo ve «En parte» porque supera el 5,8 % anual de los ingresos históricos, pero esa serie arrastra la salida de Qualtrics y la caída del soporte: la nube crece un 25 % en nueve meses y el current cloud backlog (24.144 M, +26 % a divisa constante) ya cubre el próximo año [A14]. El foso es de costes de cambio: un ERP tarda años en sustituirse y SAP ha subido el ingreso por cliente al pasar del soporte a RISE [B1]. El riesgo no es de calidad sino de modelo: que la IA cobre por uso y no por usuario.`,
};

export const just12m = {
  Bajista: 'Desde 2027 crece 4 puntos menos y el margen pierde 3: ventas de 46.780 M en 2028e y BPA de 7,94 EUR (2026e ya está casi cerrado con nueve meses publicados).',
  Base: 'Ventas de 50.326 M en 2028e (+10 %, +11,5 % y +11,5 %) y margen EBITDA del 33,5 %: BPA de 9,49 EUR, un 0,5 % por debajo del consenso del 4-dic (9,54) [D43].',
  Alcista: 'La IA y la migración de ECC suben el crecimiento 2,5 puntos y el margen 2: BPA de 10,57 EUR.',
};
export const diferencia_consenso = 'Nuestro BPA está prácticamente en el consenso: 7,07 frente a 7,12 EUR en 2026e, 8,19 frente a 8,11 en 2027e (+1,0 %) y 9,49 frente a 9,54 en 2028e (−0,5 %) [D43]. Desde el 27-nov el consenso ha bajado un 1 % y nosotros no tocamos ni crecimiento ni margen: no hay trimestre nuevo y lo publicado desde entonces (ciberataque, recorte de plantilla sin confirmar) no cambia el BPA de 2028e. Nuestro precio base (238,20 EUR) queda un 2,2 % por debajo del objetivo medio de los analistas (243,65 EUR) y el ponderado (237,08 EUR) un 2,7 %: la distancia es de múltiplo, no de beneficio [D44].';
export const objetivo12m_comentario = 'Objetivo ponderado de 237,08 EUR (+28,4 % con dividendo; base +29,0 %) sobre el cierre de 186,60 EUR del 10-dic. Con el PER al cierre (v2) la rentabilidad es del 19,3 % (base 17,3 %) y con el BPA un 10 % más bajo del 15,6 % (base 16,2 %): a este precio la compra aguanta las dos pruebas, aunque con poco margen (el límite robusto es 187,73 EUR). El objetivo baja frente al del 27-nov (243,74 EUR) porque el PER de hoy es más bajo (22,8 veces nuestro BPA de 2027e) y la regla parte de él. El valor intrínseco (199,64 EUR) queda un 7,0 % por encima del precio. La distancia del 18,8 % entre el valor intrínseco y el objetivo a 12 meses se debe a que el objetivo aplica un PER de 25,1 veces al BPA de 2028e, mientras el DCF descuenta con un WACC del 9,02 %: cerrarla exige que el mercado vuelva hacia la historia del PER (mediana adelantada de 31,3 veces), y el catalizador con fecha es la contratación del 4T (resultados del 28-ene-2027).';
