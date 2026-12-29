import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'with-as-enter': {
    hook: 'as catches what __enter__ hands out, not the manager.',
    draw: ({q, term}) => [term(120, 20, 400, 60, ['with Mgr() as {y|x}:'], {z: 26}), box(20, 120, 150, 80, 'Mgr()', 'info', {m: 1, z: 22}), arrow(175, 160, 213, 160), q(220, 120, 210, 80, box(220, 120, 210, 80, '__enter__()\nreturns …', 'good', {m: 1, z: 20})), arrow(435, 160, 493, 160, GREEN), box(500, 120, 120, 80, 'x', 'warn', {m: 1, z: 28})],
  },
};
