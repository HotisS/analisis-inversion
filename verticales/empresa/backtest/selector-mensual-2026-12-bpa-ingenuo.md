# Backtest del selector de método · 2026-12-06 · BPA ingenuo

Generado con `node herramientas/backtest-selector.mjs --bpa-ingenuo`. Reglas y criterio fijados antes en `selector-preregistro-2026-10-14.md`. 350 empresas, 373 cierres (188 de diseño y 185 de validación, por empresas alternas; 306 con horizonte 2022-2025). Pesos 25/50/25. BPA futuro ingenuo (crecimiento mediano anterior). Cierres con BPA atípico en la historia: 30.

### Validación (decide) (185 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -9,6 % | 21,9 % | -6,2 % | 19,4 % | 56 | 22,9 % | 14,7 % | 59 % | 13 % |
| Siempre v2 | -11,2 % | 21,7 % | -9,9 % | 20,5 % | 73 | 22,8 % | 13,7 % | 58 % | 18 % |
| Solo robustas | -15,1 % | 23,8 % | -12,4 % | 22,0 % | 50 | 22,9 % | 14,9 % | 58 % | 12 % |
| Selector | -10,8 % | 21,9 % | -6,9 % | 20,5 % | 53 | 21,6 % | 14,8 % | 58 % | 13 % |

### Diseño (188 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -5,0 % | 18,8 % | -1,9 % | 17,7 % | 71 | 19,7 % | 13,1 % | 56 % | 20 % |
| Siempre v2 | -5,1 % | 18,8 % | -4,4 % | 18,9 % | 101 | 17,1 % | 14,1 % | 51 % | 17 % |
| Solo robustas | -9,9 % | 19,4 % | -8,2 % | 18,4 % | 67 | 17,9 % | 13,6 % | 54 % | 21 % |
| Selector | -7,2 % | 19,9 % | -6,2 % | 18,1 % | 67 | 17,9 % | 13,6 % | 54 % | 21 % |

### Corte temporal: horizonte 2022-2025 (306 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -3,3 % | 18,5 % | 2,0 % | 17,5 % | 119 | 19,7 % | 9,1 % | 56 % | 18 % |
| Siempre v2 | -2,1 % | 19,6 % | -2,1 % | 18,3 % | 156 | 17,2 % | 9,3 % | 52 % | 19 % |
| Solo robustas | -5,1 % | 19,6 % | -3,9 % | 18,2 % | 110 | 19,0 % | 10,0 % | 55 % | 18 % |
| Selector | -4,1 % | 19,5 % | -0,3 % | 17,7 % | 113 | 18,8 % | 10,0 % | 55 % | 19 % |

### Todos (373 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -6,9 % | 20,2 % | -4,0 % | 18,4 % | 127 | 21,4 % | 13,6 % | 57 % | 17 % |
| Siempre v2 | -7,3 % | 20,4 % | -7,5 % | 19,2 % | 174 | 19,0 % | 13,9 % | 54 % | 17 % |
| Solo robustas | -12,4 % | 21,5 % | -9,3 % | 19,2 % | 117 | 19,7 % | 14,2 % | 56 % | 17 % |
| Selector | -9,1 % | 20,9 % | -6,7 % | 18,8 % | 120 | 19,4 % | 14,1 % | 56 % | 18 % |

### Qué regla del selector mandó y cómo le fue (validación)

| Regla que manda | Cierres | Error pond. selector | Error pond. v3 | Comprar selector (real mediana; < −10 %) | Comprar v3 (real mediana; < −10 %) |
|---|--:|--:|--:|--:|--:|
| atípico → historia corta → la más baja | 8 | 33,2 % | 28,8 % | 0 | 0 |
| atípico → v3 | 7 | 20,5 % | 26,3 % | 1 (69,2 %; 0 %) | 1 (69,2 %; 0 %) |
| desrateada → v2 | 2 | 23,6 % | 28,7 % | 2 (44,4 %; 0 %) | 2 (44,4 %; 0 %) |
| historia corta → la más baja | 64 | 21,2 % | 20,1 % | 21 (16,7 %; 14 %) | 24 (18,2 %; 13 %) |
| v3 | 104 | 21,5 % | 21,5 % | 29 (31,3 %; 14 %) | 29 (31,3 %; 14 %) |

### Lo mismo, todos los cierres

| Regla que manda | Cierres | Error pond. selector | Error pond. v3 | Comprar selector (real mediana; < −10 %) | Comprar v3 (real mediana; < −10 %) |
|---|--:|--:|--:|--:|--:|
| atípico → desrateada → v2 | 1 | 3,4 % | 0,8 % | 1 (34,2 %; 0 %) | 1 (34,2 %; 0 %) |
| atípico → historia corta → la más baja | 14 | 31,0 % | 27,4 % | 1 (108,7 %; 0 %) | 1 (108,7 %; 0 %) |
| atípico → v3 | 15 | 20,5 % | 24,4 % | 3 (33,7 %; 0 %) | 3 (33,7 %; 0 %) |
| desrateada → v2 | 10 | 20,6 % | 13,5 % | 10 (50,4 %; 10 %) | 10 (50,4 %; 10 %) |
| historia corta → la más baja | 124 | 19,8 % | 18,8 % | 40 (13,5 %; 18 %) | 47 (16,7 %; 15 %) |
| v3 | 209 | 21,0 % | 21,0 % | 65 (19,1 %; 20 %) | 65 (19,1 %; 20 %) |
