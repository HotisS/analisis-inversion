# Lecciones por sector y caso contable (anexo de `lecciones.md`)

No se lee entero: busca con `grep -n -i` la palabra del caso (arrendamiento, anticipos, flotante, nube, escisión, doble clase, participadas, regulada, comisiones, minoritarios…).

## Arrendamientos, capex y circulante
- **NIIF 16 en distribución** (Inditex): sin las altas de derechos de uso en el capex, el DCF daba 54,48 EUR en vez de 42,80. Es la regla que más valor mueve en negocios con muchos locales.
- **Sistemas cedidos en arrendamiento** (Intuitive: 809 M USD traspasados de existencias a inmovilizado, fuera del capex): súmalos al capex o el DCF sube más de un 8 %.
- **Contratistas** (CAF, Indra, Technip Energies): el circulante incluye activos y pasivos por contrato (`balance.historico[].activos_contrato` y `pasivos_contrato`; sin ellos, CAF salía con 405 M de circulante frente a 87 M). El circulante se come caja al crecer: el motor avisa si el DCF proyecta mucha más caja que la histórica. Anticipos: déjalos en el circulante, proyecta que su peso baje y lleva a `otros_ajustes` solo la subida del semestre del puente; da aparte la «caja asociada a proyectos». Anticipos y préstamos públicos (Indra): decide con la regla del puente y di el efecto por acción.
- **Puente de junio con anticipos estacionales**: el primer año del DCF va con `fraccion` (~0,22 en octubre) y la caja del puente no ve julio-octubre; dilo si los anticipos se mueven mucho.
- **Licencias y amortizaciones grandes** (Almirall: ~130 M anuales fuera del EBITDA): EV/EBITDA sobrevalora frente al PER; usa EV/EBIT o EV/(EBITDA − capex). El motor avisa si se separan más de un 50 %.
- **Compradores en serie** (Constellation, DSV, Rentokil): el crecimiento comprado va en el DCF con su coste (capex = compras ≈ 1,3 veces las ventas compradas + capex propio + derechos de uso; la amortización de intangibles converge al capex). Va en `otros_pct`, pero el «crecimiento medio proyectado» lo incluye (DSV: 4,9 % frente a 3,2 % orgánico) y el DCF no resta el gasto en compras: dilo.
- **Margen que mejora** (CAF, Tomra): el control del capital nuevo salta por el margen, no por el crecimiento.

## Software, nube y nóminas
- **Pasivos de contrato en el circulante** (SAP): sin ellos salía un 14,2 % de las ventas en vez del −4,1 % y el DCF metía 8.000 M de caja falsa el primer año.
- **Comisiones activadas (NIIF 15)** (ATOSS +0,5 puntos de ventas; Paychex 1,4 %, ~2 USD por acción): su aumento no pasa por el EBITDA ni por el circulante; súmalo al capex. Comprueba si su amortización va en amortizaciones o en gastos de venta.
- **Facturación anual en enero y puente de junio-julio** (ATOSS, Salesforce): compara los pasivos de contrato del puente con los del cierre; la diferencia es caja estacional que se consume. Suma las variaciones de circulante del semestre y lleva a `otros_ajustes` la parte que revierte.
- **«Caja» frente a liquidez publicada** (ATOSS: depósitos y oro fuera de «efectivo»): la deuda neta histórica del motor sale menor; el puente sí debe incluirlos.
- **Fondos de clientes de nóminas** (Paychex, ADP): basta con poner en `caja` la caja corporativa; fondos y obligaciones quedan fuera del circulante. El neto en el puente es pequeño y se deja fuera.
- **Recompra acelerada pendiente** (Salesforce): acciones de portada menos las que faltan por entregar, o las de portada con el contrato a plazo como activo en el puente. Dilo en limitaciones.
- **Streaming** (Netflix): la amortización de contenidos queda dentro del margen y al capex va solo el exceso de pagos sobre amortización.

## Flotante y fondos de terceros
- **Vales de comida** (Pluxee, Edenred): con la visión operativa limpia también el balance histórico (caja propia y cuentas a cobrar sin el flotante); si no, el circulante salía en +72 % de las ventas y el ROIC en −33 %. Falta un campo de flotante en el motor.
- **Procesadores de pagos** (Adyen): caja propia = caja − pasivos con comerciantes + cobros pendientes. Los intereses del flotante mueven ~4 % del valor: decide si el DCF los recoge y ajústalo en `otros_ajustes`. El PER del consenso los incluye.
- **Juego con fondos de clientes** (Betsson; el usuario ya no quiere juego): saldos de jugadores fuera del circulante, como deuda en el puente.
- **Aseguradoras de salud** (UnitedHealth): caja libre = la «no regulada» del apartado Liquidity del 10-K/10-Q; si el EBITDA incluye el rendimiento de las inversiones reguladas, la caja del puente es solo esa. Los EV de Stock Analysis de los comparables restan la caja regulada: usa solo su PER. Reservas médicas y cobros anticipados, fuera del circulante comercial.

## Reguladas y participadas
- **Reguladas** (Enagás): `valoracion.rab` para EV/RAB; la retribución regulada se traduce a crecimiento y margen del DCF en un script propio. La RAB no siempre se publica a la fecha del balance: usa la del plan o la del regulador y dilo. Las operaciones del sector se publican como EV/RAB.
- **Participadas dentro del EBITDA** (Enagás, Redeia): `participadas_en_ebitda`; se valoran en el puente. **Fuera del EBIT** (Fanuc, sociedades chinas al 50 %): a valor contable se perdían ~148 JPY por acción; valóralas por múltiplo de beneficio.
- (11-dic, TUI) Con `participadas_en_ebitda`, el motor quita su resultado del beneficio pero deja lo invertido en ellas (y la reserva de coberturas) en el capital invertido: el ROIC sale bajo (TUI 13,0 % frente al 22 % publicado; ≈21 % sin participadas) y puede disparar un «Vender por calidad». Revisar a mano hasta que el motor lo corrija.
- **Participaciones con plusvalías latentes enormes** (Amazon en Anthropic y OpenAI): el puente las suma a valor contable; resta el impuesto latente en `otros_ajustes`. El ROIC del motor las mete en el capital invertido: explícalo.
- **Minoritarios rescatables** (CME en S&P DJI): a valor razonable fuera del pasivo; a mercado valen más. Decídelo explícitamente (~3 % del valor). Minoritarios de una filial cotizada (Diageo-United Spirits): a mercado.
- **Impuestos aplazados por traslados de propiedad intelectual** (Coloplast-Kerecis): asimilables a deuda en el puente.
- **Asociadas en el EBITDA de MarketScreener** (Diageo-Moët Hennessy); caja pendiente de una reestructuración que el DCF excluye, en `otros_ajustes`.

- **Híbridos (TSS) en utilities** (Veolia, Engie, Orange): el BPA «corriente» de la empresa no resta los cupones y el publicado sí; objetivo a 12 m e historia del PER con los cupones restados, y decir que el consenso va sin restarlos (≈5 %). Sostenibilidad en utilities: el capex del estado de flujos no basta, sumar arrendamientos y activos financieros operativos (Veolia 7,2 % → 10,3 % de ventas). Telecos con NIIF 16: capex terminal nunca por debajo de la amortización (Orange: +34 % de DCF por ese error).
- **Productores de renovables con rotación de activos** (Solaria, 8-nov-2026): cuenta por naturaleza sin aprovisionamientos y EBITDA mayor que la cifra de negocios por «otros ingresos» (activaciones de obra, penalizaciones y plusvalías por desconsolidar filiales a valor razonable, sin caja); el consenso mide «ingresos totales» con esas plusvalías dentro. Valorar en base ajustada sin plusvalías y decirlo (BPA −36 % frente a la calle). Capital ≈ 10 veces las ventas: el capex terminal tiene que ir muy por encima de la amortización (38 % frente a 23 %) o el control del capital nuevo salta (13,4 % frente a 7,2 %).
- **Distribución eléctrica** (Rexel): el BPA de pico de 2022 (inflación del cobre) hunde el PER mínimo de 5 años y da un bajista extremo; mirar la variante «sin doble castigo».

## Suma de partes
- Una parte por DCF o rNPV: `valor_metrica: "dcf"` o `ev_directo` con el valor ya calculado. El motor avisa de las partes sin valor.
- **Costes centrales sin asignar** (CSL, −2.143 M): una parte negativa al múltiplo medio; si no, sale inflada un 30-40 %.

## Escisiones y perímetro
- **Escisión reciente** (S&P Global y Mobility): el 8-K/A trae pro forma de tres años y balance pro forma; declara `cambios_perimetro`. El ROIC de los años con la escindida no es del todo comparable. Si el balance es del día anterior a la escisión, resta en el puente la deuda que se llevó.
- **Yahoo trata una escisión como un desdoblamiento** (SPGI, factor 1,057): multiplica los cierres anteriores por el factor para recuperar el precio real.
- **Menos de tres ejercicios cotizados**: el motor omite `multiplos_historicos`; regístralo sin buscar más.

## Gobierno y capital
- **Control familiar**: el voto lo decide el accionista de control; calcula el voto en contra sobre el capital libre presente (`voto_remuneracion_contra_libre_pct`) y marca `presidente_vinculado_control` si preside alguien de su entorno.
- **Doble clase** (Grifols, Puig A/B; On A + B/10): cuenta las B como equivalentes de A a su precio relativo y calcula siempre el voto libre en contra.
- **Presidente ejecutivo** (Vertiv): que presidente y primer ejecutivo sean dos personas no basta; `presidente_ejecutivo`.
- **Patrimonio negativo por recompras** (Verisk): ROE sin sentido y ROIC incremental sin calcular; si el ROIC sube por rotación y no por margen, dilo.
- **CRO con anticipos y recompras** (Medpace): capital invertido cerca de cero y ROIC en cientos por cien; usa los años con capital apreciable.

## Litigios y ajustes del puente
- **Litigios de compras con cumplimiento forzoso** (Verisk-AccuLynx): el coste es el sobreprecio esperado, no el precio de compra; va en `otros_ajustes`, explicado (movió la recomendación).
- **EBITDA ajustado que no excluye la remuneración en acciones** (Verisk): `base_ebitda: "NIIF"` vale si lo puntual va en `no_recurrentes_en_ebitda`, también en el LTM.
- **Base mixta de MarketScreener** (Coloplast: EBITDA antes de especiales, BPA después del deterioro): usa el BPA ajustado de Stock Analysis para el PER.
- **Plusvalías de valor razonable en gastos operativos** (Pro Medicus: 174,2 M, el 66 % del beneficio): `no_recurrentes_en_ebitda` y beneficio subyacente en el LTM; el BPA de MarketScreener las incluye.

## Sectores sueltos
- Aerolíneas con NIIF 16 (Aeroméxico): el capex del DCF incluye las altas de aviones en arrendamiento (sin ellas el DCF salía casi el doble); el EV/EBITDA no es comparable con las de EE. UU. (US GAAP). Con patrimonio negativo tras un Chapter 11 el ROIC de Yahoo no sirve: capital invertido = patrimonio + deuda + arrendamientos − caja.
- Salidas a bolsa de compras apalancadas (Medline): no son growth aunque tengan pocas cuentas públicas; con estructura «Up-C» las acciones diluidas incluyen la clase B. En salidas recientes, el fin del bloqueo con fecha es un hecho pendiente de la regla 13 (Fervo).
- **Semiconductores**: SEMI da 403.

## Casos de la 6ª hora (14-oct-2026)
- **Ticker cambiado** (Marsh McLennan MMC → MRSH el 14-ene-2026): `cuentas.mjs` y `form4.mjs` con el CIK; `simbolos.json` y `precios.mjs` con el ticker nuevo.
- **Clases de acciones** (Lindt LISN = 10 LISP; Epiroc A/B): precio, número de acciones y BPA en la misma unidad; dejar la equivalencia en `identificacion`.
- **Bolsas con cámara de compensación** (Euronext, Deutsche Börse, LSEG): el XBRL da como ingresos solo los de contratos con clientes (faltan los de tesorería) y la deuda a corto va aparte; corregir las dos cosas a mano. **Participadas cotizadas con minoritarios grandes** (Tradeweb en LSEG, ≈43 % económico): pedir el porcentaje económico en la nota A.
- **Compradores en serie** (Diploma, Halma, Roper): el BPA estatutario resta la amortización de lo comprado y queda ≈28 % por debajo del ajustado del consenso; vale, pero historia del PER y PER actual en la misma base. ROIC publicado (con fondo de comercio) es la cifra correcta para ellos; para una compra única y grande (Refinitiv en LSEG, Borsa Italiana en Euronext) el ROIC sin fondo de comercio dice más del negocio (pendiente de regla, `METODO-VIGENTE.md`).
- **Deuda asimilada fuera del XBRL** (factoring y confirming: Sartorius Stedim 307,8 M): pedirla en la nota A como dato del puente. **Deterioros grandes** (Symrise 2025: 299 M; BPA publicado 1,78 frente a 3,67 ajustado): el crecimiento del BPA parece del 36 % anual y es falso; usar el BPA normalizado en la historia y en el contraste de robustez.
- **Beneficio de pico en energía** (Marathon, TotalEnergies, Eni, Equinor, Galp, Cheniere; 15-oct-2026): el BPA de 2028 con la curva de futuros (Brent, TTF) y el PER histórico sin los años de pico ni de valle; en cotizadas en EUR que publican en USD, pasar los cierres de cada año a USD antes de la historia del PER. Generadoras y GNL con coberturas o contratos a mercado (Vistra, Cheniere): BPA ajustado propio, el GAAP no sirve.
- **Fallos de `cuentas.mjs` vistos el 15-oct-2026**: ejercicio de 52/53 semanas que cierra a primeros de enero sale con el año siguiente (Exelixis); con XBRL de la SEC, EBIT y EBITDA a null desde 2020 y deuda incompleta (Eaton, Vistra) y amortización de intangibles fuera del EBITDA (Halozyme); mezcla DKK y USD cuando cambia la moneda de presentación (Genmab); `--esef` con nombre corto trae otra empresa: usar el LEI (Eni BUCRF72VH5RBN7X3VL35); sin emisores alemanes en filings.xbrl.org (GEA: Excel de la empresa). Equinor: impuesto real 70-80 %, el motor lo limita al 40 % e infla el ROIC.
- **Mineras «en fase de exploración» según S-K 1300** (Uranium Energy, 24-oct-2026): sin reservas probadas llevan el desarrollo de pozos a gasto, así que el EBITDA, el coste por libra publicado y el ROIC no se comparan con los de un productor; con pérdidas no hay PER: objetivo a 12 meses con P/VC y la regla común a mano (métrica propia del caso), y contraste por valor empresa por libra de recurso frente a las compras recientes. El XBRL de UEC traía FY2019 con las cifras de FY2020 y una «deuda» que era restauración.

## Bancos (27-oct-2026: Itaú, BTG)
- El motor no tiene modelo de bancos: calidad = ROE recurrente − Ke (misma regla ≥ 4,5 y niveles); valor intrínseco por exceso de rentabilidad con P/VC justificado de contraste, en `valoracion-banco.md`. En el motor: deuda, caja y minoritarios a 0 (ROIC = ROE), capex = retención, amortización 0: el DCF queda en modelo de dividendos y cuadra con el exceso de rentabilidad (±2 %). La regla de 12 meses (BPA × PER) sí vale.
- Bolsas con cámara (B3): el fondo de comercio puede superar al capital invertido; el ROIC sin fondo de comercio no sirve y hay que decirlo.
- Filial con oferta de canje de la matriz (Santander Brasil, 27-oct-2026): el precio sigue al valor de canje (ratio × precio de la matriz × tipo de cambio) y la regla de 12 meses no da señal; calcularlo y decirlo. Antes de dar un ADR por deslistado, comprobarlo en EDGAR.
- Bancos multipaís (Banco Santander, 27-oct-2026): la prima país ponderada por beneficio decide la calidad; dar siempre RoTE − Ke con y sin ella. En banca europea la historia del PER de 2020-2024 (tipos negativos) deja la regla v3 sin señal fiable. santander.com bloquea descargas: los trimestrales completos están en los 6-K de EDGAR. Los XBRL del ESEF de un banco grande pesan 40-60 MB: no van a `notas/docs`.
- Alibaba (27-oct): en US GAAP el resultado de participadas (Ant Group) va después de impuestos: el control BAI − impuestos − minoritarios no cuadra y no es error. El BPA no GAAP por ADS es la base de la historia del PER y de los escenarios; el ejercicio objetivo de un cierre en marzo con corte en octubre es el que cierra más de 18 meses después (FY2029e).
- **Compra pagada con acciones de una filial** (Nemetschek-HCSS con Thoma Bravo): el minoritario sale del estado de cambios en el patrimonio (minoritarios más reservas por «acquisition of a subsidiary»); si la filial tributa por transparencia, el minoritario se resta antes de impuestos y el tipo del DCF baja.
- **Bolsas e infraestructuras de mercado que cobran impuestos por cuenta del Estado** (BSE, 18-nov): la caja propia excluye los depósitos de miembros y las «statutory remittances» (notas «Owned/Earmarked»); el informe del 20-oct las metía y daba ROIC 269 % en vez de 151 %.
