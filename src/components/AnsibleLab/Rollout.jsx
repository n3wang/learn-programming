import React, {useMemo, useState} from 'react';
import Frame from './Frame';
import styles from './styles.module.css';

const HOSTS = Array.from({length: 8}, (_, i) => `web${i + 1}`);
const SERIALS = {'(not set)': null, 1: [1], 2: [2], 4: [4], '25%': [2], '[1, 3, 100%]': [1, 3, 8]};
const LIMITS = {'(not set)': null, 0: 0, 25: 25, 49: 49, 50: 50};

/** The same rules Ansible applies: the limit is per batch and must be exceeded, not met. */
export function rollout(serial, limit, faulty, hosts = HOSTS) {
  const sizes = serial || [hosts.length];
  const steps = [];
  let failed = [];
  let updated = [];
  let at = 0;
  for (let i = 0; at < hosts.length; i += 1) {
    const batch = hosts.slice(at, at + sizes[Math.min(i, sizes.length - 1)]);
    at += batch.length;
    const bad = batch.filter((h) => faulty.includes(h));
    const serving = hosts.length - failed.length - batch.length;
    const pct = Math.round((bad.length / batch.length) * 100);
    const stop = bad.length === batch.length || (limit !== null && pct > limit);
    failed = [...failed, ...bad];
    updated = [...updated, ...(stop ? [] : batch.filter((h) => !bad.includes(h)))];
    // An aborted batch leaves its healthy hosts out of the pool too.
    steps.push({batch, bad, serving, pct, stop, left: hosts.length - at});
    if (stop) break;
  }
  return {steps, updated, failed, min: Math.min(...steps.map((s) => s.serving))};
}

export default function AnsibleRollout() {
  const [serial, setSerial] = useState('(not set)');
  const [limit, setLimit] = useState('(not set)');
  const [faulty, setFaulty] = useState(['web3']);
  const r = useMemo(() => rollout(SERIALS[serial], LIMITS[limit], faulty), [serial, limit, faulty]);
  return (
    <Frame title="Plan a rolling update" subtitle="Eight web servers leave the load balancer batch by batch, get the new version, and return.">
      <div className={styles.panel}>
        <div className={styles.controls}>
          <label><code>serial</code><select value={serial} onChange={(e) => setSerial(e.target.value)}>{['(not set)', '1', '2', '4', '25%', '[1, 3, 100%]'].map((k) => <option key={k}>{k}</option>)}</select></label>
          <label><code>max_fail_percentage</code><select value={limit} onChange={(e) => setLimit(e.target.value)}>{['(not set)', '0', '25', '49', '50'].map((k) => <option key={k}>{k}</option>)}</select></label>
        </div>
        <p>Click a server to make its update fail.</p>
        <div className={styles.fleet}>
          {HOSTS.map((h) => {
            const bad = faulty.includes(h);
            return (
              <button key={h} type="button" aria-pressed={bad} className={`${styles.tile} ${bad ? styles.badTile : ''}`} onClick={() => setFaulty(bad ? faulty.filter((x) => x !== h) : [...faulty, h])}>
                <strong>{h}</strong>
                <small>{bad ? 'update will fail' : 'healthy'}</small>
              </button>
            );
          })}
        </div>
        {r.steps.map((s, i) => (
          <div key={s.batch[0]} className={styles.batch}>
            <strong>Batch {i + 1}:</strong> {s.batch.join(', ')}. {s.serving} of 8 still serving.
            <div className={styles.bar} role="img" aria-label={`${s.serving} of 8 serving`}><i style={{width: `${(s.serving / 8) * 100}%`}} /></div>
            {s.bad.length ? <span className={styles.no}>{s.bad.join(', ')} failed ({s.pct}% of the batch). </span> : <span className={styles.good}>Batch updated. </span>}
            {s.stop ? <strong>The play stops here{s.left ? `; ${s.left} servers keep the old version` : ''}.</strong> : null}
          </div>
        ))}
        <p role="status">
          Lowest capacity: <strong>{r.min} of 8</strong>. Updated: <strong>{r.updated.length}</strong>. {r.min === 0 ? <span className={styles.no}>The site was down during a batch.</span> : <span className={styles.good}>The site stayed up.</span>}
        </p>
      </div>
    </Frame>
  );
}
