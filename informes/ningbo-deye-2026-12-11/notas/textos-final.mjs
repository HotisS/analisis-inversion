// Textos finales del analista (Ningbo Deye, corte 2026-12-11): objetivo a 12 meses (textos que lee propio.mjs),
// valoración, riesgos, catalizadores, preguntas y resumen. Cifras del motor del 11-dic; hechos con cita de la letra de la nota.

export const just12m = {
  Bajista: 'Ciclo como el de 2023 agravado por el incendio y Europa: ventas de 2027e un 13 % por debajo de 2026e (21.270 M) y +4 % en 2028e (22.120 M), margen EBITDA del 22 %: EBITDA de 4.870 M, amortización de 400 M, resultado financiero de +150 M e impuestos del 14 %: beneficio de ≈ 3.970 M sobre 1.270,4 M de acciones (3,13 CNY).',
  Base: 'Ventas de 33.405 M en 2028e (+22 % en 2027e y +12 % en 2028e sobre los 24.450 M de 2026e) y margen EBITDA del 26 %: EBITDA de 8.685 M, amortización de 600 M, resultado financiero de +200 M (caja de ≈ 12.000 M) e impuestos del 14 %: beneficio de ≈ 7.120 M (5,61 CNY). Cuadra con 9M26: EBIT de ≈ 4.700 M y beneficio de 4.272 M [A16].',
  Alcista: 'Almacenamiento comercial (fábrica de 16 GWh) y emergentes tiran más: ventas de 36.925 M (+28 % y +18 %) con margen EBITDA del 28 %: EBITDA de 10.340 M y beneficio de ≈ 8.535 M (6,72 CNY), todavía un 6 % por debajo del consenso de 2028e (7,13 CNY) [D2].',
};

export const per_excluidos = 'Historia adelantada (precio de cierre de cada año ÷ BPA real del año siguiente, todo por acción de hoy): 2021 39,59 ÷ 1,29 = 30,7 (fuera: burbuja solar); 2022 67,06 ÷ 1,52 = 44,1 (fuera: burbuja; la acción cayó después un 77,5 %); 2023 30,58 ÷ 2,44 = 12,5; 2024 43,27 ÷ 2,51 = 17,2; 2025 61,57 ÷ 4,66 (nuestro BPA de 2026e) = 13,2. Mediana 13,21, mínimo 12,53 y media 14,33 (2023-2025). PER actual: 67,50 ÷ 5,28 (nuestro BPA de 2027e) = 12,78 [D1, A1, A2, A3].';

export const diferencia_consenso = 'Nuestro BPA de 2027e (5,28) queda un 11,6 % por debajo de la media de los cinco brókeres que escribieron tras el 3T26 (5,97) y el de 2028e (5,61), un 21,3 % por debajo (7,13) [D2]. La diferencia es de ventas y de margen: los brókeres esperan 38.986 M de ventas y 10.904 M de EBITDA en 2028e (margen del 28 %); nosotros 33.405 M y 8.685 M (26 %), porque frenamos el crecimiento tras el pico de 2026 y bajamos el margen por la mezcla de baterías (margen bruto del 26-28 %), la competencia y Europa [A17, A18]. El precio base (72,93 CNY) queda un 46 % por debajo del objetivo medio publicado (135,48 CNY), que es de septiembre, anterior al 3T26 y probablemente en parte sin ajustar a la ampliación liberada de mayo [D3]. La mayor parte de la distancia es del múltiplo: los brókeres chinos aplican 15-20 veces y la regla común, la mediana adelantada de 13,2.';

export const objetivo_comentario = 'El objetivo a 12 meses (ponderado 65,45 CNY, +1,2 % con el dividendo; base 72,93 CNY, +12,3 %) queda por debajo del valor intrínseco (76,28 CNY): el negocio vale algo más que el precio, pero la rentabilidad del próximo año no llega al 15 % que pide comprar. El base sube por crecimiento del beneficio y dividendo, sin revalorización: el PER actual (12,8) ya está en la mediana adelantada de 2023-2025 (13,2). El bajista pesa un 30 % (antes 25 %) porque al ciclo de 2023 se suman el incendio de Beilun y el plan europeo contra la dependencia de China en inversores [A23, B11]. Lo que haría subir la acción: un 4T26 y un avance anual sin daño del incendio y un 2027e como el que esperan los brókeres. El primer dato con fecha es el avance del beneficio anual, antes del 31-ene-2027 si varía más del 50 % [D10].';

const riesgos = {
  items: [
    { riesgo: 'Fin del pico de demanda y ciclo de existencias en los distribuidores', tipo: 'Mercado', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−44 % (escenario bajista)', mitigante: 'Diversificación en más de 160 países y peso creciente del comercial e industrial; caja neta de ≈ 12.000 M [A9, A16].', senal: 'Caída de ventas trimestrales frente al trimestre anterior con existencias por encima de 5.000 M (4.549 M en sep-26)' },
    { riesgo: 'Incendio de Beilun (10-dic): parada de producción, sanción y pérdidas sin cuantificar', tipo: 'Operativo', probabilidad: 'Alta', impacto: 'Medio', efecto_valor: '−3 % a −10 %', mitigante: 'El fuego afectó a un taller y a la fábrica vecina; Deye tiene más plantas en Ningbo (Cixi, Haiyan) y arranca Malasia en enero de 2027 [A23, D22, B13].', senal: 'Anuncio de la evaluación de pérdidas, orden de parada de la planta o sanción de seguridad laboral' },
    { riesgo: 'Plan de la UE contra la dependencia de China en inversores (aranceles, cuotas o exclusión)', tipo: 'Regulatorio', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−15 % (pérdida de la mitad de Europa)', mitigante: 'Europa es el 32,7 % de las ventas y el resto crece; planta en Malasia [A9, B13].', senal: 'Propuesta legal de la Comisión (hacia mediados de 2027) o medidas en semanas sobre contratos públicos [B11, D23]' },
    { riesgo: 'Guerra de precios entre fabricantes chinos', tipo: 'Competencia', probabilidad: 'Alta', impacto: 'Medio', efecto_valor: '−10 % por cada 2 puntos de margen EBITDA', mitigante: 'Margen bruto del 48,75 % en el inversor de almacenamiento en 9M26 [A17].', senal: 'Margen bruto del grupo por debajo del 33 % en un trimestre (34,51 % en el 3T26)' },
    { riesgo: 'Yuan fuerte y pérdidas de cambio', tipo: 'Financiero', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−3 % a −5 %', mitigante: 'Coberturas a plazo y fabricación en Malasia; el euro está a 7,24 CNY [A9, D8].', senal: 'Pérdidas de cambio por encima de 300 M en un semestre' },
    { riesgo: 'Dilución y descuento de la salida a Hong Kong', tipo: 'Gobierno', probabilidad: 'Media', impacto: 'Bajo', efecto_valor: '−3 % a −8 %', mitigante: 'La emisión entra a precio de mercado y aporta caja; la familia mantiene el control [D14].', senal: 'Folleto definitivo con tamaño superior al 10 % del capital o descuento H/A superior al 25 %' },
    { riesgo: 'Celdas de litio más caras y menos devolución del IVA a la exportación', tipo: 'Operativo', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−5 %', mitigante: 'Proveedores chinos alternativos; precio de venta de las baterías revisable [A18, B13].', senal: 'Margen bruto de las baterías por debajo del 24 %' },
    { riesgo: 'Concentración en distribuidores y mercados frágiles (Pakistán, Líbano, Ucrania, Irak)', tipo: 'Comercial', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '−5 %', mitigante: 'Cobro adelantado o a 40-90 días; el primer cliente es el 10 % de las ventas [B2].', senal: 'Deterioros de crédito por encima de 150 M en un año (91 M en 9M26) [A16]' },
  ],
  premortem: 'Diciembre de 2029: Deye vale un 40 % menos. Lo que pasó: el incendio de Beilun paró la planta de inversores dos meses y la inspección de seguridad retrasó el proyecto de un millón de inversores; Deye perdió la campaña de invierno de 2027 frente a Sungrow, GoodWe y Sigenergy. A la vez, el pico de 2026 resultó ser de existencias: Ucrania firmó un alto el fuego y los distribuidores europeos, llenos tras el invierno, dejaron de pedir dos trimestres, como en 2023. La UE aprobó a finales de 2027 cuotas y aranceles a los inversores chinos y varios países exigieron equipos sin conexión a nubes chinas: Deye perdió la mitad de Europa. Los rivales chinos, con fábricas vacías, bajaron precios un 20 % y el margen EBITDA cayó al 20 %. El beneficio de 2028 volvió a los 3.000 M de 2025 y el mercado pasó de 13 a 10 veces. Las señales que lo habrían anticipado: el anuncio de pérdidas del incendio, existencias por encima de 5.000 M con ventas trimestrales a la baja, el margen bruto por debajo del 33 % y la propuesta legal de Bruselas.',
  ia: {
    exposicion: 'Baja', sentido: 'Mixto', efecto_valor: '+2 % a −2 %',
    comentario: 'Deye vende hardware de electrónica de potencia y baterías: la IA no sustituye el producto ni el canal de instaladores. Le favorece por dos vías indirectas: los centros de datos tensionan las redes y suben el precio de la electricidad, lo que mejora la rentabilidad del almacenamiento comercial, y su nube ya usa algoritmos para comprar y vender electricidad según el precio dinámico [B4]. Le perjudica que la IA abarate el diseño de inversores para competidores nuevos y que la ciberseguridad de los equipos conectados (el argumento de la UE) gane peso con ataques automatizados [B6, B11]. Ninguna de las dos mueve el valor más de un 2 % en 3-5 años. Señal: ventas de almacenamiento a centros de datos o, en contra, incidentes de seguridad en inversores conectados.',
  },
  confianza: 'Media',
};

const catalizadores = {
  items: [
    { fecha: 'dic-2026 a ene-2027', evento: 'Evaluación de pérdidas del incendio de Beilun y decisión de las autoridades', efecto: 'Días de parada, daños y posible sanción; la empresa dijo que lo publicará [A23, D21]', probabilidad: 'Alta', sentido: '−' },
    { fecha: 'antes del 31-ene-2027', evento: 'Avance del beneficio de 2026', efecto: 'Obligatorio si varía más del 50 %; 9M26 ya +82 %. Confirmará el 4T26 [D10, D16]', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: 'ene-2027', evento: 'Arranque de la fábrica de Malasia', efecto: 'Producción fuera de China para Europa y EE. UU. [B13]', probabilidad: 'Media', sentido: '+' },
    { fecha: '≈ 28-ene-2027', evento: 'Caducidad de la solicitud de acciones H (seis meses desde el 28-jul)', efecto: 'Renovación, salida a bolsa con dilución o abandono [D14]', probabilidad: 'Media', sentido: '+/−' },
    { fecha: 'abr-2027', evento: 'Resultados de 2026 y dividendo final', efecto: 'Al menos el 70 % del beneficio en efectivo según el plan 2026-2028; 1,6 CNY ya pagados [A21, A12]', probabilidad: 'Alta', sentido: '+' },
    { fecha: 'mediados de 2027', evento: 'Propuesta legal de la UE para reducir la dependencia de China (inversores e imanes)', efecto: 'Aranceles, cuotas o exclusión de contratos públicos; algunas medidas podrían llegar antes [B11, D23]', probabilidad: 'Media', sentido: '−' },
  ],
  confianza: 'Media',
};

const preguntas = {
  items: [
    { tema: 'Incendio', pregunta: '¿Qué parte de la producción de inversores sale del taller afectado de Beilun, cuántos días estará parado y qué cubre el seguro?', por_que: 'Es el hecho pendiente que retrasa cualquier decisión (regla 13) [A23].' },
    { tema: 'Existencias del canal', pregunta: '¿Cuántas semanas de existencias tienen hoy sus distribuidores y qué parte de las existencias propias (4.549 M a 30-sep) es producto terminado en tránsito?', por_que: 'Las existencias crecieron un 155 % en nueve meses frente a ventas +94 % [A16].' },
    { tema: 'Europa', pregunta: '¿Qué parte de las ventas europeas va a proyectos con fondos públicos y qué se puede fabricar en Malasia si la UE impone cuotas o aranceles?', por_que: 'Europa es el 32,7 % de las ventas y fue la región que más creció en el 3T26 [A9, B12].' },
    { tema: 'Margen de la batería', pregunta: '¿Cómo se fija el precio de las baterías frente al de la celda y cuánto resta el recorte de la devolución del IVA a la exportación?', por_que: 'Las baterías ya son el 46,5 % de las ventas con un margen bruto del 26-28 % [A18].' },
    { tema: 'Salida a Hong Kong', pregunta: '¿Se renovará la solicitud de acciones H que caduca a finales de enero y para qué hace falta con ≈ 12.000 M de caja neta?', por_que: 'Dilución y posible descuento [D14].' },
    { tema: 'Conferencia del 3T26', pregunta: '¿Qué se dijo en la conferencia del 26-nov sobre el 4T26 y 2027? No hemos encontrado la transcripción.', por_que: 'Sin guía publicada de 2027 [D25].' },
  ],
  confianza: 'Media',
};

const sintesis = `**La recomendación y por qué.** Mantener, con convicción media. El objetivo a 12 meses es de 65,45 CNY (ponderado) y 72,93 CNY en el caso base, frente a un precio de 67,50 CNY: la rentabilidad a 12 meses, con el dividendo, es del 1,2 % ponderada y del 12,3 % en el base, lejos del 15 % que pide comprar. El valor intrínseco (76,28 CNY, +13,0 %) supera el precio, pero el bajista (32,55 CNY a 12 meses) pesa un 30 %. Para quien la tiene, la acción no pasa el filtro de mantener por encima de 62,14 CNY. Compraríamos por debajo de 53,77 CNY (nivel A) o de 56,21 CNY (nivel B). Además, el incendio del 10-dic retrasa cualquier decisión hasta conocer las pérdidas. La convicción es media porque las reglas discrepan (la absoluta, la relativa y la de valor intrínseco darían comprar; la de 12 meses, mantener) y el incendio y Bruselas añaden riesgos sin cifra; subiría con un avance anual que confirme el 4T26 y unas pérdidas del incendio pequeñas, y bajaría con una parada larga de Beilun o medidas de la UE sobre el mercado privado.

**El negocio.** Deye es el primer fabricante mundial de inversores de almacenamiento residencial (20,6 % por ingresos) y vende las baterías al mismo cliente [B1]. En 9M26 vendió 17.180 M CNY (+94 %), con baterías ya en el 46,5 % [A16, A18]. Su margen EBITDA del 29,6 % de 2025 duplica el de los comparables y el circulante es negativo, por eso el ROIC es altísimo (ROIC − WACC de 174,5 puntos en el motor) [A9]. La sostenibilidad del crecimiento es «Sí»: crecer un 10,4 % anual en 2027-2031e apenas pide capital y supone perder cuota (del 10,2 % al 8,1 %).

**Sector y ciclo.** Fase alta: las exportaciones chinas de inversores subieron un 66 % en septiembre, con Europa +111 % [B12]. El canal ya cayó un 59 % en dos trimestres en 2023 [A3]. Desde mayo la UE excluye los inversores chinos de sus fondos y el 10-dic anunció un plan contra la dependencia de China en el que los inversores van primero [B6, B11].

**Finanzas.** 3T26 en línea: ventas de 6.539 M (+97,5 %) y beneficio de 1.555 M (+88,5 %), con el margen bruto en el 34,51 % [A16, A19]. Caja neta de ≈ 12.000 M tras el dividendo y la recompra. Señales a vigilar: existencias +155 % y efectos a pagar +4.860 M en nueve meses [A16].

**Equipo y gobierno.** Control familiar del 58 %; mismo consejo reelegido el 3-dic, plan de dividendos de al menos el 70 % del beneficio en 2026-2028 y recompra de 200 M terminada [C11, C12, A21, A20]. Pendiente: la emisión en Hong Kong.

**Valoración.** El DCF da 80,54 CNY con un WACC del 8,98 % y un terminal del 1 %. El precio descuenta un crecimiento del 5,9 % anual en 2027-2031e frente a nuestro 10,4 %. PER de los próximos doce meses de 11,4, cerca de la mediana de los comparables (12,4). Nuestro BPA de 2028e (5,61) queda un 21 % bajo el consenso.

**Riesgos y catalizadores.** Ciclo (bajista −44 %), incendio y Europa. Catalizadores: pérdidas del incendio, avance anual antes del 31-ene, Malasia y la propuesta legal de la UE hacia mediados de 2027.

**Qué cambiaría la decisión.** Comprar por debajo de 53,77 CNY con el incendio aclarado; vender por la regla por encima de 75,93 CNY; para quien la tiene, vender por encima de 62,14 CNY.`;

const resumen = {
  recomendacion: 'Mantener', conviccion: 'Media',
  justificacion_recomendacion: 'La regla a 12 meses da Mantener: ponderada del 1,2 % y base del 12,3 %, con el bajista al 30 %. Las reglas absoluta, relativa y de valor intrínseco darían comprar (valor intrínseco de 76,28 CNY, +13,0 %), pero no deciden. No pasa el filtro de mantener (ponderada < 10 %): para quien la tiene, vender por encima de 62,14 CNY. Con un BPA un 10 % menor la ponderada cae al −8,4 %. Convicción media: el negocio es de calidad y la caja holgada, pero el incendio y Bruselas añaden riesgos sin cifra.',
  horizonte: '12 meses',
  sintesis,
  tesis: 'Deye es el mayor fabricante del mundo de inversores de almacenamiento para hogares (20,6 % del mercado por ingresos en 2025) y vende la batería al mismo cliente: en 9M26 las baterías ya son el 46,5 % de las ventas [B1, A18]. Con un margen EBITDA del 28-30 %, el doble que sus rivales, un circulante negativo y una caja neta de ≈ 12.000 M, ha multiplicado el beneficio por 5,5 en cuatro años sin compras y se compromete a repartir al menos el 70 % [A9, A21].\n\nEl precio (67,50 CNY) descuenta un crecimiento del 5,9 % anual en 2027-2031e y cotiza a 11,4 veces el beneficio de los próximos doce meses, cerca de la mediana de los comparables (12,4). El mercado no paga el +82 % de 2026 porque cree que es un pico, y desde octubre ha sumado dos motivos: el plan europeo contra la dependencia de China y el incendio de Beilun [B11, A23].\n\nEl negocio vale más que el precio, pero no lo bastante para un año en el que el bajista ha ganado peso. Para invertir hay que creer que 2027 no repetirá 2023 y que el incendio no para la producción: con el caso base la acción rinde un 12 % en un año; con el bajista pierde la mitad.',
  vision_diferencial: {
    mercado_descuenta: 'Que 2026 es un pico de demanda y que el beneficio se estancará: crecimiento implícito del 5,9 % anual en 2027-2031e y PER de 11,4 veces los próximos doce meses. Los brókeres, en cambio, esperan +28 % de ventas en 2027e y un BPA de 7,13 CNY en 2028e [D2].',
    nuestra_vision: 'Entre los dos: el beneficio crecerá en 2027e (+13 %) pero menos que lo que esperan los brókeres, porque el margen baja por la mezcla de baterías, la competencia y Europa. El DCF vale 80,54 CNY y el base a 12 meses 72,93 CNY; el error del mercado no es grande.',
    por_que: 'La historia de 2023 enseña que el canal de distribuidores amplifica los ciclos y los rivales chinos tienen capacidad sobrante. La diferencia con el consenso es de margen y múltiplo, no de demanda: no compramos los 15-20 veces que aplican los brókeres chinos.',
  },
  a_favor: [
    '**Líder mundial** en inversores de almacenamiento residencial, con el 20,6 % del mercado por ingresos [B1].',
    '**3T26 en línea**: ventas +97,5 % y beneficio +88,5 % [A16].',
    '**Caja neta de ≈ 12.000 M CNY**, el 14 % de la capitalización [A16].',
    '**Dividendo comprometido**: al menos el 70 % del beneficio en 2026-2028, aprobado con el 99,99 % [A21, C12].',
    '**Exportaciones al alza**: inversores chinos +66 % en septiembre y Europa +111 % [B12].',
  ],
  en_contra: [
    '**Incendio de Beilun** del 10-dic: 3 muertos y 33 heridos; pérdidas sin publicar [A23, D22].',
    '**Plan de la UE** contra la dependencia de China en inversores (10-dic) [B11].',
    '**Ciclo del canal**: −59 % de ventas trimestrales en dos trimestres de 2023; existencias +155 % en 9M26 [A3, A16].',
    '**Margen a la baja**: margen bruto del 3T26 del 34,51 %, 5,8 puntos menos que un año antes [A19].',
    '**Acciones H pendientes** y 2,66 M acciones de empleados desbloqueadas el 25-nov [D14, C13].',
  ],
  que_vigilar: 'Lo primero es el incendio: cuántos días para la planta de inversores de Beilun y qué dicen las autoridades. Después, el avance del beneficio anual (antes del 31-ene): si el 4T26 baja de 6.000 M de ventas con las existencias por encima de 5.000 M, el canal está lleno. La tercera señal es Bruselas: medidas sobre los inversores chinos en el mercado privado cambiarían el caso base.',
  cambiaria_recomendacion: [
    'Precio por debajo de 53,77 CNY (nivel A) o 56,21 CNY (nivel B), con el incendio aclarado: pasaría a Comprar.',
    'Precio por encima de 62,14 CNY: no pasa el filtro de mantener (quien la tiene, vende); la banda Vender de la regla empieza en 75,93 CNY.',
    'Anuncio de pérdidas o parada larga de Beilun: revisaríamos 2027e a la baja.',
    'Avance anual con un 4T26 por debajo de 6.000 M de ventas: pasaríamos al bajista.',
    'Medidas de la UE (aranceles, cuotas o exclusión del mercado privado): bajaríamos el base.',
  ],
  kpis_seguimiento: [
    { kpi: 'Ventas trimestrales', nivel_actual: '6.539 M (3T26) [A16]', umbral_alerta: '< 6.000 M en el 4T26', por_que: 'Primer síntoma de un ciclo de existencias.' },
    { kpi: 'Existencias', nivel_actual: '4.549 M (sep-26) [A16]', umbral_alerta: '> 5.000 M con ventas a la baja', por_que: 'Canal lleno.' },
    { kpi: 'Margen bruto del grupo', nivel_actual: '34,51 % (3T26) [A19]', umbral_alerta: '< 33 %', por_que: 'Guerra de precios o mezcla.' },
    { kpi: 'Producción de Beilun tras el incendio', nivel_actual: 'Sin publicar [A23]', umbral_alerta: 'Parada de más de un mes', por_que: 'Planta de inversores.' },
    { kpi: 'Medidas de la UE sobre inversores chinos', nivel_actual: 'Plan anunciado el 10-dic [B11]', umbral_alerta: 'Aranceles, cuotas o exclusión del mercado privado', por_que: 'Europa es un tercio de las ventas.' },
  ],
  confianza: 'Media',
};

export default {
  riesgos, catalizadores, preguntas, resumen,
  just12m, per_excluidos, diferencia_consenso, objetivo_comentario,
  escenarios_comentario: 'La asimetría favorece algo al alza en el DCF (alcista 109,49 CNY, +62,2 %; bajista 37,93 CNY, −43,8 %; asimetría de 1,42), con probabilidades de 30/50/20. El bajista no es cosmético: repite 2023, cuando las ventas trimestrales cayeron un 59 %, con un margen 5 puntos más bajo que no se recupera del todo [A3, A8]. Sube del 25 % al 30 % por el incendio y por el plan europeo [A23, B11]. El alcista supone que el comercial despega y que la UE no extiende las restricciones. El valor ponderado de los escenarios (73,55 CNY) supera el precio en un 9 %.',
  valoracion_comentario: 'Pesos: DCF 40 %, escenarios 40 % y comparables 20 %. El DCF y los escenarios recogen el ciclo y la caja; los comparables pesan poco porque mezclan empresas en fases distintas del ciclo (Pylontech a 55 veces con beneficio deprimido, CATL y Sungrow a 9-11). Sin transacciones con múltiplo publicado y sin suma de partes (los negocios heredados pesan menos del 5 % de las ventas). La dispersión es moderada: el PER de los próximos doce meses de los comparables da 73,22 CNY y el EV/EBITDA de los últimos doce meses 70,82 CNY, por debajo del DCF (80,54). El puente parte del balance de septiembre de 2026 y resta el dividendo pendiente (809,6 M) y la recompra (200 M) [A16, A20, D13]. Valor objetivo de 76,28 CNY (+13,0 %).',
};
