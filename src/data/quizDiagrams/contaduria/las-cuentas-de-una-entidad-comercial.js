import {box} from '../kit.js';

export default {
  'comision-banco': {
    hook: 'El banco se cobra solo.',
    draw: (p) => p.rows([['depósito', 'cargo a Bancos', 'info'], ['comisión', 'abono a Bancos', 'good']], {m: 0}),
  },
  'sobregiro': {
    hook: 'Gasté lo que no tenía: lo debo.',
    draw: ({q, chain}) => [chain([['Bancos:\nacreedor 8,000', 'info', 0, {z: 21}], ['sobregiro', 'bad', 1, {z: 21}], ['pasivo\ncirculante', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'nota-credito': {
    hook: 'Devuelve, y debe menos.',
    draw: ({q, chain}) => [chain([['cliente\ndevuelve', 'info', 0, {z: 21}], ['nota de crédito', 'good', 1, {z: 21}], ['abono a\nClientes', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'renta-anticipada': {
    hook: '2,000 al mes, quedan 9.',
    draw: ({q, chain}) => [chain([['24,000', 'info', 0, {z: 21}], ['− 3 × 2,000', 'gray', 0, {z: 21}], ['18,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'edificio-terreno': {
    hook: 'La casa envejece, el suelo no.',
    draw: (p) => p.rows([['edificio', 'se deprecia', 'good'], ['terreno', 'no se deprecia', 'good']], {m: 0}),
  },
  'activo-orden': {
    hook: 'Dinero, promesas, cosas, camiones.',
    draw: ({steps}) => steps(['caja', 'bancos', 'documentos\npor cobrar', 'clientes', 'almacén', 'seguros\nanticipados', 'equipo de reparto']),
  },
  'flete-proveedor': {
    hook: 'Me lo cobra: le debo más.',
    draw: ({q, chain}) => [chain([['nota de cargo por flete', 'info', 0, {z: 21}], ['abono a Proveedores', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'iva-saldo': {
    hook: 'Cobré más de lo que pagué.',
    draw: ({q, chain}) => [chain([['cobrado 4,800', 'info', 0, {z: 21}], ['− pagado 3,200', 'gray', 0, {z: 21}], ['acreedor 1,600', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'isr-recuperar': {
    hook: 'Pagué de más: me lo deben.',
    draw: ({q, chain}) => [chain([['pagos 50', 'info', 0, {z: 21}], ['impuesto 40', 'gray', 0, {z: 21}], ['10 por recuperar:\nactivo', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'hipoteca-divide': {
    hook: 'Lo de este año, y lo demás.',
    draw: (p) => p.rows([['este año: 120,000', 'circulante', 'good'], ['después: 480,000', 'no circulante', 'good']], {m: 0}),
  },
  'cuenta-particular': {
    hook: 'Sacó 30, ganó 20.',
    draw: ({q, chain}) => [chain([['retiró 30,000', 'info', 0, {z: 21}], ['− sueldo 20,000', 'gray', 0, {z: 21}], ['deudor 10,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pyg-acreedor': {
    hook: 'Ganó la derecha.',
    draw: (p) => p.rows([['saldo deudor', 'pérdida', 'info'], ['saldo acreedor', 'utilidad', 'good']], {m: 0}),
  },
  'devolucion-precio': {
    hook: 'Regresa como salió.',
    draw: ({q, chain}) => [chain([['vendido a 650', 'info', 0, {z: 21}], ['lo devuelve', 'gray', 0, {z: 21}], ['cargo a 650', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'utilidad-bruta': {
    hook: 'Ventas menos lo que costó.',
    draw: ({q, chain}) => [chain([['400,000', 'info', 0, {z: 21}], ['− 260,000', 'gray', 0, {z: 21}], ['140,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'camiones-venta': {
    hook: 'El camión ayuda a vender.',
    draw: (p) => p.rows([['escritorio de la oficina', 'gastos de administración', 'info'], ['camión de reparto', 'gastos de venta', 'good']], {m: 0}),
  },
  'utilidad-cambios': {
    hook: 'Dólares, intereses: lo financiero.',
    draw: ({q, chain}) => [chain([['el dólar subió: gané', 'info', 0, {z: 21}], ['abono a Gastos y\nproductos financieros', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'niveles-utilidad': {
    hook: 'Bruta, operación, antes, neta.',
    draw: ({steps}) => steps(['utilidad bruta', 'de operación', 'antes de PTU e ISR', 'utilidad neta']),
  },
  'pasivo-inicia': {
    hook: 'La deuda nace a la derecha.',
    draw: (p) => p.rows([['activo', 'empieza con cargo', 'info'], ['pasivo', 'empieza con abono', 'good']], {m: 0}),
  },
  'papeleria-consumo': {
    hook: 'Usé el papel: sale del activo.',
    draw: (p) => p.rows([['cargo', 'gasto', 'info'], ['abono', 'Papelería y útiles', 'good']], {m: 0}),
  },
  'diferidos-lugar': {
    hook: 'Entre lo que debo y lo mío.',
    draw: ({q, chain}) => [chain([['pasivo', 'info', 0, {z: 21}], ['créditos\ndiferidos', 'good', 1, {z: 21}], ['capital', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'financieros-dos-lados': {
    hook: 'A veces pago, a veces gano.',
    draw: ({rows, q}) => [rows([['pago intereses', 'deudor', 'good'], ['gano intereses', 'acreedor', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Gastos y productos financieros', 'good', {z: 20}))],
  },
  'cierre-ingresos': {
    hook: 'Todo va a la misma mesa.',
    draw: ({q, chain}) => [chain([['Ventas, al cierre', 'info', 0, {z: 21}], ['abono en Pérdidas\ny ganancias', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'iva-no-gasto': {
    hook: 'Hoy lo pago, luego lo resto.',
    draw: ({rows, q}) => [rows([['IVA cobrado', 'lo debo', 'info'], ['IVA pagado', 'lo resto de esa deuda', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no es gasto', 'good', {z: 20}))],
  },
};
