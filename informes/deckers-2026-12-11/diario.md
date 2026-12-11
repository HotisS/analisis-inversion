# Diario · Deckers Outdoor Corporation (DECK) · 11-dic-2026

- Commit de partida: 3eff4c2 («Escáner 11-dic: revisiones de resultados»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs deckers-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Temporales en /tmp. Sin conector de IBKR.
- Motivo: el escáner la daba como compra posible de nivel B (≤ 78,01 USD; cotizaba a 74,63) con una revisión rápida ×0,95, pero el informe anterior (`informes/deckers-2026-10-11/`) era previo a los resultados del 2T FY2027 del 22-oct-2026 (fecha comprobada en el 8-K 2.02 de EDGAR).
- Fase 1: USD, US GAAP, ejercicio a 31-mar con etiqueta «fin» (FY2027 = abr-2026 a mar-2027). Último documento: 10-Q del 2T27 (30-sep-2026, presentado el 29-oct). Próximos resultados: 28-ene-2027 (estimada por Yahoo; sin anunciar).
- Horas (Madrid): inicio 11:23; cuentas XBRL, EDGAR (10-Q, 8-K, 13G, Form 4), bolsa y movimiento 11:23-11:26; transcripción, noticias, consenso, comparables, bono y prima 11:26-11:29; notas A-E, supuestos, propio y textos 11:29-11:33; cálculo, Word, PDF, `apuntar-12m`, `robustez` y `comprobar` 11:33-11:38.
- Sin subagentes: fases A-E propias. Método: `notas/construir-notas.mjs` parte de las notas del 11-oct (copiadas en `notas/previo/`, con su numeración de fuentes para que las citas viejas sigan valiendo) y sustituye lo que cambia; `supuestos.mjs`, `propio.mjs`, `textos.mjs` y `resumen.mjs` reescritos.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas anuales FY2017-FY2026 | `cuentas.mjs --sec DECK` (XBRL companyfacts); comparadas campo a campo con la nota A anterior: solo difieren BPA y acciones de FY2017-FY2022 (reexpresados por el desdoblamiento 6x1) y las recompras de FY2025 (571 frente a 567 M, con el impuesto especial) | 31-mar-2026 |
| 2T27, balance a 30-sep, flujos del 1S, aranceles IEEPA, demandas, acciones | 10-Q (deck-20260930.htm) y 8-K del 22-oct (anexo 99.1) | 30-sep-2026 / 8-oct-2026 |
| Conferencia del 2T27 | Earnings Whispers (transcripción con errores de nombres) | 22-oct-2026 |
| Consejo (Shanahan → Levesque) | 8-K Item 5.02 | 22-oct-2026 |
| Operaciones de directivos | `form4.mjs --desde 2025-12-01`; Form 4 de nov-2026 = concesiones (código A) | 11-dic-2026 |
| Accionistas | 13G de AQR (6,09 %) | 30-sep-2026 |
| Precio, rango, rentabilidades, beta, cierres de ejercicio | `bolsa.mjs --accion DECK --indice SPY --sector XLY --corte 2026-12-11 --cierre-mes 3 --etiqueta fin` (sin `--etiqueta fin` nombraba FY2019 el cierre de mar-2020) | cierre del 10-dic-2026 (74,63) |
| Movimiento (regla 13) | `movimiento.mjs DECK` + históricos de NKE, ONON, CROX, BIRK y XLY para atribuir las caídas | 10-dic-2026 |
| Consenso, objetivos, cambios de recomendación | Yahoo quoteSummary (`notas/comps.mjs`) y MarketBeat | 10 y 11-dic-2026 |
| Comparables (8, los mismos de octubre) | Yahoo quoteSummary + BCE (`notas/comps-tabla.mjs`); BPA estimado convertido de CHF y EUR (On, Birkenstock) | 10-dic-2026 |
| Tesoro a 10 años | CSV diario del Tesoro | 10-dic-2026 (4,93 %) |
| Prima implícita | Damodaran ERPbymonth | dic-2026 (4,62 %) |
| Noticias y foros | RSS de Seeking Alpha, API de Stocktwits, StockStory, Stocktwits News, Trefis | 22-oct a 11-dic-2026 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-deckers-1211`) | 11-dic-2026 |
| Objetivo a 12 m | `flock … apuntar-12m.mjs deckers-2026-12-11 --precios` | precio de `precios.json`: 10-dic-2026 (74,63) |
| Robustez | `flock … robustez.mjs informes/deckers-2026-12-11 --actual` | 74,63 (10-dic) |

## Decisiones

- **Precio**: cierre del 10-dic (74,63 USD), el mismo que tiene `precios.json`: informe, `apuntar-12m` y `robustez` salen al mismo precio.
- **Acciones y puente**: 133,92 M (133,67 M a 30-sep + 0,26 M de dilución) con la caja de 30-sep (1.209,7 M); sin deuda; arrendamientos operativos fuera (US GAAP); sin otros ajustes.
- **LTM a sep-2026** (FY2026 + 1S27 − 1S26) con −46,0 M de no recurrentes en el EBITDA (devoluciones de aranceles del 2T27).
- **FY2027e fijo** (dos trimestres y guía): +4,4 %, margen EBITDA 24,3 % con ≈ 88 M de devoluciones. FY2028e +5,0 % (consenso +5,7 %), FY2029e-FY2030e +5,5 %, margen 23,0 % desde FY2028e. WACC 11,04 % (Tesoro 4,93 %, beta ajustada 1,11, prima 5,5 %). Terminal 3,0 %. Escenarios y pesos como en octubre (25/55/20; DCF 55, comparables 20, escenarios 25).
- **Consenso**: Yahoo (ventas y BPA de FY2027-FY2028; FY2029e y EBITDA no gratuitos: hueco). EBITDA y EBIT de consenso = estimación propia con la guía, marcada.
- **Historia del PER**: adelantada, en base publicada (`base_bpa: publicado` en historia y casos). Nueva fila FY2026 (100,09 ÷ nuestro BPA de FY2027e de 7,80 = 12,8x). Mediana 5 a 15,4x, mínimo 12,8x, media larga 16,1x. PER actual 9,7x. Selector: v3 (1,58 < 1,8).
- **Recomendación**: Mantener (la regla: ponderada 14,1 % < 15 %). **Convicción baja**, no la media que sugiere el motor, porque la rentabilidad que decide está a 0,9 puntos de su umbral (dicho en la síntesis).
- **Sostenibilidad «Sí»** (motor también «Sí»). ROIC − WACC ≈ 149 puntos.
- **Regla 13**: no cambia (la caída de octubre tiene causa ya recogida; la de noviembre-diciembre es del sector y de ventas fiscales; sin colocaciones ni ventas de directivos; resultados el 28-ene no aplazan).
- **Controles**: 20 de 21 y 1 explicado (regresión múltiplo-crecimiento, R² 0,12). `comprobar.mjs`: ningún ERROR de esta carpeta (el único ERROR es C1 de Repsol, de otro análisis en curso); aviso C10: `simbolos.json` apunta a la carpeta vieja de DECK.
- **Revisión a 12 meses**: v3 85,14 USD (+14,1 % / base +15,4 %) → Mantener; v2 +3,3 %. Robustez FRÁGIL; si la tienes, Mantener (filtro de mantener hasta 77,40 USD); compra robusta no; nivel hoy ninguno (A ≤ 66,65; B ≤ 69,68). Detalle en `revision-12m-2026-12-11.md`.
- Huecos: consenso de FY2029e y de EBITDA; cifra exacta del consenso de ventas del 2T27; los de las notas de octubre (TCAC histórico del sector, cuota de HOKA en running…). Causa propia de la caída del 7-dic (−5,4 %) no encontrada en EDGAR, Seeking Alpha ni MarketBeat.
