import React, { useState } from 'react';
import Stack from '@site/src/components/ui/Stack';
import Typography from '@site/src/components/ui/Typography';
import Button from '@site/src/components/ui/Button';
import ToggleButton from '@site/src/components/ui/ToggleButton';
import ToggleButtonGroup from '@site/src/components/ui/ToggleButtonGroup';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';

/**
 * 32.3 用频率估计概率：重复做同一个试验，看「频率」怎样随次数增加稳定在概率附近。
 */
const EXPS = {
  coin: { label: '抛硬币：正面向上', p: 1 / 2, pText: '1/2', run: () => Math.random() < 0.5 },
  die: { label: '掷骰子：点数为 6', p: 1 / 6, pText: '1/6', run: () => Math.floor(Math.random() * 6) === 5 },
  sum7: { label: '掷两枚骰子：点数和为 7', p: 1 / 6, pText: '6/36 = 1/6', run: () => Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 2 === 7 },
  ball: { label: '袋中 3 红 2 白：摸到红球', p: 3 / 5, pText: '3/5', run: () => Math.random() < 0.6 },
};
const W = 360;
const H = 190;
const PAD = 34;

export default function ProbabilitySimulator() {
  const [kind, setKind] = useState('coin');
  const [hist, setHist] = useState([]); // cumulative frequency after each trial (sampled)
  const [n, setN] = useState(0);
  const [hits, setHits] = useState(0);
  const exp = EXPS[kind];
  const runMore = (k) => {
    let h = hits;
    let t = n;
    const add = [];
    for (let i = 0; i < k; i++) {
      t++;
      if (exp.run()) h++;
      if (t <= 50 || t % Math.ceil(t / 200) === 0) add.push([t, h / t]);
    }
    setHits(h);
    setN(t);
    setHist((s) => [...s, ...add].slice(-1200));
  };
  const reset = (k = kind) => {
    setKind(k);
    setHist([]);
    setN(0);
    setHits(0);
  };
  const maxN = Math.max(10, n);
  // log-scale x so early swings and later stability are both visible
  const X = (t) => PAD + ((W - PAD - 10) * Math.log10(t)) / Math.log10(maxN);
  const Y = (f) => H - 22 - f * (H - 34);
  return (
    <CEBlock title="用频率估计概率" subtitle="次数越多，频率越稳定在概率附近">
      <CEBlock.Section>
        <ToggleButtonGroup exclusive size="small" value={kind} onChange={(_, v) => v && reset(v)} sx={{ flexWrap: 'wrap', mb: 1 }}>
          {Object.entries(EXPS).map(([k, e]) => (
            <ToggleButton key={k} value={k}>
              {e.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          {[1, 10, 100, 1000, 10000].map((k) => (
            <Button key={k} size="small" variant="outlined" onClick={() => runMore(k)}>
              再做 {k} 次
            </Button>
          ))}
          <Button size="small" variant="text" onClick={() => reset()}>
            清零
          </Button>
        </Stack>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, display: 'block' }}>
          <line x1={PAD} x2={W - 10} y1={Y(0)} y2={Y(0)} stroke="var(--ifm-color-emphasis-700)" />
          <line x1={PAD} x2={PAD} y1={Y(0)} y2={Y(1)} stroke="var(--ifm-color-emphasis-700)" />
          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <g key={v}>
              <line x1={PAD} x2={W - 10} y1={Y(v)} y2={Y(v)} stroke="var(--ifm-color-emphasis-200)" />
              <text x={PAD - 4} y={Y(v) + 3} fontSize="9" textAnchor="end" fill="var(--ifm-color-emphasis-600)">{v}</text>
            </g>
          ))}
          {[1, 10, 100, 1000, 10000, 100000].filter((t) => t <= maxN).map((t) => (
            <text key={t} x={X(t)} y={H - 8} fontSize="9" textAnchor="middle" fill="var(--ifm-color-emphasis-600)">{t}</text>
          ))}
          <line x1={PAD} x2={W - 10} y1={Y(exp.p)} y2={Y(exp.p)} stroke="#2a9d8f" strokeWidth="1.6" strokeDasharray="6 4" />
          <text x={W - 12} y={Y(exp.p) - 4} fontSize="10" textAnchor="end" fill="#2a9d8f">概率 {exp.pText}</text>
          {hist.length > 1 ? <polyline points={hist.map(([t, f]) => `${X(t).toFixed(1)},${Y(f).toFixed(1)}`).join(' ')} fill="none" stroke="#e0245e" strokeWidth="1.8" /> : null}
        </svg>
        <Typography sx={{ mt: 1 }}>
          已做 {n} 次，事件发生 {hits} 次，频率 = {n ? (hits / n).toFixed(4) : '—'}（概率 {exp.p.toFixed(4)}）
        </Typography>
        <Typography variant="body2" color="text.secondary">
          横轴是试验次数（按 1、10、100… 等距画）。刚开始频率上下跳得厉害；次数越多，摆动越小，越靠近绿色虚线——所以可以用大量重复试验的频率估计概率。但即使概率是 1/2，掷 10 次也不一定恰好 5 次正面。
        </Typography>
      </CEBlock.Section>
    </CEBlock>
  );
}
