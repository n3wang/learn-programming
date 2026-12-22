import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import CodeEditor from '@site/src/components/CodeEditor';
import useCodeDraft from '@site/src/components/codeWorkspace/useCodeDraft';
import {makeDraftId, markPracticeComplete, slugifyAnchor} from '@site/src/components/codeWorkspace/drafts';
import HelpModal from '@site/src/components/codeWorkspace/HelpModal';
import chrome from '@site/src/components/codeWorkspace/chrome.module.css';
import {runCommand, summary} from './engine';
import {DEFAULT_COMMAND, freshState, gradeLab} from './grade';
import LABS from './labs';
import styles from './styles.module.css';

const MARK = /^# --- file: (.+?) ---$/m;
const join = (files, names) => (names.length === 1 ? files[names[0]] : names.map((n) => `# --- file: ${n} ---\n${files[n]}`).join('\n'));

function split(text, names) {
  if (names.length === 1) return {[names[0]]: text};
  const parts = text.split(MARK);
  const out = {};
  for (let i = 1; i < parts.length; i += 2) {
    const body = parts[i + 1].replace(/^\n/, '');
    out[parts[i]] = i + 2 < parts.length ? body.replace(/\n$/, '') : body;
  }
  return out;
}

const langOf = (name) => (/\.ya?ml$/.test(name) ? 'yaml' : /\.py$/.test(name) ? 'python' : 'text');

/** `code` in backticks, "- " bullets and blank-line paragraphs. */
export function Rich({text}) {
  const inline = (s) => s.split(/(`[^`]+`)/).map((p, i) => (p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : p));
  return text.trim().split(/\n\s*\n/).map((para, i) => {
    const rows = para.split('\n');
    const at = rows.findIndex((r) => r.startsWith('- '));
    return (
      <React.Fragment key={i}>
        {at !== 0 ? <p>{inline(rows.slice(0, at < 0 ? undefined : at).join(' '))}</p> : null}
        {at >= 0 ? <ul>{rows.slice(at).map((r, j) => <li key={j}>{inline(r.replace(/^- /, ''))}</li>)}</ul> : null}
      </React.Fragment>
    );
  });
}

function Server({host, fresh, onOpen, open}) {
  const s = summary(host);
  const was = fresh ? JSON.stringify(summary(fresh)) : '';
  const isNew = (x) => was && !was.includes(JSON.stringify(x));
  const empty = !s.packages.length && !s.services.length && !s.files.length && !s.users.length && !s.crons.length && !s.misc.length;
  return (
    <div className={`${styles.server} ${host.unreachable ? styles.down : ''}`}>
      <div className={styles.serverHead}>
        <strong>{host.name}</strong>
        <span>{host.unreachable ? 'unreachable' : host.os}</span>
      </div>
      {empty ? <p className={styles.bare}>Bare server</p> : null}
      {s.services.map((x) => (
        <div key={x.name} className={styles.row}>
          <i className={`${styles.dot} ${x.running ? x.stale ? styles.stale : styles.up : ''}`} />
          <span>{x.name}</span>
          <small>{x.running ? x.stale ? 'running old config' : 'running' : 'stopped'}{x.enabled ? '' : ', not enabled'}{x.restarts ? `, ${x.restarts} restart${x.restarts > 1 ? 's' : ''}` : ''}</small>
        </div>
      ))}
      {s.packages.length || s.users.length || s.crons.length || s.misc.length ? (
        <div className={styles.chips}>
          {s.packages.map((p) => <span key={p} className={`${styles.chip} ${isNew(p) ? styles.fresh : ''}`}>{p}</span>)}
          {s.users.map((u) => <span key={u.name} className={styles.chip} title={(u.groups || []).join(', ')}>user {u.name}</span>)}
          {s.crons.map((c) => <span key={c.name} className={styles.chip} title={c.line}>cron {c.name}</span>)}
          {s.misc.map((m) => <span key={m.module + m.name} className={styles.chip}>{m.module}: {m.name}{m.state ? ` (${m.state})` : ''}</span>)}
        </div>
      ) : null}
      {s.files.map((f) => {
        const id = `${host.name}:${f.path}`;
        return (
          <div key={f.path}>
            <button type="button" className={styles.file} aria-expanded={open === id} onClick={() => onOpen(open === id ? null : id)}>
              <span>{f.path}{f.type === 'dir' ? '/' : ''}{f.type === 'link' ? ` → ${f.target}` : ''}</span>
              <small>{f.mode} {f.owner}</small>
            </button>
            {open === id && f.type === 'file' ? <pre className={styles.content}>{f.content || '(empty)'}</pre> : null}
          </div>
        );
      })}
    </div>
  );
}

export default function AnsibleLab({id, heading, anchor}) {
  const lab = LABS[id];
  if (!lab) return <p>Unknown lab: {id}</p>;
  return <Lab lab={lab} id={id} heading={heading} anchor={anchor} />;
}

function Lab({lab, id, heading, anchor}) {
  const {pathname} = useLocation();
  const names = useMemo(() => lab.edit || (lab.terminal ? [] : ['site.yml']), [lab]);
  const all = useMemo(() => [...names, ...Object.keys(lab.files).filter((f) => !names.includes(f))], [names, lab]);
  const starter = useMemo(() => (names.length ? join(lab.files, names) : id), [lab, names, id]);
  const draftId = useMemo(() => makeDraftId('ansible', pathname, id), [pathname, id]);
  const planned = lab.checks ? lab.checks.length + (lab.terminal || lab.mayFail ? 0 : lab.idempotent === false ? 1 : 2) : 0;
  const meta = useMemo(() => (planned ? {
    title: lab.title,
    pathname,
    chapter: typeof document === 'undefined' ? pathname : document.title.replace(/\s*[|\u2013\u2014].*$/, '').trim(),
    lang: 'yaml',
    starter,
    hash: (anchor || slugifyAnchor(heading) || slugifyAnchor(lab.title) || '').replace(/^#/, ''),
    plannedTotal: planned,
  } : null), [planned, lab, pathname, starter, anchor, heading]);
  const {code, setCode, saveLabel, reset} = useCodeDraft(draftId, starter, '', meta);

  const edited = useMemo(() => (names.length ? split(code, names) : {}), [code, names]);
  const files = useMemo(() => ({...lab.files, ...edited}), [lab, edited]);
  const [tab, setTab] = useState(all[0]);
  const [command, setCommand] = useState(lab.terminal ? '' : lab.command || DEFAULT_COMMAND);
  const [log, setLog] = useState([]);
  const [state, setState] = useState(() => freshState(lab, lab.files));
  const [before, setBefore] = useState(null);
  const [results, setResults] = useState(null);
  const [open, setOpen] = useState(null);
  const [help, setHelp] = useState(null);
  const closeHelp = useCallback(() => setHelp(null), []);
  const term = useRef(null);
  const typed = useRef({list: [], at: 0});

  // Keep the newest command at the top of the terminal.
  useEffect(() => {
    const runs = term.current?.querySelectorAll('[data-run]');
    if (runs?.length) term.current.scrollTop = runs[runs.length - 1].offsetTop - 4;
  }, [log]);

  const run = () => {
    const cmd = command.trim();
    if (!cmd) return;
    if (cmd === 'clear') {
      setLog([]);
      setCommand('');
      return;
    }
    const next = JSON.parse(JSON.stringify(state));
    const r = runCommand(cmd, {files, world: lab.world, state: next});
    setBefore(state);
    setState(next);
    setLog((l) => [...l.slice(-11), {...r, cmd, key: Date.now()}]);
    typed.current.list = [...typed.current.list.filter((c) => c !== cmd), cmd];
    typed.current.at = typed.current.list.length;
    if (lab.terminal) setCommand('');
  };

  const resetServers = () => {
    setState(freshState(lab, files));
    setBefore(null);
    setLog([]);
    setResults(null);
  };

  const check = () => {
    const r = gradeLab(lab, files, {history: log, live: state});
    setResults(r);
    if (r.length === planned && r.every((x) => x.pass)) {
      markPracticeComplete(draftId, {code, ...meta}).catch(() => {});
    }
  };

  const recall = (e) => {
    const h = typed.current;
    if (e.key === 'Enter') {
      e.preventDefault();
      run();
    } else if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && h.list.length) {
      e.preventDefault();
      h.at = Math.min(h.list.length, Math.max(0, h.at + (e.key === 'ArrowUp' ? -1 : 1)));
      setCommand(h.list[h.at] || '');
    }
  };

  const passed = results ? results.filter((r) => r.pass).length : 0;
  const done = results && passed === planned;
  const answer = lab.solution && (lab.terminal ? lab.solution.join('\n') : Object.entries(lab.solution).map(([f, c]) => (Object.keys(lab.solution).length > 1 ? `# --- file: ${f} ---\n${c}` : c)).join('\n'));
  const hosts = Object.values(state.hosts).filter((h) => !h.local || summary(h).files.length);

  return (
    <div className={chrome.shell}>
      <div className={chrome.intro}>
        <div className={chrome.titleRow}>
          <span className={`${chrome.badge} ${chrome.badgePractice}`}>{planned ? 'Practice' : 'Playground'}</span>
          <h3 className={chrome.title}>{lab.title}</h3>
          <div className={chrome.helpActions}>
            {lab.hint ? <button type="button" className={chrome.helpBtn} onClick={() => setHelp('hint')}>Hint</button> : null}
            {answer ? <button type="button" className={chrome.helpBtn} onClick={() => setHelp('solution')}>Solution</button> : null}
          </div>
        </div>
        <div className={styles.prompt}><Rich text={lab.prompt} /></div>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Project files">
        {all.map((f) => (
          <button key={f} type="button" role="tab" aria-selected={tab === f} className={tab === f ? styles.tabOn : styles.tab} onClick={() => setTab(f)}>
            {f}{names.includes(f) ? '' : ' (read only)'}
          </button>
        ))}
        <span className={styles.save}>{names.length ? saveLabel : ''}</span>
        {names.length ? <button type="button" className={chrome.helpBtn} onClick={() => { reset(); setResults(null); }}>Reset files</button> : null}
      </div>
      <div className={chrome.editorPane}>
        <CodeEditor
          key={tab}
          value={files[tab] ?? ''}
          onChange={(v) => setCode(join({...edited, [tab]: v}, names))}
          readOnly={!names.includes(tab)}
          lang={langOf(tab)}
          height={lab.height || (lab.terminal ? '150px' : '300px')}
        />
      </div>

      <div className={styles.cmd}>
        <span aria-hidden="true">$</span>
        <input
          aria-label="Command"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onKeyDown={recall}
          placeholder={lab.terminal ? 'ansible all -m ping' : ''}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
        />
        <button type="button" className={styles.run} onClick={run}>Run</button>
      </div>
      <div className={styles.stage}>
        <div ref={term} className={`${styles.term} notranslate`} translate="no" role="log" aria-label="Terminal output" tabIndex={0}>
          {log.length ? log.map((r) => (
            <div key={r.key} data-run>
              <div className={styles.typed}>$ {r.cmd}</div>
              {r.lines.map((l, i) => <div key={i} className={styles[l.cls] || undefined}>{l.text || '\u00a0'}</div>)}
            </div>
          )) : <div className={styles.skip}>Press Run to see what Ansible does to the servers.</div>}
        </div>
        <div className={styles.servers}>
          <div className={styles.serversHead}>
            <span>Servers</span>
            <button type="button" className={chrome.helpBtn} onClick={resetServers}>Reset servers</button>
          </div>
          {hosts.map((h) => <Server key={h.name} host={h} fresh={before?.hosts[h.name]} open={open} onOpen={setOpen} />)}
        </div>
      </div>

      {planned ? (
        <div className={styles.grade}>
          <button type="button" className={styles.check} onClick={check}>Check my work</button>
          <span role="status">{results ? done ? `All ${planned} checks passed` : `${passed} of ${planned} checks passed` : lab.terminal ? 'Checks look at the commands you ran.' : 'Checks run your files on brand-new servers.'}</span>
          {results ? (
            <ul className={chrome.results}>
              {results.map((r) => (
                <li key={r.name} className={r.pass ? chrome.pass : chrome.fail}>
                  <strong>{r.pass ? 'Pass' : 'Fail'}: {r.name}</strong>
                  {!r.pass && r.detail ? <pre className="notranslate" translate="no">{r.detail}</pre> : null}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <HelpModal open={help === 'hint'} title="Hint" onClose={closeHelp}>{lab.hint}</HelpModal>
      <HelpModal open={help === 'solution'} title="Solution" code lang="yaml" onClose={closeHelp}>{answer}</HelpModal>
    </div>
  );
}
