# Diario · Lindt & Sprüngli (certificado LISP.SW) · 11-dic-2026

- Commit de partida: 8e6e413 («Rehacer 20 prioritarios, tanda 1: Repsol, SAP, Daiichi Sankyo, Viscofan y Deckers (11-dic)»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs lindt-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Temporales en `/tmp/lindt1211-*`.
- Motivo: calidad completa a −3,7 % de su límite B (7.841 CHF; A 7.697; cotizaba 8.140) e informe de dos meses. Iteración sin cuentas nuevas: **Lindt no publica ventas de nueve meses** (el encargo hablaba de una actualización de octubre; lo que hubo el 19-oct fue el comunicado ad hoc del cambio de consejero delegado y una conferencia que confirmó la guía; la próxima cifra son las ventas de 2026 del 19-ene-2027, según el propio comunicado y el calendario corporativo).
- Horas (Madrid, reloj del entorno): inicio 11:55; documentos, mercado, consenso y noticias 11:55-12:01; notas A-E y supuestos 12:01-12:04; cálculo, `apuntar-12m` y robustez 12:05; textos, Word y PDF 12:07; base_bpa, regeneración, `apuntar-12m`, robustez y `comprobar` 12:08.
- Sin subagentes: fases A-E propias. Método de la iteración anterior: `construir-notas.mjs` (base del 14-oct, actualizado en su sitio con todo lo publicado hasta el 11-dic) + `supuestos.mjs`, `propio.mjs` y `textos.mjs` reescritos; comparables con `comps.mjs` (Yahoo quoteSummary) y `comps-calc.mjs`.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas 2021-2025 y 1S26 | Sin cambios: informe anual 2025 y semestral 2026 (sin XBRL en Suiza). Comprobados contra el semestral descargado de nuevo: caja 406,6 + 4,1, bonos 1.174,0 + bancos 127,1, arrendamientos 454,4 + 90,7, existencias, ventas y EBIT del 1S26 | 2026-06-30 |
| Acciones | Semestral 2026, nota 5 (emitidas y autocartera) + informes de recompra de junio y del 4-dic | 2026-12-04 (2,275 M equivalentes diluidos) |
| Hechos desde el 14-oct | Ad hoc del 19-oct (salida de Lechner, Weisskopf interino), resumen de la conferencia en Quartr, nota del 4-dic (Marco Peter), informes de recompra (31-oct, 30-nov, 4-dic), prensa (AWP/cash.ch, Vermögenszentrum, web.de, Börse Global, Goldesel) | 2026-10-15 a 2026-12-09 |
| Participaciones significativas | API de SIX Exchange Regulation (1.200 notificaciones más recientes): ninguna de Lindt desde el 4-jun-2026 | 2026-12-11 |
| Precio, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion LISP.SW --indice ^SSMI --sector EXH3.DE --corte 2026-12-11` (aviso: sin cierre del 11-dic, usa el del 10-dic) | 2026-12-10 (8.140) |
| Movimiento (regla 13) | `movimiento.mjs LISP.SW --json` | 2026-12-11 intradía (8.335) |
| Consenso | Yahoo quoteSummary de LISN.SW y LISP.SW (BPA 2026-2027 de 14 analistas, tendencia a 90 días, objetivos de 16-17); MarketScreener para 2028e y EBITDA (página del 16-oct) | 2026-12-11 / 2026-10-16 |
| Comparables (7, rehechos, no llevados al precio) | Yahoo quoteSummary, `comps.mjs` + `comps-calc.mjs` | 2026-12-11 |
| Tipos de cambio | Yahoo | 2026-12-10 |
| Bono suizo a 10 años | Trading Economics (la API del SNB sigue desfasada, último dato jul-2025) | 2026-12-10 (0,49 %) |
| Prima implícita | Damodaran ERPbymonth.xlsx | diciembre de 2026 (4,62 %) |
| Cacao | Yahoo CC=F | 2026-12-10 (5.147 USD/t) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-lindt1211`) | 2026-12-11 |
| Objetivo a 12 m | `flock … apuntar-12m.mjs lindt-2026-12-11 --precios` | precio 8.140 (2026-12-10) |
| Robustez | `flock … robustez.mjs informes/lindt-2026-12-11 --actual` | precio 8.140 (2026-12-10) |

## Decisiones

- **Precio**: cierre del 10-dic (8.140 CHF); el 11-dic la sesión estaba abierta (8.335 intradía, +2,4 %). `precios.json` ya tenía el 8.140 del 10-dic, así que `apuntar-12m` y `robustez` salen al mismo precio que el informe.
- **Acciones 2,275 M** (antes 2,282 M al 9-oct): 2.303.197 equivalentes emitidos a 30-jun − 30.835 de autocartera al 4-dic (46 nominativas y 2.380 certificados del programa viejo + 414 y 23.855 del nuevo) + 0,1 % de opciones. Puente a 30-jun con 175,3 M de recompras posteriores en `otros_ajustes` (250,5 − 75,2).
- **Supuestos**: 2026e fijo sin cambios (−2,0 %, EBITDA 22,0 %; guía confirmada el 19-oct). 2027e +2,0 % (antes +3,0 %) y 22,2 % (antes 22,4 %): reinversión en marca del interino y rebajas de precio (figuras de Navidad hasta un 15 % más baratas). 2028e-2032e medio punto menos de crecimiento (4,5 / 5,0 / 5,0 / 4,5 / 3,5 %). Bajista −2,5 pp y −2,0 pp (antes −2,0 y −1,5) con el 30 % (antes 25 %); alcista 20 %. Motivo: 2026 ya fue el año bajista, transición de dirección hasta el 2T27 y dos bancos (Deutsche Bank, Bernstein) que dudan del crecimiento a largo plazo. Tasa libre 0,49 % (antes 0,54 %). Beta 0,80 sin cambio (mensual 0,85, semanal de 2 años 0,65).
- **Historia del PER y casos en BPA publicado** (`base_bpa: publicado` en los dos sitios; `comprobar` lo pedía, aviso C5 resuelto).
- **Resultado**: DCF 7.997,61 (−1,7 %), WACC 5,48 %, valor terminal el 76 %; escenarios 5.572,74 / 7.997,61 / 9.085,71; comparables 6.563,19; **valor intrínseco 7.650,23 (−6,0 %)** (antes 7.840,62). DCF inverso: 4,2 % de crecimiento implícito frente al 3,8 % del base. Con la prima del mercado (4,62 %): DCF 9.511,50, objetivo 8.961,59. ROIC 13,2 % frente a WACC 5,48 % (7,7 puntos). Sostenibilidad «Sí» (motor también «Sí»; 3,1 % proyectado, reinversión del 12 %, cuota final 5,6 %).
- **Línea 12 m (v3 ×1,1)**: objetivo 9.685,81 CHF; ponderada **+21,2 %**, base **+21,7 %** (21,6 % en `apuntar-12m`); v2 +10,6 % / +11,0 %. Señal de la regla: **Mantener** (el valor intrínseco queda por debajo del precio). Recomendación: **Mantener, convicción baja** (absoluta Vender, relativa Mantener). Comprar < 7.650,23; banda Vender de la regla > 10.962,01; **filtro de mantener 8.968,08**.
- **Robustez** (`--actual`): **SÓLIDA**; si la tienes, **Mantener**; compra robusta **no**; nivel hoy **ninguno** (límite A 7.650,23; límite B 7.650,22). BPA −10 %: 9,3 % / 9,7 %. Colchón de BPA del 10 % para mantener. Aviso M6 (elasticidad 0,96). Sin CORREGIR. Calidad ampliada 9 de 10 (falla P2, conversión en caja de 2025 por las existencias de cacao).
- **Regla 13: no cambia.** Movimientos: −13,9 % en sep (segundo recorte de guía), +17,5 % a 4-nov (molienda de cacao del sector, +6,3 % el 15-oct). Noticias: despido del consejero delegado (19-oct, −0,8 % al cierre), presión de Deka y Ethos sobre el consejo (4-nov), Deutsche Bank a Vender (16-nov), Jefferies (30-nov), UBS (4-dic), Bernstein a Infraponderar con 71.000 por nominativa (9-dic), Marco Peter a la dirección (4-dic), Tribunal Federal contra Aldi (dic). Ninguna colocación, ampliación ni hecho con fecha que pueda mover el precio más de un 5 % antes de las ventas del 19-ene.
- **Riesgo de IA**: bajo, neutral (bien físico de marca).
- **Sentimiento**: negativo y estable-empeorando; tema nuevo, el gobierno (consejo y presidente ejecutivo). Confianza baja (poco debate de particulares).
- **Controles**: 20 de 22 y 2 explicados (R² de la regresión 0,24; estabilidad de comparables 10,7x-13,3x). Word: cobertura 89,6 %, 28 gráficos, 46 páginas en el PDF.
- **`comprobar.mjs`**: 1 error, que no es de esta carpeta (C1 de CLASSYS, 214150: `objetivo12m-revisados.json` apunta a classys-2026-11-13 y hay classys-2026-12-11, de otro agente de la tanda); aviso C10 (`simbolos.json` apunta a la carpeta vieja de LISP, lindt-2026-10-14: lo cambia el coordinador). Ningún error ni aviso de lindt-2026-12-11.
- **Huecos**: consenso de 2028e y de EBITDA posterior al 16-oct (MarketScreener servía la página en caché); operaciones de directivos con fecha (registro suizo anónimo); calificaciones ESG; múltiplos de transacciones; ROIC de los comparables.
- **Qué ha cambiado frente al 14-oct**: consejero delegado despedido (interino hasta el 2T27), presión de inversores sobre el presidente ejecutivo, tres rebajas de analistas y BPA de consenso de 2027 −4,2 % en 90 días; cacao de 5.746 a 5.147 USD/t; precio de 7.840 a 8.140. Valor intrínseco de 7.840,62 a 7.650,23; ponderada v3 de 27,1 % a 21,2 %; v2 de 15,5 % a 10,6 %. La recomendación sigue en Mantener con convicción baja; ahora además el valor intrínseco queda por debajo del precio, y la compra solo vuelve por debajo de 7.650,23.

## Lecciones

- Lindt no publica ventas de nueve meses: entre el semestral (julio) y las ventas anuales (enero) solo hay comunicados ad hoc; comprobar el «Next publication» del último comunicado antes de buscar un trimestre.
- La API de notificaciones de SIX (`ser-ag.com/sheldon/significant_shareholders/v1/overview.json`) no filtra por emisor con `issuedBy`: hay que paginar por fecha y filtrar en local.
