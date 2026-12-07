// Resumen ejecutivo (Nemetschek, corte 2026-12-07, iteración nueva y completa antes de decidir una venta). Se escribe el último; cifras del motor tal cual.

const sintesis = `**La recomendación y por qué.** Comprar por la regla, con convicción media; para quien la tiene, mantener. El objetivo a 12 meses es de 68,64 EUR (nuestro BPA de 2028e por el PER de hoy, sin recuperar múltiplo): un 27,0 % sobre el precio de 54,60 EUR con el dividendo y un 26,0 % en el caso base. El valor intrínseco es de 79,21 EUR (+45,1 %) y el objetivo medio de los analistas, de 82,65 EUR [D49]. El precio descuenta que el crecimiento cae a la mitad y las cifras de 9M26 no lo muestran. El motor sugiere convicción alta; la dejamos en media por tres razones: la compra no aguanta un BPA un 10 % peor (ponderada del 14,3 %), el múltiplo del sector puede seguir bajando y el ROIC caerá cerca del WACC con HCSS. Subiría con una guía orgánica de 2027 de dos dígitos; bajaría con un ARR orgánico por debajo del 10 %.

**Qué ha pasado desde el 23-nov.** Nada de la empresa: ni resultados, ni guía, ni recompras, ni ventas de directivos. El presidente del consejo de supervisión compró 2.000 acciones a 50,60 EUR el día de la rebaja de JPMorgan, la única operación de un consejero [D63, D64]. JPMorgan repitió «Underweight» y 50 EUR el 1-dic; Exane subió su objetivo de 75 a 80 EUR [D54, D55]. La acción rebotó un 7 % desde el mínimo de 49,30 EUR y lleva dos semanas en lateral; el consenso de BPA de 2027e se estabiliza (2,76 EUR) [D49].

**El negocio.** El 96 % de los ingresos es recurrente [A17]. El ROIC de 2025 es del 19,2 % frente a un WACC del 8,21 % (11,0 puntos: hoy pasa el filtro de calidad), pero HCSS triplica el capital invertido (3.380 M) y, con las cuentas de 2026, lo bajará a ≈ 11 %, unos 3 puntos sobre el WACC (estimación propia). La calidad sí sostiene el crecimiento que proyectamos (9,5 % anual de 2027e a 2035e, como su mercado y sin capital nuevo).

**Valoración.** El DCF inverso dice que el precio supone un crecimiento del 5,4 % anual, frente al 9,5 % de nuestro caso base, o un margen del 26,1 % en vez del 35,5 %. Cotiza a 15,2 veces el EBITDA y 20,0 veces el beneficio de los próximos 12 meses, por debajo de sus comparables (20,2 y 21,3), también desrateados [D51]. Como el PER de hoy (25,9 veces) es la mitad de su mediana de cinco años, la regla es la v2: no supone que vuelva la prima (la v3 daría un 39,8 %). Hemos bajado el orgánico de 2027e al 9,5 % por el freno de Design y Media que señala JPMorgan; nuestro BPA de 2028e queda un 13 % bajo el consenso porque es publicado [D50].

**Riesgos y catalizadores.** El mayor riesgo es que la IA reduzca las licencias de diseño (bajista: 45,21 EUR). El segundo, que el sector siga perdiendo múltiplo: con el PER de los comparables el objetivo bajaría a ≈ 56 EUR. El tercero toca a quien la tiene: con las cuentas de 2026, hacia el 18-mar-2027, el ROIC quedará unos 3 puntos sobre el WACC, por debajo de los 4,5 que exige mantener, y el filtro de calidad pedirá vender salvo excepción. El catalizador es esa misma cita: la guía de 2027.

**Qué cambiaría la decisión.** Para quien la tiene, el precio de venta es el filtro de mantener, 63,00 EUR con el objetivo fijo; la banda Vender de la regla (ponderada ≤ −10 %) empieza en 77,02 EUR. Para comprar: nivel A por debajo de 54,31 EUR y nivel B hasta 56,78 EUR; hoy está en B. Pasaríamos a Mantener con una guía orgánica de 2027 por debajo del 10 %, y a Vender para quien la tiene si las cuentas de 2026 dejan el ROIC a menos de 4,5 puntos del WACC.`;

export const resumen = {
  recomendacion: 'Comprar',
  conviccion: 'Media',
  justificacion_recomendacion: null,
  horizonte: '12 meses',
  sintesis,
  tesis: `Nemetschek es uno de los tres grandes del software de diseño y construcción: 1.337,1 M de ingresos en los últimos 12 meses, un 96 % recurrentes en 9M26, y un margen EBITDA orgánico del 32,1 % [A17]. Con HCSS, cerrada el 1-jul-2026, gana la obra civil de EE. UU. y facturará unos 1.700 M en 2027 según el consenso [D49].

El precio de 54,60 EUR, un 42 % bajo el máximo de 52 semanas, descuenta un crecimiento del 5,4 % anual hasta 2035 con nuestro margen, o un margen del 26,1 % con nuestro crecimiento. Cotiza a 15,2 veces el EBITDA de los próximos 12 meses, por debajo de sus comparables, y a 26,5 veces el beneficio de los últimos 12, la mitad de su media de la década [D48, D51].

El mercado acierta al quitarle la prima: la IA puede cambiar cómo se cobra el diseño, Design frenó en el 3T26, Thoma Bravo se queda el 28 % de la mejor división y el ROIC caerá con HCSS. Se equivoca si cree que el crecimiento cae ya a la mitad: el ARR orgánico crece un 16,6 % a tipo constante y la guía de 2026 se confirmó entera [A17]. Para invertir hay que creer que crecerá con su mercado y que la IA será un módulo que cobrar y no un sustituto.`,
  vision_diferencial: {
    mercado_descuenta: `Un crecimiento del 5,4 % anual con nuestro margen, o un margen del 26,1 % con nuestro crecimiento: que la IA quita licencias a Design desde ya, que el múltiplo del software no vuelve y que la dilución de Thoma Bravo pesa más que HCSS.`,
    nuestra_vision: `Un crecimiento del 9,5 % anual, el del mercado, y un margen EBITDA que sube al 35,5 % con la escala de la suscripción y de Build (44,7 % orgánico en el 3T26). En el objetivo a 12 meses no suponemos que vuelva el múltiplo: solo que crece el BPA.`,
    por_que: `Porque el frenazo del 3T26 viene del ritmo de migración en Design y no de precios ni de bajas, según la empresa, y el ARR orgánico sigue al 16,6 % [A17, A20]. La caída de noviembre es del sector y de una opinión de analista, no de las cifras [D41, D45]; el único que ha operado desde entonces con información de dentro ha comprado [D63].`,
  },
  a_favor: [
    '**Ingresos recurrentes**: el 96 % de las ventas de 9M26, con 594,3 M cobrados por adelantado [A17].',
    '**Guía de 2026 confirmada**: 14,6 % orgánico a tipo constante en 9M26 y ARR orgánico +16,6 % [A17].',
    '**El precio descuenta un 5,4 % de crecimiento**, la mitad de nuestro caso base (9,5 %) y del mercado (9,9 %).',
    '**Múltiplos por debajo del sector**: 15,2 veces el EBITDA de los próximos 12 meses frente a 20,2 de mediana [D51].',
    '**Compras de consejeros** a 50,60-62,31 EUR (julio, agosto y 23-nov) y ninguna venta de directivos en 2026 [D63, D64].',
  ],
  en_contra: [
    '**Riesgo de la IA** sobre las licencias de diseño: el bajista vale 45,21 EUR.',
    '**ROIC a la baja**: el capital invertido se triplica a 3.380 M; ≈ 11 % con las cuentas de 2026 y ≈ 10 % con las de 2027, unos 3 y 1,6 puntos sobre el WACC (estimación propia).',
    '**Desrateo del sector**: la mediana del PER de los comparables sigue en 21,3 veces, frente a 29,5 el 6-nov [D51].',
    '**Thoma Bravo con ≈ 28 % de Build**: 1.791,4 M de minoritario y 12,3 M del beneficio del 3T26 [A17].',
    '**No es compra robusta**: con un BPA un 10 % peor la ponderada baja al 14,3 %, bajo el 15 % que pide la compra.',
  ],
  que_vigilar: `La tesis depende de que el crecimiento orgánico siga en dos dígitos en 2027 mientras la IA llega al diseño, y de que HCSS rinda lo bastante para que el ROIC no se hunda. La señal de que no se cumple sería una guía orgánica de 2027 de un dígito, un ARR orgánico por debajo del 10 % o un ROIC de 2026 por debajo del 12,7 % (WACC + 4,5), que es lo que esperamos y que activaría el filtro de calidad.`,
  cambiaria_recomendacion: [
    'Si el precio supera 63,00 EUR, el filtro de mantener deja de cumplirse con el objetivo fijo (precio de venta para quien la tiene); la banda Vender de la regla empieza en 77,02 EUR.',
    'Si la guía orgánica de 2027 queda por debajo del 10 %, pasaríamos a Mantener.',
    'Si el ARR orgánico crece menos del 10 % a tipo constante, revisaríamos el caso base hacia el bajista.',
    'Si el ROIC de 2026 de las cuentas anuales supera al WACC en menos de 4,5 puntos (por debajo del ≈ 12,7 %), el filtro de calidad pediría vender a quien la tiene; nuestra estimación es ≈ 11 %.',
    'Si la mediana del PER de los comparables baja de 18 veces, el objetivo a 12 meses bajaría por debajo del precio de hoy.',
  ],
  kpis_seguimiento: [
    { kpi: 'ARR orgánico a tipo constante', nivel_actual: '1.270,1 M (+16,6 %, sep-26)', umbral_alerta: '< +10 %', por_que: 'La IA se vería primero aquí.' },
    { kpi: 'Crecimiento de Design a tipo constante', nivel_actual: '+8,6 % (9M26); +6,5 % en el 3T26', umbral_alerta: '< +5 %', por_que: 'Es la división expuesta a la IA y la que frenó.' },
    { kpi: 'Mediana del PER de los comparables', nivel_actual: '21,3 veces (7-dic)', umbral_alerta: '< 18 veces', por_que: 'Mide si el desrateo del software sigue.' },
    { kpi: 'ROIC con el capital de HCSS', nivel_actual: '19,2 % con las cuentas de 2025; ≈ 11 % estimado para 2026', umbral_alerta: '< 12,7 % en las cuentas de 2026', por_que: 'Filtro de calidad para mantener (WACC + 4,5).' },
    { kpi: 'Minoritarios en la cuenta', nivel_actual: '12,3 M (3T26)', umbral_alerta: '> 30 % del beneficio antes de impuestos de Build', por_que: 'Mide lo que se lleva Thoma Bravo.' },
  ],
  confianza: 'Media',
};
