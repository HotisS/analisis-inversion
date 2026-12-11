# Diario · Graco (GGG) · 11-dic-2026

- Commit de partida: 7cc9cde («Rehacer 20 prioritarios, tanda 2: CLASSYS, Auto Trader, Sieyuan, Lindt y Lennox (11-dic)»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs graco-2026-12-11 --precios` (`objetivo12m-revisados.json`), `robustez.mjs --actual` y `comprobar.mjs`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin conector de IBKR.
- Motivo: calidad completa a −10,7 % de su límite B (62,09 USD con el informe del 14-oct; cotiza 69,52) con +30,6 % a 12 meses en el escáner (objetivo viejo fijo al precio de hoy), y resultados del 3T26 (21-oct) sin revisar. Informe anterior: `informes/graco-2026-10-14/`.
- Sin subagentes: fases A-E propias. Método: se copian `construir-notas.mjs`, `supuestos.mjs`, `propio.mjs` y `textos.mjs` del 14-oct y se reescribe en ellos todo lo que cambia (cada dato vuelto a comprobar a la fecha de corte; lo que sigue igual son las cuentas anuales 2017-2025, el proxy de 2026, el sector y las transacciones).
- Horas (Madrid): inicio 12:22 (lectura de procedimiento y método); cuentas, 10-Q, comunicados y 8-K 12:22-12:23; bolsa, movimiento, Yahoo (consenso y comparables), Form 4/3/13G, transcripción, noticias, bono, Damodaran, FRED y foros 12:23-12:27; notas A-E 12:27-12:30; supuestos, propio, primer cálculo, `apuntar-12m` y robustez 12:30-12:31; textos, segundo cálculo, Word y PDF 12:31-12:34; revisión 12 m, apuntar, robustez y comprobar 12:34-12:36.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas 2017-2025 | `cuentas.mjs --sec GGG` (iguales a las de octubre; mismas correcciones de deuda y patrimonio) | dic-2025 |
| 3T26, LTM, balance, segmentos, Valco Melton, recompras, guía del 4T26 | 10-Q del 3T26 y comunicado (Exhibit 99.1), EDGAR | 25-sep-2026 (publicado 21-oct) |
| Recompra acelerada de 600 M | 8-K y comunicado del 10-nov-2026 | 10/11-nov-2026 |
| Línea revolving 750 → 1.250 M | 8-K del 24-nov-2026 | 24-nov-2026 |
| Conferencia del 3T26 | Transcripción en TradingKey (Motley Fool/Nasdaq sin texto); preguntas y consenso previo en StockStory | 22-oct-2026 |
| Precio, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion GGG --indice ^GSPC --sector XLI --corte 2026-12-11` | cierre 10-dic-2026 (69,52) |
| Movimiento (regla 13) | `movimiento.mjs GGG` | 10-dic-2026 |
| Consenso, objetivos, recomendaciones, fecha de resultados | Yahoo quoteSummary (MarketScreener sirve una página del 11-sep; Stock Analysis del 23-oct, de contraste) | 10-dic-2026 |
| Cambios de objetivo | MarketBeat (forecast) y `upgradeDowngradeHistory` de Yahoo | 23-oct a 8-dic-2026 |
| Comparables | Yahoo quoteSummary de 7 pares, rehechos (no llevados al precio); BCE 10-dic (USD 1,0855; SEK 11,2745) | 10-dic-2026 |
| Directivos y accionistas | `form4.mjs --desde 2025-12-01`; Form 3 (Garceau, Lewis); 13G/A de BlackRock | hasta 8-dic-2026 |
| Bono a 10 años | CSV diario del Tesoro | 10-dic-2026 (4,93 %) |
| Prima implícita | Damodaran ERPbymonth (leído con openpyxl) | dic-2026 (4,62 %) |
| Vivienda e hipoteca | FRED (HOUST, EXHOSLUSM495S, MORTGAGE30US) | oct/nov/10-dic-2026 |
| Sentimiento | RSS de Seeking Alpha, API de Stocktwits, MarketBeat | hasta 10-dic-2026 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-graco-1211`) | 11-dic-2026 |
| Objetivo a 12 m y robustez | `apuntar-12m.mjs graco-2026-12-11 --precios` y `robustez.mjs graco-2026-12-11 --actual` (con flock) | precio de `precios.json`: 10-dic (69,52), el mismo del informe |

## Decisiones

- **LTM a sep-26** = 2025 + 9M26 − 9M25: ventas 2.310,3; EBIT 619,6; D&A 109,3; EBITDA 728,9 con 9 M de devoluciones de aranceles (no recurrentes; 719,9 sin ellas); BPA 3,10; caja libre 600,4. 3T26: EBITDA 174,1 (D&A del trimestre 26,0 = 77,6 de 9M − 51,6 del 1S).
- **Acciones 153,7 M** (160,4 a 7-oct − ≈8,6 de la recompra acelerada a ≈70 USD + ≈1,9 de opciones) y **puente a 25-sep-26** con deuda 134,5 (notes payable 30,0 + parte corriente 0,7 + revolving 103,8), caja 139,8, pensiones 26,0 netas y otros ajustes 601,6 (600 de la recompra pagada el 11-nov + 1,6 contingente). La capitalización publicada (11.149, con 160,4 M de acciones) no cuadra con la calculada: explicado en `controles_explicados`. La compra «no material» posterior al 3T26 no se conoce y no entra.
- **Base de BPA «publicado»** (normalizado) en historia y escenarios, declarada en `base_bpa`. Desde el 2T26 el ajustado de Graco y el consenso excluyen la amortización de compras (≈0,15 USD por acción en 2027): el consenso de Yahoo (3,23 / 3,46) va en esa base; la diferencia con el nuestro (3,06 / 3,33) es de base, no de negocio.
- **Supuestos**: 2026e fijo (+4,7 %, margen EBITDA 31,0 %, guía del 4T26 al punto medio); 2027e +7,0 % (Valco ocho meses más + orgánico ≈2,7 %), margen 31,0 %; 31,5 % en 2028e y 32,0 % desde 2029e (Valco al ≈25 %). D&A 4,7 % en 2027e por los intangibles de Valco. Capex 3,4 % (guía 80 M) y 4,8 % desde 2028e. Resultado financiero +13 / −15 / 0.
- **WACC 9,52 %**: bono 4,93 %, beta 0,90 (ajustada mensual de 5 años 0,89), prima 5,5 %, deuda 6 % al 5,0 %. Terminal «media» (Gordon 3 % + 17x EBITDA). Con la prima del mercado (4,62 %), 8,78 %.
- **Historia del PER adelantada** igual que en octubre salvo 2025 (81,97 ÷ 3,06 = 26,8x): mediana 27,9x, mínimo 21,5x, media 26,7x; actual 20,9x. Comparables rehechos: mediana PER NTM 22,8x (24,1x en octubre).
- **Sostenibilidad «Sí»** (motor también «Sí»; reinversión del 6 % del NOPAT: prueba a mano). Calidad: ROIC 24,6 % − WACC 9,52 % = 15,1 puntos.
- **Regla 13: no cambia.** La caída del 22-oct (−15,3 %) es el 3T26, ya en el informe; recompra acelerada comprando hasta marzo; una sola venta de directivo (0,52 M); resultados el ≈27-ene-2027 (47 días).
- **Controles**: 18 de 19 correctos y 1 explicado (capitalización). Avisos del Word: suma de partes y ESG vacías, gráficos de EV/EBITDA NTM sin datos (ningún par tiene EBITDA NTM del mismo proveedor). Cobertura 89,7 %.

## Resultado

- **Mantener, convicción media** (la sugerida). Objetivo a 12 meses 82,17 USD: v3 **19,9 % / base 22,1 %**; v2 12,5 % / 11,1 %; BPA −10 % 8,1 % / 10,1 %. Valor intrínseco 63,92 USD (−8,1 %); DCF 61,18 (WACC 9,52 %); con la prima del mercado 67,88. DCF inverso: 6,4 % de crecimiento frente al 4,1 % del base; rentabilidad implícita 8,4 %.
- Robustez **SÓLIDA**; «Si la tienes»: **Mantener**; «¿Compra robusta?»: **no** (valor intrínseco bajo el precio). Nivel hoy: ninguno; límite A 63,92, límite B 63,91 USD. Filtro de mantener (precio de venta para quien la tiene): 75,20 USD; banda Vender de la regla > 92,61.
- `comprobar.mjs`: ningún ERROR de Graco (los dos ERROR C1 son de Hershey y Royal Unibrew, de otros agentes de la tanda); AVISO C10: `simbolos.json` sigue apuntando a `graco-2026-10-14` (lo cambia el coordinador).
- **Línea de la revisión a 12 meses**: GGG: Mantener 10,7 % (precio 81,99, objetivo del 14-oct) → Mantener 19,9 % (69,52, 10-dic; objetivo nuevo 82,17).

## Lecciones

- Un comprador con BPA ajustado que excluye la amortización de compras (Graco desde el 2T26): el consenso de Yahoo sale en esa base y queda ≈5 % por encima del BPA publicado sin que haya diferencia de negocio; declararlo en `diferencia_consenso` antes de leer la distancia.
- Una recompra acelerada pagada tras el último balance: acciones sin las que se esperan recibir al final (no solo la primera entrega) y lo pagado en `otros_ajustes`; el control de capitalización publicada salta y hay que explicarlo.
