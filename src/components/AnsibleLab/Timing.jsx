import React, {useMemo, useState} from 'react';
import Frame from './Frame';
import styles from './styles.module.css';

const TASKS = [
  {name: 'install', color: '#3b82c4'},
  {name: 'configure', color: '#8a63d2'},
  {name: 'migrate', color: '#c2701c'},
  {name: 'restart', color: '#2a9d6f'},
];
// Seconds of real work per task on each host. web3 is the slow one.
export const WORK = {web1: [4, 1, 2, 1], web2: [3, 1, 2, 1], web3: [9, 1, 5, 1], web4: [4, 1, 2, 1], web5: [3, 1, 2, 1], web6: [4, 1, 3, 1]};

export function schedule({forks, strategy, pipelining}) {
  const extra = pipelining ? 0.3 : 1;
  const hosts = Object.keys(WORK);
  const workers = Array(forks).fill(0);
  const bars = [];
  const take = (h, t, from) => {
    const w = workers.indexOf(Math.min(...workers));
    const start = Math.max(workers[w], from);
    const end = start + extra + WORK[h][t];
    workers[w] = end;
    bars.push({h, t, start, end});
    return end;
  };
  if (strategy === 'linear') {
    let from = 0;
    TASKS.forEach((_, t) => {
      from = Math.max(...hosts.map((h) => take(h, t, from)));
    });
  } else {
    const next = Object.fromEntries(hosts.map((h) => [h, {t: 0, at: 0}]));
    for (let n = 0; n < hosts.length * TASKS.length; n += 1) {
      const free = Math.min(...workers);
      const ready = hosts.filter((h) => next[h].t < TASKS.length).sort((a, b) => Math.max(next[a].at, free) - Math.max(next[b].at, free) || next[a].t - next[b].t);
      const h = ready[0];
      next[h].at = take(h, next[h].t, next[h].at);
      next[h].t += 1;
    }
  }
  return {bars, total: Math.max(...bars.map((b) => b.end))};
}

export default function AnsibleTiming() {
  const [forks, setForks] = useState(2);
  const [strategy, setStrategy] = useState('linear');
  const [pipelining, setPipelining] = useState(false);
  const {bars, total} = useMemo(() => schedule({forks, strategy, pipelining}), [forks, strategy, pipelining]);
  const slowest = useMemo(() => schedule({forks: 1, strategy: 'linear', pipelining: false}).total, []);
  const hosts = Object.keys(WORK);
  const span = Math.max(total, 20);
  const x = (s) => 48 + (s / span) * 540;
  return (
    <Frame title="Where does the time go?" subtitle="Four tasks on six servers. Each bar is one task on one server.">
      <div className={styles.panel}>
        <div className={styles.controls}>
          <label><code>forks</code> {forks}<input type="range" min="1" max="6" value={forks} onChange={(e) => setForks(Number(e.target.value))} /></label>
          <label><code>strategy</code><select value={strategy} onChange={(e) => setStrategy(e.target.value)}><option>linear</option><option>free</option></select></label>
          <label><input type="checkbox" checked={pipelining} onChange={(e) => setPipelining(e.target.checked)} />pipelining</label>
        </div>
        <div className={styles.scroll}>
          <svg className={styles.gantt} viewBox="0 0 600 190" role="img" aria-label={`Timeline, ${total.toFixed(1)} seconds in total`}>
            {hosts.map((h, i) => <text key={h} x="0" y={24 + i * 26}>{h}</text>)}
            {bars.map((b) => (
              <rect key={`${b.h}${b.t}`} className={styles.seg} x={x(b.start)} y={10 + hosts.indexOf(b.h) * 26} width={Math.max(1, x(b.end) - x(b.start))} height="20" rx="3" fill={TASKS[b.t].color}>
                <title>{`${TASKS[b.t].name} on ${b.h}: ${b.start.toFixed(1)}s to ${b.end.toFixed(1)}s`}</title>
              </rect>
            ))}
            {TASKS.map((t, i) => <g key={t.name}><rect x={48 + i * 100} y="172" width="11" height="11" rx="2" fill={t.color} /><text x={64 + i * 100} y="182">{t.name}</text></g>)}
          </svg>
        </div>
        <p role="status">Total: <strong>{total.toFixed(1)} s</strong>. One server at a time without pipelining takes {slowest.toFixed(0)} s.</p>
      </div>
    </Frame>
  );
}
