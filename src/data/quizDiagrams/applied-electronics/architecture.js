import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';

// Small helpers for block-diagram pictures.
const amp = (x, y, label = 'G') =>
  `<path d="M${x} ${y - 30}L${x + 56} ${y}L${x} ${y + 30}Z" fill="#dbeafe" stroke="${BLUE}" stroke-width="2"/>` +
  t(x + 20, y + 6, label, {z: 17, b: 1});
const tag = (x, y, s, c = INK, z = 16, a = 'middle') => t(x, y, s, {c, z, b: 1, a});

export default {
  // ---- mostly digital
  'quantize-near': {
    hook: 'Turn it into numbers next to the source.',
    draw: ({q}) => [
      box(20, 95, 110, 60, 'sensor', 'gray'), box(490, 95, 130, 60, 'controller', 'gray'),
      line(130, 125, 490, 125, INK, {w: 3}), tag(310, 190, '2 m of noisy cable', RED),
      [200, 290, 380].map((x) => curve(`M${x} 66l10 20l-16 4l12 24`, AMBER, {w: 3})),
      q(140, 20, 340, 40, box(140, 20, 340, 40, 'amplify + convert at the sensor end', 'good', {z: 16})),
    ],
  },
  'analog-vs-dsp': {
    hook: 'Numbers do not drift with tolerance or temperature.',
    draw: ({q}) => [
      tag(150, 30, 'analog filter'), box(30, 45, 240, 70, 'R ±1%, C ±10%,\nop-amp offset and noise', 'warn', {z: 16}),
      tag(150, 150, 'unit 1, unit 2, unit 3…', GRAY, 15),
      q(30, 165, 240, 60, box(30, 165, 240, 60, 'each a bit different', 'bad', {z: 17})),
      tag(480, 30, 'ADC + digital filter'), box(360, 45, 240, 70, 'the response is\na list of numbers', 'info', {z: 16}),
      tag(480, 150, 'unit 1, unit 2, unit 3…', GRAY, 15),
      q(360, 165, 240, 60, box(360, 165, 240, 60, 'all the same', 'good', {z: 20})),
    ],
  },
  'board-link': {
    hook: 'Differential data, checked for errors; each board regulates itself.',
    draw: ({q}) => [
      box(20, 60, 150, 130, 'board A', 'gray'), box(470, 60, 150, 130, 'board B', 'gray'),
      tag(320, 222, 'grounds differ by a little; raw DC sags', GRAY, 15),
      q(180, 50, 280, 150, arrow(172, 90, 466, 90, BLUE), arrow(172, 112, 466, 112, BLUE), tag(320, 76, 'differential + CRC', BLUE),
        box(190, 140, 110, 48, 'local\nregulator', 'good', {z: 14}), box(340, 140, 110, 48, 'local\nregulator', 'good', {z: 14})),
    ],
  },
  nyquist: {
    hook: 'Faster than twice the bandwidth.',
    draw: ({q}) => [
      line(40, 150, 600, 150, GRAY, {w: 2}), box(40, 80, 160, 70, 'signal\n0 to 20 kHz', 'info'),
      dot(360, 150, RED, 7), tag(360, 180, '40 kHz', RED),
      q(370, 70, 230, 60, box(370, 70, 230, 60, 'sample above this', 'good', {z: 19})),
      q(40, 190, 560, 44, box(40, 190, 560, 44, 'below it, content folds back as an alias', 'bad', {z: 17})),
    ],
  },
  'adc-triangle': {
    hook: 'Bits, rate, power: push two and pay with the third.',
    draw: ({q}) => [
      box(250, 15, 140, 56, 'bits ↑', 'info', {z: 20}), box(60, 175, 180, 56, 'conversion rate ↑', 'info', {z: 17}),
      line(270, 72, 170, 172, GRAY), line(370, 72, 470, 172, GRAY), line(240, 203, 400, 203, GRAY),
      q(400, 175, 180, 56, box(400, 175, 180, 56, 'power ↑', 'bad', {z: 20})),
    ],
  },
  mixer: {
    hook: 'Mix down first: convert the message, not the carrier.',
    draw: ({q}) => [
      box(30, 30, 150, 56, 'carrier\n2 GHz', 'warn'), arrow(182, 58, 268, 58),
      `<circle cx="300" cy="58" r="28" fill="#fff" stroke="${INK}" stroke-width="3"/>`, line(281, 39, 319, 77), line(319, 39, 281, 77),
      arrow(332, 58, 420, 58), box(424, 30, 90, 56, 'ADC', 'gray'),
      tag(300, 118, 'mixer', GRAY, 15),
      q(60, 150, 520, 70, box(60, 150, 520, 70, 'after the mixer only the modulation bandwidth is left\n(for example tens of MHz)', 'good', {z: 17})),
    ],
  },
  // ---- controllers
  'mcu-mpu': {
    hook: 'MCU: everything inside. MPU: memory and friends outside.',
    draw: ({q}) => [
      tag(160, 28, 'MPU'), box(100, 80, 120, 90, 'CPU', 'info', {z: 20}),
      box(20, 40, 70, 44, 'RAM', 'gray'), box(230, 40, 70, 44, 'ROM', 'gray'), box(20, 176, 70, 44, 'video', 'gray'), box(230, 176, 70, 44, 'I/O', 'gray'),
      line(90, 66, 110, 84, GRAY), line(230, 66, 210, 84, GRAY), line(90, 196, 110, 166, GRAY), line(230, 196, 210, 166, GRAY),
      tag(480, 28, 'MCU'),
      q(345, 40, 275, 180, box(345, 40, 275, 180, '', 'good'), box(360, 58, 115, 42, 'CPU', 'info'), box(490, 58, 115, 42, 'RAM + flash', 'plain'),
        box(360, 110, 115, 42, 'timers', 'plain'), box(490, 110, 115, 42, 'ADC, PWM', 'plain'), box(360, 162, 115, 42, 'UART, SPI', 'plain'), box(490, 162, 115, 42, 'GPIO', 'plain')),
    ],
  },
  harvard: {
    hook: 'Harvard has two paths; von Neumann has one.',
    draw: ({q}) => [
      box(250, 90, 140, 70, 'CPU', 'info', {z: 20}), box(20, 90, 140, 70, 'instruction\nmemory', 'gray'), box(480, 90, 140, 70, 'data\nmemory', 'gray'),
      arrow(162, 125, 246, 125, BLUE), arrow(478, 125, 394, 125, GREEN), tag(205, 108, 'bus 1', BLUE, 14), tag(436, 108, 'bus 2', GREEN, 14),
      q(190, 190, 260, 46, box(190, 190, 260, 46, 'Harvard architecture', 'good', {z: 19})),
    ],
  },
  'fpga-asic': {
    hook: 'Still changing? FPGA. Proven and huge volume? ASIC.',
    draw: ({rows}) => rows([
      ['design may still change', 'FPGA', 'good'],
      ['proven, very high volume', 'digital ASIC', 'good'],
      ['no special speed needed', 'software on an MCU', 'good'],
    ], {lw: 300, m: 0, low: 234}),
  },
  bridges: {
    hook: 'North: fast, near the CPU. South: the slow peripherals.',
    draw: ({q}) => [
      box(250, 10, 140, 44, 'processor', 'gray'), box(230, 90, 180, 56, '', 'info'), box(230, 182, 180, 56, '', 'gray'),
      box(20, 96, 130, 44, 'RAM', 'gray'), box(490, 96, 130, 44, 'graphics', 'gray'),
      line(320, 56, 320, 88), line(320, 148, 320, 180), line(152, 118, 228, 118), line(412, 118, 488, 118),
      q(235, 95, 170, 46, tag(320, 125, 'Northbridge', GREEN, 20)),
      q(235, 187, 170, 46, tag(320, 217, 'Southbridge', INK, 18)),
    ],
  },
  'phone-process': {
    hook: 'Each job has a silicon process that suits it.',
    draw: ({rows}) => rows([
      ['dense logic', 'digital CMOS', 'info', ''],
      ['radio front end', 'RF process', 'good', 'r'],
      ['radio power amplifier', 'GaN or GaAs', 'good', 'r'],
    ], {lw: 280, m: 0}),
  },
  // ---- architectures and peripherals
  conveyor: {
    hook: 'The package is the message between sections.',
    draw: ({q}) => [
      [20, 230, 440].map((x) => [box(x, 100, 180, 30, '', 'gray'), dot(x + 16, 115, GRAY, 12), dot(x + 164, 115, GRAY, 12)]),
      box(70, 62, 60, 36, '', 'warn'), arrow(140, 80, 226, 80, AMBER),
      q(20, 150, 600, 74, [20, 230, 440].map((x, i) => box(x + 30, 154, 120, 48, `controller ${i + 1}`, 'good', {z: 15})), tag(320, 222, 'no cable between them', RED, 15)),
    ],
  },
  'manager-lost': {
    hook: 'Lost the boss? Stop safely.',
    draw: ({q}) => [
      box(250, 15, 140, 50, 'manager', 'gray'), line(320, 66, 320, 96, RED, {d: 1}), tag(362, 88, 'broken', RED, 15, 'start'),
      line(110, 112, 530, 112), [110, 320, 530].map((x, i) => [line(x, 112, x, 140), box(x - 70, 142, 140, 50, `axis ${'xyz'[i]} MCU`, 'info')]),
      q(120, 200, 400, 40, box(120, 200, 400, 40, 'each brings its axis to a safe stop', 'good', {z: 17})),
    ],
  },
  'side-path': {
    hook: 'Fast data goes past the MCU; the MCU watches from the side.',
    draw: ({q}) => [
      tag(60, 66, '500 MS/s', RED), arrow(110, 60, 160, 60), box(164, 35, 90, 50, 'ADC', 'gray'),
      box(164, 170, 312, 50, 'MCU', 'gray'),
      q(262, 30, 360, 130, arrow(256, 60, 320, 60), box(324, 35, 150, 50, 'hardware DSP', 'good'), arrow(478, 60, 560, 60), tag(580, 66, 'out'),
        line(210, 88, 210, 166, GRAY, {d: 1}), line(399, 88, 399, 166, GRAY, {d: 1}), tag(308, 130, 'control and monitor', GRAY, 15)),
    ],
  },
  'sensor-types': {
    hook: 'An analog output needs an ADC.',
    draw: ({rows}) => rows([
      ['switches at a limit (threshold)', 'a GPIO pin', 'info', ''],
      ['voltage follows temperature', 'an ADC', 'good', 'r'],
      ['one pulse per step of motion', 'a counter pin', 'info', ''],
      ['sends numbers (data)', 'a serial port', 'info', ''],
    ], {lw: 350, m: 0, z: 18}),
  },
  keypad: {
    hook: 'Rows plus columns, not rows times columns.',
    draw: ({q}) => [
      [0, 1, 2, 3].map((r) => line(60, 40 + r * 45, 300, 40 + r * 45, BLUE, {w: 3})),
      [0, 1, 2, 3, 4].map((c) => line(90 + c * 45, 15, 90 + c * 45, 210, GREEN, {w: 3})),
      [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => dot(90 + c * 45, 40 + r * 45, INK, 5))),
      tag(30, 105, '4', BLUE, 24), tag(180, 240, '5', GREEN, 24),
      q(360, 80, 240, 90, box(360, 80, 240, 90, '4 + 5 = 9 pins\nfor 20 keys', 'good', {z: 22})),
    ],
  },
  rtc: {
    hook: '32768 is 2¹⁵: fifteen halvings give one second.',
    draw: ({q}) => [
      box(20, 90, 170, 70, 'crystal\n32 768 Hz', 'warn'), arrow(195, 125, 255, 125), box(260, 90, 140, 70, '÷ 2\n÷ 2 …', 'gray'),
      arrow(405, 125, 465, 125), box(470, 90, 150, 70, '1 Hz', 'info', {z: 24}),
      q(250, 180, 160, 50, box(250, 180, 160, 50, '2¹⁵ in all', 'good', {z: 22})),
    ],
  },
  // ---- data and DSP
  'bus-busy': {
    hook: 'Keep a shared bus under about a quarter busy.',
    draw: ({q}) => [
      tag(40, 40, 'bus time', INK, 16, 'start'), box(40, 55, 560, 46, '', 'plain'),
      [0, 62, 118, 205, 268, 350, 420, 505].map((x) => box(42 + x, 58, 40, 40, '', 'bad')),
      tag(600, 130, '60 % busy', RED, 18, 'end'),
      q(60, 160, 520, 60, box(60, 160, 520, 60, 'faster bus, or split devices over two ports', 'good', {z: 19})),
    ],
  },
  dma: {
    hook: 'The CPU gives the order; DMA does the carrying.',
    draw: ({q}) => [
      box(30, 20, 150, 56, 'CPU', 'info', {z: 20}), box(30, 170, 150, 56, 'peripheral', 'gray'), box(460, 170, 150, 56, 'RAM', 'gray'),
      q(184, 135, 272, 90, box(245, 135, 150, 90, 'DMA', 'good', {z: 26}), arrow(184, 200, 242, 200, GREEN), arrow(398, 200, 456, 200, GREEN)),
      q(200, 20, 400, 56, box(200, 20, 400, 56, 'free to do other work meanwhile', 'plain', {z: 17})),
    ],
  },
  latency: {
    hook: 'Keeping up is not the same as being on time.',
    draw: ({q}) => [
      tag(50, 66, 'in', INK), line(80, 60, 600, 60, GRAY), [120, 180, 240, 300, 360, 420, 480, 540].map((x) => dot(x, 60, BLUE, 6)),
      tag(50, 156, 'out', INK), line(80, 150, 600, 150, GRAY), [240, 300, 360, 420, 480, 540].map((x) => dot(x, 150, GREEN, 6)),
      dot(120, 60, RED, 8), dot(240, 150, RED, 8), arrow(126, 68, 232, 142, RED),
      q(120, 180, 420, 54, box(120, 180, 420, 54, 'delay = phase lag in the loop', 'bad', {z: 19})),
    ],
  },
  // ---- picking
  watchdog: {
    hook: 'Healthy code keeps resetting the dog; silence sets it off.',
    draw: ({q}) => [
      line(40, 180, 600, 180, GRAY), line(40, 60, 600, 60, RED, {d: 1}), tag(600, 50, 'limit', RED, 15, 'end'),
      curve('M40 180L130 110V180L220 110V180L310 110V180', BLUE, {w: 4, plain: 1}),
      tag(175, 214, 'software clears it in time', BLUE, 15),
      q(315, 62, 285, 115, curve('M310 180L480 60', RED, {w: 4, plain: 1}), dot(480, 60, RED, 8), tag(505, 110, 'hung: reset', RED, 18)),
    ],
  },
  crystal: {
    hook: 'Internal clock: convenient. Crystal: accurate.',
    draw: ({q}) => [
      tag(160, 40, 'internal oscillator'), box(60, 60, 200, 60, '8 MHz ± a few %', 'warn'),
      tag(480, 40, 'with a crystal'), q(380, 60, 200, 60, box(380, 60, 200, 60, 'accurate to ppm', 'good', {z: 19})),
      q(60, 160, 520, 56, box(60, 160, 520, 56, 'needed for exact timing and reliable serial links', 'plain', {z: 17})),
    ],
  },
  'flash-wear': {
    hook: 'Flash wears out: count the rewrites.',
    draw: ({q}) => [
      box(40, 40, 260, 70, '1 write every second', 'info', {z: 18}), arrow(305, 75, 340, 75),
      box(345, 40, 260, 70, '86 400 writes a day', 'warn', {z: 18}),
      q(120, 150, 400, 70, box(120, 150, 400, 70, 'check the rated write cycles\nbefore you ship', 'good', {z: 19})),
    ],
  },
  'select-order': {
    hook: 'Outside first, then inside, then the part.',
    draw: (p) =>
      p.steps([
        ['List what to drive\nand sense', 'list'],
        ['Work out data\nrates', 'chart'],
        ['List internal\nfeatures', 'chip'],
        ['Pick vendor and\nfamily', 'search'],
        ['Pick a part with\nspare room', 'check'],
      ]),
  },
  packages: {
    hook: 'Small and fast: balls under the chip.',
    draw: ({q}) => [
      box(30, 30, 300, 90, 'DIP  61 × 18 mm', 'gray', {z: 18}), box(360, 30, 90, 90, 'QFP\n9 × 9', 'gray'), box(470, 40, 70, 70, 'QFN\n7 × 7', 'gray'),
      q(555, 45, 70, 60, box(560, 52, 52, 46, 'BGA\n4 × 4', 'good', {z: 13})),
      tag(320, 150, 'all with 48 pins', GRAY, 15),
      q(120, 175, 400, 56, box(120, 175, 400, 56, 'least inductance, smallest area: BGA', 'good', {z: 18})),
    ],
  },
  'same-mcu': {
    hook: 'One part everywhere: one toolchain, shared code.',
    draw: ({q}) => [
      box(250, 20, 140, 56, 'manager', 'gray'), line(70, 115, 570, 115),
      line(320, 78, 320, 115), [70, 195, 320, 445, 570].map((x, i) => [line(x, 115, x, 140), box(x - 55, 142, 110, 46, `motor ${i + 1}`, 'gray')]),
      q(80, 200, 480, 40, box(80, 200, 480, 40, 'all six boxes use the same MCU', 'good', {z: 18})),
    ],
  },
};
