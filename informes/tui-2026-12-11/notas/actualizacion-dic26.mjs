// Actualización de las notas A-E de TUI AG con los resultados de FY2026 (publicados el 9-dic-2026) y el mercado del 10-dic-2026.
// Se aplica sobre los objetos de construir-notas.mjs (iteración del 19-oct) y sustituye todo lo que cambia. Cifras en millones de EUR.
const SAN = (id, ext = 'pdf') => `https://cdn.sanity.io/files/b6xulh2p/production/${id}.${ext}`;
const N = {
  ar26: SAN('34af6579f9b7e56189891c11be8ac72c26332068'),
  anuncio: SAN('0e932f2b6f47cb3ba42961dbfa74c1a9b55f1e32'),
  pres: SAN('a32324c38a4590fdafc5b9e58fb138cc0b2e0dc3'),
  seg: SAN('66a7ef8fdac35422edef1e63da9db07d27456205', 'xlsx'),
  remun: SAN('c79f991d4edac0919a46d0c5ad1a5cc15671d4ab'),
  gob: SAN('d99e081a7462ef92b580dc447a4c1fe0bd006bad'),
  ebel: SAN('02629c42f32bfe9ecd42f4b199bf67eab5c4c65a'),
};
const r1 = (x) => Math.round(x * 10) / 10;

export default function actualiza({ A, B, C, D, E, bolsa, raw, empresas }) {
  // ============================================================ A. Cuentas
  const a = A.fuentes.length; // 15
  A.fuentes.push(
    { id: a + 1, titulo: 'Annual Report 2026 (FY2026): estados consolidados FY2026 y FY2025, EBIT y EBITDA por segmento, deuda, arrendamientos, convertible, ROIC, guía de FY2027', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.ar26 },
    { id: a + 2, titulo: 'Full-year results to 30 September 2026 (comunicado: guía de FY2027, reservas del invierno 2026/27 y del 1S FY2027, coberturas a 29-nov-2026, dividendo)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.anuncio },
    { id: a + 3, titulo: 'FY26 Q4/12M results presentation (puente de EBIT, caja, deuda neta, ahorros de 300 M, flota)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.pres },
    { id: a + 4, titulo: 'Quarterly revenue, EBIT and EBITDA by segment FY26 Q4/12M, nueva estructura (xlsx)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.seg },
  );
  const [AR, AN, PR, SG] = [a + 1, a + 2, a + 3, a + 4];
  const c26 = { periodo: 'FY2026', ingresos: 23433.6, coste_ventas: 21642.3, gastos_generales: 1058.9, ebitda: 2173.5, amortizaciones: 947.8, ebit: 1225.7, resultado_financiero: -295.2, bai: 926.7, impuestos: 179.9, minoritarios: 199.1, beneficio_neto: 547.6, gastos_financieros: 370.9, participadas_en_ebitda: 488.2, no_recurrentes_en_ebitda: 19.2, bpa: 1.08, dpa: 0.18, dpa_extraordinario: 0, acciones_diluidas: 507.4 };
  A.financieros.cuenta = A.financieros.cuenta.filter((x) => x.periodo !== 'FY2026').concat([c26]);
  A.financieros.ltm = { periodo: 'FY2026', fecha_fin: '2026-09-30', ingresos: 23433.6, ebitda: 2173.5, ebit: 1225.7, beneficio_neto: 547.6, bpa: 1.08, dpa: 0.18, dpa_extraordinario: 0, fcf: null, participadas_en_ebitda: 488.2, no_recurrentes_en_ebitda: 19.2 };
  A.financieros.comentario = `Los ingresos pasan de 4.732 M en FY2021 (pandemia) a 24.179 M en FY2025 y bajan un 3,1 % en FY2026, a 23.434 M (−2,6 % a tipo de cambio constante), por menos clientes en Markets + Airline tras la guerra de Irán; Holiday Experiences crece un 4,7 % [${AR}, ${AN}]. El EBIT subyacente cae un 9,5 %, a 1.279 M (1.413 M en FY2025), en la parte alta de la guía rebajada de 1.200-1.300 M y con ≈ 70 M de costes puntuales de la guerra de Irán y del huracán de Jamaica [${AN}]. El beneficio atribuido baja un 13,9 %, a 547,6 M, y el BPA básico de 1,25 a 1,08 € (diluido 1,02 €; subyacente pro forma 1,19 €) [${AR}]. TUI presenta la cuenta por función y mete el resultado de sus participadas (TUI Cruises al 50 %, hoteles con Riu, Royalton) dentro del EBIT: 478,0 M en FY2026 más 10,2 M de reversión de deterioros, el 40 % del EBIT [${AR}]. El motor lo saca del EBITDA y lo valoramos aparte en el puente.`;
  A.financieros.ajustes = `Cifras publicadas NIIF. no_recurrentes_en_ebitda: deterioros y reversiones de participadas (FY2021 5,0; FY2022 1,6; FY2023 −5,4; FY2024 0,2) [5, 6, 7] y las partidas que TUI separa dentro del EBITDA (23,6 M en FY2025 [1]; en FY2026, 29,4 M de ajustes del EBITDA menos la reversión de 10,2 M de deterioros de participadas, que va en participadas: 19,2 M) [${AR}]. La amortización de intangibles de compras (18,9 M en FY2026) se deja en la amortización. El BPA es el básico publicado; el subyacente pro forma de TUI (1,19 € en FY2026) supone un impuesto del 18 % y no se usa en la valoración.`;
  A.trimestres.items = A.trimestres.items.concat([{ periodo: '4T26', ingresos: 9049.7, crecimiento_pct: -3.8, crecimiento_organico_pct: null, ebitda: 1399.8, margen_ebitda_pct: 15.5, bpa: 1.56, vs_consenso: null }]);
  A.trimestres.ultima_presentacion = `Trimestres del ejercicio de TUI (1T = oct-dic). EBITDA subyacente con participadas. 4T26 (jul-sep, publicado el 9-dic): ventas de 9.050 M (−3,8 %), EBIT subyacente de 1.161 M frente a 1.248 M y beneficio atribuido de 791 M (844 M) [${AN}, ${SG}]. Holiday Experiences mejora en el 4T (656 M frente a 618 M: Hoteles 364 M, Cruceros 227 M) y Markets + Airline, ahora Global Distribution & Airline, cae de 643 M a 504 M por presión de precios, más capacidad en el mercado y combustible [${SG}]. En la conferencia la dirección dijo que la guía de FY2027 (1.300-1.500 M) es prudente a propósito, con el combustible a precios actuales y sin recuperación del mercado; el punto medio es su objetivo interno [${AN}].`;
  A.balance.historico = A.balance.historico.filter((x) => x.periodo !== 'FY2026').concat([
    { periodo: 'FY2026', activo_total: 19294.2, activo_corriente: 6125.1, pasivo_corriente: 9720.1, pasivo_total: 15467.2, fondo_comercio: 2953.8, intangibles: 577.6, inmovilizado_material: 5028.8, existencias: 70.9, clientes: 1014.8, proveedores: 3298.3, activos_contrato: 1127.0, pasivos_contrato: 3990.9, caja: 3085.2, deuda_financiera: 2512.6, arrendamientos: 2153.6, patrimonio_neto: 2866.3, minoritarios: 960.7, reservas: -5621.6 },
  ]);
  A.balance.vencimientos = [
    { anio: 'FY2027 (deuda financiera)', importe: 275.1 },
    { anio: 'FY2028-FY2031 (deuda financiera)', importe: 1865.0 },
    { anio: 'FY2032+ (deuda financiera)', importe: 372.5 },
    { anio: 'Arrendamientos (total)', importe: 2153.6 },
  ];
  A.balance.liquidez = `Caja de 3.085 M a 30-sep-2026 y línea de crédito sindicada (RCF) de 2.000 M (190 M de avales) hasta marzo de 2030 [${AR}]. La caja es estacional: septiembre es el punto alto (cobros anticipados del verano); la propia TUI resta 500 M de ajuste estacional al medir su capital invertido [${AR}].`;
  A.balance.rating = `Moody's Ba3 con perspectiva positiva (desde feb-2026) y Fitch BB estable [${AN}]; S&P BB- [1].`;
  A.balance.otros_pasivos = `Pensiones de 535,8 M a sep-26 (618,5 M a sep-25) [${AR}]. Cobros anticipados de clientes («touristic advance payments received») de 3.991 M a sep-26 (4.094 M a sep-25): no son deuda, pero se devuelven si se cancela un viaje (lo que pasó en 2020) [${AR}]. Pagos anticipados a hoteles de 1.127 M [${AR}]. Convertible de 2031 (487 M nominales, precio de conversión 9,60 €, cupón 1,95 %) fuera de dinero [${AR}].`;
  A.balance.comentario = `La deuda neta con arrendamientos sube de 1.305 M a 1.569 M (0,7 veces el EBITDA subyacente): deuda financiera de 2.513 M (+530 M por la financiación de hoteles y aviones), arrendamientos de 2.154 M (−301 M) y caja e inversiones a corto de 3.097 M [${AR}]. La subida viene del circulante (menos cobros anticipados por la guerra de Irán) y de ≈ 300 M de financiación de aviones nuevos [${AN}]. Para FY2027 TUI espera que la deuda neta suba otros 400-500 M con el pico de entregas de Boeing (20 aviones) y el apalancamiento se acerque a 1,0 vez antes de volver al objetivo de 0,5 [${AR}, ${AN}]. En noviembre de 2025 recompró por completo el convertible de 2021 (117,6 M) [${AR}].`;
  A.flujos.historico = A.flujos.historico.filter((x) => x.periodo !== 'FY2026').concat([
    { periodo: 'FY2026', flujo_operativo: 1658.3, capex: 919.6, pagos_arrendamientos: 649.1, adquisiciones: 0, desinversiones: 194.1, dividendos: 239.9, recompras: 0, emision_acciones: 0, intereses_en_financiacion: 278.9 },
  ]);
  A.flujos.comentario = `La caja de explotación baja de 2.058 M a 1.658 M en FY2026 por el circulante (menos cobros anticipados) y va antes de intereses (279 M) y del principal de los arrendamientos (649 M), que TUI clasifica en financiación [${AR}]. Incluye 326 M de dividendos de participadas (+58 M; ≈ 70 % de su resultado, frente al ≈ 20 % de FY2024) [${AN}]. La inversión en inmovilizado sube a 920 M (aviones y hoteles propios) y la inversión neta queda en 736 M, por debajo de la guía de 810-830 M [${AN}]. El flujo libre de TUI antes del circulante y después del dividendo sube de 89 M a 185 M [${AN}]. Dividendos pagados: 50,7 M a los accionistas de TUI y 189,2 M a minoritarios (familia Riu) [${AR}].`;
  A.calidad.opinion = `Favorable, sin salvedades (FY2026; cuentas aprobadas el 8-dic-2026) [${AR}]`;
  A.calidad.comentario = `Tres asuntos de juicio. Primero, el EBIT incluye el resultado de las participadas (478 M en FY2026), que solo es caja por los dividendos (326 M) [${AR}]; el motor lo saca del EBIT y el ROIC se mide sin él. Segundo, la estacionalidad: el balance de septiembre es el de más caja; los cobros anticipados de clientes (3.991 M) financian el circulante y su caída en FY2026 explica casi toda la subida de la deuda neta [${AR}]. Tercero, las coberturas: la reserva de coberturas de flujos sube 619 M en el año (combustible y dólar cubiertos antes de la subida del queroseno); es valor real para FY2027 pero se consume con la temporada [${AR}].`;
  A.calidad.senales = [
    { senal: 'Resultado de participadas dentro del EBIT (40 % del EBIT de FY2026)', nivel: 'Media', comentario: `Se valoran aparte en el puente; los dividendos cobrados son el 68 % del resultado [${AR}].` },
    { senal: 'Caja de explotación ligada a los cobros anticipados de clientes', nivel: 'Media', comentario: `Bajó un 19 % en FY2026 por reservas más tardías [${AR}].` },
    { senal: 'Minoritarios de ≈ 200 M al año (familia Riu)', nivel: 'Baja', comentario: `199 M en FY2026 y 189 M de dividendos pagados a minoritarios [${AR}].` },
  ];
  A.capital.politica = `Dividendo del 10-20 % del BPA subyacente: 0,10 € por FY2025 (pagado en feb-2026, 50,7 M) y 0,18 € propuestos por FY2026 (+80 %, 15 % del BPA subyacente; junta del 9-feb-2027) [${AN}]. Sin recompras de acciones. Prioridades: crecer en hoteles y cruceros con poco capital (ROIC objetivo de los hoteles propios muy por encima del 11 %), renovar la flota (34 aviones en FY2027-FY2028) y volver a 0,5 veces de apalancamiento tras el pico de FY2027 [${AN}].`;
  A.capital.comentario = `Desde la recapitalización de 2020-2023 la asignación del capital ha sido prudente: la deuda neta bajó de 6.400 M a sep-21 a 1.305 M a sep-25 y sube a 1.569 M en FY2026 por circulante y aviones [${AR}, 6]. En FY2026 la dirección recompró el resto del convertible de 2021 (117,6 M) y subió el dividendo; la inversión neta (736 M) se quedó por debajo de lo previsto [${AR}, ${AN}]. FY2027 es el año de más inversión (Boeing, Riu, Robinson, Marella): 780-830 M de inversión neta y la deuda neta +400-500 M [${AR}].`;
  A.negocio.segmentos = [
    { nombre: 'Hotels & Resorts', descripcion: 'Hoteles propios y en sociedad conjunta: Riu (49 % de la familia Riu), Robinson, TUI Blue y otros; 446 hoteles tras dejar 33 contratos de Royalton en Cuba.', tipo_resultado: 'EBIT subyacente', historico: [{ periodo: 'FY2024', ingresos: null, resultado: 668.4 }, { periodo: 'FY2025', ingresos: 1243.8, resultado: 735.0 }, { periodo: 'FY2026', ingresos: 1311.4, resultado: 714.3 }] },
    { nombre: 'Cruises', descripcion: 'TUI Cruises (Mein Schiff y Hapag-Lloyd Cruises; 50 % con Royal Caribbean, por puesta en equivalencia) y Marella Cruises (100 %); 19 barcos.', tipo_resultado: 'EBIT subyacente', historico: [{ periodo: 'FY2024', ingresos: null, resultado: 374.3 }, { periodo: 'FY2025', ingresos: 883.4, resultado: 481.1 }, { periodo: 'FY2026', ingresos: 907.8, resultado: 520.5 }] },
    { nombre: 'TUI Musement', descripcion: 'Excursiones, actividades y traslados en destino (desde FY2027 incluye cruceros fluviales y TUI Tours).', tipo_resultado: 'EBIT subyacente', historico: [{ periodo: 'FY2024', ingresos: null, resultado: 49.2 }, { periodo: 'FY2025', ingresos: 1044.8, resultado: 67.2 }, { periodo: 'FY2026', ingresos: 1102.5, resultado: 76.1 }] },
    { nombre: 'Markets + Airline (Global Distribution & Airline desde dic-2026)', descripcion: 'Turoperador y agencias en 3 regiones (Norte: Reino Unido y Nórdicos; Centro: Alemania, Austria, Suiza, Polonia; Oeste: Benelux y Francia) y TUI Airline (≈ 135 aviones).', tipo_resultado: 'EBIT subyacente', historico: [{ periodo: 'FY2024', ingresos: null, resultado: 303.9 }, { periodo: 'FY2025', ingresos: 20993.5, resultado: 199.9 }, { periodo: 'FY2026', ingresos: 20089.6, resultado: 40.1 }] },
    { nombre: 'All other segments', descripcion: 'Sede central e inmobiliario.', tipo_resultado: 'EBIT subyacente', historico: [{ periodo: 'FY2024', ingresos: null, resultado: -99.6 }, { periodo: 'FY2025', ingresos: 13.2, resultado: -70.0 }, { periodo: 'FY2026', ingresos: 22.2, resultado: -71.6 }] },
  ];
  A.negocio.geografias = [
    { nombre: 'Región Norte (Reino Unido, Irlanda, Nórdicos)', peso_pct: 35.5 }, { nombre: 'Región Centro (Alemania, Austria, Suiza, Polonia)', peso_pct: 37.3 },
    { nombre: 'Región Oeste (Bélgica, Países Bajos, Francia)', peso_pct: 12.9 }, { nombre: 'Holiday Experiences (hoteles, cruceros y actividades, ventas externas)', peso_pct: 14.3 },
  ];
  A.negocio.kpis = [
    { kpi: 'Clientes del grupo (millones)', valor_anterior: '34,7 (FY2025)', valor_actual: '34,8 (FY2026)', variacion: '+0,1', comentario: `Markets + Airline 19,4 M (20,2 M); paquetes dinámicos 3,4 M (+5 %) [${AN}].` },
    { kpi: 'Precio medio por noche de Hoteles', valor_anterior: '97 € (FY2025)', valor_actual: '96 € (FY2026); +4 % reservado en el 1S FY2027', variacion: 'sube en 1S FY2027', comentario: `Ocupación 83 % (84 %); noches disponibles +8 % y ocupación −2 puntos en el 1S FY2027 [${AN}].` },
    { kpi: 'Días de crucero disponibles', valor_anterior: '+9 % (FY2026)', valor_actual: '+15 % (1S FY2027)', variacion: 'sube', comentario: `Ocupación −3 puntos y precio medio plano en el 1S FY2027 (más peso de Mein Schiff); TUI Cruises aportó 355 M de beneficio (+41 M) [${AN}].` },
    { kpi: 'Ingresos reservados de Markets + Airline', valor_anterior: 'invierno 2026/27: −7 % (22-sep)', valor_actual: 'invierno 2026/27: −6 % (6-dic); Reino Unido −9 %, Alemania −5 %', variacion: 'mejora 1 punto', comentario: `Precio medio que «aguanta»; verano 2027 sin cifras («muy pronto») [${AN}].` },
    { kpi: 'Combustible cubierto (Markets + Airline)', valor_anterior: '63 % invierno 2026/27; 39 % verano 2027 (14-sep)', valor_actual: '84 % invierno 2026/27; 51 % verano 2027; 16 % invierno 2027/28 (29-nov)', variacion: 'más cobertura', comentario: `Euro 82 %/50 % y dólar 83 %/58 % [${AN}].` },
    { kpi: 'Margen EBIT subyacente de Markets + Airline', valor_anterior: '1,0 % (FY2025)', valor_actual: '0,2 % (FY2026)', variacion: '−0,8 pp', comentario: `Objetivo a medio plazo: ≈ 3 % con ≈ 300 M de ahorros hasta FY2029 (80 M ya en FY2026; 55 % en FY2027 y 85 % en FY2028) [${AN}].` },
  ];
  A.huecos = [
    { seccion: 'trimestres', campo: 'Consenso previo de cada trimestre', tipo: 'Complemento', intentos: '1) Comunicados de TUI (no lo publican); 2) MarketScreener (403); 3) prensa (solo el EBIT anual: Jefferies dice que FY2026 quedó «algo por encima» del consenso)', decision: 'Omitido' },
    { seccion: 'negocio', campo: 'Ingresos por segmento de FY2024 en Holiday Experiences', tipo: 'Complemento', intentos: '1) Informe anual 2025 (ventas externas totales); 2) Factbook 2026; 3) datos trimestrales por segmento', decision: 'Omitido' },
  ];

  // ============================================================ B. Sector
  const b = B.fuentes.length;
  B.fuentes.push(
    { id: b + 1, titulo: 'Annual Report 2026: estrategia, riesgos (IA, combustible, EU ETS), segmentos y mercado', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.ar26 },
    { id: b + 2, titulo: 'Full-year results to 30 September 2026 (reservas, coberturas, prioridades estratégicas, IA)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.anuncio },
  );
  const [BA, BN] = [b + 1, b + 2];
  B.historia.hitos = B.historia.hitos.concat([{ anio: '2026 (dic)', hito: `FY2026: EBIT subyacente de 1.279 M (−9,5 %) pese a ≈ 70 M de costes de la guerra de Irán y del huracán de Jamaica; dividendo de 0,18 € y guía de FY2027 de 1.300-1.500 M [${BN}].` }]);
  B.sector.drivers = [
    { driver: 'Renta disponible y confianza del consumidor europeo', efecto: '+/−', horizonte: 'Cíclico', evidencia: `Reservas del invierno 2026/27 −6 % (Reino Unido −9 %, Alemania −5 %); el cliente reserva más tarde [${BN}].` },
    { driver: 'Precio del queroseno, SAF y EU ETS', efecto: '−', horizonte: 'Cíclico', evidencia: `TUI espera más coste de combustible en FY2027 por la guerra de Irán y más SAF y ETS; cubre el 51 % del verano 2027 [${BN}].` },
    { driver: 'Llegadas internacionales a Europa', efecto: '+', horizonte: 'Estructural', evidencia: 'Europa +4 % en el 1T de 2026; 793 M de llegadas en 2025 [3, 4].' },
    { driver: 'Demanda de cruceros (capacidad limitada de astilleros)', efecto: '+', horizonte: 'Estructural', evidencia: `Días de crucero +15 % en el 1S FY2027; ocupación −3 puntos y mejorando cada semana [${BN}].` },
    { driver: 'Geopolítica en destinos (Oriente Medio, Mediterráneo oriental, Caribe)', efecto: '−', horizonte: 'Cíclico', evidencia: `La guerra de Irán y el huracán de Jamaica costaron ≈ 70 M en FY2026 [${BN}].` },
  ];
  B.sector.ciclo = { posicion: 'Desaceleración', comentario: `Indicadores: reservas de Markets + Airline en negativo (invierno 2026/27 −6 %), presión de precios en el paquete estándar por más capacidad, combustible más caro en FY2027 y estimaciones de BPA de FY2027 recortadas un 6 % en 30 días [${BN}, 7]. Pero los destinos y los productos propios aguantan: hoteles con precio +4 % y cruceros con capacidad +15 % en el 1S FY2027 [${BN}].` };
  B.esg.calificaciones = [{ agencia: 'MSCI', calificacion: 'A (sube desde BBB, según la empresa)', fecha: '2026-12' }];
  B.huecos = B.huecos.filter((h) => h.seccion !== 'esg');
  B.competencia.cuota_pct = 3.3;
  B.competencia.posicion = `1.º grupo de viajes de vacaciones de Europa por clientes y ventas [1, 2]; ≈ 3,3 % de los ingresos turísticos internacionales de Europa (aproximación: 23.434 M sobre ≈ 707.000 M) [3, ${BA}].`;

  // ============================================================ C. Gobierno
  const c = C.fuentes.length;
  C.fuentes.push(
    { id: c + 1, titulo: 'Remuneration Report FY2026 (remuneración concedida y debida del consejo de dirección)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.remun },
    { id: c + 2, titulo: 'Annual Report 2026: informe del consejo de supervisión (Johan Lundgren, futuro presidente desde la junta de 2027; renovación de Sybille Reiss)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.ar26 },
    { id: c + 3, titulo: 'Full-year results to 30 September 2026 (guía de FY2027; junta el 9-feb-2027)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.anuncio },
    { id: c + 4, titulo: 'CV de Sebastian Ebel (mandato hasta el 30-sep-2028), a 10-dic-2026', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-10', url: N.ebel },
  );
  const [CR, CA, CN, CE] = [c + 1, c + 2, c + 3, c + 4];
  C.directivos.equipo[0].trayectoria = `En TUI desde 2014 (director de Hoteles, Cruceros y Destino); antes, Vodafone Alemania y A.T.U. Director financiero en 2021-2022 y consejero delegado desde el 1-oct-2022, con mandato hasta el 30-sep-2028 [${CE}]. Llevó la devolución de la ayuda pública y el EBIT récord de FY2025; compró acciones varias veces en 2026 [6].`;
  C.directivos.historial_guidance = [
    { anio: 'FY2023', guia: 'EBIT subyacente «significativamente por encima» de FY2022', real: '977 M frente a 409 M', cumplida: 'Sí' },
    { anio: 'FY2024', guia: 'EBIT subyacente +25 % como mínimo', real: '1.296 M (+33 %)', cumplida: 'Sí' },
    { anio: 'FY2025', guia: 'EBIT subyacente +7-10 %', real: '1.413 M (+12,6 %, +9,6 % a tipo de cambio constante)', cumplida: 'Sí' },
    { anio: 'FY2026', guia: 'EBIT subyacente +7-10 % (dic-2025); 1.100-1.400 M (22-abr-2026); 1.200-1.300 M (22-sep-2026)', real: `1.280 M a tipo constante: parte alta de la guía rebajada, por debajo de la inicial [${CN}]`, cumplida: 'No' },
    { anio: 'FY2027', guia: 'EBIT subyacente de 1.300-1.500 M a tipo constante; ventas «ligeramente» al alza', real: 'Pendiente', cumplida: null },
  ];
  C.directivos.comentario = `Ebel cumplió la guía tres años seguidos; FY2026 rompió la racha por la guerra de Irán (guía retirada en abril), pero acabó en la parte alta del rango rebajado [${CN}]. Para FY2027 dio un rango ancho (1.300-1.500 M) y dijo que es prudente a propósito para no repetir los avisos de beneficios de años pasados. Cambios en la cúpula: los responsables de Markets + Airline (Schelp) y de la aerolínea (Krueger) salieron en abril de 2026 y Marco Ciomperlik lleva las operaciones desde el 1-may; Dieter Zetsche deja la presidencia del consejo de supervisión en la junta del 9-feb-2027 y le sucede Johan Lundgren (ex consejero delegado de easyJet) [${CA}].`;
  C.gobierno.consejo[0] = { nombre: 'Dieter Zetsche', cargo: 'Presidente del consejo de supervisión (hasta la junta del 9-feb-2027)', tipo: 'Independiente', desde: '2022', comisiones: 'Presidencia, Nombramientos' };
  const lund = C.gobierno.consejo.find((x) => x.nombre === 'Johan Lundgren');
  if (lund) lund.cargo = 'Consejero; presidente elegido desde la junta de 2027';
  C.gobierno.cambios_cupula_24m = 3;
  C.gobierno.remuneracion_ceo = { anio: 'FY2026', total: 2.67, fijo: 1.12, variable_corto: 0.70, variable_largo: 0.48, ratio_salario_medio: null };
  C.gobierno.remuneracion = `Remuneración concedida al consejero delegado en FY2026: 2,67 M € (fijo y beneficios 1,12 M, variable anual 0,70 M, tramo de largo plazo 2023-2026 0,48 M y coste de pensión 0,37 M), frente a 2,70 M en FY2025; máximo de 7,5 M [${CR}]. El variable anual cae a menos de la mitad por el EBIT más bajo: depende un 75 % del EBIT a tipo constante y un 25 % de la caja, con un factor ESG [${CR}].`;
  C.gobierno.alertas = [
    'Salida de los dos responsables de Markets + Airline y de la aerolínea en abril de 2026 [7].',
    `Relevo en la presidencia del consejo de supervisión en la junta del 9-feb-2027 (Zetsche → Lundgren) [${CA}].`,
    'Voto en contra del 16,01 % al informe de remuneraciones en la junta de 2026 [4].',
    'Derecho de cambio de control de la familia Riu sobre RIUSA II [8].',
  ];
  C.huecos = C.huecos.concat([{ seccion: 'gobierno', campo: 'Operaciones de directivos desde el 22-sep-2026', tipo: 'Complemento', intentos: '1) AJ Bell (tabla vacía); 2) búsqueda de EQS-DD de oct-dic 2026 (sin resultados nuevos); 3) prensa alemana (solo las de febrero)', decision: 'Sin operaciones nuevas encontradas; la lista termina el 22-sep-2026' }]);

  // ============================================================ D. Mercado
  const d = D.fuentes.length;
  D.fuentes[0] = { ...D.fuentes[0], fecha: '2026-12-10' };
  D.fuentes[1] = { ...D.fuentes[1], titulo: 'TUI1.DE: earningsTrend (BPA de FY2027 y FY2028 de 12-13 analistas, revisiones a 7, 30 y 90 días), recomendación y objetivo medio', fecha: '2026-12-10' };
  D.fuentes[3] = { ...D.fuentes[3], fecha: '2026-12-10' };
  D.fuentes[4] = { ...D.fuentes[4], fecha: '2026-12-10', titulo: 'Rendimiento del Bund a 10 años (curva de Svensson, BBSIS): 3,24 % el 10-dic-2026' };
  D.fuentes[5] = { ...D.fuentes[5], fecha: '2026-12', titulo: 'Implied ERP by month (ERPbymonth.xlsx), diciembre de 2026: 4,62 %' };
  D.fuentes[6] = { ...D.fuentes[6], fecha: '2026-12-10', titulo: 'Tipos de cambio de referencia del BCE (USD 1,0855; GBP 0,83418; 10-dic-2026)' };
  D.fuentes.push(
    { id: d + 1, titulo: 'Full-year results to 30 September 2026 (guía de FY2027, deuda neta, dividendo; próxima cita: 1T FY2027 y junta el 9-feb-2027)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.anuncio },
    { id: d + 2, titulo: 'Annual Report 2026 (balance a 30-sep-2026, deuda, convertible 2031, ajuste estacional de caja)', editor: 'TUI AG', tipo: 'Primaria', fecha: '2026-12-09', url: N.ar26 },
    { id: d + 3, titulo: 'TUI-Aktie kräftig im Plus (dpa-AFX: cierre +9,25 % a 7,44 € el 9-dic; Jefferies, Citigroup, Bernstein, Deutsche Bank, Barclays)', editor: 'finanzen.net / dpa-AFX', tipo: 'Prensa', fecha: '2026-12-09', url: 'https://www.finanzen.net/nachricht/aktien/ausblick-tui-aktie-steigt-deutlich-konzern-erwartet-erholung-erhoeht-dividende-und-verschaerft-sparkurs-00-16109060' },
    { id: d + 4, titulo: 'À la veille des résultats de TUI, UBS abaisse ses prévisions et son objectif de cours (8,50 €; consenso Bloomberg de EBIT FY2027 de 1.444 M)', editor: 'Option Finance / AOF', tipo: 'Analistas', fecha: '2026-12-08', url: 'https://www.optionfinance.fr/info-financiere-en-continu/d/2026-12-08-a-la-veille-des-resultats-de-tui-ubs-abaisse-ses-previsions-et-son-objectif-de-cours.html' },
    { id: d + 5, titulo: 'Earnings Call: TUI Group trotzt Gegenwind (resumen de la conferencia del 9-dic-2026, traducción automática)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-12-09', url: 'https://de.investing.com/news/transcripts/earnings-call-tui-group-trotzt-gegenwind--aktie-steigt-nach-robustem-geschaftsjahr-2026-und-dividendensprung-deutlich-93CH-3804281' },
  );
  const [DN, DR, DP, DU, DC] = [d + 1, d + 2, d + 3, d + 4, d + 5];
  Object.assign(D.identificacion, {
    precio: 7.246, fecha_precio: '2026-12-10', capitalizacion_publicada: 3677, empleados: 66032,
    max_52s: 9.56, min_52s: 6.08, proximos_resultados: '2027-02-09',
  });
  const t = raw['TUI1.DE'];
  const et = Object.fromEntries((t.earningsTrend?.trend || []).map((x) => [x.period, x]));
  const e0 = et['0y'], e1 = et['+1y'];
  D.consenso.guidance = `Guía de FY2027 (9-dic-2026, tipo de cambio constante): ventas «ligeramente» al alza (FY2026: 23.434 M), EBIT subyacente de 1.300-1.500 M (punto medio en el récord de FY2025), inversión neta de 780-830 M y deuda neta +400-500 M, con el apalancamiento hacia 1,0 vez en el pico de entregas de Boeing [${DN}, ${DR}]. Supone combustible a precios actuales (más caro por la guerra de Irán, más SAF y ETS) y que no hay más escalada geopolítica [${DN}]. A medio plazo: margen de ≈ 3 % en Global Distribution & Airline, ahorros de ≈ 300 M hasta FY2029 y apalancamiento de 0,5 veces [${DN}].`;
  D.consenso.estimaciones = [
    { periodo: 'FY2027e', ingresos: Math.round(e0.revenueEstimate.avg.raw / 1e6), ebitda: null, ebit: 1444, bpa: r1(e0.earningsEstimate.avg.raw * 100) / 100, dpa: null, fuente: `Yahoo, ${e0.earningsEstimate.numberOfAnalysts.raw} analistas (BPA ${e0.epsTrend['30daysAgo'].raw.toFixed(2)} € hace 30 días) [2]; EBIT subyacente: consenso Bloomberg antes de los resultados [${DU}]` },
    { periodo: 'FY2028e', ingresos: Math.round(e1.revenueEstimate.avg.raw / 1e6), ebitda: null, ebit: null, bpa: r1(e1.earningsEstimate.avg.raw * 100) / 100, dpa: null, fuente: `Yahoo, ${e1.earningsEstimate.numberOfAnalysts.raw} analistas (${e1.epsTrend['30daysAgo'].raw.toFixed(2)} € hace 30 días) [2]` },
  ];
  const rt = t.recommendationTrend.trend[0]; const fd = t.financialData;
  D.consenso.recomendaciones = { n_analistas: fd.numberOfAnalystOpinions.raw, comprar: rt.strongBuy + rt.buy, mantener: rt.hold, vender: rt.sell + rt.strongSell, po_medio: Math.round(fd.targetMeanPrice.raw * 100) / 100, po_min: fd.targetLowPrice.raw, po_max: fd.targetHighPrice.raw };
  D.consenso.revisiones = `Recortes tras los resultados: el BPA de FY2027 baja de ${e0.epsTrend['30daysAgo'].raw.toFixed(2)} a ${e0.earningsEstimate.avg.raw.toFixed(2)} € en 30 días (${e0.epsTrend['90daysAgo'].raw.toFixed(2)} hace 90) y el de FY2028 de ${e1.epsTrend['30daysAgo'].raw.toFixed(2)} a ${e1.earningsEstimate.avg.raw.toFixed(2)} € [2]. Probablemente es BPA subyacente (TUI publica uno pro forma con un impuesto del 18 %). UBS bajó el objetivo de 9,60 a 8,50 € (neutral) el 8-dic, con un EBIT de FY2027 de 1.388 M frente a 1.444 M del consenso Bloomberg [${DU}]. Tras los resultados, Jefferies (mantener) dijo que el punto medio de la guía queda por debajo del consenso y Citigroup que la guía lleva «cierta prudencia»; Bernstein sigue en neutral y Deutsche Bank y Barclays en comprar/sobreponderar [${DP}].`;
  D.consenso.base_ebitda = 'ajustado';
  D.bolsa.comentario = `La acción cotiza a 7,25 € (cierre del 10-dic-2026), un 24 % por debajo del máximo de 52 semanas (9,56 € el 9-feb-2026) y un 19 % por encima del mínimo (6,08 € el 30-abr) [1]. Subió un 9,25 % el día de los resultados (9-dic, de 6,81 a 7,44 €, con cuatro veces el volumen medio) y cedió un 2,6 % el 10-dic [1, ${DP}]. En el año pierde un 16 % frente al −0,8 % del MDAX y al +12 % del sector europeo de viajes y ocio [1]. A cinco y diez años pierde mucho por la dilución del rescate (2020-2023) [1]. Beta de 1,41 mensual a 5 años frente al MDAX [1].`;
  D.multiplos_historicos.serie = [
    { anio: 'FY2021', precio_cierre: 16.89, ev_ebitda_ntm: null, per_ntm: null, excluir: true },
    { anio: 'FY2022', precio_cierre: 6.54, ev_ebitda_ntm: null, per_ntm: 8.2, excluir: false },
    { anio: 'FY2023', precio_cierre: 5.22, ev_ebitda_ntm: null, per_ntm: 5.2, excluir: false },
    { anio: 'FY2024', precio_cierre: 6.84, ev_ebitda_ntm: null, per_ntm: 5.5, excluir: false },
    { anio: 'FY2025', precio_cierre: 7.74, ev_ebitda_ntm: null, per_ntm: 7.2, excluir: false },
    { anio: 'FY2026', precio_cierre: 6.91, ev_ebitda_ntm: null, per_ntm: null, excluir: true },
  ];
  D.multiplos_historicos.comentario = `Cierres de septiembre de Yahoo ajustados por la agrupación 10:1 y la ampliación de 2023 [1]. PER adelantado = cierre ÷ BPA básico real del ejercicio siguiente; FY2025 ya va con el BPA real de FY2026 (1,08 €) [${DR}]. Excluidos FY2021 (el BPA de FY2022 fue negativo) y FY2026 (el BPA de FY2027 aún no existe). Desde la recapitalización la acción cotiza a 5-8 veces el beneficio del año siguiente: mediana de 6,3 veces.`;
  D.comparables.empresas = empresas;
  D.huecos = D.huecos.filter((h) => h.seccion !== 'consenso').concat([{ seccion: 'consenso', campo: 'Estimaciones de EBITDA del consenso y EBIT posterior a los resultados', tipo: 'Complemento', intentos: '1) MarketScreener (403); 2) Yahoo (solo ventas y BPA); 3) prensa (EBIT de Bloomberg solo antes de los resultados, 8-dic)', decision: 'EBIT de FY2027 del consenso previo; sin EBITDA' }]);

  // ============================================================ E. Sentimiento
  const e = E.fuentes.length;
  E.fuentes.push(
    { id: e + 1, titulo: 'TUI-Aktie kräftig im Plus (dpa-AFX, reacción de mercado y analistas el 9-dic-2026)', editor: 'finanzen.net / dpa-AFX', tipo: 'Prensa', fecha: '2026-12-09', url: 'https://www.finanzen.net/nachricht/aktien/ausblick-tui-aktie-steigt-deutlich-konzern-erwartet-erholung-erhoeht-dividende-und-verschaerft-sparkurs-00-16109060' },
    { id: e + 2, titulo: 'Earnings Call: TUI Group trotzt Gegenwind (resumen de la conferencia, traducción automática)', editor: 'Investing.com', tipo: 'Prensa', fecha: '2026-12-09', url: 'https://de.investing.com/news/transcripts/earnings-call-tui-group-trotzt-gegenwind--aktie-steigt-nach-robustem-geschaftsjahr-2026-und-dividendensprung-deutlich-93CH-3804281' },
  );
  E.sentimiento.tendencia = 'Mejorando';
  E.sentimiento.revisadas = [
    { plataforma: 'Prensa financiera alemana (dpa-AFX en finanzen.net, ariva, Börse Express)', fecha: '2026-12', n_comentarios: 8, tono: 'Dividido', resumen: `Alivio por el dividendo (0,18 €, más de lo esperado) y por una guía «prudente», con dudas por el combustible sin cubrir del verano 2027 y las reservas de invierno −6 % [${e + 1}].` },
    { plataforma: 'Analistas (prensa)', fecha: '2026-12', n_comentarios: 6, tono: 'Dividido', resumen: `Jefferies: punto medio de la guía por debajo del consenso; Citigroup: guía con «cierta prudencia»; UBS recorta el objetivo a 8,50 € la víspera [${e + 1}].` },
    { plataforma: 'Stocktwits ($TUIFF)', fecha: '2026-10', n_comentarios: 30, tono: 'Positivo', resumen: 'Pocos seguidores; mensajes alcistas por el PER bajo y la perspectiva positiva de Moody\'s (sin revisión nueva tras los resultados) [1].' },
  ];
  E.sentimiento.temas = [
    { tema: 'PER bajo y dividendo al alza', postura: 'Alcista', peso: 'Alto', contraste: 'Es cierto: ≈ 6 veces nuestro BPA de FY2027e, y el dividendo sube un 80 %, aunque sigue siendo pequeño (2,5 %).' },
    { tema: 'Combustible y reservas', postura: 'Bajista', peso: 'Alto', contraste: `Invierno −6 % y solo la mitad del verano 2027 cubierto [${e + 2}].` },
    { tema: 'Guía prudente de FY2027', postura: 'Alcista', peso: 'Medio', contraste: 'El consejero delegado dijo que la prudencia es a propósito; el consenso queda en la parte baja del rango.' },
  ];
  E.sentimiento.lectura = 'El sentimiento mejora algo tras los resultados: la acción subió un 9 % el día de la publicación por el dividendo y por una guía mejor de lo temido, y cedió un 2,6 % al día siguiente. Los analistas siguen divididos entre comprar y mantener y han recortado el BPA de FY2027 un 6 % en 30 días. No hay euforia: la acción sigue un 24 % por debajo del máximo de febrero. Los foros no aportan riesgos nuevos frente a los del informe (combustible, reservas, geopolítica).';
}
