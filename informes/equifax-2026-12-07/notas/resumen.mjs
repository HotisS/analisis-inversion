// Resumen ejecutivo (Equifax, corte 2026-12-07). Se escribe el último; cifras del motor tal cual.
export const resumen = {
  recomendacion: 'Vender',
  conviccion: 'Baja',
  justificacion_recomendacion: `La regla a 12 meses da Mantener: la rentabilidad ponderada es del 30,7 % (base 24,9 %), pero el valor intrínseco (166,62 USD) queda por debajo del precio (178,77). Nos apartamos hacia Vender por dos razones que la regla no recoge. Primera, la calidad: el ROIC del grupo (9,3 %) está por debajo del WACC (10,14 %), −0,8 puntos, y el método exige al menos 4,5 puntos para mantener una posición; no es una diferencia de redondeo, el ROIC lleva cuatro años por debajo del 10 % y Círculo de Crédito se paga a 12,1 veces el EBITDA. Segunda, el valor: el DCF (151,71) queda un 15,1 % por debajo del precio y, con nuestro coste de capital, los escenarios pierden mucho más de lo que ganan (asimetría de 0,15). La rentabilidad a 12 meses sale alta porque decide la regla v3 (la mediana histórica está a 1,76 veces el PER actual, con el umbral en 1,8), que sube el múltiplo; con la v2 de control es del 18,6 %.`,
  horizonte: '12 meses',
  sintesis: `**La recomendación y por qué.** Vender, con convicción baja. La regla a 12 meses da Mantener: objetivo ponderado de 231,45 USD (+30,7 % con el dividendo; base +24,9 %) frente a 178,77 USD, pero el valor intrínseco es de 166,62 USD (−6,8 %), y el objetivo medio de los analistas, 206,55 USD [D4]. Vendemos porque Equifax no pasa la calidad que el método pide para mantener: ROIC del 9,3 % frente a un WACC del 10,14 %, −0,8 puntos frente a un mínimo de 4,5. La convicción es baja porque las reglas discrepan (con la prima del mercado el valor sube a 184,58 USD, +3,2 %) y la rentabilidad a 12 meses es alta; subiría con una orden de la FHFA sobre el informe doble y bajaría si el ROIC menos el WACC se acercara a 4,5 puntos.

**Qué ha cambiado desde el 28-oct.** Casi nada en el negocio: no hay 8-K nuevo, la guía es la de octubre y nuestro BPA es el mismo [A38]. El precio sube un 1,7 % (de 175,71 a 178,77), el WACC baja 7 pb por la beta y el valor intrínseco pasa de 160,03 a 166,62. La FHFA aprobó FICO 10T el 24-nov, pero sigue sin decidir el informe doble [B16, B15].

**El negocio.** El valor está en Workforce Solutions: The Work Number tiene 223 millones de registros activos (+12 %) y un margen EBITDA ajustado del 51,4 % en el 3T26 [A29, A28]. La debilidad es el capital: el ROIC cae del 14,3 % de 2020 al 9,3 % de 2025 por compras caras; sin fondo de comercio sería del 29,5 %. **Sostenibilidad del crecimiento: en parte**: es un negocio de activos ligeros cuyo crecimiento depende en buena parte del precio, y el precio está bajo el regulador hipotecario, una demanda antimonopolio y la verificación con permiso del consumidor [B56, B50, B48].

**Sector y ciclo.** La hipoteca sigue en contracción: el tipo a 30 años está en el 7,21 % [B30], Fannie Mae espera 1,86 billones de originaciones en 2027 [B29] y el director financiero, «un dígito alto» menos [A35]. El informe doble costaría unos 80 M de ingresos y 38 M de margen según la empresa [A29].

**Equipo y gobierno.** Resta poco: presidente independiente y un 90 % de consejeros independientes, pero los directivos vendieron 35,84 M USD en 12 meses (27,56 M el consejero delegado) y compraron 0,46 M, todo con planes 10b5-1 [C23, C14].

**Valoración.** El DCF da 151,71 USD; los comparables, 214,61; la suma de partes, 184,44; los escenarios, 148,57. El DCF inverso dice que el precio descuenta un crecimiento del 7,6 % anual y un margen del 38,4 %, frente al 5,5 % y el 34,7 % de nuestro base: paga una recuperación que la empresa no espera en 2027. El objetivo a 12 meses supera al valor intrínseco en un 39 % porque la regla sube el PER de 18,9 a 20,8 veces; con la v2 de control la ponderada es del 18,6 %.

**Riesgos y catalizadores.** El informe doble (−3 % del valor, estimación propia), la presión de precios sobre la verificación (hacia el bajista, −43,8 %) y medio punto más de WACC (−8,5 %). Fechas: decisión de la FHFA sin fecha, cierre de Círculo de Crédito en el 4T26, Medicaid desde el 1-ene-2027 [B47] y resultados el 3-feb-2027 [D4].

**Qué cambiaría la decisión.** La venta sale de la calidad, no del precio: la señal de cartera es Vender a cualquier precio mientras el ROIC menos el WACC siga por debajo de 4,5 puntos. Sin la calidad, el filtro numérico de mantener aguanta hasta 196,02 USD; la banda de venta de la regla a 12 meses (ponderada ≤ −10 %) empieza en 259,58 USD. Los números darían Comprar por debajo de 166,62 USD, con la calidad aún en contra.`,
  tesis: `Equifax es dos negocios. Workforce Solutions verifica empleo e ingresos con 223 millones de registros activos que aportan los propios empleadores; gana un 51,4 % de margen EBITDA ajustado y crece con la verificación pública y Talent Solutions [A28, A29]. El resto, la agencia de crédito de EE. UU. y la internacional, vive del ciclo hipotecario y del crédito al consumo, con la reventa de FICO sin margen inflando el crecimiento [A29].

A 178,77 USD el precio descuenta un crecimiento del 7,6 % anual y un margen del 38,4 % en 2027-2035, por encima de nuestro caso base sin recuperación hipotecaria. Cotiza a 11,4 veces el EBITDA de los próximos 12 meses y a 18,9 veces nuestro BPA ajustado de 2027e, por encima de TransUnion, FICO y First Advantage y lejos de su PER de 2021-2025 [D3, D20].

El mercado tiene razón en que el modelo de tres agencias en hipotecas está en cuestión y en que el capital de Equifax rinde por debajo de su coste: el ROIC del 9,3 % no cubre el WACC del 10,14 % [B18, A1]. Para invertir hay que creer que Workforce Solutions mantiene precio y margen frente a los agregadores y a los reguladores, y que el múltiplo vuelve a subir. Con la calidad del método, esa apuesta no se sostiene en cartera.`,
  vision_diferencial: {
    mercado_descuenta: 'Un Equifax que crece un 7,6 % anual con un margen que sube al 38,4 %: el marco orgánico de la dirección o una recuperación hipotecaria, sin castigo por el informe doble. Los analistas suben objetivos desde octubre (media de 206,55 USD).',
    nuestra_vision: 'Sin recuperación hipotecaria, el negocio sin FICO crece un 6-7 % y el margen sube medio punto al año: el DCF da 151,71 USD. El BPA ajustado sí crece (10,63 USD en 2028e), pero el capital invertido no rinde su coste.',
    por_que: 'La dirección espera menos originaciones en 2027 y no da guía hasta febrero [A35]; el consenso de BPA de 2027 bajó de 10,10 a 9,49 en 90 días [D4]; el ROIC lleva cuatro años por debajo del 10 %; y la decisión de la FHFA sobre el informe doble está pendiente [B15].',
  },
  a_favor: [
    '**Foso en verificación**: 223 millones de registros activos y margen EBITDA del 51,4 % en Workforce Solutions [A29, A28].',
    '**Buen 3T26**: ingresos +10 % y BPA ajustado de 2,26 USD frente a 2,20 de consenso [A28].',
    '**Costes**: el margen sin FICO sube 100 pb en 2026 con la IA, y la guía de BPA se mantiene pese a la hipoteca [A29].',
    '**Contratos públicos**: más de 550 M de valor anual firmados, con efecto sobre todo en 2027 [A35].',
    '**Regla a 12 meses**: ponderada del 30,7 % y base del 24,9 % con la v3 (18,6 % con la v2).',
  ],
  en_contra: [
    '**Calidad**: ROIC del 9,3 % frente a un WACC del 10,14 % (−0,8 puntos; el método pide 4,5 para mantener).',
    '**Valor intrínseco por debajo del precio**: 166,62 USD (−6,8 %); el DCF, 151,71 (−15,1 %).',
    '**El precio pide más que nuestro base**: 7,6 % de crecimiento anual frente al 5,5 %.',
    '**Hipoteca en contracción**: originaciones «un dígito alto» más bajas en 2027 y sin guía hasta el 3-feb [A35, D4].',
    '**Ventas de directivos**: 35,84 M USD en 12 meses frente a 0,46 M de compras [C23].',
  ],
  que_vigilar: 'La tesis depende de que el precio y el margen de Workforce Solutions aguanten y de que el ROIC deje de caer. Un margen EBITDA ajustado de la división por debajo del 50 % (51,4 % en el 3T26) en dos trimestres, contratos públicos perdidos frente a agregadores o una orden de la FHFA sobre el informe doble dirían que el foso se estrecha.',
  cambiaria_recomendacion: [
    'Si el ROIC menos el WACC vuelve a 4,5 puntos o más (hoy −0,8), pasaríamos a Mantener; el filtro numérico de mantener aguanta hasta 196,02 USD.',
    'Si Hotis mantiene su decisión de conservarla, la regla a 12 meses da Mantener; la banda de venta de la regla (ponderada ≤ −10 %) empieza en 259,58 USD.',
    'Por debajo de 166,62 USD (valor intrínseco) los números darían Comprar; seguiría fallando la calidad.',
    'Si la FHFA descarta el informe doble y las consultas hipotecarias vuelven a crecer, revisaríamos el caso base al alza.',
  ],
  kpis_seguimiento: [
    { kpi: 'ROIC menos WACC', nivel_actual: '−0,8 puntos (2025)', umbral_alerta: '≥ 4,5 para volver a mantener', por_que: 'Requisito de calidad del método.' },
    { kpi: 'Margen EBITDA ajustado de Workforce Solutions', nivel_actual: '51,4 % (3T26) [A28]', umbral_alerta: '< 50 %', por_que: 'Es el negocio que sostiene el valor.' },
    { kpi: 'Margen EBITDA ajustado sin FICO', nivel_actual: '33,8-34,1 % (guía 2026) [A29]', umbral_alerta: '< 34 % en la guía de 2027 (3-feb)', por_que: 'El caso base sube medio punto al año.' },
    { kpi: 'Decisión de la FHFA sobre el informe doble', nivel_actual: 'Pendiente; FICO 10T aprobada el 24-nov [B15, B16]', umbral_alerta: 'Informe doble o único con fecha', por_que: 'Es el bajista.' },
    { kpi: 'Deuda neta ajustada / EBITDA', nivel_actual: '2,4 veces', umbral_alerta: '> 3,0 veces tras Círculo', por_que: 'Rating BBB y recompras [D22].' },
  ],
  confianza: 'Media',
};
