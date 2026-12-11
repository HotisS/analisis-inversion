# Diario · Viscofan, S.A. (VIS.MC) · 11-dic-2026

- Commit de partida: `3eff4c2` («Escáner 11-dic: revisiones de resultados»). Tanda «rehacer 20 prioritarios» en checkout compartido: sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs viscofan-2026-12-11 --precios` y `robustez.mjs --actual`. No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`.
- Motivo: en cartera y a −0,3 % de su límite B (52,76 €; A 50,47 €) del informe del 23-oct, con calidad completa. Recoge el 3T26, el dividendo flexible de diciembre y las noticias desde el 23-oct. Informe anterior: `informes/viscofan-2026-10-23/`.
- Sin subagentes: fases A-E propias. Método: notas A-E del 23-oct copiadas en `notas/previo/` y `notas/actualizacion-dic26.mjs` escribe las nuevas con todo lo que cambia; `comps.mjs` rehace los comparables; `propio.mjs` (del 23-oct, con fecha y v2 al día) y `textos.mjs` reescrito.
- Horas (Madrid): inicio 11:23; bolsa, movimiento y ESEF 11:23-11:25; web de Viscofan, dividendo flexible, CNMV (Haiaos, recompras), consenso, comparables, Bund y Damodaran 11:25-11:31; notas, cálculo, textos, Word y PDF 11:31-11:38; revisión 12 m, `apuntar-12m`, `robustez --actual` y `comprobar` 11:38-11:39.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Precio, rango, volumen, rentabilidades, beta | `bolsa.mjs --accion VIS.MC --indice ^IBEX --sector EXH3.DE --corte 2026-12-11` | cierre 10-dic-2026 (52,90 €; la sesión del 11-dic sin cerrar) |
| Movimiento (regla 13) | `movimiento.mjs VIS.MC` | 11-dic-2026, sesión en curso (53,00) |
| Cuentas 2019-2025 | `cuentas.mjs --esef "Viscofan"`: cuenta idéntica a la nota A del 23-oct; balance con diferencias de definición (clientes, proveedores e inmovilizado: A usa las notas de la memoria) | 2025 |
| 3T26 | Nota de resultados de 9M26 (descargada de nuevo; cifras iguales a las del 23-oct: 965,4 M, 207,7 M, 111,8 M, deuda bancaria neta 266,6 M) | 2026-10-22 |
| Dividendo flexible | Calendario (22-oct), documento informativo (12-nov) y complemento (20-nov) de la web de Viscofan; resultado de junio en Bolsamanía | 2026-11-20 |
| Haiaos | CNMV: información privilegiada 3405 (5-nov) y OIR 43716 (18-nov) | 2026-11-18 |
| Recompra | CNMV OIR 43876 (23-27-nov) y foro (9-11-nov) | 2026-11-30 |
| Consenso | MarketScreener (11-dic) y Yahoo quoteSummary (11-dic) | 2026-12-11 |
| Comparables | Yahoo quoteSummary de 8 empresas, rehechos (no llevados al precio) + BCE | 2026-12-10/11 |
| Bund a 10 años | Bundesbank BBSIS | 2026-12-10 (3,24 %) |
| Prima implícita | Damodaran ERPbymonth | dic-2026 (4,62 %) |
| Sentimiento | Rankia, páginas 133-134 | 23-oct a 26-nov-2026 |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-vis1211`) | 2026-12-11 |
| Objetivo a 12 m y robustez | `apuntar-12m.mjs viscofan-2026-12-11 --precios` y `robustez.mjs … --actual` (con flock) | precio de `precios.json`: 2026-12-10 (52,90) |

## Decisiones

- **Web de Viscofan**: sigue sin enviar el certificado intermedio (Sectigo Public Server Authentication CA DV R36). Se descargó el intermedio de su URL AIA (crt.sectigo.com) y se usó un archivo de CA = paquete del proxy + intermedio (`curl --cacert`), sin desactivar la verificación. La CNMV responde a `curl` con un User-Agent de navegador en las páginas de cada comunicación (`Resultado-OIR?nreg=`, `Resultado-IP?nreg=`) y en `verdocumento`, no en los listados por emisor.
- **Dividendo flexible**: 1,434 € por acción o una acción nueva por 38 derechos (máximo 1.210.526); ex 25-nov; efectivo el 21-dic; acciones nuevas el 23-dic; se amortiza la misma cantidad de autocartera (capital fijo en 46,0 M). El resultado de la elección no estaba publicado: se supone el 70 % en acciones, como en junio. Acciones en circulación tras la ejecución: 45,8 M (44,97 M de Yahoo + ≈ 0,83 M). Puente: −36,7 M de caja que sale tras el 30-sep (19,3 M de efectivo del dividendo + 17,4 M de recompras del 4T). El precio ya es ex-dividendo: el puente lo tenía que restar.
- **Haiaos**: firmado; cierre en el 1T27 si se llega al 80 %. Entra en el DCF (+3,3 puntos de crecimiento en 2027 y +1,1 en 2028; +0,2/+0,3 puntos de margen) y en el puente (133 M, valor empresa del 100 %, incluido el 15 % a tres años). Aporta ≈ 0,14 € al BPA base de 2028 (3,89 € → 4,03 €).
- **Base de BPA**: publicado en historia y escenarios (`base_bpa: publicado`).
- **Historia del PER**: la del 23-oct (mediana 17,3x, mínimo 15,6x, media larga 18,4x); PER actual 14,4x (52,90 / 3,67). v2 de control: actual 14,7x (52,90 / 3,59 LTM).
- **WACC 7,25 %**: Bund 3,24 %, beta 0,66, prima 5,5 % + 1 %, deuda al 4,1 % y 13 %.
- **Comparables rehechos con Yahoo** (lección del 9-nov: no llevarlos al precio): mediana PER NTM 13,4x (14,8x en octubre) y EV/EBITDA NTM 9,2x.
- **Convicción Media**, la sugerida por el motor (el 23-oct se bajó a Baja por fragilidad; hoy la robustez es SÓLIDA).
- **Regla 13: no cambia.** La caída del mes (−5,2 %) es la mitad dividendo; P4 (mínimo de 52 semanas) explicado.
- `riesgos.ia` añadido (faltaba en el informe del 23-oct). Citas solo con letra (`[A]`, `[D]`) del informe anterior sustituidas por citas numeradas.
- Controles: 21 de 22 y 1 explicado (tipo impositivo de 2025). `comprobar.mjs`: ningún ERROR de esta carpeta (el C1 es de Repsol, de otro agente); AVISO C10: `simbolos.json` apunta aún a `viscofan-2026-10-23` (lo cambia el coordinador).

## Resultado

- v3 23,0 % / base 24,7 % → Comprar; v2 16,4 % / 14,0 %; BPA −10 % 11,1 % / 12,6 %. Objetivo ponderado 62,77 €; base 63,67 €. Valor intrínseco 60,94 € (+15,2 %); DCF 66,01 €.
- Robustez SÓLIDA; Si la tienes: Mantener; ¿Compra robusta?: no (B1). Nivel hoy: B (A ≤ 51,13; B ≤ 53,45). Filtro de mantener 59,13 €; banda Vender de la regla > 72,29 €.
- Línea de la revisión a 12 meses: Viscofan: Comprar 18,3 % (54,30, 22-oct) → Comprar 23,0 % (52,90, 10-dic).
- Huecos: resultado de la elección del dividendo de diciembre, operaciones de directivos y posiciones cortas a diciembre (registro de la CNMV), transcripción de la conferencia del 3T26, resultado por división (núcleo; empresa monosegmento).
