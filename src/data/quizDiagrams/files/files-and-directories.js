import {box} from '../kit.js';

export default {
  'atomic-replace': {
    hook: 'Write a copy, then swap.',
    draw: ({steps}) => steps(['create a temp file', 'write the new content', 'fsync()', 'rename() over the old file']),
  },
  'directory-stores': {
    hook: 'A list of names and numbers.',
    draw: (p) => p.rows([['notes.txt', 'inode 24', 'info'], ['photo.png', 'inode 31', 'info']], {heads: ['name','points to'], m: 1}),
  },
  'next-fd': {
    hook: '0, 1, 2 are taken.',
    draw: ({q, cells}) => [cells(['0 in', '1 out', '2 err', '3'], {y: 55, h: 64, hide: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the lowest free number', 'good', {z: 21}))],
  },
  'lseek-offset': {
    hook: 'It moves the finger, not the disk.',
    draw: ({q, chain}) => [chain([['offset 0', 'info', 0, {z: 21}], ['lseek(fd,\n200)', 'gray', 0, {m: 1, z: 21}], ['offset 200', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no disk I/O yet', 'good', {z: 21}))],
  },
  'fork-shares-offset': {
    hook: 'One bookmark for two readers.',
    draw: ({q, chain}) => [chain([['parent fd 3', 'info', 0, {z: 21}], ['same open\nfile entry', 'good', 1, {z: 21}], ['child fd 3', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one shared offset', 'good', {z: 21}))],
  },
  'unlink-zero': {
    hook: 'The last name gone, the file gone.',
    draw: ({q, chain}) => [chain([['2 links', 'info', 0, {z: 21}], ['unlink', 'gray', 0, {m: 1, z: 21}], ['1 link', 'info', 0, {z: 21}], ['unlink', 'gray', 0, {m: 1, z: 21}], ['0: freed', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'dangling-symlink': {
    hook: 'A sign to a house that is gone.',
    draw: ({q, chain}) => [chain([['link', 'info', 0, {z: 21}], ['/tmp/file', 'gray', 0, {m: 1, z: 21}], ['does not exist', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'dangling', 'bad', {z: 21}))],
  },
};
