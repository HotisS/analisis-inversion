// Textos puestos al día para el corte del 11-dic-2026 (iteración sin resultados nuevos del informe del 9-nov-2026).
// Sustituyen a los de iteracion.mjs (textos.mjs los aplica al final). Cifras de valoración: las de calc tras el cálculo
// del 11-dic. Citas nuevas: [D32] históricos al 11-dic, [D33] consenso de Yahoo, [D34] comparables, [D35] JGB, [D36] BCE,
// [D37] recortes de objetivos (Kabutan), [D38] sesión del 25-nov; [C30] COO, [C31] solicitud en Japón, [C32] comunicados de
// EE. UU., [C33] Kabutan; [B35] SABCS (ASCENT-07), [B36] TRADE-DXd; [A23] calendario IR; [E11]-[E14] foros.
import { iteracion as it } from './iteracion.mjs';

export const diciembre = {

  limitaciones: `Una sola línea: Bolsa de Tokio (Prime), código 4568; el ADR sin patrocinio (DSNKY) no se usa. Cuentas NIIF en JPY. **Ejercicio a marzo con la etiqueta de la empresa**: «FY2025» es abril de 2025 a marzo de 2026 y los trimestres se nombran con ella («2T26» = julio-septiembre de 2026) [A20]. **Precio**: cierre del 11-dic-2026 (2.920 JPY) [D32]. **Iteración sin resultados nuevos** del informe del 9-nov-2026 (el 3T FY2026 se publica el 29-ene-2027 [A23]): las cuentas, el LTM a septiembre y el puente a 30-sep-2026 son los mismos y se han vuelto a comprobar contra el Tanshin del 2T (ingresos del semestre 1.167.233 M, beneficio operativo 193.795 M, beneficio atribuido 151.534 M, BPA 83,22, bonos y préstamos 406 + 499.927 M, 1.862.893.329 acciones emitidas y 40.827.459 en autocartera) [A20]; cambian el precio, la bolsa, el consenso, la tasa libre, los comparables (rehechos con los datos de cada empresa al 11-dic) y los hechos del 9-nov al 11-dic [D32-D37, C30-C33]. Las cuentas anuales FY2017-FY2025 se comprobaron una a una en noviembre contra los estados financieros auditados [A1, A5, A6, A7, A8]. **FY2025 con las cifras corregidas** el 31-jul-2026 [A3]. **Dos definiciones de beneficio operativo básico**: hasta FY2025, sin ingresos y gastos temporales; desde FY2026, sin amortización de intangibles de producto y con la compensación a fabricantes dentro [A20]; el informe usa el beneficio operativo publicado. **Ingresos diferidos**: el margen EBITDA del DCF excluye la amortización no monetaria de los pagos iniciales de AstraZeneca y Merck, cuya caja ya está en el balance; el BPA del objetivo a 12 meses sí la incluye, como el publicado. El consenso de FY2028e y los EBITDA de consenso son de MarketScreener, sin actualizar desde octubre [D9].`,

  controles_explicados: it.controles_explicados.map((c) => c.control.startsWith('Proyección propia')
    ? { ...c, explicacion: c.explicacion.replace('[D28]', '[D33]') } : c),

  comparables: {
    comentario: `Daiichi cotiza en la mediana de sus comparables por beneficio y por debajo por EBITDA: 16,5 veces el beneficio de consenso de los próximos 12 meses frente a una mediana de 16,4, y 11,1 veces el EBITDA de los últimos 12 meses frente a 12,6 [D34]. Las cifras se han rehecho el 11-dic con los datos de cada empresa; en un mes la mediana del PER baja de 17,4 a 16,4 veces, sobre todo porque las farmacéuticas estadounidenses y AstraZeneca suben su BPA de consenso más que su precio. Takeda queda sin PER: Yahoo ha pasado su consenso a BPA «core», que no es la base publicada de Daiichi. El EV/ventas (2,1 veces) parece barato solo porque Daiichi entrega el 50 % del margen bruto de Enhertu y Datroway a sus socios. El PER de consenso de Daiichi se apoya en un BPA de FY2027e (186,4 JPY) que cuenta con más de lo que nosotros vemos (133,9). Usamos el PER con un peso del 35 %: da 2.905,07 JPY, casi el precio.`,
  },

  multiplos_historicos: {
    comentario: `Con 11,1 veces el EBITDA de los últimos 12 meses, Daiichi cotiza por debajo del mínimo de nueve ejercicios (13,6 veces) [D32]. El cambio es estructural, no solo de humor: los múltiplos de FY2019-FY2023 pagaban una plataforma de ADC sin competencia y un beneficio que se multiplicaba por cuatro; hoy el crecimiento de FY2027 es del 2 %, los competidores chinos licencian ADC con la misma diana y el JGB a 10 años rinde un 2,68 % [D35]. Sobre el BPA real del año siguiente (historia adelantada de herramientas/historia-adelantada.mjs), el PER ha bajado de 92,4 veces (FY2020) y 47,1 (FY2021) a 26,7 (FY2024); FY2025 aún no tiene BPA real del año siguiente. La mediana de cinco años, 46,1 veces, es 2,11 veces el PER actual (21,8): la empresa está **desrateada** y el selector manda a la regla v2, que no supone que vuelva el múltiplo antiguo.`,
  },

  dcf_justificacion: {
    ...it.dcf_justificacion,
    crecimiento: it.dcf_justificacion.crecimiento.replaceAll('[D28]', '[D33]').replace('consenso +11,7 %', 'consenso +12,0 % (2,38 billones)').replace('consenso +1,8 %', 'consenso +1,2 %'),
    wacc: `Tasa libre: JGB a 10 años al 2,681 % el 10-dic-2026, último dato publicado (2,696 % el 6-nov y 3,111 % el 7-oct) [D35]. **Beta 0,91**: media de la ajustada semanal frente al TOPIX (0,82, cinco años; 0,73 sin ajustar, 0,62 semanal a dos años y 0,67 mensual) [D32] y la sectorial de Damodaran (farmacéuticas de Japón 0,98 desapalancada, 1,07 corregida por caja; mundo 1,00) [P3]. Prima de mercado 4,23 % y prima país de Japón 0,91 % (5,14 % en total) [P2]. Coste de la deuda del 2,0 % (los bonos de octubre pagan un 2,41-3,16 %) [A20] y peso del 11 % a valor de mercado. WACC del 6,79 % (6,80 % en noviembre). Con la beta mensual (0,67) el WACC bajaría a unos 5,7 % y el valor subiría; no la usamos porque el riesgo de la acción es propio y la volatilidad (39,7 %) no cuadra con una beta tan baja.`,
  },

  dcf_lectura: `El DCF da **3.393,90 JPY por acción, un 16,2 % por encima del precio**, con el valor terminal en el 66 % y un WACC del 6,79 %. El DCF inverso dice que el precio descuenta un crecimiento del −0,2 % anual en FY2027e-FY2035e y un margen EBITDA del 16,4 %, frente al 3,3 % y el 18,5 % del caso base en esos años, y una rentabilidad implícita del 7,6 % frente al 6,79 % del WACC. Es un precio poco exigente: si solo se cuentan los productos e indicaciones ya aprobados (sin I-DXd, R-DXd ni HER3-DXd, y sin Datroway en primera línea de pulmón), el DCF baja a 2.747,33 JPY (estimación propia con el motor: 3 puntos menos de crecimiento en FY2027-FY2031 y 1,5 de margen), un 5,9 % por debajo del precio. **Unos 647 JPY por acción (el 19,1 % del valor base) dependen de productos e indicaciones aún no aprobados**, y el precio paga poco de eso: algo más que en noviembre, porque la acción ha subido un 2,6 % y el valor casi no se ha movido. La sensibilidad es alta: con medio punto más de WACC el valor baja a 3.088,03 y con un punto menos de crecimiento terminal, a 3.010,83. Frente a noviembre (3.369,25) el valor sube un 0,7 %, por la tasa libre (2,681 % frente a 2,696 %).`,

  escenarios_comentario: `La asimetría es de 2,11 veces: el alcista gana un 65,1 % (4.821,62 JPY) y el bajista pierde un 30,9 % (2.016,44 JPY). El bajista no es cosmético: es lo que ya pasó con I-DXd, extendido a toda la cartera. El ponderado (25/50/25) queda en 3.406,47 JPY, casi igual que el base, porque la cartera de I+D es binaria en los dos sentidos. La asimetría empeora frente a noviembre (2,30 veces) solo porque el precio ha subido un 2,6 %; los escenarios no cambian.`,

  valoracion_comentario: it.valoracion_comentario
    .replace('los comparables entran por el PER de los próximos 12 meses (mediana de 17,4 veces → 3.020,67 JPY, rehechos el 9-nov con los datos de cada empresa)', 'los comparables entran por el PER de los próximos 12 meses (mediana de 16,4 veces → 2.905,07 JPY, rehechos el 11-dic con los datos de cada empresa [D34])')
    .replace('La dispersión es estrecha (3.021-3.381 JPY en los tres métodos): todos dicen que el precio está por debajo del valor, con poco margen.', 'La dispersión es estrecha (2.905-3.406 JPY en los tres métodos): el DCF y los escenarios dicen que el precio está un 16 % por debajo del valor y los comparables, que está en su sitio; la síntesis da 3.225,32 JPY (+10,5 %). Con la prima implícita del mercado de diciembre (4,62 %), 3.094,56 JPY (+6,0 %).'),

  objetivo_12m: {
    ...it.objetivo_12m,
    diferencia_consenso: 'Nuestro BPA base de FY2028e (154,91) queda un 15,0 % por debajo del consenso de MarketScreener (182,2, sin actualizar desde octubre) y nuestro precio base (3.377,04) un 14,2 % por debajo del objetivo medio de los analistas (3.933,75, que ha bajado desde 4.021,25 en noviembre con los recortes de Morgan Stanley MUFG y Mizuho) [D33, D37]. Las ventas casi coinciden; la diferencia está en el margen: no contamos con que se repitan los hitos de ventas de Enhertu ni con más pagos de socios, y aplicamos un 25 % de impuestos (20,6 % en el semestre). No acercamos la cifra.',
    comentario: 'El objetivo a 12 meses (3.569,58 JPY) queda un 10,7 % por encima del valor intrínseco (3.225,32, +10,5 %): la regla v2 mantiene el PER de hoy (21,8 veces) y la rentabilidad sale del crecimiento del BPA hasta FY2028e y del dividendo, mientras el DCF descuenta la pérdida de exclusividad de Enhertu desde 2031 y los comparables pesan con un PER de 16,4 veces. La historia del PER es la de noviembre (no hay BPA real nuevo): sin FY2025, la mediana es de 46,1 veces y la empresa está desrateada, así que no se cuenta con recuperar múltiplo. La distancia entre los dos valores es menor del 25 %: la tesis es a 12 meses.',
  },

  bolsa: {
    comentario: `En doce meses la acción pierde un 10,3 % con dividendos, frente al +14,9 % del ETF del TOPIX (1305.T) y el +20,7 % del ETF farmacéutico (1621.T) [D32]. La beta es baja (0,67 frente al TOPIX, mensual a 5 años) para una volatilidad del 39,7 %: el riesgo es propio, salvo en días de mercado como el 6-nov. Las sesiones que explican el año: 24-abr-2026 (−10,4 %, resultados de FY2025 aplazados), 31-jul (−11,1 %, 1T con la corrección de las cuentas de FY2025), 27-oct (−8,2 %, ESMO y AVANZAR), 30-oct a 5-nov (+17,6 % en cuatro sesiones con los resultados del 2T) y 6-nov (−10,1 %, caída del mercado japonés) [D32, P6, P8]. Desde el informe anterior: −3,1 % el 17-nov con el recorte de objetivo de Morgan Stanley MUFG [D37], +5,8 % el 25-nov con el sector farmacéutico a la cabeza de la bolsa [D38], cuatro sesiones por encima de 3.000 JPY (7 a 10-dic) y −3,4 % el 11-dic, día de caída general (TOPIX −3,1 %) y del recorte de Mizuho [D32, D37].`,
    contexto: {
      movimiento: { fecha: '2026-12-11', var_1m_pct: 5.4, var_3m_pct: 6.7, var_6m_pct: 15.5, var_12m_pct: -23.3, dist_max_52s_pct: -24.4, dist_min_52s_pct: 22.1, dist_max_historico_pct: -52.5, tendencia: 'alcista', volatilidad_60d_pct: 43.4, avisos: [] },
      movimientos_fuertes: [
        ...it.bolsa.contexto.movimientos_fuertes.map((m) => ({ ...m, causa: m.causa.replace('[D27]', '[D32]') })),
        { periodo: 'nov-dic-2026', var_pct: 5.4, causa: 'Sin movimiento fuerte en el mes (+5,4 %): sube con el sector farmacéutico el 25-nov (+5,8 %) [D38] y por encima de 3.000 JPY del 7 al 10-dic, y cae un 3,4 % el 11-dic con el mercado (TOPIX −3,1 %) y el recorte de objetivo de Mizuho [D32, D37].', veredicto: 'no cambia', condicion: null },
      ],
      noticias: [
        ...it.bolsa.contexto.noticias.filter((n) => n.fecha < '2026-11-09'),
        { fecha: '2026-11-12', tipo: 'demanda o regulador', hecho: 'Solicitud en Japón de Enhertu para carcinosarcoma uterino con expresión de HER2 (ensayo STATICE); indicación pequeña [C31].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-11-17', tipo: 'recomendación', hecho: 'Morgan Stanley MUFG baja su objetivo de 4.850 a 4.450 JPY y mantiene sobreponderar; la acción cae un 3,1 % ese día [D37, D32].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-12-01', tipo: 'directivos', hecho: 'Shizuko Ueno, directora de operaciones (COO) desde el 1-abr-2027, junto al CEO; nuevos directores de estrategia y de asuntos corporativos. Sucesión interna, sin cambio de CEO [C30].', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-12-09', tipo: 'rumor', hecho: 'Datos de la SABCS: el Trodelvy de Gilead (ADC anti-TROP2, rival de Datroway) falla su objetivo principal en ASCENT-07; en sentido contrario, Datroway no logra ninguna respuesta tras Enhertu en el fase 2 TRADE-DXd (28 pacientes) [B35, B36]. Son datos clínicos, no un hecho pendiente.', veredicto: 'no cambia', condicion: null },
        { fecha: '2026-12-11', tipo: 'recomendación', hecho: 'Mizuho baja su objetivo de 4.100 a 3.600 JPY y mantiene comprar. Consenso de Yahoo: 16 analistas, 13 comprar y 3 mantener; objetivo medio 3.933,75 JPY (4.021,25 el 9-nov) [D37, D33].', veredicto: 'no cambia', condicion: null },
        { fecha: '2027-01-29', tipo: 'resultados', hecho: 'Resultados del 3T FY2026 (fecha del calendario de la empresa) y lectura de AVANZAR en enero-marzo de 2027 [A23, A22].', veredicto: 'no cambia', condicion: null },
      ],
      proximos_resultados: '2027-01-29',
      veredicto: 'no cambia',
      condicion: null,
      comentario: 'El precio sube un 5,4 % en el mes y un 6,7 % en tres meses, pero sigue un 24,4 % bajo el máximo de 52 semanas; está un 5,5 % sobre su media de 200 sesiones, con tendencia alcista y sin avisos de movimiento. Desde el 9-nov no hay movimiento fuerte: la subida del 25-nov fue del sector y la caída del 11-dic, del mercado, con un recorte de objetivo que no cambia la recomendación del analista. No hay colocación, ampliación, oferta ni decisión regulatoria o judicial con fecha que pueda mover el precio más de un 5 % en contra antes de una compra: AVANZAR es un hecho del propio análisis (está en los escenarios) y los resultados del 29-ene no aplazan nada (regla 11). Veredicto: no cambia.',
    },
  },

  riesgos_valor: {
    ...it.riesgos_valor,
    ild: '−19 % a −41 % (entre el caso de solo aprobados, 2.747 JPY, y el bajista, 2.016 JPY)',
    contable: '−9 % (medio punto más de WACC: 3.088,03 JPY)',
    premortem: it.riesgos_valor.premortem.replace('Noviembre de 2029', 'Diciembre de 2029').replace('(2.742 JPY)', '(2.747 JPY)'),
  },
};
