# Diario · TUI AG (TUI1.DE) · 11-dic-2026

- Commit de partida: 9f1445f («Escáner 9-dic: revisión de resultados (TUI, ANYCOLOR y otras)»). Checkout compartido (tanda 1127): sin `git pull`, `commit`, `push`, `checkout` ni `stash`. Solo se escribió en esta carpeta y, con `flock`, en lo que escriben `apuntar-12m.mjs tui-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`.
- Motivo: iteración tras los resultados anuales de FY2025/26 (cierre 30-sep-2026), publicados el **9-dic-2026** (comprobado en el comunicado y en el CMS de TUI). Posición en la cartera real (se mantiene hasta el 20-ene); el escáner la daba en nivel A para ampliar.
- Horas (Madrid): inicio 01:01; documentos, mercado y consenso 01:01-01:10; notas A-E y supuestos 01:10-01:14; cálculo, textos, Word y PDF 01:14-01:16; `apuntar-12m`, `robustez --actual` y `comprobar` 01:17.
- Sin subagentes: fases A-E propias. Método de la iteración anterior: `construir-notas.mjs` (base del 19-oct) + `actualizacion-dic26.mjs` (todo lo que cambia con FY2026: cuentas, trimestre, balance, flujos, segmentos, KPI, guía, consenso, comparables rehechos con Yahoo del 10-dic, gobierno, sentimiento) + `supuestos.mjs`, `propio.mjs`, `textos.mjs` y `resumen.mjs` reescritos.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Confirmación de resultados | Comunicado «Full-year results to 30 September 2026» (CMS de TUI) | 2026-12-09 |
| Cuentas FY2021-FY2023 | `cuentas.mjs --esef 529900SL2WSPV293B552` (filings.xbrl.org no tiene FY2024-FY2026; lección de Alemania) | sep-21 a sep-23 |
| Cuentas FY2026 (cuenta, balance, flujos, BPA, deuda, convertible, ROIC de TUI, remuneración) | Annual Report 2026 (01_TUI_GB26_EN_final), Remuneration Report 2026 | 2026-12-09 |
| Trimestres y segmentos (4T26, EBITDA subyacente) | Quarterly segment data FY26 Q4/12M (xlsx, nueva estructura) | 2026-12-09 |
| Guía FY2027, reservas, coberturas, ahorros | Comunicado y presentación de resultados | 2026-12-09 (reservas a 29-nov y 6-dic; coberturas a 29-nov) |
| Conferencia | Resumen de Investing.com (traducción automática; sin transcripción literal gratuita) | 2026-12-09 |
| Reacción del precio y analistas | dpa-AFX en finanzen.net; Option Finance (UBS) | 2026-12-08 y 2026-12-09 |
| Precio, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion TUI1.DE --indice EXS3.DE --sector EXV9.DE --corte 2026-12-11 --cierre-mes 9` | 2026-12-09 (cierre 7,44) |
| Precio del informe | Yahoo chart (regularMarketPrice; la barra diaria del 10-dic sin cierre) | 2026-12-10 (7,246) |
| Movimiento (regla 13) | `movimiento.mjs TUI1.DE` + comparación con EXV9, Jet2 y easyJet | 2026-12-09 |
| Consenso y objetivos | Yahoo quoteSummary (`notas/comps.mjs`) | 2026-12-10 |
| Comparables | Yahoo quoteSummary, 10 fichas | 2026-12-10 |
| Tipos de cambio | BCE | 2026-12-10 (USD 1,0855; GBP 0,83418) |
| Bund a 10 años | Bundesbank BBSIS | 2026-12-10 (3,24 %) |
| Prima de mercado | Damodaran ERPbymonth | diciembre de 2026 (4,62 %) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-tui-1211`) | 2026-12-11 |
| Objetivo a 12 m | `apuntar-12m.mjs tui-2026-12-11 --precios` (con flock) | precio de `precios.json`: 2026-12-08 (6,81) |
| Robustez | `robustez.mjs informes/tui-2026-12-11 --actual` (con flock) | precio de `precios.json`: 2026-12-08 (6,81) |

## Decisiones

- **Precio**: cierre del 10-dic (7,246 €). `precios.json` sigue en el cierre del 8-dic (6,81 €) porque esta tanda no puede ejecutar `precios.mjs`: `apuntar-12m` y `robustez` salen a 6,81 € (31,1 % / 24,6 %). Al precio del informe la regla da 23,2 % / 17,0 %.
- **Participadas**: 478,0 M de resultado + 10,2 M de reversión de deterioros = 488,2 M en `participadas_en_ebitda`; no recurrentes en el EBITDA 19,2 M (29,4 de ajustes − 10,2). Puente: TUI Cruises a 9 × 355 M y resto a 6 × ≈ 123 M = 3.935 M.
- **Puente a 30-sep-2026 con 500 M de ajuste estacional de caja** (el que usa TUI en su capital invertido): deuda neta del puente 2.069 M.
- **BPA publicado básico** en historia y escenarios (`base_bpa: publicado`). El consenso de Yahoo es probablemente subyacente.
- **FY2027e base**: EBIT subyacente 1.374 M (guía 1.300-1.500 M; consenso Bloomberg previo 1.444 M). Margen sin participadas 7,55 % y 7,7 % desde FY2028e (FY2026 7,3 %, 7,6 % sin puntuales).
- **WACC 8,70 %**: Bund 3,24 %, beta 1,30, prima 5,5 % + 1,5, deuda 6,0 % y 45 %.
- **Historia del PER**: v3 adelantada FY2022-FY2025 (FY2025 ya con el BPA real de FY2026, 1,08 €). Mediana 6,3x (antes 6,8x con nuestra estimación de FY2026e de 0,96 €).
- **Sostenibilidad «Sí»** (motor también «Sí»).
- **Calidad**: el motor da ROIC 13,0 % frente a WACC 8,70 % = 4,3 puntos (< 4,5): `senal_cartera` «Vender (calidad)» y ninguna compra. La medida deja la inversión en participadas (1.939 M) en el capital y su resultado fuera del NOPAT; sin ellas, ≈ 21 %. No se ha tocado ningún dato para cambiar el resultado: se explica en «Rentabilidad», en riesgos y en la entrega.
- **Regla 13**: no cambia (resultados ya dentro; próximos el 9-feb-2027).
- **Controles**: 20 de 22 y 2 explicados (ventas por segmento de FY2024; rentabilidad implícita del DCF inverso). `comprobar.mjs`: 0 errores; avisos C10 (simbolos.json apunta a la carpeta vieja) y C16 (próxima fecha de resultados: 2027-02-09).
- **Revisión a 12 meses**: v3 8,75 € (+23,2 % / +17,0 %) → Comprar por la regla; v2 +19,3 % / +15,1 %. Detalle en `revision-12m-2026-12-11.md`.
- Huecos: transcripción literal de la conferencia, consenso de EBITDA, operaciones de directivos desde el 22-sep, transacciones comparables.
