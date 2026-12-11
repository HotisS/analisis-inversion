# Diario · Daiichi Sankyo (4568.T) · corte 2026-12-11

- Commit de partida: `3eff4c2 Escáner 11-dic: revisiones de resultados`. Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribe en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs --precios` y `robustez.mjs --actual`. No se ejecutan `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`.
- Motivo: **en cartera**; a −0,2 % de su límite B (2.914 JPY; A 2.731) con calidad completa; el escáner la pone entre las más cercanas a su nivel. Iteración del informe del 9-nov-2026 (`daiichi-sankyo-2026-11-09`: Comprar, convicción baja, v2 por desrateada, 26,0 % / 19,0 %; robustez sólida, nivel B1 a 2.847).
- Sin subagentes: fases A-E propias. Punto de partida: notas y textos del 9-nov copiados a `notas/` (A-E, `iteracion.mjs`, `textos.mjs`, `resumen.mjs`, `supuestos.mjs`…) y puestos al día en `notas/actualizar-dic.mjs`; cada dato que mueve la valoración, vuelto a comprobar.
- Inicio: 11:23 (Madrid). Tokio cerró a las 07:30 de Madrid: el precio es el cierre del 11-dic.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Precio, rango, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion 4568.T --indice 1305.T --sector 1621.T --corte 2026-12-11 --cierre-mes 3 --etiqueta inicio` | 2026-12-11 (cierre 2.920 JPY) |
| Movimiento (regla 13) | `movimiento.mjs 4568.T` | 2026-12-11 |
| Noticias | `noticias.mjs --dias 35 --valores 4568 --todas` (solo lectura, sin `--escribir`), notas de prensa de Daiichi (sondeo de `/files/news/pressrelease/pdf/2026MM/`), lista de daiichisankyo.us, Kabutan (レーティング日報), Targeted Oncology (SABCS), Medical Daily | 2026-11-09 a 2026-12-11 |
| Cuentas (comprobación) | Tanshin 2T FY2026, Reference Data y presentación del 2T (descargados en `notas/docs/`): ingresos 1.167.233, BO 193.795, atribuido 151.534, BPA 83,22, bonos y préstamos 406 + 499.927, acciones 1.862.893.329 − 40.827.459; guía sin revisión | 2026-10-30 |
| Fecha de resultados | Web de inversores de Daiichi (FY2026 Q3 Earnings Call) | 29-ene-2027 |
| Consenso y objetivos | Yahoo quoteSummary (`notas/comps.mjs`); Kabutan レーティング日報; MarketScreener (FY2028e, sin actualizar desde octubre) | 2026-12-11 |
| Comparables | Yahoo quoteSummary, 8 fichas (Roche por RO.SW; ROG.SW devuelve nulo), divisas BCE | 2026-12-11 (NY: 10-dic) |
| Tipos de cambio | BCE | 2026-12-10 (USD 1,0855; JPY 174,98; CHF 0,9324) |
| JGB a 10 años | MOF `jgbcme.csv` | 2026-12-10 (2,681 %) |
| Prima implícita | Damodaran ERPbymonth, fila de diciembre | 4,62 % |
| Sentimiento | foro de Yahoo!ファイナンス (página del 11-dic), RSS de Seeking Alpha, Stocktwits API, Kabutan (Minkabu) | 2026-11 a 2026-12-11 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-daiichi-1211`, 67 páginas) | 2026-12-11 |
| Objetivo a 12 m | `flock /tmp/repo.lock node herramientas/apuntar-12m.mjs daiichi-sankyo-2026-12-11 --precios` | `precios.json` del 11-dic (2.920) |
| Robustez | `flock … robustez.mjs informes/daiichi-sankyo-2026-12-11 --actual` | 2.920 (11-dic) |

## Qué ha pasado desde el 9-nov (noticias comprobadas)
- **Sin resultados nuevos** (3T el 29-ene-2027) ni revisión de la guía. Comunicados de la empresa: solicitud en Japón de Enhertu para carcinosarcoma uterino (12-nov) y nombramiento de Shizuko Ueno como COO desde el 1-abr-2027, con nuevos directores de estrategia y de asuntos corporativos (1-dic). Sondeados los PDF `/files/news/pressrelease/pdf/202611|202612/<fecha>_E[2-4].pdf` del 10-nov al 11-dic: solo existen esos dos; la lista de daiichisankyo.us da los mismos. El 25-nov hubo una sesión de sostenibilidad (transcripción en Seeking Alpha) sin cifras de negocio.
- **Ensayos**: SABCS (8-11 dic): el Trodelvy de Gilead falla ASCENT-07 (PFS 8,3 frente a 8,2 meses, HR 0,86) y Datroway no logra respuestas tras Enhertu en TRADE-DXd (fase 2, 28 pacientes); análisis exploratorio de ctDNA de DESTINY-Breast11. ESMO (octubre) ya estaba en el informe anterior. **ASH de diciembre**: no se encontró ningún comunicado de Daiichi (su hematología, valemetostat, es marginal). **FDA**: ninguna decisión ni solicitud nueva entre el 9-nov y el 11-dic (las de 2026 —Datroway en TNBC de primera línea, DESTINY-Breast05/11, I-DXd retirada— son anteriores).
- **Analistas**: Morgan Stanley MUFG 4.850 → 4.450 (17-nov, sobreponderar) y Mizuho 4.100 → 3.600 (11-dic, comprar); objetivo medio de Yahoo 4.021,25 → 3.933,75.
- **Precio**: +5,8 % el 25-nov (el sector farmacéutico lideró la bolsa), por encima de 3.000 del 7 al 10-dic y −3,4 % el 11-dic con el TOPIX −3,1 % (caída general, vencimiento de derivados).
- Un artículo de MLex del 8-dic sobre un fallo judicial de propiedad intelectual en Japón con Daiichi (de pago, no se pudo leer): sin fuente primaria, no se cita (lección de las sanciones).

## Decisiones
- **Notas**: partida de las del 9-nov; `notas/actualizar-dic.mjs` cambia lo que mueven mercado y noticias (A: fecha de resultados; B: SABCS; C: COO y hechos; D: precio, consenso, bolsa, comparables, tasa; E: sentimiento). Las citas dentro de cada nota se normalizaron a su numeración propia. Textos nuevos en `notas/diciembre.mjs` (se aplican sobre `iteracion.mjs`) y `notas/resumen.mjs` reescrito.
- **Comparables rehechos** con Yahoo del 11-dic (no escalados). **Takeda sin PER**: Yahoo ha pasado su consenso a BPA «core» (494 JPY), no la base publicada; con él la mediana sería 16,34 en vez de 16,43. ROIC de Stock Analysis del 8-oct (sin acceso).
- **WACC**: JGB 2,681 %, beta 0,91, prima 4,23 % + 0,91 → 6,79 %. Prima implícita de diciembre 4,62 % para la regla relativa.
- **Supuestos, escenarios y BPA del objetivo, sin cambios** (no hay cifras nuevas). Historia adelantada sin cambios (no hay BPA real nuevo); PER actual 21,8x; selector v2 (2,11).
- **Convicción baja** (el motor sugiere media): BPA −10 % → 13,0 % / 7,1 %; regla del valor intrínseco en Mantener (13,5 %); AVANZAR binario en ene-mar 2027.
- **Regla 13: no cambia** (sin colocaciones, ampliaciones, ofertas ni decisiones con fecha; recortes de objetivos sin cambio de recomendación; resultados del 29-ene no aplazan).

## Resultado
- DCF 3.393,90 (+16,2 %) · PER comparables 2.905,07 · escenarios 3.406,47 · valor intrínseco 3.225,32 (+10,5 %; total 13,5 %; con la prima del mercado 3.094,56, 9,0 %). DCF inverso −0,2 % frente al 3,3 % del base. Solo aprobados 2.747,33 (estimación con el motor en `/tmp`).
- Objetivo 12 m 3.569,58 (ponderada +25,3 %, base +18,7 %; v2 por desrateada; v3 sin selector 38,5 %). `apuntar-12m`: Comprar 26,0 % (2.847) → **Comprar 25,2 %** (2.920, 11-dic).
- Robustez: **sólida**. Si la tienes: **Mantener**. Compra robusta: **no** (B1: BPA −10 % → 13,0 % / 7,1 %). **Nivel hoy B** (A 2.793,14; B 2.979,44). Comprar con objetivo fijo hasta 3.093,43; **filtro de mantener 3.299,66**; banda Vender 4.065,09. Colchón de BPA 6 % / 12 %.
- Controles: 21 de 23 correctos y 2 explicados (tipo impositivo de FY2025; EBITDA propio frente al consenso en FY2027e). Síntesis 640 palabras.
- `comprobar.mjs`: ningún error de esta carpeta (los 3 ERROR C1 son de DECK, VIS y REP, de otros agentes en curso); aviso C10: `simbolos.json` apunta a la carpeta vieja de 4568 (lo cambia el coordinador).
- Fin: 11:37 (Madrid).
