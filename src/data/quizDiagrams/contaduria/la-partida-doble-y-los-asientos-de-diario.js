import {t, box} from '../kit.js';

export default {
  'prestamo-banco': {
    hook: 'Entra dinero, nace una deuda.',
    draw: (p) => p.rows([['activo: Bancos', 'sube', 'good'], ['pasivo: préstamo', 'sube', 'good']], {m: 0}),
  },
  'dividendo-decretado': {
    hook: 'Lo prometo hoy, lo pago luego.',
    draw: (p) => p.rows([['capital', 'baja', 'bad'], ['pasivo: dividendo por pagar', 'sube', 'good']], {m: 0}),
  },
  'ingreso-cargo': {
    hook: 'Al revés: cargo es menos.',
    draw: (p) => p.rows([['abono', 'ingreso sube', 'info'], ['cargo', 'ingreso baja', 'good']], {m: 0}),
  },
  'cargo-capital': {
    hook: 'Baja uno, otro lo recibe.',
    draw: ({rows}) => [t(320, 32, 'cargo a capital, abono a …', {b: 1, z: 19, w: 600}), rows([['otro capital', 'sí', 'good'], ['pasivo', 'sí', 'good'], ['activo', 'sí', 'good']], {heads: ['', ''], m: 0})],
  },
  'capitalizar-prestamo': {
    hook: 'Ya no me debes: eres socio.',
    draw: (p) => p.rows([['pasivo', '−10,000', 'bad'], ['capital', '+10,000', 'good']], {m: 0}),
  },
  'razonar-asiento': {
    hook: '¿Cuál? ¿Sube? ¿Lado? ¿Cuadra?',
    draw: ({steps}) => steps(['¿qué cuentas?', '¿suben o bajan?', '¿cargo o abono?', '¿cargos = abonos?']),
  },
  'pasivo-cambio': {
    hook: 'Suma lo que subió, resta lo que bajó.',
    draw: ({q, chain}) => [chain([['pasivo al\ninicio', 'info', 0, {z: 21}], ['9 operaciones', 'gray', 0, {z: 21}], ['−2,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'utilidad-mil': {
    hook: 'Casi todo lo pusieron los socios.',
    draw: (p) => p.rows([['capital subió', '21,550', 'info'], ['por utilidad', '1,000', 'good']], {m: 0}),
  },
  'dividendo-pagado': {
    hook: 'Bajan las utilidades, baja el banco.',
    draw: (p) => p.rows([['cargo', 'Utilidades\nacumuladas 3,450', 'good'], ['abono', 'Bancos 3,450', 'good']], {m: 0}),
  },
  'saldo-bancos': {
    hook: 'Entradas menos salidas.',
    draw: ({q, chain}) => [chain([['lo que entró', 'info', 0, {z: 21}], ['− lo que salió', 'gray', 0, {z: 21}], ['58,550', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'varias-cuentas': {
    hook: '"Activo" no dice cuál.',
    draw: (p) => p.rows([['solo "Activo"', '¿caja o camión?', 'bad'], ['Caja, Bancos, Equipo', 'se ve el detalle', 'good']], {m: 0}),
  },
  'dualidad': {
    hook: 'Todo tiene dos caras.',
    draw: ({q, chain}) => [chain([['lo que tengo', 'info', 0, {z: 21}], ['dualidad\neconómica', 'good', 1, {z: 21}], ['de dónde vino', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'gasto-cargo': {
    hook: 'El gasto crece a la izquierda.',
    draw: (p) => p.rows([['cargo', 'sube', 'good'], ['abono', 'baja', 'info']], {m: 0}),
  },
  'asiento-cuadra': {
    hook: 'Si no cuadra, no pasa.',
    draw: ({q, cells}) => [cells(['500', '500'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'cargos = abonos', 'good', {z: 21}))],
  },
  'produce-resultado': {
    hook: 'Ganar no es cambiar de bolsillo.',
    draw: (p) => p.rows([['pagar una deuda', 'no hay resultado', 'info', ''], ['comprar un escritorio', 'no hay resultado', 'info', ''], ['vender con utilidad', 'sí hay', 'good', 'l']], {m: 0}),
  },
  'pasivo-fuente': {
    hook: '¿De dónde vino el dinero?',
    draw: (p) => p.rows([['sube el pasivo', 'fuente', 'good'], ['sube el activo', 'aplicación', 'info']], {m: 0}),
  },
  'tres-cortes': {
    hook: '100, 118, 120.',
    draw: ({steps}) => steps(['inicio', 'primer corte', 'segundo corte']),
  },
};
