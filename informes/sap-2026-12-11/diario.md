# Diario · SAP SE (SAP.DE) · 11-dic-2026

- Commit de partida: `3eff4c2` («Escáner 11-dic: revisiones de resultados»). Tanda «rehacer 20 prioritarios» del 11-dic, checkout compartido: sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs sap-2026-12-11 --precios` y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`.
- Motivo: SAP en cartera; el informe del 27-nov quedó con la regla 13 en «retrasa» por el ciberataque («Project Granite»). Se busca lo publicado desde el 27-nov sobre su alcance y el recorte de plantilla y se decide de nuevo. Sin trimestre nuevo (próximos resultados 28-ene-2027).
- Sin subagentes: fases A-E propias. Método: notas A-E, `supuestos`, `propio`, `textos`, `textos_b` y `resumen` del 27-nov copiadas y puestas al día con `notas/actualiza-1211.mjs` (mercado, consenso, comparables rehechos con `notas/comps.mjs`, noticias, sentimiento) y textos reescritos con las cifras del motor.
- Horas (Madrid): inicio 11:23; noticias del ciberataque y del recorte 11:24-11:28; precio, bolsa, Bund, BCE, Damodaran, consenso, recompra y comparables 11:26-11:29; cuentas del 3T26 cotejadas 11:27; notas y cálculo 11:29-11:31; textos, Word y PDF 11:31-11:33; `apuntar-12m`, `robustez --actual` y `comprobar` 11:33-11:34.

## Pasos y fecha de los datos
| Paso | Fuente | Fecha de los datos |
|---|---|---|
| Precio, rango, rentabilidades, beta (`bolsa.mjs --accion SAP.DE --indice EXS1.DE --sector EXV3.DE --corte 2026-12-11`) | Yahoo | cierre 10-dic-2026 (186,60) |
| Movimiento (`movimiento.mjs SAP.DE`) | Yahoo | 11-dic-2026, sesión en curso (181,48) |
| Cuentas, LTM y balance | Quarterly Statement Q3 2026 (PDF de sap.com, `notas/docs/`), cotejado: ingresos 10.270 M, EBIT NIIF 2.930 M, BPA diluido 1,94; 9M 29.703 / 8.313 / 6.360 M; caja 9.364 M | 30-sep-2026 |
| Ciberataque | Handelsblatt (carta a clientes), ChannelPartner, DSAG, Help Net Security, SecurityBridge, Cybersecurity Dive, GCN | 27-nov a 10-dic-2026 |
| Recorte de plantilla | ms-aktuell (Reuters, Bloomberg, Handelsblatt, respuesta de SAP); conferencia de UBS del director financiero (Investing.com) | 1 y 2-dic-2026 |
| Recompra | EQS-CMS del 8-dic (30-nov a 4-dic; 12.180.531 acumuladas) | 4-dic-2026 |
| Consenso y objetivos | MarketScreener (4 y 7-dic), Yahoo quoteSummary (11-dic), Investing.com (11-dic) | 4 a 11-dic-2026 |
| Comparables | Yahoo quoteSummary (`notas/comps.mjs`) + BCE 1,0855 | 11-dic-2026 |
| Bund 10 años | Bundesbank (Svensson) | 10-dic-2026 (3,24 %) |
| Prima implícita | Damodaran ERPbymonth | dic-2026 (4,62 %) |
| Movimientos del sector | Yahoo (MSFT, ORCL, CRM, NOW, DSY.PA, EXV3.DE), Kalkine, Investing.com | 27-nov a 11-dic-2026 |
| Sentimiento | Stocktwits API, RSS de Seeking Alpha | 27-nov a 11-dic-2026 |
| Word y PDF | `rellenar.mjs`; LibreOffice (`/tmp/lo-sap-1211`) | 11-dic-2026 |

## Decisiones
- **Regla 13: retrasa → no cambia.** Lo nuevo: según Handelsblatt (8-dic), SAP dijo por carta a clientes que no tiene pruebas de que los atacantes pudieran alterar código y que contactará directamente a los afectados si los hay; mantiene que no ve acceso a datos de clientes. No aparecen clientes afectados, ni demandas, ni comunicado del BSI sobre SAP, ni investigaciones de supervisores (búsquedas en alemán e inglés). Ningún analista rebaja; Jefferies y BofA suben objetivo. Lo que sigue abierto: SAP no ha publicado repositorios afectados ni fechas, la DSAG sigue sin respuesta pública y la aclaración es privada y no forense. Juicio: ya no hay un hecho pendiente con fecha que pueda mover el precio > 5 %; queda como riesgo (baja probabilidad, alto impacto) con condición explícita de volver a «retrasa» si se confirma código alterado en software entregado, un cliente afectado, una demanda o un supervisor. Es una decisión de juicio y es la que desbloquea el nivel A.
- Recorte de plantilla (10.000-15.000 según Bloomberg y Handelsblatt): sin confirmar; SAP dice que no hay decisiones; el director financiero dice que la plantilla está en su máximo. No cambia (cargo en el BPA NIIF de 2027, no en el de 2028).
- Caída del 10-11-dic: de sector (guía de Adobe; Salesforce, ServiceNow y Microsoft cayeron más desde el 27-nov). No cambia.
- Puente: otros ajustes 633 M (recompras del 1-oct al 4-dic; ≈ 9 M del 23-27-nov estimados a 10.000 acciones/día); acciones 1.149,0 M.
- Supuestos del DCF y escenarios sin cambios; tasa libre 3,24 %. `base_bpa: publicado` en objetivo_12m y en per_historico.
- Comparables rehechos (mismo criterio del 27-nov: BPA ajustado de Yahoo menos pagos en acciones del 10-K en % de ventas; EBITDA NTM = LTM × crecimiento): mediana PER NTM 16,9x.
- Controles: 19 de 21 y 2 explicados (sostenibilidad del motor «En parte» frente a «Sí»; regresión sin poder explicativo).
- Recomendación: Comprar (sigue la regla), convicción baja (sugerida: reglas absoluta y relativa discrepan).

## Resultado
- v3 28,4 % / base 29,0 %; v2 19,3 % / 17,3 % (robustez 19,2 %); BPA −10 % 15,6 % / 16,2 %. Objetivo ponderado 237,08 EUR. Valor intrínseco 199,64 (+7,0 %); DCF 204,87 (WACC 9,02 %).
- Robustez SÓLIDA; Si la tienes: Mantener; ¿Compra robusta?: sí. Nivel A al cierre de 186,60 (A ≤ 187,73; B ≤ 196,26). Filtro de mantener 217,73 EUR; banda de venta de la regla > 266,20. Avisos P1 (de `movimiento.json` del 21-oct) y M6.
- `apuntar-12m.mjs sap-2026-12-11 --precios` y `robustez.mjs informes/sap-2026-12-11 --actual` con flock. `comprobar.mjs`: ningún ERROR de SAP (los C1 son de otras carpetas de la tanda en curso); C10: `simbolos.json` apunta aún a la carpeta vieja de SAP (lo cambia el coordinador).
- Línea de la revisión a 12 meses: SAP: Comprar 26,8 % (194,14) → Comprar 28,4 % (186,60, 10-dic).
