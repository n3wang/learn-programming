import {box} from '../kit.js';

export default {
  'saldo-heterogeneo': {
    hook: 'Peras con manzanas.',
    draw: ({rows, q}) => [rows([['compras', 'a costo', 'info'], ['ventas', 'a precio de venta', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'todo junto en una cuenta', 'bad', {z: 20}))],
  },
  'devolucion-sobre-venta': {
    hook: 'Regresa al precio que se fue.',
    draw: ({q, chain}) => [chain([['venta a 650', 'info', 0, {z: 21}], ['la devuelven', 'gray', 0, {z: 21}], ['cargo a\nventa: 650', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'costo-ventas-320': {
    hook: 'Había, compré, quedó.',
    draw: ({q, chain}) => [chain([['80,000', 'info', 0, {z: 21}], ['+ 300,000', 'gray', 0, {z: 21}], ['− 60,000', 'gray', 0, {z: 21}], ['320,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'devolucion-compra': {
    hook: 'Resta a las compras: al otro lado.',
    draw: (p) => p.rows([['Compras', 'deudora', 'info'], ['Devoluciones sobre compras', 'acreedora', 'good']], {m: 0}),
  },
  'inventario-final': {
    hook: 'Lo que quedó sale del costo.',
    draw: (p) => p.rows([['cargo', '0121 Inventarios', 'good'], ['abono', '5065 Costo de ventas', 'good']], {m: 0}),
  },
  'costo-ventas-pasos': {
    hook: 'Había, compré, tuve, quedó, costó.',
    draw: ({steps}) => steps(['inventario\ninicial', '+ compras netas', '= disponible', '− inventario\nfinal', '= costo de ventas']),
  },
  'venta-dos-asientos': {
    hook: 'Una venta, dos notas.',
    draw: (p) => p.rows([['la venta', 'a precio de venta', 'good'], ['el costo', 'a precio de costo', 'good']], {m: 0}),
  },
  'costo-diez-mil': {
    hook: 'Cuenta el costo, no el precio.',
    draw: (p) => p.rows([['25 × 650', 'la venta', 'info'], ['25 × 400', '10,000: el costo', 'good']], {m: 0}),
  },
  'almacen-real': {
    hook: 'Todo entra y sale a costo.',
    draw: ({rows, q}) => [rows([['entradas', 'a costo', 'good'], ['salidas', 'a costo', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'el saldo es lo que invertí', 'good', {z: 20}))],
  },
  'costo-4500': {
    hook: 'Quita el descuento a cada una.',
    draw: ({q, chain}) => [chain([['5,000', 'info', 0, {z: 21}], ['− 500', 'gray', 0, {z: 21}], ['4,500', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'sin-ver-robos': {
    hook: 'Si no cuentas cada una, no ves la que falta.',
    draw: (p) => p.rows([['perpetuos', 'deberían ser 10, hay 8', 'info'], ['comparación', 'no sabe cuántas faltan', 'good']], {m: 0}),
  },
  'nueve-cuentas': {
    hook: 'Nueve cajones, cada cosa en el suyo.',
    draw: (p) => p.rows([['mercancías generales', '1 cuenta', 'info'], ['perpetuos', '3 cuentas', 'info'], ['analítico', '9 cuentas', 'good']], {m: 0}),
  },
  'tres-cuentas': {
    hook: 'Almacén, Ventas, Costo.',
    draw: (p) => p.rows([['0120', 'Almacén', 'good'], ['4001', 'Ventas', 'good'], ['5001', 'Costo de ventas', 'good']], {m: 0}),
  },
  'salda-pyg': {
    hook: 'Al final, todo a la 3101.',
    draw: ({q, chain}) => [chain([['5050 Mercancías\ngenerales', 'info', 0, {z: 21}], ['3101 Pérdidas\ny ganancias', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'abarrotes': {
    hook: 'Mil dulces: cuenta al final.',
    draw: (p) => p.rows([['autos', 'perpetuos', 'info'], ['dulces, sin lector', 'comparación de\ninventarios', 'good']], {m: 0}),
  },
  'bruta-458': {
    hook: 'Ventas menos costo.',
    draw: ({q, chain}) => [chain([['890,000', 'info', 0, {z: 21}], ['− 432,000', 'gray', 0, {z: 21}], ['458,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'analitico-asientos': {
    hook: 'Entra lo inicial, lo comprado, sale lo final.',
    draw: ({steps}) => steps(['inicial a 5065', 'compras a 5065', 'final: cargo 0121']),
  },
};
