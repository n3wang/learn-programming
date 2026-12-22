import React, {useState} from 'react';
import Frame from './Frame';
import styles from './styles.module.css';

/** Lowest to highest, following Ansible's documented order. */
export const LAYERS = [
  ['defaults', 'roles/web/defaults/main.yml'],
  ['groupAll', 'group_vars/all.yml'],
  ['group', 'group_vars/web.yml'],
  ['host', 'host_vars/web1.yml'],
  ['play', 'vars: in the play'],
  ['files', 'vars_files: in the play'],
  ['roleVars', 'roles/web/vars/main.yml'],
  ['task', 'vars: on the task'],
  ['fact', 'set_fact earlier in the play'],
  ['param', '- role: web, with port given there'],
  ['extra', '-e port=… on the command line'],
].map(([id, label]) => ({id, label}));

export const ROUNDS = [
  {on: {defaults: 80, groupAll: 8000}, why: 'Role defaults sit at the very bottom, so any inventory value replaces them.'},
  {on: {host: 8081, groupAll: 8000, group: 8080}, why: 'The more specific inventory level wins: one host beats its group, and a group beats all.'},
  {on: {play: 9000, host: 8081}, why: 'Variables written in the play beat everything in the inventory, even host_vars.'},
  {on: {roleVars: 443, play: 9000, defaults: 80}, why: 'Role vars are strong. That is why values users may change belong in defaults, not in vars.'},
  {on: {files: 7000, play: 9000, group: 8080}, why: 'vars_files loads after vars, so the file replaces the inline value.'},
  {on: {fact: 5000, task: 6000, roleVars: 443}, why: 'set_fact outranks play, role and task variables.'},
  {on: {extra: 1234, fact: 5000, host: 8081, param: 3000}, why: 'Extra variables always win. Nothing in your files can override -e.'},
];

export const winner = (on) => [...LAYERS].reverse().find((l) => l.id in on).id;

/** Sorted by name, so the position says nothing about the strength. */
export const options = (on) => LAYERS.filter((l) => l.id in on).map((l) => ({...l, value: on[l.id]})).sort((a, b) => a.label.localeCompare(b.label));

export default function AnsiblePrecedence() {
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const r = ROUNDS[round];
  const over = round >= ROUNDS.length;
  if (over) {
    return (
      <Frame title="Which value wins?" subtitle="Lowest precedence at the top, highest at the bottom">
        <div className={styles.panel}>
          <p><strong>{score} of {ROUNDS.length} right.</strong> The full order of these places:</p>
          <ol>{LAYERS.map((l) => <li key={l.id}>{l.label}</li>)}</ol>
          <div><button type="button" className={styles.btn} onClick={() => { setRound(0); setPick(null); setScore(0); }}>Play again</button></div>
        </div>
      </Frame>
    );
  }
  const win = winner(r.on);
  return (
    <Frame title="Which value wins?" subtitle={`Round ${round + 1} of ${ROUNDS.length}. The variable port is set in all of these places.`}>
      <div className={styles.panel}>
        <p>A task on <code>web1</code> prints <code>{'{{ port }}'}</code>. Pick the place whose value it prints.</p>
        <ul className={styles.layers}>
          {options(r.on).map(({id, label, value}) => (
            <li key={id}>
              <button
                type="button"
                className={`${styles.layer} ${pick && id === win ? styles.on : ''} ${pick === id && id !== win ? styles.badTile : ''}`}
                disabled={Boolean(pick)}
                onClick={() => {
                  setPick(id);
                  if (id === win) setScore((s) => s + 1);
                }}
              >
                <span>{label}</span>
                <code>port: {value}</code>
              </button>
            </li>
          ))}
        </ul>
        {pick ? (
          <div role="status">
            <p><span className={pick === win ? styles.good : styles.no}>{pick === win ? 'Right.' : `Not this one: it prints ${r.on[win]}.`}</span> {r.why}</p>
            <button type="button" className={styles.btn} style={{marginTop: 8}} onClick={() => { setRound(round + 1); setPick(null); }}>{round + 1 < ROUNDS.length ? 'Next round' : 'See the full order'}</button>
          </div>
        ) : null}
      </div>
    </Frame>
  );
}
