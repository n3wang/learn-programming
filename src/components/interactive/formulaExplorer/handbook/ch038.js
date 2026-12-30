import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, circle, line, path, r, series, sketch, t} from './lib';

const RAD = Math.PI / 180;

export default {
  wing: {
    id: 'hb/ch038/wing',
    title: 'Angle of attack and aspect ratio',
    subtitle: 'Symmetrical section, stall taken at 15°; finite-wing slope from lifting-line theory',
    formula: '$C_L \\approx \\dfrac{2\\pi\\alpha}{1 + 2/AR}$',
    params: [
      {key: 'a', label: 'α (°)', meaning: 'Angle of attack.', min: 0, max: 22, step: 1, default: 6},
      {key: 'AR', label: 'AR', meaning: 'Aspect ratio.', min: 1, max: 30, step: 1, default: 7},
    ],
    compute: ({a, AR}) => {
      const slope = (2 * Math.PI * RAD) / (1 + 2 / AR);
      const lift = (x) => (x <= 15 ? slope * x : Math.max(0.4, slope * 15 * (1 - (x - 15) * 0.07)));
      const CL = lift(a);
      const stalled = a > 15;
      return {
        chartType: 'line',
        yLabel: 'angle of attack, degrees; height is lift coefficient',
        series: series(0, 22, 22, lift, a),
        sketch: sketch([
          arrow(20, 130, 110, 130, BLUE, {w: 4}),
          arrow(20, 80, 110, 80, BLUE, {w: 4}),
          `<g transform="rotate(${a} 260 130)"><path d="M140 130 C150 96 240 98 380 130 C300 140 180 146 140 130 Z" fill="#e5e7eb" stroke="${INK}" stroke-width="3"/><line x1="140" y1="130" x2="380" y2="130" stroke="${GRAY}" stroke-width="2" stroke-dasharray="6 5"/></g>`,
          stalled
            ? path('M170 80 C250 40 330 50 430 60', 'none', RED, 4) + circle(300, 100, 18, 'none', RED, 3) + circle(355, 112, 14, 'none', RED, 3)
            : path(`M140 ${112 - a} C200 ${62 - a} 300 ${96 + a} 430 ${132 + a * 4}`, 'none', BLUE, 4),
          CL > 0.15 ? arrow(230, 90, 230, 90 - Math.min(CL * 50, 70), GREEN, {w: 7}) : '',
          t(212, 36, 'L', {b: 1, z: 22, c: GREEN, a: 'end'}),
          t(610, 30, stalled ? 'STALLED' : `CL = ${r(CL, 2)}`, {a: 'end', b: 1, z: 26, c: stalled ? RED : INK}),
          t(610, 222, `AR = ${AR}`, {a: 'end', z: 18}),
        ]),
        stats: [
          {label: 'CL', value: `${r(CL, 2)}`},
          {label: 'slope per degree', value: `${r(slope, 3)}`},
        ],
        note: 'A long wing approaches the airfoil value of 0.11 per degree.',
      };
    },
  },
  stall: {
    id: 'hb/ch038/stall',
    title: 'How slowly can it fly?',
    subtitle: 'Sea-level air, wing loading W/S',
    formula: '$V_{stall} = \\sqrt{\\dfrac{2W/S}{\\rho\\,C_{L,max}}}$',
    params: [
      {key: 'ws', label: 'W/S (N/m²)', meaning: 'Weight per wing area.', min: 200, max: 6000, step: 100, default: 700},
      {key: 'cl', label: 'CL,max', meaning: 'Raised by flaps.', min: 1, max: 3.2, step: 0.1, default: 1.5},
    ],
    compute: ({ws, cl}) => {
      const v = (c) => Math.sqrt((2 * ws) / (1.225 * c));
      const V = v(cl);
      const flap = Math.max(0, Math.min((cl - 1.5) * 28, 50));
      return {
        chartType: 'line',
        yLabel: 'maximum lift coefficient; height is stall speed, m/s',
        series: series(1, 3.2, 22, v, cl),
        sketch: sketch([
          path('M120 110 C130 76 240 78 380 108 C300 120 160 126 120 110 Z', '#e5e7eb', INK, 3),
          `<g transform="rotate(${flap} 388 110)"><path d="M388 108 L450 112 L388 118 Z" fill="${AMBER}" stroke="${INK}" stroke-width="2"/></g>`,
          arrow(40, 160, 40 + Math.min(V * 4, 420), 160, BLUE, {w: 7}),
          t(40, 196, `stall at ${r(V, 1)} m/s  (${r(V * 3.6, 0)} km/h)`, {a: 'start', b: 1, z: 22}),
          t(610, 50, flap > 1 ? 'flaps out' : 'clean wing', {a: 'end', z: 22, b: 1, c: flap > 1 ? AMBER : INK}),
        ]),
        stats: [{label: 'stall speed', value: `${r(V, 1)} m/s`}],
        note: 'Speed goes with the square root: flaps help, but weight does the reverse.',
      };
    },
  },
};
