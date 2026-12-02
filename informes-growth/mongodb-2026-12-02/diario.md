# Diario · MongoDB growth 2-dic-2026

Commit de partida: e717eb9 (2-dic-2026 08:17 UTC). Inicio 10:02 Madrid; fin ~10:15 Madrid (reloj del contenedor). Tanda 1127, sin git.
Motivo: compra posible growth; resultados del 3T FY27 el 1-dic tras el cierre.

| Paso | Fecha de los datos |
|---|---|
| Cuentas SEC XBRL (`cuentas.mjs --sec MDB`, companyfacts) y 10-Q del 3T FY27 | 10-Q presentado el 1-dic-2026 (trimestre a 31-oct-2026) |
| Nota de prensa (8-K ex. 99.1) y comentario de la dirección (ex. 99.2) | 1-dic-2026 |
| Llamada de resultados (MarketBeat, GuruFocus) | 1-2 dic-2026 |
| Precio: `movimiento.mjs MDB` (cierre) y preapertura de Yahoo (5 min) | cierre 1-dic (336,00); preapertura 2-dic 09:01 UTC (302,62) |
| Consenso y comparables (Yahoo quoteSummary) | 2-dic-2026, antes de actualizarse tras los resultados |
| Recortes de objetivos (rallies.ai, Investing, GuruFocus) | 1-2 dic-2026 |
| Serie histórica EV/ventas (XBRL + Yahoo 10 años) | trimestres jul-2020 a oct-2026 |
| `motor/growth.mjs` (v11) | 2-dic-2026 |
| `robustez-growth.mjs` y `--precios` (con flock) | 2-dic-2026 (Yahoo aún da el cierre del 1-dic) |
| Word y PDF (pandoc + soffice) | 2-dic-2026 |

Resultado: motor Comprar (baja), compra hasta 313,0; regla 15 → Esperar (12 m +8,6 %, LP 3 a +48,7 %, ratio 0,23); límite 262,96 USD.
Pendiente: el precio de cierre del 2-dic puede diferir de la preapertura; el escáner diario lo recogerá con el objetivo fijo (328,7).
