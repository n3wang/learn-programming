import {box} from '../kit.js';

export default {
  'btree-vs-lsm': {
    hook: 'Fixed pages, or long rolls.',
    draw: (p) => p.rows([['B-tree', 'pages of 4 KB,\nchanged in place', 'good'], ['LSM-tree', 'long segments,\nonly added', 'good']], {m: 0}),
  },
  'page-split': {
    hook: 'Too full? Make two.',
    draw: ({q, chain}) => [chain([['full page', 'info', 0, {z: 21}], ['half | half', 'good', 1, {z: 21}], ['parent\nknows both', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'branching-factor': {
    hook: '500 doors on each floor.',
    draw: (p) => p.rows([['1 level', '500', 'info'], ['2 levels', '250,000', 'info'], ['4 levels', '256 TB of data', 'good']], {m: 0}),
  },
  'write-amplification': {
    hook: 'One wish, many writes.',
    draw: ({q, chain}) => [chain([['1 write', 'info', 0, {z: 21}], ['log', 'bad', 1, {z: 21}], ['page', 'bad', 1, {z: 21}], ['merge\nagain', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'an SSD wears out', 'bad', {z: 21}))],
  },
  'btree-isolation': {
    hook: 'One key, one place, one lock.',
    draw: (p) => p.rows([['B-tree', 'key 7 is in one\nplace: lock it', 'good'], ['LSM-tree', 'key 7 in several\nsegments', 'warn']], {m: 0}),
  },
  'compaction-behind': {
    hook: 'The dishes pile up.',
    draw: ({q, chain}) => [chain([['writes too fast', 'info', 0, {z: 21}], ['segments\npile up', 'bad', 1, {z: 21}], ['disk full,\nreads slow', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'secondary-index': {
    hook: 'One red car, many red cars.',
    draw: (p) => p.rows([['primary key', '1 row', 'info'], ['color = red', 'many rows', 'good']], {m: 0}),
  },
  'heap-file': {
    hook: 'One home, many signs to it.',
    draw: ({q, chain}) => [chain([['index on name', 'info', 0, {z: 21}], ['row in the\nheap file', 'good', 1, {z: 21}], ['index on city', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'indexes hold only a pointer', 'good', {z: 21}))],
  },
  'two-dimensions': {
    hook: 'One ruler, only one side.',
    draw: ({rows, q}) => [rows([['by latitude', 'a strip around the world', 'good'], ['and longitude too', 'look at the whole strip', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'use an R-tree', 'good', {z: 20}))],
  },
  'in-memory-why': {
    hook: 'Not the disk. The packing.',
    draw: (p) => p.rows([['the disk-based DB', 'packs data for the disk', 'warn'], ['the in-memory DB', 'no packing', 'good']], {m: 0}),
  },
};
