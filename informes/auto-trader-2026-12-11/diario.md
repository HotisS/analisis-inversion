# Diario · Autotrader Group plc (AUTO, AUTO.L) · 11-dic-2026

- Commit de partida: 8e6e413 («Rehacer 20 prioritarios, tanda 1: Repsol, SAP, Daiichi Sankyo, Viscofan y Deckers (11-dic)»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout` ni `stash`. Solo se escribió en esta carpeta y, con `flock`, en lo que escriben `apuntar-12m.mjs auto-trader-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin subagentes; sin conector de IBKR.
- Motivo del encargo: el escáner la daba como compra posible de nivel B (≤ 5,73 GBP; cotizaba 5,72) y se pensaba que el informe del 13-nov era anterior a los resultados semestrales «de finales de noviembre». **No es así**: el 1S FY2027 (a 30-sep) se publicó el **5-nov-2026 a las 07:00** (RNS «Half Year Results», id 9859158, que es también el informe semestral oficial con la declaración de responsabilidad de los consejeros) y el informe del 13-nov ya lo recogía. Del 13-nov al 11-dic los RNS son solo recompras (16, 23 y 30-nov y 7-dic), derechos de voto (1-dic) y participaciones significativas (FIL 25 y 30-nov; Orbis 3-dic). Las cifras clave del semestre se volvieron a cotejar con el RNS (ingresos 313,4 M, beneficio operativo 198,5 M, BPA 18,10 p, ARPR 3.037 GBP, forecourts 13.762, deuda bancaria 335 M, recompras 55,7 M de acciones por 269,6 M, guía 395-415 M): iguales.
- Horas (Madrid): inicio 11:55; RNS, consenso, mercado y comparables 11:55-12:00; notas A-E (actualizacion-dic26.mjs), supuestos y textos 12:00-12:04; cálculo, Word y PDF 12:04-12:06; `apuntar-12m`, `robustez --actual` y `comprobar` 12:06-12:07; diario y revisión 12:07-12:10.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Comprobación de resultados | Listado de RNS de Investegate (AUTO) y RNS del 1S FY2027 | 2026-11-05 (sin resultados posteriores) |
| Cuentas FY2021-FY2026 | `cuentas.mjs --esef` (nombre y LEI 213800QLK9BZILB1DI86): HTTP 429 de filings.xbrl.org en tres intentos; se copia `notas/cuentas-xbrl.json` del 13-nov (no hay cuentas anuales nuevas; el cuarto intento, tras 4 minutos, también dio 429) | mar-21 a mar-26 |
| 1S FY2027 (cuenta, balance, flujos, KPI, guía) | Notas A del 13-nov, recotejadas con el RNS | 2026-09-30 |
| Recompras y acciones | RNS Transaction in Own Shares (16-nov a 7-dic) y Total Voting Rights (1-dic) | 2026-12-04 (755,17 M de derechos de voto) |
| Accionistas | TR-1 de FIL (4,83 %) y Orbis (5,08 %) | 2026-11-26 y 2026-11-30 |
| Consenso | Informe de consenso de la empresa (17 analistas, PDF escaneado, leído como imagen); Yahoo quoteSummary | 2026-11-24; 2026-12-11 |
| Precio, beta, rentabilidades, cierres de marzo | `bolsa.mjs --accion AUTO.L --indice ^FTSE --sector ISF.L --corte 2026-12-11 --cierre-mes 3 --etiqueta fin` | cierre 2026-12-10 (571,8 p) |
| Movimiento (regla 13) | `movimiento.mjs AUTO.L --json` (toma la sesión en curso del 11-dic, 573,6 p) y comparación diaria con Rightmove | 2026-12-11 |
| Comparables | Yahoo quoteSummary (`comps.mjs`, `comparables-calc.mjs`), 7 portales, cierre del 10-dic | 2026-12-10 |
| Gilt a 10 años | Banco de Inglaterra, IUDMNPY | 2026-12-09 (5,09 %) |
| Prima implícita | Damodaran ERPbymonth | diciembre de 2026 (4,62 %) |
| Cortos | FCA, posiciones cortas agregadas | 2026-12-07 (4,26 %) |
| Noticias | Car Dealer Magazine (Amazon Autos, condiciones de concesionarios, encuesta de IA), Retail Gazette | 2026-10-27 a 2026-12-10 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-auto-trader-1211`) | 2026-12-11 |
| Objetivo a 12 m y robustez | `apuntar-12m.mjs auto-trader-2026-12-11 --precios` y `robustez.mjs --actual` (con flock) | precio de `precios.json`: 2026-12-10 (571,8 p, el mismo del informe) |

## Decisiones

- **Método de la iteración**: notas del 13-nov en `notas/base-13nov/` y `actualizacion-dic26.mjs`, que reescribe lo que cambia (A: recompras; B: Amazon Autos y encuesta de IA; C: accionistas y RNS; D: identificación, puente, consenso, bolsa y regla 13, comparables, WACC; E: Amazon en el sentimiento). Textos: `textos.mjs` reexporta los del 13-nov (`base-13nov/textos.mjs`) y sustituye los que llevan cifras del motor; `resumen.mjs` reescrito.
- **Precio**: cierre del 10-dic (5,718 GBP); la sesión del 11-dic no había cerrado.
- **Acciones**: 757,3 M diluidas (755,17 M de derechos de voto el 4-dic − 0,28 ESOT + 2,40 de opciones). **Puente** del 30-sep con 69,8 M de otros ajustes (recompras de octubre, ≈35,5 M, y del 9-nov al 4-dic, 6,22 M de acciones por ≈34,2 M, con el timbre).
- **Caso base sin cambios** (no hay datos operativos nuevos): FY2027e fijo (+0,8 %, margen 66,8 %). WACC 9,44 % (gilt 5,09 %, beta ajustada 0,89, peso de la deuda 9,1 %).
- **BPA propio**: FY2029e 0,3742 / 0,4553 / 0,4803 con 729,2 M de acciones (757,3 menos ≈28,1 M que compra la recompra pendiente de ≈161 M a 5,72); FY2028e 0,4139 → PER actual 13,8x. **Base de BPA: publicado** en historia y casos (sin cambios).
- **Consenso**: el que publica la empresa (24-nov, 17 analistas) para FY2027e-FY2028e; FY2029e de MarketScreener (sigue sirviendo la página del 21-sep). EBITDA del consenso = beneficio operativo − Dealer Auction + amortizaciones.
- **Comparables**: rehechos con Yahoo al 10-dic (mediana PER NTM 16,6x; Hemnet cae un tercio desde noviembre). Nuevo control en «Revisar»: la mediana del EV/EBITDA NTM cambia mucho al quitar uno; explicado.
- **Regla 13**: no cambia. Amazon Autos (25-nov, −3,3 % ese día, ya recuperado) es el riesgo que ya recoge el bajista; sin colocaciones, ventas de directivos, ofertas ni resultados pendientes antes del 27-may-2027.
- **Controles**: 19 de 22 correctos y 3 explicados (regresión R² 0,00; comparables inestables; compra no robusta por la v2). Cobertura 92,3 %, 28 gráficos, 61 páginas. La página 2 del PDF sale en blanco con LibreOffice, como en el informe del 13-nov (la portada no cabe en una página por el nombre largo); el Word está bien.
- **Revisión a 12 meses**: v3 6,91 GBP (+22,9 % / base +23,1 %) → Comprar; v2 11,7 % → Mantener. Detalle en `revision-12m-2026-12-11.md`. `apuntar-12m --precios` (con flock): AUTO Comprar 23,5 % (5,66) → Comprar 22,9 % (5,72, 10-dic).
- **Robustez** (con flock, `--actual`): FRÁGIL; «Si la tienes»: Mantener; ¿compra robusta? no (v2 Mantener); **nivel B hoy**, límites A 5,51 y B 5,76 GBP; filtro de mantener 6,39 GBP; BPA −10 %: 10,9 / 11,1 %; colchón de BPA 7 % (comprar) y 11 % (mantener); M6 elasticidad 0,81; calidad ROIC − WACC 41,5 puntos, sostenibilidad «Sí».
- **comprobar.mjs**: ningún ERROR de esta carpeta. Fuera: ERROR C1 de Classys (otro agente de la tanda) y aviso C10 (`simbolos.json` apunta a `auto-trader-2026-11-13`: lo cambia el coordinador).
- Huecos nuevos: XBRL no rehecho (429). Se mantienen los del 13-nov (tamaño del mercado en libras, previsión del mercado, rivales privados, ESG, revisiones del consenso, ROIC de comparables, transacciones sin múltiplo, transcripción).

## Lecciones

- Antes de rehacer un informe «tras resultados», mirar el listado de RNS: el encargo suponía unos semestrales de finales de noviembre que no existen (Auto Trader los publica a primeros de noviembre; el 1S27 fue el 5-nov).
- Auto Trader publica en su web el consenso compilado de 17 analistas (`/investors/analyst-consensus/`, PDF escaneado: leerlo como imagen con `pdftoppm`), con objetivos y recomendaciones por casa y KPI (ARPR, forecourts): mejor que MarketScreener y Stock Analysis, que siguen en páginas de septiembre.
- filings.xbrl.org devolvía HTTP 429 con varios agentes a la vez (también con el LEI y tras esperar 4 minutos).
