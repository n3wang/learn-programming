import {t, box} from '../kit.js';

export default {
  'serie-a': {
    hook: 'A de "al principio".',
    draw: (p) => p.rows([['serie A', 'Marco Conceptual', 'good'], ['serie B', 'los estados', 'info'], ['serie C', 'cada cuenta', 'info']], {m: 0}),
  },
  'devengo-diciembre': {
    hook: 'Cuenta el día que vendes, no el que cobras.',
    draw: (p) => p.rows([['28 dic: vendo', 'ingreso', 'good'], ['15 ene: cobro', 'solo entra dinero', 'info']], {m: 0}),
  },
  'negocio-en-marcha': {
    hook: 'La tienda cierra para siempre.',
    draw: ({q, chain}) => [chain([['quiebra, se liquida', 'bad', 0, {z: 21}], ['ya no hay negocio\nen marcha', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'dualidad-ecuacion': {
    hook: 'Dos caras de lo mismo.',
    draw: ({q}) => [t(320, 38, 'A = P + C', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'dualidad económica', 'good', {z: 23}))],
  },
  'ocho-postulados': {
    hook: 'Ocho, como un pulpo.',
    draw: ({q, chain}) => [chain([['postulados básicos', 'info', 0, {z: 21}], ['8', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'serie-a-orden': {
    hook: 'Postulados, usuarios, cualidades, elementos …',
    draw: ({steps}) => steps(['A-2 postulados', 'A-3 usuarios', 'A-4 cualidades', 'A-5 elementos', 'A-6 valuación', 'A-7 presentación', 'A-8 supletoriedad']),
  },
  'verificabilidad': {
    hook: 'Sigue el hilo hasta la factura.',
    draw: ({q, chain}) => [chain([['venta', 'info', 0, {z: 21}], ['factura', 'gray', 0, {z: 21}], ['depósito', 'gray', 0, {z: 21}], ['verificable', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'comparabilidad': {
    hook: 'Cada año otra regla: ¿cómo comparo?',
    draw: ({rows, q}) => [rows([['2023: método A', 'utilidad 100', 'info'], ['2024: método B', 'utilidad 140: ¿mejor?', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'falla la comparabilidad', 'good', {z: 20}))],
  },
  'notas-inseparables': {
    hook: 'El texto chico también es el estado.',
    draw: ({q, chain}) => [chain([['estados\nfinancieros', 'info', 0, {z: 21}], ['+', 'gray', 0, {z: 21}], ['notas', 'info', 0, {z: 21}], ['una sola\nunidad', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'supletoriedad': {
    hook: 'Si no hay regla, pide prestada.',
    draw: ({q, chain}) => [chain([['no hay NIF', 'info', 0, {z: 21}], ['norma\nsupletoria', 'good', 1, {z: 21}], ['primero: IFRS', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'prudencia': {
    hook: 'En la duda, no te presumas.',
    draw: ({rows, q}) => [rows([['¿ganaré 100 u 80?', '80', 'good'], ['¿perderé 10 o 20?', '20', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'sin perder la equidad', 'good', {z: 20}))],
  },
  'estado-actividades': {
    hook: 'No gana: hace actividades.',
    draw: (p) => p.rows([['empresa', 'estado de resultados', 'info'], ['asociación sin lucro', 'estado de actividades', 'good']], {m: 0}),
  },
  'sustancia-economica': {
    hook: 'Lo que es, no lo que dice el papel.',
    draw: ({rows, q}) => [rows([['el papel dice', '"renta"', 'info'], ['en realidad', 'es una compra', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'sustancia económica', 'good', {z: 20}))],
  },
  'costo-con-ingreso': {
    hook: 'El costo va con su venta.',
    draw: (p) => p.rows([['marzo: compro', 'inventario', 'info'], ['mayo: vendo', 'ingreso y costo', 'good']], {m: 0}),
  },
  'evento-posterior': {
    hook: 'Pasó después, pero avísalo.',
    draw: ({q, chain}) => [chain([['31 dic: cierre', 'info', 0, {z: 21}], ['20 ene:\nincendio', 'bad', 0, {z: 21}], ['se dice en\nlas notas', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'costo-beneficio': {
    hook: 'No gastes 100 para saber algo de 10.',
    draw: ({rows, q}) => [rows([['costo de la información', '100', 'info'], ['beneficio', '10', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'relación costo-beneficio', 'good', {z: 20}))],
  },
  'pagare-oculto': {
    hook: 'Diez millones no son "otros".',
    draw: ({q, chain}) => [chain([['pagaré en\n"otros"', 'bad', 0, {z: 21}], ['nadie lo ve', 'bad', 1, {z: 21}], ['falla la\nrelevancia', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'general-particular': {
    hook: 'Todas, serie A, A-2, uno solo.',
    draw: ({steps}) => steps(['las NIF', 'Marco Conceptual', 'NIF A-2', 'devengación']),
  },
};
