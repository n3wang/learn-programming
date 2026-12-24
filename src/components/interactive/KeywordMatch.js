import React, {useEffect, useRef, useState} from 'react';
import {GLOSSARIES, HEADINGS} from './keywordMatch/glossaries';
import {clearWords, highlightWords} from './keywordMatch/highlight';
import styles from './keywordMatch/keywordMatch.module.css';

/**
 * Compact "match them" game to put right under a code snippet: drag each new
 * keyword onto what it does. Tap (or Enter) on a keyword, then on a
 * definition, works too. Use 2–5 keywords.
 *
 * <KeywordMatch course="springboot" words={['@Bean', '@Valid']} />   from a course glossary
 * <KeywordMatch words={['AutoTokenizer', 'pipeline']} />             AI Engineering is the default
 * <KeywordMatch words={[['fetch', 'Requests a URL'], ...]} />        own definitions
 *
 * Glossaries are listed in keywordMatch/glossaries.js.
 *
 * Keywords share rows with the definitions, so there is no extra tray: a right
 * drop swaps the keyword into that row and locks it. The keywords are also
 * highlighted in the code above; the one being moved or picked stands out.
 */

const MAX_WORDS = 5;

/** Sattolo shuffle: one big cycle, so no keyword starts beside its own definition. */
function scramble(n) {
  const a = Array.from({length: n}, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const newGame = (pairs) => ({rows: shuffled(pairs), at: scramble(pairs.length)});

const rowUnder = (e, root) => {
  const row = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-row]');
  return row && root?.contains(row) ? Number(row.dataset.row) : null;
};

/** Looks the words up, then hands plain [keyword, definition] pairs to the game. */
export default function KeywordMatch({course = 'aiEngineering', words = []}) {
  const [keywords, setKeywords] = useState(null);

  useEffect(() => {
    let live = true;
    // `course` never changes on a page; without a glossary, own definitions still work.
    (GLOSSARIES[course]?.() || Promise.resolve({KEYWORDS: {}})).then((m) => live && setKeywords(m.KEYWORDS));
    return () => {
      live = false;
    };
  }, [course]);

  if (!keywords) return null;
  const pairs = words
    .map((w) => (Array.isArray(w) ? w : [w, keywords[w]]))
    .filter(([, does]) => does)
    .slice(0, MAX_WORDS);
  return pairs.length < 2 ? null : <Game pairs={pairs} heading={HEADINGS[course] || 'Match them'} />;
}

function Game({pairs, heading}) {
  // rows[r] = [keyword, definition]; at[r] = index of the keyword now shown in row r.
  const [{rows, at}, setGame] = useState(() => newGame(pairs));
  const [picked, setPicked] = useState(null);
  const [drag, setDrag] = useState(null);
  const [wrong, setWrong] = useState(null);
  const [said, setSaid] = useState('');
  const rootRef = useRef(null);
  const startRef = useRef(null);
  const draggedRef = useRef(false);

  useEffect(() => {
    if (wrong === null) return undefined;
    const t = window.setTimeout(() => setWrong(null), 450);
    return () => window.clearTimeout(t);
  }, [wrong]);

  // Keyword being dragged or picked, else none.
  const held = drag?.r ?? picked;
  const active = held === null ? null : rows[at[held]][0];
  useEffect(() => {
    highlightWords(rootRef.current, rows.map(([word]) => word), active);
  }, [rows, active]);
  useEffect(() => {
    const el = rootRef.current;
    return () => clearWords(el);
  }, []);

  const matched = at.filter((k, r) => k === r).length;
  const done = matched === rows.length;

  /** Try the keyword now in row `from` on the definition in row `to`. */
  const tryMatch = (from, to) => {
    setPicked(null);
    if (at[to] === to) return;
    if (at[from] !== to) {
      setWrong(to);
      setSaid(`${rows[at[from]][0]}: not that one`);
      return;
    }
    const next = [...at];
    [next[from], next[to]] = [next[to], next[from]];
    setGame({rows, at: next});
    setSaid(`${rows[to][0]}: matched`);
  };

  const onPointerDown = (e, r) => {
    if (e.button !== 0) return;
    draggedRef.current = false;
    startRef.current = {r, x: e.clientX, y: e.clientY};
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const s = startRef.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!draggedRef.current && Math.hypot(dx, dy) < 5) return;
    draggedRef.current = true;
    setDrag({r: s.r, dx, dy, over: rowUnder(e, rootRef.current)});
  };

  const onPointerUp = (e) => {
    const s = startRef.current;
    startRef.current = null;
    setDrag(null);
    if (!s || !draggedRef.current) return;
    const to = rowUnder(e, rootRef.current);
    // Dropped back on its own row or outside the game: nothing to judge.
    if (to !== null && to !== s.r) tryMatch(s.r, to);
  };

  const onPointerCancel = () => {
    startRef.current = null;
    setDrag(null);
  };

  const onChipClick = (e, r) => {
    // A drag also ends in a click; only a real tap or key press picks.
    if (draggedRef.current && e.detail > 0) {
      draggedRef.current = false;
      return;
    }
    setPicked(picked === r ? null : r);
  };

  const restart = () => {
    setGame(newGame(pairs));
    setPicked(null);
    setSaid('');
  };

  return (
    <div ref={rootRef} data-keyword-match className={styles.root} role="group" aria-label="Match the keywords with what they do">
      <div className={styles.head}>
        <span>{heading}</span>
        <span className={done ? styles.done : undefined}>{done ? '✓' : `${matched}/${rows.length}`}</span>
        {done ? (
          <button type="button" className={styles.again} onClick={restart} aria-label="Play again">↻</button>
        ) : null}
        <span className={styles.srOnly} aria-live="polite">{said}</span>
      </div>
      <div className={styles.grid}>
        {rows.map(([, does], r) => {
          const ok = at[r] === r;
          const moving = drag?.r === r;
          const target = !ok && drag && drag.over === r && !moving;
          return (
            <div
              key={does}
              data-row={r}
              className={`${styles.row} ${ok ? styles.ok : ''} ${target ? styles.over : ''} ${wrong === r ? styles.wrong : ''}`}
            >
              <button
                type="button"
                className={`${styles.chip} ${moving ? styles.moving : ''} ${picked === r ? styles.picked : ''}`}
                style={moving ? {transform: `translate(${drag.dx}px, ${drag.dy}px)`} : undefined}
                disabled={ok}
                aria-pressed={picked === r}
                onPointerDown={(e) => onPointerDown(e, r)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerCancel}
                onClick={(e) => onChipClick(e, r)}
              >
                {rows[at[r]][0]}
              </button>
              <button
                type="button"
                className={styles.does}
                disabled={ok || picked === null}
                onClick={() => tryMatch(picked, r)}
              >
                {does}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
