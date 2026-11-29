import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { useSvgPointer } from '../g8a/svgDrag';
import { plane, f2 } from './plane';

/**
 * 29.1 反比例函数 y = k/x：拖动滑块改变 k，拖动曲线上的点 P。
 * 矩形 OAPB 的面积始终等于 |k|（k 的几何意义）。
 */
const P = plane([-7, 7], [-7, 7], 22);

export default function InverseFunctionSimulator() {
  const [k, setK] = useState(6);
  const [px, setPx] = useState(2);
  const { ref, bind } = useSvgPointer(({ x }) => {
    const [mx] = P.toMath(x, 0);
    const v = Math.round(mx * 4) / 4;
    if (Math.abs(v) >= 0.5 && Math.abs(v) <= 6.75) setPx(v);
  });
  const py = k / px;
  const inView = Math.abs(py) <= 7;
  const f = (x) => (Math.abs(x) < 1e-6 ? NaN : k / x);
  const q = k > 0 ? (px > 0 ? '一' : '三') : px > 0 ? '四' : '二';
  return (
    <CEBlock title="反比例函数 y = k/x 的图象" subtitle="拖动曲线上的点 P：矩形 OAPB 的面积总是 |k|">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <label>
            k = {k}{' '}
            <input type="range" min={-12} max={12} step={1} value={k} onChange={(e) => setK(Number(e.target.value) || (k > 0 ? -1 : 1))} />
          </label>
          <Typography variant="body2" color="text.secondary">
            （在图上左右拖动，移动点 P）
          </Typography>
        </Stack>
        <svg ref={ref} viewBox={`0 0 ${P.W} ${P.H}`} style={{ width: '100%', maxWidth: 340, display: 'block', ...bind.style }} {...bind}>
          <P.Grid />
          {inView ? (
            <polygon
              points={[
                [0, 0],
                [px, 0],
                [px, py],
                [0, py],
              ]
                .map(([x, y]) => `${P.X(x)},${P.Y(y)}`)
                .join(' ')}
              fill="rgba(42,157,143,0.2)"
              stroke="#2a9d8f"
              strokeDasharray="5 3"
            />
          ) : null}
          <path d={P.path(f, -7, -0.01, 400)} fill="none" stroke="#e0245e" strokeWidth="2.5" />
          <path d={P.path(f, 0.01, 7, 400)} fill="none" stroke="#e0245e" strokeWidth="2.5" />
          {inView ? (
            <g>
              <circle cx={P.X(px)} cy={P.Y(py)} r="7" fill="#e0245e" opacity="0.85" />
              <text x={P.X(px) + 9} y={P.Y(py) - 8} fontSize="12" fontWeight="700" fill="var(--ifm-font-color-base)">P</text>
              <text x={P.X(px) - 4} y={P.Y(0) + (py > 0 ? 22 : -8)} fontSize="11" fill="#2a9d8f">A</text>
              <text x={P.X(0) + (px > 0 ? -14 : 6)} y={P.Y(py) + 4} fontSize="11" fill="#2a9d8f">B</text>
            </g>
          ) : null}
        </svg>
        <Typography sx={{ mt: 1 }}>
          P({f2(px)}, {f2(py)})：矩形 OAPB 的面积 = |{f2(px)}| × |{f2(py)}| = <b>{Math.abs(k)}</b> = |k|；△OAP 的面积 = {f2(Math.abs(k) / 2)}。
        </Typography>
        <Typography variant="body2" color="text.secondary">
          k {k > 0 ? '> 0：双曲线两支在第一、三象限，在每个象限内 y 随 x 的增大而减小' : '< 0：双曲线两支在第二、四象限，在每个象限内 y 随 x 的增大而增大'}。P 现在在第{q}象限。曲线无限接近坐标轴，但永远不与坐标轴相交。
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
