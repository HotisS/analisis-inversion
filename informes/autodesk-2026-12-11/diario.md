# Diario · Autodesk, Inc. (ADSK) · 11-dic-2026

- Commit de partida: `a8016b2` («Rehacer 20 prioritarios, tanda 3: Lotes, Chemed, Royal Unibrew, Hershey y Graco (11-dic)»). Encargo de la tanda del 11-dic: rehacer el informe value (calidad completa a −13,8 % de su límite A y resultados del 3T FY27 sin recoger). Informe anterior: `informes/autodesk-2026-10-15/`. Sin subagentes: fases A-E hechas a mano partiendo de las notas del 15-oct, con cada dato que cambia comprobado a hoy (`notas/actualizacion-dic26.mjs`).
- Horas de Madrid: inicio 12:44; cuentas, bolsa y documentos de la SEC 12:44-12:52; consenso, comparables, noticias y sentimiento 12:52-12:56; notas, supuestos y textos 12:56-13:00; cálculo, Word y PDF 13:00-13:02; apuntar-12m, robustez y comprobar (con flock) 13:02-13:03; revisión 12 m y diario 13:03-13:05.

## Pasos y fecha de los datos
| Paso | Fuente | Fecha de los datos |
|---|---|---|
| Cuentas anuales (`cuentas.mjs --sec ADSK`) | XBRL de la SEC | FY2017-FY2026 (sin cambios frente a octubre) |
| Trimestre, LTM, balance y puente | 10-Q del 3T FY27 y nota de prensa (8-K ex. 99.1) | 31-oct-2026 |
| Transcripción del 3T FY27 | roic.ai | 24-nov-2026 |
| Precio, rango, beta (`bolsa.mjs --etiqueta fin`) | Yahoo | cierre 10-dic-2026 (230,95) |
| Consenso y objetivos | Stock Analysis (forecast y estadísticas); MarketScreener para el BPA GAAP FY28-29 | 10-dic-2026 / 18-oct-2026 |
| Comparables (SNPS, CDNS, DSY, BSY, NEM, TRMB) | Stock Analysis + BCE 1,0855 | 10-dic-2026 |
| Bono a 10 años | Tesoro de EE. UU. | 10-dic-2026 (4,93 %) |
| Prima implícita | Damodaran ERPbymonth | dic-2026 (4,62 %) |
| Directivos | Form 4 y Form 144 de EDGAR; 10-Q (Item 5) | hasta 10-dic-2026 |
| Noticias y movimiento | Finviz, StockStory, RSS de Seeking Alpha | 15-oct a 10-dic-2026 |
| Sentimiento | Stocktwits API, RSS de Seeking Alpha | nov-dic 2026 |

## Decisiones
- Nuevo trimestre: LTM a oct-26 (ingresos 8.097 M, EBITDA 2.362 M, BPA 8,80); puente a 31-oct (deuda 4.469, caja 1.901, asociadas 392); 209 M acciones.
- FY2027e fijado en la guía (16,1 %, 8.366 M); FY2028e 10,5 % (consenso 9.260 M): sin el nuevo modelo de transacción (≈1,5 pp) y con un año entero de MaintainX. Márgenes hacia el 41 % non-GAAP en FY2029 (EBITDA con pagos en acciones 33,3 %).
- WACC 10,63 % (tasa libre 4,93 %, beta 1,15, prima 5,5 %). Terminal Gordon 3 %. Pesos DCF 50 / escenarios 30 / comparables 20.
- `base_bpa: ajustado` en objetivo_12m y per_historico («GAAP sin no recurrentes», historia en la misma base).
- Añadido `bolsa.contexto` (regla 13), que faltaba en el informe de octubre. Veredicto: **no cambia** (resultados batidos, guía elevada, caída de −3,5 % el 25-nov por billings; sin ventas de directivos, sin colocaciones, sin activista nuevo; rumor de compra de Procore sin fuente).
- Segmentos M&E y Otros fusionados (la empresa ya no los separa igual tras MaintainX).
- Recomendación: Mantener (sigue la regla), convicción baja (reglas absoluta Vender y relativa Mantener).

## Resultado
- v2 (decide por el selector, 1,94x) 19,6 % / base 16,2 %; v3 sin selector 31,9 % / 27,8 %; BPA −10 % 7,7 % / 4,6 %. Objetivo ponderado 276,27 USD. Valor intrínseco 219,00 (−5,2 %); DCF 203,80 (WACC 10,63 %); con la prima del mercado 242,46.
- Robustez SÓLIDA; Si la tienes: Mantener; ¿Compra robusta?: no. Nivel hoy: ninguno (A ≤ 215,71; B ≤ 218,99). Filtro de mantener 251,15 USD; banda Vender de la regla > 306,96.
- `apuntar-12m.mjs autodesk-2026-12-11 --precios` y `robustez.mjs informes/autodesk-2026-12-11 --actual` con flock. `comprobar.mjs`: ningún ERROR en esta carpeta (C10: `simbolos.json` apunta aún a la carpeta vieja de ADSK; lo cambia el coordinador).
- Línea de la revisión a 12 meses: ADSK: Mantener 16,4 % (239,90) → Mantener 19,6 % (230,95, 10-dic).

## Lecciones (propuestas, no aplicadas)
- Yahoo quoteSummary devuelve 401/429 («Too Many Requests») cuando varios agentes de una tanda lo usan a la vez; Stock Analysis (vía `descargar.mjs`) sirve para consenso y comparables de EE. UU.
- MarketScreener da 403 a `descargar.mjs` y la página vista por WebFetch puede estar en caché de semanas: anotar su fecha.
