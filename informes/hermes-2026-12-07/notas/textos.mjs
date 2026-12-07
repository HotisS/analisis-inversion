// Textos del analista (Hermès, corte 2026-12-07; análisis completo nuevo: cada cifra comprobada de nuevo y los juicios de valoración revisados uno a uno). Citas: [A3] = fuente 3 de A.json; [D13] = fuente 13 de D.json; [P1] = fuente propia.
import { resumen as resumenTxt } from './resumen.mjs';
export const resumen = resumenTxt;

export const limitaciones = `Se valora la acción ordinaria de Hermès International en Euronext París (RMS), en euros; precio de cierre del lunes 7-dic-2026 (1.268,50 EUR, Euronext París vía Yahoo), con la sesión cerrada [D1, D44]. Acciones: 104,81 M diluidas (emitidas menos la autocartera de 31-oct-2026 más el efecto de los planes de acciones gratuitas) [D51, D8]. Cuentas NIIF-UE por función; los arrendamientos van en la deuda (NIIF 16) y el capex del DCF incluye las altas de derechos de uso. El repositorio ESEF de XBRL International no respondió el 7-dic: la serie XBRL 2019-2025 es la descargada el 28-oct (las cuentas no han cambiado) y se ha vuelto a comprobar contra el URD 2025 y el comunicado del 1S26 descargados de nuevo [A1, A2]. Las amortizaciones de 2022 y 2023 son estimación propia [A5, A6]. Los segmentos son las zonas geográficas; el resultado por zona solo se publica para 2024-2025 [A1]. Hermès publica ventas trimestrales y resultados semestrales: los trimestres solo llevan ventas. El consenso de ventas y BPA de 2026e-2027e es el de S&P Global del 7-dic y el EBITDA, el EBIT y 2028e los de MarketScreener del 30-nov; el EBITDA de MarketScreener suma los deterioros (0,8 % de las ventas), que el motor resta [D2, D44]. Los comparables son de Yahoo (S&P Global) del 7-dic: su EBITDA de los últimos 12 meses no es el de cada informe anual y el de los próximos 12 meses es estimación propia [D45]. El puente es el balance de 30-jun-2026: los ingresos del 3T no traen balance. Los impuestos de 2025-2027 incluyen la contribución excepcional francesa (la de 2027, a tipo reducido, aún pendiente de la comisión mixta) [A1, A2, D54-D56].`;

export const controles_explicados = [
  { control: 'Regresión múltiplo-crecimiento', explicacion: 'Con siete grupos de lujo de márgenes muy distintos (24-41 %) el crecimiento no explica el múltiplo; no se usa la regresión.' },
  { control: 'Comparables estables al quitar una empresa', explicacion: 'Richemont y L\'Oréal mueven la mediana: por eso los comparables pesan solo un 10 % y Hermès cotiza con una prima estructural que ningún comparable replica.' },
];

const T = {};

T.negocio = {
  descripcion: `Hermès diseña, fabrica y vende objetos de lujo con su única marca a través de 16 oficios. La Marroquinería-Guarnicionería (bolsos Birkin, Kelly, Constance, pequeña marroquinería y sillas de montar) hace el 44 % de las ventas de 2025 (7.070 M EUR); Prêt-à-porter y Accesorios, el 28 %; Seda y Textiles, el 6 %; los Otros oficios (joyería y casa), el 13 %; Perfumes y Belleza, Relojes y Otros productos, el resto [A1]. Vende en 294 tiendas exclusivas, 234 de ellas propias, y en hermes.com; Asia-Pacífico sin Japón supone el 42 % de las ventas, Américas el 19 % y Europa con Francia el 25 % [A1]. Fabrica el 55 % de sus objetos en talleres propios y exclusivos y el 75 % en Francia, con 79 centros de producción y 25 talleres de marroquinería [A1, A2].`,
  como_gana_dinero: `Vende caro lo que fabrica en cantidades que controla: el margen bruto fue del 71,1 % en 2025 y el margen operativo recurrente del 41,0 % [A1]. La marroquinería está limitada por la capacidad: cada taller nuevo (uno al año, unos 260 artesanos) añade volumen, y el resto del crecimiento sale del precio y la mezcla [A1, A7]. Casi todo se produce en euros y casi todo se vende en otras divisas: los tipos de cambio restaron más de 360 M EUR a las ventas del 1S26, aunque la empresa cubre casi el 100 % de sus flujos internos del año siguiente [A1, A2]. No hay ingresos recurrentes por contrato, pero la demanda de los modelos icónicos supera a la oferta y la venta es en tienda propia, sin rebajas ni outlets. El gasto en comunicación es solo del 3,9 % de las ventas [A1].`,
  clientes: `Clientes particulares de muy alto patrimonio, sin concentración: ningún cliente pesa en las cuentas [A1]. Los bolsos icónicos se asignan a clientes con historial de compra; un tribunal federal de California desestimó definitivamente en septiembre de 2025 la demanda colectiva que lo calificaba de venta condicionada [B6]. El poder de precios se ve en los márgenes: el margen operativo subió del 31,0 % de 2020 al 41,1 % de 2025 con una inflación de costes alta y con divisas en contra, y la empresa creció un 8,9 % a tipos constantes en 2025 cuando el mercado crecía un 1 % [A1, B1]. Bain calcula que los bolsos icónicos del sector subieron entre un 50 % y un 70 % de 2019 a 2025, y que eso expulsó a unos 70 millones de clientes aspiracionales del mercado desde 2022 [B1]: Hermès apenas depende de ellos.`,
};

T.sector = {
  definicion: `El mercado relevante es el de **bienes personales de lujo** a escala mundial (marroquinería, moda, calzado, joyería, relojería y belleza de gama alta), medido por Bain y Altagamma a precio de venta al público: 358.000 M EUR en 2025 [B1, B2]. Es donde están el 100 % de las ventas de Hermès. Dentro, la marroquinería de lujo suma unos 74.000 M EUR en 2025 (−5 % a −7 %) y Hermès tiene en torno al 9,6 % (estimación propia) [B1]. Usamos la serie de Bain de junio de 2026 (1996-2025) y la contrastamos con la edición de diciembre de 2025 [B1, B2]; los datos de los competidores salen de sus cuentas. El TCAC histórico se mide de 2019 a 2025 para no partir del valle de 2020; el previsto (3,5 %) es estimación propia a partir del +2/4 % que Bain prevé para 2026 y su visión de crecimiento positivo hasta 2035 [B1, B2].`,
  ciclo: { posicion: 'Recuperación', comentario: `El lujo personal cayó dos años seguidos (364.000 M EUR en 2024 y 358.000 M en 2025) y Bain cierra 2026 en 367.000 M, un +2/4 % a tipos constantes, con China continental en −1/−3 % y Américas en +7/9 %; para 2027 da un 0/+4 % como escenario más probable, con riesgo de caer por debajo de cero [B2, B19]. Es una recuperación tibia y desigual: el 3T26 de LVMH (+1 % orgánico, Moda y Marroquinería −5 %) y de Kering (Gucci −6 %) lo confirman, y en noviembre un dato chino de joyería (−28,7 %) volvió a hundir el sector en bolsa [B18, D42, D48]. En 2020 el mercado cayó un 21 % y Hermès un 7 %; en 2025 el mercado retrocedió un 2 % y Hermès subió un 5,5 % publicado [A6, B2]. Hermès sigue por encima (+4 % a tipos constantes en el 3T26, Marroquinería +10,8 %), pero también se frena [A12].` },
  regulacion: `Tres frentes con cifras. **Aranceles de EE. UU.**: Américas es el 19 % de las ventas y Hermès fabrica en Europa; aun así, la región creció un 15,3 % a tipos constantes en el 1S26 [A2]. **Fiscalidad francesa**: la contribución excepcional sobre los beneficios de las grandes empresas costó unos 325 M EUR en 2025 (dos puntos de margen neto) y sigue en 2026; para 2027 el proyecto la deja en un 31,4 % del impuesto (41,2 % en 2026), la Asamblea la suprimió el 27-oct y el Senado la repuso a primeros de diciembre: falta la comisión mixta [A1, A2, D54-D56]. **China**: Bain incluye el endurecimiento de normas entre los retos de corto plazo del sector, y la prensa recoge en octubre de 2026 la presión fiscal china sobre las marcas de lujo [B2, D10]. Además, la piel exótica (cocodrilo, avestruz) está sujeta al convenio CITES y a la presión de las organizaciones de bienestar animal [A1].`,
  tendencias: `El gasto se desplaza de los objetos a las experiencias (+2/6 % en 2026 frente al +2/4 % de los bienes personales) y la segunda mano llega a unos 50.000 M EUR [B1, B2]. La marroquinería es la categoría perdedora (−5 % a −7 % en 2025) por la fatiga de precio y la falta de novedades, y la joyería la ganadora (+4/+6 %) [B1]. Hermès gana con las dos: sus bolsos no pierden valor en la reventa y su joyería y casa (Otros oficios) crecieron un 11 % en 2025 [A1]. El riesgo para Hermès es la normalización china: las marcas locales ganan terreno entre los jóvenes [B1].`,
};

T.competencia = {
  amenazas: `La amenaza principal no es un competidor, sino la erosión de su propia escasez: si Hermès sube precios por encima de lo que acepta su cliente o fabrica más de lo que se desea, los bolsos dejarían de revenderse por encima del precio de tienda (Bain: el lujo perdió 70 millones de clientes desde 2022 por la subida de precios) [B1]. Probabilidad baja: Hermès crece con capacidad, uno o dos talleres al año [A2]. La segunda es China: Asia-Pacífico sin Japón es el 42 % de las ventas y creció un 1,6 % a tipos constantes en nueve meses y un 0,0 % en el 3T26, con la Gran China «estable» y Confección y Accesorios en −2,0 % por la demanda china [B17, A]. La tercera, Chanel, que factura algo más que Hermès (19.300 M USD) y compite en el mismo cliente y en bolsos de máximo precio [B5].`,
};

T.historia = {
  resumen: `Hermès nació en 1837 como taller de arneses de Thierry Hermès en París y se trasladó al 24 de la rue du Faubourg Saint-Honoré en 1880 [B3]. Pasó de la guarnicionería al bolso, la seda y la moda en el siglo XX (Kelly en 1956, Birkin en 1984) bajo las familias Hermès, Dumas y Puech [B3]. Salió a bolsa en 1993 con la familia en el control. En 2010 LVMH reveló una participación construida con derivados que llegó al 23 %; la familia agrupó más del 50 % en el holding H51 y en 2014 LVMH repartió su participación tras una multa de 8 M EUR de la AMF [B13]. La lección: el control familiar, blindado por la forma de comanditaria por acciones, es parte de la tesis. Axel Dumas, sexta generación, dirige la casa desde 2013 [B3].`,
};

T.financieros = {
  comentario: `Las ventas pasaron de 6.389 M EUR en 2020 a 16.002 M en 2025, un 20,2 % anual, sin compras relevantes: el crecimiento es orgánico salvo el control de la distribución en Emiratos en 2024 [A1, A4]. El margen EBITDA subió del 39,1 % de 2020 (año de cierres) al 45,6-47,3 % de 2021-2025, y el margen EBIT al 41,1 % en 2025 [A1]. El margen bruto mejoró del 69,1 % al 71,1 % por precio y mezcla, pese a las divisas [A1, A6]. El frenazo es reciente: de +15,7 % en 2023 a +5,5 % publicado en 2025 (+8,9 % a tipos constantes) y +1,6 % en el 1S26 (+6,1 %), por China y las divisas [A1, A2]. El beneficio neto cayó en 2025 (4.524 M frente a 4.603 M) por la contribución excepcional francesa: sin ella, el margen neto habría sido del 30,3 % [A1].`,
  ajustes: `Usamos las cifras publicadas. Hermès no presenta partidas no recurrentes desde 2021 (el resultado operativo recurrente es igual al operativo); en 2020 incluyó 91 M de ingresos no recurrentes, que el motor quita del EBITDA [A6]. El EBITDA es el resultado operativo más todas las amortizaciones, incluidas las de derechos de uso (799 M en 2025); las de 2022 y 2023 son estimación propia (660 y 700 M) [A1, A5]. Los deterioros de activos (127 M en 2025, 84 M en 2024) quedan dentro del EBITDA, como en las cuentas; MarketScreener los suma al suyo [A1, D2]. La contribución excepcional francesa infla el tipo impositivo de 2025 (33,4 %) y del 1S26 (35,4 %) frente al 28,7 % de 2024 [A1, A2].`,
};

T.trimestres = {
  ultima_presentacion: `En la conferencia del 1S26 (29-jul-2026) la dirección repitió su mensaje: «confianza» en el segundo semestre, control de los equilibrios y un objetivo «ambicioso» de crecimiento a tipos constantes, sin cifras [A2]. Destacó la aceleración del 2T (+6,7 % frente al +5,6 % del 1T), la Marroquinería (+10,2 % en el 2T) y la capacidad nueva: el taller de Loupes abierto en abril y tres más previstos hasta 2030 [A2, A10]. La caja creció más que el beneficio (flujo libre ajustado +18 %) por la gestión de existencias [A2]. Frente a febrero, el discurso añade la palabra «incertidumbres» geopolíticas y monetarias y la defensa de la «estrategia de valor» en Oriente Medio [A2, A3]. Lo que no se cuantificó: cuánto subirán los precios en 2027 (Bernstein espera que se moderen), cuándo vuelve a crecer China y el impacto de las divisas en el margen del 2S [D10]. El mercado castigó la acción un 11,0 % en la sesión: el BPA (21,32 EUR) quedó por debajo de lo esperado (21,56) y Asia-Pacífico sin Japón creció un 2,5 % en el 2T frente al 4,0 % esperado, aunque el margen (41,0 %) superó el 40,6 % del consenso [D1, D11].`,
};

T.balance = {
  otros_pasivos: `No hay deuda financiera relevante ni covenants: 34 M de préstamos a dic-2025 y 5 M a jun-2026 [A1, A2]. Los pasivos por arrendamiento suman 2.279 M a jun-2026 (tiendas y oficinas), que van en la deuda del puente [A2]. Pensiones y prestaciones a largo plazo: 179 M de provisión a jun-2026 (133 M después de impuestos) [A11]. Provisiones de 151 M y pasivos fiscales corrientes de 787 M (la contribución excepcional) [A2]. Las existencias brutas (4.240 M) llevan un deterioro de 1.536 M, el 36 %: es el juicio contable más relevante y un asunto clave del auditor [A11, A1].`,
  comentario: `El balance es una caja: la caja neta reexpresada pasó de 4.904 M en 2020 a 12.926 M en jun-2026 tras pagar 8.719 M en dividendos en 2020-2025 [A1, A2, A6]. El circulante comercial oscila entre el 11,9 % y el 17,1 % de las ventas: subió al 16,1 % en 2024 por existencias (2.797 M) y bajó al 13,8 % en 2025, y en el 1S26 se mantuvo estable [A1, A2]. Los activos financieros no corrientes (1.230 M) incluyen 616 M de colocaciones de tesorería a más de tres meses y participaciones en proveedores y curtidurías [A2, A11].`,
};

T.flujos = {
  comentario: `Hermès convierte en caja libre entre el 74 % y el 109 % de su beneficio neto: 3.881 M en 2025 (86 %) y 17.901 M acumulados en 2020-2025 [A1]. Los años bajos son los de inversión en existencias (2023: −794 M de circulante) [A5]. Las inversiones operativas subieron del 4,5 % de las ventas en 2022 al 7,3 % en 2025 (1.161 M): talleres de marroquinería, la nueva sede de rue d'Anjou y tiendas en propiedad, con 449 M en Américas y 359 M en Francia [A1]. Estimación propia: el mantenimiento está cerca de la amortización del inmovilizado (448 M, 2,8 % de las ventas) y el resto es crecimiento [A1]. Sumando los arrendamientos (332 M), la inversión total fue del 9,3 % de las ventas en 2025.`,
};

T.calidad = {
  auditor: 'PricewaterhouseCoopers Audit y Grant Thornton Audit',
  anios_auditor: 27,
  opinion: 'Favorable',
  comentario: `Opinión limpia de PwC (desde 2011) y Grant Thornton (desde 1999, 27 años seguidos) sobre 2025, con dos asuntos clave: la valoración de las existencias y la contabilización de las coberturas de divisa [A1]. Las existencias son el juicio más relevante: 1.429 M de deterioro sobre 4.004 M brutos a dic-2025 (36 %) [A1]. La remuneración en acciones (gratuitas para empleados) costó 199 M en 2025, el 3,0 % del resultado operativo [A1]. No hay capitalización de gastos de desarrollo ni fondo de comercio relevante (180 M). Los tres indicadores del motor son impecables: Altman Z de 18,02 (zona segura, por la caja y la ausencia de deuda), Piotroski F de 8 sobre 9 y Beneish M de −2,71, lejos de la zona de manipulación. La conversión del beneficio en caja (86 % en 2025) confirma que el beneficio es real.`,
  senales: [
    { senal: 'Antigüedad del auditor', nivel: 'Baja', comentario: 'Grant Thornton lleva 27 años seguidos; PwC, 15. En Francia la coauditoría obligatoria mitiga el riesgo [A1].' },
    { senal: 'Deterioro de existencias elevado', nivel: 'Baja', comentario: '36 % del bruto; criterio estable y asunto clave del auditor [A1, A11].' },
    { senal: 'Contribución excepcional francesa', nivel: 'Baja', comentario: 'Infla el tipo impositivo de 2025-2026; no es una partida recurrente pero puede prolongarse [A1, A2].' },
  ],
  confianza: 'Alta',
};

T.rentabilidad = {
  comentario: `Hermès crea valor por un margen enorme: el ROIC fue del 55,1 % en 2025, más de seis veces el WACC del 8,67 %, y no ha bajado del 33 % ni en 2020 [A1]. Lo mueve el margen (EBIT del 41,1 %), no la rotación: el capital invertido creció con talleres, tiendas y existencias, y por eso el ROIC baja del 76,8 % de 2022 al 55,1 % aunque el margen se mantenga. El ROIC incremental histórico (79,4 %) dice que cada euro invertido en capacidad ha rendido mucho, pero el de 2025 es menor: las ventas crecieron un 5,5 % con un capital invertido que siguió subiendo. El ROE (25 %) queda por debajo del ROIC por la caja ociosa: 12.926 M que rinden lo que paguen los depósitos [A2]. Ningún comparable se acerca: LVMH tiene un ROIC del 12,7 % [D12]. Con cualquier beta razonable (1,0-1,56) la diferencia entre ROIC y WACC pasa de 44 puntos.`,
  confianza: 'Alta',
};

T.capital = {
  politica: `La política es estable: dividendo ordinario creciente (18 EUR por 2025, 42 % del beneficio) y, cuando sobra caja, un dividendo extraordinario (5 EUR en 2012, 2015 y 2018; 10 EUR en 2024 y 2025) [A1]. Las recompras son pequeñas y sirven para cubrir las acciones gratuitas de los empleados: 160 M en el 1S26 [A2]. Las prioridades son la inversión en capacidad (talleres y tiendas, 1.161 M en 2025) y la integración vertical (curtidurías, proveedores) [A1]. No hay objetivo de endeudamiento: la empresa no usa deuda.`,
  comentario: `La dirección asigna bien el capital del negocio y mal el de la caja. En 2020-2025 generó 17.901 M de flujo libre, pagó 8.719 M en dividendos, gastó 650 M en compras pequeñas y 578 M en recompras, y acumuló el resto [A1]. Las inversiones en capacidad rinden (ROIC incremental histórico del 79,4 %) y las compras han sido de proveedores y distribuidores, sin deterioros relevantes [A1, A4]. Pero 12.926 M de caja (10 % de la capitalización) rinden un 2-3 % [A2]: un dividendo extraordinario o una recompra mayor, con la acción un 45 % por debajo de su máximo de 52 semanas, crearían más valor. La familia compra a título personal (45,7 M EUR en el año hasta el 23-oct, y H51 otros 39,6 M fuera de mercado el 28-oct) y la empresa solo recompra para los planes de empleados (la autocartera sube a 966.430 acciones en octubre) [C6, C11, C12, C14].`,
};

T.directivos = {
  comentario: `Equipo estable y alineado con el capital familiar: Axel Dumas dirige desde 2013 y el Comité Ejecutivo mezcla miembros de la familia (Pierre-Alexis Dumas, Guillaume de Seynes, Wilfried Guerrand) con directivos de carrera (Éric du Halgouët en Finanzas desde 2015) [C1]. La guía es cualitativa («crecimiento ambicioso a tipos constantes») y se ha cumplido todos los años de 2021 a 2025, con crecimientos del 9 % al 42 % [C1, A1]. La sucesión no está publicada: la decide Émile Hermès SAS, el socio colectivo, que nombra al gerente sin voto de la junta [C1]. En junio de 2026 hubo nombramientos en el Comité Ejecutivo que no afectan a la gerencia ni a la presidencia del Consejo de Vigilancia [C10]. En los ingresos del 3T26 el director financiero llamó a China «muy difícil» y sostuvo que el deseo por el Birkin sigue «intacto» [A].`,
};

T.gobierno = {
  remuneracion: `Los gerentes cobran un fijo que sube con las ventas (con un tope del 5 % anual) y un variable que sube con el beneficio antes de impuestos; el 10 % del variable depende de criterios de RSC [C1, C5]. No hay variable a largo plazo, ni acciones, ni opciones: premia crecer, sin medir la rentabilidad del capital ni la del accionista. Axel Dumas devengó 7,83 M EUR en 2025 (30 veces el coste medio por empleado) y cobrará 5,31 M de variable por 2025 (+5,4 %) [C1, C5]. La junta de 2025 aprobó su política con el 91,12 %; como la familia vota con el 78,6 % de los derechos, eso equivale (estimación propia, cota inferior) a que al menos el 41,5 % de los votos del flotante votaron en contra [C1, C4].`,
  control_y_defensas: `Hermès es una sociedad comanditaria por acciones: Émile Hermès SAS, de los descendientes de Émile Hermès, es el socio colectivo con responsabilidad ilimitada, nombra y cesa a los gerentes y decide por estatutos, a propuesta del Consejo de Vigilancia, las opciones estratégicas, los presupuestos de explotación e inversión y las propuestas a la junta sobre reservas [C1]. La familia tiene además el 66,7 % del capital y el 78,6 % de los votos ejercitables (H51 el 54,3 % del capital) gracias a los derechos de voto dobles [C1]. Es imposible una opa hostil. Operaciones vinculadas: el socio colectivo recibe el 0,67 % del beneficio distribuible por estatutos, y hay contratos con sociedades de miembros de la gerencia de Émile Hermès SAS (estudio de arquitectura RDAI, 20 M EUR en 2025; Studio des Fleurs, 4 M) y alquileres de la sede con SIFAH [A1].`,
  alertas: [
    'La remuneración de los gerentes no tiene componente a largo plazo ni métricas de retorno, y al menos el 41,5 % de los votos del flotante la rechazó en 2025 (estimación propia) [C1].',
    'Contratos con sociedades de miembros de la gerencia del socio colectivo (RDAI, 20 M EUR; Studio des Fleurs, 4 M) [A1].',
    'Grant Thornton lleva 27 años como coauditor [C1].',
    'La AFG (gestoras francesas) alertó sobre la junta de 2026: recompra utilizable durante una opa, acciones gratuitas sin criterios de rendimiento y falta de comités separados de remuneración y nombramientos [C13].',
  ],
};

T.consenso = {
  guidance: `Hermès no da cifras: el 29-jul-2026 confirmó un «objetivo ambicioso de crecimiento de las ventas a tipos constantes» a medio plazo, «pese a las incertidumbres económicas, geopolíticas y monetarias», la misma frase de octubre de 2025, febrero y abril de 2026 [A2, A3, A7, A10]. Sobre el margen, solo el dato publicado (41,0 % en el 1S26 con divisas en contra) [A2]. La capacidad está fijada: talleres de marroquinería en 2027 (Charleville-Mézières), 2028 (Colombelles) y 2030 (Les Andelys) [A2].`,
  revisiones: `Las estimaciones bajan desde el verano y el 3T26 las ha vuelto a recortar. Según S&P Global, el BPA de 2026e pasa de 44,38 EUR hace 90 días a 44,09 hace una semana y 43,98 hoy, y el de 2027e de 51,28 a 48,65 y 48,15 (−6,1 % en tres meses) [D38]. El 22 y 23-oct recortaron objetivo DZ Bank (1.600 EUR), LBBW (1.725), Bernstein (1.480), RBC (1.500), Oddo BHF (1.373), Goldman (1.340, Vender) y UBS (1.150, Vender), y Berenberg rebajó a Mantener con 1.230 EUR [D39, D40]. Hoy hay 9 recomendaciones de compra, 12 de mantener y 2 de venta (11, 10 y 1 hace un mes), con un objetivo medio de 1.562,78 EUR (1.625,35 el 22-oct) [D3, D38]. El BPA se recorta poco; lo que baja es el múltiplo que los analistas pagan. El consenso de 2026e (16.641 M de ventas, +4,0 %) pide un 4T de 4.381 M, un 7 % más que el del 4T25 a tipo corriente [D38, A12].`,
};

T.bolsa = {
  comentario: `Hermès pierde un 39,6 % en 2026 con dividendos (hasta el 27-oct), frente al −1,1 % del CAC 40 y el −8,6 % del ETF de lujo mundial: la peor caída de su historia bursátil (−55,5 % desde el máximo del 14-feb-2025 hasta el mínimo del 23-oct-2026) [D1]. Las caídas se concentran en sus publicaciones: −8,2 % con las ventas del 1T26 (15-abr), −11,0 % con el 1S26 (29-jul) y −8,7 % en las dos sesiones que siguieron al 3T26 (22 y 23-oct), por Asia [D1, D11, D39]. En septiembre se sumaron los recortes de objetivo de varios bancos y la entrada de UBS en Vender [D10]. La caída es de múltiplo, no de beneficio: el BPA de los últimos doce meses (43,00 EUR) es casi el de 2024 [A2]. La beta mensual a cinco años es 1,44 frente al CAC 40 con dividendos y la semanal ajustada 1,21 [D1]. No consta posición corta neta publicada en la AMF [C9].`,
};

T.multiplos_historicos = {
  comentario: `Al cierre del 7-dic (1.268,50 EUR), Hermès cotiza a 16,4 veces el EBITDA de los últimos doce meses y 29,5 veces el beneficio, frente a una media de 30,2 y 49,3 veces al cierre de 2021-2025 (2020 fuera por la pandemia): un descuento del 46 % y del 40 %, por debajo del mínimo de cada serie (26,8 y 45,0 veces) [D1]. Con el beneficio del año siguiente (PER adelantado), la mediana de 2021-2025 es de 47,9 veces y hoy cotiza a 26,5 veces nuestro BPA de 2027e (que lleva la contribución fiscal francesa a tipo reducido): el múltiplo se ha partido casi por la mitad. Ha bajado porque ha bajado el crecimiento (del 13-15 % a tipos constantes al 4-6 %), no por un problema de margen; por eso la regla de 12 meses trata la historia como de otro régimen y no supone que vuelva.`,
  confianza: 'Media',
};

T.comparables = {
  comentario: `Hermès cotiza a 15,5 veces el EBITDA de los próximos 12 meses y 26,7 veces el beneficio, frente a una mediana de 13,6 y 21,2 veces de ocho grupos de lujo y belleza: una prima del 14 % en EV/EBITDA y del 26 % en PER [D45]. Con Ferrari en la muestra, el otro lujo de escasez (34,4 veces el beneficio, 24,3 veces el EBITDA), la prima de Hermès deja de ser una anomalía: el mercado ya paga más por Ferrari, L'Oréal (30,6) y Brunello Cucinelli (32,4) que por Hermès [D45]. La prima en PER se explica por el margen (46,0 % frente a una mediana del 24,9 %), el ROIC y la caja; el crecimiento esperado (6,8 % en los próximos 12 meses frente a una mediana del 8,8 %) no la sostiene. La muestra es frágil (Richemont y L'Oréal mueven la mediana del EV/EBITDA de 11,4 a 15,8 veces) y el EBITDA es el de Yahoo, no el de cada informe: por eso los comparables pesan un 10 %.`,
  confianza: 'Media',
};

T.transacciones = {
  comentario: `Siete operaciones de lujo de 2018-2025, con EV/ventas de 1,7 a 5,6 veces [D]. Darían 771,78 EUR por acción, muy por debajo del precio, porque Hermès cotiza a 7,54 veces las ventas: ninguna transacción pagó un margen como el suyo. Es solo referencia; no pesa en la síntesis, y Hermès no es comprable (la familia controla el 78,6 % de los votos) [C].`,
};

T.esg = {
  materialidad: `Tres asuntos mueven las cifras. **Las pieles y el bienestar animal**: el 90 % de los proveedores directos de piel tiene certificado LWG y la piel exótica depende de pocos criaderos; una restricción a la piel de cocodrilo afectaría a los bolsos más caros [B3]. **El empleo artesanal en Francia**: 16.656 empleados en Francia, prima de 3.000 EUR a todos los empleados y escuelas propias; es la base de la capacidad y de la licencia social [A2, B3]. **El clima**: emisiones de alcance 1 y 2 un 69 % por debajo de 2018 y 77 % de energía renovable [B3]. MSCI la bajó de AA a A en 2025 y la devolvió a AA en agosto de 2026; CDP la mantiene en A en clima y bosques [B].`,
  controversias: `La demanda colectiva de 2024 en California, que acusaba a Hermès de condicionar la venta del Birkin a otras compras, se desestimó definitivamente en septiembre de 2025 [B6]. Nicolas Puech, heredero que decía tener unos 6 millones de acciones, denunció su desaparición; un tribunal suizo desestimó su demanda contra su antiguo gestor [B16]. No hay sanciones de reguladores en los últimos tres años [B3].`,
};

T.sentimiento_lectura = `El tono de los particulares franceses es negativo y empeora: en Boursorama dominan los objetivos técnicos a la baja (1.000 y hasta 900 EUR) y la ironía sobre el PER, con poca discusión del negocio [E1, E2]. Es un sentimiento de capitulación en el precio, no en las cifras: el BPA de los últimos doce meses es casi el de 2024 y la familia compró 45,7 M EUR de acciones en doce meses, 5,0 M de ellos tras el 3T26 [A2, C6, C11]. No contradice a los analistas, que también se han partido (UBS y Goldman en Vender, Berenberg rebajado a Mantener el 23-oct) [D38, D39]. Tras el 3T26 el foro discute si 30 veces el beneficio sigue siendo caro, que es la pregunta de la valoración [E15]. Para la decisión aporta una señal contraria: la venta ya es mayoritaria entre los particulares y el riesgo de que la acción siga cayendo por impulso es real a corto plazo, pero no cambia el valor.`;

T.sentimiento_temas = [
  { tema: 'Valoración (¿cuánto PER merece Hermès?)', postura: 'Bajista', peso: 'Alto', contraste: 'Tienen razón a medias: el PER ha bajado a 29,5 veces desde una media de 49,3, pero el DCF inverso dice que el precio aún pide un 12,0 % anual de crecimiento [D1].' },
  { tema: 'Rebajas de los analistas (UBS y Goldman a Vender, Berenberg a Mantener)', postura: 'Bajista', peso: 'Alto', contraste: 'Son 2 ventas de 23; el objetivo medio (1.562,78 EUR) sigue un 23 % por encima del precio [D38].' },
  { tema: 'China y Asia', postura: 'Bajista', peso: 'Medio', contraste: 'Fundado: Asia-Pacífico sin Japón crece un 2,4 % en el 1S26 y es el 42 % de las ventas [A2].' },
  { tema: 'Comprar en la caída / calidad a largo plazo', postura: 'Alcista', peso: 'Medio', contraste: 'La familia compra (45,7 M EUR en doce meses) y el margen se mantiene en el 41 %, pero la calidad no garantiza que el precio sea bajo [C6, A2].' },
  { tema: 'Análisis técnico y soportes', postura: 'Bajista', peso: 'Alto', contraste: 'Sin contenido fundamental; refleja el impulso de la caída (−39,6 % en el año) [D1].' },
];

export const secciones = {
  negocio: T.negocio,
  sector: T.sector,
  competencia: T.competencia,
  historia: T.historia,
  financieros: T.financieros,
  balance: T.balance,
  flujos: T.flujos,
  calidad: T.calidad,
  rentabilidad: T.rentabilidad,
  capital: T.capital,
  directivos: T.directivos,
  gobierno: T.gobierno,
  multiplos_historicos: T.multiplos_historicos,
  comparables: { comentario: T.comparables.comentario },
  transacciones: T.transacciones,
  esg: T.esg,
};

export const parches = [];

export const dcf_justificacion = {
  crecimiento: `2026e +3,4 % publicado: los nueve meses crecieron un 3 % publicado y un 6 % a tipos constantes, y el 3T (+4 % constante, +5,5 % publicado) muestra que las divisas ya suman; un 4T parecido deja el año en 16.546 M, entre el consenso de S&P Global (16.620 M) y el de MarketScreener (16.613 M) [A12, D2, D44]. 2027e +7,0 % y 2028e-2030e +7,5 %, en línea con el consenso (+7,6 % en 2027e y +6,8 % en 2028e) y con el ritmo a tipos constantes de 2025-2026 (6-9 %), aunque Bain solo da un 0/+4 % al mercado en 2027 [D2, D44, B19]. Luego baja medio punto al año hasta el 5,0 % de 2035e. La media del caso base (6,6 % en 2027e-2035e) está muy por debajo del 20,2 % anual de 2020-2025 y casi dobla el 3,5 % que esperamos para el mercado.`,
  margenes: `Margen EBITDA del 45,3 % en 2026e (el 1S26 fue del 46,2 % con un segundo semestre siempre algo más flojo) y del 45,5-46,0 % después, la banda de 2021-2025 (45,6-47,3 %) [A1, A2]. El consenso de MarketScreener, sin los deterioros que suma, da un 44,2 % en 2026e y un 44,2 % en 2027e: nuestro margen es algo más alto [D2]. No suponemos expansión: la capacidad nueva y los salarios de los artesanos absorben el apalancamiento operativo.`,
  inversion: `Capex del 8,5 % de las ventas en 2026e-2027e (inversiones operativas del 7,3 % en 2025 más las altas de derechos de uso, que aproximamos con los pagos de arrendamientos, 2,1 %) que baja al 5,6 % en 2035e, cuando se acaban los talleres anunciados; la amortización (inmovilizado más derechos de uso) sube del 5,1 % al 5,5 % [A1]. Circulante comercial del 14,0 % de las ventas (13,8 % en 2025) [A1]. Tipo impositivo del 34,0 % en 2026e y del 32,0 % en 2027e con la contribución excepcional a tipo reducido (31,4 % del impuesto frente al 41,2 % de 2026, si la comisión mixta mantiene lo que votó el Senado), y del 28,5 % desde 2028e, el de 2024 sin contribución (28,7 %) [A1, D54-D56].`,
  wacc: `Tasa libre del 3,29 %, el Bund a 10 años del 7-dic-2026 [D5]. Beta de 1,00: la media entre la beta de regresión ajustada (semanal a cinco años frente al CAC 40 con dividendos, 1,22; la mensual sin ajustar da 1,56) y la beta sectorial de Damodaran para la confección y el lujo europeos (0,78 desapalancada y corregida por caja, 0,79 con la deuda de Hermès) [D1, D46]. La regresión está inflada por la caída de 2025-2026, la peor de la historia de la acción, frente a un índice en el que pesa mucho el propio lujo; la sectorial ignora que Hermès es más cíclico que su media. Con la beta de 1,22 del informe anterior el WACC sería del 9,86 % y el DCF de 939,41 EUR. Prima de mercado del 5,5 % y sin prima adicional (Hermès vende más del 90 % fuera de Francia). Sin deuda financiera: el peso de la deuda (1,7 %) son los arrendamientos, a un coste del 2,4 % [A1]. WACC del 8,67 %; con la prima implícita del mercado (4,62 %), el 7,80 % [D6].`,
  terminal: `Crecimiento a perpetuidad del 2,75 % (2,9 % en el informe del 28-oct, con el Bund al 3,42 %): inflación en euros de unos 2 % y algo menos de un punto real, sin pasar de la tasa libre menos medio punto (2,79 %). El múltiplo implícito es de unas 11 veces el EBITDA, dos tercios del actual (16,4 veces) y menos de la mitad del mínimo de 2021-2025 (26,8 veces) [D1]. Es el supuesto que más separa nuestro valor del precio, junto con la beta: el mercado supone que Hermès seguirá creciendo por encima de la economía mucho después de 2035.`,
};

export const sostenibilidad = {
  puente_ingresos: [
    { periodo: '2026e', volumen_pct: 1.0, precio_pct: 4.5, otros_pct: -2.1, comentario: 'Estimación propia: crecimiento del 6 % a tipos constantes en nueve meses que reparten un precio de en torno al 4-5 % y volumen; las divisas restan unos 2 puntos (−310 M a septiembre) [A12].' },
    { periodo: '2027e', volumen_pct: 3.0, precio_pct: 4.0, otros_pct: 0.0, comentario: 'Volumen: taller de Charleville-Mézières y madurez de Loupes. Precio más moderado, como espera Bernstein [A2, D10].' },
    { periodo: '2028e', volumen_pct: 3.5, precio_pct: 4.0, otros_pct: 0.0, comentario: 'Taller de Colombelles (2028) y joyería y casa [A2].' },
    { periodo: '2029e', volumen_pct: 3.5, precio_pct: 4.0, otros_pct: 0.0, comentario: 'Precio en línea con su historia; volumen limitado por artesanos formados [A1].' },
  ],
  mercado_final: { periodo: '2035e', tamano: 505000 },
  veredicto: 'Sí',
  justificacion: `Sí, para nuestro caso base. El 6,6 % anual de 2027e-2035e lo financia de sobra un ROIC del 55,1 % con una reinversión mínima, y se apoya en un poder de precios demostrado (margen del 31,0 % al 41,1 % en cinco años con costes y divisas en contra) y en una capacidad que crece con un taller al año [A1, A2]. La cuota implícita pasa del 4,5 % al 5,8 % del mercado en 2035e, 1,3 veces la actual, cuando Hermès ha ganado cuota todos los años desde 2019 [B2]. El 8,7 % anual que pide el precio con nuestro WACC está por encima de lo que la capacidad anunciada permite con subidas de precio moderadas, pero no fuera del alcance de la calidad de la empresa: exige subidas de precio como las de 2022-2024.`,
};

export const dcf_lectura = `El DCF da 1.115,48 EUR por acción, un 12,1 % por debajo del cierre del 7-dic (1.268,50 EUR), con un 64 % del valor en el terminal. El DCF inverso es la clave: para justificar 1.268,50 EUR con nuestro WACC del 8,67 %, Hermès tendría que crecer un 8,7 % anual en 2027e-2035e con nuestros márgenes, frente al 6,6 % de nuestro caso base; dicho de otro modo, a ese precio el accionista obtiene un 7,9 % anual, algo menos que su coste de capital. Es menos exigente que el 12,0 % que pedía el precio el 28-oct al mismo precio, porque bajan la beta (1,21 → 1,00) y el Bund (3,42 % → 3,29 %): la mitad de la distancia con el precio se ha cerrado por la tasa de descuento, no por el negocio. Con la prima que hoy pide el mercado (4,62 %, Damodaran) el DCF sube a 1.296,47 EUR, un 2 % por encima del precio [D6]. Con la beta de regresión de 1,22, el DCF baja a 939,41 EUR: la beta decide si el valor intrínseco queda a menos de un 15 % del precio.`;

export const narrativas = {
  Bajista: 'El frenazo de 2025-2026 se vuelve permanente: China no se recupera, los clientes rechazan nuevas subidas de precio en marroquinería y Hermès crece un 3-4 % con el margen tres puntos menor por las divisas y la capacidad infrautilizada, como les pasó a Gucci y a la moda de LVMH en 2024-2025.',
  Base: 'Hermès crece un 7,5 % hasta 2030 con su capacidad nueva y subidas de precio moderadas, y converge al 5 % en 2035 con el margen en la banda del 46 %.',
  Alcista: 'China vuelve y el cliente de muy alto patrimonio sigue gastando: Hermès recupera un ritmo del 10-11 % a tipos constantes con un punto más de margen.',
};

export const escenarios_comentario = `La asimetría con nuestro WACC sigue siendo mala: el alcista (1.368,89 EUR) gana un 7,9 % y el bajista (818,94 EUR) pierde un 35,4 %, una asimetría de 0,22. El 3T26 (+4 % a tipos constantes, Asia plana) y el pronóstico de Bain para 2027 (0/+4 %) acercan la realidad al bajista en el corto plazo, pero la Marroquinería (+10,8 %) sigue en el base.`;

export const valoracion_comentario = `Pesos: DCF 60 %, escenarios 30 % y comparables 10 %. El DCF es el método más fiable para un negocio sin deuda, con márgenes estables y una caja que se puede proyectar; los escenarios recogen la incertidumbre sobre el crecimiento (China, precios) y los comparables pesan poco porque ningún grupo de lujo tiene el margen de Hermès. El valor intrínseco es de 1.107,56 EUR (−12,7 %). La recomendación la decide el objetivo a 12 meses por PER. Como el PER adelantado de hoy (26,5 veces) es 1,81 veces menor que su mediana de cinco años (47,9 veces), el selector de método trata la historia como de otro régimen y aplica la v2: +18,9 % ponderado y +14,7 % en el caso base. El selector está en el filo (umbral de 1,8): con una subida del precio de menos del 1 % pasaría a la v3, que da +31,0 % y +26,3 %. Con las dos, Mantener: la rentabilidad pasa del 15 %, pero el valor intrínseco queda por debajo del precio.`;

export const catalizadores = {
  items: [
    { fecha: 'Dic-2026', evento: 'Comisión mixta del presupuesto francés de 2027: contribución excepcional sobre los beneficios (31,4 % del impuesto propuesto; suprimida por la Asamblea, repuesta por el Senado)', efecto: 'Unos 250 M EUR de beneficio neto en 2027 (≈ 2,4 EUR por acción); ya en nuestro caso base', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: 'Ene-2027', evento: 'Subidas de precio anuales y primera colección de hombre de Grace Wales Bonner; entrada de la Couture de Nadège Vanhée', efecto: 'Una subida baja en marroquinería frenaría el crecimiento a corto plazo; la confección (−2 % en el 3T26) necesita las colecciones nuevas', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '12-feb-2027', evento: 'Resultados de 2026 y dividendo (¿extraordinario?)', efecto: 'Margen del 2S y uso de 12.926 M de caja', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '22-abr-2027', evento: 'Ventas del 1T27', efecto: 'Primera lectura de los precios de 2027 y de China', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '28-abr-2027', evento: 'Junta general', efecto: 'Votos sobre remuneración y recompra (alerta de la AFG en 2026)', probabilidad: 'Alta', sentido: '+/−' },
    { fecha: '2027', evento: 'Apertura del taller de Charleville-Mézières', efecto: 'Capacidad de marroquinería para 2027-2028', probabilidad: 'Alta', sentido: '+' },
  ],
  confianza: 'Media',
};

export const riesgos = {
  items: [
    { riesgo: 'Tasa de descuento: con la beta de regresión (1,22) el valor intrínseco baja a unos 950 EUR y la acción no pasaría el filtro de mantener', tipo: 'Valoración', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−15 % (DCF de 1.115,48 a 939,41 EUR)', mitigante: 'La beta sectorial (0,79) y la prima del mercado (DCF de 1.296,47 EUR) apuntan al otro lado', senal: 'Beta semanal a dos años por encima de 1,3 en la próxima revisión' },
    { riesgo: 'El mercado sigue pagando la historia de crecimiento y la acción rebota', tipo: 'Valoración', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '+20 % hasta el objetivo medio de los analistas (1.522,51 EUR)', mitigante: 'El objetivo medio sigue bajando (RBC y HSBC el 2-dic)', senal: 'Crecimiento a tipos constantes por encima del 9 % dos trimestres seguidos' },
    { riesgo: 'China no se recupera (42 % de las ventas en Asia-Pacífico sin Japón)', tipo: 'Mercado', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '−27 % (escenario bajista frente al base)', mitigante: 'Japón, Américas y Europa crecen un 8-15 %', senal: 'Asia-Pacífico sin Japón por debajo del 0 % en un trimestre' },
    { riesgo: 'Fatiga de precio en marroquinería', tipo: 'Negocio', probabilidad: 'Media', impacto: 'Alto', efecto_valor: '≈ −10 % (estimación con el escenario bajista)', mitigante: 'Demanda superior a la oferta en los modelos icónicos', senal: 'Marroquinería por debajo del 8 % a tipos constantes' },
    { riesgo: 'Divisas (producción en euros, ventas en dólares, yenes y yuanes)', tipo: 'Financiero', probabilidad: 'Alta', impacto: 'Medio', efecto_valor: '≈ −2,5 % por punto de margen EBITDA', mitigante: 'Cobertura de casi el 100 % del año siguiente', senal: 'Margen semestral por debajo del 40 %' },
    { riesgo: 'La contribución excepcional francesa se vuelve permanente (ya va por su tercer año)', tipo: 'Fiscal', probabilidad: 'Media', impacto: 'Medio', efecto_valor: '≈ −2,4 EUR de BPA por año adicional a tipo reducido (−4 a −5 % del BPA)', mitigante: 'Temporal por ley; la Asamblea la suprimió el 27-oct', senal: 'Proyecto de presupuesto de 2028' },
    { riesgo: 'Gobierno: remuneración sin componente a largo plazo y caja ociosa', tipo: 'Gobierno', probabilidad: 'Baja', impacto: 'Bajo', efecto_valor: '−1 a −2 % (12.926 M rinden un 2-3 %)', mitigante: 'Dividendos extraordinarios en 2024-2025', senal: 'Ausencia de dividendo extraordinario con caja creciente' },
    { riesgo: 'Restricciones a la piel exótica o escándalo en la cadena de suministro', tipo: 'ESG', probabilidad: 'Baja', impacto: 'Medio', efecto_valor: '−5 %', mitigante: 'Integración vertical y certificaciones LWG', senal: 'Cambios en CITES o investigaciones a proveedores' },
  ],
  premortem: `Diciembre de 2029: la acción ha perdido un 40 % desde los 1.268,50 EUR de hoy. La historia más probable: China no vuelve, Bain acierta con un mercado plano en 2027, Hermès crece un 3-4 % con subidas de precio que el cliente ya no acepta y el mercado le paga 20 veces el beneficio, como al resto del lujo; la beta alta de la regresión resulta ser la buena. La señal que lo habría anticipado: Marroquinería por debajo del 8 % a tipos constantes. La otra cara, el error de vender: dijimos en octubre que Hermès valía menos de 1.000 EUR y la acción sube un 40 %. La historia más probable: China vuelve a crecer en 2027 con el estímulo fiscal, el cliente de muy alto patrimonio estadounidense sigue gastando con las bolsas en máximos y Hermès, con los talleres de 2027 y 2028 en marcha, recupera un 10-12 % de crecimiento a tipos constantes sin bajar el margen del 41 %. El mercado vuelve a pagar más de 45 veces el beneficio, como al cierre de 2021-2025. La señal que lo habría anticipado: Asia-Pacífico sin Japón por encima del 6 % y la Marroquinería por encima del 12 % durante dos trimestres. `,
  ia: {
    exposicion: 'Baja',
    sentido: 'Neutral',
    efecto_valor: '0 % (sin efecto apreciable a 3-5 años)',
    comentario: `La inteligencia artificial apenas toca lo que vende Hermès: objetos hechos a mano por artesanos (el 55 % en talleres propios y exclusivos, el 75 % en Francia) cuyo valor es precisamente que no se automatizan, vendidos en tiendas propias [A1]. En costes, la IA puede ayudar en la relación con el cliente, la previsión de la demanda y la lucha contra las falsificaciones, pero el gasto en comunicación es solo el 3,9 % de las ventas y el coste del artesano no se sustituye [A1]. El riesgo indirecto sería una caída del patrimonio de sus clientes si la IA hunde las bolsas, que ya recoge el escenario bajista. Señal a vigilar: falsificaciones o reventa con certificados generados por IA que erosionen la rareza del Birkin en el mercado de segunda mano.`,
  },
  confianza: 'Media',
};

export const preguntas = {
  items: [
    { tema: 'Crecimiento a medio plazo', pregunta: '¿Qué significa hoy «crecimiento ambicioso»? ¿Es compatible con un 6-7 % a tipos constantes o la dirección sigue pensando en dos cifras?', por_que: 'Es la diferencia entre nuestro valor (1.115,48 EUR por DCF) y lo que descuenta el precio (8,7 % anual).' },
    { tema: 'Precios', pregunta: '¿Cuánto subirán los precios de la marroquinería en 2027 y qué parte del crecimiento de 2025-2026 fue precio?', por_que: 'La empresa no separa precio y volumen; el puente de ingresos es estimación propia.' },
    { tema: 'China', pregunta: '¿Cómo evolucionan las ventas a clientes chinos dentro y fuera de China y la tasa de recompra?', por_que: 'Asia-Pacífico sin Japón es el 42 % de las ventas y crece un 1,6 % en nueve meses y un 0,0 % en el 3T26; Bain prevé China continental en −1/−3 % en 2026.' },
    { tema: 'Capacidad', pregunta: '¿Cuántos artesanos de marroquinería se forman al año y cuál es la capacidad de cada taller nuevo?', por_que: 'Fija el volumen máximo y la reinversión del DCF.' },
    { tema: 'Caja', pregunta: '¿Por qué mantener 12.926 M de caja neta sin una recompra mayor, con la acción un 43 % por debajo de su máximo de 52 semanas, mientras H51 compra a 1.321 EUR?', por_que: 'La caja (10 % de la capitalización) rinde un 2-3 %.' },
    { tema: 'Margen y divisas', pregunta: '¿Qué tipo de cambio cubre ya 2027 y qué margen implica?', por_que: 'Un punto de margen EBITDA vale en torno a un 2,5 % del valor (estimación propia).' },
    { tema: 'Sucesión', pregunta: '¿Hay un plan de sucesión de Axel Dumas dentro de la familia y cómo lo decidirá Émile Hermès SAS?', por_que: 'La gerencia no la vota la junta.' },
  ],
  confianza: 'Media',
};

export const fuentes = [];
export const huecos = [];

export const just12m = {
  Bajista: 'BPA de 2028e del escenario bajista (crecimiento 3,5 puntos menor y margen 3 puntos menor desde 2027e); impuestos del 32 % en 2027e y del 28,5 % desde 2028e, minoritarios y asociadas de 2025, 104,81 M de acciones. Múltiplo con la regla común.',
  Base: 'BPA de 2028e del caso base del DCF (2026e +3,4 %, 2027e +7,0 %, 2028e +7,5 %; margen EBITDA del 45,3-45,8 %), con el mismo puente a beneficio neto. Múltiplo con la regla común.',
  Alcista: 'BPA de 2028e del escenario alcista (crecimiento 3 puntos mayor y un punto más de margen desde 2027e). Múltiplo con la regla común.',
};

export const diferencia_consenso = 'Nuestro BPA base de 2026e (43,30 EUR) y de 2027e (47,86) coinciden con el consenso de S&P Global (43,85 y 47,84, 7-dic) y el de 2028e (54,24) queda un 4,9 % por encima del de MarketScreener (51,72, 30-nov). La diferencia de 2028e sale de los impuestos (volvemos al 28,5 % sin contribución francesa) y de un crecimiento algo mayor (+7,5 % frente a +6,8 %). En precio, nuestro base a 12 meses (1.437,36 EUR, 26,5 veces) queda un 5,6 % por debajo del objetivo medio de los analistas (1.522,51), que equivale a unas 28 veces nuestro BPA de 2028e: la distancia es de múltiplo, no de beneficio.';

export const objetivo12m_comentario = 'Valor intrínseco 1.107,56 EUR (−12,7 %) frente a un objetivo a 12 meses ponderado de 1.489,66 EUR (+18,9 % con dividendo; base +14,7 %). La distancia pasa del 25 %: la rentabilidad a 12 meses supone que el mercado sigue pagando unas 26,5 veces el beneficio, mientras el valor intrínseco dice que, con un crecimiento del 6-7 % y una beta de 1,0, la acción vale unos 1.100 EUR. Decide la v2 porque la historia del PER es de otro régimen (mediana adelantada de 47,9 veces frente a 26,5 hoy, 1,81 veces, en el filo del umbral de 1,8); con la v3 la rentabilidad sería del +31,0 %. El PER de hoy está algo inflado por la contribución francesa de 2027e (sin ella, 25,3 veces y una rentabilidad base unos 5 puntos menor). Ninguna cierra la distancia en un año: es una tesis a varios años.';
