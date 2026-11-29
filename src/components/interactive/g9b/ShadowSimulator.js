import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import ToggleButton from '@site/src/components/ui/ToggleButton';
import ToggleButtonGroup from '@site/src/components/ui/ToggleButtonGroup';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import { useSvgPointer, fmt } from '../g8a/svgDrag';

/**
 * 35.1 中心投影与平行投影：拖动小人，比较路灯下（中心投影）和太阳光下（平行投影）的影子。
 */
const W = 380;
const H = 220;
const G = 190; // ground y
const U = 30; // px per metre
const LAMP_X = 50;
const LAMP_H = 5; // m
const MAN_H = 1.6; // m

export default function ShadowSimulator() {
  const [mode, setMode] = useState('lamp');
  const [x, setX] = useState(150);
  const [sun, setSun] = useState(45);
  const { ref, bind } = useSvgPointer(({ x: px }) => setX(Math.max(LAMP_X + 15, Math.min(W - 120, px))));
  const d = (x - LAMP_X) / U;
  const shadow = mode === 'lamp' ? (MAN_H * d) / (LAMP_H - MAN_H) : MAN_H / Math.tan((sun * Math.PI) / 180);
  const tipX = x + shadow * U;
  const headY = G - MAN_H * U;
  const lampY = G - LAMP_H * U;
  return (
    <CEBlock title="影子：中心投影与平行投影" subtitle="左右拖动小人">
      <CEBlock.Section>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <ToggleButtonGroup exclusive size="small" value={mode} onChange={(_, v) => v && setMode(v)}>
            <ToggleButton value="lamp">路灯（中心投影）</ToggleButton>
            <ToggleButton value="sun">太阳光（平行投影）</ToggleButton>
          </ToggleButtonGroup>
          {mode === 'sun' ? (
            <label>
              太阳高度角 {sun}° <input type="range" min={20} max={80} step={1} value={sun} onChange={(e) => setSun(Number(e.target.value))} />
            </label>
          ) : null}
        </Stack>
        <svg ref={ref} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block', ...bind.style }} {...bind}>
          <line x1={0} x2={W} y1={G} y2={G} stroke="var(--ifm-color-emphasis-700)" strokeWidth="2" />
          {mode === 'lamp' ? (
            <>
              <line x1={LAMP_X} x2={LAMP_X} y1={G} y2={lampY} stroke="var(--ifm-color-emphasis-800)" strokeWidth="4" />
              <circle cx={LAMP_X} cy={lampY} r="7" fill="#f39c12" />
              <line x1={LAMP_X} y1={lampY} x2={tipX} y2={G} stroke="#f39c12" strokeDasharray="5 4" />
            </>
          ) : (
            [0, 1, 2].map((i) => {
              const dx = 200 / Math.tan((sun * Math.PI) / 180);
              const off = (i - 1) * 40;
              return <line key={i} x1={tipX + off - dx} y1={G - 200} x2={tipX + off} y2={G} stroke="#f39c12" strokeDasharray="5 4" opacity={i === 1 ? 1 : 0.5} />;
            })
          )}
          <line x1={x} x2={tipX} y1={G} y2={G} stroke="#e0245e" strokeWidth="6" opacity="0.7" />
          <line x1={x} x2={x} y1={G} y2={headY + 8} stroke="#4a90d9" strokeWidth="4" />
          <circle cx={x} cy={headY + 4} r="6" fill="#4a90d9" />
        </svg>
        <Typography sx={{ mt: 1 }}>
          {mode === 'lamp'
            ? `离灯杆 ${fmt(d, 1)} m，影长 = 1.6 × ${fmt(d, 1)} ÷ (5 − 1.6) ≈ ${fmt(shadow, 2)} m`
            : `影长 = 1.6 ÷ tan ${sun}° ≈ ${fmt(shadow, 2)} m（不管站在哪里都一样）`}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {mode === 'lamp'
            ? '中心投影：光线从一点发出。离点光源越远，影子越长；走到灯下，影子最短。'
            : '平行投影：太阳光线互相平行。同一时刻，物高与影长成比例；太阳越高（高度角越大），影子越短。'}
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
