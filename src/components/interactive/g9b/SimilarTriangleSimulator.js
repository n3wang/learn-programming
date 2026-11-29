import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { useSvgPointer, fmt } from '../g8a/svgDrag';

/**
 * 33.2 平行于三角形一边的直线截得的三角形与原三角形相似：
 * 拖动顶点 A，用滑块移动 DE（DE ∥ BC），看 AD/AB = AE/AC = DE/BC，面积比是相似比的平方。
 */
const W = 360;
const H = 260;
const U = 30;
const B = { x: 40, y: 230 };
const C = { x: 320, y: 230 };

export default function SimilarTriangleSimulator() {
  const [A, setA] = useState({ x: 140, y: 40 });
  const [t, setT] = useState(0.5);
  const { ref, bind } = useSvgPointer(({ x, y }) => setA({ x: Math.max(20, Math.min(W - 20, x)), y: Math.max(15, Math.min(190, y)) }));
  const D = { x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t };
  const E = { x: A.x + (C.x - A.x) * t, y: A.y + (C.y - A.y) * t };
  const len = (p, q) => Math.hypot(p.x - q.x, p.y - q.y) / U;
  const ab = len(A, B);
  const ad = len(A, D);
  const ac = len(A, C);
  const ae = len(A, E);
  const de = len(D, E);
  const bc = len(B, C);
  return (
    <CEBlock title="DE ∥ BC 截出的相似三角形" subtitle="拖动顶点 A；滑块移动 DE">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
          <label>
            AD : AB = {fmt(t, 2)} <input type="range" min={0.1} max={0.95} step={0.05} value={t} onChange={(e) => setT(Number(e.target.value))} />
          </label>
        </Stack>
        <svg ref={ref} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block', ...bind.style }} {...bind}>
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(74,144,217,0.1)" stroke="var(--ifm-color-emphasis-800)" strokeWidth="2" />
          <polygon points={`${A.x},${A.y} ${D.x},${D.y} ${E.x},${E.y}`} fill="rgba(224,36,94,0.2)" stroke="#e0245e" strokeWidth="2" />
          {[
            ['A', A, -4, -8],
            ['B', B, -16, 14],
            ['C', C, 6, 14],
            ['D', D, -16, 4],
            ['E', E, 8, 4],
          ].map(([n, p, dx, dy]) => (
            <text key={n} x={p.x + dx} y={p.y + dy} fontSize="14" fontWeight="700" fill="var(--ifm-font-color-base)">
              {n}
            </text>
          ))}
          <circle cx={A.x} cy={A.y} r="8" fill="#e0245e" opacity="0.8" />
        </svg>
        <Typography sx={{ mt: 1 }}>
          AD/AB = {fmt(ad, 2)}/{fmt(ab, 2)} = <b>{fmt(ad / ab, 2)}</b>，AE/AC = {fmt(ae, 2)}/{fmt(ac, 2)} = <b>{fmt(ae / ac, 2)}</b>，DE/BC = {fmt(de, 2)}/{fmt(bc, 2)} = <b>{fmt(de / bc, 2)}</b>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          △ADE ∽ △ABC，相似比 k = {fmt(t, 2)}；周长比也是 {fmt(t, 2)}，面积比 = k² = {fmt(t * t, 3)}。三角形的形状随你拖动 A 改变，这三个比始终相等。
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
