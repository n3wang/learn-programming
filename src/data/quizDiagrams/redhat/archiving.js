import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'list': {
    hook: '-t = Table of contents: read the list, unpack nothing.',
    draw: (p) => p.cards([
      {top: 'pack files\ninto the archive', big: '-c', sub: 'Create'},
      {top: 'take files\nout', big: '-x', sub: 'eXtract'},
      {top: 'only look\ninside', big: '-t', sub: 'Table of contents', hit: 1},
      {top: 'show names\nwhile working', big: '-v', sub: 'Verbose'},
    ], {mark: true}),
  },
  'bzip2': {
    hook: 'z = gZip, small j = bzip2, big J = the big squeeze (xz).',
    draw: (p) => p.cards([
      {top: 'gzip  .tar.gz', big: '-z', sub: 'fastest, largest'},
      {top: 'bzip2  .tar.bz2', big: '-j', sub: 'middle', hit: 1},
      {top: 'xz  .tar.xz', big: '-J', sub: 'slowest, smallest'},
    ], {mark: true, hide: ['big']}),
  },
  'extract-location': {
    hook: 'tar drops the leading /, so files land under where you stand.',
    draw: ({q, back}) => [
      box(20, 30, 190, 80, 'etc.tar.gz\nholds  etc/hosts', 'warn', {m: 1}),
      t(115, 135, 'no leading /', {c: AMBER, b: 1}),
      t(320, 50, 'cd /tmp', {m: 1, z: 18, b: 1}), t(320, 100, 'tar -xzf', {m: 1, z: 16}), arrow(220, 72, 420, 72),
      folder(430, 20, 190, 210, '/tmp'),
      q(445, 75, 160, 140, folder(445, 75, 160, 140, 'etc/', 'info'), box(460, 130, 130, 60, 'hosts', 'good', {m: 1, z: 18})),
      box(20, 165, 190, 60, '/etc/hosts', 'gray', {m: 1}),
      back(t(320, 200, 'not touched', {c: GREEN, b: 1, z: 17}), tick(240, 195)),
    ],
  },
  'rsync-slash': {
    hook: 'Slash = pour out the contents. No slash = send the whole box.',
    draw: ({q}) => [
      box(20, 20, 270, 90, 'rsync -av /data/  …\n(slash)', 'info', {m: 1}), arrow(295, 65, 350, 65),
      q(360, 20, 260, 90, box(360, 20, 260, 90, '/srv/data/a.txt\ncontents only', 'good', {m: 1})),
      box(20, 140, 270, 90, 'rsync -av /data  …\n(no slash)', 'gray', {m: 1}), arrow(295, 185, 350, 185),
      q(360, 140, 260, 90, box(360, 140, 260, 90, '/srv/data/data/a.txt\nthe directory itself', 'gray', {m: 1})),
    ],
  },
  'rsync-vs-scp': {
    hook: 'rsync = Remote SYNC: after night one it sends only the differences.',
    draw: ({q, back}) => [
      t(320, 30, 'Night 2: 1000 files, 3 changed', {z: 18, b: 1}),
      t(20, 85, 'scp', {a: 'start', z: 20, b: 1, m: 1}), box(100, 60, 520, 40, 'sends 1000 files again', 'bad'),
      t(20, 155, 'rsync', {a: 'start', z: 20, b: 1, m: 1}),
      q(100, 130, 520, 40, box(100, 130, 36, 40, '3', 'good', {z: 18}), t(150, 156, 'only the changed files and parts', {a: 'start', z: 17, c: GREEN, b: 1})),
      back(t(320, 218, 'Both travel encrypted over SSH.', {c: GRAY})),
    ],
  },
  'rsync-delete': {
    hook: '--delete makes a mirror: gone from the source, gone from the copy.',
    draw: ({q, back}) => [
      folder(30, 15, 220, 220, 'source'), folder(390, 15, 220, 220, 'destination', 'info'),
      ...['a.txt', 'b.txt'].flatMap((s, i) => [box(60, 70 + i * 50, 160, 38, s, 'plain', {m: 1}), box(420, 70 + i * 50, 160, 38, s, 'plain', {m: 1})]),
      t(140, 198, '(old.txt was removed)', {c: GRAY, z: 14}),
      arrow(260, 110, 380, 110, BLUE), t(320, 98, '--delete', {m: 1, b: 1, c: BLUE}),
      q(420, 170, 160, 48, box(420, 170, 160, 48, 'old.txt', 'bad', {m: 1}), cross(560, 194, 9)),
      back(t(320, 190, 'test with -n', {c: AMBER, b: 1})),
    ],
  },
};
