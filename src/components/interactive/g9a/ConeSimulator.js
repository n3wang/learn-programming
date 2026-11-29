import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { fmt } from '../g8a/svgDrag';

/**
 * 31.4 圆锥的侧面展开图：扇形的半径是母线 l，弧长等于底面周长 2πr。
 * 改变扇形的圆心角 n 和母线 l，看卷成的圆锥。
 */
const W = 380;
const H = 230;
const U = 14;

export default function ConeSimulator() {
  const [n, setN] = useState(216);
  const [l, setL] = useState(5);
  const r = (n * l) / 360;
  const h = Math.sqrt(Math.max(0, l * l - r * r));
  // sector on the left, centred at S
  const S = { x: 100, y: 120 };
  const R = l * U;
  const a0 = -90 - n / 2;
  const a1 = -90 + n / 2;
  const P = (deg) => [S.x + R * Math.cos((deg * Math.PI) / 180), S.y - R * Math.sin((deg * Math.PI) / 180)];
  const [sx, sy] = P(a0);
  const [ex, ey] = P(a1);
  const sector = n >= 360 ? null : `M${S.x},${S.y} L${sx},${sy} A${R},${R} 0 ${n > 180 ? 1 : 0} 0 ${ex},${ey} Z`;
  // cone on the right: apex at top
  const C = { x: 280, y: 40 };
  const base = C.y + h * U;
  return (
    <CEBlock title="圆锥的侧面展开图" subtitle="扇形卷起来：弧长 = 底面周长">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <label>
            圆心角 n = {n}° <input type="range" min={30} max={350} step={6} value={n} onChange={(e) => setN(Number(e.target.value))} />
          </label>
          <label>
            母线 l = {l} <input type="range" min={3} max={7} step={0.5} value={l} onChange={(e) => setL(Number(e.target.value))} />
          </label>
        </Stack>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block' }}>
          {sector ? <path d={sector} fill="rgba(224,36,94,0.15)" stroke="#e0245e" strokeWidth="2" /> : null}
          <text x={S.x - 4} y={S.y + 16} fontSize="12" fill="var(--ifm-font-color-base)">{n}°</text>
          <text x={(S.x + sx) / 2 - 12} y={(S.y + sy) / 2} fontSize="12" fill="var(--ifm-font-color-base)">l</text>
          <text x={S.x} y={18} fontSize="11" textAnchor="middle" fill="#e0245e">侧面展开图（扇形）</text>
          <line x1={C.x} y1={C.y} x2={C.x - r * U} y2={base} stroke="#e0245e" strokeWidth="2" />
          <line x1={C.x} y1={C.y} x2={C.x + r * U} y2={base} stroke="#e0245e" strokeWidth="2" />
          <ellipse cx={C.x} cy={base} rx={r * U} ry={Math.max(3, r * U * 0.25)} fill="rgba(74,144,217,0.12)" stroke="#4a90d9" strokeWidth="1.8" />
          <line x1={C.x} y1={C.y} x2={C.x} y2={base} stroke="#8a9bb0" strokeDasharray="4 3" />
          <line x1={C.x} y1={base} x2={C.x + r * U} y2={base} stroke="#4a90d9" strokeWidth="1.5" />
          <text x={C.x + (r * U) / 2} y={base + 14} fontSize="11" textAnchor="middle" fill="#4a90d9">r</text>
          <text x={C.x + 4} y={(C.y + base) / 2} fontSize="11" fill="#8a9bb0">h</text>
          <text x={C.x} y={18} fontSize="11" textAnchor="middle" fill="#4a90d9">卷成的圆锥</text>
        </svg>
        <Typography sx={{ mt: 1 }}>
          弧长 = {n}π × {l} ÷ 180 = 2πr，所以 <b>r = {fmt(r, 2)}</b>；高 h = √(l² − r²) ≈ {fmt(h, 2)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          侧面积 = 扇形面积 = ½ × 2πr × l = πrl ≈ {fmt(Math.PI * r * l, 2)}；全面积 = πrl + πr² ≈ {fmt(Math.PI * r * (l + r), 2)}。圆心角越大，底面越大、圆锥越扁。
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
