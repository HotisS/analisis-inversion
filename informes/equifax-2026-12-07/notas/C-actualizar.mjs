// Subagente C: actualiza la nota C del 28-oct-2026 a la fecha de corte 2026-12-07.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const prev = JSON.parse(readFileSync(join(aqui, '../../equifax-2026-10-28/notas/C.json'), 'utf8'));
const n = structuredClone(prev);
const d = n.directivos, g = n.gobierno;

// --- Fuentes: se mantienen 1-37, se sustituye 38 y se añaden 39-42 ---
const F = n.fuentes;
const f = id => F.find(x => x.id === id);
f(23).titulo = 'Form 4 de consejeros y directivos de Equifax presentados entre el 7-dic-2025 y el 7-dic-2026 (56 formularios, 92 operaciones)';
f(23).fecha = '2026-12-07';
f(37).fecha = '2026-12-07';
F[F.findIndex(x => x.id === 38)] = { id: 38, titulo: 'Form 4 de Mark W. Begor: ejercicio de 37.792 opciones y venta del 23-oct-2026 (plan 10b5-1)', editor: 'Equifax Inc. / SEC EDGAR', tipo: 'Primaria', fecha: '2026-10-27', url: 'https://www.sec.gov/Archives/edgar/data/33185/000122520826008522/0001225208-26-008522.txt' };
F.push(
  { id: 39, titulo: 'Schedule 13G de Capital International Investors sobre Equifax (posición a 30-sep-2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-13', url: 'https://www.sec.gov/Archives/edgar/data/33185/000156223026000149/xslSCHEDULE_13G_X02/primary_doc.xml' },
  { id: 40, titulo: 'Form 144 de Jamil Farshchi (aviso de venta de 15.110 acciones el 9-nov-2026)', editor: 'SEC EDGAR', tipo: 'Primaria', fecha: '2026-11-09', url: 'https://www.sec.gov/Archives/edgar/data/33185/000195917326007845/xsl144X01/primary_doc.xml' },
  { id: 41, titulo: 'Form 10-Q del tercer trimestre de 2026 (procedimientos legales e Item 5, planes 10b5-1)', editor: 'Equifax Inc. / SEC EDGAR', tipo: 'Primaria', fecha: '2026-10-20', url: 'https://www.sec.gov/Archives/edgar/data/33185/000003318526000044/efx-20260930.htm' },
  { id: 42, titulo: 'Equifax, sala de prensa para inversores: comunicados posteriores al 20-oct-2026', editor: 'Equifax Inc.', tipo: 'Primaria', fecha: '2026-12-07', url: 'https://investor.equifax.com/news-events/press-releases' },
);

// --- Directivos ---
const eq = nombre => d.equipo.find(x => x.nombre === nombre);
eq('Mark W. Begor').trayectoria = 'Llegó en abril de 2018 desde Warburg Pincus, tras 35 años en General Electric al frente de GE Energy Management y GE Capital Real Estate [16]. Con él los ingresos pasaron de 3.400 M USD en 2018 a 6.100 M USD en 2025 (unos 9 % anuales), con 4.800 M USD en compras complementarias y la migración a la nube [14]. En marzo de 2026 tenía 90.660 acciones, 409.244 opciones ejercitables y más de 48 M USD en acciones diferidas hasta después de su salida [14]; desde entonces ha ejercitado y vendido 113.374 opciones [23].';
eq('John W. Gamble, Jr.').trayectoria = 'Director financiero desde mayo de 2014 y además director de operaciones desde febrero de 2021; antes fue director financiero de Lexmark de 2005 a 2014 [16]. Firma como director financiero los 10-Q del segundo y tercer trimestre de 2026 [22, 41]. Tiene 63 años y cobró 8,06 M USD en 2025 [14, 16].';

d.historial_guidance.find(x => x.anio === '2026').real = 'En curso: nueve meses con ingresos de 1.649, 1.700 y 1.693 M USD (5.042 M USD) y BPA ajustado de 1,86, 2,25 y 2,26 USD por trimestre (6,37 USD) [12, 13, 32]. La guía del 4T26 implica 1.605-1.635 M USD y 2,07-2,17 USD [32]. Sin comunicados de guía posteriores al 20-oct-2026 a la fecha de corte [42]';

d.comentario = 'La guía falló ingresos y BPA ajustado en 2022 y 2023 por subestimar la caída hipotecaria y se cumplió en 2024 y 2025 [7-11]. La de 2026 subió en abril por divisa, se estrechó en julio y en octubre recortó 59 M USD de ingresos en el punto medio frente a febrero por la hipoteca, con el BPA ajustado en 8,50 USD [11-13, 32]. La cúpula es estable (consejero delegado desde 2018, director financiero desde 2014) y no hay 8-K de nombramientos o salidas en los doce meses hasta el 7-dic-2026 [37, 42]; la segunda línea rotó en 2024-2025 [16, 17, 19, 20]. La sucesión es el punto débil: Begor tiene 67 años, su contrato no tiene fecha de fin desde 2024 y el consejo trabaja con un asesor externo sin candidato público [14, 18]. Gamble tiene 63 años, sin relevo anunciado.';

// --- Gobierno ---
g.remuneracion_ceo.total = 23.42; // tabla resumen de remuneración del proxy (23.420.134 USD) [14]

const ac = nombre => g.accionistas.find(x => x.nombre === nombre);
const cii = ac('Capital International Investors');
cii.pct = 6.3;
cii.tipo = 'Gestora activa (13G)';
cii.variacion = 'Pasó de 6,59 M de acciones (5,5 %) en el proxy a 3,82 M (3,2 %) a 31-mar-2026 y volvió a subir a 7,38 M (6,3 %) a 30-sep-2026, según su 13G de 13-nov-2026: casi duplicó la posición en el semestre de la caída [14, 28, 39].';
ac('The Vanguard Group').variacion = '15,28 M de acciones (12,34 % según su 13G/A de octubre de 2025) [14, 24]. Tras su reorganización del 12-ene-2026 informa por filiales: la matriz declaró un 0 % en su 13G/A de marzo de 2026 [34] y Vanguard Capital Management, 9,02 M de acciones (7,47 %) a 31-mar-2026 [25]. El único 13G posterior al 14-may-2026 es el de Capital International [37, 39].';
ac('Autocartera').variacion = '68,3 M de acciones a 31-dic-2025 frente a 64,7 M un año antes, a un coste de 3.577,8 M USD [16]. Estimación propia del porcentaje sobre unos 189,3 M de acciones emitidas (capital social de 236,6 M USD a 1,25 USD de nominal). En circulación quedaban 120,63 M el 9-mar-2026 y 117,02 M el 9-oct-2026, por las recompras del programa de 3.000 M USD [14, 41].';
// orden por porcentaje (autocartera y consejo al final)
const orden = ['The Vanguard Group', 'BlackRock, Inc.', 'Harris Associates L.P.', 'Capital International Investors', 'T. Rowe Price Associates', 'Consejeros y directivos (22 personas)', 'Autocartera'];
g.accionistas.sort((a, b) => orden.indexOf(a.nombre) - orden.indexOf(b.nombre));

g.insiders = [
  ['2026-02-10', 'Mark W. Begor (consejero delegado)', 'Venta', 37791, 7.63],
  ['2026-02-10', 'Jamil Farshchi (CTO)', 'Venta', 6213, 1.22],
  ['2026-02-11', 'Jamil Farshchi (CTO)', 'Venta', 1167, 0.23],
  ['2026-02-12', 'Chad M. Borton (presidente de Workforce Solutions)', 'Venta', 2535, 0.49],
  ['2026-02-18', 'Cecilia H. Mao (directora de producto)', 'Compra', 2400, 0.46],
  ['2026-02-23', 'John W. Gamble, Jr. (director financiero)', 'Venta', 4500, 0.88],
  ['2026-04-24', 'Mark W. Begor (consejero delegado)', 'Venta', 37791, 6.52],
  ['2026-05-01', 'John W. Gamble, Jr. (director financiero)', 'Venta', 3500, 0.62],
  ['2026-05-07', 'Chad M. Borton (presidente de Workforce Solutions)', 'Venta', 2455, 0.43],
  ['2026-07-24', 'Mark W. Begor (consejero delegado)', 'Venta', 37791, 6.51],
  ['2026-09-03', 'John W. Gamble, Jr. (director financiero)', 'Venta', 4500, 0.85],
  ['2026-10-23', 'Mark W. Begor (consejero delegado)', 'Venta', 37792, 6.91],
  ['2026-10-29', 'John W. Gamble, Jr. (director financiero)', 'Venta', 4000, 0.71],
  ['2026-11-09', 'Jamil Farshchi (CTO)', 'Venta', 15110, 2.87],
].map(([fecha, persona, operacion, acciones, importe]) => ({ fecha, persona, operacion, acciones, importe }));

g.control_y_defensas = 'No hay accionista de control: el mayor es Vanguard con un 12,7 % y las cuatro primeras gestoras, con 13G pasivos, suman en torno al 31 % [14]. Una sola clase de acciones, consejo elegido cada año, sin píldora venenosa y sin mayorías reforzadas desde 2025 [2, 14]. Desde junio de 2026 un 25 % del capital mantenido un año puede pedir una junta extraordinaria; la propuesta de un accionista de bajarlo al 10 % logró 38,9 M de votos a favor frente a 68,3 M en contra [1, 21]. Nueve de diez consejeros y todas las comisiones son independientes [14]. Sin operaciones vinculadas en 2025 salvo la remuneración [14]. Los bonos senior, incluidos los 1.000 M USD de julio de 2026, tienen cláusula de cambio de control [4, 16, 36]. Los 8-K de los doce meses hasta la fecha de corte son resultados, junta, estatutos, la emisión de julio y la ampliación del crédito revolving a 2.000 M USD; desde el 20-oct-2026 no hay ninguno nuevo, solo Form 4, Form 144 y un 13G [35, 37].';

const al = g.alertas;
al[1] = 'Investigación abierta de la CFPB sobre la exactitud de datos y las reclamaciones en Workforce Solutions, con requerimientos en julio de 2023, marzo de 2024 y agosto de 2024; la empresa no puede prever el resultado y sigue abierta en el 10-Q del tercer trimestre de 2026 [41].';
al[2] = 'Demanda colectiva antimonopolio presentada en mayo de 2024 contra los servicios de verificación de ingresos y empleo de Workforce Solutions, el negocio más rentable, sin cambios en el 10-Q del tercer trimestre [41]; sus costes se excluyen del BPA ajustado (0,8 M USD en el 3T26) [32].';
al[5] = 'Ventas continuadas de directivos: entre el 7-dic-2025 y el 7-dic-2026 el consejero delegado vendió 151.165 acciones por 27,6 M USD, todas tras ejercitar opciones a 112,46 USD y dentro del plan 10b5-1 de octubre de 2025, que preveía exactamente esa cifra y vence el 14-dic-2026 [16, 23, 38]; el conjunto de directivos vendió 35,8 M USD, todo con planes 10b5-1. Después del 28-oct-2026 vendieron el director financiero (4.000 acciones, 0,71 M USD) y el CTO (15.110 acciones, 2,87 M USD, de un plan de hasta 17.641 adoptado el 11-ago-2026) [23, 40, 41]. La única compra fue de 2.400 acciones (0,46 M USD), también por plan [16, 23].';
al[8] = 'Acuerdos para cerrar demandas colectivas por la Ley de Informes de Crédito (FCRA): las cuatro de disputas de consultas (30 M USD provisionados en el 4T25), con aprobación preliminar en agosto de 2026 y vista final en diciembre de 2026; y la del error de código de 2022, con 100 M USD provisionados en el 2T26 (40 M netos de 60 M de seguro) y vista final en enero de 2027 [33, 41].';

writeFileSync(join(aqui, 'C.json'), JSON.stringify({ directivos: d, gobierno: g, fuentes: F, huecos: n.huecos, notas_integrador: n.notas_integrador }, null, 1));
console.log('ok', F.length, 'fuentes');
