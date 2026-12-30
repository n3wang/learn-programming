/** Electronics explorers. Some add a live `sketch`, drawn with the quiz diagram kit. */
import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, line, renderDiagram, t} from '@site/src/data/quizDiagrams/kit';

const sketch = (parts) => renderDiagram({draw: () => parts}, false);
const steps = (from, to, step) => Array.from({length: Math.round((to - from) / step) + 1}, (_, i) => from + i * step);

const F_MIN = 5; // log10 Hz: 100 kHz
const F_MAX = 9.3; // log10 Hz: 2 GHz
const POINTS = 160;

const curve = (magnitude) =>
  Array.from({length: POINTS}, (_, i) => {
    const x = F_MIN + ((F_MAX - F_MIN) * i) / (POINTS - 1);
    return {x, y: Math.log10(magnitude(2 * Math.PI * 10 ** x))};
  });

const hz = (f) => (f >= 1e9 ? `${(f / 1e9).toFixed(2)} GHz` : `${(f / 1e6).toFixed(1)} MHz`);
const ohms = (z) => (z >= 1000 ? `${(z / 1000).toFixed(2)} kΩ` : z >= 1 ? `${z.toFixed(2)} Ω` : `${(z * 1000).toFixed(1)} mΩ`);

export const ELECTRONICS_PRESETS = {
  capacitorImpedance: {
    id: 'capacitorImpedance',
    title: 'A real capacitor over frequency',
    subtitle: 'Both axes are powers of ten: height is log₁₀ |Z| in ohms, the orange line is self-resonance',
    formula: '$|Z| = \\sqrt{ESR^2 + \\left(2\\pi f \\cdot ESL - \\dfrac{1}{2\\pi f C}\\right)^2}$',
    params: [
      {key: 'c', label: 'C (nF)', meaning: 'The capacitance printed on the part.', min: 1, max: 1000, step: 1, default: 100},
      {key: 'esl', label: 'ESL (nH)', meaning: 'Series inductance of the package and its connections.', min: 0.2, max: 5, step: 0.1, default: 1},
      {key: 'esr', label: 'ESR (mΩ)', meaning: 'Series resistance. It sets the floor of the V.', min: 5, max: 500, step: 5, default: 20},
    ],
    compute: (v) => {
      const C = v.c * 1e-9;
      const L = v.esl * 1e-9;
      const R = v.esr * 1e-3;
      const srf = 1 / (2 * Math.PI * Math.sqrt(L * C));
      const z = (w) => Math.hypot(R, w * L - 1 / (w * C));
      return {
        chartType: 'line',
        yLabel: 'log₁₀ frequency (Hz): 6 = 1 MHz, 9 = 1 GHz',
        series: curve(z),
        refLineX: Math.log10(srf),
        stats: [
          {label: 'Self-resonant frequency', value: hz(srf)},
          {label: '|Z| at resonance', value: ohms(R)},
          {label: '|Z| at 500 MHz', value: ohms(z(2 * Math.PI * 5e8))},
        ],
        note: 'Left of the orange line the part is a capacitor. Right of it, it is an inductor.',
      };
    },
  },
  inductorImpedance: {
    id: 'inductorImpedance',
    title: 'A real inductor over frequency',
    subtitle: 'Both axes are powers of ten: height is log₁₀ |Z| in ohms, the orange line is self-resonance',
    formula: '$Z = (ESR + j2\\pi f L) \\parallel \\dfrac{1}{j2\\pi f \\cdot EPC}$',
    params: [
      {key: 'l', label: 'L (µH)', meaning: 'The inductance printed on the part.', min: 0.1, max: 100, step: 0.1, default: 10},
      {key: 'epc', label: 'EPC (pF)', meaning: 'Stray capacitance between the windings.', min: 0.5, max: 20, step: 0.5, default: 5},
      {key: 'esr', label: 'ESR (Ω)', meaning: 'Winding resistance.', min: 0.1, max: 10, step: 0.1, default: 1},
    ],
    compute: (v) => {
      const L = v.l * 1e-6;
      const C = v.epc * 1e-12;
      const R = v.esr;
      const srf = 1 / (2 * Math.PI * Math.sqrt(L * C));
      const z = (w) => Math.hypot(R, w * L) / Math.hypot(1 - w * w * L * C, w * R * C);
      return {
        chartType: 'line',
        yLabel: 'log₁₀ frequency (Hz): 6 = 1 MHz, 9 = 1 GHz',
        series: curve(z),
        refLineX: Math.log10(srf),
        stats: [
          {label: 'Self-resonant frequency', value: hz(srf)},
          {label: 'Q at 1 MHz', value: ((2 * Math.PI * 1e6 * L) / R).toFixed(1)},
          {label: '|Z| at 500 MHz', value: ohms(z(2 * Math.PI * 5e8))},
        ],
        note: 'Below the orange line it behaves as an inductor; above it, as a capacitor. Q here ignores core loss.',
      };
    },
  },

  aeeAdcBits: {
    id: 'aeeAdcBits',
    title: 'What gain ahead of the ADC buys',
    subtitle: 'Bits an ideal converter needs to cover what is left of the dynamic range',
    formula: '$N = \\left\\lceil \\dfrac{DR - G - 1.76}{6.02} \\right\\rceil$',
    params: [
      {key: 'dr', label: 'Dynamic range DR (dB)', meaning: 'Weakest to strongest signal the receiver must handle.', min: 50, max: 120, step: 5, default: 90},
      {key: 'gain', label: 'Gain G (dB)', meaning: 'Low-noise, adjustable gain ahead of the converter.', min: 0, max: 40, step: 5, default: 0},
      {key: 'bw', label: 'Bandwidth to convert (MHz)', meaning: 'The signal, or the whole carrier if nothing mixes it down.', min: 5, max: 1000, step: 5, default: 250},
    ],
    compute: ({dr, gain, bw}) => {
      const bits = (g) => Math.ceil((dr - g - 1.76) / 6.02);
      const n = bits(gain);
      const fs = 2 * bw;
      return {
        chartType: 'line',
        yLabel: 'gain ahead of the ADC, 0 to 40 dB; height is bits',
        series: steps(0, 40, 5).map((g) => ({x: g, y: bits(g), highlight: g === gain})),
        sketch: sketch([
          line(40, 40, 40, 90), line(20, 20, 40, 45), line(60, 20, 40, 45),
          arrow(40, 90, 168, 90),
          gain
            ? [`<path d="M172 55L252 90L172 125Z" fill="#dbeafe" stroke="${BLUE}" stroke-width="2"/>`, t(198, 96, 'LNA', {z: 15, b: 1})]
            : line(168, 90, 256, 90),
          arrow(252, 90, 326, 90),
          box(330, 55, 130, 70, `ADC\n${n} bits`, 'info', {z: 20}),
          arrow(462, 90, 516, 90),
          box(520, 60, 100, 60, 'DSP', 'gray', {z: 18}),
          t(212, 156, gain ? `+${gain} dB` : 'no gain', {z: 18, b: 1, c: gain ? BLUE : GRAY}),
          t(395, 156, `more than ${fs} MS/s`, {z: 18, b: 1, c: fs > 500 && n >= 16 ? RED : INK}),
          t(320, 215, `${((n * fs) / 1000).toFixed(1)} Gbit/s of raw data`, {z: 22, b: 1, c: AMBER}),
        ]),
        stats: [
          {label: 'Bits needed', value: `${n}`},
          {label: 'Sample rate above', value: `${fs} MS/s`},
          {label: 'Raw data rate', value: `${((n * fs) / 1000).toFixed(1)} Gbit/s`},
        ],
        note: 'Roughly 6 dB of gain saves one bit. It does nothing for the sample rate: only mixing down does that.',
      };
    },
  },

  aeeBusLoad: {
    id: 'aeeBusLoad',
    title: 'How busy is a shared serial bus?',
    subtitle: 'I²C style: every byte, including the address byte, takes 9 bit times',
    formula: '$\\text{busy} = \\dfrac{n \\cdot f \\cdot 9\\,(bytes + 1)}{\\text{bit rate}}$',
    params: [
      {key: 'n', label: 'Devices n', meaning: 'Identical devices on the bus.', min: 1, max: 30, step: 1, default: 8},
      {key: 'bytes', label: 'Data bytes per reading', meaning: 'Payload of one transfer.', min: 1, max: 32, step: 1, default: 6},
      {key: 'f', label: 'Readings per second f', meaning: 'For each device.', min: 10, max: 500, step: 10, default: 100},
      {key: 'rate', label: 'Bit rate (kbit/s)', meaning: 'For example 100 or 400.', min: 100, max: 1000, step: 100, default: 100},
    ],
    compute: ({n, bytes, f, rate}) => {
      const bits = 9 * (bytes + 1);
      const busy = (devices) => (100 * devices * f * bits) / (rate * 1000);
      const now = busy(n);
      const series = steps(1, 30, 1).map((d) => ({x: d, y: busy(d), highlight: d === n}));
      const fit = Math.floor((0.25 * rate * 1000) / (f * bits));
      const w = 560;
      return {
        chartType: 'line',
        yLabel: 'devices on the bus, 1 to 30; height is % busy',
        series,
        refLineY: busy(30) >= 25 ? 25 : null,
        sketch: sketch([
          t(40, 50, 'share of each second the bus is occupied', {a: 'start', z: 17, b: 1}),
          box(40, 70, w, 70, '', 'plain'),
          now > 0 ? box(40, 70, Math.max(6, (w * Math.min(100, now)) / 100), 70, '', now < 25 ? 'good' : 'bad') : '',
          line(40 + w / 4, 58, 40 + w / 4, 154, AMBER, {w: 4, d: 1}),
          t(40 + w / 4, 178, '25 % guide', {z: 16, b: 1, c: AMBER}),
          t(320, 225, `${now.toFixed(1)} % busy`, {z: 28, b: 1, c: now < 25 ? GREEN : RED}),
        ]),
        stats: [
          {label: 'Bus busy', value: `${now.toFixed(1)} %`},
          {label: 'One transfer takes', value: `${((bits / rate) * 1).toFixed(2)} ms`},
          {label: 'Devices that fit under 25 %', value: `${fit}`},
        ],
        note: 'Over 100 % means the readings simply cannot all happen. Start, stop and software gaps make a real bus a little busier.',
      };
    },
  },

  aeeFirLoad: {
    id: 'aeeFirLoad',
    title: 'Can software keep up with this FIR filter?',
    subtitle: 'One multiply-and-add per tap, every sample',
    formula: '$\\text{load} = \\dfrac{f_s \\cdot taps \\cdot cycles}{f_{clk}}, \\qquad t_{delay} = \\dfrac{taps - 1}{2 f_s}$',
    params: [
      {key: 'fs', label: 'Sample rate (kS/s)', meaning: '48 is ordinary audio.', min: 8, max: 2000, step: 8, default: 48},
      {key: 'taps', label: 'Taps', meaning: 'Samples that contribute to each output.', min: 4, max: 512, step: 4, default: 64},
      {key: 'mhz', label: 'Clock (MHz)', meaning: 'Processor clock.', min: 16, max: 480, step: 16, default: 48},
      {key: 'cyc', label: 'Cycles per tap', meaning: '1 on a DSP core, more without one.', min: 1, max: 20, step: 1, default: 5},
    ],
    compute: ({fs, taps, mhz, cyc}) => {
      const load = (n) => (100 * fs * 1000 * n * cyc) / (mhz * 1e6);
      const now = load(taps);
      const delayMs = (taps - 1) / 2 / fs;
      const w = 560;
      return {
        chartType: 'line',
        yLabel: 'taps, 4 to 512; height is % of the processor',
        series: steps(4, 512, 4).map((n) => ({x: n, y: load(n), highlight: n === taps})),
        refLineY: load(512) >= 100 ? 100 : null,
        sketch: sketch([
          t(40, 50, 'processor time used by the filter alone', {a: 'start', z: 17, b: 1}),
          box(40, 70, w, 70, '', 'plain'),
          box(40, 70, Math.max(6, (w * Math.min(100, now)) / 100), 70, '', now < 100 ? 'good' : 'bad'),
          t(320, 178, `${now.toFixed(1)} % of the processor`, {z: 24, b: 1, c: now < 100 ? GREEN : RED}),
          t(320, 222, now < 100 ? 'software can do it' : 'too slow: faster clock, fewer cycles or hardware', {z: 18, b: 1, c: now < 100 ? INK : RED}),
        ]),
        stats: [
          {label: 'Processor load', value: `${now.toFixed(1)} %`},
          {label: 'Filter delay', value: `${delayMs.toFixed(2)} ms`},
          {label: 'Multiplications per second', value: `${((fs * taps) / 1000).toFixed(2)} million`},
        ],
        note: 'The delay formula holds for a symmetric (linear-phase) FIR. Leave room: the processor has other work.',
      };
    },
  },

  aeeLineLength: {
    id: 'aeeLineLength',
    title: 'Is this trace a wire or a transmission line?',
    subtitle: 'Compare the trace with the length of the signal edge',
    formula: '$L_{edge}=\\dfrac{t_{rise}}{t_{pd}}, \\qquad \\text{lumped} \\le 0.2\\,L_{edge}, \\qquad \\text{terminate} > 0.5\\,L_{edge}$',
    params: [
      {key: 'rise', label: 'Rise time (ns)', meaning: 'The faster of rise and fall.', min: 0.1, max: 5, step: 0.1, default: 1},
      {key: 'len', label: 'Trace length (cm)', meaning: 'Driver to the farthest load.', min: 1, max: 60, step: 1, default: 10},
      {key: 'pd', label: 'Delay (ps per cm)', meaning: 'About 60 to 70 on FR4.', min: 55, max: 75, step: 1, default: 60},
    ],
    compute: ({rise, len, pd}) => {
      const edge = (rise * 1000) / pd;
      const verdict = len <= 0.2 * edge ? 'lumped' : len > 0.5 * edge ? 'terminate it' : 'look closer';
      const color = verdict === 'lumped' ? GREEN : verdict === 'terminate it' ? RED : AMBER;
      const scale = Math.max(len, edge) * 1.06;
      const at = (cm) => 40 + (560 * cm) / scale;
      const series = steps(1, 50, 1).map((i) => ({x: i / 10, y: (i * 100) / (2 * pd), highlight: i === Math.round(rise * 10)}));
      return {
        chartType: 'line',
        yLabel: 'rise time, 0.1 to 5 ns; height is the length in cm beyond which to terminate',
        series,
        refLineY: len >= series[0].y && len <= series[series.length - 1].y ? len : null,
        sketch: sketch([
          t(40, 40, 'trace length against the 20 % and 50 % marks of the edge', {a: 'start', z: 17, b: 1}),
          box(40, 66, at(0.2 * edge) - 40, 56, '', 'good'),
          box(at(0.2 * edge), 66, at(0.5 * edge) - at(0.2 * edge), 56, '', 'warn'),
          box(at(0.5 * edge), 66, 600 - at(0.5 * edge), 56, '', 'bad'),
          line(at(len), 54, at(len), 134, INK, {w: 5}),
          t(Math.min(560, Math.max(80, at(len))), 156, `trace ${len} cm`, {z: 16, b: 1}),
          t(320, 190, `the edge itself is ${edge.toFixed(1)} cm long`, {z: 17, c: GRAY}),
          t(320, 228, verdict, {z: 28, b: 1, c: color}),
        ]),
        stats: [
          {label: 'Lumped up to', value: `${(0.2 * edge).toFixed(1)} cm`},
          {label: 'Terminate beyond', value: `${(0.5 * edge).toFixed(1)} cm`},
          {label: 'Verdict', value: verdict},
        ],
        note: 'The 20 % mark is the conservative limit for treating the trace as one node; 50 % is where the one-way delay reaches half the rise time.',
      };
    },
  },

  aeeClockSkew: {
    id: 'aeeClockSkew',
    title: 'How much of the clock period does the skew eat?',
    subtitle: 'Trace length difference plus buffer delay difference',
    formula: '$t_{skew}=60\\,\\tfrac{ps}{cm}\\,\\Delta L + \\Delta t_{buffer}, \\qquad \\text{share}=\\dfrac{t_{skew}}{T}$',
    params: [
      {key: 'f', label: 'Clock (MHz)', meaning: 'PCI Express uses 100.', min: 1, max: 400, step: 1, default: 100},
      {key: 'cm', label: 'Extra trace length (cm)', meaning: 'How much longer one route is.', min: 0, max: 60, step: 1, default: 10},
      {key: 'gate', label: 'Buffer delay difference (ns)', meaning: 'For example a gate in one path only.', min: 0, max: 5, step: 0.1, default: 0.5},
    ],
    compute: ({f, cm, gate}) => {
      const skew = cm * 0.06 + gate;
      const share = (mhz) => (100 * skew * mhz) / 1000;
      const now = share(f);
      const xs = [...new Set([1, ...steps(20, 400, 20), f])].sort((a, b) => a - b);
      const color = now <= 10 ? GREEN : RED;
      const period = 200;
      const shift = (Math.min(100, now) / 100) * period;
      const clock = (x0, y, c) =>
        [0, 1].flatMap((k) => {
          const x = x0 + k * period;
          return [
            line(x, y, x, y - 40, c),
            line(x, y - 40, x + period / 2, y - 40, c),
            line(x + period / 2, y - 40, x + period / 2, y, c),
            line(x + period / 2, y, x + period, y, c),
          ];
        });
      return {
        chartType: 'line',
        yLabel: 'clock frequency, 1 to 400 MHz; height is skew as % of the period',
        series: xs.map((x) => ({x, y: share(x), highlight: x === f})),
        refLineY: share(400) >= 10 && share(1) <= 10 ? 10 : null,
        sketch: sketch([
          t(30, 35, `one period is ${(1000 / f).toFixed(2)} ns`, {a: 'start', z: 17, b: 1}),
          clock(40, 95, BLUE),
          clock(40 + shift, 180, color),
          line(40, 45, 40, 195, GRAY, {w: 1.5, d: 1}),
          line(40 + shift, 100, 40 + shift, 195, GRAY, {w: 1.5, d: 1}),
          t(320, 230, `skew ${skew.toFixed(2)} ns = ${now.toFixed(1)} % of a period`, {z: 22, b: 1, c: color}),
        ]),
        stats: [
          {label: 'Skew', value: `${skew.toFixed(2)} ns`},
          {label: 'Share of period', value: `${now.toFixed(1)} %`},
          {label: 'Period', value: `${(1000 / f).toFixed(2)} ns`},
        ],
        note: 'The 10 % guide line is the book’s ceiling for deliberately shifting a clock. What your parts tolerate is set by their setup and hold times.',
      };
    },
  },

  aeeClockDrift: {
    id: 'aeeClockDrift',
    title: 'How far can one start edge carry you?',
    subtitle: 'The receiver times every sample from the starting edge with its own clock',
    formula: '$\\text{error of bit } k = (k+\\tfrac12)\\cdot\\dfrac{\\Delta f}{f}\\ \\text{bit times}, \\qquad \\text{fails at } \\tfrac12$',
    params: [
      {key: 'err', label: 'Clock mismatch (%)', meaning: 'Between sender and receiver.', min: 0, max: 10, step: 0.5, default: 2},
      {key: 'bits', label: 'Bits after the start bit', meaning: '8 data plus parity is 9.', min: 5, max: 20, step: 1, default: 9},
    ],
    compute: ({err, bits}) => {
      const off = (k) => ((k + 0.5) * err) / 100;
      const safe = err === 0 ? Infinity : Math.max(0, Math.ceil(50 / err - 0.5) - 1);
      const ok = off(bits) < 0.5;
      const w = 580 / (bits + 1.6);
      const nums = steps(1, bits, 1);
      return {
        chartType: 'line',
        yLabel: 'bit number; height is how far the sample is off, in % of a bit',
        series: nums.map((k) => ({x: k, y: 100 * off(k), highlight: k === bits})),
        refLineY: 100 * off(bits) >= 50 ? 50 : null,
        sketch: sketch([
          t(30, 40, 'where each sample lands', {a: 'start', z: 17, b: 1}),
          box(30, 70, w - 2, 60, 'start', 'gray', {z: 14}),
          nums.map((k) => box(30 + k * w, 70, w - 2, 60, `${k}`, off(k) < 0.5 ? 'info' : 'bad', {z: 15})),
          nums.map((k) => {
            const x = Math.min(625, 30 + (k + 0.5 + off(k)) * w);
            return arrow(x, 180, x, 136, off(k) < 0.5 ? GREEN : RED);
          }),
          t(320, 222, ok ? 'every sample lands in its own bit' : 'late samples read the wrong bit', {z: 22, b: 1, c: ok ? GREEN : RED}),
        ]),
        stats: [
          {label: 'Error at last bit', value: `${(100 * off(bits)).toFixed(0)} % of a bit`},
          {label: 'Bits that stay correct', value: safe === Infinity ? 'any number' : `${safe}`},
        ],
        note: 'This ignores slow edges and noise, which use up part of the half bit, so real links need a closer match.',
      };
    },
  },
};
