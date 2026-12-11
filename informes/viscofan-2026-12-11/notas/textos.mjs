// Textos del analista (Viscofan, corte 2026-12-11). Cifras de calc tal cual tras el cálculo del 11-dic.
export const limitaciones = `Línea cotizada única (Bolsa de Madrid, VIS). Precio: cierre del 10-dic-2026 (52,90 €), la sesión del 11-dic no había cerrado al hacer el informe [D3]. El precio cotiza ya sin el dividendo a cuenta de 1,434 € (fecha ex 25-nov) [D29][D34]. Acciones: 45,8 M, estimación propia tras la segunda ejecución del dividendo flexible (44,97 M antes de la ejecución, según Yahoo, más ≈ 0,83 M de acciones nuevas si el 70 % elige acciones, como en junio); Viscofan no había publicado el resultado de la elección al cierre del 10-dic [D35][D31]. El puente es a 30-sep-2026 y resta además 36,7 M de caja que sale después (efectivo del dividendo de diciembre y recompras del 4T, estimación propia) y 133 M por la compra de Haiaos, firmada y pendiente de cierre en el 1T27 [D25][D26]. Viscofan presenta la cuenta por naturaleza: el margen bruto y los días de inventario y de pago se calculan sobre consumos. Reporta un único segmento (NIIF 8): la tabla de divisiones usa la división anterior a 2026 (2022-2025) y las cuatro divisiones nuevas solo tienen datos de 1S26 y 9M26 [B3]. El informe de 9M26 no trae estado de flujos: el flujo libre de los últimos 12 meses es a junio [A12]. No hay trimestre nuevo desde el informe del 23-oct: cuentas, trimestres, balance y gobierno son los de entonces, comprobados contra el XBRL del ESEF y la nota de 9M26 [A12][C1]. Las operaciones de directivos y las posiciones cortas son las de octubre: el registro de la CNMV no se pudo leer en diciembre [C1][D12]. Comparables de otros sectores (ingredientes y envases), rehechos con Yahoo y al tipo del BCE del 10-dic [D35][D36].`;

export const controles_explicados = [
  { control: 'Tipo impositivo efectivo razonable (2025)', explicacion: 'El 10,1 % de 2025 se debe a 18,0 M de activación de bases imponibles negativas en EE. UU.; sin ella habría sido del 20,3 %. No se proyecta: el DCF usa el 21 % en 2026 (20,2 % en 9M26) y sube al 23 %.' },
  { control: 'Regresión múltiplo-crecimiento', explicacion: 'Los comparables son de ingredientes y envases, sin competidores puros cotizados: el crecimiento apenas explica el múltiplo y no se usa la regresión.' },
];

export const parches = [];

export const dcf_lectura = `El DCF da 66,01 € por acción, un 24,8 % sobre el precio de 52,90 €, con un WACC del 7,25 % y un 77 % del valor en el terminal. Frente al 23-oct (63,72 €) suben tres cosas y baja una: el Bund pasa del 3,44 % al 3,24 % [D6], Haiaos añade ventas y margen desde el 2T27, y el precio ya no lleva el dividendo de 1,434 €; a cambio, el puente resta 133 M por Haiaos y 36,7 M de caja que sale tras septiembre [D25][D29]. El DCF inverso dice que a 52,90 € el mercado descuenta un crecimiento del −4,8 % anual en 2027-2032 con nuestros márgenes (nosotros, +5,3 %), o un margen del 21,7 % con nuestro crecimiento (nosotros, 24,3 %), o una rentabilidad exigida del 8,3 % frente a un WACC del 7,25 %. Es una exigencia baja: el margen de 2020-2025 nunca bajó del 21,9 %. El valor depende sobre todo de que el margen vuelva al 23,5-24 %; con la compra de Haiaos, el 0,3 puntos que sumamos al margen pesa poco.`;

export const narrativas = {
  Bajista: 'Se repite 2022-2023: energía, pieles y divisa comprimen el margen 2 puntos durante años y un competidor reestructurado (Viskase) vuelve a competir en precio en EE. UU.; Haiaos no llega al 80 % o se integra mal, y el crecimiento orgánico queda en el 3,5 % anual.',
  Base: 'Las subidas de precio de 2026 recuperan el margen al 23,8 % en 2028 (con Haiaos) y al 24,3 % en 2030; volumen al ritmo del mercado, Haiaos desde el 2T27 y Beat\'30 ejecutado a tiempo.',
  Alcista: 'Beat\'30 se cumple casi entero: nueva capacidad de colágeno y celulósica, ahorros en Chequia y Nueva Jersey, Haiaos como base en China y margen del 25 %.',
};

export const escenarios_comentario = `La asimetría es favorable: el alcista vale 73,11 € (+38,2 %) y el bajista 44,92 € (−15,1 %), con el base en 66,01 € (+24,8 %); asimetría de 2,53 veces. El bajista no es teórico: es lo que pasó en 2022-2023 y lo que la guía rebajada sugiere para 2026 si las coberturas de energía y el dólar no ayudan en el 4T. A 12 meses la asimetría es parecida: 42,59 € en el bajista (−15,2 %) frente a 81,14 € en el alcista.`;

export const valoracion_comentario = `Pesos: DCF 40 %, escenarios 30 %, comparables 20 % y transacciones 10 %. El valor intrínseco es de 60,94 € (+15,2 %). El DCF pesa más porque Viscofan es un negocio estable con caja predecible y una guía a cinco años; los escenarios recogen el riesgo de margen, el que se ha materializado este año; los comparables (51,74 €) son imperfectos: ingredientes y envases con peor ROIC y la mediana de PER ha bajado a 13,4 veces [D35]. Las transacciones (54,31 €) suman ahora la de Haiaos a 8,1 veces EBITDA [D25]. La recomendación la decide el objetivo a 12 meses por PER (regla v3): +23,0 % ponderado y +24,7 % en el caso base, con el valor intrínseco por encima del precio: Comprar. La historia al cierre (v2, control) da +16,4 % y +14,0 %; un BPA un 10 % menor la deja en +11,1 % y +12,6 %: no es compra robusta.`;

export const diferencia_consenso = 'Nuestro BPA de 2028e (4,03 €) queda un 0,7 % por debajo del consenso (4,06 €), pero por razones distintas: nosotros sumamos Haiaos desde el 2T27 (≈ +0,14 € por acción) y el consenso no; sin Haiaos, nuestro BPA sería de unos 3,89 €, un 4 % por debajo, por unas ventas orgánicas más bajas (1.447 M frente a 1.489 M en 2028), con un margen parecido (23,5 % frente al 23,4 %), y por las 45,8 M de acciones. Nuestro precio base a 12 meses (63,67 €) queda un 5,9 % por debajo del objetivo medio de los analistas (67,68 €) y dentro de su rango (56,50-75,00 €) [D4][D35].';

export const objetivo12m_comentario = 'El objetivo a 12 meses ponderado (62,77 €; base 63,67 €) y el valor intrínseco (60,94 €) están cerca: las dos vías dicen que la acción vale un 15-20 % más que el precio. La rentabilidad viene de un PER de 15,8 veces (por debajo de su mediana adelantada de 17,3) sobre un BPA que vuelve a crecer en 2027-2028 con el margen y Haiaos, más un dividendo del 4,3 %. Para cerrar la distancia hace falta que el 4T26 confirme la guía (EBITDA de 82-87 M en el trimestre) y que 2027 recupere el margen del 23 %; el catalizador con fecha son los resultados anuales de finales de febrero de 2027. Con la historia al cierre (v2) la rentabilidad es del +16,4 %, todavía por encima del 15 %.';

export const catalizadores = {
  items: [
    { fecha: '21/23-dic-2026', evento: 'Pago en efectivo del dividendo a cuenta (1,434 €) y entrada en bolsa de las acciones nuevas, con amortización de la misma cantidad de autocartera', efecto: 'Fija el número de acciones (estimamos 45,8 M en circulación); sin dilución del capital (46,0 M)', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: 'Feb-2027', evento: 'Resultados de 2026 y guía de 2027', efecto: 'Prueba de si el 4T alcanza los 82-87 M de EBITDA que pide la guía; segundo año de Beat\'30', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '1T-2027', evento: 'Cierre de la compra de Haiaos (hasta el 85 %; 133 M de valor empresa del 100 %)', efecto: 'Suma ≈ 4,6 % a las ventas y ≈ 5,7 % al EBITDA; requiere alcanzar el 80 % del capital', probabilidad: 'Alta', sentido: '+' },
    { fecha: '2027', evento: 'Subidas de precio de mayo-junio de 2026 a año completo', efecto: 'Margen EBITDA hacia el 23 %', probabilidad: 'Media', sentido: '+' },
    { fecha: '2028', evento: 'Planta de České Budějovice en marcha', efecto: 'Capacidad y ahorros de coste', probabilidad: 'Media', sentido: '+' },
    { fecha: '2026-2027', evento: 'Cortos (3,1 % del capital en octubre) y salida del STOXX Europe 600', efecto: 'Presión técnica; una recompra de cortos tras un buen 4T empujaría al alza', probabilidad: 'Media', sentido: '+/−' },
  ],
  confianza: 'Media',
};

export const riesgos = {
  items: [
    { riesgo: 'El margen no se recupera (energía, pieles, divisa)', tipo: 'Negocio', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−15 % a 12 meses (bajista: 42,59 €)', mitigante: 'Subidas de precio ya aplicadas; margen bruto del 3T26 +0,3 puntos', senal: 'Margen EBITDA trimestral por debajo del 21 % dos trimestres' },
    { riesgo: 'Guía de 2026 incumplida por segundo año (el 4T necesita +15-22 % de EBITDA)', tipo: 'Gestión', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−5 a −10 %', mitigante: 'El dólar ya suma en el 3T', senal: 'EBITDA de 2026 por debajo de 290 M' },
    { riesgo: 'Haiaos: no se alcanza el 80 % del capital o la integración en China sale mal (precios locales del colágeno, calidad, control)', tipo: 'Corporativo', probabilidad: 'Baja', impacto: 'Medio', efecto_valor: '−3 a −4 % (≈ 0,14 € de BPA de 2028 y su múltiplo)', mitigante: 'Contrato firmado con el 58,94 %; precio por debajo del múltiplo de Viscofan; asesores y due diligence de EY', senal: 'Retraso del cierre más allá del 1T27 o margen de Haiaos por debajo del 25 %' },
    { riesgo: 'Competencia en precio en EE. UU. (Viskase reestructurada o vendida)', tipo: 'Mercado', probabilidad: 'Baja', impacto: 'Alto', efecto_valor: '−10 %', mitigante: 'Viskase pierde volumen por capacidad', senal: 'Precios a la baja en celulósica en EE. UU.' },
    { riesgo: 'Danville (EE. UU.): riesgo medioambiental y reputacional tras el informe de Hunterbrook', tipo: 'ESG', probabilidad: 'Baja', impacto: 'Medio', efecto_valor: '−5 %', mitigante: 'No consta demanda; solo una sanción laboral de OSHA en 2024', senal: 'Actuación de la EPA o demandas' },
    { riesgo: 'Circulante creciente (50,5 % de las ventas)', tipo: 'Financiero', probabilidad: 'Media', impacto: 'Bajo', efecto_valor: '−2 a −3 %', mitigante: 'Objetivo retributivo de reducción de existencias', senal: 'Existencias por encima de 450 M' },
  ],
  premortem: 'Diciembre de 2029: la acción vale 32 €. El gas siguió caro en 2027, las pieles subieron y el dólar volvió a caer; Viscofan subió precios tarde y el margen se quedó en el 21 %. Haiaos cerró, pero los fabricantes chinos bajaron precios y su margen cayó del 29 % al 18 %, con un deterioro del fondo de comercio. La guía se rebajó por tercer octubre seguido y el PER bajó a 12 veces, el mínimo de la década; los fondos que salieron con la baja del STOXX Europe 600 no volvieron. La señal que lo habría anticipado: un margen bruto trimestral por debajo del 65 % dos trimestres seguidos y una guía de 2027 sin recuperación de margen en febrero.',
  ia: { exposicion: 'Baja', sentido: 'Neutral', efecto_valor: '0 a +2 %', comentario: 'Viscofan fabrica envolturas físicas para embutidos: la IA no sustituye el producto ni cambia la demanda de carne procesada. Puede ayudar en costes (control de procesos en plantas de extrusión, mantenimiento predictivo, planificación de la producción), que pesan sobre el margen, pero no hay cifras públicas de ahorro. Tampoco hay un riesgo de competencia nuevo por IA: las barreras son la tecnología de proceso, la escala y la homologación con los clientes. Señal a vigilar: que la dirección cuantifique ahorros de automatización dentro de los de Beat\'30.' },
  confianza: 'Media',
};

export const preguntas = {
  items: [
    { tema: 'Guía', pregunta: '¿Cómo se llega a 82-87 M de EBITDA en el 4T26 con más de 5 M de coste de coberturas?', por_que: 'Es un 15-22 % más que el 4T25 tras un 3T plano [A12].' },
    { tema: 'Haiaos', pregunta: '¿Qué margen y qué crecimiento espera de Haiaos en 2027-2028, y qué deuda neta trae al cierre?', por_que: 'El precio final se ajusta por deuda neta y circulante; Haiaos gana un 28,7 % de margen EBITDA, muy por encima del grupo [D25].' },
    { tema: 'Precio', pregunta: '¿Cuánto suman las subidas de precio de mayo-junio y cuánto falta por repercutir de la energía?', por_que: 'Decide la vuelta del margen al 23-24 % [A12].' },
    { tema: 'Dividendo flexible', pregunta: '¿Qué porcentaje eligió efectivo en diciembre y cuántas acciones quedan en autocartera tras la amortización?', por_que: 'Fija el número de acciones del BPA (estimamos 45,8 M) [D28].' },
    { tema: 'Circulante', pregunta: '¿Por qué las existencias suben un 13,6 % en nueve meses?', por_que: 'El circulante ya es la mitad de las ventas [A12].' },
    { tema: 'Cortos', pregunta: '¿Hay algo en Danville que justifique un 3,1 % del capital en cortos?', por_que: 'Cuatro fondos estaban cortos en octubre [D12].' },
  ],
  confianza: 'Media',
};

export const resumen = {
  recomendacion: 'Comprar',
  conviccion: 'Media',
  justificacion_recomendacion: null,
  horizonte: '12 meses',
  sintesis: `**La recomendación y por qué.** Comprar, con convicción media, según la regla. El objetivo a 12 meses es de 62,77 € y da un +23,0 % ponderado con dividendo y un +24,7 % en el caso base (63,67 €) sobre el cierre del 10-dic (52,90 €); el valor intrínseco (60,94 €) está un 15,2 % por encima del precio y el objetivo medio de los analistas (67,68 €) un 6 % por encima de nuestro base. La razón principal: el precio ya no pide crecimiento (DCF inverso del −4,8 % anual) y el PER de 14,4 veces está tres puntos por debajo de su mediana adelantada. La convicción es media y no alta porque la rentabilidad total (19,5 %) no llega al 25 % y porque la compra no aguanta un BPA un 10 % peor (+11,1 % ponderado): la bajaría un EBITDA de 2026 por debajo de 290 M en febrero; la subiría una guía de 2027 con margen del 23 %.

**Qué ha cambiado desde el 23-oct.** No hay trimestre nuevo. Hay tres hechos. El dividendo a cuenta quedó en 1,434 € (fecha ex 25-nov), en efectivo o en acciones nuevas que la empresa compensa amortizando autocartera: el capital sigue en 46,0 M de acciones y estimamos 45,8 M en circulación [D28][D32]. Viscofan firmó la compra de hasta el 85 % de la china Haiaos por un valor empresa de 133 M (8,1 veces EBITDA; cierre en el 1T27), que entra en la proyección y en el puente [D25][D26]. Y el consenso recortó el BPA de 2028 un 2,9 % [D4]. La rentabilidad sube del +18,3 % al +23,0 % sobre todo por el precio (−2,6 % con el dividendo ya cobrado) y por Haiaos (≈ 3 % del BPA de 2028).

**El negocio.** Líder mundial de envolturas para embutidos, con un ROIC del 16,4 % frente a un WACC del 7,25 % (9,2 puntos) y deuda bancaria neta de 266,6 M, 1,0 veces el EBITDA [A12]. La calidad sostiene el crecimiento proyectado (veredicto «Sí»): el 5,1 % anual sale de volumen al ritmo del mercado, de precio que la empresa repercute con retraso y de Haiaos, que es crecimiento comprado y pagado en el puente.

**Valoración.** DCF de 66,01 €; escenarios de 44,92 a 73,11 €; comparables de 51,74 € con una mediana de 13,4 veces el beneficio, y transacciones de 54,31 € [D35]. El precio descuenta un margen del 21,7 % con nuestro crecimiento, por debajo de cualquier ejercicio de 2020-2025: la discrepancia con el mercado está en el margen, no en el crecimiento. La historia al cierre (v2) da +16,4 % y +14,0 %.

**Riesgos y catalizadores.** El primero es el margen: si no vuelve, el bajista a 12 meses vale 42,59 € (−15,2 %). El segundo, otra rebaja de guía en febrero. Haiaos añade riesgo de integración, pequeño frente al tamaño del grupo. Catalizadores: las acciones nuevas el 23-dic, los resultados de finales de febrero y el cierre de Haiaos en el 1T27.

**En cartera y qué cambiaría la decisión.** La acción robusta es Mantener, con veredicto sólido: no es compra robusta (nivel A) porque el BPA −10 % no pasa. Al precio de hoy está en nivel B (límite B 53,45 €; límite A 51,13 €). Para quien la tiene, el precio de venta es el filtro de mantener, 59,13 €; la banda de venta de la regla (ponderada ≤ −10 %) empieza en 72,29 €. Un EBITDA de 2026 por debajo de 290 M o una guía de 2027 sin recuperación del margen rebajarían el caso base.`,
  tesis: 'Viscofan es el líder de un nicho con barreras (envolturas de celulosa y colágeno), con un ROIC del 16,4 % y caja estable [A12]. Cotiza barata frente a su historia porque el margen lleva dos años bajo por energía y divisa y porque la dirección ha rebajado la guía dos octubres seguidos.\n\nA 52,90 € el precio descuenta un crecimiento negativo o un margen del 21,7 % para siempre; cotiza a 14,4 veces nuestro BPA de 2027e, en la mediana de comparables de peor calidad y por debajo de su mediana adelantada de 17,3 veces [D3].\n\nHay que creer que el margen vuelve al 23,5-24 % con las subidas de precio ya aplicadas y que la compra de Haiaos, a 8,1 veces EBITDA, se integra sin sorpresas [D25]. Si es así, el BPA de 2028 llega a 4,03 € y el PER vuelve a 16 veces.',
  vision_diferencial: {
    mercado_descuenta: 'Que el margen se queda bajo: a 52,90 € el precio pide un margen del 21,7 % o un crecimiento negativo, y había un 3,1 % del capital en cortos en octubre [D12].',
    nuestra_vision: 'El margen se recupera despacio: BPA orgánico de 2028e de unos 3,89 €, por debajo del consenso, más ≈ 0,14 € de Haiaos.',
    por_que: 'Las subidas de precio de mayo-junio ya se notan en el margen bruto del 3T26 y el dólar ha dejado de restar; el coste de la energía es temporal y Haiaos se paga por debajo del múltiplo propio [A12][D25].',
  },
  a_favor: [
    '**Precio que no pide crecimiento**: DCF inverso del −4,8 % anual y margen implícito del 21,7 %.',
    '**Valor intrínseco por encima del precio**: 60,94 € (+15,2 %).',
    '**ROIC del 16,4 %** frente a un WACC del 7,25 %.',
    '**Compra barata de Haiaos**: 8,1 veces EBITDA, un 28,7 % de margen [D25].',
    '**Dividendo de 1,434 € a cuenta** en diciembre y recompras para no diluir [D29][D30].',
  ],
  en_contra: [
    '**Segunda rebaja de la guía de EBITDA** en dos años [C3].',
    '**El 4T26 exige mucho**: +15-22 % de EBITDA [A12].',
    '**No es compra robusta**: con un BPA un 10 % peor, +11,1 %.',
    '**Consenso a la baja**: BPA de 2028 −2,9 % desde octubre [D4].',
    '**Circulante** en el 50,5 % de las ventas [A12].',
  ],
  que_vigilar: 'El margen EBITDA del 4T26 y la guía de 2027 (resultados de finales de febrero de 2027), y el cierre de Haiaos en el 1T27. Si el margen no vuelve por encima del 22,5 %, el caso base se acerca al bajista; si Haiaos no cierra, el BPA de 2028 baja un 3,5 %.',
  cambiaria_recomendacion: [
    'Para quien la tiene, vender por encima de 59,13 € (filtro de mantener); la banda de venta de la regla (ponderada ≤ −10 %) empieza en 72,29 €.',
    'Por debajo de 51,13 € la compra sería robusta (nivel A); hoy, a 52,90 €, está en nivel B (≤ 53,45 €).',
    'Un EBITDA de 2026 por debajo de 290 M rebajaría el caso base.',
    'Que Haiaos no cierre en 2027 quitaría ≈ 0,14 € al BPA de 2028.',
  ],
  kpis_seguimiento: [
    { kpi: 'Margen EBITDA trimestral', nivel_actual: '21,8 % (3T26)', umbral_alerta: '< 21 %', por_que: 'Decide la recuperación del BPA.' },
    { kpi: 'Crecimiento comparable de ingresos', nivel_actual: '+3,9 % (3T26)', umbral_alerta: '< 3 %', por_que: 'Volumen y precio.' },
    { kpi: 'Deuda bancaria neta', nivel_actual: '266,6 M (sep-26)', umbral_alerta: '> 450 M con Haiaos', por_que: 'Recompras, circulante y la compra.' },
    { kpi: 'Cierre de Haiaos', nivel_actual: 'Contrato firmado (18-nov)', umbral_alerta: 'Sin cierre al 30-jun-2027', por_que: '≈ 3,5 % del BPA de 2028.' },
    { kpi: 'Posiciones cortas (CNMV)', nivel_actual: '3,1 % (oct-26)', umbral_alerta: '> 4 %', por_que: 'Presión y riesgo de noticia.' },
  ],
  confianza: 'Media',
};
