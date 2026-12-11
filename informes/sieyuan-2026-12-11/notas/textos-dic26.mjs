// Textos de síntesis de la iteración del 11-dic-2026 (sustituyen a los de textos-final.mjs). Cifras del motor tal cual
// (último cálculo: objetivo 118,44, base 116,50, intrínseco 96,68, DCF 90,06, WACC 8,50 %); hechos con la letra de la nota.
import F from './textos-final.mjs';

const sintesis = `**La recomendación y por qué.** Mantener, con convicción baja. El objetivo a 12 meses es de 118,44 CNY (ponderado) y 116,50 CNY en el caso base, frente a un precio de 99,55 CNY: la rentabilidad a 12 meses, con el dividendo, es del 19,7 % ponderada y del 17,7 % en el base, por encima de los umbrales de compra. Lo que impide comprar es el valor intrínseco (96,68 CNY), un 2,9 % por debajo del precio. El objetivo medio de los analistas (175,10 CNY) queda muy por encima de nuestro rango. La convicción es baja porque las reglas del valor intrínseco discrepan (absoluta Vender, relativa Mantener) y porque el resultado depende de la beta: con 1,0 en vez de 1,1 el valor intrínseco sería de 101,93 CNY y la regla daría Comprar. Subiría con un precio por debajo de 96,68 CNY y unas reglas del DOE que dejen fuera los transformadores.

**Qué ha cambiado desde el 26-oct.** Sin resultados nuevos. El precio bajó un 6,8 % (de 106,81 a 99,55, mínimo de 52 semanas), con una caída propia del 8,8 % el 8-dic sin anuncio de la empresa [D28]. Con el precio más bajo la rentabilidad a 12 meses sube del 14,0 % al 19,7 %, pero el valor intrínseco baja de 98,09 a 96,68 CNY porque la beta pasa de 1,0 a 1,1 (la semanal de dos años sube de 1,14 a 1,39) aunque el bono baja al 1,52 % [D1, D5]. Novedades: primer dividendo a cuenta (0,20 CNY) y cambio de auditor a EY por la salida a Hong Kong, que sigue en el plan [D32, D33].

**El negocio.** Fabricante privado de equipos de alta tensión para redes chinas y de más de 100 países [B1]. ROIC del 44,2 % en 2025 frente a un WACC del 8,50 % y margen EBITDA del 18,3 % frente a una mediana del 14,3 % de los comparables [A1, D7]. La sostenibilidad del crecimiento es «Sí»: los años que se mueven (2027e-2031e, +11,4 % anual) caben en lo que financia su ROIC (11,2 %).

**Valoración.** El DCF da 90,06 CNY (WACC del 8,50 %, terminal del 1 %). El precio descuenta un crecimiento del 15,7 % anual en 2027-2031e frente a nuestro 11,4 %, y una rentabilidad implícita del 7,7 %, por debajo del WACC (8,50 %) y por encima de lo que pide el mercado (7,54 %): con la prima implícita del mercado el valor sería de 106,52 CNY. El PER actual (18,1 veces nuestro BPA de 2027e) está por debajo de su mediana adelantada (19,3) y de la de los comparables (19,7): a 12 meses el recorrido sale del beneficio y de una pequeña revalorización.

**Riesgos y catalizadores.** El riesgo dominante sigue siendo EE. UU. y su contagio a Europa: el bajista (62,17 CNY en el DCF, −37,5 %) lo recoge con un margen 2,5 puntos más bajo. Las reglas del DOE vencen el 24-dic y el precio ya ha caído un 9-10 % en cada noticia sobre la orden; la regla 13 retrasa una compra hasta conocerlas [D31, D28]. La ampliación en Hong Kong (hasta un 15 % del capital) restaría en torno a un 3 % del valor. Los foros siguen en capitulación [E1].

**Qué cambiaría la decisión.** Compraríamos por debajo de 96,68 CNY (límite B del método; límite A robusto 93,33), y solo después de conocer las reglas del DOE. Para quien la tiene, se mantiene hasta 108,31 CNY (filtro de mantener); la banda de venta de la regla a 12 meses empieza en 132,38 CNY. Bajaríamos el caso base con un margen bruto trimestral bajo el 29 % o si la UE incluye los equipos de red.`;

const resumen = {
  ...F.resumen,
  sintesis,
  tesis: 'Sieyuan es el tercer fabricante privado de equipos de transmisión y distribución de China (3,5 % del mercado en 2024) y uno de los pocos que exporta alta tensión con marca propia a más de 100 países [B5, B1]. Ha multiplicado las ventas por 2,5 y el beneficio por 2,6 en cuatro años sin deuda y sin compras, con un ROIC que sube del 20,8 % de 2022 al 44,2 % de 2025 y una caja neta de 7.367 M [A1, A17].\n\nEl precio (99,55 CNY) ha caído un 58 % desde el máximo de marzo y descuenta un crecimiento del 15,7 % anual en 2027-2031e, por encima de nuestro 11,4 % pero por debajo de lo que esperan los analistas (+27 % y +26 % en 2027e-2028e). Cotiza a 18,1 veces nuestro BPA de 2027e, por debajo de su mediana histórica adelantada (19,3) y de la de los comparables (19,7) [D26, D27, D7].\n\nPara invertir hay que creer que las ventas alcanzarán a los pedidos (+30 % en 9M26) sin que el almacenamiento diluya más el margen, y que las reglas de EE. UU. no alcanzarán a Europa ni a los componentes. Nosotros creemos que la empresa seguirá creciendo, pero menos que los pedidos: a 12 meses la acción rinde (+19,7 %), pero el valor intrínseco (96,68 CNY) sigue algo por debajo del precio.',
  vision_diferencial: {
    mercado_descuenta: 'Un crecimiento del 15,7 % anual hasta 2031e y una rentabilidad del 7,7 %. Los analistas van más allá (ventas +27 % y +26 % en 2027e-2028e) y han dejado de recortar el BPA tras el 3T26; su objetivo medio ha bajado a 175,10 CNY [D2, D26, D27].',
    nuestra_vision: 'La empresa es buena y seguirá ganando cuota, pero el beneficio crecerá menos que los pedidos: proyectos más largos, mezcla con más almacenamiento y un yuan fuerte. Base de 116,50 CNY a 12 meses y valor intrínseco de 96,68 CNY.',
    por_que: 'El 3T26 lo enseña: ventas +30,7 % y beneficio +4,5 %, con el margen bruto 2,4 puntos más bajo y las existencias +58 % [A17]. Donde podríamos quedarnos cortos es en EE. UU. y Europa: si las reglas del DOE se quedan en el uso directo en la red, el bajista pierde peso [A22, D31].',
  },
  a_favor: [
    '**ROIC del 44,2 %** en 2025 frente a un WACC del 8,50 %, y subiendo desde el 20,8 % de 2022 [A1].',
    '**Caja neta de 7.367 M**, el 9 % de la capitalización, y primer dividendo a cuenta (0,20 CNY) [A17, D32].',
    '**Pedidos de 9M26 por encima del +30 %** y anticipos de clientes de 4.409 M (+52 %) [A22, A17].',
    '**Precio −58 % desde el máximo**, a 18,1 veces nuestro BPA de 2027e, bajo su mediana histórica (19,3) [D1].',
    '**Rentabilidad a 12 meses del 19,7 %** ponderada y del 17,7 % en el base.',
  ],
  en_contra: [
    '**Beneficio del 3T26 +4,5 %** con ventas +30,7 %: margen bruto −2,4 puntos por la mezcla [A17].',
    '**Valor intrínseco de 96,68 CNY**, un 2,9 % por debajo del precio (101,93 con una beta de 1,0).',
    '**Reglas del DOE pendientes** (plazo: 24-dic-2026) y caída propia del 8,8 % el 8-dic [D31, D28].',
    '**Ampliación en Hong Kong** de hasta un 15 % del capital, aún en el plan [D33, D34].',
    '**Venta extranjera**: HKSCC baja del 19,86 % al 17,91 % en el 3T26 [C13].',
  ],
  que_vigilar: 'La tesis depende de que las ventas alcancen a los pedidos sin perder más margen y de que las restricciones de EE. UU. no se extiendan a Europa ni a los componentes. Las señales: las reglas del DOE (plazo del 24-dic), el avance de 2026 a mediados de enero (ventas por encima de 27.000 M y un 4T con margen) y una nueva solicitud en HKEX. Si el margen bruto trimestral baja del 29 % o la UE incluye los equipos de red, el bajista pasa a ser el central.',
  cambiaria_recomendacion: [
    'Precio por debajo de 96,68 CNY (límite B; límite A robusto 93,33) y reglas del DOE ya publicadas sin extenderse a Europa ni a componentes: pasaría a Comprar.',
    'Precio por encima de 108,31 CNY: deja de cumplir el filtro de mantener (precio de venta para quien la tiene); la banda Vender de la regla a 12 meses empieza en 132,38 CNY.',
    'Reglas del DOE que dejen fuera los transformadores y la aparamenta: subiríamos el crecimiento de 2027e-2028e.',
    'Margen bruto del grupo por debajo del 29 % en un trimestre: bajaríamos el margen de toda la proyección.',
    'Inclusión de los equipos de red en el plan de la UE o una solicitud en HKEX con descuento: el bajista pasaría a ser el caso central o se retrasaría la compra.',
  ],
  kpis_seguimiento: [
    { kpi: 'Ventas de 2026 (objetivo +25 %)', nivel_actual: '17.762 M en 9M26 (+28,5 %)', umbral_alerta: '< 27.000 M en el avance de enero', por_que: 'Mide si las ventas alcanzan a los pedidos.' },
    { kpi: 'Margen bruto del grupo', nivel_actual: '30,9 % (3T26); 30,6 % (9M26)', umbral_alerta: '< 29 % en un trimestre', por_que: 'Mezcla de almacenamiento y precios de licitación.' },
    { kpi: 'Existencias', nivel_actual: '6.442 M (sep-26, +58 % desde dic)', umbral_alerta: '> 7.000 M en diciembre', por_que: 'Envíos al exterior sin aceptar.' },
    { kpi: 'Reglas del DOE (orden 14420)', nivel_actual: 'Sin publicar (plazo: 24-dic-2026)', umbral_alerta: 'Alcance a componentes o a equipos ya pedidos', por_que: 'Decide el escenario bajista y el veredicto de la regla 13.' },
    { kpi: 'Participación de HKSCC (Stock Connect)', nivel_actual: '17,91 % (sep-26)', umbral_alerta: '< 15 %', por_que: 'Presión vendedora del inversor extranjero.' },
  ],
};

export default {
  resumen,
  dcf_lectura: 'El DCF da 90,06 CNY por acción, un 9,5 % menos que el precio, con un WACC del 8,50 % y un crecimiento terminal del 1 %; el valor terminal pesa el 74 %. El DCF inverso dice que el precio de 99,55 CNY descuenta un crecimiento del 15,7 % anual en 2027-2031e frente a nuestro 11,4 %, o un margen EBITDA terminal del 18,5 % frente a nuestro 17,0 %, y una rentabilidad implícita del 7,7 %, por debajo del WACC y por encima de lo que pide el mercado (7,54 %). Es menos exigente que en octubre (16,6 % a 106,81 CNY) y queda por debajo de lo que esperan los analistas. La cifra que más mueve el resultado es la beta: con 1,0 (la del informe anterior) el DCF daría 96,69 CNY. Frente a la historia, nuestro base no es pesimista: Sieyuan creció un 25,4 % anual en 2021-2025, pero con la red china en expansión y EE. UU. abierto; ninguna de las dos cosas sigue igual, y el 3T26 muestra que el beneficio ya no sigue a las ventas.',
  escenarios_comentario: 'La asimetría sigue siendo desfavorable en el DCF: el alcista (112,53 CNY, +13,0 %) gana menos de lo que pierde el bajista (62,17 CNY, −37,5 %), con probabilidades de 25/50/25. El bajista no es extremo: crecimiento 6 puntos menor y margen 2,5 puntos más bajo, cerca de 2022 [A1]. El valor ponderado de los escenarios (88,71 CNY) queda un 10,9 % por debajo del precio. A 12 meses la asimetría es mejor (bajista 70,78 y alcista 169,97 CNY) porque el precio ya está por debajo del PER histórico.',
  valoracion_comentario: 'Pesos: DCF 50 %, escenarios 30 % y comparables 20 %. El DCF y los escenarios recogen el crecimiento, los márgenes y la caja; los comparables pesan menos porque mezclan estatales chinas con márgenes de la mitad (XJ, Pinggao, TBEA) y coreanas con acceso a EE. UU. (HD Hyundai, Hyosung, LS) [D7]. Sin transacciones con múltiplo publicado y sin suma de partes. El PER de los próximos doce meses de los comparables (mediana 19,7 veces) da 125,17 CNY y el EV/EBITDA de los últimos doce meses 114,60 CNY, por encima del DCF (90,06): el mercado chino paga a todo el sector más de lo que da un DCF con un WACC del 8,50 %. El puente parte del balance de septiembre de 2026: caja e inversiones líquidas de 8.327 M, deuda de 907 M, arrendamientos de 53 M, minoritarios de 445 M y participaciones de 129 M [A17]; el dividendo a cuenta (157 M) aún no se ha pagado y el precio todavía lo incluye [D32].',
};
