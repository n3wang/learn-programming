import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, poly, r, series, sketch, t} from './lib';

export default {
  capillary: {
    id: 'hb/ch048/capillary',
    title: 'How high will it climb?',
    subtitle: 'Water-like liquid, density difference 998 kg/m³',
    formula: '$h = \\dfrac{2\\gamma\\cos\\theta}{\\Delta\\rho\\, g\\, r}$',
    params: [
      {key: 'rad', label: 'radius (mm)', meaning: 'Inside radius of the tube.', min: 0.1, max: 2, step: 0.05, default: 0.5},
      {key: 'gamma', label: 'γ (mN/m)', meaning: 'Surface tension; soap lowers it.', min: 25, max: 75, step: 1, default: 73},
      {key: 'theta', label: 'contact angle (°)', meaning: 'Above 90° the level is pushed down.', min: 0, max: 150, step: 5, default: 0},
    ],
    compute: ({rad, gamma, theta}) => {
      const f = (x) => ((2 * gamma * 1e-3 * Math.cos((theta * Math.PI) / 180)) / (998 * 9.81 * x * 1e-3)) * 1000;
      const h = f(rad);
      const half = 8 + rad * 30;
      const top = Math.max(12, Math.min(215, 150 - h * 0.9));
      const bend = theta < 90 ? 12 : -12;
      return {
        chartType: 'line',
        yLabel: 'rise, mm, against radius',
        series: series(0.1, 2, 38, f, rad),
        sketch: sketch([
          `<rect x="60" y="150" width="360" height="70" fill="#dbeafe"/>`,
          `<rect x="${240 - half}" y="${Math.min(top, 150)}" width="${2 * half}" height="${Math.abs(150 - top) + 1}" fill="${h >= 0 ? '#dbeafe' : '#ffffff'}"/>`,
          line(240 - half, 8, 240 - half, 195, INK, {w: 4}),
          line(240 + half, 8, 240 + half, 195, INK, {w: 4}),
          path(`M${240 - half} ${top - bend} Q240 ${top + bend} ${240 + half} ${top - bend}`, 'none', BLUE, 4),
          line(60, 150, 420, 150, GRAY, {w: 2, dash: true}),
          t(625, 80, `h = ${r(h, 1)} mm`, {a: 'end', b: 1, z: 28, c: h >= 0 ? GREEN : RED}),
          t(625, 120, `r = ${r(rad, 2)} mm`, {a: 'end', z: 20}),
        ]),
        stats: [
          {label: 'rise', value: `${r(h, 2)} mm`},
          {label: 'pressure jump', value: `${r((998 * 9.81 * h) / 1000, 0)} Pa`},
        ],
        note: 'The cos θ factor extends the chapter’s complete-wetting formula to any contact angle.',
      };
    },
  },
  drop: {
    id: 'hb/ch048/drop',
    title: 'Contact angle and adhesion',
    subtitle: 'Liquid 1 with γ13 = 72 mN/m resting on solid 2',
    formula: '$W_{ad} = \\gamma_{13}(1+\\cos\\theta)$',
    params: [{key: 'theta', label: 'θ (°)', meaning: 'Contact angle through the drop.', min: 10, max: 170, step: 5, default: 60}],
    compute: ({theta}) => {
      const th = (theta * Math.PI) / 180;
      const W = 72 * (1 + Math.cos(th));
      // circular cap of fixed cross-section area
      const area = 4500;
      const R = Math.sqrt(area / (th - Math.sin(th) * Math.cos(th)));
      const half = R * Math.sin(th);
      const cy = 190 + R * Math.cos(th);
      const pts = Array.from({length: 81}, (_, i) => {
        const a = -th + (2 * th * i) / 80;
        return [240 + R * Math.sin(a), cy - R * Math.cos(a)];
      });
      return {
        chartType: 'line',
        yLabel: 'work of adhesion, mJ/m², against contact angle',
        series: series(0, 180, 36, (a) => 72 * (1 + Math.cos((a * Math.PI) / 180)), theta),
        sketch: sketch([
          poly([...pts, [240 - half, 190]], BLUE, 4, '#dbeafe'),
          line(40, 190, 440, 190, INK, {w: 5}),
          t(625, 70, `θ = ${theta}°`, {a: 'end', b: 1, z: 28}),
          t(625, 112, `W = ${r(W, 1)}`, {a: 'end', b: 1, z: 24, c: GREEN}),
          t(625, 145, theta > 90 ? 'non-wetting' : 'partly wetting', {a: 'end', z: 20, c: theta > 90 ? RED : BLUE}),
        ]),
        stats: [
          {label: 'work of adhesion', value: `${r(W, 1)} mJ/m²`},
          {label: 'fraction of cohesion', value: r(W / 144, 2)},
        ],
        note: 'At θ = 0 adhesion equals cohesion; near 180° the drop barely holds on.',
      };
    },
  },
};
