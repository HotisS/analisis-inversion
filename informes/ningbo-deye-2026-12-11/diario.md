# Diario · Ningbo Deye (605117.SS) · 11-dic-2026

- Commit de partida: a8016b2 («Rehacer 20 prioritarios, tanda 3: Lotes, Chemed, Royal Unibrew, Hershey y Graco (11-dic)»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock`, en lo que escriben `apuntar-12m.mjs ningbo-deye-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`.
- Motivo: calidad completa a −10,9 % de su límite B (60,14 CNY; A 57,52; cotiza 67,50) y resultados del 3T26 (30-oct-2026) sin recoger en un informe completo.
- Horas (Madrid): inicio 12:44; documentos CNINFO, notas de brókeres, prensa y mercado 12:44-12:52 y siguientes; notas A-E, supuestos y textos hasta ≈13:00; cálculo, Word y PDF 13:02-13:04; `apuntar-12m`, `robustez --actual` y `comprobar` 13:04-13:06; cierre 13:05.
- Sin subagentes: fases A-E propias. Método de la iteración anterior: `construir-notas.mjs` (base del 19-oct) + `actualizacion-dic26.mjs` (3T26: cuenta, balance, flujos, LTM, trimestre, KPI, vencimientos, terreno de Cixi, incendio; sector con el plan de la UE y exportaciones; gobierno con consejo, junta, accionistas a 30-sep, recompra y desbloqueo; consenso y comparables rehechos; sentimiento) + `supuestos.mjs`, `propio.mjs`, `textos.mjs` y `textos-final.mjs` reescritos.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas del 3T26 (cuenta de 9M26 y 3T26, balance, flujos, accionistas) | Informe del 3T26, CNINFO (orgId 9900039788) | 2026-10-30 (a 30-sep-2026) |
| Anuncios desde el 19-oct (recompra, terreno, plan de dividendos, junta, consejo, desbloqueo, conferencia, incendio) | CNINFO `hisAnnouncement/query` | 2026-10-23 a 2026-12-11 |
| Incendio de Beilun | Anuncio de la empresa y parte de Emergencias de Beilun (Eastmoney) | 2026-12-11 |
| Plan de la UE contra la dependencia de China (inversores) | Reuters vía GMA News | 2026-12-10 |
| Exportaciones de inversores | Informe mensual de Soochow | 2026-11-06 (datos a sep-26) |
| Consenso (ventas, EBITDA, BPA 2026-2028e) | 5 notas de brókeres tras el 3T26 (Eastmoney reportapi, PDF) | 2026-10-30 a 2026-12-09 |
| Objetivos de precio | MarketScreener (sin actualizar) | 2026-09-24 |
| Precio, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion 605117.SS --indice 510300.SS --sector 159915.SZ --corte 2026-12-11 --cierre-mes 12` | 2026-12-11 (cierre 67,50) |
| Movimiento (regla 13) | `movimiento.mjs 605117.SS` | 2026-12-11 |
| Comparables (7) | Yahoo gráficos v8 (precio) + Eastmoney datacenter `RPT_F10_FINANCE_MAINFINADATA` (ventas y beneficio LTM) + BPA de notas de brókeres; margen y deuda de las fichas Yahoo del 19-oct (quoteSummary con 429) | 2026-12-11 (LTM a 30-sep) |
| Bono chino a 10 años | ChinaBond `czbChartSearch` | 2026-12-11 (1,5173 %) |
| Tipos de cambio | BCE | 2026-12-10 |
| Prima de mercado | Damodaran ERPbymonth | diciembre de 2026 (4,62 %) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-deye-1211`) | 2026-12-11 |
| Objetivo a 12 m | `apuntar-12m.mjs ningbo-deye-2026-12-11 --precios` (con flock) | 2026-12-11 (67,50) |
| Robustez | `robustez.mjs informes/ningbo-deye-2026-12-11 --actual` (con flock) | 2026-12-11 (67,50) |

## Decisiones

- **LTM a sep-26**: 2025 NIIF + 9M26 − 9M25 CAS; amortización estimada. Ventas 20.557 M, EBITDA 6.021 M, beneficio 5.096 M, BPA 4,01.
- **Puente a 30-sep-2026**: caja ≈ 14.497 M (con depósitos repartidos según la nota del 1S26: estimación), deuda 1.420,6 M, arrendamientos 13,9 M; otros ajustes 1.009,6 M = dividendo pendiente 809,6 M + recompra 200 M.
- **Supuestos**: 2026e fijo (+100 %, margen 29,3 %), 2027e +22 % y 27 %, 2028e +12 % y 26 %, convergencia al 25 %. BPA 2026e 4,66; 2027e 5,28; 2028e 5,61 (−21 % frente al consenso, explicado).
- **Probabilidades 30/50/20** (antes 25/50/25): el bajista sube por el incendio y el plan europeo.
- **WACC 8,98 %**: bono 1,5173 %, beta 1,20, prima 5,5 % + 1,0, deuda 2,5 % y 2 %. Terminal 1,0 %.
- **Historia del PER**: v3 adelantada 2023-2025 (2025 con nuestro 4,66); `base_bpa` «publicado».
- **Comparables**: Enphase fuera (sin datos del mismo proveedor). El crecimiento NTM de los comparables queda en null (solo había el de ventas de 9M26, que es histórico): el gráfico «crecimiento frente a múltiplo» no se dibuja.
- **Regla 13: retrasa** hasta conocer la evaluación de pérdidas del incendio y su efecto en la producción de inversores. La caída del 8-dic (−9,8 % sin noticia) queda sin causa encontrada (hueco).
- **Controles**: 19 de 23 correctos y 4 explicados (perímetro 2022, caja proyectada, proyección frente al consenso 2028e, crecimiento del BPA). Fuentes sin citar por debajo del 15 %.
- **`comprobar.mjs`**: ningún error de esta carpeta (los 3 errores C1 son de RMD, BCHN y UMG, de otros encargos en curso); aviso C10 (`simbolos.json` apunta a la carpeta vieja de 605117).
- **Revisión a 12 meses**: v3 65,45 CNY (+1,2 % / +12,3 %) → Mantener; v2 +5,7 % / +10,7 %. Robustez SÓLIDA, si la tienes Vender (filtro de mantener hasta 62,14), nivel hoy ninguno (A 53,77; B 56,21). Detalle en `revision-12m-2026-12-11.md`.
- Huecos: pérdidas del incendio (núcleo), causa de la caída del 8-dic, objetivos de precio posteriores al 3T26, transcripción de la conferencia del 26-nov, transacciones comparables, voto de la remuneración.
