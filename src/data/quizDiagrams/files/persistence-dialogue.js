import {t, box} from '../kit.js';

export default {
  'survive-crash': {
    hook: 'RAM forgets, the disk must not.',
    draw: ({rows}) => [t(320, 32, 'power off', {b: 1, z: 19, w: 600}), rows([['memory', 'empty, and that is fine', 'gray'], ['disk', 'must still be there', 'good']], {heads: ['', ''], m: 0})],
  },
  'partial-updates': {
    hook: 'Half done, and it stays half done.',
    draw: (p) => p.rows([['crash, RAM', 'restart clean', 'gray'], ['crash, disk', 'half an update\nstays there', 'bad']], {m: 0}),
  },
  'ffs-and-lfs': {
    hook: 'Know your disk.',
    draw: (p) => p.rows([['FFS', 'locality: related\nthings near', 'good'], ['LFS', 'long sequential writes', 'good']], {m: 0}),
  },
  'flash-old-ideas': {
    hook: 'New chip, old tricks.',
    draw: ({q, chain}) => [chain([['log-structured\ndisk', 'info', 0, {z: 21}], ['log inside\nthe FTL', 'good', 1, {z: 21}], ['flash', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'locality and write cost still matter', 'good', {z: 21}))],
  },
  'device-layer': {
    hook: 'The floors below the file system.',
    draw: ({q, chain}) => [chain([['file\nsystem', 'info', 0, {z: 21}], ['checksums,\nRAID', 'good', 1, {z: 21}], ['disk\nscheduling', 'good', 1, {z: 21}], ['disk', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'forever': {
    hook: 'Forever is a long time.',
    draw: ({q, chain}) => [chain([['photos, letters, junk', 'info', 0, {z: 21}], ['must stay for years', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'durable storage is a high bar', 'good', {z: 21}))],
  },
};
