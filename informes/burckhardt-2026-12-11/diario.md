# Diario · Burckhardt Compression Holding AG (BCHN.SW) · 11-dic-2026

- Commit de partida: a8016b2 («Rehacer 20 prioritarios, tanda 3: Lotes, Chemed, Royal Unibrew, Hershey y Graco (11-dic)»). Checkout compartido: sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs burckhardt-2026-12-11 --precios` y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin conector de IBKR.
- Motivo: calidad completa a −13,0 % de su límite B (459,41 CHF; A 439,42; cotizaba 528,00) y resultados semestrales H1 FY2026 (abr-sep 2026) del 3-nov sin recoger.
- Horas (Madrid): inicio 12:44; documentos, mercado, consenso y comparables 12:44-12:55; notas A-E, supuestos y propio 12:55-13:00; textos, cálculo, Word y PDF 13:00-13:04; `apuntar-12m`, `robustez --actual` y `comprobar` 13:04-13:05.
- Sin subagentes: fases A-E propias. Método: `construir-notas.mjs` (base del 15-oct) + `actualizacion-dic26.mjs` (semestre, LTM a sep-26, balance, flujos, Fornovo, pedidos, guía, directivos, consenso, comparables rehechos, sentimiento) + `supuestos.mjs`, `propio.mjs` y `textos.mjs` reescritos.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas del semestre (cuenta, balance, flujos, segmentos, pedidos) | First-Half Results FY2026 (PDF oficial; Suiza sin XBRL) y presentación | 2026-11-03 (a 30-sep-2026) |
| Pedidos (GNL, marina, hidrógeno), guía FY2026 y plan a medio plazo | Ad hoc del 3-nov, presentación, notas Uniper (Bierwang) y semiconductores (SYCC) | 2026-11-03 y oct-nov 2026 |
| Historia FY2020-FY2025 (revisada dato a dato) | Annual Reports 2021, 2022, 2024 y 2025 | mar-21 a mar-26 |
| Precio, beta, rentabilidades, cierres de marzo | `bolsa.mjs --accion BCHN.SW --indice ^SSMI --sector CHSPI.SW --corte 2026-12-11 --cierre-mes 3 --etiqueta inicio` | 2026-12-10 (cierre 528,00) |
| Movimiento (regla 13) | `movimiento.mjs BCHN.SW` (+12,2 % el 3-nov) | 2026-12-11 (intradía 519) |
| Directivos y participaciones | API pública de SIX Exchange Regulation | hasta 2026-11-11 |
| Consenso | S&P Global vía Stock Analysis (7 analistas); MarketScreener (copias del 25-sep y 24-nov); cash.ch (Berenberg 9-nov) | 2026-12-11 |
| Comparables (10) | Stock Analysis (S&P Global), tipos del BCE del 10-dic | 2026-12-11 |
| Bono suizo a 10 años | Trading Economics (SNB data portal desfasado) | 2026-12-10 (0,50 %) |
| Prima de mercado | Damodaran ERPbymonth | diciembre de 2026 (4,62 %) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-burckhardt-1211`) | 2026-12-11 |
| Objetivo a 12 m y robustez | `apuntar-12m.mjs … --precios` y `robustez.mjs … --actual` (con flock) | precio 528,00 (2026-12-10) |

## Decisiones

- **Precio**: cierre del 10-dic (528,00 CHF); la sesión del 11-dic no había cerrado (519 a mediodía). `apuntar-12m` y `robustez` usan el mismo precio.
- **FY2026e fijado** en los tres casos tras el semestre (ventas −9 %, 962 M; margen EBITDA 14,3 %; tipo 24 %): BPA 26,32. Base FY2027e +2 % (BPA 28,30) y FY2028e +5 % (30,91). Bajista FY2027e −6 % con margen del 12 %.
- **BPA publicado** en historia y escenarios (`base_bpa: publicado`).
- **WACC 6,66 %**: bono 0,50 %, beta 0,93 (ajustada mensual 5 años), prima 5,5 % + 1,5, deuda 1,8 % y 8 %.
- **ROIC**: el motor da 43,1 % porque el fondo de comercio se compensa contra fondos propios (Swiss GAAP FER); sumando los 164,7 M acumulados, ≈ 26 %. Calidad holgada en ambos casos (ROIC − WACC 36,4 puntos en robustez).
- **Consenso y comparables**: Yahoo quoteSummary daba 401 / «Too Many Requests» (IP compartida); se usó Stock Analysis (S&P Global). Su crecimiento LTM mezclaba divisas (Enerflex) y se sustituyó por crecimiento año siguiente / año en curso. EV/EBITDA NTM sin dato (hueco; el gráfico `comps_mapa` no se imprime, igual que en el informe anterior).
- **Directivos**: el informe anterior no recogía la compra de 250 acciones de un consejero no ejecutivo (25-ago-2026); se añade, junto con la venta de 750 acciones de un directivo (11-nov, 520,91 CHF).
- **Regla 13**: no cambia (el semestre ya está dentro; próximos resultados el 3-jun-2027).
- **Controles**: 19 de 19 correctos; ninguno en «Revisar».
- **Revisión a 12 meses**: v3 549,54 CHF (+7,5 % / +11,1 %) → Mantener; v2 +14,1 % / +12,9 % → Mantener. Robustez FRÁGIL; si la tienes: Vender (filtro de mantener hasta 515,90). Detalle en `revision-12m-2026-12-11.md`.
- **`comprobar.mjs`**: 1 error ajeno (C1 de ResMed, otra carpeta de la tanda) y avisos C10 (simbolos.json apunta a `burckhardt-2026-10-15`), C2, C15 y C16 ajenos a esta carpeta.
- Huecos (todos de complemento): cartera de pedidos en CHF, calificaciones ESG, TCAC histórico del mercado, participación del CEO y del CFO, consenso de FY2028e posterior al semestre, EV/EBITDA NTM de comparables.

## Lecciones propuestas (para el coordinador)

- Con varias tandas en paralelo, Yahoo quoteSummary se bloquea por IP (crumb con «Too Many Requests»): Stock Analysis (S&P Global) sirve de respaldo para consenso y comparables, pero su crecimiento LTM puede mezclar divisas.
- Suiza (Swiss GAAP FER): el ROIC del motor sale inflado porque el fondo de comercio va contra fondos propios; explicarlo con el ajuste en «Rentabilidad».
