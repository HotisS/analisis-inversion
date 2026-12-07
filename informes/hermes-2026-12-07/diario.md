# Diario · Hermès (RMS) · análisis value completo nuevo · corte 2026-12-07

- Commit de partida: `1edadc4` (rama main). Prompt y método sin cambios durante el análisis.
- Encargo: análisis value completo nuevo (no refresco) antes de decidir si vender la acción que se tiene. Puntos de partida: `hermes-2026-10-28` (Vender si la tienes, VI 928,27, filtro 1.092,08) y `hermes-2026-10-22`; cada dato se ha vuelto a comprobar con documentos descargados de nuevo.
- Sin subagentes en esta sesión (no había herramienta para lanzarlos): fases A-E hechas por el orquestador, con las notas A-E en `notas/` (base: notas del 28-oct copiadas en `notas/previo/` y actualizadas por `notas/actualizar-notas.mjs`).

## Tiempos (hora de Madrid)

- 20:36 inicio: lectura de CLAUDE.md, procedimiento, prompt entero, lecciones (núcleo y Francia), METODO-VIGENTE (§2, §4 reglas 1, 2, 6, 10-13, 16).
- 20:37 `cuentas.mjs --esef "Hermès"` y con el LEI: filings.xbrl.org no responde (timeout de conexión, tres intentos con Node y curl). Se copia `cuentas-xbrl.json` del 28-oct (ESEF 2019-2025; las cuentas no han cambiado) y se comprueba de nuevo contra el URD 2025 (págs. 364-367) y el comunicado del 1S26, descargados hoy: cifras idénticas.
- 20:38 `movimiento.mjs RMS.PA` y `bolsa.mjs` (CAC.PA, GLUX.PA) hasta el 7-dic: cierre 1.268,50 EUR (mismo precio que el 27-oct por casualidad; −2,5 % en la sesión).
- 20:40-20:48 documentos y noticias: comunicados del 3T26 y del 1S26 (MFN), acciones y derechos de voto a 31-oct (autocartera 966.430), BDIF (H51 30.000 acciones a 1.321,01 el 28-oct fuera de mercado; donaciones de Momméja y du Halgouët), Yahoo quoteSummary (consenso y comparables), MarketScreener (30-nov), Bund (Bundesbank, 3,29 %), BCE, ERP de Damodaran (dic-2026: 4,62 %), betas sectoriales de Damodaran (Apparel Europa 0,78), Bain-Altagamma (18-nov), contribución fiscal francesa 2027 (Légifiscal, Public Sénat), RBC/HSBC (2-dic), caída del 17-nov, foro de Boursorama y RSS de Seeking Alpha, alerta de la AFG sobre la junta de 2026.
- 20:49-20:52 notas A-E, supuestos, integración y cálculo; textos y resumen.
- 20:53 Word (`rellenar.mjs`, cobertura 91,4 %) y PDF con LibreOffice (57 páginas).
- 20:54 `precios.mjs RMS` + `apuntar-12m.mjs hermes-2026-12-07 --precios` (el primer intento tomó el 1.301 del 4-dic de `precios.json`; repetido tras `precios.mjs`), `robustez.mjs --actual`, `comprobar.mjs` (0 errores).
- 20:56 diario y cierre.

## Decisiones

- **Beta 1,00** (1,21 el 28-oct): media de la regresión ajustada semanal a 5 años frente al CAC 40 (1,22; mensual 1,56) y la beta sectorial de Damodaran (0,78 desapalancada y corregida por caja). Lección de `lecciones.md` («contrasta… tras una burbuja… di cuánto depende la recomendación de la beta»). **Es la decisión que cambia la señal**: con 1,22 el valor intrínseco es 949,90 EUR (Vender si la tienes); con 1,10, 1.028,60 (Vender); el umbral está en ≈ 1,04. Dicho en la síntesis, en riesgos y en la revisión a 12 meses.
- Terminal 2,75 % (2,9 %): el Bund baja al 3,29 % y el tope es la tasa libre menos medio punto.
- Impuestos 2027e del 32 % (28,5 % el 28-oct): el Senado repuso la contribución excepcional para 2027 (31,4 % del impuesto en el proyecto). Efecto mecánico: baja el BPA de 2027e y sube el PER de hoy (25,3 → 26,5x), lo que sube la rentabilidad a 12 meses unos 5 puntos. Se deja por coherencia con la regla (PER actual = precio ÷ BPA propio del año siguiente) y se dice en el texto.
- 2026e +3,4 % (3,0 %): el 3T26 ya trae divisas a favor (+5,5 % publicado frente a +4 % constante).
- Comparables: 8 (entra Ferrari, el hueco del 28-oct), todos de Yahoo del 7-dic en la misma base; EBITDA NTM estimado con el margen LTM. EssilorLuxottica y Burberry fuera por negocio.
- Noticia descartada: «Hermès entra en el Euro Stoxx 50 en diciembre» (ad-hoc-news, 13-nov): Hermès está en el índice desde dic-2021 y la consulta de STOXX de oct-2026 no la menciona; no se cita.
- Posición corta: el repositorio de datos de la AMF no respondió el 7-dic; se mantiene la lectura del 21-oct (ninguna posición publicada).

## Resultado

- Revisión a 12 meses (apuntada): v2 (selector: desrateada, 1,81 frente a 1,8, en el filo) **18,8 % ponderada / 14,7 % base → Mantener**; v3 al lado 31,0 % / 26,3 %. BPA 2028e 47,21 / 54,24 / 58,60; objetivo ponderado 1.489,66 EUR.
- Valor intrínseco 1.107,56 EUR (−12,7 %); DCF 1.115,48 (WACC 8,67 %); con la prima del mercado 1.296,47.
- Robustez `--actual` (1.268,50, 7-dic): SÓLIDA; Si la tienes: **Mantener**; compra robusta: no. `limite_mantener_cot` 1.303,01 EUR; banda Vender 1.675,18 EUR; colchón de BPA para mantener 8 % (BPA −10 %: 7,1 / 3,4, no pasaría). Sin CORREGIR.
- Controles: 20 de 21 correctos y 1 explicado (comparables frágiles al quitar uno).
- Qué cambia frente al 28-oct: Vender → Mantener si la tienes, por la tasa de descuento (beta y Bund) y por el impuesto de 2027e; ningún hecho nuevo del negocio.
