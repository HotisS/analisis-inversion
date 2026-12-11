// Resumen ejecutivo (Deckers, corte 2026-12-11). Se escribe el último; cifras del motor tal cual.

const sintesis = `**La recomendación y por qué.** Mantener, con convicción baja. El objetivo a 12 meses es de 85,14 USD (nuestro PER por nuestro BPA de FY2029e): una rentabilidad ponderada del +14,1 % y del +15,4 % en el caso base, sin dividendo, a 0,9 puntos del 15 % que pide un Comprar. El valor intrínseco es de 105,48 USD (+41,3 %) y el objetivo medio de los analistas (96,33 USD) cae dentro de nuestro rango (50,58-125,57). La acción está barata, pero la regla solo deja subir su PER de 9,7 veces un 10 % en un año y el recorte de la guía de ventas del 22-oct quita crecimiento al BPA. La convicción es baja, y no la media que sugiere el motor, porque la rentabilidad que decide (la de 12 meses) está a menos de un punto de su umbral; subiría con HOKA por encima del +5 % en el 3T27 (28-ene) y bajaría con una guía de FY2028 bajo el +5 %.

**El negocio.** UGG y HOKA son el 97 % de las ventas (márgenes de segmento del 38,2 % y el 35,2 %) [A1]; ROIC del 160,3 % frente a un WACC del 11,0 %. Su calidad sostiene el crecimiento proyectado (veredicto «Sí»): el 4,7 % anual no pide capital, es un tercio del 13,2 % de FY2017-FY2026 y el margen bruto subyacente sube 120 pb sin promociones [A24]. El problema es la velocidad: HOKA pasa del +15,9 % de FY2026 al +6,8 % del 2T27 y la venta directa comparable cae un 6,4 % [A22].

**Finanzas.** Caja neta de 1.210 M (9,0 USD por acción), flujo libre del 10,5 % de la capitalización y 637,5 M de recompras en el 1S27 [A22, A23]. La guía de BPA de FY2027 (7,80-7,95 USD) lleva ≈ 0,52 USD de devoluciones de aranceles que no se repiten [A23].

**Equipo y gobierno.** No resta (sin accionista de control ni operaciones de directivos desde febrero [C27]), pero la dirección recortó su guía de ventas y no confirmó el marco de crecimiento para FY2028 [A24].

**Valoración.** El DCF da 105,11 USD (+40,8 %). El DCF inverso dice que el precio supone ventas que caen un 3,1 % al año hasta FY2034e, o un margen EBITDA del 16,4 % en vez del 23,0 %: rinde un 14,8 % anual con nuestro caso base, frente a un WACC del 11,0 %. Cotiza a 6,3 veces el EBITDA y 9,3 veces el beneficio de los próximos 12 meses (medianas de los comparables: 10,3 y 14,4). Nuestras ventas coinciden con el consenso; el BPA de FY2028e queda un 5,4 % por debajo porque no contamos recompras futuras [D37]. Discrepamos del precio, no del negocio, pero la regla a 12 meses no paga esa distancia en un año.

**Riesgos y catalizadores.** El mayor riesgo es que HOKA pierda el favor del corredor y UGG gire su ciclo a la vez: bajista a 12 meses de 50,58 USD (−32,2 %). Después, las promociones de EE. UU.: cada punto de margen EBITDA vale 4,6 USD. La caída de diciembre no tiene noticia propia (sector y ventas por pérdidas fiscales) [D46, E9]. Catalizadores: el 3T27 (28 de enero), ≈ 360 M de recompras en el 2S y la guía de FY2028 en mayo.

**Qué cambiaría la decisión.** La regla da Comprar por debajo de 74,03 USD, pero las pruebas de robustez la dejan frágil (con un BPA un 10 % peor la ponderada cae al 2,7 %): como compra de nivel B solo por debajo de 69,68 USD y de nivel A por debajo de 66,65. Para quien la tiene, el precio de venta es el filtro de mantener: 77,40 USD; y la banda Vender de la regla (ponderada ≤ −10 %) empieza en 94,60 USD. Rebajaríamos el BPA si HOKA crece menos de un 3 % en el 3T27 o la guía de FY2028 queda bajo el +5 %.`;

const tesis = `Deckers es dueña de dos marcas de calzado premium, UGG y HOKA, que venden 5.577 M USD en los últimos 12 meses con un margen operativo de en torno al 23 %, muy por encima de Nike y adidas [A1, A22, B6, B11]. No fabrica, no tiene deuda y convierte en caja más del 100 % del beneficio: en diez años ha generado 5.173 M de flujo libre y ha recomprado más del 20 % de sus acciones sin hacer una sola compra [A1, A13]. HOKA pasó de 223 M a 2.587 M de ventas en siete años [A1].

El precio, 74,63 USD, descuenta que el crecimiento se ha acabado. A 6,3 veces el EBITDA de los próximos 12 meses y 9,3 veces el beneficio, en mínimos de diez años, el DCF inverso pide unas ventas que caen un 3,1 % al año hasta FY2034e o un margen EBITDA del 16,4 %, el de antes de HOKA. La caída del 49 % en 2025 y del 28 % en 2026 responde al frenazo de HOKA (+6,8 % en el 2T27), a los aranceles, a un EE. UU. que no crece y, desde el 22-oct, al recorte de la guía de ventas [D45, A23].

El mercado acierta en que HOKA ya no crecerá al 20-30 %, y se equivoca al suponer que las ventas caerán: la guía revisada aún da un 4,2-4,6 % este año, el exterior crece un 9 % y el margen bruto subyacente sube [A23, A24]. Para invertir hay que creer que las dos marcas mantienen su precio y crecen en torno al 5 %. Con eso, la acción rinde un 14,8 % anual a largo plazo; a 12 meses, la regla común da un +14,1 %, justo por debajo del umbral de compra.`;

export const resumen = {
  recomendacion: 'Mantener', conviccion: 'Baja', justificacion_recomendacion: null, horizonte: 'Más de 12 meses para el valor intrínseco; 12 meses para la recomendación',
  sintesis, tesis,
  vision_diferencial: {
    mercado_descuenta: `Unas ventas que caen un 3,1 % al año desde FY2028e hasta FY2034e con nuestro margen, o un margen EBITDA del 16,4 % con nuestro crecimiento: Deckers como una marca de moda en declive, a 6,3 veces el EBITDA de los próximos 12 meses, por debajo de Crocs y de su propio mínimo de diez años.`,
    nuestra_vision: `Un crecimiento del 4,7 % anual que pasa del 4,4 % de FY2027e (la guía) al 5,0-5,5 % y baja al 3,5 % de FY2034e, con un margen EBITDA del 23 %: ventas en línea con el consenso y por debajo del marco de la empresa. Una Deckers mucho más lenta que la de FY2021-FY2025, pero no una que encoja.`,
    por_que: `HOKA se ha frenado, pero sigue creciendo (+6,8 % en el 2T27) con el exterior y la venta mayorista al alza; la empresa sube el margen bruto subyacente sin entrar en promociones; y ha batido su guía de BPA cada año desde FY2022 [A22, A24, C16-C22]. Lo que puede faltar es el plazo: sin un catalizador, el PER no se mueve en 12 meses.`,
  },
  a_favor: [
    '**El precio descuenta ventas a la baja**: el DCF inverso pide un −3,1 % anual hasta FY2034e, frente al +4,2-4,6 % de la guía de FY2027.',
    '**Márgenes de marca premium**: margen operativo del 23,1 % en FY2026 y margen bruto subyacente +120 pb en el 2T27 sin promociones [A1, A24].',
    '**Caja neta y recompras**: 1.210 M de caja neta, flujo libre del 10,5 % de la capitalización y 4.400 M de autorización de recompra [A22, A23].',
    '**Mínimos de valoración**: 6,3 veces el EBITDA y 9,3 veces el beneficio de los próximos 12 meses, frente a 10,3 y 14,4 veces de los comparables.',
    '**Valor intrínseco muy por encima**: 105,48 USD (+41,3 %); el bajista del DCF solo pierde un 10,3 %.',
  ],
  en_contra: [
    '**Guía de ventas recortada**: de 5.860-5.910 M a 5.700-5.725 M el 22-oct; HOKA pasa a crecer a un dígito alto y UGG a uno bajo [A23].',
    '**Venta directa a la baja**: comparables −6,4 % y EE. UU. −0,4 % en el 2T27, en un mercado muy promocional [A22].',
    '**BPA de FY2027 inflado**: ≈ 0,52 USD de devoluciones de aranceles que no se repiten [A23].',
    '**Recompras caras**: 637,5 M a 98,77 USD en el 1S27, un 32 % por encima del precio actual [A23].',
    '**Tendencia bajista**: −16,9 % en un mes y mínimos de 52 semanas, con un 9,2 % del flotante a corto [D45, D37].',
  ],
  que_vigilar: `La tesis depende de que HOKA siga creciendo, sobre todo fuera de EE. UU., y de que el margen operativo subyacente se mantenga por encima del 21 % sin promociones. La señal de que no se cumple: HOKA por debajo del +5 % en el 3T27 (guía: un dígito bajo a medio) y en el 4T27, o una guía de FY2028 por debajo del +5 %. La Navidad de UGG (28 de enero) es la próxima prueba.`,
  cambiaria_recomendacion: [
    'Por debajo de 74,03 USD la regla da Comprar (ponderada ≥ 15 %); hoy cotiza a 74,63.',
    'Si HOKA crece menos de un 3 % en el 3T27 o la guía de FY2028 (mayo de 2027) queda por debajo del +5 %, rebajaríamos el caso base y el BPA.',
    'Si el margen operativo subyacente de FY2027 queda por debajo del 20 % (guía: algo más del 21,5 % sin devoluciones), revisaríamos el margen del DCF.',
    'Para quien la tiene, el precio de venta es el filtro de mantener: por encima de 77,40 USD ya no se cumple (ponderada < 10 % o base < 5 %); los 94,60 USD son la banda Vender de la regla (ponderada ≤ −10 %), no el precio de venta.',
    'Si la empresa recompra con deuda o por encima del valor intrínseco, bajaríamos la nota de asignación de capital.',
  ],
  kpis_seguimiento: [
    { kpi: 'Crecimiento de HOKA', nivel_actual: '+6,8 % (2T27); +7,7 % (1T27); +15,9 % (FY2026)', umbral_alerta: '< +5 % en el 3T27 y el 4T27', por_que: 'Es el motor del crecimiento y el centro de la tesis [A22, A1].' },
    { kpi: 'Ventas comparables de la venta directa', nivel_actual: '−6,4 % (2T27)', umbral_alerta: '< −5 % otro trimestre', por_que: 'Mide la demanda final y las promociones de EE. UU. [A22].' },
    { kpi: 'Margen operativo subyacente (sin devoluciones)', nivel_actual: '≈ 21,5 % (guía FY2027)', umbral_alerta: '< 20 %', por_que: 'Un punto de margen EBITDA vale unos 4,6 USD por acción.' },
    { kpi: 'Ventas de UGG en el 3T (Navidad)', nivel_actual: '+3,5 % (2T27)', umbral_alerta: 'Caída interanual', por_que: 'Primer síntoma de un ciclo de moda [A22].' },
    { kpi: 'Guía de ventas de FY2028', nivel_actual: 'Consenso +5,7 % (6.026 M)', umbral_alerta: '< +5 %', por_que: 'Nuestro caso base supone +5,0 % [D37].' },
  ],
  confianza: 'Media',
};
