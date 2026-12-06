# Backtest del selector de método · 2026-12-06

Generado con `node herramientas/backtest-selector.mjs`. Reglas y criterio fijados antes en `selector-preregistro-2026-10-14.md`. 350 empresas, 375 cierres (189 de diseño y 186 de validación, por empresas alternas; 308 con horizonte 2022-2025). Pesos 25/50/25. BPA futuro real (el error es solo del múltiplo). Cierres con BPA atípico en la historia: 30.

### Validación (decide) (186 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -6,2 % | 18,2 % | -1,2 % | 17,7 % | 69 | 32,6 % | 9,1 % | 70 % | 9 % |
| Siempre v2 | -6,1 % | 18,6 % | -4,9 % | 19,9 % | 68 | 27,3 % | 8,6 % | 72 % | 7 % |
| Solo robustas | -11,0 % | 18,3 % | -6,3 % | 20,0 % | 55 | 31,3 % | 12,5 % | 69 % | 7 % |
| Selector | -7,0 % | 18,2 % | -3,1 % | 18,0 % | 64 | 33,5 % | 8,9 % | 72 % | 8 % |

### Diseño (189 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -6,8 % | 16,6 % | -0,8 % | 17,6 % | 75 | 32,2 % | 9,3 % | 65 % | 13 % |
| Siempre v2 | -6,1 % | 16,0 % | -5,6 % | 17,0 % | 82 | 28,0 % | 8,6 % | 65 % | 11 % |
| Solo robustas | -10,1 % | 16,8 % | -7,9 % | 17,0 % | 61 | 34,2 % | 9,6 % | 69 % | 11 % |
| Selector | -9,1 % | 16,6 % | -3,7 % | 18,2 % | 67 | 32,6 % | 10,3 % | 66 % | 12 % |

### Corte temporal: horizonte 2022-2025 (308 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -3,0 % | 17,2 % | 1,2 % | 17,5 % | 119 | 27,1 % | 6,5 % | 63 % | 13 % |
| Siempre v2 | -3,0 % | 16,2 % | -1,7 % | 18,3 % | 122 | 22,7 % | 6,9 % | 63 % | 11 % |
| Solo robustas | -7,0 % | 16,3 % | -4,2 % | 17,0 % | 95 | 27,1 % | 7,7 % | 64 % | 12 % |
| Selector | -4,6 % | 16,3 % | -0,4 % | 17,7 % | 108 | 28,3 % | 7,3 % | 64 % | 12 % |

### Todos (375 cierres)

| Estrategia | Sesgo pond. | Error pond. | Sesgo base | Error base | Comprar | Rent. real Comprar | Rent. real resto | Comprar ≥ 15 % | Comprar < −10 % |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Siempre v3 ×1,1 | -6,2 % | 17,6 % | -1,1 % | 17,7 % | 144 | 32,4 % | 9,2 % | 67 % | 11 % |
| Siempre v2 | -6,1 % | 17,0 % | -5,4 % | 18,7 % | 150 | 27,3 % | 8,6 % | 68 % | 9 % |
| Solo robustas | -10,8 % | 17,6 % | -7,6 % | 17,7 % | 116 | 33,0 % | 10,2 % | 69 % | 9 % |
| Selector | -8,4 % | 17,2 % | -3,6 % | 18,2 % | 131 | 33,4 % | 9,6 % | 69 % | 10 % |

### Qué regla del selector mandó y cómo le fue (validación)

| Regla que manda | Cierres | Error pond. selector | Error pond. v3 | Comprar selector (real mediana; < −10 %) | Comprar v3 (real mediana; < −10 %) |
|---|--:|--:|--:|--:|--:|
| atípico → historia corta → la más baja | 8 | 32,3 % | 30,5 % | 6 (10,6 %; 0 %) | 5 (8,2 %; 0 %) |
| atípico → v3 | 7 | 8,4 % | 10,2 % | 0 | 0 |
| desrateada → v2 | 4 | 26,3 % | 30,0 % | 2 (62,6 %; 0 %) | 2 (62,6 %; 0 %) |
| historia corta → la más baja | 64 | 16,3 % | 16,8 % | 21 (29,3 %; 10 %) | 27 (24,3 %; 11 %) |
| v3 | 103 | 20,5 % | 20,5 % | 35 (35,9 %; 9 %) | 35 (35,9 %; 9 %) |

### Lo mismo, todos los cierres

| Regla que manda | Cierres | Error pond. selector | Error pond. v3 | Comprar selector (real mediana; < −10 %) | Comprar v3 (real mediana; < −10 %) |
|---|--:|--:|--:|--:|--:|
| atípico → desrateada → v2 | 3 | 36,8 % | 40,9 % | 2 (19,3 %; 0 %) | 3 (27,2 %; 0 %) |
| atípico → historia corta → la más baja | 12 | 23,8 % | 22,8 % | 7 (13,1 %; 0 %) | 6 (10,6 %; 0 %) |
| atípico → v3 | 15 | 14,6 % | 15,8 % | 2 (17,4 %; 0 %) | 2 (17,4 %; 0 %) |
| desrateada → v2 | 13 | 27,6 % | 20,3 % | 9 (65,1 %; 0 %) | 10 (59,7 %; 10 %) |
| historia corta → la más baja | 123 | 16,4 % | 17,2 % | 45 (22,6 %; 16 %) | 57 (21,6 %; 16 %) |
| v3 | 209 | 17,8 % | 17,8 % | 66 (38,6 %; 9 %) | 66 (38,6 %; 9 %) |
