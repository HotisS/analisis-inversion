// Textos del analista (Auto Trader, corte 2026-12-11). Parte de los textos del 13-nov (base-13nov/textos.mjs) y sustituye lo que cambia
// con el precio, el mercado y las noticias del 13-nov al 11-dic. Citas: [A16] = fuente 16 de A.json; [D39] = fuente 39 de D.json.
// Las cifras del motor se copian tal cual del último cálculo.
import * as B from './base-13nov/textos.mjs';

export const resumen = B.resumen;
export const etapa2_justificacion = B.etapa2_justificacion;
export const sostenibilidad_veredicto = B.sostenibilidad_veredicto;
export const sostenibilidad_justificacion = B.sostenibilidad_justificacion;
export const fuentes = [];
export const huecos = [
  { seccion: 'financieros', campo: 'XBRL del regulador rehecho el 11-dic', tipo: 'Complemento', intentos: '1) cuentas.mjs --esef «Autotrader»: HTTP 429 de filings.xbrl.org; 2) cuentas.mjs con el LEI 213800QLK9BZILB1DI86, dos veces con 2 y 4 minutos de espera: HTTP 429; 3) se usa el XBRL descargado el 13-nov (FY2021-FY2026), que es el mismo: no hay cuentas anuales nuevas hasta mayo de 2027', decision: 'Calculado y marcado como estimación' },
];

export const limitaciones = `Se valora la acción ordinaria de la Bolsa de Londres (AUTO), que cotiza en peniques; precio y valores por acción se dan en libras (571,8 p = 5,718 GBP, cierre del jueves 10-dic-2026: la sesión del 11-dic no había cerrado al hacer el análisis) [D36]. El ejercicio cierra el 31 de marzo y se nombra por el año en que termina (FY2026 = abr-25 a mar-26; FY2027 = abr-26 a mar-27). No hay resultados nuevos desde el informe del 13-nov: el último periodo publicado es el 1S FY2027 (5-nov-2026) y el siguiente, FY2027 (27-may-2027) [A16]. Las acciones (757,3 M diluidas) son las del 4-dic-2026; el puente es del 30-sep-2026 y resta en otros ajustes las recompras de octubre a diciembre (≈69,8 M con el timbre) [D37, D38, D29]. Las cuentas FY2021-FY2026 son las cotejadas con el XBRL del regulador el 13-nov; el 11-dic el repositorio ESEF devolvía HTTP 429 y no se pudo volver a descargar (no hay cuentas anuales nuevas). La cuenta se presenta por naturaleza; el EBITDA excluye el resultado de Dealer Auction (49 %), que se valora en el puente a valor contable [A2, D29]. Desde el 1S FY2027 la empresa reporta un único segmento [A16]. Los últimos doce meses (a sep-26) son FY2026 − 1S26 + 1S27 [A16]. El consenso de FY2027e-FY2028e es el que compila la propia empresa (17 analistas, 24-nov), contrastado con Yahoo (11-dic); el de FY2029e es el de MarketScreener, que sigue sirviendo la página del 21-sep [D39, D40, D10]. Los comparables son todos de Yahoo al cierre del 10-dic; su EV/EBITDA de los próximos 12 meses es estimación propia a margen constante [D41]. Auto Trader publica semestres, no trimestres.`;

export const controles_explicados = [
  { control: 'Regresión múltiplo-crecimiento explicativa', explicacion: 'Con siete clasificados de cuatro países y crecimientos poco comparables (REA con un perímetro de ventas distinto entre los últimos 12 meses y el consenso), el crecimiento no explica el múltiplo (R² = 0,00); no se usa el valor de la regresión, solo las medianas.' },
  { control: 'Comparables estables al quitar una empresa', explicacion: 'La mediana del EV/EBITDA de los próximos 12 meses va de 11,3 a 14,4 veces según qué comparable se quite, porque el grupo mezcla portales de margen alto (Rightmove, Scout24, REA, CAR) con los estadounidenses y Hemnet, mucho más baratos. Por eso los comparables pesan solo un 25 % y el objetivo a 12 meses usa la historia propia del PER, no la mediana de los comparables.' },
  { control: 'Compra robusta', explicacion: 'Es cierto: la v2 da 11,7 % (Mantener). La recomendación Comprar es la de la regla vigente (v3) con convicción baja; para la cartera la compra es de nivel B (la v2 y el BPA −10 % aguantan Mantener), no de nivel A, y así se dice en la síntesis y en «qué cambiaría la decisión».' },
];

const rentabilidad = {
  comentario: B.secciones.rentabilidad.comentario.replace('41,4 puntos por encima del WACC del 9,5 %', '41,5 puntos por encima del WACC del 9,44 %'),
  confianza: 'Alta',
};

const comparables = {
  comentario: `Auto Trader cotiza a 11,5 veces el EBITDA de los últimos 12 meses y 10,7 veces el de los próximos, con descuento sobre la mediana de sus comparables (14,4 y 13,1 veces) pese a tener el margen más alto del grupo junto con Rightmove (66,2 % frente a 66,9 %) [D41]. Su PER de los próximos 12 meses (13,9 veces) queda por debajo de la mediana del grupo (16,6 veces), y las medianas de EV/EBITDA y PER dan 7,10 y 6,83 GBP por acción. **El descuento frente a Rightmove (16,6 veces el BPA) se explica por el crecimiento**: el consenso da a Rightmove un 6,6 % de ventas en los próximos 12 meses y a Auto Trader un 5,0 %, tras un semestre plano. Los tres más baratos (Cars.com, 5,4 veces; Hemnet, 10,2, tras caer un tercio desde noviembre por los recortes de su BPA; y CarGurus, 10,7) tienen márgenes de la mitad o menos o pierden volumen; los australianos (REA, CAR Group) cotizan con prima por crecer en mercados con más inflación de precios. La muestra es frágil (la mediana del EV/EBITDA va de 11,3 a 14,4 veces según qué empresa se quite): usaríamos el PER con un descuento de 2-3 veces sobre Rightmove mientras el crecimiento no vuelva.`,
  confianza: 'Media',
};

export const secciones = { rentabilidad, comparables };

export const dcf_justificacion = {
  ...B.dcf_justificacion,
  crecimiento: B.dcf_justificacion.crecimiento.replace('El consenso de Yahoo da +1,8 % (635,8 M) [D11].', 'El consenso que compila la empresa (24-nov, 17 analistas) da 636,1 M (+1,9 %), 610,5 M sin venta de vehículos (+2,7 %), y +4,8 % en FY2028e [D39].'),
  wacc: `Tasa libre del 5,09 %, el gilt a 10 años del Banco de Inglaterra del 9-dic-2026, último dato publicado (5,19 % el 10-nov) [D42]. Beta de 0,89: la mensual a 5 años frente al FTSE 100 (0,83), ajustada por Blume; la semanal a 5 años es 0,87 y la de 2 años 0,65 [D36]. Prima de mercado del 5,5 % y sin prima adicional: vende en el Reino Unido y cotiza en el FTSE 100. Coste de la deuda del 5,4 % (intereses del acuerdo sénior del 1S27 sobre la deuda media dispuesta) y un 9,1 % de deuda a valor de mercado (deuda neta ajustada de 433 M) [A16]. WACC del 9,44 % (9,47 % el 13-nov: la tasa libre baja 10 puntos básicos y la beta sube de 0,87 a 0,89). Con la prima implícita del mercado de diciembre (4,62 %), el WACC baja al 8,73 % [D43].`,
  terminal: `Crecimiento a perpetuidad del 3,0 %: inflación británica esperada de algo más del 2,5 % y casi nada real, por debajo de la tasa libre menos medio punto (4,59 %). El múltiplo de salida implícito es de 11,6 veces el EBITDA, por debajo de la media de la propia Auto Trader en la década (17,1 veces) y de la mediana de los comparables (14,4 veces hoy) [D41].`,
};

export const dcf_lectura = `El DCF da 6,48 GBP por acción, un 13,3 % por encima del precio de 5,718 GBP, con un 64 % del valor en el terminal. **El precio descuenta que Auto Trader crece la mitad que en nuestro caso base.** El DCF inverso dice que el precio de hoy supone ingresos del 2,1 % anual de FY2028e a FY2034e (nuestro base, 4,2 %), o un margen EBITDA del 59,8 % en vez del 67 %, o una rentabilidad anual del 10,3 % frente a un WACC del 9,44 %. Para un negocio que ha subido el ARPR un 3-5 % al año por precio durante una década, un 2 % es exigir poco, aunque ya no es una apuesta por el estancamiento como en octubre (a 5,12 GBP el precio pedía +0,2 %). Desde el 13-nov no ha cambiado el negocio (no hay datos nuevos) y el precio apenas (+1,0 %): el valor sube de 6,44 a 6,48 GBP por el gilt más bajo. La sensibilidad es alta: con un WACC del 9,9 % y un crecimiento terminal del 2,5 %, el valor baja a 5,70 GBP, casi el precio de hoy. Con la prima implícita del mercado (WACC del 8,73 %), el DCF sube a 7,34 GBP.`;

export const narrativas = B.narrativas;

export const escenarios_comentario = `La asimetría del DCF es desfavorable: el alcista vale 7,40 GBP (+29,4 %) y el bajista 3,75 (−34,4 %), una asimetría de 0,85 veces, porque FY2027e queda fijo con la guía y eso recorta el recorrido del alcista. El bajista no es cosmético: deja los ingresos planos durante ocho años y el margen en el 61 %, lo que ya le ha pasado a portales que perdieron el liderazgo (Hemnet, Cars.com) [D18, D19], y la llegada de Amazon Autos a principios de 2027 lo hace más concreto [D45]. Con la prima implícita del mercado la asimetría es de 1,69 veces (8,39 frente a 4,14 GBP). A 12 meses, con la regla de múltiplos, el reparto es mejor (4,53 / 6,92 / 9,85 GBP), porque el PER de hoy (13,8 veces) ya está cerca del mínimo de su historia.`;

export const valoracion_comentario = `Pesos: DCF 50 %, comparables 25 %, escenarios 20 %, transacciones 5 % y suma de partes 0 %. El DCF manda porque el negocio es estable, casi no necesita capital y su caja es predecible (conversión del 99 % en FY2026). Los comparables pesan un 25 %: son portales con márgenes y crecimientos distintos, el crecimiento no explica sus múltiplos (R² de 0,00) y la mediana cambia mucho al quitar uno. Las transacciones (13,34 GBP) se pagaron a 25-26,5 veces el EBITDA con tipos bajos y con prima de control: solo un 5 %. La dispersión es amplia: escenarios ponderados 5,98, DCF 6,48, comparables 6,83-7,10 y transacciones 13,34 GBP; la síntesis da 6,84 GBP (+19,6 %). Todos los métodos salvo el ponderado de escenarios quedan por encima del precio.`;

export const catalizadores = {
  items: [
    { fecha: 'Diciembre de 2026 - marzo de 2027', evento: 'Recompras de los ≈161 M que quedan de los c. 500 M de FY2027', efecto: 'A 5,72 GBP retiran ≈3,7 % del capital en cuatro meses; el ritmo desde noviembre (≈8,5 M a la semana) es menor que el necesario (≈10 M)', probabilidad: 'Alta', sentido: '+' },
    { fecha: 'Principios de 2027', evento: 'Lanzamiento de Amazon Autos en el Reino Unido (Hyundai y Vertu Motors como primeros socios)', efecto: 'Prueba del riesgo de competencia y desintermediación que recoge el bajista; las tarifas y el número de concesionarios que se apunten dirán su alcance', probabilidad: 'Alta', sentido: '−' },
    { fecha: 'Invierno 2026-27', evento: 'Actualización de la investigación de la CMA sobre las reseñas en línea', efecto: 'Riesgo de sanción o de cambios en el producto; sin importe estimado ni provisión', probabilidad: 'Media', sentido: '−' },
    { fecha: '1-abr-2027', evento: 'Evento anual de precios y paquetes de FY2028', efecto: 'Fija la palanca de precio del ARPR (+117 GBP en el de 2026; el consenso espera un ARPR +5,4 % en FY2028); una subida por debajo de la inflación confirmaría la pérdida de poder de precios', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '27-may-2027', evento: 'Resultados de FY2027 y guía de FY2028', efecto: 'Prueba la aceleración del segundo semestre prometida el 5-nov y la recuperación de forecourts', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: 'Mayo de 2027', evento: 'Política de retorno de FY2028 (recompras)', efecto: 'Una recompra de ≈400-500 M como la de FY2027 subiría el BPA de FY2029e un ≈6 % neto de intereses', probabilidad: 'Media', sentido: '+' },
  ],
  confianza: 'Media',
};

export const riesgos = {
  ...B.riesgos,
  items: B.riesgos.items.map((r) => {
    if (/^Desintermediación/.test(r.riesgo)) return { ...r, efecto_valor: 'Bajista: 3,75 GBP, −42 % sobre el valor del DCF (6,48)' };
    if (/^Pérdida de concesionarios/.test(r.riesgo)) return { ...r, efecto_valor: 'Un BPA un 10 % peor deja la rentabilidad a 12 meses en el 10,9 % (prueba de robustez)' };
    if (/^Entrada de Amazon/.test(r.riesgo)) return { ...r, probabilidad: 'Alta', efecto_valor: 'Parte del bajista (3,75 GBP); el día del anuncio la acción cayó un 3,3 %', mitigante: 'Más del 75 % de los minutos en portales de coches y 12 veces el tiempo del segundo [A16]; Amazon empieza solo con concesionarios oficiales elegidos y sin tarifas públicas [D45, D46]', senal: 'Confirmado el 25-nov-2026 para principios de 2027 [D45]: vigilar cuántos grupos de concesionarios se apuntan y si los forecourts de Auto Trader bajan de 13.700' };
    if (/^Deuda para recomprar/.test(r.riesgo)) return { ...r, efecto_valor: 'Deuda neta ajustada de 433 M (1,1 veces el EBITDA); las recompras de FY2026 se hicieron a 630 p de media' };
    if (/^Tipos/.test(r.riesgo)) return { ...r, riesgo: 'Tipos: el gilt a 10 años en el 5,09 %', efecto_valor: 'WACC del 9,9 % con un terminal del 2,5 %: el DCF baja a 5,70 GBP (−12 %)', mitigante: 'Deuda neta ajustada de 1,1 veces el EBITDA' };
    return r;
  }),
  ia: {
    ...B.riesgos.ia,
    efecto_valor: 'Amenaza: −42 % si se cumple el bajista (3,75 GBP frente a 6,48); oportunidad: +14 % si se cumple el alcista (7,40)',
    comentario: B.riesgos.ia.comentario.replace('Amazon Autos sería la vía física de esa desintermediación [B1].', 'Amazon Autos, confirmado para principios de 2027, sería la vía física de esa desintermediación [B1, D45]. En una encuesta de la propia empresa (dic-2026), el 56 % de los compradores ya usa IA, pero el 81 % de ellos sigue pasando por los portales [B24].'),
  },
  premortem: B.riesgos.premortem.replace('Noviembre de 2029', 'Diciembre de 2029').replace('a unos 3,40 GBP', 'a unos 3,45 GBP').replace('En 2027-2028 los asistentes de IA', 'Amazon Autos, que llega a principios de 2027, no gana cuota pero da a los grandes grupos un argumento para negociar; en 2027-2028 los asistentes de IA'),
};

export const preguntas = {
  ...B.preguntas,
  items: [
    { tema: 'Amazon Autos', pregunta: '¿Cuántos de sus clientes (forecourts y grupos) se han apuntado a Amazon Autos y cambia eso la negociación del evento de precios de abril de 2027?', por_que: 'Es la competencia nueva con fecha; el bajista depende de que se quede con parte de la búsqueda.' },
    ...B.preguntas.items.map((q) => (q.tema === 'Recompras' ? { ...q, pregunta: '¿Completará los c. 500 M de FY2027 (quedan ≈161 M al ritmo de ≈8,5 M a la semana) y mantendrá ≈500 M en FY2028 con qué apalancamiento máximo?' } : q)),
  ].slice(0, 8),
};

export const objetivo_12m = {
  ...B.objetivo_12m,
  diferencia_consenso: 'Nuestro BPA de FY2028e (0,4139) queda un 3,3 % por debajo del consenso que compila la empresa (0,428, 24-nov) y el de FY2029e (0,4553) un 6,5 % por debajo del de MarketScreener (0,4871, de septiembre). Casi toda la diferencia son las acciones: el consenso supone recompras de ≈400-500 M al año también en FY2028-FY2029 (≈669 M de acciones en FY2029e); nosotros solo contamos la recompra anunciada para FY2027 (729,2 M). Nuestro beneficio neto de FY2029e (332,0 M) es parecido al suyo (325,7 M). Nuestro precio base (6,92 GBP) queda un 15,3 % por encima del objetivo medio de los analistas (6,00 GBP), que está entre nuestro bajista y nuestro base: aplicamos un PER de 15,2 veces frente a las ≈13-14 veces implícitas en sus objetivos.',
  media: 7.10,
  comentario: `Valor intrínseco de 6,84 GBP (+19,6 %) frente a un objetivo a 12 meses ponderado de 6,91 GBP (+22,9 % con el dividendo; base +23,1 %): los dos casi coinciden. El objetivo sale de nuestro BPA de FY2029e (0,4553, +10 % sobre FY2028e por la recompra ya anunciada y los menores intereses) por un PER de 15,2 veces, el de hoy (13,8) con el tope de ×1,1, muy por debajo de su mediana de cinco años (22,0). La mitad de la rentabilidad es el crecimiento del BPA y la otra mitad el tope del múltiplo: para cerrarla hace falta que el mercado pague un 10 % más por el beneficio, y los catalizadores con fecha son el evento de precios de abril y la aceleración del segundo semestre (27-may-2027). Si no llegan, la rentabilidad cae hacia la de la v2 (11,7 %).`,
};
