import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

export default {
  balance: {
    id: 'hb/ch071/balance',
    title: 'Where the fuel heat goes',
    subtitle: 'Losses other than the stack are taken as going to the condenser',
    formula: '$\\eta = 3412/\\text{HR}$',
    params: [
      {key: 'hr', label: 'net heat rate (Btu/kWh)', meaning: '8500 modern, 14000 old.', min: 8500, max: 14000, step: 100, default: 10000},
      {key: 'P', label: 'net output (MW)', meaning: 'Electrical.', min: 100, max: 1200, step: 50, default: 500},
      {key: 'stack', label: 'stack and boiler loss (%)', meaning: 'Heat leaving without reaching the steam.', min: 8, max: 18, step: 1, default: 12},
      {key: 'dT', label: 'cooling water rise (K)', meaning: 'Across the condenser.', min: 5, max: 15, step: 1, default: 9},
    ],
    compute: ({hr, P, stack, dT}) => {
      const eta = (100 * 3412) / hr;
      const heat = P / (eta / 100);
      const cond = heat * (1 - stack / 100) - P;
      const flow = (cond * 1000) / (4.18 * dT) / 1000;
      return {
        chartType: 'line',
        yLabel: 'efficiency, %, against heat rate',
        series: series(8500, 14000, 22, (x) => (100 * 3412) / x, hr),
        sketch: sketch([
          bars(
            [
              {label: 'electricity', value: P, color: GREEN, text: `${r(P, 0)} MW`},
              {label: 'to cooling water', value: cond, color: BLUE, text: `${r(cond, 0)} MW`},
              {label: 'up the stack', value: heat - P - cond, color: GRAY, text: `${r(heat - P - cond, 0)} MW`},
            ],
            {max: Math.max(heat * 0.65, 1), x: 170, w: 340, y: 30, gap: 58},
          ),
        ]),
        stats: [
          {label: 'efficiency', value: `${r(eta, 1)} %`},
          {label: 'fuel heat', value: `${r(heat, 0)} MW`},
          {label: 'cooling water', value: `${r(flow, 1)} m³/s`},
        ],
        note: 'More heat goes to the cooling water than out on the wires.',
      };
    },
  },
};
