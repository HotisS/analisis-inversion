# Diario: Nemetschek SE (NEM, Xetra), corte 7-dic-2026

- **Commit de partida:** `1edadc4` (Equifax 7-dic). Procedimiento `/analiza-empresa` sin cambios de versión durante el análisis.
- **Encargo:** análisis value completo y nuevo antes de decidir si se venden las acciones para pagar otras compras (regla del usuario: no se vende sin análisis nuevo). Punto de partida: `informes/nemetschek-2026-11-23/` (no se ha tocado).
- **Sin subagentes:** esta sesión no puede lanzarlos; las fases A-E las hizo el orquestador, escribiendo igualmente las notas A-E.

## Horas (Madrid)

- 20:36 Inicio: lectura de CLAUDE.md, procedimiento, prompt, lecciones, Alemania y METODO-VIGENTE (reglas 12, 13, 16, §4.2). Carpeta nueva.
- 20:37 `cuentas.mjs --esef "Nemetschek"`: falla por tiempo de conexión a filings.xbrl.org (y la lección de Alemania ya dice que no tiene a los emisores alemanes). Cuentas de los informes anuales, comprobadas de nuevo.
- 20:38 `bolsa.mjs` (MDAX y DAX), `movimiento.mjs` y `movimiento-precio.mjs`: cierre del 7-dic, 54,60 EUR (sesión cerrada).
- 20:40-20:44 Noticias desde el 23-nov (prensa alemana, agregador del repositorio, registro de la BaFin), consenso de Yahoo, comparables del 7-dic, Bund (3,29 %), prima de Damodaran de diciembre (4,62 %), MarketScreener (25-nov), foros.
- 20:41 Descarga y comprobación del comunicado del 3T26, la presentación y el informe anual 2025: cuenta, balance de septiembre, flujos y guía cuadran con las notas del 23-nov.
- 20:46 Notas A-E escritas (A y B comprobadas sin cambios de cifras; C con la compra de Dobitsch; D con precio, consenso, comparables, WACC y prima nuevos; E leído de nuevo).
- 20:47 Supuestos: orgánico de 2027e de ≈ 10,5 % a ≈ 9,5 % (argumento de JPMorgan sobre Design y Media); BPA 2028e 2,09 / 2,63 / 2,92.
- 20:48 Integración y cálculo; robustez (precio viejo en `precios.json`: `precios.mjs NEM` y repetir).
- 20:49-20:50 Textos y síntesis reescritos con las cifras del motor; Word (cobertura 92,4 %, dos avisos de tablas vacías: suma de partes y ESG) y PDF con LibreOffice.
- 20:50 `apuntar-12m.mjs nemetschek-2026-12-07 --precios`, `robustez.mjs --actual` (sin CORREGIR), `comprobar.mjs` (el único ERROR es de Hermès, otra carpeta en paralelo; el aviso C10 de NEM se arregla apuntando `simbolos.json` a esta carpeta).
- 20:52 Revisión a 12 meses y diario.

## Decisiones

- **Precio:** cierre de Xetra del 7-dic-2026, 54,60 EUR (Yahoo; `regularMarketTime` 17:35 de Madrid).
- **Base de BPA:** publicado en casos e historia del PER (después de la amortización de compras y del minoritario de Thoma Bravo).
- **Comparables:** rehechos con Yahoo del 7-dic (EE. UU. en sesión); mediana PER 21,3x y EV/EBITDA NTM 20,2x.
- **ROIC tras HCSS (lección del 6-nov):** el motor usa balances anuales y da 19,2 % (2025); a mano, con el balance de septiembre y la fórmula del motor, ≈ 11,3 % para 2026 y ≈ 9,8 % para 2027 (≈ 3,1 y ≈ 1,6 puntos sobre el WACC del 8,21 %). Se avisa en rentabilidad, riesgos, KPI, catalizadores y síntesis: el filtro de mantener (≥ 4,5 puntos) se cumple hoy pero previsiblemente dejará de cumplirse con las cuentas de 2026 (≈ 18-mar-2027).
- **Próximos resultados:** sin fecha publicada; 18-mar-2027 como estimación (en 2026, 19-mar).
- **Recomendación:** Comprar por la regla (v2: 27,0 % / 26,0 %), convicción media (el motor sugiere alta).

## Revisión a 12 meses

- v2 (selector: desrateada, 1,92 × el PER de hoy): ponderada +27,0 % (26,9 % en `apuntar-12m`), base +26,0 %; v3 sin selector 39,7 % / 38,5 %. Objetivo ponderado 68,64 EUR; valor intrínseco 79,21 EUR.
- Robustez: SÓLIDA; si la tienes, Mantener; compra robusta no (BPA −10 %: 14,3 % / 13,5 %); nivel B. Límites A 54,31, B 56,78; filtro de mantener 63,00.
