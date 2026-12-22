import React, {useMemo, useState} from 'react';
import Frame from './Frame';
import {groupsOf, matchPattern, parseInventory} from './inventory';
import styles from './styles.module.css';

const INI = `[web]
web[1:4]
[db]
db[1:3]
[cache]
redis1
[paris]
web1
web2
db1
[tokyo]
web3
web4
db2
db3
redis1
[staging]
web4
db3
`;

export const PATTERN_GOALS = [
  {ask: 'Every web server', want: 'web'},
  {ask: 'Web and database servers, nothing else', want: 'web:db'},
  {ask: 'Only the web servers that are in Tokyo', want: 'web:&tokyo'},
  {ask: 'All servers except staging', want: 'all:!staging'},
  {ask: 'The first two web servers', want: 'web[0:1]'},
  {ask: 'Databases in Tokyo that are not staging', want: 'db:&tokyo:!staging'},
];

export default function AnsibleHostPatterns() {
  const inv = useMemo(() => parseInventory(INI), []);
  const [pattern, setPattern] = useState('web');
  const [goal, setGoal] = useState(0);
  const [solved, setSolved] = useState({});
  const got = useMemo(() => {
    try {
      return matchPattern(inv, pattern.trim() || ' ');
    } catch {
      return {hosts: [], unknown: [pattern]};
    }
  }, [inv, pattern]);
  const want = matchPattern(inv, PATTERN_GOALS[goal].want).hosts;
  const hit = want.length === got.hosts.length && want.every((h) => got.hosts.includes(h));
  const type = (v) => {
    setPattern(v);
    try {
      const m = matchPattern(inv, v.trim() || ' ').hosts;
      if (m.length === want.length && want.every((h) => m.includes(h))) setSolved((s) => ({...s, [goal]: true}));
    } catch {
      // An unfinished pattern matches nothing yet.
    }
  };
  return (
    <Frame title="Light up the right servers" subtitle="Type a host pattern. Green servers are right, red ones should not match, and dashed ones are missing.">
      <div className={styles.panel}>
        <div className={styles.controls}>
          {PATTERN_GOALS.map((g, i) => (
            <button key={g.ask} type="button" className={styles.btn} aria-pressed={goal === i} aria-label={`Goal ${i + 1}${solved[i] ? ', solved' : ''}`} onClick={() => { setGoal(i); setPattern(''); }}>
              {solved[i] ? '✓ ' : ''}{i + 1}
            </button>
          ))}
        </div>
        <p><strong>Goal {goal + 1}:</strong> {PATTERN_GOALS[goal].ask}.</p>
        <div className={styles.controls}>
          <code>hosts:</code>
          <input className={styles.text} aria-label="Host pattern" value={pattern} onChange={(e) => type(e.target.value)} spellCheck={false} autoCapitalize="off" />
        </div>
        <div className={styles.fleet}>
          {Object.keys(inv.hosts).map((h) => (
            <div key={h} className={`${styles.tile} ${got.hosts.includes(h) ? (want.includes(h) ? styles.on : styles.badTile) : want.includes(h) ? styles.wanted : ''}`}>
              <strong>{h}</strong>
              <small>{groupsOf(inv, h).join(', ')}</small>
            </div>
          ))}
        </div>
        <p role="status">
          {hit ? <span className={styles.good}>Exactly right.</span> : `${got.hosts.length} matched, ${want.length} wanted.`}
          {!hit && got.unknown.length && pattern.trim() ? ` Nothing is called ${got.unknown.join(', ')}.` : ''}
        </p>
      </div>
    </Frame>
  );
}
