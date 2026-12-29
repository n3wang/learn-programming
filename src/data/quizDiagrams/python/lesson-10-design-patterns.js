import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'strategy-delegate': {
    hook: 'Strategy: the order holds the slot, the promotion fills it.',
    draw: ({q}) => [
      box(20, 70, 170, 110, 'Order\n(context)', 'info', {z: 20}), arrow(195, 125, 253, 125), t(224, 112, 'asks', {b: 1}), q(260, 70, 170, 110, box(260, 70, 170, 110, 'one plugged-in\nalgorithm', 'good', {z: 20})),
      ...['loyalty', 'bulk item', 'large order'].map((s, i) => box(480, 35 + i * 65, 140, 50, s, 'gray', {z: 17})), ...[60, 125, 190].map((y) => arrow(476, y, 438, 125 + (y - 125) / 4, GRAY, {w: 2})),
    ],
  },
  'strategy-function': {
    hook: 'No fields to remember? Then a function is enough.',
    draw: (p) => p.rows([['class with fields', 'needs an instance', 'gray', ''], ['class, no fields', 'a plain function', 'good']], {heads: ['strategy', 'write it as'], m: 0}),
  },
  'promotion-twice': {
    hook: 'A function kept on the instance gets no free self.',
    draw: (p) => p.rows([['order.total()', 'method: self is\npassed for you', 'gray', ''], ['order.promotion(order)', 'stored function:\nhand it over yourself', 'good']]),
  },
  'best-promo-list': {
    hook: 'Not on the list? It works by hand, but "best" never sees it.',
    draw: (p) => p.rows([['Order(cart, new_promo)', 'works', 'good'], ['best_promo(order)', 'silently skips it', 'bad']], {heads: ['new_promo is not in the list', 'result']}),
  },
  'callable-interface': {
    hook: 'Every callable already has the one method you need: __call__.',
    draw: (p) => p.rows([['command.execute()', 'interface with\none method: execute', 'gray', ''], ['command()', 'interface with\none method: __call__', 'good']]),
  },
  'macro-command': {
    hook: 'A macro is a playlist: play every track in order.',
    draw: ({q}) => [
      box(20, 85, 150, 80, 'macro()', 'info', {m: 1, z: 22}), arrow(175, 125, 213, 125), q(220, 30, 400, 190, ...['1  open()', '2  paste()', '3  save()'].map((s, i) => box(220, 30 + i * 66, 400, 54, s, 'good', {m: 1, z: 21}))),
    ],
  },
};
