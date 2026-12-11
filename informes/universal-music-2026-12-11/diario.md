# Diario · Universal Music Group (UMG) · 11-dic-2026

- Commit de partida: a8016b2 («Rehacer 20 prioritarios, tanda 3: Lotes, Chemed, Royal Unibrew, Hershey y Graco (11-dic)»). Checkout compartido (tanda «rehacer 20 prioritarios»): sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock`, lo que escriben `apuntar-12m.mjs universal-music-2026-12-11 --precios` (`objetivo12m-revisados.json`) y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin subagentes; sin conector de IBKR.
- Motivo: calidad completa a −14,8 % de su límite B del informe del 15-oct (14,70 EUR; A 14,01; cotiza 17,25) y resultados del 3T26 (29-oct, confirmados en el comunicado oficial) sin recoger en un informe completo.
- Horas (Madrid): inicio 12:44; documentos, mercado, consenso y noticias 12:44-12:55; notas A-E, supuestos y textos 12:55-13:02; cálculo, robustez, Word y PDF 13:02-13:05; revisión a 12 m, `comprobar` y diario 13:05-13:08.
- Método: como en TUI (11-dic): `construir-notas.mjs` del 15-oct con los datos que cambian editados (fuentes, LTM, trimestres, consenso, comparables, identificación, sentimiento), `textos-dic26.mjs` (parte de `textos.mjs` del 15-oct y sustituye lo que cambia), `resumen.mjs` nuevo, `supuestos.mjs` y `propio.mjs` actualizados.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| 3T26 (ventas, EBITDA y EBITDA ajustado por segmento, Downtown, conciliación) | Comunicado oficial «Q3 2026 Press Release» (PDF de la web de inversores) | 2026-10-29 |
| 2T26 completo (beneficio neto, BPA, deuda neta, flujo libre) y 4T25 | Comunicados oficiales (Cision, PR Newswire) | 2026-07-30 y 2026-03-05 |
| Cuentas 2020-2025 | `cuentas.mjs --esef 724500GJBUL3D9TW9Y18` (filings.xbrl.org dio 429 y cortes de conexión; al tercer intento, OK) | ejercicios 2020-2025 |
| Conferencia del 3T | Music Business Worldwide (3-nov) y transcripción de Investing (1-nov) | 2026-10-29 |
| Noticias desde el 15-oct | Bloomberg (exclusión de bolsa, 27-oct), Variety (despidos, 14-oct), Vevo (8-dic), Temasek (RSS de Seeking Alpha, 11-dic), AFM (sin notificaciones nuevas de Bolloré, Vivendi ni Tencent) | 2026-10-14 a 2026-12-11 |
| Precio, beta, rentabilidades, cierres de ejercicio | `bolsa.mjs --accion UMG.AS --indice ^AEX --sector EXV1.DE --corte 2026-12-11` | 2026-12-10 (cierre 17,25) |
| Movimiento (regla 13) | `movimiento.mjs UMG.AS` (sin avisos P1-P5) | 2026-12-11 (intradía 17,30) |
| Consenso y comparables | Yahoo quoteSummary (`notas/comps.mjs`), MarketScreener (finanzas y calendario) | 2026-12-10 |
| Tipos de cambio | BCE | 2026-12-10 |
| Bund a 10 años | Bundesbank BBSIS | 2026-12-10 (3,24 %) |
| Prima implícita | Damodaran ERPbymonth | dic-2026 (4,62 %) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-umg-1211`) | 2026-12-11 |
| Objetivo a 12 m | `apuntar-12m.mjs universal-music-2026-12-11 --precios` (con flock) | precio 17,25 (2026-12-10) |
| Robustez | `robustez.mjs informes/universal-music-2026-12-11 --actual` (con flock) | precio 17,25 (2026-12-10) |

## Decisiones

- **Precio**: cierre del 10-dic (17,25 €); la sesión del 11-dic no había cerrado.
- **Cuentas**: el XBRL descargado hoy coincide con la serie del 15-oct en cuenta, balance y flujos (única diferencia: pagos de arrendamientos de 2021, 86 frente a 70 en el XBRL; se deja la del comunicado, impacto nulo).
- **Corrección del informe anterior**: el LTM a junio de 2026 llevaba un beneficio neto de 1.888 M y un BPA de 1,02 €; los publicados son 323 M y 0,18 € (1S26: 222 M y 0,12 € por la revalorización de Spotify). No afecta al DCF ni al objetivo (BPA ajustado). Por eso el PER de los últimos 12 meses del cuadro histórico sale a 95,8x.
- **Últimos 12 meses y puente a 30-jun-2026**: el 3T26 solo publica ventas y EBITDA (sin cuenta, balance ni flujos). Puente: deuda neta 4.131 M, arrendamientos 570, participadas 3.211 (Spotify ≈ 2.070 M: 5,44 M de acciones a 635,77 USD con un 35 % de descuento por reparto con artistas e impuestos, estimación; resto 1.140 M a valor contable), otros ajustes 696 (dividendo a cuenta pagado el 27-oct y recompras tras el 30-jun).
- **Trimestres**: pasan de semestres a trimestres (1T25-3T26), con el EBITDA ajustado de la empresa.
- **Supuestos**: 2026e +7,6 % y margen del 19,7 % (fijo; 9M con +7,7 % en euros y margen del 19,3 %). Resto igual. WACC 7,83 % (Bund 3,24 %, beta 1,0, prima 5,5 %, deuda 3,6 % y 15 %).
- **BPA de los casos 2028e sin cambios** (1,07 / 1,23 / 1,31): el 3T va en línea y el consenso no se ha movido. Historia y casos en BPA ajustado (`base_bpa: ajustado`).
- **Selector: pasa de la v2 a la v3** solo por el precio (mediana 25,9x = 1,66 × PER de hoy 15,5x; en octubre 1,9). v3 29,1 % / 24,9 % → Comprar; v2 de control 17,1 % / 13,6 % → Comprar.
- **Comparables**: rehechos con Yahoo del 10-dic (PER a 12 meses con los dos ejercicios ponderados por meses; Warner y Sony no cierran en diciembre). Mediana 15,4x.
- **Regla 13**: no cambia (rebote del 24 % con causa: Bloomberg y el 3T; sin colocaciones; resultados anuales ≈ 26-feb-2027, fecha estimada por MarketScreener).
- **Fuentes**: la lista F se ordena por id (`.sort`) porque `integrar` renumbera por orden de aparición y las citas de `propio` no se traducen; en octubre la 38 iba antes que la 37 (posible cruce de esas dos citas en el informe anterior).
- **Controles**: 19 de 19. `comprobar.mjs`: 1 error ajeno (C1 de ResMed, otra carpeta de la tanda) y aviso C10 (simbolos.json apunta a la carpeta vieja de UMG).
- Huecos: los 11 del informe anterior (complementarios) más cuenta completa del 3T y el valor de Spotify (estimación).

## Revisión a 12 meses

- 11-dic-2026: v3 21,75 € ponderado (+29,1 %) y base 21,03 € (+24,9 %) → Comprar; v2 17,1 % / 13,6 %. Robustez SÓLIDA, compra robusta sí, nivel A (límite A 17,37; B 18,26); filtro de mantener 20,24; colchón de BPA 11 %. Detalle en `revision-12m-2026-12-11.md`.

## Lecciones

- `integrar.mjs` renumera las fuentes por orden de aparición en la lista: si los ids de `F` no van ordenados, las citas planas de `propio` quedan cruzadas sin aviso (aquí salió «No existen: 49»). Ordenar `F` por id.
- UMG publica el 1T y el 3T solo hasta el EBITDA: los últimos 12 meses y el puente se quedan en el semestre anterior.
