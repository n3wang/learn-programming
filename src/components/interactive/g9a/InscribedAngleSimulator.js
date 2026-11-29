import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import ToggleButton from '@site/src/components/ui/ToggleButton';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { useSvgPointer } from '../g8a/svgDrag';

/**
 * 31.1.4 圆周角定理：拖动圆上的点 A、B、C（拖哪个点就近选）。
 * ∠ACB 始终等于它所对的弧的圆心角 ∠AOB 的一半；打开 D 看圆内接四边形的对角互补。
 */
const W = 320;
const R = 120;
const O = { x: W / 2, y: 150 };
const pt = (deg) => [O.x + R * Math.cos((deg * Math.PI) / 180), O.y - R * Math.sin((deg * Math.PI) / 180)];
const norm = (d) => ((d % 360) + 360) % 360;

export default function InscribedAngleSimulator() {
  const [ang, setAng] = useState({ A: 210, B: 330, C: 100, D: 270 });
  const [showD, setShowD] = useState(false);
  const [drag, setDrag] = useState('C');
  const { ref, bind } = useSvgPointer(({ x, y }, kind) => {
    const deg = norm((Math.atan2(O.y - y, x - O.x) * 180) / Math.PI);
    if (kind === 'down') {
      const names = showD ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C'];
      let best = 'C';
      let bd = Infinity;
      names.forEach((n) => {
        const [px, py] = pt(ang[n]);
        const d = Math.hypot(px - x, py - y);
        if (d < bd) (bd = d), (best = n);
      });
      setDrag(best);
      setAng((s) => ({ ...s, [best]: Math.round(deg) }));
      return;
    }
    setAng((s) => ({ ...s, [drag]: Math.round(deg) }));
  });
  const { A, B, C, D } = ang;
  // arc AB not containing C: its central angle
  const inArc = (from, to, t) => norm(t - from) < norm(to - from);
  const ccw = norm(B - A); // arc going ccw from A to B
  const cOnCcw = inArc(A, B, C);
  const arcAB = cOnCcw ? 360 - ccw : ccw; // the arc opposite C
  const insC = arcAB / 2;
  const dOpp = showD && inArc(A, B, D) !== cOnCcw;
  const P = { A: pt(A), B: pt(B), C: pt(C), D: pt(D) };
  const line = (p, q, color = 'var(--ifm-color-emphasis-800)', w = 2, dash) => <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={color} strokeWidth={w} strokeDasharray={dash} />;
  // arc highlight for the arc opposite C
  const start = cOnCcw ? B : A;
  const highlight = (() => {
    const [sx, sy] = pt(start);
    const [ex, ey] = pt(start + arcAB);
    return `M${sx},${sy} A${R},${R} 0 ${arcAB > 180 ? 1 : 0} 0 ${ex},${ey}`;
  })();
  return (
    <CEBlock title="圆周角与圆心角" subtitle="拖动 A、B、C（拖的是离手指最近的那个点）">
      <CEBlock.Section>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <ToggleButton value="d" size="small" selected={showD} onClick={() => setShowD(!showD)}>
            加一点 D（圆内接四边形）
          </ToggleButton>
        </Stack>
        <svg ref={ref} viewBox={`0 0 ${W} 300`} style={{ width: '100%', maxWidth: W, display: 'block', ...bind.style }} {...bind}>
          <circle cx={O.x} cy={O.y} r={R} fill="none" stroke="var(--ifm-color-emphasis-700)" strokeWidth="1.6" />
          <path d={highlight} fill="none" stroke="#f39c12" strokeWidth="5" opacity="0.7" />
          {arcAB < 359 ? (
            <>
              {line([O.x, O.y], P.A, '#2a9d8f', 1.6)}
              {line([O.x, O.y], P.B, '#2a9d8f', 1.6)}
            </>
          ) : null}
          {line(P.C, P.A, '#e0245e')}
          {line(P.C, P.B, '#e0245e')}
          {showD ? (
            <>
              {line(P.D, P.A, '#4a90d9')}
              {line(P.D, P.B, '#4a90d9')}
            </>
          ) : null}
          {line(P.A, P.B, 'var(--ifm-color-emphasis-500)', 1.2, '4 3')}
          <circle cx={O.x} cy={O.y} r="3" fill="var(--ifm-font-color-base)" />
          <text x={O.x + 6} y={O.y - 6} fontSize="12" fill="var(--ifm-font-color-base)">O</text>
          {(showD ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C']).map((n) => {
            const [x, y] = P[n];
            const [lx, ly] = pt(ang[n]).map((v, i) => v + ((i === 0 ? x - O.x : y - O.y) / R) * 14);
            return (
              <g key={n}>
                <circle cx={x} cy={y} r="7" fill={n === 'C' ? '#e0245e' : n === 'D' ? '#4a90d9' : '#2a9d8f'} opacity="0.85" />
                <text x={lx - 4} y={ly + 4} fontSize="13" fontWeight="700" fill="var(--ifm-font-color-base)">{n}</text>
              </g>
            );
          })}
        </svg>
        <Typography sx={{ mt: 1 }}>
          <span style={{ color: '#f39c12' }}>橙色弧 AB</span> 的圆心角 <span style={{ color: '#2a9d8f' }}>∠AOB = {arcAB}°</span>，圆周角{' '}
          <span style={{ color: '#e0245e' }}>
            ∠ACB = <b>{insC}°</b>
          </span>
          {' '}= ½ × {arcAB}°
          {showD ? (
            <>
              ；<span style={{ color: '#4a90d9' }}>∠ADB = {dOpp ? 180 - insC : insC}°</span>
            </>
          ) : null}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {showD
            ? dOpp
              ? `C、D 在弦 AB 两侧：ACBD 是圆内接四边形，∠ACB + ∠ADB = ${insC}° + ${180 - insC}° = 180°（对角互补）。`
              : 'C、D 在弦 AB 同侧：同弧所对的圆周角相等，∠ADB = ∠ACB。把 D 拖到另一侧试试。'
            : arcAB === 180
              ? 'AB 是直径：直径所对的圆周角是直角。'
              : '沿圆拖动 C（不越过 A、B），∠ACB 不变：同弧所对的圆周角相等，都等于圆心角的一半。'}
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
