import {t, box} from '../kit.js';

export default {
  'cargo-izquierda': {
    hook: 'Izquierda, cargo. Derecha, abono.',
    draw: ({q, cells}) => [cells(['cargo', 'abono'], {y: 55, h: 64, hide: [0, 1], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'debe | haber', 'good', {z: 21}))],
  },
  'saldo-deudor': {
    hook: 'El lado grande gana.',
    draw: ({q, chain}) => [chain([['debe 70,000', 'info', 0, {z: 21}], ['− haber 45,000', 'gray', 0, {z: 21}], ['deudor 25,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ingresos-acreedora': {
    hook: 'Los ingresos viven a la derecha.',
    draw: (p) => p.rows([['gastos, costos', 'deudora', 'info'], ['ingresos', 'acreedora', 'good']], {m: 0}),
  },
  'proveedores-abono': {
    hook: 'Debo más: abono.',
    draw: (p) => p.rows([['compro a crédito', 'abono: sube', 'good'], ['pago', 'cargo: baja', 'info']], {m: 0}),
  },
  'resultado-deudor': {
    hook: 'Más gastos que ingresos.',
    draw: ({q, chain}) => [chain([['gastos 90', 'info', 0, {z: 21}], ['ingresos 70', 'gray', 0, {z: 21}], ['saldo deudor\n20: pérdida', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'calculo-saldo': {
    hook: 'Anota, suma, suma, resta, nombra.',
    draw: ({steps}) => steps(['anotar', 'sumar el debe', 'sumar el haber', 'menor del mayor', '¿deudor o\nacreedor?']),
  },
  'caja-primera': {
    hook: 'Primero lo que ya es dinero.',
    draw: ({q, chain}) => [chain([['1. Caja', 'good', 1, {z: 21}], ['2. Bancos', 'info', 0, {z: 21}], ['3. Clientes', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'creditos-diferidos': {
    hook: 'Ya cobré, pero aún no lo gané.',
    draw: ({q, chain}) => [chain([['cobro 12\nmeses hoy', 'info', 0, {z: 21}], ['créditos\ndiferidos', 'good', 1, {z: 21}], ['ingreso,\nmes a mes', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'codigo-1201': {
    hook: 'Dos: no circulante.',
    draw: (p) => p.rows([['11..', 'pasivo circulante', 'info'], ['1201', 'pasivo no circulante', 'good']], {m: 0}),
  },
  'documentos-primero': {
    hook: 'El papel firmado va primero.',
    draw: ({q, chain}) => [chain([['1. documentos por pagar', 'good', 1, {z: 21}], ['2. proveedores', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'catalogo-codigo': {
    hook: 'La computadora lee números, no ideas.',
    draw: (p) => p.rows([['sin código', 'no sabe qué cuenta es', 'bad'], ['con código 1103', 'lo procesa', 'good']], {m: 0}),
  },
  'grupos-digito': {
    hook: 'Tengo, debo, diferido, mío, gano, cuesta, gasto.',
    draw: ({steps}) => steps(['activos', 'pasivos', 'diferidos', 'capital', 'ingresos', 'costos', 'gastos']),
  },
  'liquidez-orden': {
    hook: 'Del billete al terreno.',
    draw: ({steps}) => steps(['caja', 'bancos', 'clientes', 'almacén', 'mobiliario', 'terreno']),
  },
  'digitos-1103': {
    hook: 'Grupo, subgrupo, cuenta.',
    draw: ({steps}) => steps(['1: pasivo', '1: circulante', '03: proveedores']),
  },
  'cuenta-historia': {
    hook: 'El diario de cada cosa.',
    draw: ({q, chain}) => [chain([['Bancos', 'info', 0, {z: 21}], ['cada entrada,\ncada salida', 'good', 1, {z: 21}], ['en orden', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'gastos-deudora': {
    hook: 'Los gastos viven a la izquierda.',
    draw: (p) => p.rows([['ventas', 'acreedora', 'info'], ['gastos de administración', 'deudora', 'good']], {m: 0}),
  },
  'aportacion-socios': {
    hook: 'Más dinero de los socios, más capital.',
    draw: ({q, chain}) => [chain([['socios + 50,000', 'info', 0, {z: 21}], ['abono a capital', 'good', 1, {z: 21}], ['sube', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'esquema-t': {
    hook: 'Una T: dos lados y un nombre.',
    draw: ({q, cells}) => [t(320, 38, 'Bancos', {b: 1, z: 21, w: 600}), cells(['cargo', 'abono'], {y: 72, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'es una cuenta de mayor', 'good', {z: 21}))],
  },
  'otros-gastos': {
    hook: 'Raro, y no es el negocio.',
    draw: (p) => p.rows([['luz de la tienda', 'gastos de operación', 'info'], ['una multa, una vez', 'otros gastos', 'good']], {m: 0}),
  },
  'depreciacion-acreedor': {
    hook: 'Resta al edificio.',
    draw: (p) => p.rows([['Edificio', 'deudor 1,000,000', 'info'], ['Depreciación acumulada', 'acreedor 200,000', 'good']], {m: 0}),
  },
};
