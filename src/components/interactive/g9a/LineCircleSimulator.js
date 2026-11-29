import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { fmt } from '../g8a/svgDrag';

/**
 * 31.2 直线和圆的位置关系：改变半径 r 和圆心到直线的距离 d。
 * d < r 相交（并用垂径定理算出弦长）、d = r 相切、d > r 相离。
 */
const W = 340;
const H = 260;
const U = 20;
const O = { x: W / 2, y: 110 };

export default function LineCircleSimulator() {
  const [r, setR] = useState(4);
  const [d, setD] = useState(2.5);
  const rel = d < r - 1e-9 ? '相交' : Math.abs(d - r) <= 1e-9 ? '相切' : '相离';
  const ly = O.y + d * U;
  const half = rel === '相交' ? Math.sqrt(r * r - d * d) : 0;
  const color = { 相交: '#e0245e', 相切: '#2a9d8f', 相离: '#4a90d9' }[rel];
  return (
    <CEBlock title="直线和圆的位置关系" subtitle="比较圆心到直线的距离 d 与半径 r">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <label>
            r = {r} <input type="range" min={1} max={5} step={0.5} value={r} onChange={(e) => setR(Number(e.target.value))} />
          </label>
          <label>
            d = {d} <input type="range" min={0} max={6} step={0.25} value={d} onChange={(e) => setD(Number(e.target.value))} />
          </label>
        </Stack>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block' }}>
          <circle cx={O.x} cy={O.y} r={r * U} fill="rgba(74,144,217,0.08)" stroke="var(--ifm-color-emphasis-800)" strokeWidth="1.8" />
          <line x1={10} x2={W - 10} y1={ly} y2={ly} stroke={color} strokeWidth="2.5" />
          <text x={W - 18} y={ly - 6} fontSize="13" fontStyle="italic" fill={color}>l</text>
          <line x1={O.x} y1={O.y} x2={O.x} y2={ly} stroke="#8a9bb0" strokeDasharray="5 4" strokeWidth="1.5" />
          {d > 0 ? <path d={`M${O.x + 9},${ly} v-9 h-9`} fill="none" stroke="#8a9bb0" /> : null}
          <text x={O.x + 6} y={(O.y + ly) / 2 + 4} fontSize="12" fill="var(--ifm-font-color-base)">d</text>
          <circle cx={O.x} cy={O.y} r="3" fill="var(--ifm-font-color-base)" />
          <text x={O.x - 14} y={O.y - 4} fontSize="12" fill="var(--ifm-font-color-base)">O</text>
          {rel === '相交' ? (
            <>
              <line x1={O.x} y1={O.y} x2={O.x + half * U} y2={ly} stroke="#f39c12" strokeWidth="1.5" />
              <text x={O.x + (half * U) / 2 + 6} y={(O.y + ly) / 2 - 2} fontSize="12" fill="#f39c12">r</text>
              {[-half, half].map((s, i) => (
                <circle key={i} cx={O.x + s * U} cy={ly} r="4.5" fill={color} />
              ))}
              <text x={O.x - half * U - 14} y={ly + 16} fontSize="12" fill="var(--ifm-font-color-base)">A</text>
              <text x={O.x + half * U + 4} y={ly + 16} fontSize="12" fill="var(--ifm-font-color-base)">B</text>
            </>
          ) : rel === '相切' ? (
            <>
              <circle cx={O.x} cy={ly} r="4.5" fill={color} />
              <text x={O.x + 6} y={ly + 16} fontSize="12" fill="var(--ifm-font-color-base)">切点</text>
            </>
          ) : null}
        </svg>
        <Typography sx={{ mt: 1 }}>
          d = {d}，r = {r}：d {d < r ? '<' : d === r ? '=' : '>'} r，直线与圆<b style={{ color }}>{rel}</b>，有 {rel === '相交' ? 2 : rel === '相切' ? 1 : 0} 个公共点。
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {rel === '相交'
            ? `垂径定理：弦 AB = 2√(r² − d²) = 2√(${r}² − ${d}²) ≈ ${fmt(2 * half, 2)}。`
            : rel === '相切'
              ? '相切时，半径垂直于切线：经过半径的外端并且垂直于这条半径的直线是圆的切线。'
              : '相离：直线上每个点到圆心的距离都大于半径。'}
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
