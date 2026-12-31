import {t, box, arrow, cross, disk, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'vmstat-swap': {
    hook: 'si and so busy = swapping: fix memory first.',
    draw: (p) => [p.term(30, 45, 580, 160, [
      ' r  b    si    so  us sy id wa',
      ' 2  5  5120  6244   8 12 10 70',
      '',
      'problem: {?|memory, it is swapping}',
    ])],
  },
  'iostat-slow': {
    hook: 'Long await and a long queue: the disk is the line.',
    draw: (p) => [p.term(30, 45, 580, 160, [
      'Device  w/s  w_await  aqu-sz  %util',
      'sda     480    95.40   45.80  100.0',
      '',
      '{?|writes queue up and are slow}',
    ])],
  },
  'load-io': {
    hook: 'High wa: they are waiting, not working.',
    draw: (p) => [p.term(30, 45, 580, 160, [
      'load average: 12.10   (4 CPUs)',
      '%Cpu(s): 3 us, 2 sy, 20 id, 74 wa',
      '',
      'next: {?|iostat, processes in D}',
    ])],
  },
  backlog: {
    hook: 'Listening: Recv-Q is the line at the door, Send-Q its size.',
    draw: ({q}) => [
      t(320, 30, 'LISTEN  Recv-Q 129  Send-Q 128  *:80', {m: 1, b: 1, z: 18}),
      ...[0, 1, 2, 3, 4].map((i) => box(40 + i * 62, 90, 52, 60, 'SYN', 'warn', {z: 15})),
      arrow(355, 120, 420, 120, RED), box(430, 80, 180, 80, 'application', 'gray', {z: 19}),
      q(120, 180, 400, 50, box(120, 180, 400, 50, 'accept queue full', 'bad', {z: 18})),
    ],
  },
  'syn-retry': {
    hook: 'Silence = dropped. A reset = nobody home.',
    draw: (p) => [p.term(30, 45, 580, 165, [
      '10:01:01 10.0.0.5 > 10.0.0.9.443: Flags [S]',
      '10:01:02 10.0.0.5 > 10.0.0.9.443: Flags [S]',
      '10:01:04 10.0.0.5 > 10.0.0.9.443: Flags [S]',
      '{?|no reply: something drops the packets}',
    ])],
  },
  'sar-past': {
    hook: 'sar is the diary; top is only today.',
    draw: (p) => [p.cards([
      {top: 'now', big: 'top', sub: 'live'},
      {top: 'now', big: 'vmstat', sub: 'live'},
      {top: 'the past', big: 'sar', sub: '/var/log/sa', hit: 1},
    ], {y: 24, h: 200})],
  },
  'grow-which': {
    hook: 'XFS grows by mount point, ext4 by device.',
    draw: (p) => [p.rows([
      ['XFS', 'xfs_growfs /srv/data'],
      ['ext4', 'resize2fs /dev/vg0/data', 'info', ''],
    ], {lw: 140, rm: 1, heads: ['file system', 'grow with']})],
  },
  'cron-path': {
    hook: 'cron packs light: a tiny PATH.',
    draw: (p) => [p.rows([
      ['your shell', 'long PATH, ~/.bashrc', 'good', ''],
      ['cron', 'short PATH, no bashrc', 'warn'],
    ], {lw: 180, m: 0, heads: ['started by', 'environment']})],
  },
  'grow-disk': {
    hook: 'Outside in: disk, partition, PV, LV.',
    draw: (p) => p.steps([['enlarge disk', 'disk'], ['rescan', 'reload'], ['growpart', 'partition'], ['pvresize', 'database'], ['lvextend -r', 'folder']]),
  },
  'ha-vmotion': {
    hook: 'vMotion moves the living; HA revives.',
    draw: (p) => [p.cards([
      {top: 'host is\nrunning', big: 'vMotion', sub: 'no downtime'},
      {top: 'host has\nfailed', big: 'HA', sub: 'restart', hit: 1},
    ], {y: 24, h: 200})],
  },
  'cpu-ready': {
    hook: 'Ready but not running: the host is crowded.',
    draw: ({q}) => [
      ...[0, 1, 2, 3, 4, 5].map((i) => box(30 + i * 100, 30, 80, 50, 'vCPU', i < 2 ? 'good' : 'warn', {z: 17})),
      t(320, 115, 'many virtual CPUs, two physical ones', {c: GRAY, z: 17}),
      box(220, 130, 90, 45, 'pCPU', 'info', {z: 17}), box(330, 130, 90, 45, 'pCPU', 'info', {z: 17}),
      q(140, 190, 360, 45, box(140, 190, 360, 45, 'fewer vCPUs or fewer machines', 'good', {z: 17})),
    ],
  },
  snapshot: {
    hook: 'A snapshot is a bookmark that keeps getting fatter.',
    draw: ({q}) => [
      disk(40, 60, 150, 110, 'base disk'), arrow(195, 115, 250, 115),
      box(260, 80, 120, 70, 'delta\nweek 1', 'warn', {z: 17}), arrow(385, 115, 420, 115),
      q(430, 40, 190, 150, box(430, 40, 190, 150, 'delta\nmonth 3\nfills the datastore', 'bad', {z: 18})),
    ],
  },
  'shrink-ext4': {
    hook: "Inside first: file system, then volume.",
    draw: (p) => p.steps([['umount', 'unlock'], ['e2fsck -f', 'check'], ['resize2fs', 'folder'], ['lvreduce', 'partition'], ['mount', 'disk']]),
  },
  'xfs-log': {
    hook: "Replay before you erase.",
    draw: (p) => [p.chain([['dirty log', 'warn'], ['mount, umount\nreplays it', 'good', 1], ['xfs_repair', 'info', 0, {m: 1}]], {y: 80, h: 90})],
  },
  'repair-n': {
    hook: "n = no changes.",
    draw: (p) => [p.rows([['xfs_repair -n', 'look only', 'good'], ['xfs_repair', 'repair', 'info', ''], ['xfs_repair -L', 'erase the log', 'bad', '']], {lw: 260, m: 1})],
  },
  'lvextend-r': {
    hook: "-r: resize the file system too.",
    draw: (p) => [p.chain([['volume\ngrows +5G', 'info'], ['file system\ngrows too', 'good', 1], ['df shows it', 'gray']], {y: 80, h: 90})],
  },
  'office-hours': {
    hook: "Hours 9-17 means up to 17:59.",
    draw: (p) => [p.term(30, 45, 580, 165, ["*/10  9-17  *  *  1-5", "", "first run  09:00", "last run   {?|17:50, Mon to Fri}"])],
  },
  'flock': {
    hook: "One lock, one runner.",
    draw: (p) => [p.rows([['01:00 run', 'holds the lock', 'info', ''], ['02:00 run', 'gives up at once', 'warn']], {lw: 220, m: 0})],
  },
  'redirect': {
    hook: "2 joins 1: errors follow the output.",
    draw: (p) => [p.rows([['1  output', 'job.log', 'good', ''], ['2  errors', 'job.log too']], {lw: 220, m: 0, rm: 1})],
  },
  'crond-user': {
    hook: "System files name the user.",
    draw: (p) => [p.term(30, 45, 580, 165, ["# /etc/cron.d/clean", "0 2 * * * /usr/local/bin/clean.sh", "", "{?|missing: the user, e.g. root}"])],
  },
  'cron-allow': {
    hook: "allow exists: the list is everything.",
    draw: (p) => [p.cards([{top: 'bob, listed', big: 'yes', sub: 'crontab -e'}, {top: 'alice, not\nlisted', big: 'no', sub: 'denied', hit: 1}], {y: 24, h: 200})],
  },
  'method-order': {
    hook: "Define, look, narrow, find, change.",
    draw: (p) => p.steps([['define', 'question'], ['look wide', 'search'], ['narrow', 'chip'], ['find process', 'gear'], ['change one', 'edit']]),
  },
  'oom': {
    hook: "No goodbye in the app log? Ask the kernel.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ journalctl -k | grep -i \"out of memory\"", "{?|Out of memory: Killed process 812 (mysqld)}"])],
  },
  'wchan': {
    hook: "wchan = waiting channel.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ ps -eo pid,stat,{?|wchan},cmd", " 4411  D  nfs_wait   cp big /mnt/nfs"])],
  },
  'load-16': {
    hook: "Load against CPUs, never alone.",
    draw: (p) => [p.term(30, 45, 580, 165, ["load average: 6.00", "CPUs: 16", "", "per CPU: {?|0.38, not overloaded}"])],
  },
  'one-cpu': {
    hook: "One thread, one CPU.",
    draw: (p) => [p.term(30, 45, 580, 165, ["CPU  %usr  %idle", "0    100.0    0.0", "1      1.0   99.0", "cause: {?|a single thread}"])],
  },
  'top-threads': {
    hook: "H for tHreads.",
    draw: (p) => [p.cards([{top: 'command\nline', big: 'c'}, {top: 'sort by\nmemory', big: 'M'}, {top: 'threads', big: 'H', hit: 1}, {top: 'each CPU', big: '1'}], {y: 24, h: 200})],
  },
  'htop-tree': {
    hook: "F5: five branches on the tree.",
    draw: (p) => [p.cards([{top: 'search', big: 'F3'}, {top: 'tree', big: 'F5', hit: 1}, {top: 'signal', big: 'F9'}, {top: 'quit', big: 'F10'}], {y: 24, h: 200})],
  },
  'first-line': {
    hook: "Line one is history.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ vmstat 1", " r  b  ... us sy id", " 1  0  ...  3  1 95   <- {?|since boot}", " 6  0  ... 92  7  1   <- now"])],
  },
  'steal': {
    hook: "st = stolen by the host.",
    draw: (p) => [p.term(30, 45, 580, 165, ["%Cpu(s): 40 us, 5 sy, 20 id, 35 st", "", "st: {?|time the hypervisor withheld}"])],
  },
  'sar-net': {
    hook: "-n for network.",
    draw: (p) => [p.rows([['sar -u', 'CPU', 'info', ''], ['sar -dp', 'disks', 'info', ''], ['sar -n DEV', 'network', 'good', 'l']], {lw: 220})],
  },
  'close-wait': {
    hook: "CLOSE-WAIT waits for YOUR close.",
    draw: (p) => [p.chain([['peer sends\nclose', 'info'], ['CLOSE-WAIT', 'warn', 0, {m: 1}], ['program never\ncalls close', 'bad', 1]], {y: 80, h: 90})],
  },
  'ss-p': {
    hook: "p for program.",
    draw: (p) => [p.cards([{top: 'TCP', big: '-t'}, {top: 'listening', big: '-l'}, {top: 'numbers', big: '-n'}, {top: 'program', big: '-p', hit: 1}], {y: 24, h: 200})],
  },
  'syn-rst': {
    hook: "R = rejected right away.",
    draw: (p) => [p.term(30, 45, 580, 165, ["client > server:80  Flags [S]", "server:80 > client  Flags [R.]", "", "{?|refused: nothing listens}"])],
  },
  'util-ssd': {
    hook: "Judge a fast disk by await, not util.",
    draw: (p) => [p.term(30, 45, 580, 165, ["Device   r_await  w_await  %util", "nvme0n1     0.21     0.60  100.0", "", "verdict: {?|keeping up}"])],
  },
  'esxi-vcenter': {
    hook: "ESXi runs, vCenter rules.",
    draw: ({q}) => [q(200, 25, 240, 60, box(200, 25, 240, 60, 'vCenter Server', 'good', {z: 20})), ...[0, 1, 2].map((i) => box(40 + i * 200, 150, 160, 70, 'ESXi host', 'info', {z: 19}) + arrow(320, 90, 120 + i * 200, 145, GRAY))],
  },
  'vcenter-down': {
    hook: "The manager can leave; the workers keep working.",
    draw: ({q}) => [box(230, 25, 180, 55, 'vCenter', 'bad', {z: 19}), cross(440, 52), box(40, 120, 250, 90, 'ESXi host', 'info', {z: 20}), box(350, 120, 250, 90, 'ESXi host', 'info', {z: 20}), q(160, 185, 320, 45, box(160, 185, 320, 45, 'machines keep running', 'good', {z: 17}))],
  },
  'thin': {
    hook: "Thin = pay as you write.",
    draw: ({q}) => [box(40, 45, 560, 60, 'promised to the guest: 100 GB', 'plain', {z: 19}), q(40, 140, 260, 70, box(40, 140, 112, 70, '20 GB\nused', 'good', {z: 17}))],
  },
  'drs': {
    hook: "DRS spreads the weight.",
    draw: (p) => [p.chain([['host A\n90% busy', 'bad'], ['DRS moves\nmachines', 'good', 1], ['A and B\neach 55%', 'info']], {y: 80, h: 90})],
  },
  'svmotion': {
    hook: "Storage vMotion moves the storage.",
    draw: (p) => [p.rows([['vMotion', 'changes the host', 'info', ''], ['Storage vMotion', 'changes the datastore', 'good', 'l']], {lw: 240, m: 0})],
  },
  'balloon': {
    hook: "The balloon inflates when the host is hungry.",
    draw: (p) => [p.chain([['host low\non memory', 'bad', 1], ['balloon grows\nin the guest', 'warn'], ['pages returned\nto the host', 'info', 1]], {y: 80, h: 90})],
  },
  'iv-available': {
    hook: "Available, not free, is the one to read.",
    draw: (p) => [p.term(30, 45, 580, 165, ["      total  free  buff/cache  available", "Mem:  15Gi   1.2Gi 7.7Gi       8.4Gi", "", "for new programs: {?|8.4 GiB}"])],
  },
  'iv-free-low': {
    hook: "Free is idle memory; idle memory is wasted.",
    draw: (p) => [p.term(30, 45, 580, 165, ["free   buff/cache   available", "200Mi  9.5Gi        9Gi", "", "short of memory? {?|no}"])],
  },
  'iv-load': {
    hook: "Load = running, waiting to run, or stuck in D.",
    draw: (p) => [p.chain([["running\non a CPU", "good"], ["waiting\nfor a CPU", "warn"], ["state D\nwaiting on disk", "bad", 1]], {y: 80, h: 90})],
  },
  'iv-threads': {
    hook: "T for threads.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ ps {?|-T} -p 1234", " PID  SPID  CMD", "1234  1234  java", "1234  1240  java"])],
  },
  'iv-df-du': {
    hook: "df counts blocks, du counts names.",
    draw: (p) => [p.term(30, 45, 580, 165, ["df /var   : 95% used", "du /var   : much less", "", "check: {?|lsof +L1}"])],
  },
  'iv-inodes': {
    hook: "Out of inodes: space left, no name tags left.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ df -h /data   ->  40% used", "$ touch x       ->  No space left", "", "check: {?|df -i}"])],
  },
  'iv-restart': {
    hook: "Read why before you restart.",
    draw: (p) => [p.chain([["service\nstarts", "info"], ["exits with\nan error", "bad"], ["restarted by\nsystemd", "warn"], ["journalctl -u", "good", 1]], {y: 80, h: 90})],
  },
  'iv-dns': {
    hook: "IP works, name fails: DNS.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ curl http://web01     -> cannot resolve", "$ curl http://10.0.0.5  -> 200 OK", "", "broken: {?|name resolution}"])],
  },
  'iv-timeout': {
    hook: "Timeout = silence; refused = an answer.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ getent hosts web01  -> 10.0.0.5", "$ nc -zv web01 443    -> timed out", "", "likely: {?|packets dropped}"])],
  },
  'iv-lvm': {
    hook: "PV, VG, LV: disks, pool, slice.",
    draw: (p) => p.steps([['PV', 'disk'], ['VG', 'database'], ['LV', 'partition'], ['file system', 'folder'], ['mount', 'check']]),
  },
  'iv-boot': {
    hook: "-1 = one boot back.",
    draw: (p) => [p.term(30, 45, 580, 165, ["$ journalctl --list-boots", "-1  yesterday 08:00 - 03:12", " 0  today 03:15 - now", "before the crash: journalctl {?|-b -1}"])],
  },
  'iv-timer': {
    hook: "Timers write their diary in the journal.",
    draw: (p) => [p.chain([["job.timer", "info"], ["job.service\nfails", "bad"], ["output in\nthe journal", "good", 1]], {y: 80, h: 90})],
  },
  'iv-oom': {
    hook: "Highest score goes first.",
    draw: (p) => [p.chain([["RAM and swap\nfull", "bad"], ["OOM killer\nscores processes", "warn"], ["highest score\nis killed", "good", 1]], {y: 80, h: 90})],
  },
};
