# Diario · Sieyuan Electric (002028.SZ) · 11-dic-2026

- Commit de partida: `8e6e413` («Rehacer 20 prioritarios, tanda 1: Repsol, SAP, Daiichi Sankyo, Viscofan y Deckers (11-dic)»). Prompt y motor sin cambios durante el análisis.
- Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs sieyuan-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin IBKR. Temporales en `/tmp/sy1211`.
- Motivo: calidad completa a −1,5 % de su límite B (98,08; A 95,40; cotizaba 99,55). **No hay resultados nuevos**: el 3T26 oficial (CNINFO 2026-049, 24-oct) ya estaba en el informe del 26-oct; se ha vuelto a descargar y se han comprobado sus cifras del balance del puente (caja 3.764 + 4.258, deuda 685 + 52 + 170, arrendamientos 53, minoritarios 445: coinciden).
- Sin subagentes: fases A-E propias. Método: `construir-notas.mjs` del 26-oct (cuentas CAS sin cambios) + `actualizacion-dic26.mjs` (todo lo que cambia desde el 26-oct) + `supuestos.mjs`, `propio.mjs`, `textos.mjs`, `textos-final.mjs` retocados y `textos-dic26.mjs` nuevo (síntesis, tesis, DCF, escenarios, valoración).
- Horas (Madrid, `TZ=Europe/Madrid date`): inicio 11:54; lectura del procedimiento, datos de mercado, CNINFO, HKEX, consenso y comparables 11:55-12:02; notas, cálculo, textos, Word y PDF 12:02-12:08; `apuntar-12m`, `robustez --actual`, `comprobar` y diario 12:08-12:09.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Anuncios desde el 20-oct | CNINFO `hisAnnouncement/query` (orgId gssz0002028): consejos del 29-oct y 12-nov, coberturas de cobre, traspaso interno, dividendo a cuenta 0,20 CNY, auditor EY, junta del 30-nov, ampliación de capital de 江苏思源新能源; actas de inversores: solo la del 24-oct | 2026-12-11 |
| Salida a Hong Kong | Anuncio del auditor (2026-054: «ha presentado la solicitud de acciones H»), plan de dic-2025 (≤ 15 % + 15 %, 24 meses), HKEX `appactive` (no figura) | 2026-12-09 |
| Ventas de directivos y accionistas | CNINFO: ninguna nueva desde el 15-oct; accionistas, los del 3T26 | 2026-12-11 |
| Precio, beta, rentabilidades, cierres | `bolsa.mjs --accion 002028.SZ --indice 510300.SS --sector 159326.SZ --corte 2026-12-11` | cierre 2026-12-11 (99,55) |
| Movimiento (regla 13) | `movimiento.mjs 002028.SZ` + Yahoo chart de 159326, 510300, Jinpan, Pinggao, XD y Mingyang para los días de caída | 2026-12-11 |
| Causa de las caídas | 证券之星 (25-nov y 8-dic), Reuters (plan de la UE, 10-dic), Energy Factbook (reglas del DOE pendientes, plazo 24-dic), Guba | 2026-12-09/10 |
| Consenso | Eastmoney `reportapi` (14 notas; cinco tras el 3T26: + Hualong 27-oct y Huaan 10-nov, PDF leídos) y Yahoo quoteSummary (objetivo 175,10, 10 analistas) | 2026-12-11 |
| Comparables | Yahoo quoteSummary (financialData + earningsTrend), rehechos (`/tmp/sy1211/comps.mjs`), no llevados al precio | 2026-12-11 |
| Bono a 10 años | ChinaBond POST `czbChartSearch`: 1,5173 % | 2026-12-11 |
| Prima implícita | Damodaran ERPbymonth, última fila: 4,62 % | diciembre 2026 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-sieyuan-1211`) | 2026-12-11 |
| Objetivo a 12 m y robustez | `apuntar-12m.mjs --precios` y `robustez.mjs --actual` (con flock); `precios.json` ya tenía 99,55 del 11-dic | 2026-12-11 |

## Decisiones

- **Beta 1,1 (antes 1,0)**, con el mismo criterio del 26-oct (media de la semanal de 2 años y la ajustada mensual): 1,39 y 0,88 → 1,135. Es la cifra que decide: WACC 8,50 % (antes 8,08 %), valor intrínseco 96,68 < 99,55. Con beta 1,0 saldría 101,93 y la regla daría Comprar. No se ha elegido la beta por el resultado; se dice en la síntesis, la justificación del WACC y la lectura del DCF.
- **Supuestos del DCF y BPA de los escenarios sin cambios** (no hay cuentas nuevas). Cambian bono (1,5173 %), prima de mercado de referencia (4,62 %), acciones diluidas (788,1 M), mercado final (cambio 6,6776) y comparables (mediana PER 19,7x, antes 19,0x).
- **Misma base de BPA** en historia y casos: diluido contable publicado (`base_bpa: publicado` en los dos; lo pedía `comprobar` C5).
- **Consenso**: media de cinco notas posteriores al 3T26; EBIT y EBITDA de las tres que los dan, escalados a las ventas de las cinco (estimación propia, dicho en la fuente).
- **Regla 13: retrasa** hasta las reglas del DOE de la orden 14420 (plazo 24-dic-2026). El 26-oct se dejó en «no cambia» porque el base ya excluye EE. UU.; ahora la fecha está a 13 días y el precio cayó un 8,8 % el 8-dic sin anuncio (sector +1 %) con rumores de un texto más duro y el plan de la UE. La salida a Hong Kong: no cambia (sin solicitud activa; dilución estimada ≈ 3 % del valor), con «retrasa» si aparece una solicitud.
- Rumores de los foros (sanciones del Banco Mundial y del BAfD «nuevas»): comprobado que la del Banco Mundial es de mayo de 2019 (15 meses); añadida a ESG como antecedente.
- Controles: 21 de 23 y 2 explicados (tipo impositivo de 2023; proyección frente al consenso 2028e, −22 % de EBITDA, deliberada).

## Resultado

Mantener, convicción baja. Objetivo a 12 meses 118,44 CNY (ponderada +19,7 %; base 116,50, +17,7 %). Valor intrínseco 96,68 CNY (−2,9 %). ROIC 44,2 % − WACC 8,50 % = 35,7. Sostenibilidad Sí. Robustez SÓLIDA; «Si la tienes»: Mantener; «¿Compra robusta?»: no; nivel hoy ninguno (límite B 96,67, límite A 93,33); filtro de mantener 108,31. `comprobar.mjs`: ningún error de esta carpeta (el único ERROR es C1 de CLASSYS, de otra carpeta de la tanda); aviso C10: `simbolos.json` apunta a `sieyuan-2026-10-26`.

## Huecos

- Peso de EE. UU. en las ventas; pedidos de 9M26 en cifra; amortización de 9M26 (estimada); participación de HKSCC después de septiembre (no hay dato oficial hasta el anual); fecha de pago del dividendo a cuenta; objetivo de Citi (titular visto en Guba y en el buscador, página no accesible: no se usa).
- Los de antes: EBITDA trimestral, segmentos 2021-2023, CR5, cuotas de los competidores, desglose de la remuneración, transacciones con múltiplo, posición corta, foros internacionales.

## Lecciones propuestas

- Yahoo `fundamentals-timeseries` devolvió series vacías (11-dic) para las acciones A y los coreanos: para comparables, `quoteSummary` → `financialData` (`totalRevenue`, `ebitda`, `totalDebt`, `totalCash`, `freeCashflow`) sirve de LTM.
- Acciones A: un cambio de auditor «por la salida a Hong Kong» es la señal oficial de que el plan H sigue vivo aunque HKEX no liste una solicitud activa.
