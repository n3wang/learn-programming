import React, {useEffect, useRef, useState} from 'react';
import MDXCode from '@theme/MDXComponents/Code';
import styles from './styles.module.css';

/**
 * A normal markdown table with a pencil in the corner of one column. It hides
 * that column's inline code, then asks for it, one random row at a time.
 *
 * Shift+Enter or Cmd/Ctrl+Enter compares and always goes on: the code turns
 * green if it matched, red if not. Plain Enter goes on only when it matched.
 *
 * <PracticeTable column={2} optional="httpd">
 *
 * | Task | Command |
 * |---|---|
 * | Install | `dnf install httpd` |
 *
 * </PracticeTable>
 *
 * column    which column to practise, from 1 (default 1)
 * optional  words that are only examples: answers count with or without them.
 *           One ending in a dot is an optional prefix ("collections.")
 * bare      arguments are only examples: `vector` is enough for `vector<T>`
 * anyCase   capitals do not matter (SQL, IPv6)
 * words     the first column holds names, not code: show its code as bold text
 *
 * A cell with several codes asks for each of them. Rows without code in that
 * column are not asked. Code in the other columns is a clue, so it stays
 * visible unless it contains the answer.
 */

const kids = (el) => React.Children.toArray(el?.props?.children);
const elements = (el) => kids(el).filter(React.isValidElement);
const isCode = (n) =>
  React.isValidElement(n) && (n.type === 'code' || n.type === MDXCode) && typeof n.props.children === 'string';

/** Copy of a React tree with every inline code element replaced by fn(text, index). */
function mapCode(node, fn) {
  let index = 0;
  const walk = (n) => {
    if (isCode(n)) {
      const el = fn(n.props.children, index++);
      return React.cloneElement(el, {key: `${n.key}:${el.key}`});
    }
    if (!React.isValidElement(n) || n.props.children === undefined) return n;
    return React.cloneElement(n, undefined, React.Children.map(n.props.children, walk));
  };
  return walk(node);
}

/** Texts of all inline code elements in a cell. */
function codesIn(node) {
  if (isCode(node)) return [node.props.children];
  return kids(node).flatMap((child) => (React.isValidElement(child) ? codesIn(child) : []));
}

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Same size and line breaks as the code it hides, without its letters. */
const ghost = (text) => text.replace(/[A-Za-z0-9]/g, 'x');
const Blank = ({text}) => (
  <code className={styles.blank} aria-hidden="true">{ghost(text)}</code>
);

/** One quote style; "…" and "..." mean "anything", so they are never asked for. */
const plain = (text) =>
  text
    .replace(/[\u2018\u2019\u201c\u201d"]/g, "'")
    .replace(/\u2014/g, '--')
    .replace(/\u2026|\.{3}/g, '')
    .replace(/''/g, '');

/** What counts when comparing: see `optional`, `bare` and `anyCase` above. */
function clean(text, {optional, bare, anyCase}) {
  let out = plain(text);
  for (let before = null; bare && before !== out; ) {
    before = out;
    out = out.replace(/\([^()]*\)|<[^<>]*>/g, '');
  }
  const skip = plain(optional).split(/\s+/).filter(Boolean);
  out = out
    .split(/\s+/)
    .filter((word) => word && !skip.includes(word))
    .map((word) => {
      const prefix = skip.find((s) => s.endsWith('.') && word.startsWith(s));
      return prefix ? word.slice(prefix.length) : word;
    })
    .join(' ')
    .replace(/ ?([^\w ]) ?/g, '$1') // spaces around symbols do not matter
    .replace(/(.)\/$/, '$1');
  return anyCase ? out.toLowerCase() : out;
}

function Answer({answer, hint, check}) {
  const [value, setValue] = useState('');
  const [wrong, setWrong] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    ref.current.focus({preventScroll: true});
    ref.current.closest('tr').scrollIntoView({block: 'nearest'});
  }, [hint]);

  return (
    <span className={styles.answer}>
      <code aria-hidden="true">{ghost(answer)}</code>
      <input
        ref={ref}
        className={`${styles.input} ${wrong ? styles.wrong : ''}`}
        value={value}
        placeholder={hint ? answer : ''}
        aria-label="Type what this row describes"
        title="Shift+Enter: check and go on"
        aria-invalid={wrong}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        onChange={(e) => {
          setWrong(false);
          setValue(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
          e.preventDefault();
          const goOn = e.shiftKey || e.metaKey || e.ctrlKey;
          if (!check(value, goOn) && value.trim()) setWrong(true);
        }}
      />
    </span>
  );
}

export default function PracticeTable({children, column = 1, optional = '', bare = false, anyCase = false, words = false}) {
  // null = reading; else the rows still to answer, the first one being asked now.
  const [queue, setQueue] = useState(null);
  const [marks, setMarks] = useState({}); // 'row-code' -> true if it matched, false if not
  const [hint, setHint] = useState(false);

  const table = React.Children.toArray(children).find((c) => React.isValidElement(c) && elements(c).length > 1);
  if (!table) return children;
  const [head, body] = elements(table);
  const rows = elements(body);
  const col = column - 1;
  const key = (text) => clean(text, {optional, bare, anyCase});
  const answers = rows.map((row) => codesIn(elements(row)[col]));
  const asked = answers.flatMap((a, r) => (a.length ? [r] : []));

  const practicing = queue !== null;
  const done = practicing && queue.length === 0;
  const goTo = (rowsLeft) => {
    setHint(false);
    setQueue(rowsLeft);
  };
  const start = () => {
    setMarks({});
    goTo(shuffled(asked));
  };
  const isMarked = (r, i) => `${r}-${i}` in marks;
  const score = asked.filter((r) => answers[r].every((_, i) => marks[`${r}-${i}`])).length;

  /**
   * Compare the typed text with the codes still open in the asked cell, in any
   * order. A match is marked right; otherwise, with goOn, the asked one is
   * marked wrong. Returns whether it matched.
   */
  const check = (typed, goOn) => {
    const r = queue[0];
    const open = answers[r].flatMap((_, i) => (isMarked(r, i) ? [] : [i]));
    const said = key(typed);
    const hits = open.filter((i) => said && key(answers[r][i]) === said);
    const matched = hits.length > 0;
    if (!matched && !goOn) return false;
    const marked = matched ? hits : open.slice(0, 1);
    setMarks({...marks, ...Object.fromEntries(marked.map((i) => [`${r}-${i}`, matched]))});
    goTo(marked.length === open.length ? queue.slice(1) : queue);
    return matched;
  };

  const headRow = elements(head)[0];
  const headCells = elements(headRow);
  const title = headCells[col].props.children;
  const newTitle = practicing ? (
    <span className={styles.stack}>
      {/* The hidden title keeps the column as wide as before. */}
      <span className={styles.title} aria-hidden="true">{title}</span>
      <span className={styles.controls}>
        <span className={done && score === asked.length ? styles.done : undefined} aria-live="polite" title={done ? 'Right answers' : undefined}>
          {done ? (score === asked.length ? '✓' : `${score}/${asked.length}`) : `${asked.length - queue.length}/${asked.length}`}
        </span>
        {done ? (
          <button type="button" onClick={start} aria-label="Practice again" title="Practice again">↻</button>
        ) : (
          <button type="button" onClick={() => setHint(true)} aria-label="Show the answer" title="Show the answer">?</button>
        )}
        <button type="button" onClick={() => goTo(null)} aria-label="Stop practice" title="Stop practice">✕</button>
      </span>
    </span>
  ) : (
    <>
      {title}
      <button type="button" className={styles.start} onClick={start} aria-label="Practice this column" title="Practice this column">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z" />
        </svg>
      </button>
    </>
  );
  const newHead = React.cloneElement(head, undefined, React.cloneElement(headRow, undefined,
    headCells.map((cell, c) => (c === col ? React.cloneElement(cell, {className: styles.head}, newTitle) : cell))));

  const askRow = (row, r) => {
    const codes = answers[r];
    if (!codes.length) return row;
    const waiting = queue.includes(r);
    const now = queue[0] === r;
    const next = now ? codes.findIndex((_, i) => !isMarked(r, i)) : -1;
    const leaks = (text) => codes.some((code) => text.toLowerCase().includes((bare ? key(code) : code).toLowerCase()));
    return React.cloneElement(row, {className: now ? styles.now : undefined}, elements(row).map((cell, c) =>
      mapCode(cell, (text, i) => {
        if (c !== col) return waiting && leaks(text) ? <Blank text={text} /> : <code>{text}</code>;
        if (i === next) return <Answer key={`${r}-${codes.filter((_, k) => isMarked(r, k)).length}`} answer={text} hint={hint} check={check} />;
        if (!isMarked(r, i)) return <Blank text={text} />;
        return <code className={marks[`${r}-${i}`] ? styles.right : styles.missed}>{text}</code>;
      })));
  };
  const newBody = practicing ? React.cloneElement(body, undefined, rows.map(askRow)) : body;

  const out = React.cloneElement(table, undefined, [newHead, newBody]);
  return words ? <div className={styles.words}>{out}</div> : out;
}
