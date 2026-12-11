# Diario · The Hershey Company (HSY, NYSE) · 11-dic-2026

- Commit de partida: 7cc9cde. Sin `git pull`, commits ni push (lo hace el coordinador). Inicio 12:21 (hora de Madrid). Motivo: calidad completa a −9,6 % de su límite B y resultados del 3T26 (29-oct) sin recoger en un informe completo.
- Entorno: nube de Claude Code, sin subagentes. Notas A-E con `notas/construir-notas.mjs` (copiado del informe del 14-oct) + `notas/actualizacion-dic26.mjs` (parche con todo lo nuevo); parte del analista en `propio.mjs` + `supuestos.mjs` + `textos.mjs`. Temporales en /tmp.

## Datos y fechas

| Dato | Fuente | Fecha |
|---|---|---|
| Cuentas | `cuentas.mjs --sec HSY` (XBRL, 10-Q del 3T26) | 27-sep-2026 |
| Comunicado 3T26, 10-Q, 8-K de BUILT Brands (contrato de fusión y presentación), 8-K del CFO | EDGAR (`notas/docs/`) | 29-oct, 3-dic-2026 |
| Precio y bolsa | `bolsa.mjs` HSY / ^GSPC / XLP | cierre 10-dic-2026 (178,69 USD) |
| Insiders | `form4.mjs` desde 11-dic-2025 | hasta 9-dic-2026 |
| Consenso y objetivos | Yahoo quoteSummary + Benzinga | 11-dic-2026 |
| Comparables | Yahoo (`notas/comps.mjs`) | 11-dic-2026 |
| Cacao | Yahoo CC=F | 11-dic-2026 (5.261 USD/t) |
| Tasa libre / prima | Tesoro EE. UU. 10 años 4,93 % / Damodaran 4,62 % | 10-dic / dic-2026 |

## Decisiones

- **Base del BPA: ajustado** (sin derivados de cacao a valor razonable, reorganización ni compras), la de la guía y el consenso. 2026e incluye 0,25 USD de aranceles devueltos (fallo IEEPA) que no se repiten; el 2027e se construye sobre la base sin ellos.
- 2026e fijo con la guía del 29-oct: ventas ≈+5 %, BPA 8,58-8,74 → propio 8,69; margen EBITDA ajustado 25,1 %. 2027e 9,30 (dirección: doble dígito bajo sobre 8,44, posiblemente por debajo del marco del día del inversor; consenso 9,45, que bajó desde 9,87).
- **BUILT Brands** (firmada el 30-nov, 2.800 M en caja + hasta 400 M de earnout, cierre previsto en el 1T27): fuera del DCF y del puente (no cerrada), tratada como neutra en valor; +0,13 USD al BPA base de 2028e (estimación propia). EBITDA de BUILT sin publicar: hueco.
- Puente a 27-sep-2026: deuda 5.126,5 M (corto 436,0 + parte corriente 197,8 + largo 4.492,6; bono de 500 M devuelto en agosto), caja 676,7 M, pensiones 66 M. Arrendamientos operativos fuera (US GAAP).
- WACC 7,84 % (Tesoro 4,93 %, beta 0,65 de Damodaran por la beta de mercado de 0,03-0,35, prima 5,5 %, Kd 5,0 %, deuda 14 %); en octubre 8,05 %.
- Historia del PER adelantada con el BPA ajustado (2018-2025, fuera 2024): mediana 21,2x, mínimo 19,9x, media 21,5x; actual 19,2x.
- Regla 13: no cambia (BUILT ya anunciada y la cotización apenas se movió; ventas del fideicomiso continuas y pequeñas; resultados del 4T a principios de febrero).
- Recomendación del analista: Mantener, convicción media (sugerida por el motor; las dos reglas coinciden).

## Resultados

- DCF 181,06 (+1,3 %), valor terminal 70 %; escenarios 126,51 / 181,06 / 208,10; **valor intrínseco 179,29 (+0,3 %)**; DCF relativo (prima del mercado 4,62 %) 201,50. DCF inverso: crecimiento implícito 2,6 % (base 2,9 %). ROIC 15,8 % frente a WACC 7,84 %; sostenibilidad «Sí».
- Controles: 19 de 23 correctos y 4 explicados (tipo impositivo de 2024; BPA ajustado frente al publicado en 2022, 2024 y 2025).
- **12 meses (v3)**: ponderada +11,9 %, base +17,0 % → Mantener; v2 +14,0 % / +11,4 % → Mantener; selector sin marcas. Objetivo 194,21 USD (203,41 en el base); consenso 180,81. Detalle en `revision-12m-2026-12-11.md`. `apuntar-12m.mjs --precios`: «Comprar 15,1 % (precio 170,83) → Mantener 11,9 % (precio 178,69, 2026-12-10)».
- **Robustez** (`--actual`): SÓLIDA; Si la tienes: Mantener; compra robusta: no; nivel hoy ninguno; límites A 157,03 / B 164,17; filtro de mantener 181,75; colchón de BPA 2 % para mantener; pruebas de calidad 9 de 10 (falla margen EBIT estable). Aviso D4 (BPA ajustado frente al publicado, explicado). Con el BPA −10 %: 1,0 % / 5,7 %.
- Word `Hershey - 2026-12-11.docx` (28 gráficos, cobertura 89,2 %; tablas vacías de suma de partes y ESG) y PDF con LibreOffice.

## Lecciones

- Stock Analysis y MarketBeat daban páginas desfasadas para HSY; el consenso (BPA, revisiones a 90 días, objetivos y recomendaciones) sale completo de Yahoo quoteSummary y los cambios de objetivo de Benzinga.
- Los archivos estáticos de la web de relación con inversores (hershey.gcs-web.com) no se descargan desde la nube; el comunicado y el 10-Q de EDGAR bastan.
- Una compra firmada y sin cerrar (BUILT) no entra en el DCF ni en el puente; se refleja solo en el BPA del ejercicio objetivo y se explica en el texto.
- La beta de mercado de Hershey (0,03 mensual) no sirve para el WACC: usar la sectorial de Damodaran.

## Checkout compartido

Escrito solo dentro de `informes/hershey-2026-12-11/`; fuera, solo lo que escriben `apuntar-12m.mjs --precios` y `robustez.mjs --actual`, ambos con `flock /tmp/repo.lock`. No se ejecutaron precios.mjs, seguimiento.mjs, cobertura.mjs ni plantillas; no se tocaron cola.md, MEMORIA.md, METODO-VIGENTE.md, lecciones, simbolos.json ni seguimiento.xlsx. Sin IBKR ni órdenes.
