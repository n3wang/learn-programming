import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { useSvgPointer } from '../g8a/svgDrag';
import { plane, f2 } from '../g9a/plane';

/**
 * 33.3 位似：以 O 为位似中心、相似比为 k 画位似图形（k < 0 时在中心的另一侧）。
 * 在网格上点一下移动位似中心；以原点为中心时 (x, y) → (kx, ky)。
 */
const P = plane([-8, 8], [-6, 6], 20);
const SHAPE = [
  [1, 1],
  [3, 1],
  [4, 3],
  [2, 3.5],
];
const NAMES = ['A', 'B', 'C', 'D'];

export default function HomothetySimulator() {
  const [k, setK] = useState(2);
  const [O, setO] = useState([0, 0]);
  const { ref, bind } = useSvgPointer(({ x, y }, kind) => {
    if (kind !== 'down') return;
    const [mx, my] = P.toMath(x, y);
    setO([Math.round(mx), Math.round(my)]);
  });
  const img = SHAPE.map(([x, y]) => [O[0] + k * (x - O[0]), O[1] + k * (y - O[1])]);
  const pts = (arr) => arr.map(([x, y]) => `${P.X(x)},${P.Y(y)}`).join(' ');
  const origin = O[0] === 0 && O[1] === 0;
  return (
    <CEBlock title="位似图形" subtitle="在网格上点一下，移动位似中心 O">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
          <label>
            相似比 k = {f2(k)} <input type="range" min={-2} max={2} step={0.5} value={k} onChange={(e) => setK(Number(e.target.value) || 0.5)} />
          </label>
        </Stack>
        <svg ref={ref} viewBox={`0 0 ${P.W} ${P.H}`} style={{ width: '100%', maxWidth: 360, display: 'block', ...bind.style }} {...bind}>
          <P.Grid />
          <defs>
            <clipPath id="homoClip">
              <rect x="0" y="0" width={P.W} height={P.H} />
            </clipPath>
          </defs>
          <g clipPath="url(#homoClip)">
            {SHAPE.map((p, i) => (
              <line key={i} x1={P.X(O[0])} y1={P.Y(O[1])} x2={P.X(img[i][0])} y2={P.Y(img[i][1])} stroke="#8a9bb0" strokeDasharray="4 3" />
            ))}
            {SHAPE.map((p, i) => (
              <line key={`o${i}`} x1={P.X(O[0])} y1={P.Y(O[1])} x2={P.X(p[0])} y2={P.Y(p[1])} stroke="#8a9bb0" strokeDasharray="4 3" />
            ))}
            <polygon points={pts(SHAPE)} fill="rgba(74,144,217,0.2)" stroke="#4a90d9" strokeWidth="2" />
            <polygon points={pts(img)} fill="rgba(224,36,94,0.15)" stroke="#e0245e" strokeWidth="2" />
            {NAMES.map((n, i) => (
              <g key={n}>
                <text x={P.X(SHAPE[i][0]) + 4} y={P.Y(SHAPE[i][1]) - 4} fontSize="11" fill="#4a90d9">{n}</text>
                <text x={P.X(img[i][0]) + 4} y={P.Y(img[i][1]) - 4} fontSize="11" fill="#e0245e">{n}′</text>
              </g>
            ))}
          </g>
          <circle cx={P.X(O[0])} cy={P.Y(O[1])} r="5" fill="var(--ifm-font-color-base)" />
        </svg>
        <Typography sx={{ mt: 1 }}>
          位似中心 O({O[0]}, {O[1]})，OA′ : OA = {f2(Math.abs(k))}。A({SHAPE[0].join(', ')}) → A′({img[0].map(f2).join(', ')})
          {origin ? `　（以原点为中心：(x, y) → (${f2(k)}x, ${f2(k)}y)）` : ''}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          对应点的连线都经过位似中心；对应线段平行（或在同一直线上）。|k| {'>'} 1 放大，|k| {'<'} 1 缩小；k {'<'} 0 时位似图形在位似中心的另一侧。面积比 = k² = {f2(k * k)}。
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
