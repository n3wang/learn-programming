import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'sql-clause-order': {
    hook: 'You write SELECT first, but it runs almost last.',
    draw: ({q}) => [t(320, 40, 'the database works in this order', {b: 1, z: 20}), q(20, 60, 600, 160, ...['FROM/JOIN', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY'].map((s, i) => box(25 + (i % 3) * 200, 65 + Math.floor(i / 3) * 80, 188, 68, `${i + 1}  ${s}`, i === 4 ? 'good' : 'info', {m: 1, z: 20})))],
  },
  'where-vs-having': {
    hook: 'WHERE looks at rows, HAVING at groups.',
    draw: ({q}) => [box(20, 40, 130, 70, 'rows', 'info', {z: 22}), arrow(155, 75, 193, 75), box(200, 40, 170, 70, 'GROUP BY', 'gray', {m: 1, z: 21}), arrow(375, 75, 413, 75), box(420, 40, 200, 70, 'groups, COUNT(*)', 'info', {z: 20}), q(20, 150, 250, 70, box(20, 150, 250, 70, 'WHERE: too early,\nno count yet', 'bad', {z: 19})), q(370, 150, 250, 70, box(370, 150, 250, 70, 'HAVING COUNT(*) > 1', 'good', {z: 19}))],
  },
  'left-join-keep': {
    hook: 'The LEFT table loses nobody.',
    draw: ({q}) => [t(130, 32, 'buildings', {m: 1, b: 1, z: 19}), t(460, 32, 'units', {m: 1, b: 1, z: 19}), ...['Oak', 'Elm', 'Fir (no units)'].map((s, i) => box(20, 45 + i * 42, 220, 36, s, 'info', {z: 18})), ...['1A', '2B', 'NULL'].map((s, i) => box(350, 45 + i * 42, 220, 36, s, i === 2 ? 'warn' : 'gray', {z: 18})), ...[0, 1, 2].map((i) => arrow(245, 63 + i * 42, 343, 63 + i * 42)), q(80, 180, 480, 50, box(80, 180, 480, 50, 'buildings LEFT JOIN units', 'good', {m: 1, z: 22}))],
  },
  'left-join-where': {
    hook: 'NULL = \'open\' is not true, so WHERE throws the row out.',
    draw: ({q}) => [box(20, 40, 260, 70, 'Fir | status NULL', 'info', {m: 1, z: 20}), arrow(285, 75, 343, 75), box(350, 40, 270, 70, "WHERE status = 'open'", 'warn', {m: 1, z: 18}), q(20, 145, 290, 75, box(20, 145, 290, 75, 'row disappears:\nlike an INNER JOIN', 'bad', {z: 20})), q(330, 145, 290, 75, box(330, 145, 290, 75, 'fix: put it in ON', 'good', {z: 21}))],
  },
  'count-star-column': {
    hook: 'COUNT(*) counts rows. COUNT(col) skips NULLs.',
    draw: (p) => p.rows([['COUNT(*)', '1: there is a row', 'warn'], ['COUNT(r.repair_id)', '0: it is NULL', 'good']], {heads: ['one row: Fir | NULL', 'result'], z: 22}),
  },
  'anti-join': {
    hook: 'Keep all on the left, then pick those with an empty right side.',
    draw: ({q}) => [t(120, 32, 'units', {m: 1, b: 1, z: 18}), t(330, 32, 'leases', {m: 1, b: 1, z: 18}), ...[['1A', 'lease 7'], ['1B', 'NULL'], ['2A', 'lease 9']].flatMap(([a, b], i) => [box(40, 45 + i * 46, 160, 40, a, 'info', {z: 19}), box(250, 45 + i * 46, 160, 40, b, b === 'NULL' ? 'warn' : 'gray', {z: 19}), arrow(205, 65 + i * 46, 243, 65 + i * 46)]), q(430, 60, 190, 100, box(430, 60, 190, 100, 'result: 1B', 'good', {z: 23})), q(40, 188, 560, 44, box(40, 188, 560, 44, 'LEFT JOIN … WHERE l.unit_id IS NULL', 'good', {m: 1, z: 20}))],
  },
  'many-to-many-leases': {
    hook: 'Many to many needs a table in the middle.',
    draw: ({q}) => [box(20, 70, 150, 100, 'tenants', 'info', {z: 22}), box(470, 70, 150, 100, 'units', 'info', {z: 22}), q(175, 60, 290, 120, arrow(230, 120, 176, 120), box(235, 70, 170, 100, 'leases\ntenant_id\nunit_id', 'good', {m: 1, z: 19}), arrow(410, 120, 464, 120)), t(320, 215, 'co-tenants, and several units per tenant', {z: 18})],
  },
  'foreign-key-side': {
    hook: 'The many carry the key of the one.',
    draw: ({q}) => [box(20, 85, 170, 80, 'building 1', 'info', {z: 21}), ...[0, 1, 2].flatMap((i) => [arrow(195, 125, 283, 53 + i * 72), box(290, 25 + i * 72, 130, 56, `unit ${i + 1}`, 'gray', {z: 20}), q(425, 25 + i * 72, 195, 56, box(425, 25 + i * 72, 195, 56, 'building_id = 1', 'good', {m: 1, z: 17}))])],
  },
  'denormalized-risk': {
    hook: 'Forget one copy and the data argues with itself.',
    draw: ({q}) => [t(20, 40, 'rename "Oak" to "Oak Hall"', {a: 'start', b: 1, z: 20}), ...['Oak Hall', 'Oak Hall', 'Oak'].map((s, i) => box(20, 58 + i * 58, 130, 48, `unit ${i + 1}`, 'gray', {z: 19}) + q(160, 58 + i * 58, 200, 48, box(160, 58 + i * 58, 200, 48, s, i === 2 ? 'bad' : 'info', {z: 20}))), q(390, 80, 230, 110, box(390, 80, 230, 110, 'many rows to\nupdate; copies\ndrift apart', 'bad', {z: 21}))],
  },
  'first-normal-form': {
    hook: '1NF: one cell, one value.',
    draw: (p) => p.rows([["phones: '555-1, 555-2'", 'two values in a cell:\nviolates 1NF', 'bad'], ["phone: '555-1'\nphone: '555-2'", 'one value per row', 'good', 'b']]),
  },
  'index-tradeoff': {
    hook: 'An index in a book: quick to find, more pages to keep up to date.',
    draw: (p) => p.rows([['find / join on unit_id', 'fast', 'good'], ['INSERT / UPDATE', 'slower: index\nmust follow', 'bad'], ['storage', 'more', 'bad']], {m: 0, z: 21}),
  },
  'update-no-where': {
    hook: 'No WHERE = everybody.',
    draw: ({q}) => [box(60, 25, 520, 55, "UPDATE repairs SET status = 'closed';", 'dark', {m: 1, z: 20}), ...['open', 'waiting', 'open', 'new'].map((s, i) => box(40 + i * 143, 100, 130, 44, s, 'info', {z: 19})), ...[0, 1, 2, 3].map((i) => arrow(105 + i * 143, 147, 105 + i * 143, 170)), q(40, 176, 560, 50, ...[0, 1, 2, 3].map((i) => box(40 + i * 143, 178, 130, 46, 'closed', 'bad', {z: 19})))],
  },
};
