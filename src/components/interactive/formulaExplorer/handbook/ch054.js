import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const psat = (T) => 611.2 * Math.exp((17.62 * T) / (243.12 + T));
const ratio = (pv) => (622 * pv) / (101325 - pv);
const enthalpy = (T, w) => 1.006 * T + (w / 1000) * (2501 + 1.86 * T);
const dewPoint = (pv) => {
  const g = Math.log(pv / 611.2);
  return (243.12 * g) / (17.62 - g);
};

const px = (T) => 40 + (T / 45) * 390;
const py = (w) => 200 - (w / 30) * 190;
const curve = (phi) => {
  const pts = [];
  for (let T = 0; T <= 45; T += 1) {
    const w = ratio((phi / 100) * psat(T));
    if (w > 30) break;
    pts.push([px(T), py(w)]);
  }
  return pts;
};

export default {
  chart: {
    id: 'hb/ch054/chart',
    title: 'A point on the psychrometric chart',
    subtitle: 'Sea-level pressure; green box is the nominal comfort zone',
    formula: '$w = 0.622\\,\\dfrac{\\phi\\, p_{sat}}{P - \\phi\\, p_{sat}}$',
    params: [
      {key: 'T', label: 'dry-bulb (°C)', meaning: 'Ordinary air temperature.', min: 5, max: 40, step: 1, default: 30},
      {key: 'rh', label: 'relative humidity (%)', meaning: 'Share of saturation.', min: 10, max: 100, step: 5, default: 60},
    ],
    compute: ({T, rh}) => {
      const pv = (rh / 100) * psat(T);
      const w = ratio(pv);
      const dew = dewPoint(pv);
      const comfy = T >= 20 && T <= 26 && dew >= 4 && dew <= 17;
      return {
        chartType: 'line',
        yLabel: 'humidity ratio, g/kg, against temperature at this relative humidity',
        series: series(5, 40, 35, (x) => ratio((rh / 100) * psat(x)), T),
        sketch: sketch([
          `<rect x="${px(20)}" y="${py(12)}" width="${px(26) - px(20)}" height="${py(5) - py(12)}" fill="#bbf7d0"/>`,
          line(40, 200, 440, 200, GRAY, {w: 2}),
          line(440, 200, 440, 10, GRAY, {w: 2}),
          poly(curve(100), INK, 4),
          poly(curve(60), GRAY, 2),
          poly(curve(30), GRAY, 2),
          line(px(Math.max(0, dew)), Math.max(8, py(w)), px(T), Math.max(8, py(w)), BLUE, {w: 3, dash: true}),
          dot(px(T), Math.max(8, py(w)), RED, 9),
          dot(px(Math.max(0, dew)), Math.max(8, py(w)), BLUE, 7),
          t(240, 220, 'temperature →', {z: 15, c: GRAY}),
          t(625, 50, `w = ${r(w, 1)} g/kg`, {a: 'end', b: 1, z: 24}),
          t(625, 90, `dew ${r(dew, 1)} °C`, {a: 'end', z: 22, c: BLUE}),
          t(625, 130, comfy ? 'comfortable' : 'outside comfort', {a: 'end', z: 20, c: comfy ? GREEN : RED}),
        ]),
        stats: [
          {label: 'enthalpy', value: `${r(enthalpy(T, w), 1)} kJ/kg dry air`},
          {label: 'vapour pressure', value: `${r(pv / 1000, 2)} kPa`},
        ],
        note: 'Saturation pressure from the Magnus approximation.',
      };
    },
  },
  reheat: {
    id: 'hb/ch054/reheat',
    title: 'Cool, dry and reheat',
    subtitle: 'Room air at 28 °C and 65 % is cooled to a saturated coil-leaving state, then warmed to 18 °C',
    formula: '$q_{cool} = h_{in} - h_{coil},\\quad q_{reheat} = h_{supply} - h_{coil}$',
    params: [{key: 'Tc', label: 'coil-leaving temperature (°C)', meaning: 'Colder removes more water.', min: 4, max: 18, step: 1, default: 10}],
    compute: ({Tc}) => {
      const w1 = ratio(0.65 * psat(28));
      const w2 = Math.min(w1, ratio(psat(Tc)));
      const h1 = enthalpy(28, w1);
      const h2 = enthalpy(Tc, w2);
      const h3 = enthalpy(18, w2);
      const sat = curve(100);
      const down = [[px(28), py(w1)], [px(dewPoint(0.65 * psat(28))), py(w1)]];
      const along = [];
      for (let T = dewPoint(0.65 * psat(28)); T >= Tc; T -= 0.5) along.push([px(T), py(ratio(psat(T)))]);
      return {
        chartType: 'line',
        yLabel: 'water removed, g/kg, against coil-leaving temperature',
        series: series(4, 18, 28, (x) => w1 - Math.min(w1, ratio(psat(x))), Tc),
        sketch: sketch([
          line(40, 200, 440, 200, GRAY, {w: 2}),
          poly(sat, GRAY, 3),
          poly([...down, ...along], BLUE, 5),
          line(px(Tc), py(w2), px(18), py(w2), RED, {w: 5}),
          dot(px(28), py(w1), INK, 8),
          dot(px(18), py(w2), GREEN, 8),
          t(625, 50, `cooling ${r(h1 - h2, 1)}`, {a: 'end', b: 1, z: 22, c: BLUE}),
          t(625, 90, `reheat ${r(h3 - h2, 1)}`, {a: 'end', b: 1, z: 22, c: RED}),
          t(625, 130, `water ${r(w1 - w2, 1)} g/kg`, {a: 'end', z: 20}),
          t(625, 165, 'kJ/kg dry air', {a: 'end', z: 16, c: GRAY}),
        ]),
        stats: [
          {label: 'supply humidity ratio', value: `${r(w2, 1)} g/kg`},
          {label: 'cooling / reheat', value: `${r(h1 - h2, 1)} / ${r(h3 - h2, 1)} kJ/kg`},
        ],
        note: 'Drier supply costs more cooling and more reheat.',
      };
    },
  },
};
