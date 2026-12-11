# Diario · Chemed (CHE) · 11-dic-2026

- Commit de partida: 7cc9cde («Rehacer 20 prioritarios, tanda 2: CLASSYS, Auto Trader, Sieyuan, Lindt y Lennox (11-dic)»). Checkout compartido: sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs chemed-2026-12-11 --precios` (`objetivo12m-revisados.json`), `robustez.mjs --actual` y `comprobar.mjs`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin conector de IBKR. Temporales en `/tmp`.
- Motivo: calidad completa a −7,9 % de su límite A (479,34 USD con el informe del 15-oct; cotiza 520,50) y resultados del 3T26 (27-oct) sin recoger. Informe anterior: `informes/chemed-2026-10-15/`.
- Sin subagentes: fases A-E propias. Método: notas del 15-oct copiadas en `notas/previo/` y reescritas con `notas/actualizacion-dic26.mjs` (A-E), `notas/propio.mjs` y `notas/textos.mjs` (importa los textos previos y sobrescribe todo lo que cambia).
- Horas (Madrid): inicio 12:22; datos (cuentas, 10-Q, 8-K, transcripción, bolsa, Yahoo, comparables, Form 4/13G, conferencias, Tesoro, Damodaran, BCE) y notas A-E 12:22-12:30; propio, textos, cálculo, Word y PDF 12:30-12:34; apuntar, robustez y comprobar 12:34-12:35; revisión 12 m y diario 12:35-12:36.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas 2016-2025 | `cuentas.mjs --sec CHE` (idénticas a las de octubre) | dic-2025 |
| 3T26, LTM, balance, segmentos, tope de Medicare, recompras, guía | 10-Q del 3T26 y Exhibit 99 del 8-K, EDGAR | 30-sep-2026 (publicado 27-oct) |
| Conferencia del 3T26 | Transcripción Motley Fool | 28-oct-2026 |
| Conferencias de BofA y UBS | Resumen de Investing | 8-dic y 9-nov-2026 |
| Precio, beta, rentabilidades, caídas | `bolsa.mjs --accion CHE --indice SPY --sector XLV --corte 2026-12-11` | cierre 10-dic-2026 (520,50) |
| Consenso, objetivos, recomendaciones, posición corta, fecha de resultados | Yahoo quoteSummary (Stock Analysis sirve copia del 22-oct: solo contraste) | 10-dic-2026 |
| Comparables (9 pares) | Yahoo quoteSummary/fundamentals, rehechos; `notas/comparables-yahoo-raw.json` | 10-dic-2026 |
| Directivos y accionistas | Form 4 hasta 27-nov; 13G de AQR (7,25 %) | hasta 27-nov-2026 |
| Regulación hospicios | CMS (moratoria prorrogada 6 meses, suspensiones), tarifa de Florida | nov-dic-2026 |
| Bono a 10 años | CSV diario del Tesoro | 10-dic-2026 (4,93 %) |
| Prima implícita | Damodaran ERP | dic-2026 (4,62 %) |
| Tipo de cambio | BCE | 10-dic-2026 (1,0855) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-chemed-1211`) | 11-dic-2026 |
| Objetivo a 12 m y robustez | `apuntar-12m.mjs chemed-2026-12-11 --precios` y `robustez.mjs --actual` (con flock) | precio 10-dic (520,50) |

## Decisiones

- **LTM a sep-26**: ingresos 2.661,1; EBITDA 438,4; EBIT 370,8; BN 282,4; BPA 20,88; caja libre 295,5; no recurrentes 10,8.
- **Base de BPA «publicado»** en historia del PER y escenarios (`base_bpa`); el consenso (25,78 / 27,88) es ajustado (opciones ≈32 M/año): diferencia de base declarada en `diferencia_consenso`.
- **Supuestos**: 2026e fijo (+8,0 %, margen EBITDA 16,7 %, guía en o algo sobre 25,75 ajustado); crecimiento 6,3/6,0/5,5/5,0/4,5/4,0 y margen hasta 18,0 % (VITAS 2027 al 5-7 % con margen 18,5-19,5 % según BofA; Roto-Rooter con margen bajo por franquicias). Capex 3,0 / 2,8 %.
- **WACC 8,59 %**: bono 4,93 %, beta 0,70 (ajustada mensual 0,64), prima 5,5 %, deuda 4 % al 5,3 %. Terminal «media» (g 3 % y 13x).
- **Puente al 30-sep-26**: deuda 236, caja 48,4; compras de franquicias (96 M, 62,5 M en California) ya pagadas en el balance.
- **Historia del PER adelantada**: actual 21,8x, mediana 28,9x, mínimo 19,9x, media 26,8x. Comparables rehechos: mediana PER NTM 19,5x.
- **Regla 13: no cambia.** −4,5 % del 9-dic propio (XLV −0,7 %) tras la conferencia de BofA (VITAS 2027 y tarifa de Florida +0,9 %), sin dato nuevo de cuentas; ventas de directivos periódicas; resultados ≈24-feb-2027.
- **Controles**: 19 de 19 correctos. Avisos del Word aceptados (los mismos que en octubre): ESG sin calificaciones, gráficos de EV/EBITDA NTM sin datos. Cobertura 89,2 %, 26 gráficos. PDF de 46 páginas.

## Resultado

- **Mantener, convicción baja** (regla absoluta Vender, relativa Mantener). Objetivo a 12 meses 622,07 USD: v3 **20,0 % / base 19,9 %**; v2 13,0 % / 9,0 %; BPA −10 % 8,1 % / 8,0 %. Valor intrínseco 490,01 USD (−5,9 %); DCF 495,56; con la prima del mercado 532,25. DCF inverso: 6,2 % de crecimiento y 18,8 % de margen frente a 5,2 % y 18,0 %; rentabilidad implícita 8,2 %.
- Robustez **SÓLIDA**; «Si la tienes»: **Mantener**; «¿Compra robusta?»: **no**. Nivel hoy: ninguno; límite A 489,31, límite B 490,00 USD. Filtro de mantener 567,88 USD; banda Vender de la regla > 693,96. Aviso M6 (elasticidad 0,54).
- `comprobar.mjs`: ningún ERROR de Chemed (los ERROR C1 son de Hershey y Royal Unibrew, de otros agentes); AVISO C10: `simbolos.json` sigue apuntando a `chemed-2026-10-15` (lo cambia el coordinador).
- **Línea de la revisión a 12 meses**: CHE: Mantener 21,2 % (precio 512,38, objetivo del 15-oct) → Mantener 20,0 % (520,50, 10-dic; objetivo nuevo 622,07).

## Huecos

- Núcleo: ninguno. Complemento: transacciones con EV/EBITDA, EBITDA de consenso y 2028e, segmentos LTM publicados por separado, novedades de Barington (sin 13D), calificaciones ESG.

## Lecciones posibles

- Las conferencias del sector (BofA, UBS) pueden mover el valor sin dato de cuentas: el resumen de Investing es la fuente más rápida para explicar una caída propia en la regla 13.
- Stock Analysis sirve copias desactualizadas tras resultados (ya está en lecciones).
