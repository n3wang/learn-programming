import {box} from '../kit.js';

export default {
  'control-interno': {
    hook: 'Una red sin agujeros.',
    draw: ({q, chain}) => [chain([['operaciones', 'info', 0, {z: 21}], ['control interno', 'good', 1, {z: 21}], ['todas captadas', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'oportuna-significativa': {
    hook: 'A tiempo, y que diga algo.',
    draw: (p) => p.rows([['¿cuándo llega?', 'oportuna', 'good'], ['¿qué dice?', 'significativa', 'good']], {m: 0}),
  },
  'entidad-cena': {
    hook: 'Tu cena no es de la empresa.',
    draw: ({rows, q}) => [rows([['dinero del dueño', 'sus gastos', 'info'], ['dinero de la empresa', 'no paga la cena', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'postulado: entidad', 'good', {z: 20}))],
  },
  'fideicomiso-sin-personalidad': {
    hook: 'Tiene bienes, pero no es "persona".',
    draw: (p) => p.rows([['sociedad anónima', 'con personalidad', 'info', ''], ['persona física', 'con personalidad', 'info', ''], ['fideicomiso', 'sin personalidad', 'good', 'l']], {m: 0}),
  },
  'proceso-contable': {
    hook: 'Capto, mido, clasifico, registro, resumo.',
    draw: ({steps}) => steps(['captar', 'medir', 'clasificar', 'registrar', 'resumir']),
  },
  'estado-estatico': {
    hook: 'Una foto, no una película.',
    draw: (p) => p.rows([['situación financiera', 'foto: una fecha', 'good'], ['resultados', 'película: un periodo', 'info']], {m: 0}),
  },
  'capital-resta': {
    hook: 'Lo que tengo menos lo que debo.',
    draw: ({q, chain}) => [chain([['250,000', 'info', 0, {z: 21}], ['− 90,000', 'gray', 0, {z: 21}], ['160,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'perdida-cinco-mil': {
    hook: 'Salió más de lo que entró.',
    draw: ({q, chain}) => [chain([['80,000', 'info', 0, {z: 21}], ['− 45,000', 'gray', 0, {z: 21}], ['− 40,000', 'gray', 0, {z: 21}], ['−5,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'banco-pregunta': {
    hook: '¿Me vas a pagar?',
    draw: ({q, chain}) => [chain([['banco', 'info', 0, {z: 21}], ['¿paga a tiempo?', 'good', 1, {z: 21}], ['capital +\nintereses', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'flujos-2008': {
    hook: 'Desde 2008: el efectivo.',
    draw: (p) => p.rows([['antes', 'cambios en la\nsituación financiera', 'info'], ['desde 2008', 'flujos de efectivo', 'good']], {m: 0}),
  },
  'cuatro-estados': {
    hook: 'Situación, resultados, cambios, capital.',
    draw: ({steps}) => steps(['situación financiera', 'resultados', 'cambios en la situación', 'variaciones en el capital']),
  },
  'unidades-monetarias': {
    hook: 'Todo se dice en pesos.',
    draw: (p) => p.rows([['3 camiones', 'no se suman con sillas', 'bad'], ['$900,000', 'se suma todo', 'good']], {m: 0}),
  },
  'nif-a2': {
    hook: 'A-2: los postulados.',
    draw: ({q, chain}) => [chain([['entidad', 'info', 0, {z: 21}], ['es un postulado', 'gray', 0, {z: 21}], ['NIF A-2', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'fiduciario-titular': {
    hook: 'El banco cuida la caja.',
    draw: (p) => p.rows([['fideicomitente', 'pone los bienes', 'info'], ['fiduciario', 'los tiene a su nombre', 'good'], ['fideicomisario', 'recibe el beneficio', 'info']], {m: 0}),
  },
  'usuario-interno': {
    hook: '¿Adentro o afuera?',
    draw: (p) => p.rows([['banco, SHCP', 'afuera', 'info', ''], ['administrador', 'adentro', 'good', 'l']], {m: 0}),
  },
  'perdida-capital': {
    hook: 'Pierdes, y tu parte se encoge.',
    draw: ({q, chain}) => [chain([['pérdida', 'info', 0, {z: 21}], ['capital baja', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'estado-dinamico': {
    hook: 'La película del año.',
    draw: (p) => p.rows([['situación financiera', 'una fecha', 'info', ''], ['resultados', 'todo un periodo', 'good', 'l']], {m: 0}),
  },
};
