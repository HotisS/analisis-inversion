// Textos del analista (Lennox, corte 2026-12-11; iteración sin resultados nuevos). Cifras de calc tras el último cálculo.
export const limitaciones = `Se valora la acción de Lennox en la Bolsa de Nueva York (LII), en dólares, al cierre del 10-dic-2026 (354,55 USD): la sesión del 11 no había abierto al corte [D1]. Acciones: 34,31 M diluidas (34,21 M en circulación a 21-oct más la dilución del 3T26, 10-Q) [D3]. No hay resultados nuevos desde el informe del 29-oct: cuentas, trimestres, puente (balance de 30-sep-2026, con Heat Controller dentro) y supuestos del DCF son los mismos, comprobados otra vez contra el XBRL y el 10-Q del 3T26 [A2, A4]; cambian el precio, el consenso (ya revisado tras la guía), los comparables (rehechos con Yahoo a 10-11 dic), el bono (4,93 %), la prima de mercado de diciembre (4,62 %), la transcripción de la conferencia del 3T26 (ahora leída), los envíos del sector de septiembre y las noticias. El BPA de los escenarios y el de la historia del PER es el ajustado que publica la empresa (sin reestructuración, litigios especiales, costes de compras ni plusvalías; con la amortización de intangibles) [A, D]. El BPA ajustado de 2026 incluye una devolución de aranceles de 30 M USD en el 2T26 que la empresa no ajusta (≈0,65 USD por acción, cálculo propio) [A]. El cambio de LIFO a FIFO del 4T25 reexpresa 2023-2025; 2016-2022 siguen en LIFO y el BPA ajustado de 2023 de la historia del PER es el publicado con LIFO [A, D]. La fecha de los próximos resultados (2-feb-2027) es estimada: la empresa aún no la ha anunciado [D2].`;

export const controles_explicados = [];

export const parches = [];

export const contexto_comentario = `Veredicto global: no cambia. Desde el informe del 29-oct no hay hechos nuevos que muevan el valor: el consenso ha bajado hasta la guía (BPA 2027e de 25,73 a 23,20 USD, ya muy cerca de nuestro 22,88), los analistas han recortado objetivos (medio de 438 a 370 USD) y el presidente del comercial se jubila con un sucesor de la casa [D2, D26]. La acción rebota un 10 % desde el mínimo del 29-oct y se mueve de lado en torno a la media de 50 sesiones; sigue un 21 % por debajo de la de 200 (tendencia bajista, aviso P5), lo que es dato y no motivo para esperar [D1]. Hecho pendiente con fecha: la guía de 2027 con el 4T26 (≈2-feb-2027), que no retrasa por la regla de resultados. Las ventas programadas del consejero Norris (hasta 35.000 acciones, ≈12 M USD) son pequeñas frente a 243 M USD de volumen diario.`;

export const rentabilidad = {
  comentario: `Lennox crea mucho valor: el ROIC fue del 50,4 % en 2024 y del 40,4 % en 2025 frente a un WACC del 10,0 %, y del 48,7 % sin el fondo de comercio de las compras; el ROIC incremental histórico es del 43,4 %. Lo mueve el margen (EBITDA del 21-22 %, el más alto del sector) y una rotación del capital alta, porque las fábricas están amortizadas. La caída de 2025 viene del capital: inventario del cambio de refrigerante y ≈770 M de fondo de comercio e intangibles de Duro Dyne y Supco [A]. Heat Controller (215 M en julio de 2026) añadirá capital en 2026 sin un año completo de beneficio. Frente a sus rivales, el ROIC es muy superior al de Trane (23,9 %) y Carrier [D16]. El ROE no sirve: el patrimonio está reducido por las recompras.`,
  confianza: 'Alta',
};

export const dcf_lectura = `El DCF da 316,93 USD por acción, un 10,6 % por debajo del cierre del 10-dic (354,55), con un WACC del 10,02 % (bono de EE. UU. al 4,93 %) y un 63 % del valor en el terminal. Con la prima de riesgo que hoy pide el mercado (4,62 %) sale 364,77 USD (+2,9 %). El DCF inverso dice que a 354,55 USD el mercado descuenta un crecimiento del 6,4 % anual en 2027e-2033e, por encima del 4,0 % de nuestro caso base y del 4,0 % histórico de 2016-2025 (o un margen EBITDA del 23,7 % frente al 21,8 %, por encima del récord de 2025); la rentabilidad implícita es del 9,4 %, por debajo de nuestro WACC. Con nuestra tasa el precio ya no es barato: tras el rebote del 10 % desde el mínimo, la acción ha pasado de descontar algo más que nuestro caso base a pedir crecimiento o margen que Lennox no ha tenido de forma sostenida. Con la prima del mercado, el precio está en su valor.`;

export const narrativas = {
  Bajista: 'La guerra de precios en residencial sigue y la reposición aplazada no vuelve para Lennox aunque el mercado crezca: crecimiento 3 puntos menor y margen 2 puntos menor que en el caso base, con un terminal del 2,5 %.',
  Base: 'Ventas +6 % en 2026 (5 puntos de compras), +5 % en 2027-2028 y convergencia al 3 %, con el margen EBITDA recuperando parte de lo perdido (del 20,5 % al 21,8 %), sin volver al récord del 22,2 % de 2025.',
  Alcista: 'La subida de precios del sector de principios de 2027 se mantiene, Lennox recupera la cuota perdida y el comercial sigue al 15 % orgánico: crecimiento 1,5 puntos mayor y un punto más de margen.',
};

export const escenarios_comentario = `En el DCF el bajista (228,76 USD, −35,5 %) pesa mucho más que el alcista (361,55 USD, +2,0 %): con un WACC del 10,0 % el precio de hoy ya está por encima del caso base. La lectura del objetivo a 12 meses es la contraria (bajista −20,8 %, alcista +75,7 %), porque ahí el múltiplo de partida es el PER de hoy (15,5 veces), muy por debajo de su mediana de cinco años (22,9). Las dos lecturas dicen lo mismo de distinta forma: el precio es razonable si el múltiplo se recupera, y caro si se queda donde está y el margen no vuelve.`;

export const valoracion_comentario = `Pesos: DCF 50 %, escenarios 35 % y comparables 15 % (los rivales cotizan con prima por los centros de datos y crecen más). Valor intrínseco de 337,30 USD, un 4,9 % por debajo del precio. El objetivo a 12 meses por PER (regla v3) da +24,3 % ponderado y +21,1 % en el caso base, pero la regla exige además que el valor intrínseco no quede por debajo del precio, y ahora queda: la recomendación es Mantener. Con la historia del PER al cierre (v2) la rentabilidad es del +13,4 % y con un BPA un 10 % peor, del +12,0 %. La calidad sigue completa: ROIC del 40,4 % frente a un WACC del 10,0 % (30,4 puntos) y sostenibilidad «Sí».`;

export const objetivo12m_comentario = `El objetivo ponderado (435,22 USD; base 423,91) usa en el caso base un PER de 17,1 veces (el actual de 15,5 con el tope ×1,1; la mediana adelantada de 5 años es 22,9) sobre un BPA de 2028e de 24,79 USD, un 7 % por encima del de 2025. El objetivo no ha cambiado de cifras de negocio frente al 29-oct; sube porque el PER de partida es mayor con el precio más alto (la regla lleva el base a ×1,1 del actual). La distancia con el valor intrínseco (337,30) es del 29 %: el objetivo supone que el mercado vuelve a pagar 17 veces, mientras el DCF con nuestro WACC no justifica más de 13-14 veces el BPA de 2028e; cerrarla exige una guía de 2027 que confirme la recuperación del margen. Por eso la tesis es a más de un año.`;

export const catalizadores = {
  items: [
    { fecha: '≈2-feb-2027 (estimada)', evento: 'Resultados de 2026 y guía de 2027', efecto: 'Primera guía tras dos recortes en 2026; la dirección adelanta más ventas, BPA y EBIT en 2027. El consenso espera 23,20 USD de BPA', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: 'Ene-2027', evento: 'Subidas de precio del sector (Carrier +8 % en residencial a final de 2026; Lennox anuncia subida a principios de 2027)', efecto: 'Prueba de si la guerra de precios se calma: margen residencial', probabilidad: 'Media', sentido: '+' },
    { fecha: 'Mensual (AHRI)', evento: 'Envíos del sector frente a las ventas residenciales de Lennox', efecto: 'Mide la cuota: el sector crece un 7,9 % en el año y Lennox cae', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '1-ene-2027', evento: 'Relevo en la presidencia del comercial (Dethlefsen sustituye a Nassab)', efecto: 'Continuidad en el segmento que más crece', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '2026-2027', evento: 'Demanda antimonopolio por pactar precios (E.D. Michigan)', efecto: 'La empresa no estima la pérdida posible', probabilidad: 'Baja', sentido: '−' },
    { fecha: 'Hasta 15-ago-2027', evento: 'Ventas programadas del consejero Norris (hasta 35.000 acciones)', efecto: '≈0,1 % del capital; ruido', probabilidad: 'Alta', sentido: '−' },
  ],
  confianza: 'Media',
};

export const riesgos = {
  items: [
    { riesgo: 'Pérdida de cuota en residencial con el mercado al alza: Lennox baja precios para recuperarla (margen del segmento −4,9 puntos en el 3T26)', tipo: 'Negocio', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−21 % (bajista del objetivo a 12 meses: 275 USD)', mitigante: 'Coste por unidad y red de distribución propia; el comercial crece al 24 %; el sector sube precios en 2027', senal: 'Ventas residenciales del 4T26 por debajo de los envíos de la AHRI y margen residencial por debajo del 18 %' },
    { riesgo: 'Credibilidad de la guía: dos recortes en 2026 tras subir y recortar en 2025', tipo: 'Gobierno', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−5 a −10 % de múltiplo', mitigante: 'Plan a 2026 de diciembre de 2022 cumplido antes de plazo', senal: 'Guía 2027 de BPA por debajo de 22 USD' },
    { riesgo: 'Aranceles e inflación de costes (47 M USD netos en el 3T26; 232 sobre derivados al 25 %)', tipo: 'Financiero', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−5 %', mitigante: 'Fabricación sobre todo en Norteamérica; subida de precios a principios de 2027', senal: 'Nuevos aranceles sobre el acero o el cobre' },
    { riesgo: 'Ciclo de obra nueva y reposición (tipos, vivienda)', tipo: 'Mercado', probabilidad: 'Baja', impacto: 'Medio', efecto_valor: '−10 %', mitigante: 'Los envíos del sector crecen un 7,9 % en 2026; la reposición se aplaza, no se pierde', senal: 'Envíos de la AHRI a la baja en el 1S27' },
    { riesgo: 'Demanda colectiva antimonopolio contra siete fabricantes por pactar precios desde 2020', tipo: 'Regulatorio', probabilidad: 'Baja', impacto: 'Medio', efecto_valor: 'No estimable; la empresa reconoce que podría ser material', mitigante: 'Lo niega; fase inicial', senal: 'Rechazo de la moción de desestimación' },
    { riesgo: 'Relevo en el comercial (Building Climate Solutions), el segmento que sostiene las cuentas', tipo: 'Gobierno', probabilidad: 'Baja', impacto: 'Bajo', efecto_valor: '−2 %', mitigante: 'Sucesor de la casa y Nassab como asesor hasta 2028', senal: 'Crecimiento orgánico del comercial por debajo del 5 %' },
  ],
  premortem: 'Diciembre de 2029: la acción vale 210 USD. La subida de precios del sector de 2027 no aguantó, Carrier, Trane, Daikin y los fabricantes asiáticos respondieron a las bajadas de Lennox y el margen residencial se quedó en el 16-17 %. La cuota perdida en obra nueva no volvió y el comercial no compensó. El BPA de 2028 se quedó en 20 USD y el mercado pagó 13 veces, el mínimo de cinco años. Las señales que lo anticipaban: ventas residenciales por debajo de los envíos de la AHRI en el 4T26 y el 1T27 y una guía de 2027 por debajo de 22 USD.',
  ia: { exposicion: 'Baja', sentido: 'Oportunidad', efecto_valor: 'Pequeño (+0-3 %): la refrigeración de centros de datos es una parte menor del comercial y no está en el plan de 2027', comentario: 'La inteligencia artificial no amenaza la venta de equipos de climatización, que dependen de la base instalada, del instalador y de la red de tiendas propia. La oportunidad está en la refrigeración de centros de datos, donde Lennox llega tarde frente a Vertiv, Trane y Modine: invierte en laboratorios de refrigeración bifásica, pero la dirección deja ese negocio fuera de su plan de 2027 [A17, B]. Señal: pedidos o ingresos de centros de datos publicados por segmento.' },
  confianza: 'Media',
};

export const preguntas = {
  items: [
    { tema: 'Cuota', pregunta: '¿Cuánta cuota ha perdido en residencial en 2026 y cuánta ha recuperado con las bajadas de precio del 3T y el 4T?', por_que: 'Con los envíos del sector un 7,9 % arriba, es la diferencia entre nuestro caso base y el bajista [A17, B28].' },
    { tema: 'Precios 2027', pregunta: '¿Cuánto subirá precios a principios de 2027 y lo seguirán los rivales (Carrier anuncia +8 %)?', por_que: 'Decide si el margen residencial se estabiliza [B29].' },
    { tema: 'Guía', pregunta: '¿Qué margen residencial supone la guía del 4T26 (BPA de 3,11-3,61 USD) y cuál es el punto de partida de 2027?', por_que: 'Base del BPA de 2027e [A].' },
    { tema: 'Capacidad', pregunta: '¿De qué tamaño es el ajuste de capacidad anunciado y cuánto costará?', por_que: 'La dirección no lo quiso cuantificar [A17].' },
    { tema: 'Recompras', pregunta: '¿Mantendrá las recompras (707,7 M disponibles) con la deuda neta en 1,3 veces el EBITDA?', por_que: 'Sostienen el BPA por acción [A4].' },
    { tema: 'Litigio', pregunta: '¿Qué provisiones o costes legales prevé por la demanda antimonopolio?', por_que: 'La empresa no estima la pérdida posible [C].' },
  ],
  confianza: 'Media',
};

export const diferencia_consenso = `El consenso ya recoge la guía: nuestro BPA de 2026e (21,20 USD) y el suyo (21,37) están dentro de 21,00-21,50, y en 2027e vamos un 1,4 % por debajo (22,88 frente a 23,20) [D2]. La diferencia está en el múltiplo, no en el beneficio: nuestro objetivo base (423,91) queda un 15 % por encima del objetivo medio de los analistas (369,62), porque la regla parte del PER de hoy (15,5) y lo sube hacia su historia, mientras los analistas, tras dos recortes de guía, aplican múltiplos de 15-16 veces el BPA de 2027e. No corregimos la cifra hacia el consenso: el BPA coincide y el múltiplo es la regla común.`;

export const resumen = {
  recomendacion: 'Mantener',
  conviccion: 'Baja',
  justificacion_recomendacion: null,
  horizonte: 'Más de 12 meses',
  sintesis: `**La recomendación y por qué.** Mantener, con convicción baja. El objetivo a 12 meses da un +24,3 % ponderado y un +21,1 % en el caso base sobre el cierre del 10-dic (354,55 USD), pero el valor intrínseco (337,30 USD) queda un 4,9 % por debajo del precio, y la regla no da Comprar cuando el precio supera el valor real. El objetivo medio de los analistas (369,62 USD) está dentro de nuestro rango (275-618). La convicción es baja porque las dos reglas del valor intrínseco discrepan (con nuestro WACC, Vender; con la prima del mercado, Mantener); subiría con una guía de 2027 de BPA por encima de 23 USD y margen residencial estabilizado, o con el precio por debajo de 337,30 USD.

**Qué ha cambiado desde el 29-oct.** Ningún dato de negocio: no hay resultados nuevos y nuestro BPA es el mismo. Sube el precio (+6,6 %, de 332,64 a 354,55 USD) y baja la mediana de los comparables (de 22,5 a 20,7 veces), y con ellas el valor intrínseco cae por debajo del precio. El consenso ha bajado hasta la guía: BPA de 2027e de 25,73 a 23,20 USD, ya a un 1,4 % del nuestro, y objetivo medio de 438 a 370 USD [D2]. La transcripción del 3T26 confirma el diagnóstico: Lennox da por terminado el cambio de refrigerante, baja precios en residencial para recuperar cuota y promete más ventas y BPA en 2027, sin cifras hasta febrero [A17].

**El negocio.** Climatización y refrigeración en Norteamérica, con ventas de 5.448 M USD en los últimos 12 meses, margen EBITDA del 21 % y ROIC del 40,4 % frente a un WACC del 10,0 % [A]. La calidad sostiene el crecimiento que proyectamos (4,0 % anual, el histórico): apenas necesita capital y el foso es de coste y distribución propia; el veredicto de sostenibilidad es «Sí». Lo que falla no es el mercado sino la cuota: los envíos del sector suben un 7,9 % hasta septiembre (+27,3 % en el mes) y Carrier vende un 30 % más en residencial, mientras Lennox prevé caer un 4 % en residencial en 2026 [B28, B29, A17].

**Finanzas y capital.** Deuda neta de 1.576 M USD (1,3 veces el EBITDA); recompró 150 M en el 3T26 a una media de 424 USD y le quedan 707,7 M autorizados [A4]. Flujo libre guiado de 700-750 M en 2026.

**Valoración.** DCF de 316,93 USD (WACC del 10,02 %); escenarios de 228,76 a 361,55 USD. El DCF inverso pide un crecimiento del 6,4 % anual o un margen del 23,7 %, ambos por encima de la historia: con nuestra tasa el precio ya no es barato. Con la prima del mercado (4,62 %) el DCF da 364,77 USD. Por PER cotiza a 15,5 veces nuestro BPA de 2027e, frente a 22,9 de mediana histórica y 20,7 de los comparables: la regla a 12 meses ve recorrido si el múltiplo se normaliza, pero ese recorrido depende del múltiplo, no del beneficio.

**Riesgos y catalizadores.** El riesgo principal es que la pérdida de cuota sea permanente (bajista −20,8 %, 275 USD). El catalizador con fecha es la guía de 2027 (≈2-feb-2027) y la subida de precios del sector de principios de año. Los foros siguen negativos, sin euforia ni capitulación.

**Qué cambiaría la decisión.** Por debajo de 337,30 USD el valor intrínseco vuelve a cubrir el precio y la regla da Comprar (límite de los niveles A y B). Para quien la tiene, venta por encima de 396,82 USD (filtro de mantener); la banda Vender de la regla (ponderada ≤ −10 %) empieza en 489,49. Una guía de 2027 por debajo de 22 USD o un margen residencial por debajo del 18 % llevarían el caso base hacia el bajista.`,
  tesis: 'Lennox es la climatizadora más rentable de Norteamérica (ROIC del 40 %), castigada por dos recortes de guía en 2026 por una guerra de precios en residencial que ella misma ha empezado para recuperar la cuota perdida, justo cuando el mercado vuelve a crecer [A, B].\n\nA 354,55 USD el precio descuenta, con nuestro WACC, un crecimiento del 6,4 % anual o un margen del 23,7 %: más que su historia. Por múltiplos, en cambio, cotiza a 15,5 veces el BPA de 2027e, siete puntos por debajo de su mediana [D].\n\nPara invertir hay que creer que la subida de precios del sector en 2027 estabiliza el margen residencial y que el mercado vuelve a pagar 17 veces. Hoy el precio ya recoge parte de esa recuperación: compraríamos por debajo de 337,30 USD.',
  vision_diferencial: {
    mercado_descuenta: 'Un PER de 15,5 veces el BPA de 2027e del consenso (23,20 USD), que ya recoge la guía nueva; con nuestro WACC, el DCF inverso pide un crecimiento del 6,4 % anual [D].',
    nuestra_vision: 'Coincidimos con el consenso en el beneficio (22,88 USD en 2027e) y en que el problema es de cuota y precio, no de mercado. No tenemos una visión distinta del negocio: es una conclusión válida.',
    por_que: 'Los envíos del sector suben un 7,9 % en 2026 y Carrier sube precios un 8 %: si Lennox sigue a los rivales en precio en 2027, el margen se estabiliza; si sigue bajando para recuperar cuota, gana el bajista [B28, B29].',
  },
  a_favor: [
    '**ROIC del 40,4 %**, el más alto del sector, 30,4 puntos sobre el WACC [A].',
    '**PER de 15,5 veces**, muy por debajo de su historia (22,9) y de los rivales (20,7) [D].',
    '**Comercial creciendo al 24 %** con un margen del 26,2 % [A].',
    '**El mercado ya crece**: envíos del sector +7,9 % hasta septiembre y subidas de precio anunciadas para 2027 [B28, B29].',
    '**Recompras**: 150 M en el 3T26 y 707,7 M autorizados [A4].',
  ],
  en_contra: [
    '**Precio por encima del valor intrínseco** (337,30 USD, −4,9 %) [D].',
    '**Pierde cuota en residencial** con el mercado al alza (residencial −4 % en 2026) [A17].',
    '**Dos recortes de guía en 2026**: la credibilidad baja [C].',
    '**Demanda antimonopolio** sin estimación de pérdida [C].',
    '**Tendencia bajista**: un 21 % por debajo de la media de 200 sesiones [D1].',
  ],
  que_vigilar: 'Las ventas residenciales del 4T26 frente a los envíos de la AHRI (cuota), el margen residencial (18,7 % en el 3T26), si los rivales y Lennox mantienen las subidas de precio de principios de 2027 y la guía de 2027 (≈2-feb-2027).',
  cambiaria_recomendacion: [
    'Por debajo de 337,30 USD el valor intrínseco vuelve a cubrir el precio: Comprar por la regla; es también el límite de los niveles A y B (v3, v2 y BPA −10 % pasan).',
    'Para quien la tiene, venta por encima de 396,82 USD (filtro de mantener). La banda Vender de la regla (ponderada ≤ −10 %) empieza en 489,49 USD.',
    'Una guía de 2027 por debajo de 22 USD o un margen residencial por debajo del 18 % en el 4T26 llevarían el caso base hacia el bajista.',
    'Una guía de 2027 por encima de 23 USD con el margen residencial estabilizado subiría el caso base y el valor intrínseco.',
  ],
  kpis_seguimiento: [
    { kpi: 'Margen del segmento residencial (HCS)', nivel_actual: '18,7 % (3T26)', umbral_alerta: '< 18 %', por_que: 'Mide la guerra de precios.' },
    { kpi: 'Ventas residenciales frente a envíos AHRI', nivel_actual: 'HCS −4 % en 2026 (guía) frente a +7,9 % del sector hasta septiembre', umbral_alerta: 'Diferencia mayor de 5 puntos en el 4T26', por_que: 'Mide la cuota.' },
    { kpi: 'Crecimiento orgánico del comercial (BCS)', nivel_actual: '+15 % (3T26)', umbral_alerta: '< 5 %', por_que: 'Compensa el residencial.' },
    { kpi: 'Guía de BPA ajustado', nivel_actual: '21,00-21,50 USD (2026)', umbral_alerta: '< 22 USD para 2027', por_que: 'Base del objetivo a 12 meses.' },
  ],
  confianza: 'Media',
};
