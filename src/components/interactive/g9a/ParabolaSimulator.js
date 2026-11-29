import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import ToggleButton from '@site/src/components/ui/ToggleButton';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { plane, f2 } from './plane';

/**
 * 28.1 二次函数 y = a(x − h)² + k：拖动滑块改变 a、h、k，看开口、对称轴、顶点、
 * 与 x 轴的交点怎样变化；可同时显示 y = ax²（看平移关系）。
 */
const P = plane([-7, 7], [-7, 7], 22);

const sgn = (v, first = false) => (v < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ');
function general(a, b, c) {
  const parts = [];
  const push = (co, body) => {
    if (Math.abs(co) < 1e-9) return;
    const abs = Math.abs(co);
    parts.push(`${sgn(co, !parts.length)}${body && abs === 1 ? '' : f2(abs)}${body}`);
  };
  push(a, 'x²');
  push(b, 'x');
  push(c, '');
  return parts.join('') || '0';
}

export default function ParabolaSimulator() {
  const [a, setA] = useState(1);
  const [h, setH] = useState(2);
  const [k, setK] = useState(-3);
  const [ghost, setGhost] = useState(true);
  const b = -2 * a * h;
  const c = a * h * h + k;
  const D = b * b - 4 * a * c;
  const roots = D > 1e-9 ? [h - Math.sqrt(-k / a), h + Math.sqrt(-k / a)] : Math.abs(D) <= 1e-9 ? [h] : [];
  const f = (x) => a * (x - h) ** 2 + k;
  const vf = `y = ${a === 1 ? '' : a === -1 ? '−' : f2(a)}${h === 0 ? 'x²' : `(x ${h > 0 ? '−' : '+'} ${f2(Math.abs(h))})²`}${k === 0 ? '' : ` ${k > 0 ? '+' : '−'} ${f2(Math.abs(k))}`}`;
  return (
    <CEBlock title="抛物线 y = a(x − h)² + k" subtitle="a 管开口和宽窄，(h, k) 是顶点">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <label>
            a = {f2(a)}{' '}
            <input type="range" min={-3} max={3} step={0.25} value={a} onChange={(e) => setA(Number(e.target.value) || 0.25)} />
          </label>
          <label>
            h = {f2(h)} <input type="range" min={-5} max={5} step={0.5} value={h} onChange={(e) => setH(Number(e.target.value))} />
          </label>
          <label>
            k = {f2(k)} <input type="range" min={-5} max={5} step={0.5} value={k} onChange={(e) => setK(Number(e.target.value))} />
          </label>
          <ToggleButton value="g" size="small" selected={ghost} onClick={() => setGhost(!ghost)}>
            显示 y = ax²
          </ToggleButton>
        </Stack>
        <svg viewBox={`0 0 ${P.W} ${P.H}`} style={{ width: '100%', maxWidth: 340, display: 'block' }}>
          <P.Grid />
          {ghost ? <path d={P.path((x) => a * x * x)} fill="none" stroke="#8a9bb0" strokeWidth="1.5" strokeDasharray="6 4" /> : null}
          <line x1={P.X(h)} x2={P.X(h)} y1={0} y2={P.H} stroke="#2a9d8f" strokeWidth="1.4" strokeDasharray="5 4" />
          <path d={P.path(f)} fill="none" stroke="#e0245e" strokeWidth="2.5" />
          {ghost && (h !== 0 || k !== 0) ? (
            <line x1={P.X(0)} y1={P.Y(0)} x2={P.X(h)} y2={P.Y(k)} stroke="#8a9bb0" strokeWidth="1.2" markerEnd="url(#pbArrow)" />
          ) : null}
          <defs>
            <marker id="pbArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#8a9bb0" />
            </marker>
          </defs>
          <circle cx={P.X(h)} cy={P.Y(k)} r="4.5" fill="#e0245e" />
          <text x={P.X(h) + 7} y={P.Y(k) + (a > 0 ? 16 : -8)} fontSize="11" fill="#e0245e">({f2(h)}, {f2(k)})</text>
          {roots.map((r) => (
            <circle key={r} cx={P.X(r)} cy={P.Y(0)} r="4" fill="#4a90d9" />
          ))}
          <circle cx={P.X(0)} cy={P.Y(c)} r="3.5" fill="#f39c12" />
        </svg>
        <Typography sx={{ mt: 1 }}>
          <b>{vf}</b>　即　y = {general(a, b, c)}
        </Typography>
        <Typography variant="body2">
          开口{a > 0 ? '向上' : '向下'}（|a| = {f2(Math.abs(a))}，{Math.abs(a) > 1 ? '比 y = x² 窄' : Math.abs(a) < 1 ? '比 y = x² 宽' : '和 y = x² 一样宽'}）；
          <span style={{ color: '#2a9d8f' }}> 对称轴 x = {f2(h)}</span>；<span style={{ color: '#e0245e' }}>顶点 ({f2(h)}, {f2(k)})</span>，函数有最{a > 0 ? '小' : '大'}值 {f2(k)}；
          <span style={{ color: '#f39c12' }}> 与 y 轴交于 (0, {f2(c)})</span>。
        </Typography>
        <Typography variant="body2" sx={{ color: '#4a90d9' }}>
          Δ = b² − 4ac = {f2(D)}：
          {roots.length === 2
            ? `与 x 轴有两个交点，横坐标约 ${f2(roots[0])}、${f2(roots[1])}`
            : roots.length === 1
              ? `顶点在 x 轴上，只有一个公共点 (${f2(h)}, 0)`
              : '与 x 轴没有公共点'}
          。
        </Typography>
        {ghost ? (
          <Typography variant="body2" color="text.secondary">
            由 y = {a === 1 ? '' : a === -1 ? '−' : f2(a)}x² 向{h >= 0 ? '右' : '左'}平移 {f2(Math.abs(h))} 个单位、再向{k >= 0 ? '上' : '下'}平移 {f2(Math.abs(k))} 个单位得到（灰色箭头是顶点的移动）。
          </Typography>
        ) : null}
      </CEBlock.Section>
    </CEBlock>
  );
}
