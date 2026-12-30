import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, cross, curve, dot, line, t, tick} from '../kit.js';

// Small helpers for wiring pictures.
const tag = (x, y, s, c = INK, z = 16, a = 'middle') => t(x, y, s, {c, z, b: 1, a});
const wire = (d, c = INK, w = 3) => curve(d, c, {w, plain: 1});
const gate = (x, y) =>
  `<path d="M${x} ${y - 24}L${x + 42} ${y}L${x} ${y + 24}Z" fill="#dbeafe" stroke="${BLUE}" stroke-width="2"/>`;
/** Square-ish wave from a list of 0/1 levels. */
const wave = (x, y, levels, step, high = 30, c = INK) =>
  wire(levels.map((v, i) => `${i ? 'L' : 'M'}${x + i * step} ${y - v * high}H${x + (i + 1) * step}`).join(''), c);
const resistor = (x, y) => wire(`M${x} ${y}v8l10 5l-20 10l20 10l-20 10l10 5v8`, INK, 2.5);
/** A shorter one, 34 high, for crowded pictures. */
const shunt = (x, y) => wire(`M${x} ${y}v5l8 3l-16 6l16 6l-16 6l8 3v5`, INK, 2.5);

export default {
  // ---- 3.1 differential signals and connections
  'noise-common': {
    hook: 'Noise common to both wires subtracts out.',
    draw: ({q}) => [
      gate(30, 110), wire('M72 98H430'), wire('M72 122H430'), box(430, 80, 90, 60, 'A − B', 'gray', {z: 18}),
      [160, 250, 340].map((x) => curve(`M${x} 38l10 20l-16 4l12 24`, AMBER, {w: 3})),
      tag(250, 160, 'the same hit on both wires', AMBER, 15),
      q(140, 180, 360, 50, box(140, 180, 360, 50, '(A + n) − (B + n) = A − B', 'good', {z: 19})),
    ],
  },
  'diff-bit': {
    hook: 'Only the difference counts.',
    draw: ({q}) => [
      box(30, 30, 170, 60, 'A = 1.45 V', 'info', {z: 19}), box(30, 110, 170, 60, 'B = 1.15 V', 'info', {z: 19}),
      box(250, 70, 150, 60, '+ 0.8 V noise\non both', 'warn', {z: 15}), arrow(204, 60, 248, 90), arrow(204, 140, 248, 110),
      arrow(404, 100, 446, 100),
      q(450, 70, 170, 60, box(450, 70, 170, 60, 'A − B = +0.30 V', 'good', {z: 17})),
    ],
  },
  'diff-emi': {
    hook: 'Equal and opposite currents, side by side, cancel.',
    draw: ({q}) => [
      arrow(60, 80, 580, 80, BLUE), arrow(580, 116, 60, 116, RED), tag(320, 66, '+I', BLUE, 18), tag(320, 144, '−I', RED, 18),
      q(130, 165, 380, 60, box(130, 165, 380, 60, 'far away the two fields\nnearly cancel', 'good', {z: 17})),
    ],
  },
  stub: {
    hook: 'A side branch on a fast line reflects.',
    draw: ({q}) => [
      gate(30, 70), wire('M72 70H540'), gate(540, 70), wire('M320 70V170'), gate(320, 190), dot(320, 70, INK, 6),
      q(40, 140, 250, 76, box(40, 140, 250, 76, 'a stub: part of the edge bounces,\nso shorten or remove it', 'good', {z: 15})),
    ],
  },
  'split-drivers': {
    hook: 'One driver per line, one termination per line.',
    draw: ({q}) => [
      box(20, 90, 90, 60, 'source', 'gray'), box(520, 20, 100, 70, 'group\none', 'gray'), box(520, 160, 100, 70, 'group\ntwo', 'gray'),
      q(130, 20, 370, 210,
        gate(170, 55), gate(170, 195), wire('M110 120H140V55H170'), wire('M140 120V195H170'),
        wire('M212 55H520'), wire('M212 195H520'), resistor(470, 55), resistor(470, 141),
        tag(330, 130, 'two terminated lines, no branch', GREEN, 16)),
    ],
  },
  // ---- 3.2 lumped or distributed
  'rise-def': {
    hook: 'Rise time runs from 10 % to 90 %.',
    draw: ({q}) => [
      wire('M40 200H200C260 200 280 50 340 50H600'),
      line(40, 185, 600, 185, GRAY, {w: 1.5, d: 1}), line(40, 65, 600, 65, GRAY, {w: 1.5, d: 1}),
      q(40, 40, 110, 40, tag(96, 58, '90 %', GREEN, 18)), q(40, 190, 110, 40, tag(96, 215, '10 %', GREEN, 18)),
      line(232, 225, 312, 225, AMBER, {w: 3}), tag(272, 244, 'rise time', AMBER, 14),
    ],
  },
  'edge-length': {
    hook: 'Edge length = rise time ÷ delay per cm.',
    draw: ({q}) => [
      wire('M40 150H160L460 60H600'), line(160, 180, 460, 180, AMBER, {w: 4}), tag(310, 205, '2 ns edge on FR4 (60 ps/cm)', INK, 16),
      q(190, 20, 240, 44, box(190, 20, 240, 44, 'about 33 cm long', 'good', {z: 19})),
    ],
  },
  'lumped-limit': {
    hook: 'Under about 20 % of the edge length: one node.',
    draw: ({q}) => [
      tag(320, 36, '1 ns edge: about 17 cm long', INK, 17), box(40, 60, 560, 46, '', 'gray'), box(40, 60, 112, 46, '20 %', 'info'),
      q(40, 130, 330, 60, box(40, 130, 330, 60, 'lumped up to about 3.4 cm', 'good', {z: 18})),
    ],
  },
  'tlt-rule': {
    hook: 'Terminate when the edge is shorter than the round trip.',
    draw: ({q}) => [
      gate(40, 60), wire('M82 60H540'), gate(540, 60), tag(320, 40, 'one-way delay Td', GRAY, 15),
      q(150, 130, 340, 60, box(150, 130, 340, 60, 'terminate if Trise < 2 × Td', 'good', {z: 20})),
    ],
  },
  thevenin: {
    hook: 'Two resistors in parallel, as the signal sees them.',
    draw: ({q}) => [
      wire('M40 125H420'), box(120, 105, 120, 40, '50 Ω line', 'gray'), gate(420, 125),
      wire('M360 49V125'), wire('M360 125V201'), tag(348, 52, 'supply', GRAY, 14, 'end'), tag(348, 206, 'ground', GRAY, 14, 'end'),
      q(375, 40, 200, 60, box(385, 48, 120, 44, '100 Ω', 'good', {z: 19})),
      q(375, 155, 200, 60, box(385, 158, 120, 44, '100 Ω', 'good', {z: 19})),
    ],
  },
  'series-slow': {
    hook: 'A small resistor softens the edge.',
    draw: ({q}) => [
      gate(30, 80), wire('M72 80H540'), gate(540, 80), tag(320, 40, 'edge too fast for this short run', RED, 15),
      wire('M40 210H90L110 150H170'), arrow(200, 180, 260, 180), wire('M290 210H330L400 150H460', GREEN),
      q(95, 90, 200, 44, box(95, 90, 200, 44, 'resistor at the driver', 'good', {z: 15})),
    ],
  },
  // ---- 3.3 clocks
  'skew-share': {
    hook: 'Judge a delay against the clock period.',
    draw: ({rows}) => rows([
      ['32.768 kHz, period 30.5 µs', '5 ns is 0.016 %', 'good'],
      ['100 MHz, period 10 ns', '5 ns is 50 %', 'bad'],
    ], {lw: 300, m: 0, heads: ['clock', 'one buffer delay']}),
  },
  'clock-tree': {
    hook: 'Give each distant group its own buffer output.',
    draw: ({q}) => [
      box(20, 95, 90, 60, 'clock', 'gray'), [20, 100, 180].map((y, i) => box(510, y, 110, 50, `group ${i + 1}`, 'gray')),
      q(140, 10, 350, 230,
        [45, 125, 205].map((y) => [gate(190, y), wire(`M232 ${y}H510`), shunt(470, y)]),
        wire('M110 125H190'), wire('M150 125V45H190'), wire('M150 125V205H190')),
    ],
  },
  serpentine: {
    hook: 'The wiggle adds length, so both arrive together.',
    draw: ({q}) => [
      box(20, 90, 90, 70, 'clock', 'gray'), box(520, 20, 100, 50, 'load A', 'gray'), box(520, 180, 100, 50, 'load B', 'gray'),
      wire('M110 105H200V45H520'), tag(360, 34, 'long path', GRAY, 14),
      q(120, 110, 390, 110, wire('M110 145H190V205H250V165H270V205H290V165H310V205H330V165H350V205H520', GREEN), tag(330, 140, 'serpentine', GREEN, 17)),
    ],
  },
  zdb: {
    hook: 'A PLL lines the output up with the input.',
    draw: ({q}) => [
      box(20, 90, 110, 60, 'clock in', 'gray'), box(510, 90, 110, 60, 'clock out', 'gray'),
      arrow(134, 120, 216, 120), arrow(424, 120, 506, 120),
      q(220, 90, 200, 60, box(220, 90, 200, 60, 'PLL', 'good', {z: 24})),
      tag(320, 200, 'output edge at the same moment as the input edge', GRAY, 15),
    ],
  },
  // ---- 3.4 serial data
  'sync-drift': {
    hook: 'Two clocks never agree exactly, so keep frames short.',
    draw: ({q}) => [
      wave(20, 90, [1, 0, 1, 0, 1, 1, 0, 1, 0, 1], 60, 40),
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => arrow(110 + i * 60 + i * 4, 140, 110 + i * 60 + i * 4, 98, i > 5 ? RED : GREEN)),
      q(110, 170, 420, 60, box(110, 170, 420, 60, 'sample points creep off the bit centres', 'good', {z: 18})),
    ],
  },
  manchester: {
    hook: 'A transition in every bit costs bandwidth.',
    draw: ({q}) => [
      tag(70, 60, 'NRZ', INK, 17), wave(130, 75, [1, 1, 1, 0], 110, 36),
      tag(70, 140, 'Manchester', INK, 17), wave(130, 155, [0, 1, 0, 1, 0, 1, 1, 0], 55, 36, BLUE),
      q(160, 185, 360, 46, box(160, 185, 360, 46, 'up to twice as many transitions', 'good', {z: 18})),
    ],
  },
  rll: {
    hook: 'No transitions, no clock to recover.',
    draw: ({q}) => [
      tag(100, 56, 'raw data', INK, 17), wave(180, 70, [1, 0, 0, 0, 0, 0, 0, 0], 55, 34, RED), tag(430, 100, 'a long flat run', RED, 15),
      q(20, 125, 600, 106, tag(100, 176, 'encoded', INK, 17), wave(180, 190, [1, 0, 1, 1, 0, 1, 0, 0], 55, 34, GREEN), tag(400, 224, 'run length limited', GREEN, 16)),
    ],
  },
  multidrop: {
    hook: 'Multidrop: one talker. Multipoint: many talkers.',
    draw: ({q}) => [
      box(20, 70, 80, 50, 'T', 'info', {z: 22}), wire('M100 95H600'),
      [220, 370, 520].map((x) => [wire(`M${x} 95V140`), box(x - 35, 140, 70, 44, 'R', 'gray', {z: 20})]),
      q(220, 195, 200, 46, box(220, 195, 200, 46, 'multidrop', 'good', {z: 20})),
    ],
  },
  'half-duplex': {
    hook: 'Both directions, taking turns.',
    draw: ({q}) => [
      box(20, 60, 120, 110, 'radio A', 'gray'), box(500, 60, 120, 110, 'radio B', 'gray'),
      arrow(146, 90, 494, 90, BLUE), tag(320, 78, 'first A talks', BLUE, 15), arrow(494, 140, 146, 140, GREEN), tag(320, 160, 'then B talks', GREEN, 15),
      q(200, 185, 240, 46, box(200, 185, 240, 46, 'half duplex', 'good', {z: 20})),
    ],
  },
  preamble: {
    hook: 'The preamble wakes and aligns the receiver.',
    draw: ({q}) => [
      box(30, 80, 160, 70, '1010 1010', 'warn', {z: 19, m: 1}), box(194, 80, 120, 70, 'address', 'gray'), box(318, 80, 200, 70, 'payload', 'gray'), box(522, 80, 90, 70, 'check', 'gray'),
      q(30, 170, 330, 60, box(30, 170, 330, 60, 'receiver settles and locks its PLL', 'good', {z: 15})),
    ],
  },
  // ---- 3.5 buses on the board
  'parity-two': {
    hook: 'Parity sees an odd number of flips only.',
    draw: ({q}) => [
      tag(70, 62, 'sent', INK, 17), ['1', '0', '1', '1', '0'].map((b, i) => box(140 + i * 70, 35, 60, 44, b, i === 4 ? 'warn' : 'info', {z: 20, m: 1})),
      tag(70, 132, 'received', INK, 17), ['1', '1', '0', '1', '0'].map((b, i) => box(140 + i * 70, 105, 60, 44, b, i === 1 || i === 2 ? 'bad' : i === 4 ? 'warn' : 'info', {z: 20, m: 1})),
      tag(520, 62, 'last = parity', AMBER, 14),
      q(120, 175, 400, 56, box(120, 175, 400, 56, 'still even parity: not detected', 'good', {z: 19})),
    ],
  },
  'i2c-pull': {
    hook: 'Chips pull low; resistors pull high.',
    draw: ({q}) => [
      line(120, 30, 420, 30, RED, {w: 3}), tag(450, 36, 'supply', RED, 15, 'start'), wire('M200 30V44'), wire('M200 100V140'), wire('M60 140H600'), tag(620, 130, 'SDA', INK, 15, 'end'),
      wire('M280 140V170'), box(220, 170, 120, 40, 'chip', 'gray'), arrow(280, 212, 280, 240, INK, {w: 3}), tag(330, 232, 'pulls low', BLUE, 14, 'start'),
      q(130, 45, 140, 52, resistor(200, 44), tag(216, 76, 'Rpu', GREEN, 17, 'start')),
    ],
  },
  'i2c-order': {
    hook: 'Start, who, which way, ack, data, ack.',
    draw: (p) =>
      p.steps([
        ['Start: SDA\nfalls first', 'play'],
        ['Send the\naddress', 'search'],
        ['Send the\nread/write bit', 'edit'],
        ['Target answers\nACK', 'check'],
        ['Send the\ndata byte', 'upload'],
        ['Data is\nACKed', 'check'],
      ]),
  },
  'spi-select': {
    hook: 'One select wire per subordinate.',
    draw: ({q}) => [
      box(20, 40, 130, 160, 'manager', 'info'), box(480, 30, 140, 70, 'sensor', 'gray'), box(480, 140, 140, 70, 'memory', 'gray'),
      q(160, 30, 310, 190, arrow(154, 66, 476, 66, GREEN), tag(315, 56, 'SS A', GREEN, 17), arrow(154, 176, 476, 176, GRAY), tag(315, 166, 'SS B (idle)', GRAY, 17), tag(315, 125, 'no address is sent', INK, 16)),
    ],
  },
  'spi-wires': {
    hook: 'Three shared wires plus one select each.',
    draw: ({rows}) => rows([
      ['SCLK, MOSI, MISO', '3 shared', 'info'],
      ['select lines for 3 chips', '+ 3', 'info'],
      ['total signal wires', '6', 'good'],
    ], {lw: 340, m: 0}),
  },
  'serdes-clock': {
    hook: 'At gigabit rates the clock travels inside the data.',
    draw: ({q}) => [
      box(20, 90, 130, 70, 'serializer', 'info'), box(490, 90, 130, 70, 'deserializer', 'info'),
      wire('M150 112H490'), wire('M150 138H490'), tag(320, 80, 'one differential pair', GRAY, 15),
      q(150, 165, 340, 60, box(150, 165, 340, 60, 'clock recovered from\nthe data edges', 'good', {z: 17})),
    ],
  },
  // ---- 3.6 cables
  'rs485-term': {
    hook: 'Terminate the two ends, nowhere else.',
    draw: ({q}) => [
      wire('M60 80H580'), wire('M60 140H580'),
      [140, 260, 380, 500].map((x) => [wire(`M${x} 80V180`), box(x - 40, 180, 80, 40, 'node', 'gray')]),
      q(20, 70, 70, 80, resistor(60, 80), tag(52, 58, 'R', GREEN, 18)),
      q(550, 70, 70, 80, resistor(580, 80), tag(588, 58, 'R', GREEN, 18)),
    ],
  },
  'can-arbitration': {
    hook: 'Dominant 0 wins; the other node backs off.',
    draw: ({q}) => [
      tag(100, 55, 'node A', INK, 17), ['0', '0', '1', '0'].map((b, i) => box(170 + i * 80, 30, 70, 40, b, 'info', {z: 20, m: 1})),
      tag(100, 115, 'node B', INK, 17), ['0', '0', '1', '1'].map((b, i) => box(170 + i * 80, 90, 70, 40, b, 'info', {z: 20, m: 1})),
      tag(100, 175, 'bus', INK, 17),
      q(170, 150, 310, 92, ['0', '0', '1', '0'].map((b, i) => box(170 + i * 80, 150, 70, 40, b, 'gray', {z: 20, m: 1})),
        box(170, 198, 310, 42, 'A wins at the fourth bit', 'good', {z: 18})),
    ],
  },
  'rs232-swing': {
    hook: 'A wide swing buys noise margin without a pair.',
    draw: ({q}) => [
      line(60, 125, 590, 125, GRAY, {w: 1.5, d: 1}), tag(40, 130, '0 V', GRAY, 14),
      wave(80, 205, [1, 0, 0, 1, 0, 1], 80, 160),
      q(150, 90, 340, 60, box(150, 90, 340, 60, '±5 V to ±15 V swings', 'good', {z: 21})),
    ],
  },
  'rs232-order': {
    hook: 'Request, clear, ready, then talk.',
    draw: (p) =>
      p.steps([
        ['Host raises\nRTS', 'upload'],
        ['Peripheral raises\nCTS', 'check'],
        ['Host raises\nDTR', 'play'],
        ['Data goes out\non TD', 'mail'],
      ]),
  },
  'sata-storage': {
    hook: 'SATA: inside the box, to the drives.',
    draw: ({rows}) => rows([
      ['drive inside the computer', 'SATA', 'good'],
      ['plug-in card on the board', 'PCIe', 'info', ''],
      ['external drive on a cable', 'USB', 'info', ''],
    ], {lw: 320, m: 0}),
  },
  'pcie-lanes': {
    hook: 'More lanes, more throughput.',
    draw: ({q}) => [
      box(20, 30, 100, 190, 'host', 'gray'), box(520, 30, 100, 190, 'card', 'gray'),
      [50, 80].map((y) => arrow(124, y, 516, y, BLUE)), tag(320, 40, '1 lane', BLUE, 15),
      q(130, 100, 380, 125, [115, 140, 165, 190].map((y) => arrow(124, y, 516, y, GREEN)), tag(320, 220, 'x4, x8, x16', GREEN, 18)),
    ],
  },
  'eth-magnetics': {
    hook: 'Transformers pass the signal, not the ground difference.',
    draw: ({q}) => [
      box(20, 80, 100, 90, 'hub', 'gray'), box(520, 80, 100, 90, 'host', 'gray'), wire('M120 110H520'), wire('M120 140H520'),
      [170, 440].map((x) => box(x, 95, 40, 60, '‖', 'warn', {z: 26})),
      q(110, 185, 420, 52, box(110, 185, 420, 52, 'isolation and common-mode rejection', 'good', {z: 18})),
    ],
  },
  // ---- 3.7 wireless, fiber, JTAG
  'ble-choice': {
    hook: 'Sleep most of the time: years on a coin cell.',
    draw: ({rows}) => rows([
      ['a few bytes now and then,\non a coin cell', 'Bluetooth LE', 'good'],
      ['internet access at high rate', 'WiFi', 'info', ''],
      ['headset audio', 'Bluetooth', 'info', ''],
    ], {lw: 330, m: 0, z: 18}),
  },
  'zigbee-roles': {
    hook: 'Routers extend the mesh; end devices do not.',
    draw: ({q}) => [
      box(20, 100, 80, 50, 'ZC', 'info', {z: 20}), box(200, 100, 80, 50, '?', 'gray', {z: 20}), box(380, 100, 80, 50, '?', 'gray', {z: 20}), box(540, 100, 80, 50, 'ZED', 'gray', {z: 20}),
      [100, 280, 460].map((x) => line(x + 4, 125, x + 96 - (x === 460 ? 16 : 0), 125, GRAY, {d: 1})),
      q(194, 94, 272, 62, box(200, 100, 80, 50, 'ZR', 'good', {z: 20}), box(380, 100, 80, 50, 'ZR', 'good', {z: 20}), line(284, 125, 376, 125, GREEN, {d: 1})),
      tag(320, 200, 'who can pass traffic on to others?', INK, 16),
    ],
  },
  'go-far': {
    hook: 'Far and fast means glass.',
    draw: ({rows}) => rows([
      ['PCIe on a board', '50 cm', 'info', ''],
      ['Ethernet on copper', '100 m', 'info', ''],
      ['10 km at 100 Gbit/s', 'optical fiber', 'good'],
    ], {lw: 320, m: 0}),
  },
  'jtag-chain': {
    hook: 'Data threads through; clock and mode are shared.',
    draw: ({q}) => [
      [140, 300, 460].map((x, i) => box(x, 110, 110, 60, `chip ${i + 1}`, 'gray')),
      line(60, 40, 560, 40, GRAY, {w: 2}), tag(40, 46, 'TCK', GRAY, 14), [195, 355, 515].map((x) => arrow(x, 40, x, 106, GRAY, {w: 2})),
      tag(40, 146, 'TDI', INK, 15), tag(605, 225, 'TDO', INK, 15),
      q(70, 102, 560, 133,
        arrow(62, 140, 136, 140, GREEN), arrow(252, 140, 296, 140, GREEN), arrow(412, 140, 456, 140, GREEN),
        wire('M570 140H605V205', GREEN), tag(320, 215, 'TDO of one into TDI of the next', GREEN, 16)),
    ],
  },
  'boundary-scan': {
    hook: 'Test the solder and traces without probes.',
    draw: ({q}) => [
      box(40, 70, 150, 110, 'chip A\ndrives pins', 'info'), box(450, 70, 150, 110, 'chip B\nreads pins', 'info'),
      wire('M190 95H450'), wire('M190 125H300'), wire('M340 125H450'), wire('M190 155H450'), cross(320, 125), tick(320, 90, 9),
      q(180, 190, 280, 46, box(180, 190, 280, 46, 'finds opens and shorts', 'good', {z: 19})),
    ],
  },
};
