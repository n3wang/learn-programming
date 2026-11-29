import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import Button from '@site/src/components/ui/Button';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';

/**
 * 35.2 三视图：点俯视图上的格子增减小正方体（0 → 1 → 2 → 3 → 0），
 * 看立体图和主视图、左视图、俯视图怎样变化。
 */
const N = 3;
const S = 22;

function Iso({ h }) {
  // simple isometric: x to the right-down, y (depth) to the right-up, z up
  const ax = [S * 0.87, S * 0.5];
  const ay = [S * 0.87, -S * 0.5];
  const az = [0, -S];
  const o = [20, 4 * S + 30];
  const P = (x, y, z) => [o[0] + x * ax[0] + y * ay[0] + z * az[0], o[1] + x * ax[1] + y * ay[1] + z * az[1]];
  const faces = [];
  // draw back-to-front: larger y (farther) first, then smaller x
  for (let row = 0; row < N; row++) {
    const y = N - 1 - row; // row 0 is the back row → largest depth
    for (let c = 0; c < N; c++) {
      for (let z = 0; z < h[row][c]; z++) faces.push([c, y, z]);
    }
  }
  // viewer looks from front (−y), right (+x) and above (+z): paint far cubes first
  faces.sort((p, q) => p[0] - p[1] + p[2] - (q[0] - q[1] + q[2]) || p[2] - q[2]);
  const poly = (pts, fill) => <polygon points={pts.map((p) => p.join(',')).join(' ')} fill={fill} stroke="var(--ifm-color-emphasis-800)" strokeWidth="0.8" />;
  return (
    <svg viewBox="0 0 170 150" style={{ width: 170, display: 'block' }}>
      {faces.map(([x, y, z], i) => (
        <g key={i}>
          {poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#cfe3f7')}
          {poly([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], '#8fbbe6')}
          {poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#5b95cf')}
        </g>
      ))}
    </svg>
  );
}

function View({ cols, title }) {
  const Hm = 3;
  return (
    <figure style={{ margin: 0, textAlign: 'center' }}>
      <svg viewBox={`0 0 ${N * 16 + 4} ${Hm * 16 + 4}`} style={{ width: N * 16 + 4, display: 'block', margin: '0 auto' }}>
        {cols.map((n, c) => Array.from({ length: n }, (_, k) => <rect key={`${c}-${k}`} x={2 + c * 16} y={2 + (Hm - 1 - k) * 16} width={16} height={16} fill="rgba(42,157,143,0.2)" stroke="var(--ifm-color-emphasis-800)" />))}
      </svg>
      <figcaption style={{ fontSize: '0.8em' }}>{title}</figcaption>
    </figure>
  );
}

export default function CubeViewsSimulator() {
  const [h, setH] = useState([
    [1, 2, 0],
    [1, 1, 3],
    [0, 1, 1],
  ]);
  const bump = (r, c) => setH((g) => g.map((row, i) => row.map((v, j) => (i === r && j === c ? (v + 1) % 4 : v))));
  const front = [0, 1, 2].map((c) => Math.max(...h.map((row) => row[c])));
  const left = [0, 1, 2].map((r) => Math.max(...h[r])); // 左视图：左边是后排
  const top = h.map((row) => row.map((v) => (v ? 1 : 0)));
  const total = h.flat().reduce((s, v) => s + v, 0);
  return (
    <CEBlock title="小正方体的三视图" subtitle="点俯视图上的格子：个数 0 → 1 → 2 → 3 → 0">
      <CEBlock.Section>
        <Stack direction="row" spacing={3} alignItems="flex-end" flexWrap="wrap" useFlexGap>
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <svg viewBox={`0 0 ${N * 34 + 4} ${N * 34 + 4}`} style={{ width: N * 34 + 4, display: 'block', cursor: 'pointer' }}>
              {h.map((row, r) =>
                row.map((v, c) => (
                  <g key={`${r}-${c}`} onClick={() => bump(r, c)}>
                    <rect x={2 + c * 34} y={2 + r * 34} width={34} height={34} fill={v ? 'rgba(74,144,217,0.25)' : 'transparent'} stroke="var(--ifm-color-emphasis-600)" />
                    <text x={2 + c * 34 + 17} y={2 + r * 34 + 22} fontSize="15" textAnchor="middle" fill="var(--ifm-font-color-base)">{v || ''}</text>
                  </g>
                )),
              )}
            </svg>
            <figcaption style={{ fontSize: '0.8em' }}>俯视图（可点，下方是正面）</figcaption>
          </figure>
          <Iso h={h} />
        </Stack>
        <Stack direction="row" spacing={3} sx={{ mt: 1 }} flexWrap="wrap" useFlexGap alignItems="flex-end">
          <View cols={front} title="主视图" />
          <View cols={left} title="左视图" />
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <svg viewBox={`0 0 ${N * 16 + 4} ${N * 16 + 4}`} style={{ width: N * 16 + 4, display: 'block', margin: '0 auto' }}>
              {top.map((row, r) => row.map((v, c) => (v ? <rect key={`${r}-${c}`} x={2 + c * 16} y={2 + r * 16} width={16} height={16} fill="rgba(42,157,143,0.2)" stroke="var(--ifm-color-emphasis-800)" /> : null)))}
            </svg>
            <figcaption style={{ fontSize: '0.8em' }}>俯视图</figcaption>
          </figure>
          <Button size="small" variant="text" onClick={() => setH([[0, 0, 0], [0, 0, 0], [0, 0, 0]])}>
            清空
          </Button>
        </Stack>
        <Typography sx={{ mt: 1 }}>
          共 {total} 个小正方体。主视图每列高 {front.join('、')}；左视图每列高 {left.join('、')}。
        </Typography>
        <Typography variant="body2" color="text.secondary">
          主视图看每一列（左右方向）的最高处，左视图看每一行（前后方向）的最高处，俯视图只看哪些位置有方块。三视图的规律：长对正、高平齐、宽相等。
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
