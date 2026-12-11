# Diario · Lennox (LII) · 11-dic-2026 (hora de Madrid)

- Commit de partida: 8e6e413 («Rehacer 20 prioritarios, tanda 1…»), en `notas/_commit.txt`. Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs lennox-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin IBKR.
- Motivo: calidad completa a −4,1 % de su límite B (340,08 USD; A 323,62) con la acción a 354,55. Iteración **sin resultados nuevos**: el 3T26 (28-oct) ya estaba en el informe del 29-oct; los próximos, ≈2-feb-2027 (estimada, Yahoo y Estimize; sin anuncio de la empresa).
- Horas (Madrid): inicio 11:54; lectura del procedimiento, prompt, lecciones (núcleo, EE. UU., casos) y método vigente 11:54; cuentas, bolsa, movimiento, consenso y comparables 11:55-11:58; EDGAR (8-K, 13G/A, Form 4, 10-Q), noticias, transcripción del 3T26, AHRI, Carrier y foros 11:58-12:00; notas A-E con `actualizacion-dic26.mjs` y propio 12:00-12:02; cálculo, textos, Word y PDF 12:02-12:05; `apuntar-12m`, `robustez --actual`, `comprobar` y revisión a 12 meses 12:05.
- Sin subagentes: fases A-E propias. Las notas A-E parten de las del 29-oct (copiadas) y `notas/actualizacion-dic26.mjs` aplica, campo a campo, lo que cambia (se ejecuta una vez sobre las copias). `textos.mjs` y `propio.mjs` reescritos.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas 2016-2025 | `cuentas.mjs --sec LII` → idénticas a las del 29-oct (diff vacío) | 10-K 2025 |
| 10-Q del 3T26 (acciones, caja 43,3 + 2,2, deuda 1.621,4, recompras 150,0 M en el 3T y 707,7 M disponibles, plan 10b5-1 de Norris) | EDGAR, comprobado otra vez | 2026-09-30 |
| Transcripción del 3T26 (antes hueco) | Earnings Whispers (WebFetch, citas literales) | 2026-10-28 |
| Relevo en Building Climate Solutions | 8-K Items 5.02 y 7.01 | 2026-11-02 |
| Viking Global 6,7 % | 13G/A | 2026-09-30 (presentado 16-nov) |
| Operaciones de directivos | `form4.mjs --desde 2025-12-11` | hasta 2026-12-10 |
| Noticias | `noticias.mjs --meses 2`, MarketBeat, Seeking Alpha RSS, Quiver (Morgan Stanley 320) | hasta 2026-12-05 |
| Envíos del sector | ACHR News sobre AHRI (agosto y septiembre) | 2026-11-13 |
| 3T26 de Carrier (residencial +30 %, precios +8 %) | ACHR News | 2026-11-02 |
| Precio, rango, betas, rentabilidades, cierres | `bolsa.mjs --accion LII --indice SPY --sector XLI --corte 2026-12-11` | 2026-12-10 (354,55) |
| Movimiento (regla 13) | `movimiento.mjs LII` | 2026-12-10 |
| Consenso, objetivos, recomendaciones, posición corta, fecha estimada | Yahoo quoteSummary (`notas/comps.mjs`) | 2026-12-11 |
| Comparables (8) | Yahoo quoteSummary; cálculo en `notas/comps_calculo.py` → `comparables-calculo.json` | 2026-12-10 (Daikin y NIBE, 11-dic) |
| Tipos de cambio | BCE (USD 1,0855; JPY 174,98; SEK 11,2745) | 2026-12-10 |
| Bono a 10 años | CSV diario del Tesoro: 4,93 % | 2026-12-10 |
| Prima implícita | Damodaran ERPbymonth, diciembre: 4,62 % (misma cifra que la tanda de TUI) | 2026-12 |
| Sentimiento | Stocktwits API, Seeking Alpha RSS, MarketBeat | hasta 2026-12-10 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-lennox-1211`) | 2026-12-11 |
| Objetivo a 12 m, robustez | `apuntar-12m.mjs lennox-2026-12-11 --precios`, `robustez.mjs --actual` (flock) | `precios.json`: 2026-12-10 (354,55), el mismo cierre del informe |

## Decisiones

- **Sin cambios en los supuestos del DCF ni en el BPA de los escenarios** (2028e: 20,71 / 24,79 / 26,97): no hay cifras nuevas de la empresa. Lo nuevo (sector creciendo un 7,9 %, Carrier +30 % en residencial y subiendo precios un 8 %, Lennox con más precio en 2027) mueve en sentidos opuestos (más cuota perdida, pero mejor entorno de precio) y no justifica tocar el base. El consenso de 2027e ha bajado a 23,20, a un 1,4 % del nuestro.
- **WACC 10,02 %**: bono 4,93 % (antes 5,05 %), misma beta 1,07 (Damodaran reapalancada; Yahoo: mensual 5 a 1,15, semanal 5 a 1,07, semanal 2 a 0,79), prima 5,5 %, deuda 5,6 % y 12,4 %.
- **Comparables rehechos** con Yahoo al 10-dic (no llevados al precio): mediana de PER NTM 20,7 (antes 22,5). A. O. Smith con el crecimiento 2027e/2026e del consenso (4,0 %), porque sus ventas estimadas de 2026 quedan un 12 % por debajo de las de los últimos 12 meses. ROIC de los comparables, los del 29-oct (cuentas anuales sin cambios).
- **Pesos** iguales (DCF 50, escenarios 35, comparables 15). Valor intrínseco 337,30 (antes 345,33), por la mediana de comparables más baja.
- **Recomendación: Mantener (regla)**, convicción baja (sugerida: las reglas del valor intrínseco discrepan, absoluta Vender y relativa Mantener). La rentabilidad a 12 meses pasa (24,3 % / 21,1 %), pero el valor intrínseco queda un 4,9 % por debajo del precio. `resumen.horizonte`: más de 12 meses (distancia objetivo-valor intrínseco del 29 %).
- **Regla 13: no cambia.** Ningún hecho pendiente salvo los resultados del 4T26 (no retrasan). Ventas de directivos pequeñas (0,38 M el 9-nov tras ejercer opciones) y plan 10b5-1 de Norris sin ventas a 10-dic. Aviso P5 (21 % bajo la media de 200), causa explicada.
- **Controles**: 20 de 20, ninguno explicado. `comprobar.mjs`: 0 errores de esta carpeta (3 errores C1 de otras carpetas de la tanda en curso: CLASSYS, Lindt, Sieyuan); aviso C10 porque `simbolos.json` sigue apuntando a `lennox-2026-10-29`.
- Huecos que quedan: CR5 y cuotas, envíos AHRI de 2022, calificaciones ESG, residencial de Trane en el 3T26, consenso de EBITDA y BPA de 2028e, múltiplos de transacciones, causa de la caída del 15-abr, crecimiento orgánico trimestral de 2024-2025, presentación de Baird del 10-nov.

## Resultado

- **Mantener**, convicción baja. v3 24,3 % / base 21,1 % (objetivo 435,22; base 423,91); v2 13,4 % / 9,9 %; BPA −10 % 12,0 % / 9,1 %. Valor intrínseco 337,30 (DCF 316,93). DCF inverso: crecimiento 6,4 % frente a 4,0 % del base.
- Robustez SÓLIDA; si la tienes, Mantener; compra robusta no; **nivel hoy: ninguno**; límites A 337,30 y B 337,30; filtro de mantener 396,82; banda Vender 489,49.
- Revisión a 12 meses en `revision-12m-2026-12-11.md`; apuntada con `apuntar-12m.mjs lennox-2026-12-11 --precios` (Comprar 24,7 % a 332,64 → Mantener 24,3 % a 354,55).
