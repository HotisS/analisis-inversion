// Textos de la iteración del 11-dic-2026 (tras el 3T26). Parte de textos.mjs (iteración del 15-oct) y sustituye
// lo que cambia con el 3T26, el precio de 17,25 EUR, el consenso, los comparables y las noticias desde el 15-oct.
// Citas [n] a la lista común de fuentes de construir-notas.mjs (39-49 son nuevas).
import base from './textos.mjs';

const B = base;
const S0 = B.secciones;

const secciones = {
  ...S0,
  sector: {
    ...S0.sector,
    drivers: S0.sector.drivers.map((d, i) => {
      if (i === 1) return { ...d, evidencia: 'Las subidas mayoristas aportaron algo más de 3,5 puntos al crecimiento de suscripciones de UMG en el 2T y en el 3T26; Apple subió precios en julio sin acuerdo «2.0» todavía [2, 40].' };
      if (i === 3) return { ...d, evidencia: 'Streaming con anuncios de UMG +1,7 % sin Downtown en el 2T26 y +4,7 % en el 3T26, por mejores tarifas por reproducción: el consumo se va a plataformas que pagan menos [2, 39].' };
      if (i === 4) return { ...d, evidencia: 'Físico +8,0 % mundial en 2025 y vinilo +13,7 % [20]; UMG +15,9 % en el 2T26 y +17,4 % en el 3T26 [2, 39].' };
      return d;
    }),
  },
  competencia: {
    ...S0.competencia,
    foso: {
      ...S0.competencia.foso,
      fuentes: S0.competencia.foso.fuentes.map((f) => (f.fuente === 'Escala eficiente'
        ? { ...f, evidencia: 'Tres grandes con ≈ 70 % del mercado; ROIC del 21,4 % frente a un WACC del 7,83 %; margen ajustado de música grabada sin Downtown del 26,2 % en el 3T26 [39].' }
        : f)),
    },
  },
  calidad: {
    ...S0.calidad,
    comentario: S0.calidad.comentario.replace(/Lectura del motor:[\s\S]*$/, 'Lectura del motor: Altman Z de 2,38 (zona gris, normal en un negocio con circulante negativo y mucho intangible), Piotroski F de 6 sobre 9 y Beneish M de −2,53 (sin señal de manipulación). Una corrección frente al informe del 15-oct: el beneficio neto de los últimos 12 meses a junio de 2026 es de 323 M (BPA diluido de 0,18 EUR), no de 1.888 M, porque la revalorización de Spotify y Tencent Music restó en el 1S26 (beneficio neto del semestre 222 M frente a 1.432 M) [2]; el BPA ajustado del semestre fue de 0,47 EUR.'),
  },
  rentabilidad: {
    comentario: 'UMG crea valor con holgura: ROIC del 21,4 % en 2025 frente a un WACC del 7,83 %, 13,6 puntos de diferencia, y del 28,5 % sin el fondo de comercio de las compras. El ROIC ha estado entre el 21 % y el 32 % desde 2020 y lo mueve el margen (el EBITDA ajustado de la empresa pasó del 20,1 % al 22,5 %), porque la rotación es alta y el capital invertido pequeño: el circulante negativo de las regalías por pagar financia los anticipos a artistas y casi todo el inmovilizado son catálogos. El ROIC incremental de los últimos años (18,5 %) es menor que el medio porque 2024-2026 incluyen compras (Downtown, participaciones en India y Japón) que todavía no rinden: Downtown dio 26 M de EBITDA ajustado sobre 484 M de ventas en nueve meses (5,4 %) [39]. El ROIC de 2026 bajará por esa compra, que el motor todavía no ve (balances anuales). Frente a Warner (margen EBITDA del 22,9 %) UMG tiene más escala [33].',
  },
  capital: {
    ...S0.capital,
    adquisiciones: S0.capital.adquisiciones.map((a) => (a.anio === '2026'
      ? { ...a, resultado: 'Consolidada desde el 20-feb-2026: 484 M de ventas y 26 M de EBITDA ajustado en nueve meses (margen del 5,4 %; 6,7 % en el 3T); la dirección la llama «la compra más importante desde EMI» y da por cumplido el objetivo inicial de sinergias en tasa anual [39, 40, 41].' }
      : a)),
    comentario: 'Como asignadora de capital, la dirección es buena en lo que hace siempre (catálogos y artistas, con ROIC del 21-32 %) y tardía en lo que pedían los accionistas: no recompró una sola acción hasta marzo de 2026, con la acción ya un 40 % por debajo de su máximo y bajo la presión de la oferta de Pershing [9, 12]. Tras rechazar 30,40 EUR, recompró a 17,66 EUR y a una media de ≈ 15 EUR, lo que a nuestro valor intrínseco crea valor. Desde el 7-sep no hay programa de recompra activo. Downtown baja el margen del grupo (21,5 % frente al 22,4 % sin ella en el 3T26) y está por demostrar [39]. El dividendo (953 M en 2025) más las recompras (≈ 1.000 M en 2026) superan el flujo libre: la diferencia sale de vender Spotify y de subir la deuda neta de 2.390 M a 4.131 M en seis meses [2].',
  },
  directivos: {
    ...S0.directivos,
    comentario: 'Grainge es el ejecutivo más reconocido del sector y su historial operativo es bueno: ventas casi triplicadas desde 2011 y margen ajustado del 20 % al 22,5 % [1, 5]. La credibilidad ante el mercado es menor: objetivos 2024-2028 que 2026 no cumple sin compras (9M26 sin Downtown: ventas +5,5 % y EBITDA ajustado +3,5 % a tipo constante) [39], salida a bolsa en EE. UU. prometida y aplazada en marzo de 2026 [46], y una paga polémica (139 M EUR en 2023-2024) [25]. En octubre salieron los responsables de Def Jam, Republic y dos de Interscope, la directora de estrategia y el presidente de Polydor, dentro de una nueva ronda de recortes [44]: es el recorte de costes que pedía el mercado, pero vacía la cantera de sucesores de Grainge, que ronda los 66 años y no tiene sucesión anunciada. El nuevo director financiero (Ellis) ha llevado el discurso al retorno al accionista y a una «siguiente fase» de costes hasta 2028 [40].',
  },
  gobierno: {
    ...S0.gobierno,
    control_y_defensas: S0.gobierno.control_y_defensas + ' En octubre Bloomberg publicó que la dirección habló a comienzos de 2026 con Apollo, TPG y Blackstone de una posible exclusión de bolsa, sin proceso formal; el apoyo del grupo Bolloré (más del 30 % con Vivendi) sería imprescindible y ni Bolloré ni Tencent han dicho que quieran vender [42, 43].',
    alertas: [
      ...S0.gobierno.alertas,
      'Salida de varios presidentes de sellos (Def Jam, Republic, Interscope, Polydor) en oct-2026 [44].',
    ],
  },
  trimestres: {
    ultima_presentacion: 'En la conferencia del 2T26 (30-jul) el discurso fue «afinar la ejecución»: suscripciones sin Downtown +6,7 % (9,4 % esperado) por pérdida de cuota, margen sin Downtown −1,3 puntos y flujo libre del semestre de 24 M; la acción cayó un 25 % [2, 15, 16]. En la del 3T26 (29-oct) el tono cambió: suscripciones sin Downtown +9,5 % (ING esperaba 8,2 %), con algo más de 3,5 puntos de las subidas de «Streaming 2.0» y un beneficio parcial de la subida de Apple, con quien todavía no hay acuerdo «2.0»; margen ajustado sin Downtown +0,4 puntos hasta el 22,4 % y música grabada sin Downtown al 26,2 % [39, 40]. Grainge dio por terminado el programa de ahorro de 250 M y anunció una «siguiente fase» de costes y crecimiento hasta finales de 2028, con detalle en la presentación del 4T; Ellis cifró en 35-45 M el beneficio adicional de 2027 [40, 41]. Barclays preguntó cuánto del ahorro se reinvierte; Bank of America, por la noticia de la exclusión de bolsa, que no comentaron; BNP Paribas, por un modelo «artist-centric» reforzado contra la música de IA, al que Grainge dijo que sí. JPMorgan escribió que quizá hagan falta «otro par de trimestres» para convencer [40, 41]. Sin guía numérica para 2026 ni cifras para 2028. La acción subió un 7,9 % al día siguiente [40].',
  },
  consenso: {
    guidance: 'UMG no da guía anual. Sus objetivos a medio plazo, del día del inversor de septiembre de 2024, son hasta 2028: ventas +7 % anual, suscripciones +8-10 % y EBITDA ajustado por encima del 10 % anual, a tipo constante [23]. En 2025 se quedó cerca (ventas +8,7 %, suscripciones +8,6 %, EBITDA ajustado +8,6 %) [1]; en los nueve meses de 2026, sin Downtown, ventas +5,5 %, suscripciones +8,0 % (9,5 % en el 3T) y EBITDA ajustado +3,5 % [39]. En la conferencia del 29-oct no reafirmó los objetivos en cifras: anunció una nueva fase de costes hasta 2028 con detalle en los resultados anuales (≈ 26-feb-2027, fecha estimada) [40, 48].',
    revisiones: 'Las estimaciones apenas se han movido desde el 15-oct: el BPA ajustado de consenso de 2026 es de 1,002 EUR (17 analistas; 1,000 hace 90 días) y el de 2027 de 1,099 (18; 1,094 hace 90 días) [7]. El EBITDA ajustado de 2026 sube a 2.850 M (2.794 M a mediados de octubre) y el de 2027 a 3.115 M [8]. El objetivo medio baja de 21,49 a 21,27 EUR (21 analistas; mínimo 12, máximo 40) [7, 8]: 11 recomiendan comprar, 7 mantener y 3 vender [7]. Tendencia a 3 meses: estable.',
  },
  bolsa: {
    comentario: 'La acción pierde un 22,4 % en el año y un 21,5 % en doce meses, frente a +16,6 % y +17,1 % del AEX [6]. Tras el mínimo de 13,92 EUR del 5-oct-2026 ha rebotado un 24 %: primero por la noticia de Bloomberg sobre la posible exclusión de bolsa (27-oct, hasta +6 %) y después por el 3T (30-oct, +7,9 %, cierre de 17,09) [40, 42, 43]. Desde entonces cotiza de lado entre 16 y 18 EUR. Sigue un 22,5 % por debajo del máximo de 52 semanas (22,64 del 6-ene) y un 41 % por debajo del histórico. Volatilidad del 43,8 % a un año por la caída del 31-jul; la de 60 sesiones baja al 29 %. Beta mensual de cinco años frente al AEX de 1,02 y semanal de dos años de 1,17 [6].',
    contexto: {
      movimiento: { fecha: '2026-12-11', var_1m_pct: 0.7, var_3m_pct: 17.8, var_6m_pct: -7.5, var_12m_pct: -20.3, dist_max_52s_pct: -22.5, dist_min_52s_pct: 23.4, dist_max_historico_pct: -41.2, tendencia: 'lateral', volatilidad_60d_pct: 29.3, avisos: [] },
      movimientos_fuertes: [
        { periodo: 'jul-ago-2026', var_pct: -25.0, causa: 'Caída del 25,4 % el 31-jul tras el 2T26: suscripciones sin Downtown +6,7 % frente al 9,4 % esperado y margen −1,3 puntos [15, 16].', veredicto: 'no cambia', condicion: null },
        { periodo: 'oct-nov-2026', var_pct: 23.9, causa: 'Rebote desde el mínimo del 5-oct: noticia de Bloomberg sobre conversaciones con Apollo, TPG y Blackstone (27-oct) y 3T26 mejor de lo esperado (suscripciones +9,5 % sin Downtown; +7,9 % el 30-oct) [39, 40, 42].', veredicto: 'no cambia', condicion: null },
      ],
      noticias: [
        { fecha: '2026-10-14', tipo: 'directivos', hecho: 'Despidos en EE. UU. y Reino Unido y salida de los responsables de Def Jam, Republic, Interscope y Polydor dentro de la nueva ronda de recortes [44].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-10-27', tipo: 'fusión u oferta', hecho: 'Bloomberg: la dirección habló a comienzos de 2026 con Apollo, TPG y Blackstone de una exclusión de bolsa; sin proceso formal ni oferta; Bolloré (> 30 %) y Tencent (> 11 %) no han dicho que quieran vender [42, 43].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-10-29', tipo: 'resultados', hecho: '3T26: ventas 3.394 M (+11,7 % a tipo constante; +5,3 % sin Downtown), EBITDA ajustado 729 M (+9,0 %), suscripciones sin Downtown +9,5 %; programa de ahorro de 250 M terminado y nueva fase hasta 2028 [39, 40].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-12-08', tipo: 'rumor', hecho: 'Cierre de Vevo (empresa conjunta con Sony) durante el 1T27; los vídeos pasan a los canales oficiales de YouTube [45].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-12-11', tipo: 'fusión u oferta', hecho: 'Empresa conjunta de 800 M USD con Temasek para comprar catálogos chinos (noticia del mismo día, sin detalle de la aportación de UMG) [47].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-12-10', tipo: 'recomendación', hecho: 'Objetivo medio de los analistas de 21,27 EUR (21,49 a mediados de octubre); BPA de consenso estable a 90 días [7, 8].', veredicto: 'no cambia', condicion: null },
        { fecha: '2027-02-26', tipo: 'resultados', hecho: 'Resultados anuales de 2026 (fecha estimada por MarketScreener; la empresa no la ha confirmado), con el detalle de la nueva fase de costes hasta 2028 [48].', veredicto: 'no cambia', condicion: null },
      ],
      proximos_resultados: '2027-02-26',
      veredicto: 'no cambia',
      condicion: null,
      comentario: 'El rebote del 24 % desde el mínimo de octubre tiene dos causas con fuente: la noticia de Bloomberg sobre la posible exclusión de bolsa y un 3T mejor de lo esperado [39, 42]. No hay colocaciones anunciadas: Pershing salió en junio, el registro de la AFM no muestra cambios de Bolloré, Vivendi ni Tencent y ninguno ha dicho que vaya a vender [34, 43]. La posible operación con fondos es una opción al alza, no un riesgo de precio: sin proceso formal, no retrasa. Los resultados anuales llegan a finales de febrero, a más de 15 días y con tendencia lateral, no bajista. Veredicto: no cambia. Se buscó en el comunicado del 3T, en la prensa económica y sectorial (Bloomberg, Music Business Worldwide, Variety), en el RSS de Seeking Alpha y en el registro de participaciones de la AFM.',
    },
  },
  multiplos_historicos: {
    comentario: 'UMG cotiza a 13,3 veces el EBITDA de los últimos 12 meses, frente a una media de 21,3 veces al cierre de cada año desde 2021 y un mínimo de 17,0: un descuento del 38 % sobre su propia historia. El PER de los últimos 12 meses del cuadro (95,8x) no sirve: el BPA publicado a junio de 2026 (0,18 EUR) está hundido por la revalorización negativa de Spotify y Tencent Music [2]. Con el BPA ajustado, el PER adelantado al cierre de cada año fue de 31,0x (2021), 25,9x, 26,9x, 24,0x y 22,5x (2025), y hoy es de 15,5x. Lo estructural que ha cambiado: crecimiento de suscripciones del 7-9 % frente al 10-12 % de 2021-2023, tipos más altos y el miedo a la IA. Con el precio de hoy la mediana (25,9x) es 1,66 veces el PER actual: por debajo del umbral de 1,8 del selector, que ya no trata a UMG como desrateada y aplica la v3.',
  },
  comparables: {
    criterio: 'Cotizadas que viven de derechos musicales o los distribuyen: Warner Music (el comparable puro), Reservoir (edición y catálogos), Sony Group (la música es una parte del conglomerado), las agencias coreanas HYBE y JYP (sellos de K-pop) y las plataformas Spotify y Tencent Music (clientes, con otra economía). No hay otro comparable puro cotizado: Believe salió de bolsa y Sony Music no cotiza aparte. Cifras de Yahoo (quoteSummary) a 10-dic-2026, convertidas con el BCE del mismo día; PER de los próximos 12 meses con el consenso de los dos ejercicios ponderado por los meses (Warner y Sony no cierran en diciembre) [33, 36]. El EBITDA de los próximos 12 meses no está en la misma base, así que el múltiplo de referencia es el PER.',
    comentario: 'UMG cotiza a 15,8 veces el BPA de los próximos 12 meses, en la mediana de los comparables (15,4x) y por encima de Warner (15,4x), con más escala, menos deuda (1,9x frente a 2,5x) y crecimiento parecido (7,6 % en 2026 con Downtown frente al 6,0 % de Warner) [33]. Spotify (38,8x) y HYBE (21,7x) suben la media; Tencent Music (10,4x) la baja por el riesgo de China. El valor implícito por PER va de 15,27 a 21,07 EUR, con 16,86 en el centro, ligeramente por debajo del precio. Que UMG cotice como Warner, cuando históricamente cotizaba con prima por calidad y crecimiento, sigue siendo la medida del desrateo, aunque el rebote de octubre-noviembre ha recuperado una parte.',
  },
  transacciones: {
    comentario: 'No hay transacciones con múltiplo publicado en EBITDA: las compras de catálogos se pagan en múltiplos de regalías netas y las de Downtown o de participaciones en India y Japón no publicaron EBITDA. Hay dos referencias de control. La propuesta de Pershing de abril: 30,40 EUR por acción (5,05 en efectivo y 0,77 acciones de la sociedad fusionada), rechazada en mayo [11]. Y las conversaciones preliminares de la dirección con Apollo, TPG y Blackstone para una exclusión de bolsa, publicadas por Bloomberg el 27-oct, que no pasaron a un proceso formal [42]. El bloque Bolloré-Vivendi-Tencent (39,90 % de los votos) decide cualquier operación y Cyrille Bolloré dijo que el precio de Ackman «no estaba» [34, 43]. Peso 0 en la valoración: una compra es posible, pero no la suponemos.',
  },
  esg: {
    ...S0.esg,
    controversias: 'Polémica por la remuneración de Grainge (2023-2024) [25]; demanda contra Suno por uso de grabaciones para entrenar IA (en curso) [21]; despidos y salida de directivos en oct-2026 dentro del programa de ahorro [44]. No conocemos sanciones relevantes en los últimos tres años.',
  },
  catalizadores: {
    items: [
      { fecha: '26-feb-2027 (estimada)', evento: 'Resultados de 2026 y detalle de la «siguiente fase» de costes hasta 2028', efecto: 'Cifras de ahorro y posible actualización de los objetivos a 2028', probabilidad: 'Alta', sentido: '+/−' },
      { fecha: '2027', evento: 'Acuerdo «Streaming 2.0» con Apple Music (aún sin él) y niveles para superfans', efecto: 'Más precio mayorista por usuario', probabilidad: 'Media', sentido: '+' },
      { fecha: '2027', evento: 'Nuevo programa de recompras (sin programa activo desde el 7-sep)', efecto: 'Recompras de hasta un 3 % del capital', probabilidad: 'Media', sentido: '+' },
      { fecha: '2027', evento: 'Exclusión de bolsa o propuesta de compra (fondos, con el apoyo de Bolloré)', efecto: 'Prima de control; Ackman ofreció 30,40 EUR', probabilidad: 'Baja', sentido: '+' },
      { fecha: '2026-2027', evento: 'Sentencia o acuerdo en el pleito contra Suno', efecto: 'Fija si la IA paga licencias por entrenar con música', probabilidad: 'Media', sentido: '+/−' },
      { fecha: '2027', evento: 'Sucesión de Lucian Grainge o renovación de su contrato', efecto: 'Continuidad o incertidumbre en la relación con artistas', probabilidad: 'Baja', sentido: '+/−' },
    ],
    confianza: 'Media',
  },
  riesgos: {
    ...S0.riesgos,
    items: S0.riesgos.items.map((r, i) => {
      if (i === 0) return { ...r, efecto_valor: '−21 % (escenario bajista: 16,29 EUR, −5,6 % sobre el precio)', senal: 'Suscripciones sin compras por debajo del 6 % en el 4T26 y el 1T27' };
      if (i === 2) return { ...r, mitigante: 'Programa de ahorro de 250 M terminado y nueva fase hasta 2028 [40]' };
      return r;
    }),
    premortem: S0.riesgos.premortem.replace('Octubre de 2029', 'Diciembre de 2029').replace('el 6,7 % de suscripciones del 2T26 no era un bache', 'el 9,5 % de suscripciones del 3T26 fue un rebote de precios, no de usuarios'),
  },
  preguntas: {
    ...S0.preguntas,
    items: S0.preguntas.items.map((q) => {
      if (q.tema === 'Suscripciones') return { ...q, pregunta: '¿Cuánto del 9,5 % del 3T26 son subidas de precio (más de 3,5 puntos) y cuánto usuarios, y qué queda de las subidas en 2027 sin acuerdo «2.0» con Apple?' };
      if (q.tema === 'Spotify') return { ...q, pregunta: '¿Cuántas acciones de Spotify quedan, a qué precio se vendieron en el 2S26 y qué parte va a los artistas?', por_que: 'La participación vale ≈ 2.070 M netos en el puente (≈ 1,15 EUR por acción) y es estimación propia.' };
      if (q.tema === 'Margen') return { ...q, pregunta: '¿Cuál es el margen objetivo de Downtown (6,7 % en el 3T) y cuánto llega al EBITDA de la nueva fase de costes hasta 2028?' };
      return q;
    }),
  },
  sentimiento: {
    temas: [
      { tema: 'Posible exclusión de bolsa (Apollo, TPG, Blackstone) y papel de Bolloré', postura: 'Alcista', peso: 'Alto', contraste: 'Las conversaciones fueron preliminares, a comienzos de 2026 y sin proceso [42]; Bolloré rechazó 30,40 EUR por precio [43]. No entra en nuestra valoración (transacciones con peso 0).' },
      { tema: 'Suscripciones: aceleración en el 3T (+9,5 % sin Downtown) tras el bache del 2T', postura: 'Dividida', peso: 'Alto', contraste: 'Cierto, pero más de 3,5 puntos son precio; nuestro base supone un 6,5 % para el grupo en 2027-2028 [39, 40].' },
      { tema: 'Recortes de costes y salidas de directivos', postura: 'Dividida', peso: 'Medio', contraste: 'El ahorro de 250 M está hecho y viene otra fase; el riesgo es de talento en los sellos [40, 44].' },
      { tema: 'IA generativa: música sintética y licencias', postura: 'Dividida', peso: 'Medio', contraste: 'El informe lo trata como riesgo principal (exposición Alta, efecto −10 %) y como oportunidad de licencias [21, 22].' },
    ],
    lectura: 'El sentimiento ha pasado del desinterés de septiembre a una espera de oferta: en Stocktwits apenas hay debate, salvo la noticia de Bloomberg [28, 29]; en Seeking Alpha el artículo más leído pide la exclusión de bolsa [30]; la prensa sectorial celebra el 3T, pero recoge la cautela de JPMorgan [40, 41]. No hay euforia: el precio sigue un 22 % por debajo del máximo anual. El riesgo que señala es que una parte del rebote dependa de una operación que no está en marcha; nuestra rentabilidad a 12 meses no la incluye. No contradice a los analistas (objetivo medio de 21,27 EUR, mayoría de comprar).',
  },
};

export default {
  ...B,
  limitaciones: 'Línea cotizada: Universal Music Group N.V. en Euronext Ámsterdam (UMG), en EUR, la divisa de las cuentas; hay ADR sin patrocinio en EE. UU. (UNVGY, UMGNF). Precio: cierre del 10-dic-2026 (17,25 EUR), porque la sesión del 11-dic no había cerrado al hacer el análisis [6]. Las cuentas 2020-2025 salen del XBRL ESEF [3, 38] y se cotejan con las notas de resultados [1, 4, 5, 2]. El 3T26 es una actualización de ventas y EBITDA, sin cuenta completa, balance ni flujos [39]: por eso los últimos 12 meses y el puente siguen a 30-jun-2026 (deuda financiera neta de 4.131 M, sin separar caja y deuda bruta) [2], con el dividendo a cuenta pagado el 27-oct y las recompras posteriores en «otros ajustes». Los anticipos de regalías a artistas se suman a «clientes» en todos los años, porque se recuperan con las regalías y son circulante del negocio: los días de cobro del informe no son comparables con otras empresas. El capex incluye la inversión en catálogos y en software. Acciones: 1.798,2 M en circulación según Yahoo [7]. Segmentos solo 2022-2025. La participación en Spotify se valora a mercado con un descuento estimado por el reparto con artistas e impuestos (estimación propia). Comparables de Yahoo a 10-dic-2026, sin EBITDA de los próximos 12 meses del mismo proveedor [33]. Corrección frente al informe del 15-oct: el beneficio neto y el BPA de los últimos 12 meses a junio eran 323 M y 0,18 EUR, no 1.888 M y 1,02 [2]; no afecta al DCF ni al objetivo a 12 meses, que usan el BPA ajustado.',
  controles_explicados: [
    { control: 'Fuentes sin citar', explicacion: 'Algunas fuentes de contexto (calendario, cotización de Spotify, ficha sectorial, comunicados completos del 2T) se citan solo en tablas o en el puente.' },
  ],
  huecos: [
    { seccion: 'valoracion', campo: 'valor razonable de la participación en Spotify', tipo: 'Núcleo', intentos: '1) Informe semestral 1S26 (web de inversores con JavaScript); 2) notas de resultados del 1S26 y del 3T26 (solo la venta del 1S por 379 M; el 3T no da balance) [2, 39]; 3) cálculo propio: 6,49 M de acciones a cierre de 2025 menos ≈ 1,05 M vendidas en el 1S26, a 635,77 USD y 1,0855 USD/EUR [36] y con descuento del 35 % por reparto con artistas e impuestos: ≈ 2.070 M, más ≈ 1.140 M del resto de participadas a valor contable', decision: 'Calculado y marcado como estimación' },
    { seccion: 'financieros', campo: 'cuenta completa de los últimos 12 meses a septiembre de 2026', tipo: 'Complemento', intentos: '1) Comunicado del 3T26 (solo ventas y EBITDA) [39]; 2) transcripción y resumen de la conferencia (sin beneficio neto ni flujos) [40, 41]; 3) MarketScreener y Yahoo (sin trimestre oficial)', decision: 'Omitido: los últimos 12 meses van a junio de 2026' },
  ],
  secciones,
  dcf_justificacion: {
    ...B.dcf_justificacion,
    crecimiento: 'Ventas +7,6 % en 2026 (fijo: nueve meses con +7,7 % en euros, +11,1 % a tipo constante y +5,5 % sin Downtown; el consenso espera 13.465 M, +7,7 %) [8, 39]. Después, 6,5 % en 2027-2028, 6,0 % en 2029, 5,5 % en 2030 y bajada hasta el 3,5 % en 2032: por debajo del 8,7 % de 2025 a tipo constante, del objetivo de la empresa (7 % hasta 2028) y del 11 % anual de 2020-2025 [1, 23]. El crecimiento sale de usuarios (3-3,5 puntos) y precio (3 puntos), en línea con la IFPI (suscripciones +8,8 % en 2025) y con el 3T26 (suscripciones +9,5 % sin Downtown, más de 3,5 puntos de precio) [20, 40]. El consenso espera 14.482 M en 2027 (+7,6 %); nosotros 14.332 M.',
    margenes: 'Margen EBITDA del informe (con pagos en acciones, sin reestructuración) del 19,7 % en 2026 (nueve meses al 19,3 % con Downtown; el 4T suele ser el mejor trimestre: 20,2 % en 2025) [1, 39], subiendo al 20,6 % en 2027, 21,3 % en 2028 y 22,0 % desde 2031: equivale a volver al 22,5-23,3 % ajustado, el nivel de 2024-2025 más una parte de la nueva fase de costes (35-45 M de beneficio adicional en 2027) [1, 41]. El consenso de EBITDA ajustado supone 21,2 % en 2026, 21,5 % en 2027 y 21,9 % en 2028 [8]: vamos medio punto por encima en 2028 por el ahorro.',
    wacc: 'Tasa libre: Bund a 10 años, 3,24 % el 10-dic-2026 [26]. Beta de 1,0: la mensual de cinco años frente al AEX es 1,02 y la semanal de dos años 1,17 [6]. Prima de mercado del 5,5 % y sin prima adicional (ventas en mercados desarrollados en su mayoría). Coste de la deuda antes de impuestos del 3,6 % (bonos en euros con grado de inversión) y peso de la deuda del 15 % a valor de mercado. WACC: 7,83 % (8,06 % en octubre, por la bajada del Bund).',
    terminal: 'Gordon con crecimiento del 2,5 %, por debajo de la tasa libre menos medio punto (2,74 %) y coherente con un 1-1,5 % real más la inflación de euro y dólar. El valor terminal es el 75 % del total y equivale a 11,4 veces el EBITDA de 2032, por debajo del EV/EBITDA medio de UMG desde 2021 (21,3x) y de Warner hoy (12,8x) [33].',
  },
  puente_comentarios: {
    ...B.puente_comentarios,
    '2026e': 'Volumen 2,5 puntos (usuarios de pago y físico) y precio 3 puntos («Streaming 2.0»: algo más de 3,5 puntos en las suscripciones del 3T26) [39, 40]; otros +2,1 puntos: Downtown (≈ +5,5 en nueve meses) menos divisa (≈ −3,4) [39].',
  },
  sostenibilidad_justificacion: 'La calidad sostiene el crecimiento proyectado. (1) El crecimiento proyectado (5,7 % de media con 2026) está por debajo del que financia la reinversión bruta al ROIC actual (7,4 %) y muy por debajo del histórico (11 % anual en 2020-2025); el motor coincide en «Sí». (2) La proyección supone un rendimiento del 17,5 % para la reinversión, por debajo del ROIC incremental histórico (18,5 %). (3) La cuota se prueba a mano: la música grabada de UMG crecería al 6-6,5 % frente a un mercado que creció un 6,4 % en 2025, así que la cuota (≈ 31 %) no sube [20]. El poder de precios está demostrado (más de 3,5 puntos de precio en las suscripciones del 2T y el 3T26) [2, 40]. El riesgo para el veredicto es la IA, que recogemos en el bajista; no rebajamos el base.',
  dcf_lectura: 'El DCF da 20,63 EUR por acción, un 19,6 % sobre el precio de 17,25, con el valor terminal en el 75 %. Sube desde los 19,24 de octubre por el Bund más bajo (WACC del 7,83 %) y por Spotify en el puente. El DCF inverso: a este precio el mercado descuenta un crecimiento del 2,2 % anual en 2027-2032 (nuestro base: 5,4 %) o un margen EBITDA del 19,3 % (nuestro base: 22,0 %), con una rentabilidad implícita del 8,8 % frente a un WACC del 7,83 %. En octubre pedía un 1,3 %: el rebote ha quitado parte del descuento, pero el precio sigue suponiendo que la música grabada crece poco más que la inflación, algo que no ha pasado en once años según la IFPI [20]. Con la prima de riesgo que hoy pide el mercado (4,62 %), el valor sería de 24,24 EUR. El escenario bajista (16,29 EUR, crecimiento medio del 2,9 % y margen final del 20,5 %) queda un 5,6 % por debajo del precio: el precio ya no está por debajo de nuestro bajista, sino entre el bajista y el base.',
  escenarios_comentario: 'La asimetría del valor intrínseco sigue siendo favorable: el alcista vale 23,34 EUR (+35,3 %) y el bajista 16,29 (−5,6 %). A 12 meses, con la regla de múltiplos v3, el bajista da 14,66 EUR (−12,0 % con dividendo; PER de 13,7x × BPA de 1,07), el base 21,03 (+24,9 %) y el alcista 30,26 (+78,4 %; techo de 23,1x), asimetría de 5,0. El bajista a 12 meses es verosímil: UMG cotizó a 13,92 EUR el 5-oct-2026 [6]. Compensa: se arriesga un 12 % para ganar un 25 % en el base.',
  per_excluidos: 'Historia adelantada con el BPA ajustado diluido (base del consenso y de nuestros casos): cierre de cada año [6] ÷ BPA ajustado del año siguiente [1, 4, 5]: 2021 24,78/0,80 = 31,0x; 2022 22,51/0,87 = 25,9x; 2023 25,81/0,96 = 26,9x; 2024 24,72/1,03 = 24,0x; 2025 22,23/0,99 (nuestro 2026e, que el consenso confirma en 1,00) = 22,5x. Sin exclusiones (2021 empieza con la salida a bolsa de septiembre). Mediana de cinco años: 25,87x; mínimo 22,45x; media 26,04x (solo hay cinco años). PER actual: 17,25 ÷ 1,11 (nuestro BPA ajustado de 2027) = 15,5x. La mediana es 1,66 veces el PER actual (1,9 en octubre): el selector ya no ve la acción desrateada y decide la v3 con tope ×1,1.',
  diferencia_consenso: 'Nuestro BPA ajustado de 2027 (1,11 EUR) está un 1 % por encima del consenso (1,10) [7], y el de 2028 (1,23) supone un crecimiento del 11 % sobre 2027, parecido al que implica el consenso de EBITDA ajustado (+8,4 %) más las recompras ya hechas [8]. El objetivo base a 12 meses (21,03 EUR) queda un 1 % por debajo del objetivo medio de los analistas (21,27 EUR) y el ponderado (21,75) un 2 % por encima: tras el cambio del selector a la v3, nuestra regla y los analistas suponen la misma recuperación parcial del múltiplo (17,1x frente a 15,5x hoy).',
  media_12m: null,
  objetivo_comentario: 'El objetivo a 12 meses (21,75 EUR ponderado) supera al valor intrínseco (síntesis de 19,75 EUR) porque la regla v3 sube el PER de hoy un 10 % hacia su historia (de 15,5x a 17,1x), mientras el DCF descuenta con un WACC del 7,83 % sin suponer recuperación de múltiplo. La distancia (10 %) la cerraría una caída del Bund o la confirmación de que el crecimiento del 3T se mantiene. Con la v2 de control (historia al cierre y base al PER de hoy) la rentabilidad ponderada es del 17,1 % y la del base del 13,6 %: también Comprar. La rentabilidad a 12 meses se apoya en el crecimiento del BPA (+11 % en 2028), el dividendo del 3,0 % y una recuperación parcial del múltiplo que ya empezó en octubre.',
  valoracion_comentario: 'Pesos: DCF 50 %, comparables 20 % y escenarios 30 %; transacciones 0 % porque no hay múltiplos publicados y el bloque de control decide cualquier operación. El DCF es el método más fiable para un negocio de ingresos recurrentes y poca inversión; los comparables (PER de 15,4x de mediana) recogen un sector desrateado entero y por eso pesan poco. La dispersión es moderada: de 16,29 (escenario bajista) a 23,34 (alcista), con el DCF en 20,63 y los comparables por PER en 16,86. El puente suma 3.211 M por participadas (Spotify neta de reparto con artistas e impuestos, ≈ 2.070 M a 635,77 USD, y el resto a valor contable) y resta 696 M por el dividendo a cuenta pagado el 27-oct y las recompras posteriores al 30-jun.',
  resumen: null,
};
