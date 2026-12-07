# Diario Equifax 2026-12-07

- Commit de partida: c8e1407 Escáner 7-dic: revisiones de resultados, robustez growth y nota de Meta en la cola
- Motivo: Hotis pregunta qué posición vendería (7-dic 12:36); el coordinador propone Equifax (única con señal de venta) y Hotis dice «ok». Análisis value completo nuevo antes de vender (regla «antes de vender, análisis completo nuevo»).
- 12:42 (Madrid) Inicio. Fecha de corte 2026-12-07; precio = cierre del viernes 4-dic (NYSE no ha abierto).
- 12:43 `cuentas.mjs --sec EFX` (XBRL 2016-2025 igual que el 28-oct), `movimiento.mjs` y `bolsa.mjs` al cierre del 4-dic: 178,77 USD (1 m −7,0 %, 12 m −14,8 %, lateral).
- 12:44 Cinco subagentes A-E en paralelo, con las notas del 28-oct solo como punto de partida y cada dato recomprobado. A: sin 8-K desde el 20-oct; dividendo 0,56 (registro 25-nov, pago 15-dic); Círculo de Crédito sin cerrar. B: FHFA aprueba FICO 10T el 24-nov; informe doble sin decisión; originaciones 2027 de Fannie Mae 1,86 billones. C: Form 4 de 12 meses (7-dic-25 a hoy) 35,84 M de ventas y 0,46 M de compras, todo 10b5-1; 13G de Capital International 6,3 %; sin cambios en el consejo. D: consenso ajustado 2026e 8,50 / 2027e 9,49 (Yahoo 7-dic); objetivo medio 206,55 (169-247); comparables REHECHOS al 4-dic (mediana PER NTM 21,4x); Tesoro 5,08 % (3-dic); prima Damodaran dic-2026 4,62 %. E: tono dividido, mejora.
- Citas de los textos del 28-oct remapeadas por URL a las notas nuevas (script en /tmp) y las sin pareja, a mano.
- Supuestos de negocio sin cambios (no hay resultados ni guía nuevos). WACC 10,21 → 10,14 % (Tesoro 5,08 %, beta ajustada 1,17, deuda 6,2 %, peso 19,8 %).
- Base del BPA: AJUSTADO en historia del PER y escenarios.
- Resultado: DCF 151,71 (−15,1 %), valor intrínseco 166,62 (−6,8 %). Selector 33,3 / 18,9 = 1,76 → v3: ponderada 30,7 %, base 24,9 %; v2 de control 18,6 % / 13,6 %. Regla: Mantener (valor intrínseco < precio).
- Recomendación del informe: Vender, convicción Baja (calidad ROIC − WACC −0,8 < 4,5; reglas absoluta Vender y relativa Mantener).
- 12:53 Word y PDF (soffice): 71 páginas, cobertura 93,2 %, sin avisos; 3 controles explicados.
- `apuntar-12m.mjs --precios` y `robustez.mjs --actual`: SÓLIDA; senal_cartera Vender (calidad); limite_mantener_cot 196,02; vender_por_encima 259,58; compra robusta no. `comprobar.mjs`: 0 errores.
- 2026-12-07: revisión a 12 meses (revision-12m-2026-12-07.md): v3 ponderada 30,7 %, base 24,9 %; señal de la regla Mantener; recomendación del informe Vender por calidad.
- 12:58 Fin.
