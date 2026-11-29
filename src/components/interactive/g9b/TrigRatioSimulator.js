import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { fmt } from '../g8a/svgDrag';

/**
 * 34.1 锐角三角函数：改变锐角 A 和三角形的大小。
 * 大小变了，sin A、cos A、tan A 不变——它们只由角 A 决定。
 */
const W = 360;
const H = 240;
const SPECIAL = { 30: ['1/2', '√3/2', '√3/3'], 45: ['√2/2', '√2/2', '1'], 60: ['√3/2', '1/2', '√3'] };

export default function TrigRatioSimulator() {
  const [A, setA] = useState(35);
  const [size, setSize] = useState(1);
  const r = (A * Math.PI) / 180;
  // fit: adjacent b along x, opposite a up; keep within box
  const base = Math.min(280, 190 / Math.tan(r)) * size;
  const b = base;
  const a = b * Math.tan(r);
  const c = Math.hypot(a, b);
  const P = { A: [30, 220], C: [30 + b, 220], B: [30 + b, 220 - a] };
  const U = 40; // px per unit for the numeric labels
  const sp = SPECIAL[A];
  return (
    <CEBlock title="锐角三角函数" subtitle="改变∠A 和三角形的大小，看三个比值">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <label>
            ∠A = {A}° <input type="range" min={5} max={80} step={1} value={A} onChange={(e) => setA(Number(e.target.value))} />
          </label>
          <label>
            大小 × {fmt(size, 2)} <input type="range" min={0.4} max={1} step={0.05} value={size} onChange={(e) => setSize(Number(e.target.value))} />
          </label>
        </Stack>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block' }}>
          <polygon points={[P.A, P.C, P.B].map((p) => p.join(',')).join(' ')} fill="rgba(74,144,217,0.1)" stroke="none" />
          <line x1={P.A[0]} y1={P.A[1]} x2={P.C[0]} y2={P.C[1]} stroke="#2a9d8f" strokeWidth="3" />
          <line x1={P.C[0]} y1={P.C[1]} x2={P.B[0]} y2={P.B[1]} stroke="#e0245e" strokeWidth="3" />
          <line x1={P.A[0]} y1={P.A[1]} x2={P.B[0]} y2={P.B[1]} stroke="#4a90d9" strokeWidth="3" />
          <path d={`M${P.C[0] - 10},${P.C[1]} v-10 h10`} fill="none" stroke="var(--ifm-color-emphasis-700)" />
          <path d={`M${P.A[0] + 26},${P.A[1]} A26,26 0 0 0 ${P.A[0] + 26 * Math.cos(r)},${P.A[1] - 26 * Math.sin(r)}`} fill="none" stroke="#f39c12" strokeWidth="1.6" />
          <text x={P.A[0] - 14} y={P.A[1] + 4} fontSize="13" fontWeight="700" fill="var(--ifm-font-color-base)">A</text>
          <text x={P.C[0] + 5} y={P.C[1] + 14} fontSize="13" fontWeight="700" fill="var(--ifm-font-color-base)">C</text>
          <text x={P.B[0] + 5} y={P.B[1] + 4} fontSize="13" fontWeight="700" fill="var(--ifm-font-color-base)">B</text>
          <text x={(P.A[0] + P.C[0]) / 2} y={P.A[1] + 16} fontSize="11" textAnchor="middle" fill="#2a9d8f">邻边 b = {fmt(b / U, 2)}</text>
          <text x={P.C[0] + 6} y={(P.C[1] + P.B[1]) / 2} fontSize="11" fill="#e0245e">对边 a = {fmt(a / U, 2)}</text>
          <text x={(P.A[0] + P.B[0]) / 2 - 10} y={(P.A[1] + P.B[1]) / 2 - 8} fontSize="11" textAnchor="end" fill="#4a90d9">斜边 c = {fmt(c / U, 2)}</text>
        </svg>
        <Typography sx={{ mt: 1 }}>
          <span style={{ color: '#e0245e' }}>sin A</span> = a/c = <b>{fmt(Math.sin(r), 4)}</b>　<span style={{ color: '#2a9d8f' }}>cos A</span> = b/c = <b>{fmt(Math.cos(r), 4)}</b>　tan A = a/b = <b>{fmt(Math.tan(r), 4)}</b>
          {sp ? `　（${A}°：${sp[0]}，${sp[1]}，${sp[2]}）` : ''}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          改变大小，三边都按同一比例变化，三个比值不变（相似三角形对应边成比例）。∠A 增大时 sin A、tan A 增大，cos A 减小；sin A = cos(90° − A) = cos B。试试 30°、45°、60°。
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
