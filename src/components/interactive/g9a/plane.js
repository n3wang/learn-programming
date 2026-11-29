import React from 'react';

/**
 * Coordinate plane helpers for the 九上 simulators.
 * const P = plane([-6, 6], [-6, 6], 24)  →  P.X(x), P.Y(y), P.W, P.H, <P.Grid />, P.path(f)
 */
export function plane([x0, x1], [y0, y1], S, { tickEvery = 2 } = {}) {
  const W = (x1 - x0) * S;
  const H = (y1 - y0) * S;
  const X = (x) => (x - x0) * S;
  const Y = (y) => (y1 - y) * S;
  const ink = 'var(--ifm-font-color-base)';
  const xs = [];
  for (let g = Math.ceil(x0); g <= x1; g++) xs.push(g);
  const ys = [];
  for (let g = Math.ceil(y0); g <= y1; g++) ys.push(g);
  function Grid() {
    return (
      <g style={{ pointerEvents: 'none' }}>
        {xs.map((g) => (
          <line key={`x${g}`} x1={X(g)} x2={X(g)} y1={0} y2={H} stroke="var(--ifm-color-emphasis-200)" />
        ))}
        {ys.map((g) => (
          <line key={`y${g}`} y1={Y(g)} y2={Y(g)} x1={0} x2={W} stroke="var(--ifm-color-emphasis-200)" />
        ))}
        <line x1={0} x2={W} y1={Y(0)} y2={Y(0)} stroke="var(--ifm-color-emphasis-700)" />
        <line y1={0} y2={H} x1={X(0)} x2={X(0)} stroke="var(--ifm-color-emphasis-700)" />
        <text x={W - 10} y={Y(0) - 5} fontSize="11" fill={ink}>x</text>
        <text x={X(0) + 5} y={11} fontSize="11" fill={ink}>y</text>
        <text x={X(0) - 10} y={Y(0) + 12} fontSize="10" fill={ink}>O</text>
        {xs
          .filter((g) => g !== 0 && g % tickEvery === 0)
          .map((g) => (
            <text key={`tx${g}`} x={X(g)} y={Y(0) + 12} fontSize="9" textAnchor="middle" fill="var(--ifm-color-emphasis-600)">{g}</text>
          ))}
        {ys
          .filter((g) => g !== 0 && g % tickEvery === 0)
          .map((g) => (
            <text key={`ty${g}`} x={X(0) - 4} y={Y(g) + 3} fontSize="9" textAnchor="end" fill="var(--ifm-color-emphasis-600)">{g}</text>
          ))}
      </g>
    );
  }
  /** SVG path for y = f(x), broken where it leaves the window by a lot or is not finite. */
  function path(f, from = x0, to = x1, n = 300) {
    let d = '';
    let pen = false;
    const lim = (y1 - y0) * 2;
    for (let i = 0; i <= n; i++) {
      const x = from + ((to - from) * i) / n;
      const y = f(x);
      if (!Number.isFinite(y) || y > y1 + lim || y < y0 - lim) {
        pen = false;
        continue;
      }
      d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
      pen = true;
    }
    return d;
  }
  return { X, Y, W, H, Grid, path, toMath: (px, py) => [px / S + x0, y1 - py / S] };
}

export const f2 = (v) => String(Number(Number(v).toFixed(2)));
