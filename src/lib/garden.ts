import { GARDEN_CASE_URL } from './site';

/**
 * Las ÚNICAS métricas que el sitio puede mostrar.
 *
 * Vienen del caso Grupo Garden publicado en hyppo.io/casos/garden/ y se citan
 * siempre atribuidas a ese caso, con link. Cualquier otro número (cantidad de
 * concesionarias, leads procesados, ROI promedio, tasas de conversión de
 * mercado) está prohibido mientras no haya una fuente pública que lo respalde.
 * scripts/check-site-seo.mjs falla si reaparece alguno de los números que tenía
 * el sitio anterior (ver BANNED_CLAIMS ahí).
 */
export const GARDEN_SOURCE = GARDEN_CASE_URL;

export type GardenMetric = { value: string; label: string; text: string };

export const GARDEN_METRICS: GardenMetric[] = [
  {
    value: '100%',
    label: 'Leads trazables',
    text: 'de los leads nuevos con trazabilidad de punta a punta, del primer mensaje de WhatsApp a la factura en SAP.',
  },
  {
    value: '100%',
    label: 'Respuesta en segundos',
    text: 'de los leads nuevos respondidos en segundos, las 24 horas.',
  },
  {
    value: '+41%',
    label: 'Asistencia a test drive',
    text: 'más clientes asistiendo al test drive que agendaron, desde que corren los recordatorios automáticos.',
  },
  {
    value: '3,2x',
    label: 'Seguimientos por lead',
    text: 'más seguimientos entregados por lead que con el bot anterior, sin sumar personal.',
  },
  {
    value: '94%',
    label: 'Clasificación automática',
    text: 'de los leads clasificados como Hot, Warm o Cold sin intervención humana en el ruteo.',
  },
  {
    value: '10',
    label: 'Marcas en 7 meses',
    text: 'marcas del grupo operando sobre la misma arquitectura, de noviembre de 2025 a mayo de 2026.',
  },
];

/** Lanzamientos por mes, según el caso publicado. Lo usan /casos/grupo-garden/ y /probado-en-garden/. */
export const GARDEN_TIMELINE: [string, string][] = [
  ['Nov 2025', 'Nissan (arranque)'],
  ['Dic 2025', 'Fiat'],
  ['Ene 2026', 'Jeep y Ram'],
  ['Feb 2026', 'KIA'],
  ['Mar 2026', 'Chery, MINI y BMW'],
  ['Abr 2026', 'iCAUR y Chevrolet'],
  ['May 2026', 'Volvo y Mazda'],
];

/** Marcas del grupo que operan con el sistema, según el caso publicado. */
export const GARDEN_BRANDS = [
  'KIA',
  'Nissan',
  'Chevrolet',
  'BMW',
  'MINI',
  'Fiat',
  'Jeep',
  'Ram',
  'Chery',
  'Mazda',
  'Volvo',
  'iCAUR',
];

/**
 * Logos oficiales enviados por Marketing de Grupo Garden (2026-11-16,
 * "Marcas del Grupo Garden.pdf"): Garden en rojo y las marcas en gris monocromo.
 * Solo marcas que están en GARDEN_BRANDS: el sitio no muestra logos de marcas que
 * no operan con el sistema (por eso Abarth, que viene en el PDF, queda afuera).
 * Para BMW, Garden usa el logo de BMW Motorrad.
 */
export const GARDEN_LOGOS = [
  { name: 'Grupo Garden', src: '/media/brands/grupo-garden.png', width: 332, height: 240 },
  { name: 'KIA', src: '/media/brands/kia.png', width: 508, height: 120 },
  { name: 'Nissan', src: '/media/brands/nissan.png', width: 143, height: 120 },
  { name: 'Chevrolet', src: '/media/brands/chevrolet.png', width: 345, height: 120 },
  { name: 'BMW Motorrad', src: '/media/brands/bmw-motorrad.png', width: 564, height: 120 },
  { name: 'MINI', src: '/media/brands/mini.png', width: 272, height: 120 },
  { name: 'Volvo', src: '/media/brands/volvo.png', width: 767, height: 60 },
  { name: 'Mazda', src: '/media/brands/mazda.png', width: 135, height: 120 },
  { name: 'Fiat', src: '/media/brands/fiat.png', width: 158, height: 120 },
  { name: 'Jeep', src: '/media/brands/jeep.png', width: 299, height: 120 },
  { name: 'Ram', src: '/media/brands/ram.png', width: 117, height: 120 },
  { name: 'Chery', src: '/media/brands/chery.png', width: 311, height: 120 },
  { name: 'iCAUR', src: '/media/brands/icaur.png', width: 676, height: 120 },
];

/**
 * Qué parte de los 0 km vendidos por Garden los compró alguien que antes había hablado con el agente,
 * por meses desde el arranque de cada marca (no por fecha de calendario, para que no dependa de cuándo
 * se lea). Fuente: BigQuery, ventas SAP de cada marca (vx-operation.garden_<marca>.ventas_sap) con
 * lead de Customer.io creado antes de la venta; diciembre 2026 afuera por incompleto. Cálculo del
 * 2026-12-14. Mes 1 = el mes del arranque si fue antes del día 8, si no el siguiente.
 * Solo lo usa /probado-en-garden/ (el gate permite estos porcentajes únicamente en esa ruta).
 */
export const GARDEN_AGENT_SHARE: { month: number; pct: number }[] = [
  { month: 1, pct: 11 },
  { month: 3, pct: 26 },
  { month: 6, pct: 37 },
  { month: 9, pct: 44 },
];

/**
 * Crecimiento de ventas 0 km del grupo, ene–sep 2026 contra ene–sep 2025 (13.153 contra 10.224, sin iCAUR).
 * Fuente: reporte "Ventas facturadas SAP-BI" de Jovino Prieto (Garden, 2026-11-02); coincide con nuestro
 * SAP en sep–dic 2025. Va como contexto del grupo, NO como efecto del agente: el mercado paraguayo de
 * 0 km creció parecido. Solo lo usa /probado-en-garden/.
 */
export const GARDEN_SALES_GROWTH = 29;
