// Textos del analista (Deckers, corte 2026-12-11). Citas: [A22] = fuente 22 de A.json; [D37] = fuente 37 de D.json.
// Fuentes nuevas de esta iteración: A22 10-Q 2T27, A23 comunicado 2T27, A24 transcripción 2T27; B24-B25; C26 8-K consejo,
// C27 Form 4, C28 13G AQR, C29 comunicado; D37 Yahoo, D38 MarketBeat, D39 Tesoro, D40 Damodaran dic-26, D41 BCE, D42 10-Q,
// D43 comunicado, D44 StockStory, D45 Yahoo históricos, D46 Trefis, D47 Seeking Alpha (RSS); E9-E11.
let R = {};
try { R = await import('./resumen.mjs'); } catch (e) { if (!/Cannot find module|ERR_MODULE_NOT_FOUND/.test(String(e))) throw e; }
export const resumen = R.resumen ?? null;

export const limitaciones = `Se valora la acción ordinaria de Deckers Outdoor Corporation en la Bolsa de Nueva York (DECK), en USD y con las cuentas en US GAAP; precio de cierre del jueves 10-dic-2026 (74,63 USD), porque la sesión del 11-dic no había abierto a la hora del corte [D45]. El ejercicio cierra el 31 de marzo y se nombra por el año en que termina (FY2026 = abr-2025 a mar-2026) [A1]. Acciones: 133,92 M diluidas, las 133,67 M en circulación a 30-sep-2026 más 0,26 M de planes en acciones, con la caja de la misma fecha [D42]. Los arrendamientos operativos (539,5 M a septiembre) no van a la deuda: su gasto ya está en el EBITDA (US GAAP). El LTM a sep-2026 es una estimación propia (FY2026 + 1S27 − 1S26) y deja fuera los 46,0 M de devoluciones de aranceles IEEPA del 2T27 [A22]. En FY2025 la empresa pasó de seis segmentos por canal a tres por marca y solo reexpresó FY2023-FY2025 [A8]. El consenso es de Yahoo Finance (ventas y BPA de FY2027-FY2028, sin EBITDA ni FY2029); el EBITDA y el EBIT de consenso son una estimación propia con la guía [D37, D43]. Los comparables salen de Yahoo con la misma definición para todos (EBITDA de 12 meses del proveedor; el de los próximos 12 meses, estimación propia a margen constante) y su BPA estimado es en general el ajustado de cada empresa; los tipos de cambio son del BCE [D37, D41]. La conferencia del 2T27 se ha leído en una transcripción con errores de nombres [A24].`;

export const controles_explicados = [
  { control: 'Regresión múltiplo-crecimiento explicativa', explicacion: 'R² de 0,12: el crecimiento no explica los múltiplos de estos comparables (Nike cotiza a 26,4 veces el beneficio con ventas a la baja porque su beneficio está en mínimos; Birkenstock y Crocs, a menos de 10 veces creciendo más que Deckers). No se usa la regresión; el valor por comparables sale de las medianas.' },
];

const rentabilidad = {
  comentario: `**Deckers crea valor con muy poco capital.** El capital invertido de explotación (circulante, inmovilizado e intangibles, sin la caja) fue de 592 M en FY2026 para un beneficio operativo después de impuestos de 975 M: un ROIC del 160,3 %, frente a un WACC del 11,0 %. La cifra está inflada porque con US GAAP los derechos de uso de las tiendas (375 M a marzo, 503 M a septiembre) no entran en el capital [A1, A22]; con ellos seguiría por encima del 90 %. El ROIC subió del 51,1 % de FY2019 al 160,3 % por margen (el EBIT pasó del 16,2 % al 23,1 % de las ventas), no por rotación, que se mantiene en torno a 1,5 veces el activo. El ROE (40,9 %) es menor porque el patrimonio incluye la caja, que rinde un 3-4 %. El crecimiento de Deckers no necesita capital: la prueba es el margen, no la reinversión.`,
  confianza: 'Media',
};

const calidad = {
  comentario: `Las cuentas son limpias y sencillas: sin deuda, sin compras desde hace más de diez años, sin ajustes al BPA (la empresa no publica cifras «ajustadas») y con un flujo operativo que supera al beneficio desde FY2024 (conversión del 107 % en FY2026) [A1]. KPMG firma sin salvedades las cuentas y el control interno; su única materia crítica es la provisión por devoluciones de los mayoristas [A1]. La remuneración en acciones es moderada: 44,8 M, el 4,4 % del beneficio [A1]. Los tres indicadores son buenos: Altman Z de 9,18 (zona segura), Piotroski F de 7 sobre 9 y Beneish M de −2,64, lejos del umbral de manipulación. Lo nuevo en FY2027: las devoluciones de aranceles IEEPA (87,9 M cobrados hasta el 8-oct, ≈ 0,52 USD por acción) se registran como menor coste de ventas al cobrarse; suben el margen bruto del 2T27 en 310 pb y el operativo del año en ≈ 150 pb, y no se repiten [A22, A23]. El BPA publicado de FY2027 está, por tanto, inflado frente al recurrente; en el LTM las restamos del EBITDA. Dos demandas colectivas de consumidores reclaman parte de ese dinero [A22].`,
  confianza: 'Alta',
};

const capital = {
  comentario: `La dirección asigna el capital con disciplina en lo operativo y con mala fortuna en el precio de las recompras. En FY2017-FY2026 Deckers generó 5.173 M de flujo libre (109 % del beneficio), no hizo compras ni pagó dividendos y dedicó 3.333 M a recompras: las acciones diluidas bajaron de 172,2 M en FY2020 a 145,8 M en FY2026 [A1, A13]. HOKA, comprada en 2012 por una cifra pequeña, es hoy la mitad del grupo [B3]. El problema es el precio: recompró a 149,21 USD en FY2025, a 102,43 USD en FY2026 y a 98,77 USD en el 1S27 (637,5 M), siempre por encima de los 74,63 USD de hoy [A1, A23]. Al precio actual, la autorización pendiente (4.400 M, el 44 % de la capitalización) rinde más que nunca: el flujo libre de los últimos 12 meses es el 10,5 % de la capitalización. La guía supone 1.000 M de recompras en FY2027: quedan ≈ 360 M para el 2S [A23].`,
  confianza: 'Alta',
};

const consenso = {
  confianza: 'Media',
};

const multiplos_historicos = {
  comentario: `Deckers cotiza en mínimos de diez años: 6,5 veces el EBITDA de los últimos 12 meses (sin las devoluciones de aranceles) frente a una media de 10,7 veces y un mínimo anterior de 8,6, y un PER de 9,9 veces frente a una media de 20,5 (mínimo: 14,0), un 52 % de descuento. El beneficio no ha caído (1.060 M en los últimos 12 meses frente a 1.024 M en FY2026); lo que ha cambiado es el crecimiento esperado. Entre FY2021 y FY2025 las ventas crecieron un 15-24 % al año con HOKA al 20-30 % [A1]; ahora la guía de FY2027 da un 4,2-4,6 % y HOKA crece a un dígito alto [A23]. El mercado valora a Deckers como una marca madura de calzado, al nivel de Crocs (8,5 veces el EBITDA de los próximos 12 meses y 9,6 veces el beneficio) y Birkenstock, y no como la de crecimiento que fue [D37].`,
  confianza: 'Alta',
};

const comparables = {
  criterio: `Ocho marcas cotizadas de calzado y ropa deportiva o de estilo de vida: las rivales de HOKA en running (On, Asics, Nike, adidas), las de UGG en calzado de confort (Birkenstock, Crocs) y dos marcas premium de ropa técnica (Lululemon, Amer Sports), las mismas que en octubre. Quedan fuera Skechers (no cotiza desde la compra de 3G Capital en 2025), Brooks y New Balance (no cotizan), y Puma y Wolverine por tamaño y márgenes muy inferiores [D5]. Cifras rehechas con Yahoo Finance del 10-dic-2026 (tras los resultados de todas, salvo Birkenstock, que publicó el 10-dic), en USD con los tipos del BCE: capitalización, deuda total (con arrendamientos), caja, EBITDA y ventas de 12 meses y estimaciones de BPA y ventas ponderadas por los meses que caen en los próximos 12 [D37, D41].`,
  comentario: `Deckers cotiza a 6,3 veces el EBITDA de los próximos 12 meses y 9,3 veces el beneficio, frente a medianas de 10,3 y 14,4 veces, con un margen EBITDA más alto (24,1 % frente a 18,5 %), caja neta y un crecimiento menor (6,3 % frente a 12,7 %, según el consenso). Solo Lululemon (5,7 veces el EBITDA, con ventas a la baja) cotiza más barata por EBITDA; por beneficio, Birkenstock (9,5) y Crocs (9,6) están a su nivel [D37]. Las que crecen a doble dígito (On, Asics, Amer Sports) cotizan a 10,8-11,8 veces el EBITDA y 15-19 veces el beneficio. La mediana del EV/EBITDA da 115,11 USD y la del PER 115,25. El crecimiento apenas explica los múltiplos (R² de 0,12) y el BPA de los comparables es en general ajustado, el de Deckers publicado: pesan un 20 %. El descuento frente a On y Asics se justifica por el frenazo de HOKA; frente a Crocs y Birkenstock, no hay descuento.`,
  confianza: 'Media',
};

const transacciones = {
  comentario: `Las marcas de calzado y ropa se han pagado a 11-17 veces el EBITDA (Champion 11,1; Sweaty Betty 16,0; Helly Hansen 16,8) y las de moda a 2,8-4,2 veces las ventas (Supreme, HEYDUDE) [D25, D28-D34]. La mediana de 16,0 veces daría 169,43 USD, más del doble del precio, pero son marcas pequeñas compradas con prima de control. La referencia más útil es Skechers: 3G Capital pagó un 30 % de prima y la tasación de Greenhill usó 8-11 veces el EBITDA [D25, D26]. Deckers no tiene accionista de control (los consejeros y directivos tienen menos del 1 %) y su capitalización (9.994 M) está al alcance del capital privado, pero no hay indicios de una operación. Peso: 0 %; sirve como suelo de valor de las marcas, no como objetivo.`,
  confianza: 'Media',
};

const sentimiento = {};

export const secciones = { rentabilidad, calidad, capital, consenso, multiplos_historicos, comparables, transacciones };

export const contexto = {
  movimiento: { fecha: '2026-12-10', var_1m_pct: -16.9, var_3m_pct: -8.2, var_6m_pct: -34.7, var_12m_pct: -26.0, dist_max_52s_pct: -38.3, dist_min_52s_pct: 0.0, dist_max_historico_pct: -66.6, tendencia: 'bajista', volatilidad_60d_pct: 40, avisos: ['P4 En mínimos de 52 semanas (0 % sobre el mínimo)', 'P5 Un 22 % por debajo de la media de 200 sesiones (tendencia bajista)'] },
  movimientos_fuertes: [
    { periodo: 'mar-2026 (26-mar, −6,4 %)', var_pct: -6.4, causa: 'Día de caída del sector: On −8,7 %, Nike −1,7 %, consumo discrecional −1,7 % [D45].', veredicto: 'no cambia', condicion: null },
    { periodo: 'may-jun 2026 (+20,0 % del 12-may al 12-jun)', var_pct: 20.0, causa: 'Resultados de FY2026 del 21-may por encima de la guía y marco de crecimiento a varios años, con el sector al alza (Crocs +25,6 %, On +14,0 %) [A5, D45].', veredicto: 'no cambia', condicion: null },
    { periodo: 'jul-2026 (23-jul, −6,1 %)', var_pct: -6.1, causa: 'Guía del 1T27 que decepcionó (ventas de FY2027 mantenidas y arancel del 12,5 %), con el sector también a la baja (consumo discrecional −4,6 %) [A4, D45].', veredicto: 'no cambia', condicion: null },
    { periodo: 'ago-sep 2026 (−17,7 % del 10-ago al 9-sep)', var_pct: -17.7, causa: 'Caída del calzado deportivo (On −30,8 %, Crocs −19,6 %, Nike −11,3 %) y cobertura nueva de BMO en «infraponderar» con objetivo de 70 USD el 9-sep [D37, D45].', veredicto: 'no cambia', condicion: null },
    { periodo: 'oct-2026 (23-oct, −4,9 %)', var_pct: -4.9, causa: 'Recorte de la guía de ventas de FY2027 a 5.700-5.725 M (≈ 2,8 % bajo el consenso) pese a un BPA del 2T27 de 2,31 USD frente a 1,79; ya está en este informe [A23, D44].', veredicto: 'no cambia', condicion: null },
    { periodo: 'nov-dic 2026 (−16,9 % del 10-nov al 10-dic)', var_pct: -16.9, causa: 'Sin noticia propia: 19-nov con todo el sector (Nike −5,5 %, On −5,0 %), siete sesiones seguidas a la baja a primeros de diciembre (−12,9 %; 7-dic −5,4 % frente a −0,7 a −2,6 % de los rivales) y 10-dic −4,8 % con Birkenstock −23 % por sus resultados. Coincide con la temporada de ventas por pérdidas fiscales en EE. UU.; Michael Burry ya la señalaba como candidata en octubre [D45, D46, D47].', veredicto: 'no cambia', condicion: null },
  ],
  noticias: [
    { fecha: '2026-10-22', tipo: 'resultados', hecho: 'Resultados del 2T27: ventas +3,5 % (por debajo del consenso), BPA de 2,31 USD (0,28 de devoluciones de aranceles); guía de ventas de FY2027 recortada a 5.700-5.725 M y BPA subido a 7,80-7,95 USD con ≈ 0,52 USD de devoluciones [A23].', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-23', tipo: 'recomendación', hecho: '15 de 20 casas recortan el objetivo (Barclays 133 → 100, Stifel 133 → 113, Needham 125 → 96, Wells Fargo 85 → 70); Piper Sandler baja a infraponderar (75) [D38].', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-10', tipo: 'recomendación', hecho: 'Cantor Fitzgerald empieza en neutral con 89 USD; Argus recorta de 128 a 102 (comprar) el 5-nov; Williams Trading, 85 USD el 8-dic [D38].', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-22', tipo: 'directivos', hecho: 'Lauri Shanahan deja el consejo el 1-dic-2026 sin desacuerdo; entra Rati Sahi Levesque (comisión de auditoría) [C26].', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-13', tipo: 'accionista de referencia', hecho: 'AQR Capital Management declara un 6,09 % (13G, inversor pasivo) [C28].', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-11-19', tipo: 'directivos', hecho: 'Solo concesiones de acciones a consejeros (código A); ninguna compra ni venta de directivos desde febrero de 2026 y ningún plan 10b5-1 nuevo en el 2T27 [C27, A22].', veredicto: 'no cambia', condicion: null },
    { fecha: '2026-10-29', tipo: 'demanda o regulador', hecho: 'Dos demandas colectivas de consumidores por las subidas de precio ligadas a los aranceles y por las devoluciones; sin provisión [A22].', veredicto: 'no cambia', condicion: null },
    { fecha: '2027-01-28', tipo: 'resultados', hecho: 'Resultados del 3T27 (Navidad), fecha estimada; guía de BPA de 3,52-3,60 USD [D37, A24].', veredicto: 'no cambia', condicion: null },
  ],
  proximos_resultados: '2027-01-28',
  veredicto: 'no cambia',
  condicion: null,
  comentario: `La acción baja un 10 % desde el informe de octubre y un 16,9 % en el último mes, hasta mínimos de 52 semanas. La caída de octubre tiene causa propia (el recorte de la guía de ventas) y ya está en el informe; la de noviembre y diciembre es sobre todo del sector y de la temporada de ventas por pérdidas fiscales, sin noticia de la empresa ni ventas de directivos ni colocaciones [D45, D46, D47, C27]. No hay hechos pendientes con fecha que puedan mover el precio más de un 5 % salvo los resultados del 28-ene, que no aplazan (regla 11). Veredicto: no cambia.`,
};

export const suma_partes = {
  aplica: false, descuento_holding_pct: 0, partes: [],
  comentario: `No se usa. HOKA y UGG publican resultado de segmento (911 M y 1.045 M en FY2026), pero 710 M de gastos corporativos no se asignan, y una suma de partes dependería de cómo se repartan [A1]. Además, las dos marcas comparten balance, canal mayorista y cadena de suministro.`,
  confianza: 'Media',
};

export const dcf_justificacion = {
  crecimiento: `FY2027e +4,4 %, el centro de la nueva guía (5.700-5.725 M) y en línea con el consenso (5.703 M); es año fijo porque ya hay dos trimestres publicados [A23, D37]. FY2028e +5,0 %, algo por debajo del consenso (+5,7 %), porque el 3T27 se guía a un dígito bajo y la dirección no confirmó el marco de «un dígito alto» para FY2028 [A24, D37]. FY2029e-FY2030e +5,5 % y después baja hasta el 3,5 % de FY2034e. La media de los años no fijos (4,7 %) es un tercio del 13,2 % anual de FY2017-FY2026 y está por debajo del 5,2 % que se prevé para el calzado deportivo mundial [B15]. Frente a octubre, el caso base pierde 2,5 puntos de crecimiento en FY2028e-FY2029e.`,
  margenes: `Margen EBITDA del 24,3 % en FY2027e: la guía da un margen operativo de ≈ 23 % con ≈ 88 M de devoluciones de aranceles (≈ 150 pb) y una amortización del 1,3 % [A23]. Desde FY2028e, 23,0 % (operativo ≈ 21,5 %, el subyacente de FY2027 sin devoluciones), por debajo del 24,5 % de FY2026 porque los aranceles se pagan todo el año y las promociones de EE. UU. siguen [A24]. Es el margen de una marca premium: el bruto subyacente de FY2027 (≈ 57 %) supera en más de diez puntos al de Nike [A24, B6]. No damos ninguna devolución de aranceles más allá de la cobrada hasta el 8-oct.`,
  inversion: `Capex del 2,5 % de las ventas en FY2027e (guía de julio de 145-155 M, con la implantación de sistemas en la nube; en el 1S27 solo 37 M) que baja al 2,0 %, por encima del 1,5-2,1 % de FY2024-FY2026 [A1, A22]. La amortización pasa del 1,3 % al 1,9 % de las ventas, por debajo del capex en todos los años. Circulante del 8,0 % de las ventas, entre el 7,7 % de FY2026 y el 8,2 % de FY2025, medido a 31 de marzo (en septiembre es mayor por la campaña de UGG) [A1, A22]. Tipo impositivo del 23 %, el de la guía [A23]. Los alquileres de las tiendas ya están en el EBITDA (US GAAP).`,
  wacc: `Tasa libre del 4,93 %, el Tesoro de EE. UU. a 10 años del 10-dic-2026 [D39]. Beta de 1,11, la ajustada (Blume) mensual a 5 años frente al S&P 500; la semanal a 2 años es 1,26 y la de Damodaran para calzado, corregida por caja, 1,00 [D45, D14]. Prima de mercado del 5,5 % y ninguna prima adicional: Deckers no tiene deuda, ni accionista de control, ni riesgo país relevante. Sin deuda, el WACC es el coste de los fondos propios: 11,04 %. Con la prima implícita del mercado de diciembre (4,62 %), el 10,06 % [D40].`,
  terminal: `Crecimiento a perpetuidad del 3,0 %: unos 2,5 puntos de inflación del dólar y algo de crecimiento real, por debajo de la tasa libre menos medio punto (4,43 %). El múltiplo de salida implícito es de 8,8 veces el EBITDA, por encima de los 6,3 de hoy, por debajo de la mediana de los comparables (10,3 veces) y algo por encima del mínimo de diez años de la propia Deckers antes de 2025 (8,6). El valor terminal es el 58 % del valor.`,
};

export const etapa2_justificacion = `No se usa. El ROIC supera de largo al WACC, pero el crecimiento de HOKA ya se ha frenado y el mercado de calzado deportivo crece en torno al 5 % [B15]: no hay base para alargar un crecimiento alto más allá de FY2034e.`;

export const dcf_lectura = `El DCF da 105,11 USD por acción, un 40,8 % por encima del precio de 74,63 USD, con un 58 % del valor en el terminal y 1.210 M de caja neta (9,0 USD por acción). Baja de los 109,57 USD de octubre por el menor crecimiento (4,7 % de media frente a 5,5 %); la tasa libre más baja (4,93 % frente a 5,24 %) compensa en parte. **El precio descuenta una Deckers que encoge.** El DCF inverso dice que, con nuestros márgenes, los 74,63 USD suponen unas ventas que caen un 3,1 % al año en FY2028e-FY2034e, frente al +4,7 % de nuestro caso base y al +5,2 % previsto para el mercado; o, con nuestro crecimiento, un margen EBITDA del 16,4 % en vez del 23,0 %, el de FY2017-FY2020, antes del despegue de HOKA. Comprar a este precio rinde un 14,8 % anual si se cumple el caso base, frente al WACC del 11,0 % y al 10,1 % que hoy pide el mercado. Con dos puntos menos de margen y dos menos de crecimiento, el valor sería de 87,96 USD, todavía un 18 % por encima del precio.`;

export const narrativas = {
  Bajista: `HOKA sigue el camino de HEYDUDE en Crocs o de Nike en FY2025: On y Asics le quitan el corredor, las promociones de EE. UU. no se limpian y la venta mayorista se para. UGG vuelve a su ciclo de moda, como en FY2017, cuando el margen EBITDA del grupo sin deterioros fue del 9,4 % [A12, A13]. Las ventas caen un 0,5 % en FY2028e y se quedan planas, y el margen EBITDA baja al 19 %.`,
  Base: `HOKA crece a un dígito medio-alto con el exterior y la venta mayorista, UGG a un dígito bajo y EE. UU. casi plano. Los aranceles quedan en torno al 12,5 % y el margen EBITDA en el 23 %. Ventas de 7.886 M en FY2034e.`,
  Alcista: `Se limpian las promociones en EE. UU., HOKA vuelve a crecer a doble dígito fuera de EE. UU. y gana cuota en running; UGG consolida las categorías fuera del invierno. El margen EBITDA sube al 24 %, el de FY2026.`,
};

export const escenarios_comentario = `La asimetría del valor intrínseco es amplia: el alcista vale 120,04 USD (+60,8 %) y el bajista 66,92 (−10,3 %), 5,90 veces. El bajista no es cosmético: deja las ventas planas siete años y el margen EBITDA en el 19 %, lo que ya le pasó a Deckers con UGG antes de FY2018 y a Crocs con HEYDUDE; pierde poco porque el precio ya descuenta ventas a la baja y la caja neta pone 9,0 USD por acción de suelo. Un bajista peor, con el margen de FY2017, llevaría la acción a unos 50 USD: es el bajista a 12 meses (50,58 USD, 8,5 veces un BPA de 5,95). El valor ponderado es de 98,55 USD (+32,1 %). Con la prima de riesgo que pide hoy el mercado, el bajista sube a 73,83 USD y el alcista a 135,64.`;

export const valoracion_comentario = `Pesos: DCF 55 %, escenarios 25 %, comparables 20 % y transacciones y suma de partes 0 %. El DCF manda porque el negocio es sencillo de proyectar: sin deuda, sin compras y con una caja que convierte más del 100 % del beneficio [A1]. Los escenarios pesan un 25 % porque el riesgo de marca (HOKA y UGG) es el que decide la inversión. Los comparables (115,11-115,25 USD) pesan un 20 % porque la muestra mezcla BPA ajustado y publicado y el crecimiento no explica sus múltiplos. Las transacciones (169,43 USD) no pesan: son marcas pequeñas con prima de control y Deckers no está en venta. Todos los métodos quedan por encima del precio salvo el bajista (66,92 USD) y la parte baja del EV/ventas. El valor intrínseco es de 105,48 USD (+41,3 %); con la prima implícita del mercado, 115,77 USD. La caja del puente es la de septiembre, estacionalmente baja (1.210 M frente a 1.907 M en marzo): el valor está más bien en el lado prudente.`;

export const sostenibilidad = {
  puente_ingresos: [
    { periodo: 'FY2027e', volumen_pct: 2.0, precio_pct: 2.4, otros_pct: 0.0, comentario: `Guía de +4,2-4,6 % [A23]. Precio y mezcla: venta a precio completo y más peso de HOKA, con el margen bruto subyacente +120 pb en el 2T27 [A24]. Volumen: unidades −0,9 % en el 2T27 con la salida de Koolaburra; HOKA y UGG en el exterior +9 % [A22].` },
    { periodo: 'FY2028e', volumen_pct: 3.0, precio_pct: 2.0, otros_pct: 0.0, comentario: `Por debajo del consenso (+5,7 %) [D37]. Volumen por el exterior y la venta mayorista de HOKA (distribución baja frente a sus rivales, según la dirección) [A24]; precio a la inflación.` },
    { periodo: 'FY2029e', volumen_pct: 3.5, precio_pct: 2.0, otros_pct: 0.0, comentario: `Por debajo del marco de mayo de 2026 («un dígito alto») [A5]: EE. UU. casi plano.` },
    { periodo: 'FY2030e', volumen_pct: 3.5, precio_pct: 2.0, otros_pct: 0.0, comentario: `En línea con el 5,2 % previsto para el calzado deportivo mundial [B15].` },
  ],
  mercado_final: null,
  veredicto: 'Sí',
  justificacion: `Sí. El 4,7 % anual del caso base no necesita capital (la reinversión neta es el 5 % del beneficio operativo después de impuestos) y queda muy por debajo de lo demostrado: un 13,2 % anual en FY2017-FY2026, sin compras, y un 4,4 % en el 1S27 con un consumidor débil [A1, A22]. El poder de precios está probado: el margen bruto pasó del 51,5 % de FY2019 al 57,7 % de FY2026 y en el 2T27 sube 120 pb sin contar las devoluciones de aranceles, porque la empresa se niega a entrar en promociones [A1, A24]. Las dos marcas tienen recorrido fuera de EE. UU. (exterior +9,0 % en el 2T27). El riesgo no es la capacidad sino la marca: si HOKA pierde el favor del corredor, es el escenario bajista. No se calcula cuota implícita porque la cuota publicada es solo la de HOKA en running.`,
};

export const catalizadores = {
  items: [
    { fecha: '28-ene-2027 (estimada)', evento: 'Resultados del 3T27 (oct-dic 2026), el trimestre de Navidad (35,8 % de las ventas del grupo en FY2026) [A6]', efecto: 'Guía de BPA de 3,52-3,60 USD con ≈ 0,24 USD de devoluciones; prueba de la demanda de UGG y de las promociones de HOKA en EE. UU. [A24]', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: 'Mayo de 2027', evento: 'Resultados de FY2027 y guía de FY2028; confirmación o retirada del marco FY2028-FY2030', efecto: 'Un crecimiento guiado del 5 % o más contradice las ventas a la baja que descuenta el precio', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '2S FY2027', evento: 'Recompras por ≈ 360 M hasta completar los 1.000 M de la guía', efecto: 'A 75 USD, ≈ 3,6 % del capital y del BPA', probabilidad: 'Alta', sentido: '+' },
    { fecha: '2027', evento: 'Resto de devoluciones de aranceles IEEPA (≈ 13 M en estudio) y demandas de consumidores sobre ellas', efecto: 'Importe pequeño; la duda es si las demandas obligan a devolver parte de los 87,9 M cobrados', probabilidad: 'Media', sentido: '+/−' },
    { fecha: '2026-2027', evento: 'Investigaciones de la sección 301 de la USTR para sustituir los aranceles anulados', efecto: 'Un arancel mayor que el 12,5 % supuesto en la guía restaría margen', probabilidad: 'Media', sentido: '−' },
    { fecha: 'Ene-2027', evento: 'Fin de la temporada de ventas por pérdidas fiscales en EE. UU.', efecto: 'Parte de la caída de diciembre no tiene causa propia', probabilidad: 'Media', sentido: '+' },
  ],
  confianza: 'Media',
};

export const riesgos = {
  items: [
    { riesgo: 'Frenazo estructural de HOKA frente a On, Asics y Nike en running', tipo: 'Competencia', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−36 % en el DCF (escenario bajista: 66,92 frente a 105,11 USD)', mitigante: 'Exterior y venta mayorista de HOKA al alza (+9 % en el 2T27); distribución aún baja frente a sus rivales [A22, A24]', senal: 'HOKA por debajo del +5 % en el 3T27 y el 4T27' },
    { riesgo: 'Promociones persistentes en el calzado deportivo de EE. UU.', tipo: 'Ciclo', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−4 % por cada punto de margen EBITDA (100,51 USD con −1 punto)', mitigante: 'La empresa no entra en descuentos; margen bruto subyacente +120 pb en el 2T27 [A24]', senal: 'Ventas comparables directas por debajo del −5 % otro trimestre (−6,4 % en el 2T27) [A22]' },
    { riesgo: 'UGG vuelve a su ciclo de moda (como en FY2017)', tipo: 'Marca', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−16 % (2 puntos menos de margen y de crecimiento: 87,96 USD)', mitigante: 'Diversificación en hombre, sandalias y zapatillas; UGG es el 50 % de las ventas [A1, A19]', senal: 'Ventas de UGG en el 3T27 por debajo del año anterior' },
    { riesgo: 'Aranceles de EE. UU. sobre Vietnam e Indonesia más altos o permanentes', tipo: 'Regulación', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−4 % por cada punto de margen EBITDA', mitigante: 'Precio y reparto de costes con los fabricantes [A1]', senal: 'Resolución de la sección 301 con tipos por encima del 15 %' },
    { riesgo: 'Recompras a precios altos que destruyen valor', tipo: 'Asignación de capital', probabilidad: 'Media', impacto: 'Bajo', efecto_valor: '637,5 M a 98,77 USD en el 1S27, un 32 % por encima del precio actual [A23]', mitigante: 'Al precio actual la recompra rinde un 10,5 % de flujo libre', senal: 'Recompras con deuda o por encima del valor intrínseco' },
    { riesgo: 'Demandas de consumidores sobre las devoluciones de aranceles', tipo: 'Legal', probabilidad: 'Baja', impacto: 'Bajo', efecto_valor: 'Hasta ≈ 0,5 USD por acción si hubiera que devolver lo cobrado', mitigante: 'La empresa dice que se defenderá [A22]', senal: 'Certificación de las demandas colectivas' },
    { riesgo: 'Divisa y consumo en Europa', tipo: 'Mercado', probabilidad: 'Media', impacto: 'Bajo', efecto_valor: '−2 % a −3 %', mitigante: 'Precio en moneda local y crecimiento del exterior', senal: 'Ventas internacionales por debajo del +5 %' },
  ],
  premortem: `Diciembre de 2029: la acción ha caído un 40 %, a unos 45 USD. La historia más probable empieza en el 3T27: HOKA crece solo un 1-2 % en Navidad, las promociones de EE. UU. no ceden y la dirección retira el marco de crecimiento a varios años en mayo de 2027. Los corredores, que llevaron a HOKA de 223 M a 2.587 M de ventas en siete años, se pasan a On y Asics, y Nike recupera las tiendas especializadas con su renovación de producto. En FY2028 HOKA cae en EE. UU. y la empresa acaba dando descuentos para limpiar inventario. Al mismo tiempo, el ciclo de UGG se gira tras seis años de crecimiento, como en FY2017, y el margen EBITDA baja del 23 % al 17 %. Deckers ha seguido recomprando a 90-100 USD y la caja ya no es colchón. El mercado la valora como a Lululemon, a 5-6 veces el EBITDA. Los indicadores que lo habrían anticipado: HOKA del +15,9 % al +6,8 % en cuatro trimestres, las ventas comparables directas a −6,4 % en el 2T27 y el recorte de la guía de ventas del 22-oct [A1, A22, A23].`,
  ia: { exposicion: 'Baja', sentido: 'Mixto', efecto_valor: '±2 %', comentario: `La IA no sustituye un producto físico de marca como unas zapatillas o unas botas. Toca los costes y la demanda por dos lados: en contra, los buscadores y asistentes con IA pueden restar tráfico directo a la web propia (la venta directa es el 41 % de las ventas y ya cae en EE. UU.) y dar ventaja a los grandes multimarca; a favor, la empresa invierte en sistemas en la nube y en datos de cliente (parte del capex de FY2027) que pueden mejorar inventario y promociones [A1, A22]. Señal a vigilar: ventas comparables de la venta directa por debajo del −5 % varios trimestres sin causa de consumo.` },
  confianza: 'Media',
};

export const preguntas = {
  items: [
    { tema: 'Marco a varios años', pregunta: '¿Sigue en pie el crecimiento de ventas de un dígito alto para FY2028-FY2030 o lo revisarán en mayo de 2027?', por_que: 'La dirección no lo confirmó el 22-oct («la visión sigue en gran parte intacta») y el precio descuenta ventas a la baja [A24].' },
    { tema: 'HOKA en EE. UU.', pregunta: '¿Cuánto cayó la venta directa de HOKA en EE. UU. en el 2T27 y qué parte de la mejora mayorista es reposición frente a venta al consumidor?', por_que: 'La venta directa de HOKA solo crece un 4 % y la del grupo cae un 6,4 % en comparables [A22, A24].' },
    { tema: 'Navidad de UGG', pregunta: '¿Qué hipótesis de venta al consumidor y de nivel de inventario en los mayoristas hay en la guía del 3T27?', por_que: 'La dirección no las dio y el 3T es más de un tercio de las ventas del año [A6, A24].' },
    { tema: 'Aranceles', pregunta: '¿Qué parte de los 87,9 M cobrados reclaman las demandas de consumidores y cuánto se ha compartido con los fabricantes?', por_que: 'Son ≈ 0,52 USD por acción del BPA de FY2027 [A22, A23].' },
    { tema: 'Recompras', pregunta: '¿Por qué no acelerar las recompras a 75 USD si se pagaron 98,77 USD de media en el 1S27 y la autorización es de 4.400 M?', por_que: 'Al precio actual el flujo libre rinde un 10,5 %; la caja ociosa rinde menos que el WACC [A23].' },
    { tema: 'Margen', pregunta: '¿Cuánto de los 120 pb de mejora del margen bruto subyacente del 2T27 es mezcla y cuánto precio completo, y aguanta en el 2S?', por_que: 'Un punto de margen EBITDA vale unos 4,6 USD por acción en nuestro DCF.' },
    { tema: 'Gobierno', pregunta: '¿Por qué el variable a largo plazo no mide rentabilidad (ROIC o flujo libre)?', por_que: 'La remuneración premia crecimiento y beneficio por acción, que las recompras inflan [C1].' },
  ],
  confianza: 'Media',
};

export const j12 = {
  Bajista: 'Ventas −0,5 % en FY2028e y planas en FY2029e, margen EBITDA del 19 % (−4 puntos): EBIT de 989 M y beneficio de 796 M con 133,92 M de acciones, sin recompras. Es el ciclo de UGG de FY2017 con HOKA parada.',
  Base: 'Ventas +5,0 % y +5,5 % (6.329 M en FY2029e), margen EBITDA del 23,0 % y amortización del 1,6 %: EBIT de 1.354 M, 45 M de ingresos financieros, tipo del 23 % y beneficio de 1.077 M sobre 133,92 M de acciones, sin recompras futuras.',
  Alcista: 'Ventas +7,0 % y +7,5 % (6.571 M) y margen EBITDA del 24 %: EBIT de 1.472 M y beneficio de 1.168 M. HOKA vuelve a crecer a doble dígito fuera de EE. UU. y se limpian las promociones.',
};

export const diferencia_consenso = `Nuestro BPA de FY2028e (7,67 USD) queda un 5,4 % por debajo del consenso (8,11 USD, 23 analistas) [D37]. La diferencia no está en el negocio (ventas −0,4 % y EBITDA casi igual) sino en las acciones: el consenso cuenta las recompras previstas (1.000 M en FY2027 y otro tanto después), y nosotros las acciones de hoy sin recompras futuras. No hay consenso gratuito de FY2029e. Nuestro precio base (86,14 USD) queda un 10,6 % por debajo del objetivo medio de los analistas (96,33 USD): aplican ≈ 11,9 veces su BPA de FY2028e, frente a nuestros 10,7 veces sobre FY2029e. Con las recompras de la guía (≈ 360 M en el 2S27), nuestro BPA subiría ≈ 3,6 %.`;

export const objetivo_comentario = `Valor intrínseco de 105,48 USD (+41,3 %) frente a un objetivo a 12 meses de 85,14 USD (+14,1 %; base 86,14, +15,4 %). La distancia, de un 24 %, viene del múltiplo: la regla común solo deja subir el PER de hoy (9,7 veces nuestro BPA de FY2028e) un 10 % hacia su mediana adelantada de 5 años (15,4 veces). Para cerrarla hace falta que el mercado vuelva a pagar crecimiento: un 3T27 con HOKA acelerando o una guía de FY2028 de al menos un 5 %. La tesis del valor intrínseco es a más de un año.`;
