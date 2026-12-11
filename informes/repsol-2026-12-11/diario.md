# Diario · Repsol, S.A. (REP.MC) · 11-dic-2026

- Commit de partida: 3eff4c2 («Escáner 11-dic: revisiones de resultados»). Checkout compartido: sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs repsol-2026-12-11 --precios` y `robustez.mjs informes/repsol-2026-12-11 --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Temporales en `/tmp/rep1211`. Sin conector de IBKR.
- Motivo: el informe anterior (`repsol-2026-10-14`) no recogía el 3T26 (29-oct-2026) y el escáner del 11-dic pedía versión nueva porque el consenso de BPA estaba un 30 % por encima del supuesto. Encargo: comprobar de dónde sale la diferencia (ajustado CCS frente a neto, extraordinarios, crudo, recompras) y usar la misma base de BPA en la historia del PER y en los escenarios.
- Horas (Madrid): inicio 11:23; cuentas XBRL, documentos del 3T26 y bolsa 11:23-11:35; notas A-C 11:35-11:42; D, E, regla 13 y comparables 11:42-11:46; supuestos, propio, cálculo, Word y PDF 11:46-11:51; `apuntar-12m`, `robustez --actual`, diario y `comprobar` 11:51-11:55.
- Sin subagentes: fases A-E propias (`notas/A.json`…`E.json`; constructores en `/tmp`), `supuestos.mjs`, `propio.mjs`, `textos.mjs` y `resumen.mjs`.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas 2019-2025 | `cuentas.mjs --esef` (LEI BSYCX13Y0NOTV14V9N85) + cuentas ESEF 2021, 2023 y 2025 (descargadas con curl: descargar.mjs recibió 403) | dic-19 a dic-25 |
| 3T26, 2T26, 1T26, EEFF 1S26, trading statement, presentación | `descargar.mjs` desde repsol.com | 2026-04-30 a 2026-10-29 |
| Conferencia del 3T26 | Earnings Whispers (sin transcripción de Repsol del 3T) | 2026-10-29 |
| Precio, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion REP.MC --indice LYXIB.MC --sector EXH1.DE --corte 2026-12-11 --cierre-mes 12` | 2026-12-10 (27,53) |
| Movimiento (regla 13) | `movimiento.mjs REP.MC` (sesión del 11-dic en curso, 26,25) + prensa de cada caída | 2026-12-11 |
| Consenso | Yahoo earningsTrend (ajustado); MarketScreener solo copia del 3-oct (403) | 2026-12-10 / 2026-10-03 |
| Comparables | Yahoo quoteSummary, 8 integradas (`notas/comps.mjs`), EV recalculado en EUR | 2026-12-10 |
| Tipos de cambio | BCE | 2026-12-10 |
| Bund / prima de mercado | Bundesbank 3,24 % / Damodaran 4,62 % | 2026-12-10 / dic-2026 |
| Futuros del Brent | Yahoo (BZ jun-27 a dic-28) | 2026-12-10 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-repsol1211`) | 2026-12-11 |
| Objetivo a 12 m y robustez | `apuntar-12m.mjs --precios`, `robustez.mjs --actual` (con flock) | precio 27,53 (2026-12-10) |

## Decisiones

- **Base de BPA: ajustada** ((beneficio neto ajustado CCS − cupón de híbridos) ÷ acciones) en la historia adelantada, en la v2 de control, en el PER actual y en los escenarios. La cuenta del informe sigue siendo la publicada (con efecto inventario y especiales); el control «crecimiento del BPA» compara con el publicado de 2025 (1,62) y está explicado (ajustado 2,21).
- **Métrica: PER**, no EV/EBITDA como en octubre (lección de energía: BPA de 2028 con la curva del Brent y PER sin pico ni valle). Excluidos 2019, 2021 y 2025.
- **Diferencia del 30 % con el consenso**: sobre todo errores del modelo anterior (participadas, amortización, impuesto, financiero, recompras), no el crudo; ver `revision-12m-2026-12-11.md`. MarketScreener es BPA publicado y anterior al 3T26; Yahoo, ajustado.
- **Acciones**: 1.072,2 M tras la amortización del 26-oct menos ≈ 32 M de la tercera recompra (950 M) = 1.040 M; la caja de la recompra (950) y del resto de la segunda (162) en `otros_ajustes`, con los híbridos (3.074).
- **Puente a 30-sep**: deuda 9.103 + arrendamientos 2.671 − caja 9.736 = deuda neta publicada 2.038; minoritarios y asociadas a valor contable.
- **WACC 9,15 %**: Bund 3,24 %, beta 1,0 (sector; la medida es 0,21), prima 5,5 % + 1,5, deuda 4 % y 15 %. Terminal 1 %.
- **Pesos**: DCF 45, escenarios 45, comparables 10 (los múltiplos se aplican a un beneficio de pico).
- **Regla 13**: no cambia (caídas explicadas por el crudo; sin colocaciones ni ampliaciones; resultados en febrero sin fecha).
- **Controles**: 17 de 24 correctos y 7 explicados (BAI ≠ EBIT + financiero por participadas en 2020-2022 y 2024; consenso sin EBITDA; caja proyectada de 2026-2027; crecimiento del BPA frente al publicado).
- **Resultado**: v3 19,66 € (−24,8 % / base −29,1 %) → Vender; v2 −27,8 %; BPA −10 % −31,9 %. Robustez SÓLIDA; compra robusta no; si la tienes, Vender; nivel ninguno (A 15,78; B 16,83); filtro de mantener 18,59.
- Huecos: consenso posterior al 3T26 de 2028 y de EBITDA, fecha de resultados del 4T26, transacciones, operaciones de directivos en la CNMV, foros en inglés.
