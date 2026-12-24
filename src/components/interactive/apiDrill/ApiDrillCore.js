import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import CodeBlock from '@theme/CodeBlock';
import CodeEditor from '@site/src/components/CodeEditor';
import {
  fetchPistonExecute,
  resolvePistonExecuteUrl,
} from '@site/src/api/pistonClient';
import {
  SHORTCUT_ATTR,
  isIdleOwner,
  pickShortcutTarget,
} from '@site/src/components/codeWorkspace/shortcutTarget';
import styles from '../javaApiDrill/javaApiDrill.module.css';

/**
 * The Check streak engine, shared by every language:
 *   JavaApiDrillSimulator → packs in javaApiDrill/
 *   PyApiDrillSimulator   → packs in pyApiDrill/
 *   CppApiDrillSimulator  → packs in cppApiDrill/
 * A wrapper picks the pack and passes one of these language settings.
 */
export const DRILL_LANGS = {
  java: {id: 'java', file: 'Main.java'},
  python: {id: 'python', file: 'main.py'},
  // Prism has no 'c++' alias, so the solution block needs its own name.
  cpp: {id: 'c++', file: 'main.cpp', highlight: 'cpp'},
};

function shuffleChallenges(pack) {
  const copy = [...(pack.challenges || [])];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Docs for a card. `links: [{label, url, embed}]`, or the older single `url`
 * (Oracle). `embed: false` marks sites that refuse to load in an iframe.
 */
function docLinksOf(docs) {
  if (docs?.links) return docs.links;
  return docs?.url ? [{label: 'Oracle', url: docs.url}] : [];
}

function normalize(s) {
  return String(s || '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function collectOutput(data) {
  const runResult = data.run || {};
  const compile = data.compile || {};
  let text = '';
  if (compile.stderr) text += compile.stderr;
  if (compile.stdout) text += (text ? '\n' : '') + compile.stdout;
  if (runResult.stdout) text += (text ? '\n' : '') + runResult.stdout;
  if (runResult.stderr) text += (text ? '\n' : '') + runResult.stderr;
  const stdout = String(runResult.stdout || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n$/, '');
  const stderr = String(runResult.stderr || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n$/, '');
  return {
    text: text.replace(/\r\n/g, '\n'),
    stdout,
    stderr,
    compileFailed: compile.code != null && compile.code !== 0,
    runFailed: runResult.code != null && runResult.code !== 0,
  };
}

/** Javac output sometimes arrives as run text with compile.code left unset. */
function isCompilerText(text) {
  return /error:\s*compilation failed|\.java:\d+:\s*error:/.test(text || '');
}

function sourceCheck(code, check) {
  const re = new RegExp(check.pattern, check.flags || '');
  const hit = re.test(code);
  const must = check.must !== false;
  const pass = must ? hit : !hit;
  return {
    pass,
    detail: pass
      ? null
      : must
        ? `Need: ${check.hint || check.pattern}`
        : `Do not use: ${check.hint || check.pattern}`,
  };
}

function passesTest(output, test) {
  const source = output.stdout !== undefined ? output.stdout : output.text;
  const hay = test.exact ? source : normalize(source);
  if (test.equals != null) {
    const want = test.exact ? String(test.equals) : normalize(test.equals);
    return hay === want;
  }
  const needles = test.includes || [];
  return needles.every((n) => hay.includes(test.exact ? n : normalize(n)));
}

const INLINE_RE = /(`[^`]+`|\*\*[^*]+\*\*|\[\[(?:blue|orange|green|red|purple):[^\]]+\]\])/g;

/**
 * Light inline markup for prompts / API notes:
 *   `code` → colored code · **key idea** → orange highlight · [[green:text]] → colored text
 */
function RichText({text}) {
  const parts = String(text || '').split(INLINE_RE);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className={styles.pCode}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <mark key={i} className={`${styles.tone} ${styles.toneOrange}`}>{part.slice(2, -2)}</mark>;
    }
    const m = /^\[\[(blue|orange|green|red|purple):([^\]]+)\]\]$/.exec(part);
    if (m) {
      const tone = {blue: styles.toneBlue, orange: styles.toneOrange, green: styles.toneGreen, red: styles.toneRed, purple: styles.tonePurple}[m[1]];
      return <mark key={i} className={`${styles.tone} ${tone}`}>{m[2]}</mark>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

/** Chip color for a docs entry (docs.color), defaulting to the original mint. */
const CHIP_TONES = {blue: 'chipBlue', orange: 'chipOrange', green: 'chipGreen', red: 'chipRed', purple: 'chipPurple'};

/** Base-code cards show a whole program, so the editor grows to fit it (capped). */
function editorHeight(challenge) {
  if (!challenge?.base) return '140px';
  const lines = String(challenge.starter || '').split('\n').length + 1;
  return `${Math.min(420, Math.max(140, lines * 20))}px`;
}

/**
 * Expected-output preview, like the sample log on lesson exercises: one
 * output, or input → output rows when the tests feed stdin.
 */
function ExpectedPreview({tests}) {
  const rows = (tests || []).filter((t) => t.equals != null);
  if (!rows.length) return null;
  const withInput = rows.some((t) => t.stdin);
  return (
    <div className={styles.expected}>
      <span className={styles.expectedLabel}>Expected output</span>
      {withInput ? (
        <table className={styles.expectedTable}>
          <tbody>
            {rows.map((t) => (
              <tr key={t.name}>
                <td>
                  <code>{t.stdin || '(no input)'}</code>
                </td>
                <td aria-hidden="true">→</td>
                <td>
                  <pre>{t.equals}</pre>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <pre className={styles.expectedLog}>{rows[0].equals}</pre>
      )}
    </div>
  );
}

function buildProgram(challenge, code) {
  return `${challenge.wrapPrefix || ''}${code}${challenge.wrapSuffix || ''}`;
}

/** Run every test. Does not touch the streak or the queue. */
async function executeProgram(endpoint, challenge, code, lang, {stopOnFail = false} = {}) {
  const program = buildProgram(challenge, code);
  const tests = challenge.tests?.length ? challenge.tests : [{name: 'Output', stdin: ''}];
  const rows = [];
  for (const test of tests) {
    const res = await fetchPistonExecute(endpoint, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        language: lang.id,
        version: '*',
        stdin: test.stdin ?? '',
        files: [{name: lang.file, content: program}],
        run_timeout: 15000,
        run_cpu_time: 10000,
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return {runnerError: err.message || res.statusText, rows};
    }
    const data = await res.json();
    const output = collectOutput(data);
    if (output.compileFailed || isCompilerText(output.text)) {
      return {compileError: (output.text || '').slice(0, 800) || 'Compile error', rows};
    }
    const stdout = String(output.stdout || '').trim();
    const stderr = String(output.stderr || '').trim();
    if (!stdout && (output.runFailed || /Exception in thread|^\w*Error:|^\w*Exception:/.test(stderr))) {
      return {runtimeError: (stderr || output.text || 'Runtime error').slice(0, 800), rows};
    }
    const expected = test.equals != null ? String(test.equals) : null;
    const graded = expected != null || (test.includes || []).length > 0;
    const pass = graded ? passesTest(output, test) : null;
    const received =
      (pass === false && stderr ? `${stdout || '(no stdout)'}\n${stderr}` : stdout || '(empty)');
    rows.push({
      name: test.name || 'Output',
      stdin: test.stdin || '',
      expected,
      received,
      pass,
      detail: pass === false ? `Want “${test.equals ?? '?'}”, got “${received.slice(0, 200)}”.` : null,
    });
    if (stopOnFail && pass === false) return {rows};
  }
  return {rows};
}

function RunOutput({result}) {
  if (result.runnerError) {
    return (
      <div className={styles.sideBlock}>
        <div className={styles.runHead} data-pass="false">
          Runner · not scored
        </div>
        <pre className={styles.sideError}>{result.runnerError}</pre>
      </div>
    );
  }
  if (result.compileError || result.runtimeError) {
    const compile = Boolean(result.compileError);
    return (
      <div className={styles.sideBlock}>
        <div className={styles.runHead} data-pass="false">
          {compile ? 'Compile error' : 'Runtime error'} · not scored
        </div>
        <pre className={styles.sideError}>{result.compileError || result.runtimeError}</pre>
      </div>
    );
  }
  const failed = (result.rows || []).some((row) => row.pass === false);
  const matched = (result.rows || []).length > 0 && (result.rows || []).every((row) => row.pass !== false);
  return (
    <div className={styles.sideBlock}>
      <div className={styles.runHead} data-pass={failed ? 'false' : matched ? 'true' : undefined}>
        {failed ? 'Output differs' : 'Output'} · not scored
      </div>
      {(result.rows || []).map((row, i) => (
        <div key={`${row.name}-${i}`} className={styles.runRow}>
          <div className={styles.sideLabel}>
            {row.name}
            {row.pass === false ? ' — differs' : row.pass ? ' — matches' : ''}
          </div>
          {row.stdin ? <pre className={styles.sideSolution}>{`input\n${row.stdin}`}</pre> : null}
          {row.expected != null ? (
            <pre className={styles.sideSolution}>{`expected\n${row.expected}`}</pre>
          ) : null}
          <pre className={row.pass === false ? styles.sideError : styles.sideSolution}>{`received\n${row.received}`}</pre>
        </div>
      ))}
    </div>
  );
}

function isEditableTarget(el) {
  if (!el || !(el instanceof Element)) return false;
  if (el.closest('textarea, input, select, [contenteditable="true"], .cm-editor, .cm-content')) {
    return true;
  }
  return false;
}

const IS_MAC =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
/**
 * Avoid browser chords: ⌘R refresh, ⌘N new window, ⌘⇧N incognito, Ctrl+R reload…
 * Check: Alt+Enter (Option+Enter on Mac) — scores the streak.
 * Run: ⌘/Ctrl+Enter — shows output only, does not score or requeue.
 * Letters: Control on Mac, Alt on Windows/Linux. Full screen: Alt+Shift+F everywhere.
 */
const KEY = IS_MAC
  ? {check: '⌥↵', run: '⌘↵', reset: '⌃R', solution: '⌃H', anew: '⌃N', docs: '⌃D', full: '⌥⇧F', start: '↵'}
  : {
      check: 'Alt+↵',
      run: 'Ctrl+↵',
      reset: 'Alt+R',
      solution: 'Alt+H',
      anew: 'Alt+N',
      docs: 'Alt+D',
      full: 'Alt+Shift+F',
      start: '↵',
    };

/** Letter-action modifier that does not clash with browser chrome. */
function letterMod(e) {
  if (IS_MAC) return e.ctrlKey && !e.metaKey && !e.altKey;
  return e.altKey && !e.ctrlKey && !e.metaKey;
}

function Kbd({keys}) {
  return <span className={styles.kbd}>[{keys}]</span>;
}

/** `pack` is the pack object (not its id); `lang` is an entry of DRILL_LANGS. */
export default function ApiDrillCore({pack, lang = DRILL_LANGS.java, title}) {
  const {siteConfig} = useDocusaurusContext();
  const streakGoal = pack.streakGoal || 10;
  const displayTitle = title || pack.title || 'Check';
  const rootRef = useRef(null);
  const [queue, setQueue] = useState(null);
  const [streak, setStreak] = useState(0);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [busyAction, setBusyAction] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [won, setWon] = useState(false);
  const [showFrame, setShowFrame] = useState(true);
  /** Which embeddable docs page is in the frame; falls back to the card's first. */
  const [frameUrl, setFrameUrl] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [editorLoad, setEditorLoad] = useState({id: 0, focus: false});
  const [showSolution, setShowSolution] = useState(false);
  const [sideError, setSideError] = useState(null);
  /** Output from Run. Never used to score the streak or requeue the card. */
  const [runResult, setRunResult] = useState(null);
  const [copiedSol, setCopiedSol] = useState(false);
  const [redPips, setRedPips] = useState([]);
  const actionRef = useRef({});
  /** Fail or peeking solution → re-insert this card 2 spots later after a pass. */
  const redoLaterRef = useRef(false);

  const challenge = queue && queue[0];
  const docs = challenge ? pack.apiDocs?.[challenge.api] : null;
  const docLinks = docLinksOf(docs);
  const embeds = docLinks.filter((l) => l.embed !== false);
  const frameDoc = embeds.find((l) => l.url === frameUrl) || embeds[0];
  const splitOn = Boolean(sideError || runResult);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isFullscreen]);

  // CSS overlay, not the browser Fullscreen API, so Escape does not leave it.
  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((on) => !on);
  }, []);

  /**
   * Put new code in the editor. CodeMirror holds back outside changes for a
   * second or more after typing, so Reset/New mount a fresh editor instead.
   */
  const loadCode = useCallback((next) => {
    setCode(next);
    setEditorLoad((prev) => ({
      id: prev.id + 1,
      focus: Boolean(document.activeElement?.closest('.cm-editor') && rootRef.current?.contains(document.activeElement)),
    }));
  }, []);

  const toggleDocs = useCallback(() => setShowFrame((v) => !v), []);

  const clearSide = useCallback(() => {
    setSideError(null);
    setRunResult(null);
    setShowSolution(false);
  }, []);

  const markRedoLater = useCallback(() => {
    redoLaterRef.current = true;
  }, []);

  const start = useCallback(() => {
    const next = shuffleChallenges(pack);
    setQueue(next);
    setStreak(0);
    setRedPips([]);
    loadCode(next[0].starter || '');
    setFeedback(null);
    setWon(false);
    setShowFrame(true);
    setSideError(null);
    setRunResult(null);
    setShowSolution(false);
    redoLaterRef.current = false;
  }, [pack]);

  const resetCard = useCallback(() => {
    if (!challenge) return;
    loadCode(challenge.starter || '');
    setFeedback({kind: 'info', text: 'Reset.'});
    setSideError(null);
    setRunResult(null);
  }, [challenge]);

  const failCard = useCallback(
    (message) => {
      markRedoLater();
      setStreak(0);
      setRedPips([]);
      setSideError(message);
      setRunResult(null);
      setFeedback({kind: 'fail', text: 'Streak reset · redo in 2'});
    },
    [markRedoLater],
  );

  const toggleSolution = useCallback(() => {
    setShowSolution((v) => {
      const next = !v;
      if (next) {
        markRedoLater();
        setFeedback({kind: 'info', text: 'Peeked · redo in 2'});
      }
      return next;
    });
  }, [markRedoLater]);

  const copySolution = useCallback(async () => {
    const text = challenge?.solution;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedSol(true);
    window.setTimeout(() => setCopiedSol(false), 1200);
  }, [challenge]);

  const stopBusy = () => {
    setBusy(false);
    setBusyAction(null);
  };

  const run = useCallback(async () => {
    if (!challenge || busy) return;
    setBusy(true);
    setBusyAction('check');
    setRunResult(null);
    setFeedback({kind: 'info', text: '…'});

    for (const rule of challenge.sourceChecks || []) {
      const row = sourceCheck(code, rule);
      if (!row.pass) {
        failCard(row.detail);
        stopBusy();
        return;
      }
    }

    try {
      const endpoint = resolvePistonExecuteUrl(undefined, siteConfig);
      if ((challenge.tests || []).length) {
        const result = await executeProgram(endpoint, challenge, code, lang, {stopOnFail: true});
        if (result.runnerError) {
          failCard(`Runner: ${result.runnerError}`);
          stopBusy();
          return;
        }
        if (result.compileError) {
          failCard(result.compileError);
          stopBusy();
          return;
        }
        if (result.runtimeError) {
          failCard(result.runtimeError);
          stopBusy();
          return;
        }
        const bad = (result.rows || []).find((row) => row.pass === false);
        if (bad) {
          failCard(bad.detail);
          stopBusy();
          return;
        }
      }

      const nextStreak = streak + 1;
      const requeue = redoLaterRef.current;
      redoLaterRef.current = false;
      if (requeue) {
        setRedPips((current) => {
          const next = [...current];
          next[nextStreak - 1] = true;
          return next;
        });
      }
      if (nextStreak >= streakGoal) {
        setStreak(nextStreak);
        setWon(true);
        setFeedback({kind: 'ok', text: `${streakGoal}/${streakGoal}`});
        clearSide();
        stopBusy();
        return;
      }
      setStreak(nextStreak);
      let nextQ = queue.slice(1);
      if (!nextQ.length) nextQ = shuffleChallenges(pack);
      // After a fail/peek, insert this card again two spots later.
      if (requeue && challenge) {
        const at = Math.min(2, nextQ.length);
        nextQ = [...nextQ.slice(0, at), challenge, ...nextQ.slice(at)];
      }
      setQueue(nextQ);
      loadCode(nextQ[0].starter || '');
      clearSide();
      setFeedback({
        kind: 'ok',
        text: requeue ? `${nextStreak}/${streakGoal} · requeued` : `${nextStreak}/${streakGoal}`,
      });
    } catch (e) {
      failCard(`Runner: ${e.message}`);
    }
    stopBusy();
  }, [busy, challenge, clearSide, code, failCard, lang, pack, queue, siteConfig, streak, streakGoal]);

  /** Show program output. Does not change the streak or whether this card is requeued. */
  const previewRun = useCallback(async () => {
    if (!challenge || busy) return;
    setBusy(true);
    setBusyAction('run');
    setSideError(null);
    setFeedback({kind: 'info', text: '…'});
    try {
      const endpoint = resolvePistonExecuteUrl(undefined, siteConfig);
      const result = await executeProgram(endpoint, challenge, code, lang);
      setRunResult(result);
      setFeedback({kind: 'info', text: 'Ran · not scored'});
    } catch (e) {
      setRunResult({runnerError: e.message, rows: []});
      setFeedback({kind: 'info', text: 'Ran · not scored'});
    }
    stopBusy();
  }, [busy, challenge, code, lang, siteConfig]);

  const pips = useMemo(
    () => Array.from({length: streakGoal}, (_, i) => i < streak || won),
    [streak, streakGoal, won],
  );

  actionRef.current = {
    queue,
    won,
    busy,
    start,
    run,
    previewRun,
    resetCard,
    toggleFullscreen,
    toggleDocs,
    toggleSolution,
  };

  useEffect(() => {
    const onKey = (e) => {
      const a = actionRef.current;
      const root = rootRef.current;
      if (!root) return;
      // Capture phase: beat CodeMirror so chords work while typing.
      if (pickShortcutTarget(e) !== root) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const editing = isEditableTarget(e.target);
      const enter = e.key === 'Enter';

      if (key === 'f' && e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        // Other blocks listen on window too; only one may react per press.
        e.stopImmediatePropagation();
        if (!e.repeat) a.toggleFullscreen();
        return;
      }

      // Leave Enter alone on links and buttons elsewhere on the page.
      if (enter && !root.contains(e.target) && !isIdleOwner(e, root)) return;

      // Plain Enter starts / restarts only outside the editor.
      if (enter && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !editing) {
        if (!a.queue || a.won) {
          e.preventDefault();
          e.stopPropagation();
          a.start();
        }
        return;
      }

      // Check: Alt+Enter (Option+Enter on Mac). Scores the streak.
      if (enter && e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        if (a.queue && !a.won && !a.busy) {
          e.preventDefault();
          e.stopPropagation();
          a.run();
        }
        return;
      }

      // Run: ⌘/Ctrl+Enter. Shows output and does not score or requeue.
      if (enter && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) {
        if (a.queue && !a.won && !a.busy) {
          e.preventDefault();
          e.stopPropagation();
          a.previewRun();
        }
        return;
      }

      // Letters: ⌃ on Mac, Alt on Win/Linux — never ⌘R / Ctrl+R / ⌘N.
      if (!letterMod(e) || e.shiftKey) return;

      if (key === 'f') {
        e.preventDefault();
        e.stopPropagation();
        a.toggleFullscreen();
        return;
      }
      if (!a.queue || a.won) return;
      if (key === 'r') {
        e.preventDefault();
        e.stopPropagation();
        if (!a.busy) a.resetCard();
      } else if (key === 'h') {
        e.preventDefault();
        e.stopPropagation();
        a.toggleSolution();
      } else if (key === 'n') {
        e.preventDefault();
        e.stopPropagation();
        if (!a.busy) a.start();
      } else if (key === 'd') {
        e.preventDefault();
        e.stopPropagation();
        a.toggleDocs();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  let body;
  if (!queue) {
    body = (
      <>
        <div className={styles.top}>
          <h3 className={styles.title}>{displayTitle}</h3>
          <button
            type="button"
            className={`button button--sm button--secondary ${styles.fullScreenBtn}`}
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}>
            {isFullscreen ? 'Exit full screen' : 'Full screen'} <Kbd keys={KEY.full} />
          </button>
        </div>
        <div className={styles.startScreen}>
          <p>{streakGoal} cards · fail resets streak · peek → redo in 2</p>
          <button type="button" className="button button--primary" onClick={start}>
            Start <Kbd keys={KEY.start} />
          </button>
        </div>
      </>
    );
  } else if (won) {
    body = (
      <>
        <div className={styles.top}>
          <h3 className={styles.title}>Streak complete</h3>
          <button
            type="button"
            className={`button button--sm button--secondary ${styles.fullScreenBtn}`}
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}>
            {isFullscreen ? 'Exit full screen' : 'Full screen'} <Kbd keys={KEY.full} />
          </button>
        </div>
        <div className={styles.win}>
          <p>{streakGoal} in a row.</p>
          <div className={styles.pips} style={{justifyContent: 'center', marginBottom: '0.85rem'}}>
            {pips.map((on, i) => (
              <span
                key={i}
                className={styles.pip}
                data-on={on || undefined}
                data-error={on && redPips[i] ? true : undefined}
              />
            ))}
          </div>
          <button type="button" className="button button--primary" onClick={start}>
            Again <Kbd keys={KEY.start} />
          </button>
        </div>
      </>
    );
  } else {
    body = (
      <>
        <div className={styles.top}>
          <h3 className={styles.title}>{displayTitle}</h3>
          <div className={styles.topRight}>
            <div className={styles.streak}>
              <span>
                {streak}/{streakGoal}
              </span>
              <span className={styles.pips} aria-hidden="true">
                {pips.map((on, i) => (
                  <span
                    key={i}
                    className={styles.pip}
                    data-on={on || undefined}
                    data-error={on && redPips[i] ? true : undefined}
                  />
                ))}
              </span>
            </div>
            <button
              type="button"
              className={`button button--sm button--secondary ${styles.fullScreenBtn}`}
              onClick={toggleFullscreen}
              aria-pressed={isFullscreen}>
              {isFullscreen ? 'Exit full screen' : 'Full screen'} <Kbd keys={KEY.full} />
            </button>
          </div>
        </div>

        <div className={`${styles.grid} ${isFullscreen ? styles.gridFs : ''}`}>
          <section className={`${styles.panel} ${isFullscreen ? styles.panelFs : ''}`}>
            <span className={`${styles.apiTag} ${docs?.color ? styles[CHIP_TONES[docs.color]] || '' : ''}`}>
              {docs?.label || challenge.api}
            </span>
            <p className={styles.prompt}>
              <strong>{challenge.title}.</strong> <RichText text={challenge.prompt} />
            </p>
            <ExpectedPreview tests={challenge.tests} />
            <div className={`${styles.editor} ${splitOn ? styles.editorSplit : ''}`}>
              <div className={styles.vSplit}>
                <div className={styles.editorPane}>
                  <CodeEditor key={editorLoad.id} autoFocus={editorLoad.focus} value={code} onChange={setCode} lang={lang.id} height={isFullscreen ? '100%' : editorHeight(challenge)} />
                </div>
                {splitOn ? (
                  <div className={styles.sidePane}>
                    {runResult ? (
                      <RunOutput result={runResult} />
                    ) : sideError ? (
                      <div className={styles.sideBlock}>
                        <div className={styles.sideLabel}>Error</div>
                        <pre className={styles.sideError}>{sideError}</pre>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
            <div className={styles.actions}>
              <button type="button" className="button button--primary button--sm" disabled={busy} onClick={run}>
                {busy && busyAction === 'check' ? (
                  '…'
                ) : (
                  <>
                    Check <Kbd keys={KEY.check} />
                  </>
                )}
              </button>
              <button type="button" className="button button--secondary button--sm" disabled={busy} onClick={previewRun}>
                {busy && busyAction === 'run' ? (
                  '…'
                ) : (
                  <>
                    Run <Kbd keys={KEY.run} />
                  </>
                )}
              </button>
              <button type="button" className="button button--secondary button--sm" disabled={busy} onClick={resetCard}>
                Reset <Kbd keys={KEY.reset} />
              </button>
              <button type="button" className="button button--secondary button--sm" disabled={busy} onClick={toggleSolution}>
                {showSolution ? 'Hide' : 'Solution'} <Kbd keys={KEY.solution} />
              </button>
              <button type="button" className="button button--secondary button--sm" disabled={busy} onClick={start}>
                New <Kbd keys={KEY.anew} />
              </button>
            </div>
            {feedback && (
              <p className={styles.feedback} data-kind={feedback.kind}>
                {feedback.text}
              </p>
            )}
          </section>

          <aside
            className={`${styles.panel} ${styles.docsPanel} ${isFullscreen ? `${styles.panelFs} ${styles.docsPanelFs}` : ''}`}>
            {docs ? (
              <>
                <h4 className={styles.docsTitle}>{docs.label || challenge.api}</h4>
                <ul className={styles.methods}>
                  {docs.methods.map((m) => (
                    <li key={m.name}>
                      <code>{m.name}</code>
                    </li>
                  ))}
                </ul>
                {docs.blurb ? (
                  <p className={styles.prompt}>
                    <RichText text={docs.blurb} />
                  </p>
                ) : null}
                {docLinks.length ? (
                  <>
                    <div className={styles.docLinks}>
                      {docLinks.map((l) => (
                        <a key={l.url} className="button button--secondary button--sm" href={l.url} target="_blank" rel="noreferrer">
                          {l.label} ↗
                        </a>
                      ))}
                      {frameDoc ? (
                        <button type="button" className="button button--secondary button--sm" onClick={toggleDocs}>
                          {showFrame ? 'Hide docs' : 'Show docs'} <Kbd keys={KEY.docs} />
                        </button>
                      ) : null}
                    </div>
                    {frameDoc && showFrame ? (
                      <>
                        {embeds.length > 1 ? (
                          <div className={styles.docTabs} role="group" aria-label="Docs page shown below">
                            {embeds.map((l) => (
                              <button
                                key={l.url}
                                type="button"
                                className={styles.docTab}
                                aria-pressed={l.url === frameDoc.url}
                                onClick={() => setFrameUrl(l.url)}>
                                {l.label}
                              </button>
                            ))}
                          </div>
                        ) : null}
                        <div className={`${styles.docFrameWrap} ${isFullscreen ? styles.docFrameWrapFs : ''}`}>
                          <iframe
                            className={styles.docFrame}
                            title={`${docs.label || challenge.api} documentation`}
                            src={frameDoc.url}
                            sandbox="allow-scripts allow-same-origin allow-popups"
                          />
                        </div>
                      </>
                    ) : null}
                  </>
                ) : null}
              </>
            ) : null}
            {showSolution ? (
              <div className={styles.solutionDock}>
                <div className={styles.sideLabelRow}>
                  <div className={styles.sideLabel}>Solution</div>
                  <button type="button" className={styles.copyBtn} onClick={copySolution} disabled={!challenge.solution}>
                    {copiedSol ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <CodeBlock language={lang.highlight || lang.id} className={styles.solutionCode} showLineNumbers={false}>
                  {(challenge.solution || '(none)').replace(/\n+$/, '')}
                </CodeBlock>
              </div>
            ) : null}
          </aside>
        </div>
      </>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${isFullscreen ? styles.isFs : ''}`}
      data-fullscreen={isFullscreen ? 'true' : undefined}
      {...{[SHORTCUT_ATTR]: ''}}>
      {body}
    </div>
  );
}
