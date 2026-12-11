// Resumen ejecutivo (SAP, corte 2026-12-11: sin trimestre nuevo; precio, mercado, consenso, comparables y lo publicado sobre el ciberataque y el recorte de plantilla). Se escribe el último; cifras del motor tal cual.

const sintesis = `**La recomendación y por qué.** Comprar, con convicción baja. A 12 meses, con nuestra regla de múltiplos, el objetivo es de 237,08 EUR: +28,4 % ponderado y +29,0 % en el caso base (con dividendo) sobre el cierre de 186,60 EUR del 10-dic; queda un 2,7 % por debajo del objetivo medio de los analistas (243,65 EUR) [D44]. El valor intrínseco es de 199,64 EUR, un 7,0 % sobre el precio. A este precio la compra aguanta la regla de control (v2: 19,3 % y 17,3 %) y un BPA un 10 % peor (15,6 % y 16,2 %): es compra robusta (nivel A) hasta 187,73 EUR, con muy poco margen. La convicción es baja porque la regla con nuestro WACC da Mantener y solo la de la prima del mercado da Comprar: la diferencia es de tasa, no de cifras.

**El ciberataque, dos semanas después.** El 27-nov retrasamos la compra hasta que SAP aclarase si el código alterado en GitHub había llegado a sus productos. Según Handelsblatt, SAP ha dicho por carta a sus clientes que no tiene pruebas de que se alterara código y que avisará directamente a los afectados si los hay; no ve acceso a datos de clientes [D57, D58]. No ha aparecido ningún cliente afectado, ni demanda, ni actuación del BSI o de otro supervisor, y los analistas suben objetivos [D65, D67]. La aclaración es parcial (privada y no forense; la DSAG sigue sin respuesta pública [D59]), pero ya no hay un hecho pendiente con fecha que pueda mover el precio más de un 5 %: el veredicto de precio y noticias pasa a «no cambia», y volvería a «retrasa» si se confirmara código alterado en software entregado.

**Qué ha cambiado desde el 27-nov.** No hay trimestre nuevo; las cuentas del 3T26 se han vuelto a cotejar con el comunicado oficial [A19]. La acción ha caído un 4,6 % (de 195,64 a 186,60 EUR), menos que el software de EE. UU. (Salesforce −14,5 %, ServiceNow −13,9 %, Microsoft −10,4 %), arrastrada el 10-dic por la guía de Adobe [D53, D63]. El consenso baja el BPA un 1 % y el objetivo medio sigue en 243,65 EUR [D43, D44]. El recorte de 10.000-15.000 empleos sigue sin confirmar [D62]. Bund al 3,24 % y prima del mercado al 4,62 %. El objetivo baja de 243,74 a 237,08 EUR porque la regla parte de un PER más bajo; la rentabilidad sube por el precio.

**El negocio.** SAP es el ERP de las grandes empresas: 36.800 M de ingresos en 2025, un 86 % recurrentes, con un ROIC del 15,5 %, 6,5 puntos por encima del WACC [A1]. Su calidad sostiene el crecimiento del caso base (8,3 % anual): no necesita capital y el foso es de costes de cambio. El riesgo es de modelo: que los agentes de IA desplacen el cobro por usuario.

**Valoración.** El DCF da 204,87 EUR (WACC del 9,02 %) y el DCF inverso dice que el precio pide un crecimiento del 7,1 % anual hasta 2035, menos que nuestro base (8,3 %). Cotiza a 22,8 veces nuestro BPA de 2027e, lejos de su mediana adelantada (31,3 veces) y por encima de los comparables (16,9 veces). Con la prima de riesgo del mercado (4,62 %) el DCF sube a 239,73 EUR.

**Riesgos y catalizadores.** El primero es la IA: en el bajista (131,17 EUR, −29,7 %) el backlog frena y el margen se queda bajo. El ciberataque queda como riesgo de baja probabilidad y alto impacto. Catalizadores: los resultados del 28-ene-2027 con la contratación del 4T y la guía de 2027, un posible plan de reestructuración y la recompra (540.000 acciones la semana del 30-nov) [D56].

**Qué cambiaría la decisión.** Ampliar solo a 187,73 EUR o menos (nivel A; hasta 196,26 EUR sería nivel B, con tope del 4 %). Para quien la tiene, se mantiene mientras cotice por debajo de 217,73 EUR (filtro de mantener: el precio de venta); la banda de venta de la regla a 12 meses empieza en 266,20 EUR. Un backlog por debajo del +22 % a divisa constante en el 4T o la confirmación de código alterado en productos nos harían rehacer el informe.`;

export const resumen = {
  recomendacion: 'Comprar',
  conviccion: 'Baja',
  justificacion_recomendacion: null,
  horizonte: '12 meses',
  sintesis,
  tesis: `SAP es el sistema de gestión (ERP) de la mayoría de las grandes empresas del mundo y está a mitad de su paso a la nube: la nube crece un 25 % en nueve meses y el current cloud backlog (24.144 M, +26 % a divisa constante) cubre el año próximo [A14]. El 86 % de los ingresos es recurrente y el margen sube.

Tras las ventas del software de noviembre y diciembre, el precio (186,60 EUR) descuenta un crecimiento del 7,1 % anual hasta 2035, menos que nuestro base (8,3 %), y cotiza a 22,8 veces el BPA de 2027e, lejos de su historia (31,3 veces). A 12 meses la regla da +28,4 % y el valor intrínseco queda un 7,0 % por encima.

Para comprar hay que creer que la IA amplía el ERP en vez de abaratarlo y que la contratación del 4T sostiene la aceleración de 2027. El ciberataque, sin clientes afectados conocidos dos semanas después, ya no retrasa la compra [D57].`,
  vision_diferencial: {
    mercado_descuenta: 'Un crecimiento de los ingresos del 7,1 % anual hasta 2035 o un margen EBITDA del 33 %; el objetivo medio de los analistas (243,65 EUR) queda un 30,6 % por encima del precio [D44].',
    nuestra_vision: 'Crecimiento del 8,3 % y margen del 36 %, con un BPA en línea con el consenso (−0,5 % en 2028e). Somos más prudentes con el coste de capital (WACC del 9,02 % frente al 8,09 % que implica la prima del mercado) y con la contratación del 4T.',
    por_que: 'La diferencia con el mercado está en el múltiplo: dos ventas del sector han bajado el PER a 22,8 veces sin cambio en las cifras, y la recompra aprovecha las caídas [D56].',
  },
  a_favor: [
    '**Backlog que no frena**: 24.144 M, +26 % a divisa constante en el 3T26 [A14].',
    '**Analistas al alza**: Jefferies (260 EUR) y Bank of America (247 EUR) suben objetivo en diciembre; 24 comprar y ningún vender [D44, D67].',
    '**Recompras**: 12,18 M acciones en el programa y ≈ 5.200 M pendientes hasta 2027 [D56].',
    '**Migración forzada**: el mantenimiento estándar de ECC termina en diciembre de 2027 [B13].',
    '**Caída de sector, no propia**: −4,6 % desde el 27-nov frente a −14,5 % de Salesforce y −10,4 % de Microsoft [D53].',
  ],
  en_contra: [
    '**Margen robusto mínimo**: la compra solo es robusta hasta 187,73 EUR y el valor intrínseco queda un 7,0 % sobre el precio.',
    '**Ciberataque aclarado a medias**: carta privada a clientes, sin informe público [D57, D59].',
    '**2027 más exigente**: el director financiero avisa del riesgo en la contratación del 4T [A17, D66].',
    '**Rotación en la cúpula**: Saueressig sale en marzo, tras Alam y otras tres salidas desde 2024 [D49].',
    '**Riesgo de la IA**: el bajista vale 131,17 EUR (−29,7 %).',
  ],
  que_vigilar: `La tesis depende de que el backlog de nube siga creciendo por encima del 20 % a divisa constante después de la ola de migraciones de ECC y de que los gastos crezcan al 80-90 % de los ingresos en 2027. Las señales de que no ocurre: un backlog del 4T por debajo del 22 % el 28-ene, un margen bruto de nube por debajo del 73 % o la confirmación de que el código alterado del ciberataque llegó a productos de clientes.`,
  cambiaria_recomendacion: [
    'Si SAP, el BSI o un cliente confirman código alterado en software o servicios entregados, o aparece una demanda o una investigación de un supervisor, el veredicto de precio y noticias vuelve a «retrasa» y rehacemos el informe antes de cualquier compra.',
    'Ampliar es nivel A hasta 187,73 EUR y nivel B hasta 196,26 EUR; por encima de 199,64 EUR (valor intrínseco) pasaríamos a Mantener.',
    'Quien la tiene la mantiene hasta 217,73 EUR (filtro de mantener: precio de venta). La banda de venta de la regla a 12 meses empieza en 266,20 EUR.',
    'Si el current cloud backlog del 4T crece menos de un 22 % a divisa constante o la guía de 2027 no acelera los ingresos, revisaríamos el caso base hacia el bajista.',
  ],
  kpis_seguimiento: [
    { kpi: 'Current cloud backlog (divisa constante)', nivel_actual: '24.144 M, +26 % (sep-26); guía del 4T: «un 24 % o así» en la parte alta', umbral_alerta: '< +22 % en el 4T26', por_que: 'Anticipa la nube de 2027 y la aceleración de los ingresos.' },
    { kpi: 'Ingresos de la Cloud ERP Suite', nivel_actual: '+29 % (3T26)', umbral_alerta: '< +20 %', por_que: 'Mide la migración de ECC.' },
    { kpi: 'Margen bruto de nube (NIIF)', nivel_actual: '73,9 % (3T26)', umbral_alerta: '< 73 %', por_que: 'Mide el coste de la IA.' },
    { kpi: 'Investigación del ciberataque', nivel_actual: 'Sin pruebas de código alterado ni de acceso a datos de clientes (carta a clientes, 8-dic)', umbral_alerta: 'Código alterado en productos entregados, cliente afectado o demanda', por_que: 'Devolvería el veredicto de precio y noticias a «retrasa».' },
    { kpi: 'Beneficio operativo no NIIF', nivel_actual: 'Guía 2026: 11.800-12.200 M (mantenida el 21-oct)', umbral_alerta: 'Guía 2027 de gastos por encima del 90 % del crecimiento', por_que: 'Sostiene la expansión del margen.' },
  ],
  confianza: 'Media',
};
