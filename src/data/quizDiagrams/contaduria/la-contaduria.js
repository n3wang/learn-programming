import {box} from '../kit.js';

export default {
  'trueque-pendiente': {
    hook: 'Te doy hoy, me das mañana: anótalo.',
    draw: (p) => p.rows([['trueque en el momento', 'no hay nada que anotar', 'info'], ['queda algo pendiente', 'hay que registrarlo', 'good']], {m: 0}),
  },
  'pacioli-1494': {
    hook: '1492 América, 1494 Pacioli.',
    draw: ({q, chain}) => [chain([['1494', 'info', 0, {z: 21}], ['Luca Pacioli', 'good', 1, {z: 21}], ['partida doble', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ordenanzas-bilbao': {
    hook: 'Las reglas llegaron de Bilbao.',
    draw: ({q, chain}) => [chain([['comercio en México,\nprimera época', 'info', 0, {z: 21}], ['Ordenanzas de Bilbao', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cargos-igual-abonos': {
    hook: 'Dos lados, el mismo peso.',
    draw: (p) => p.rows([['cargo: mercancía', '5,000', 'good'], ['abono: proveedores', '5,000', 'good']], {m: 0}),
  },
  'fechas-contables': {
    hook: '1494, 1737, 1969, 2004.',
    draw: ({steps}) => steps(['Pacioli', 'Bilbao', 'Boletines del IMCP', 'CINIF']),
  },
  'articulo-33': {
    hook: 'Treinta y tres: lleva tus libros.',
    draw: ({q, chain}) => [chain([['Código de\nComercio', 'info', 0, {z: 21}], ['artículo 33', 'good', 1, {z: 21}], ['sistema de\ncontabilidad', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'secreto-profesional': {
    hook: 'Lo del cliente no se cuenta.',
    draw: ({q, chain}) => [chain([['ventas del\ncliente', 'info', 0, {z: 21}], ['se lo dice\na un amigo', 'bad', 0, {z: 21}], ['secreto\nprofesional roto', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'independencia': {
    hook: 'No puedes ser juez de tu dinero.',
    draw: ({q, chain}) => [chain([['auditor', 'info', 0, {z: 21}], ['tiene acciones', 'bad', 0, {z: 21}], ['ya no es\nindependiente', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'tres-hacia-profesion': {
    hook: 'Uno, dos, tres por la profesión.',
    draw: ({q, cells}) => [cells(['respeto', 'dignificar', 'difundir'], {y: 55, h: 64, hide: [0, 1, 2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '3', 'good', {z: 21}))],
  },
  'bloques-etica': {
    hook: 'Todos, sociedad, cliente, profesión.',
    draw: ({steps}) => steps(['aplicación universal', 'sociedad', 'quien paga', 'profesión']),
  },
  'quien-dictamina': {
    hook: 'De afuera, y sin interés.',
    draw: (p) => p.rows([['contador de la empresa', 'no', 'bad', ''], ['contador público\nindependiente', 'sí', 'good', 'l']], {m: 0}),
  },
  'razonablemente': {
    hook: 'No dice "exacto". Dice "razonable".',
    draw: (p) => p.rows([['"todo es exacto"', 'no', 'bad'], ['"presentan razonablemente"', 'sí, según las NIF', 'good']], {m: 0}),
  },
  'ceneval-examen': {
    hook: 'El examen lo pone el Ceneval.',
    draw: ({q, chain}) => [chain([['contador', 'info', 0, {z: 21}], ['examen\nuniforme', 'gray', 0, {z: 21}], ['Ceneval', 'good', 1, {z: 21}], ['certificado', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'asociacion-interamericana': {
    hook: 'De México a toda América.',
    draw: ({q, chain}) => [chain([['IMCP', 'info', 0, {z: 21}], ['Asociación Interamericana\nde Contabilidad', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'local-internacional': {
    hook: 'Yo, mi colegio, mi país, América.',
    draw: ({steps}) => steps(['contador', 'colegio', 'IMCP', 'AIC']),
  },
  'tres-epocas': {
    hook: 'Bilbao, México, el mundo.',
    draw: ({steps}) => steps(['Ordenanzas\nde Bilbao', 'Tercer Código\nde Comercio', 'normas\ninternacionales']),
  },
  'enfoque-financiero': {
    hook: 'Capto, mido, clasifico, registro, resumo.',
    draw: ({steps}) => steps(['captar', 'medir', 'clasificar', 'registrar', 'resumir']),
  },
  'tecnica-cinif': {
    hook: 'Es una técnica: se hace.',
    draw: (p) => p.rows([['CINIF: ¿qué es?', 'una técnica', 'good'], ['¿para qué?', 'registrar las\noperaciones', 'good']], {m: 0}),
  },
  'cinif-emite': {
    hook: 'Antes el IMCP, hoy el CINIF.',
    draw: (p) => p.rows([['antes de 2004', 'IMCP', 'info'], ['hoy', 'CINIF', 'good']], {m: 0}),
  },
  'marco-juridico': {
    hook: '¿Qué hace aquí un semáforo?',
    draw: (p) => p.rows([['Código de Comercio', 'sí', 'info', ''], ['Código Fiscal', 'sí', 'info', ''], ['Reglamento de Tránsito', 'no', 'good', 'l']], {m: 0}),
  },
  'retribucion-economica': {
    hook: 'El trabajo se paga.',
    draw: ({q, chain}) => [chain([['trabajo', 'info', 0, {z: 21}], ['retribución\neconómica', 'good', 1, {z: 21}], ['honorarios', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'etica-docencia': {
    hook: 'También en el salón de clases.',
    draw: (p) => p.rows([['en el despacho', 'aplica', 'good'], ['en la universidad', 'aplica', 'good']], {m: 0}),
  },
  'certificado-fiscal': {
    hook: 'Sin certificado no hay firma fiscal.',
    draw: ({q, chain}) => [chain([['contador\npúblico', 'info', 0, {z: 21}], ['certificado', 'good', 1, {z: 21}], ['dictamen fiscal', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};
