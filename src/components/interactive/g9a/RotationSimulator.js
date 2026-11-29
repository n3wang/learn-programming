import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import Button from '@site/src/components/ui/Button';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { useSvgPointer, fmt } from '../g8a/svgDrag';

/**
 * 30.1 / 30.2 旋转与中心对称：拖动旋转中心 O，拖动滑块改变旋转角。
 * 对应点到 O 的距离相等，对应点与 O 连线的夹角都等于旋转角；180° 时就是中心对称。
 */
const W = 360;
const H = 280;
const U = 26; // px per unit
const TRI = { A: [60, 210], B: [150, 230], C: [100, 140] };

export default function RotationSimulator() {
  const [O, setO] = useState({ x: 200, y: 150 });
  const [deg, setDeg] = useState(90);
  const { ref, bind } = useSvgPointer(({ x, y }) => setO({ x: Math.max(10, Math.min(W - 10, x)), y: Math.max(10, Math.min(H - 10, y)) }));
  // positive deg = counterclockwise on screen (SVG y points down)
  const t = (-deg * Math.PI) / 180;
  const rot = ([x, y]) => [O.x + (x - O.x) * Math.cos(t) - (y - O.y) * Math.sin(t), O.y + (x - O.x) * Math.sin(t) + (y - O.y) * Math.cos(t)];
  const img = Object.fromEntries(Object.entries(TRI).map(([n, p]) => [n, rot(p)]));
  const poly = (pts, color) => <polygon points={Object.values(pts).map((p) => p.join(',')).join(' ')} fill={`${color}22`} stroke={color} strokeWidth="2" />;
  const dist = (p) => Math.hypot(p[0] - O.x, p[1] - O.y) / U;
  const arc = (p, r, color) => {
    const a0 = Math.atan2(p[1] - O.y, p[0] - O.x);
    const a1 = a0 + t;
    const s = [O.x + r * Math.cos(a0), O.y + r * Math.sin(a0)];
    const e = [O.x + r * Math.cos(a1), O.y + r * Math.sin(a1)];
    const large = Math.abs(deg) > 180 ? 1 : 0;
    return <path d={`M${s} A${r},${r} 0 ${large} ${t > 0 ? 1 : 0} ${e}`} fill="none" stroke={color} strokeWidth="1.4" />;
  };
  const sym = Math.abs(Math.abs(deg) - 180) < 1e-9;
  return (
    <CEBlock title="图形的旋转" subtitle="拖动图中任意位置移动旋转中心 O">
      <CEBlock.Section>
        <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <label>
            旋转角 {deg > 0 ? `逆时针 ${deg}°` : deg < 0 ? `顺时针 ${-deg}°` : '0°'}{' '}
            <input type="range" min={-180} max={180} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
          </label>
          {[90, -90, 180].map((v) => (
            <Button key={v} size="small" variant={deg === v ? 'contained' : 'outlined'} onClick={() => setDeg(v)}>
              {v === 180 ? '180°（中心对称）' : v > 0 ? '逆时针 90°' : '顺时针 90°'}
            </Button>
          ))}
        </Stack>
        <svg ref={ref} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block', ...bind.style }} {...bind}>
          {poly(TRI, '#4a90d9')}
          {deg !== 0 ? poly(img, '#e0245e') : null}
          {['A', 'B', 'C'].map((n, i) => (
            <g key={n}>
              <line x1={O.x} y1={O.y} x2={TRI[n][0]} y2={TRI[n][1]} stroke="#8a9bb0" strokeDasharray="4 3" />
              <line x1={O.x} y1={O.y} x2={img[n][0]} y2={img[n][1]} stroke="#8a9bb0" strokeDasharray="4 3" />
              {deg !== 0 && i === 0 ? arc(TRI[n], 22, '#f39c12') : null}
              <text x={TRI[n][0] - 14} y={TRI[n][1] + 4} fontSize="13" fontWeight="700" fill="#4a90d9">{n}</text>
              <text x={img[n][0] + 6} y={img[n][1] + 4} fontSize="13" fontWeight="700" fill="#e0245e">{n}′</text>
            </g>
          ))}
          <circle cx={O.x} cy={O.y} r="6" fill="var(--ifm-font-color-base)" />
          <text x={O.x + 8} y={O.y - 8} fontSize="13" fontWeight="700" fill="var(--ifm-font-color-base)">O</text>
        </svg>
        <Typography sx={{ mt: 1 }}>
          OA = OA′ = {fmt(dist(TRI.A))}，OB = OB′ = {fmt(dist(TRI.B))}，OC = OC′ = {fmt(dist(TRI.C))}；∠AOA′ = ∠BOB′ = ∠COC′ = {Math.abs(deg)}°
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {sym
            ? '旋转 180°：对应点连线都经过 O，并且被 O 平分——△ABC 与 △A′B′C′ 关于点 O 中心对称。'
            : '旋转的性质：对应点到旋转中心的距离相等；对应点与旋转中心所连线段的夹角等于旋转角；旋转前、后的图形全等。'}
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
