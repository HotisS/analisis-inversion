# Diario · Royal Unibrew A/S (RBREW.CO) · 11-dic-2026

- Commit de partida: 7cc9cde («Rehacer 20 prioritarios, tanda 2: CLASSYS, Auto Trader, Sieyuan, Lindt y Lennox (11-dic)»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs royal-unibrew-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`.
- Motivo: calidad completa a −7,6 % de su límite B (463,14 DKK; A 441,21; cotizaba 501,50) y Trading Statement del 3T26 (11-nov, CA 58/2026) sin recoger (el escáner había hecho una revisión rápida ×0,99). Fecha de publicación comprobada en el propio anuncio.
- Horas (Madrid): inicio 12:21; documentos (3T26, recompras), mercado, consenso y comparables 12:22-12:30; notas A-E y supuestos 12:30-12:33; cálculo, textos, Word y PDF 12:33-12:37; `apuntar-12m`, `robustez --actual` y `comprobar` 12:37-12:38.
- Sin subagentes: fases A-E propias. Método de la iteración anterior: `construir-notas.mjs` (base del 21-oct, sin cambios) + `actualizacion-dic26.mjs` (todo lo que cambia: LTM a sep-26, 3T26, balance y deuda a 30-sep, guía, KPI, autocartera, consenso, comparables rehechos, bolsa, fuentes, huecos, sentimiento) + `supuestos.mjs`, `propio.mjs` y `textos.mjs` reescritos en lo que cambia.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas oficiales 2021-2025 | `cuentas.mjs --esef 529900D69KFL8IAP8Q63`: HTTP 429 de filings.xbrl.org en todos los intentos (12:21-12:38, también con `curl`; IP compartida con la tanda). Se copia `cuentas-xbrl.json` de la iteración del 21-oct (no hay informe anual nuevo desde entonces) y se cuadra 2025 con las columnas comparativas del trimestral | Informe anual 2025 (feb-2026) |
| Trimestre, balance y flujos a 30-sep, guía, calendario 2027 | Trading Statement Q3 2026 (CA 58/2026, PDF de GlobeNewswire) | 2026-11-11 |
| Recompras y autocartera | CA 51/2026 (25-sep), CA 60, 61 y 62/2026 | 2026-09-29 a 2026-12-07 |
| Primera lectura frente a estimaciones | HC Andersen Capital (Inderes, «HCA Red Flag», generado con IA) | 2026-11-11 |
| Precio, rentabilidades, beta, cierres de ejercicio | `bolsa.mjs --accion RBREW.CO --indice ^OMXC25 --sector EXH3.DE --corte 2026-12-10` | Cierre del 2026-12-10 (501,50) |
| Movimiento (regla 13) | `movimiento.mjs RBREW.CO` (toma la sesión del 11-dic en curso, 504,50) + serie diaria de Yahoo | 2026-12-11 |
| Consenso y comparables | Yahoo quoteSummary (`/tmp/rbrew-comps.mjs` → `notas/comparables-yahoo-raw.json`; cálculo en `/tmp/rbrew-compcalc.mjs`, con el cierre previo cuando Yahoo daba la sesión del 11-dic) | 2026-12-10/11 |
| Tasa libre | Bundesbank, Bund a 10 años | 2026-12-10 (3,24 %) |
| Tipos de cambio | BCE | 2026-12-10 |
| Prima de mercado | Damodaran ERPbymonth (comprobado en el xlsx) | diciembre de 2026 (4,62 %) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-rbrew-1211`) | 2026-12-11 |
| Objetivo a 12 m | `flock /tmp/repo.lock node herramientas/apuntar-12m.mjs royal-unibrew-2026-12-11 --precios` | precio de `precios.json`: 2026-12-10 (501,50) |
| Robustez | `flock /tmp/repo.lock node herramientas/robustez.mjs informes/royal-unibrew-2026-12-11 --actual` | 2026-12-10 (501,50) |
| Comprobación | `flock /tmp/repo.lock node herramientas/comprobar.mjs` | 0 errores; ningún aviso de esta carpeta |

## Decisiones

1. **Precio**: cierre del 10-dic (501,50 DKK); el corte es el 11-dic con Copenhague abierta (una sesión antes, dentro de lo que admite el motor).
2. **2026e fijo en la guía nueva**: ventas +1,0 % (algo por encima de 2025), margen EBITDA 19,9 % y amortización 5,1 % → EBIT 2.350 M (guía 2.325-2.380, con 12 M de amortización acelerada de PepsiCo); capex 6 % (guía rebajada del 7 %), con 7,5 % en 2027e para recoger lo aplazado.
3. **Margen 2027e-2028e una décima menos** (20,3 y 20,7 %): margen bruto del 3T por debajo de lo esperado y subidas de precio pendientes para cubrir la inflación de 2027. 2029e (PepsiCo, −9 % de ventas y 300 M de costes) sin cambios: la empresa dice que el plan avanza según lo previsto.
4. **Corrección**: el BPA del 21-oct sumaba 18 M de asociadas que ya no existen (0 M en los nueve meses de 2026). Quitadas. Nuestro BPA de 2026e (33,99) y 2027e (37,69) coincide con el consenso (34,01 y 37,63). BPA 2028e base 40,44 (−1,0 % frente a 40,86). Es la revisión ×0,99 del escáner, confirmada.
5. **Acciones**: 49,30 M − 2,40 M propias (4-dic) + 0,24 M restringidas = 47,14 M; 47,08 M en 2027e-2028e (lo que falta del programa de 300 M); media de 2026e 48,2 M.
6. **Puente a 30-sep-2026**: deuda con intereses 6.233 M (hipotecas 1.009 + entidades de crédito 5.224), de la que 455 M son arrendamientos (cifra del semestral: el trimestral no los separa); caja 73; deuda neta 6.160 (la de la empresa). `otros_ajustes` 151 M = recompras pagadas después del 30-sep (269,0 M acumulados a 4-dic − ≈ 118 M a 30-sep, estimación con los 108,9 M a 25-sep).
7. **WACC 7,09 %**: Bund 3,24 %, beta 0,80, prima 5,5 % + 0,5, deuda 4,0 % y peso del 21 % (antes 24 %, por la capitalización mayor).
8. **Comparables rehechos** (no llevados al precio): mediana de PER NTM 14,4x (antes 13,7x); Carlsberg sin capitalización en Yahoo, con las 132,2 M de acciones del 21-oct.
9. **Historia del PER**: misma base (ajustada) en historia y escenarios (`base_bpa: ajustado` declarado; el informe del 21-oct no lo tenía). 2025 = 574,5 ÷ 33,99 = 16,9x. Mediana 17,9x; mínimo 16,2x. PER actual 13,4x (0,7/12 de 2026e + 11,3/12 de 2027e). Selector: sin marcas (1,34 veces), decide la v3.
10. **Convicción Media** aunque el motor sugiere Alta: compra frágil (v2 de control 14,5 % Mantener; BPA −10 % deja 13,6 % / 9,9 %) y 2028e es el último año con PepsiCo. Explicado en la síntesis y en `controles_explicados` (control «Compra robusta»).
11. **Regla 13: no cambia.** Resultados ya dentro (próximos el 25-feb-2027); sin colocaciones, ampliaciones ni operaciones de directivos desde el 18-ago (la numeración de los anuncios 54-62 solo deja recompras semanales y el trimestral); tendencia lateral; la subida de octubre-noviembre (+17,7 % en un mes) sale del mínimo de 52 semanas, del trimestre y de la recompra.
12. **Huecos nuevos**: transcripción de la conferencia del 3T26 (solo resúmenes automáticos), debate de foros posterior al 3T26 y posición corta. Los cambios de objetivo de los bancos tras el 3T26 salen de titulares de MarketScreener con fechas ambiguas: citados como prensa, sin usar sus cifras.

## Resultado

- **Regla a 12 meses (v3, sin marcas del selector):** objetivo 615,01 DKK; ponderada +25,8 % y base +21,7 % con dividendo → **Comprar**, convicción media. v2 de control: +14,5 % / +11,2 % (Mantener). Detalle en `revision-12m-2026-12-11.md`.
- **Valor intrínseco:** 612,23 DKK (+22,1 %). DCF 647,48 (WACC 7,09 %); con la prima del mercado, 744,16. DCF inverso: ventas −2,0 % al año frente a +1,6 % del base.
- **Calidad:** ROIC 14,2 % con fondo de comercio frente a WACC 7,09 % (+7,1 puntos); sostenibilidad «Sí»; pruebas ampliadas 10 de 10.
- **Robustez (`--actual`, 501,50):** FRÁGIL; ¿compra robusta? no; nivel hoy **B** (límite A 492,24; B 518,01); si la tienes, Mantener; filtro de mantener 573,69 DKK; colchón de BPA 9 % para comprar y 13 % para mantener; banda Vender de la regla por encima de 701,12.
- **Controles:** 20 de 21 correctos y 1 explicado (compra robusta). Word de 46 páginas en PDF; cobertura del 87,5 %; los avisos que quedan son de datos que no existen (suma de partes, calificaciones ESG, serie del sector, EV/EBITDA NTM de los comparables).
- **Fuera de la carpeta (para el coordinador):** `simbolos.json` y `precios.json` apuntan aún a `royal-unibrew-2026-10-21`.
