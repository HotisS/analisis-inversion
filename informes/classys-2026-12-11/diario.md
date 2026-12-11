# Diario · CLASSYS Inc. (214150.KQ) · 11-dic-2026

- Commit de partida: 8e6e413 («Rehacer 20 prioritarios, tanda 1: Repsol, SAP, Daiichi Sankyo, Viscofan y Deckers (11-dic)»). Checkout compartido: sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo escribo en esta carpeta (y lo que escriben `apuntar-12m.mjs --precios` y `robustez.mjs --actual`, con `flock`).
- Encargo: revisión rápida (×1). El escáner la daba como compra posible de nivel A (≤ 24.187 KRW; cotiza 22.000) con el informe del 13-nov, anterior al informe trimestral del 3T26 en DART (16-nov). Revisar noticias desde el 13-nov (exportaciones, Volnewmer/Ultraformer, Bain, posible venta).
- Sin subagentes: notas A-E con `notas/construir-notas.mjs` (base del 19-oct) + `actualizar-notas.mjs` (13-nov) + `actualizacion-dic26.mjs` (lo nuevo a 11-dic). Cada dato del informe anterior vuelto a comprobar a 11-dic.

## Pasos (hora de Madrid)

| Hora | Paso | Fuente / herramienta | Fecha del dato |
|---|---|---|---|
| 11-12 11:55 | Inicio; encargo, comando, lecciones, METODO-VIGENTE; bolsa | `bolsa.mjs --accion 214150.KQ --indice ^KQ11 --sector 143860.KS --corte 2026-12-11` | cierre 11-dic (22.000) |
| 11-12 12:03 | Informes de analistas posteriores al 3T26 (IBK 17-nov, Eugene 16-nov; Mirae escaneado, no se usa) | API de investigación de Naver | 2026-11-16/17 |
| 11-12 12:04 | Comparables y consenso de Yahoo | `notas/comps.mjs` (quoteSummary) | 2026-12-11 |
| 11-12 12:07 | DART: informe trimestral del 3T26 (rcpNo 20261116000298: cuenta, flujos, balance, clientes y provisión, accionistas, auditor) y tres comunicaciones (presentaciones a inversores, dividendo) | dart.fss.or.kr (`main.do` / `viewer.do`, con reintentos) | 2026-11-16 a 2026-12-10 |
| 11-12 12:07 | Foro de Naver: 318 mensajes (13-nov a 11-dic) | front-api/discussion/list | 2026-12-11 |
| 11-12 12:09 | Prensa desde el 13-nov (Bain, OPA obligatoria, APR, exportaciones, entrevista al primer ejecutivo) y consenso FnGuide | API de noticias de Naver; WiseReport c1050001_data | 2026-11-13 a 2026-12-10 |
| 11-12 12:11 | Notas A-E, supuestos y propio; integración y cálculo | `actualizacion-dic26.mjs`; `integrar.mjs`, `calcular-empresa.mjs` | — |
| 11-12 12:12 | apuntar-12m y robustez (con flock) | `apuntar-12m.mjs classys-2026-12-11 --precios`; `robustez.mjs … --actual` | 22.000 (11-dic) |
| 11-12 12:17 | Textos y resumen; Word y PDF | `rellenar.mjs`; `soffice --headless` | — |
| 11-12 12:19 | Revisión a 12 m, apuntar-12m, robustez y comprobar.mjs (con flock) | `revision-12m-2026-12-11.md`; `comprobar.mjs` | — |

## Decisiones

- **Informe trimestral del 3T26**: confirma el avance (ventas 9M26 275.714 M, beneficio operativo 108.144 M, atribuido 68.264 M, BPA diluido 1.043). Nuevo: flujo operativo de 23.611 M en 9M26 (72.449 M un año antes), FCF −10.998 M tras 46.298 M de impuestos y 65.153 M de dividendos; deuda neta 23.186 M a 30-sep; circulante comercial 156.750 M (42 % de las ventas de 12 meses); clientes brutos 154.692 M con provisión de 56.218 M (62.314 M en junio); BCPE 46,10 %.
- **Señal de alarma del 13-nov: no cumplida** (no hay 4T26; provisión a la baja; sin ejecución de la prenda). Revisión, no versión con BPA rehecho: solo cambian intereses y acciones.
- Supuestos que cambian: circulante 40 % de las ventas en 2026e bajando al 30 % en 2031e (explicado en el control); resultado no operativo −5.000 M desde 2027e (antes −3.000); acciones 65,22 M; WACC 10,46 % (bono 4,21 %, beta ajustada 0,87, Kd 6,5 % por el coste real de la deuda); puente a 30-sep-2026; prima de mercado 4,62 (dic-2026); comparables 12,55x. Crecimientos, márgenes, probabilidades (30/50/20) y g sin cambio.
- BPA: 2026e 1.373 (antes 1.375); 2027e 1.844 (1.870); 2028e 1.667 / 2.112 / 2.389 (1.693 / 2.138 / 2.415).
- **Selector**: 22,78 ÷ 11,93 = 1,91 ≥ 1,8 → **decide la v2** (el 13-nov, 1,79 → v3). Lo provoca la caída del precio (23.800 → 22.000). Objetivo 25.023 KRW (antes 29.781).
- Convicción **baja** aunque el motor sugiere alta: la compra no aguanta un BPA −10 % (ponderada 6,9 %), colchón de BPA del 3 %, FCF negativo en 9M26, guía incumplida y prenda de Bain.
- Regla 13: **no cambia** (sin hecho pendiente con fecha; Bain frena la venta según la prensa; pasaría a «retrasa» con una ejecución de la prenda o un bloque).
- No se ejecutó `precios.mjs`: `precios.json` ya tenía el cierre del 11-dic (22.000).

## Resultado

- **Comprar** por la regla, convicción baja. v2 (vigente por el selector) 18,3 % / base 18,8 % (apuntar-12m: 18,2 / 18,7); v3 sin selector 29,7 / 30,3. Objetivo 25.023 KRW; valor intrínseco 29.707 KRW (+35,0 %); DCF 30.945 KRW.
- ROIC 2025 32,7 % − WACC 10,46 % = 22,2 puntos; sostenibilidad Sí.
- Robustez **SÓLIDA**; si la tienes: Mantener; ¿compra robusta?: **no** (B1: BPA −10 % → 6,9 / 7,3 %). **Nivel hoy: ninguno**; límite A 20.453,15 y B 21.383,26 KRW; filtro de mantener 23.648,39 KRW; banda Vender de la regla > 28.915 KRW. Avisos D7, M1, P3, P5, B1, M6.
- Controles: 21 de 22 correctos y 1 explicado (circulante del primer año). Cobertura 87,8 %; gobierno por debajo del 60 %.
- Revisión a 12 m apuntada (`objetivo12m-revisados.json`, clave 214150 → classys-2026-12-11). `comprobar.mjs`: 0 errores, 5 avisos (C10: `simbolos.json` apunta a la carpeta vieja de 214150).
