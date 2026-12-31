export default {
  systemd: {
    hook: 'Seven and eight: RHEL 7, Debian 8.',
    draw: (p) => [p.rows([
      ['Red Hat', 'RHEL 7, 2014'],
      ['Debian', 'Debian 8, 2015'],
    ], {lw: 220, m: 0, rm: 0, heads: ['family', 'first with systemd']})],
  },
  'yum-era': {
    hook: 'No systemctl? Think six or older.',
    draw: (p) => [p.rows([
      ['init scripts', 'CentOS 6', 'warn'],
      ['systemd', 'CentOS 7 and later', 'good', ''],
    ], {lw: 220, m: 0, heads: ['starts services with', 'versions']})],
  },
  'stream-model': {
    hook: 'Linux copied after; Stream flows ahead.',
    draw: (p) => [p.rows([
      ['CentOS Linux', 'after RHEL', 'gray', ''],
      ['CentOS Stream', 'before RHEL'],
    ], {lw: 250, m: 0, heads: ['model', 'receives changes']})],
  },
  'rsyslog-gone': {
    hook: 'Bookworm reads the journal, not syslog.',
    draw: (p) => [p.cards([
      {top: 'Debian 10', big: '2019', sub: 'rsyslog'},
      {top: 'Debian 11', big: '2021', sub: 'rsyslog'},
      {top: 'Debian 12', big: '2023', sub: 'journal only', hit: 1},
    ], {y: 24, h: 200, hide: ['sub']})],
  },
};
