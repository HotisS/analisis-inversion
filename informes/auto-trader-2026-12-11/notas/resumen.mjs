// Resumen ejecutivo (Auto Trader, corte 2026-12-11). Se escribe el último; cifras del motor tal cual.

const sintesis = `**La recomendación y por qué.** Comprar, con convicción baja. El objetivo a 12 meses es de 6,91 GBP: rentabilidad ponderada del 22,9 % con el dividendo y del 23,1 % en el caso base, por encima del 15 % y el 12 % que pide la compra; el valor intrínseco es de 6,84 GBP (+19,6 %) y el objetivo medio de los 17 analistas que recoge la empresa, 6,00 GBP [D39]. La razón: cotiza a 13,8 veces nuestro BPA de FY2028e (mediana de cinco años: 22,0) y la recompra anunciada sube el BPA un 10 % en FY2029e. La convicción es baja por tres motivos: las reglas del DCF discrepan (Mantener con su WACC, Comprar con la prima del mercado), la compra no es robusta (con la regla v2 la rentabilidad es del 11,7 % y con un BPA un 10 % peor, del 10,9 %) y no hay datos de negocio nuevos desde el semestre. Subiría si el segundo semestre acelera de verdad (ingresos sin venta de vehículos por encima del +3 %) y bajaría si los forecourts caen por debajo de 13.700.

**Qué cambió desde el 13-nov.** Nada en las cuentas: el 1S FY2027 se publicó el 5-nov y ya estaba en el informe anterior; no hubo otros resultados ni actualizaciones [A16, C39]. Cambian el mercado y una noticia: Amazon confirmó el 25-nov que lanzará Amazon Autos en el Reino Unido a principios de 2027 (la acción cayó un 3,3 % y lo ha recuperado) [D45]; la empresa ha recomprado 6,22 M de acciones desde el 9-nov [D37]; y el gilt baja al 5,09 % [D42]. El objetivo pasa de 6,87 a 6,91 GBP y la rentabilidad, con el precio un 1,0 % más alto, de 23,5 % a 22,9 %.

**El negocio.** Más del 75 % de los minutos en portales de coches y 12 veces el tiempo del segundo [A16]. Margen EBITDA del 66 % y ROIC del 50,9 %, 41,5 puntos sobre el WACC: **la calidad sostiene el crecimiento que proyectamos** (veredicto «Sí»): sale del precio, que aportó +117 GBP al ARPR también en el 1S27, y no necesita capital [A16]. La debilidad está en el volumen: forecourts medios −2,3 % y palanca de stock de −89 GBP.

**Finanzas.** Conversión en caja del 99 %; la deuda neta ajustada sube a 433 M (1,1 veces el EBITDA) por recompras [A16, D37]. Nuestro BPA de FY2029e queda un 6,5 % bajo el consenso: no contamos recompras futuras.

**Valoración.** El DCF da 6,48 GBP; el DCF inverso dice que el precio supone un crecimiento del 2,1 % anual hasta FY2034e, frente al 4,2 % de nuestro base. Cotiza a 11,5 veces el EBITDA, percentil 11 de su década y por debajo de la mediana de los comparables (14,4 veces), una muestra frágil [D41].

**Riesgos y catalizadores.** El mayor es la desintermediación (IA y ahora Amazon): si se quedan con la búsqueda, el bajista vale 3,75 GBP (−34,4 %); hoy menos del 1 % del tráfico llega de asistentes, pero visitas (−3 %) y minutos (−6 %) bajaron en el semestre [A16]. El segundo, que la aceleración prometida no llegue. Catalizadores: recompras de ≈161 M hasta marzo, lanzamiento de Amazon Autos, evento de precios del 1-abr-2027 y resultados del 27-may-2027. Analistas divididos (8 comprar, 6 neutral, 3 vender) y cortos estables (4,26 %) [D39, D44].

**Qué cambiaría la decisión.** Compra de nivel B a mercado si cotiza en 5,76 GBP o por debajo (hoy 5,72: dentro, por poco); compra robusta de nivel A solo por debajo de 5,51 GBP. Quien la tiene la mantiene mientras cotice por debajo de 6,39 GBP (filtro de mantener); la banda de venta de la regla empieza en 7,81 GBP. Venderíamos si se rebaja la guía de 395-415 M, si las visitas caen otro semestre o si Amazon arrastra a grupos grandes y los forecourts bajan de 13.700.`;

export const resumen = {
  recomendacion: 'Comprar',
  conviccion: 'Baja',
  justificacion_recomendacion: null,
  horizonte: '12 meses',
  sintesis,
  tesis: `Auto Trader es el mercado de coches de segunda mano del Reino Unido: más del 75 % de los minutos en portales de coches y 12 veces el tiempo del segundo [A16]. Ese dominio le da poder de precios: el ARPR se ha duplicado en una década, hasta 3.037 GBP al mes, con un margen EBITDA del 66 %, un ROIC del 50,9 % y una conversión de beneficio en caja del 99 % [A2, A16].

El precio descuenta un negocio que crece la mitad que su historia reciente: el DCF inverso pide ingresos del 2,1 % anual y el PER de 13,8 veces nuestro BPA de FY2028e es el más bajo de la década salvo el de marzo de 2026. El EV/EBITDA de 11,5 veces queda en el percentil 11 de su historia y por debajo de la mediana de sus comparables (14,4 veces) [D41].

El mercado acierta en que el volumen se ha debilitado (forecourts −2,3 %, stock −89 GBP), en que la IA es un riesgo real y en que Amazon llega en 2027 [A16, D45]. Creemos que exagera la duración: el precio sigue subiendo el ARPR un 4 % al año, los clientes perdidos vuelven y la recompra reduce un 3,7 % las acciones antes de marzo. Para invertir hay que creer que el segundo semestre acelera y que el evento de precios de abril de 2027 se parece a los anteriores pese a Amazon.`,
  vision_diferencial: {
    mercado_descuenta: `Que Auto Trader pasa de crecer un 8 % al año a crecer un 2 % de forma permanente, porque la IA, Amazon y el conflicto con los concesionarios le quitan el poder de precios. Lo expresa un PER de 13,8 veces nuestro BPA del próximo ejercicio y un EV/EBITDA en el percentil 11 de su década.`,
    nuestra_vision: `El semestre confirma un año de transición, no una ruptura: el beneficio operativo cae solo un 1 %, la palanca de precio sigue en +117 GBP y los forecourts suben desde marzo [A16]. Esperamos un crecimiento del 4,5-5 % desde FY2028 con margen estable y un BPA un 10 % mayor en FY2029e.`,
    por_que: `El foso de audiencia no se ha erosionado frente a los rivales (cuota de minutos superior al 75 %, 12 veces el segundo) y menos del 1 % del tráfico llega de la IA [A16]; Amazon empieza solo con concesionarios oficiales elegidos [D45]. Pero no es una visión muy distinta: el consenso espera algo parecido (ARPR +5,4 % y forecourts +0,3 % en FY2028) y su objetivo medio (6,00 GBP) queda entre nuestro bajista y nuestro base [D39].`,
  },
  a_favor: [
    '**Foso de audiencia intacto**: más del 75 % de los minutos y 12 veces el tiempo del segundo portal [A16].',
    '**Poder de precios**: la palanca de precio dio +117 GBP al ARPR en el 1S27, como en FY2026 [A16].',
    '**Barata frente a su historia**: 13,8 veces nuestro BPA de FY2028e frente a una mediana de 22,0 veces.',
    '**Recompra en marcha**: ≈161 M pendientes hasta marzo de 2027, ≈3,7 % del capital al precio de hoy [D37].',
    '**Calidad**: ROIC del 50,9 %, 41,5 puntos sobre el WACC, y conversión en caja del 99 %.',
  ],
  en_contra: [
    '**Volumen a la baja**: forecourts medios −2,3 % y palanca de stock de −89 GBP en el 1S27 [A16].',
    '**Amazon Autos**: confirmado para principios de 2027 con Hyundai y Vertu Motors [D45].',
    '**Compra no robusta**: con la v2 la rentabilidad es del 11,7 % y con un BPA un 10 % peor, del 10,9 %.',
    '**Asimetría del DCF desfavorable**: alcista +29,4 % frente a bajista −34,4 % (0,85 veces).',
    '**Más deuda**: la deuda neta ajustada pasa de 189 M en marzo a 433 M para recomprar [A16, D37].',
  ],
  que_vigilar: `La tesis depende de que el segundo semestre de FY2027 acelere los ingresos, como dijo la empresa el 5-nov, y de que el evento de precios de abril de 2027 aporte al ARPR al menos +80 GBP pese a la llegada de Amazon Autos. La señal de que no ocurre: ingresos sin venta de vehículos del 2S27 por debajo del +2 % (dato del 27-may-2027), forecourts por debajo de 13.700 o visitas mensuales a la baja por segundo semestre seguido.`,
  cambiaria_recomendacion: [
    'Compra de nivel B a mercado si cotiza en 5,76 GBP o por debajo; de nivel A (robusta), en 5,51 GBP o por debajo. Por encima de 6,11 GBP la regla da Mantener.',
    'Quien la tiene la mantiene mientras cotice por debajo de 6,39 GBP (filtro de mantener); la banda Vender de la regla (ponderada ≤ −10 %) empieza en 7,81 GBP.',
    'Si la empresa rebaja la guía de beneficio operativo de FY2027 (395-415 M), pasaríamos a Mantener y revisaríamos el caso base.',
    'Si los ingresos sin venta de vehículos del 2S27 crecen menos del 2 %, los forecourts bajan de 13.700 o las visitas caen otro semestre, rebajaríamos el base hacia el bajista.',
    'Si anuncia recompras de ≈400-500 M para FY2028, el BPA de FY2029e subiría un ≈6 % y la compra pasaría a ser robusta.',
  ],
  kpis_seguimiento: [
    { kpi: 'Forecourts', nivel_actual: '13.762 de media en el 1S27 (−2,3 %); 13.900 en sep-26', umbral_alerta: '< 13.700 al cierre de FY2027', por_que: 'Mide si la salida de clientes se ha cerrado y si Amazon se lleva concesionarios.' },
    { kpi: 'ARPR', nivel_actual: '3.037 GBP/mes (1S27, +1 %); consenso FY2027 3.097', umbral_alerta: 'Palanca de precio < +80 GBP en abril de 2027', por_que: 'Es el poder de precios que sostiene el base.' },
    { kpi: 'Visitas mensuales', nivel_actual: '81,1 millones (1S27, −3 %)', umbral_alerta: 'Otro semestre a la baja', por_que: 'Primera señal de desintermediación por la IA.' },
    { kpi: 'Ingresos sin venta de vehículos', nivel_actual: '301,8 M en el 1S27 (+0,2 %)', umbral_alerta: '< +2 % en el 2S27', por_que: 'Es la aceleración prometida.' },
    { kpi: 'Posición corta agregada', nivel_actual: '4,26 % (7-dic-2026)', umbral_alerta: '> 6,5 %', por_que: 'Mide la apuesta del mercado contra el foso.' },
  ],
  confianza: 'Media',
};
