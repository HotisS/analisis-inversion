# Diario · ResMed Inc. (RMD) · 11-dic-2026

- Commit de partida: a8016b2 («Rehacer 20 prioritarios, tanda 3: Lotes, Chemed, Royal Unibrew, Hershey y Graco (11-dic)»). Checkout compartido: sin `git pull`, `commit`, `push`, `checkout`, `stash`, `reset` ni `clean`. Solo se escribió en esta carpeta y, con `flock /tmp/repo.lock`, en lo que escriben `apuntar-12m.mjs informes/resmed-2026-12-11 --precios` (`verticales/empresa/objetivo12m-revisados.json`) y `robustez.mjs informes/resmed-2026-12-11 --actual` (solo imprime). No se ejecutaron `precios.mjs`, `seguimiento.mjs`, `cobertura.mjs` ni `npm run plantillas`; no se tocaron `cola.md`, `MEMORIA.md`, `METODO-VIGENTE.md`, `lecciones*.md`, `simbolos.json` ni `seguimiento.xlsx`. Sin conector de IBKR.
- Motivo: calidad completa a −14,7 % de su límite A (197,29 USD con la acción a 231,33) y resultados del 1T FY2027 (29-oct-2026) sin revisar en un informe completo. Informe anterior: `informes/resmed-2026-10-14/`.
- Horas (Madrid): inicio 12:44; cuentas, bolsa, documentos de la SEC, transcripción y consenso 12:44-12:58 (aprox.); notas A-E, supuestos y propio hasta 13:00; textos, cálculo, Word y PDF 13:00-13:07; `apuntar-12m`, `robustez --actual` y `comprobar` 13:07-13:08; diario 13:08.
- Sin subagentes: fases A-E propias. Método: `construir-notas.mjs` del 14-oct (con los periodos «FY2026» del XBRL normalizados a «2026») + `actualizacion-dic26.mjs` (1T27, LTM a sep-26, balance y puente a 30-sep, deuda, recompras y ASR, venta de MatrixCare, guía, KPI, Philips, Foundayo, junta del 18-nov, Form 4, consenso, comparables, bolsa, sentimiento) + `supuestos.mjs`, `propio.mjs` y `textos.mjs` reescritos. Se volvieron a comprobar contra el 10-K, el 10-Q y la nota del 1T27 los datos del informe anterior que siguen en este.

## Pasos y fecha de los datos

| Paso | Herramienta o fuente | Fecha del dato |
|---|---|---|
| Cuentas FY2019-FY2026 | `NODE_USE_ENV_PROXY=1 node herramientas/cuentas.mjs --sec RMD` (XBRL de la SEC) | 30-jun-2026 |
| 1T27 y LTM a sep-26 | Form 10-Q (30-sep-2026) y nota de resultados (8-K del 29-oct) | 2026-10-29 / 10-Q de nov-2026 |
| Conferencia del 1T27 | Transcripción (Webull) | 2026-10-29 |
| Junta, consejo, voto de remuneración | 8-K del 18-nov-2026; Form 4 en EDGAR | 2026-11-18 a 2026-12-01 |
| Precio, beta, rentabilidades, máximos/mínimos | `bolsa.mjs --accion RMD --indice ^GSPC --sector IHI --corte 2026-12-11 --cierre-mes 6` | 2026-12-10 (cierre 231,33) |
| Consenso de BPA y objetivos | Nasdaq/Zacks (`api.nasdaq.com/api/analyst/RMD/earnings-forecast` y `/targetprice`) | 2026-12-10 |
| Comparables (PER NTM) | Nasdaq/Zacks: PHG, INSP, SYK, MDT, BDX (INGN con pérdidas); EV/EBITDA del 14-oct llevado a la capitalización del 10-dic | 2026-12-10 |
| Philips y competencia | Medical Device Network (3T de Philips, provisión con el DoJ) | 2026-11-04 |
| Tipos de cambio | BCE | 2026-12-10 (USD 1,0855) |
| Bono de EE. UU. a 10 años | Tesoro | 2026-12-10 (4,93 %) |
| Prima de mercado | Damodaran ERP de diciembre | 2026-12 (4,62 %) |
| Integración, cálculo, Word, PDF | `integrar.mjs`, `calcular-empresa.mjs`, `rellenar.mjs`, LibreOffice (`/tmp/lo-resmed-1211`) | 2026-12-11 |
| Objetivo a 12 m | `apuntar-12m.mjs informes/resmed-2026-12-11 --precios` (con flock) | precio de `precios.json`: 2026-12-10 (231,33) |
| Robustez | `robustez.mjs informes/resmed-2026-12-11 --actual` (con flock) | 2026-12-10 (231,33) |

## Decisiones

- **Yahoo con 401** (límite de peticiones en la tanda paralela; la página de análisis servida era del 23-oct): consenso y PER de comparables con Nasdaq/Zacks. Sin consenso de ingresos ni EBITDA posterior al 1T27 (hueco; ingresos de FY2027 = punto medio de la guía) y EV/EBITDA NTM «n.d.» en la portada.
- **Fisher & Paykel fuera de los comparables** (Zacks no cubre FPH.NZ y Yahoo no respondía); hueco declarado.
- **Puente a 30-sep-2026**: deuda 409,6, caja 1.010,7 y +93 M de otros ajustes (dividendo de 0,66 USD declarado el 29-oct y pagadero el 17-dic). Arrendamientos operativos fuera (US GAAP).
- **WACC 8,97 %** (antes 9,37 %): tasa libre 4,93 % (antes 5,24 %), beta ajustada 0,83 (0,85), prima 5,0 %, deuda 4,6 % al 2 %.
- **Supuestos sin cambios de fondo** frente al 14-oct (FY2027 +2,6 % y margen EBITDA 38,7 %; 39,5 % desde FY2030): el 1T27 batió pero la guía no cambió. Resultado financiero +20 M (antes +10).
- **Historia del PER adelantada con BPA ajustado** (`base_bpa: ajustado`); FY2026 = 194,88 / 11,68 = 16,7x. Selector: decide v3 ×1,1.
- **Regla 13**: no cambia. La caída del 9,1 % del 30-oct ya está en el precio y se explica por la guía sin cambios, el aviso de margen del 2T y un mal día del sector (S&P −1,8 %, Stryker −6,4 %); no hay hechos nuevos desde el 14-oct que muevan el precio más de un 5 %; próximos resultados hacia el 27-ene-2027 (sin confirmar).
- **Riesgo de la IA**: bajo; solo toca el software de gestión (≈ 10 % de las ventas tras vender MatrixCare).

## Resultados

- Precio 231,33 USD (10-dic). Mantener, convicción media. Valor intrínseco 209,42 (−9,5 %); DCF 214,26 (WACC 8,97 %); con la prima del mercado 219,48.
- 12 m v3: 279,87 USD, ponderada +22,0 % (apuntar-12m: 22,1 %) y base +19,0 %. v2: 13,3 % / 8,7 %. BPA −10 %: 10,0 % / 7,2 %.
- Robustez: SÓLIDA. Si la tienes: Mantener. ¿Compra robusta?: no. Nivel hoy: ninguno; límite A 209,42 y B 209,42. Filtro de mantener (precio de venta): 246,38. Banda Vender de la regla: 313,70.
- Controles: 19 de 19. `comprobar.mjs`: 0 errores; avisos C10 (`simbolos.json` apunta a la carpeta vieja de RMD, entre otras), C2, C15 y C16 ajenos a esta carpeta.
- Word «ResMed - 2026-12-11.docx» y PDF «ResMed - 2026-12-11.pdf» (45 páginas; revisadas las páginas 1-3).

## Para el coordinador y lecciones posibles

- `simbolos.json`: RMD debe apuntar a `resmed-2026-12-11`.
- Lección candidata: con varias tandas en paralelo, Yahoo quoteSummary devuelve 401 por límite de peticiones; Nasdaq/Zacks (`api.nasdaq.com/api/analyst/<T>/earnings-forecast`, `/targetprice`, `/ratings`) sirve para BPA de consenso y objetivos de EE. UU., pero no da ingresos, EBITDA ni valor empresa, ni cubre cotizadas fuera de EE. UU.
- Lección candidata: `cuentas.mjs --sec` etiqueta ahora los periodos como «FY2026»; los `construir-notas.mjs` copiados que filtran por año necesitan normalizarlos.
