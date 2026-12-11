# Diario · Lotes (3533.TW) · corte 11-dic-2026

- Commit de partida: `7cc9cde` («Rehacer 20 prioritarios, tanda 2: CLASSYS, Auto Trader, Sieyuan, Lindt y Lennox (11-dic)»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs lotes-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`.
- Motivo: estaba en el grupo de calidad completa cerca de su nivel y el escáner la dejó «sin límite hasta revisar el informe»; resultados del 3T26 (consejo del 12-nov-2026, conferencia del 13-nov) sin recoger. Iteración nueva sobre `informes/lotes-2026-10-20/`.
- Horas (Madrid): inicio 12:22; bolsa, movimiento y cuentas de MOPS 12:22-12:25; ventas mensuales, conferencia, noticias y comparación con el mercado 12:25-12:27; consenso y comparables de Yahoo, bono, prima de Damodaran, consejeros y foros 12:27-12:29; notas A-E (`construir-notas.mjs`) 12:29; supuestos, BPA y primer cálculo 12:30-12:31; textos y resumen 12:31-12:33; Word y PDF 12:33; `apuntar-12m`, `robustez --actual`, `comprobar` y revisión a 12 m 12:33-12:34.
- Sin subagentes: fases A-E propias. Método: `notas/construir-notas.mjs` (parte de las notas del 20-oct y cambia todo lo que mueve el 3T26: LTM, trimestres, balance, liquidez, KPI, consenso, bolsa, contexto, comparables rehechos, gobierno, sentimiento) + `supuestos.mjs`, `bpa12m.mjs`, `propio.mjs`, `textos.mjs` y `resumen.mjs` reescritos.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas 3T26 y 9M26 (balance, cuenta, flujos, notas de otros resultados y compromisos) | XBRL de MOPS (`mopsov.twse.com.tw/server-java/t164sb01`, REPORT_ID=C) | 30-sep-2026 (consejo del 12-nov-2026) |
| Comprobación de 2024-2025 y del 1S26 | XBRL de MOPS (2025Q4 y 2026Q2) | 31-dic-2025 y 30-jun-2026 |
| Cuentas 2021-2023, segmentos, gobierno | Nota A y C del 20-oct (estados auditados de la web de la empresa, informe anual 2025) | 2021-2025 |
| Ventas mensuales | Web de la empresa (Monthly Sales) y TechNews | noviembre de 2026 (publicadas 8-dic) |
| Conferencia del 3T26 | Resumen de Fugle (sin transcripción literal) | 13-nov-2026 |
| Precio, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion 3533.TW --indice 0050.TW --sector SOXX --corte 2026-12-11` | 11-dic-2026 (1.410) |
| Movimiento (regla 13) | `movimiento.mjs 3533.TW` + comparación con 0050, TAIEX, BizLink, Alchip, Wiwynn, AMD, Intel | 11-dic-2026 |
| Noticias de mercado | CNA (20-nov y 7-dic) | 2026-11-20 y 2026-12-07 |
| Consenso, objetivos y comparables | Yahoo quoteSummary (`notas/comps.mjs`), 10 comparables rehechos | 11-dic-2026 |
| Tipos de cambio | Yahoo (TWD=X, HKDTWD=X, JPYTWD=X, CNYTWD=X) | 11-dic-2026 (33,043 TWD/USD) |
| Bono de Taiwán a 10 años | Trading Economics (texto de la página, con curl) | 11-dic-2026 (1,88 %) |
| Prima implícita | Damodaran ERPbymonth (descargado) | diciembre de 2026 (4,62 %) |
| Consejeros y pignoraciones | OpenAPI TWSE t187ap11_L | datos de oct-26, publicados 20-nov |
| Sentimiento | PTT (buscador), CMoney | 11-dic-2026: sin debate desde mayo |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-lotes-1211`) | 11-dic-2026 |
| Objetivo a 12 m | `flock … apuntar-12m.mjs lotes-2026-12-11 --precios` | precio de `precios.json`: 1.410 (11-dic) |
| Robustez | `flock … robustez.mjs lotes-2026-12-11 --actual` | precio 1.410 (11-dic) |
| Comprobación | `flock … comprobar.mjs` | 11-dic-2026 |

## Decisiones

- **Cuentas oficiales**: esta vez MOPS sí abre desde la nube por `mopsov.twse.com.tw/server-java/t164sb01` (XBRL completo en Big5; tablas leídas con pandas). Las cifras de 2024 y 2025 de la nota anterior cuadran al millar. El PDF del 3T26 con todas las notas no se ha leído; el desglose por producto del 3T26 viene de la conferencia.
- **LTM sep-26** = 2025 − 9M25 + 9M26: ventas 38.113,9; EBITDA 13.320,3 (resultado de explotación + depreciación + amortización); beneficio 8.822,8; BPA 78,53; FCF 3.629 (flujo operativo − capex − arrendamientos).
- **3T26**: ventas 9.957,6 M (+18,2 %), margen bruto 44,8 %, EBITDA 3.276,4 M (32,9 %), BPA 17,05 frente a 19,57 esperado en octubre (Inferior).
- **Puente (sep-26)**: caja 19.395,5 M (efectivo 17.222,1 + activos a valor razonable a corto 2.173,4); deuda a corto 4.256,6 M (sube desde 507 M: préstamos nuevos de 4.043 M en 9M26); arrendamientos 926,2 M; minoritarios 3.190,9 M (tras la ampliación de Lintes); pensiones 43 M; inversiones a largo 770,8 M; sin ajuste por dividendo (pagado en agosto).
- **Base de ventas**: 2026e fijo +15,2 % (enero-noviembre 35.405,9 + diciembre ≈ 3.500); 2027e +22 % (antes +20 %: la empresa espera servidores creciendo más que en 2026); 2028e +10 %; 2029e −8 %. Margen EBITDA 33,8 % → 35 % → 36 % → 34 % → 35 % (antes 34/36/37): la empresa dice que el margen bruto no vuelve al 50 % por QD.
- **WACC 9,43 %**: bono 1,88 %, beta 1,10 (mensual 0,68, semanal 1,13-1,22), prima 5,5 % + 1,5. Terminal Gordon 1,4 % (tasa libre − 0,5 = 1,38 %; antes 1,5 %).
- **Diferencia con el consenso**: BPA 2027e 88,70 frente a 109,49 (−19,0 %), casi todo margen. No se acerca.
- **Comparables**: rehechos con Yahoo del 11-dic (no llevados al precio); mediana del PER de los próximos 12 meses 13,9x (17,1x en octubre).
- **Regla 13**: «no cambia». Las caídas del 16-nov, 20-nov y 11-dic (−9,3 % a −9,7 %) coinciden con caídas del 0050 de −5,4 % a −6,4 % y de los comparables taiwaneses; el 20-nov hubo además un informe bajista contra AMD (cliente) sin medida oficial. Sin colocaciones, convertibles ni ventas de la familia; resultados anuales hacia el 11-mar-2027 (fecha estimada por la de 2025).
- **Sentimiento**: sección a `null` (Complemento): PTT sin hilos desde mayo y CMoney sin mensajes.
- **Convicción Baja**: la sugerida por el motor (reglas del valor intrínseco discrepan: absoluta Vender, relativa Mantener).
- **Controles**: 19 de 19 correctos. Avisos del Word que se dejan: suma de partes y calificaciones ESG vacías; gráficos de EV/EBITDA de los próximos 12 meses de los comparables sin datos (no hay EBITDA estimado abierto); gobierno por debajo del 60 % de campos (votos y remuneración del consejero delegado no publicados en lo leído); sentimiento vacío.
- **Revisión a 12 meses**: v3 1.546,83 TWD (+12,2 % / +19,6 %) → Mantener; v2 +17,4 % / +18,1 %. Detalle en `revision-12m-2026-12-11.md`.
- **Robustez**: SÓLIDA; «Si la tienes» Mantener; «¿Compra robusta?» no; nivel hoy ninguno (A ≤ 1.241,75; B ≤ 1.287,09); filtro de mantener hasta 1.438,25 TWD; BPA −10 %: 1,2 % / 7,9 %.
- **comprobar.mjs**: ningún ERROR de Lotes; aviso C10 (simbolos.json apunta a `lotes-2026-10-20`). Los 3 ERROR C1 que salen son de otras carpetas de la tanda (Hershey, Chemed, Royal Unibrew) a medio apuntar.

## Lecciones (para quien mantenga las lecciones; no escritas allí por el checkout compartido)

- Taiwán: `mopsov.twse.com.tw/server-java/t164sb01?step=1&CO_ID=XXXX&SYEAR=AAAA&SSEASON=N&REPORT_ID=C` abre desde la nube y `pandas.read_html` (decodificando Big5) saca balance, cuenta y flujos limpios en las tablas 0-2; la página de ventas mensuales de MOPS (`/nas/t21/…`) sigue bloqueada: usar la web de la empresa.
