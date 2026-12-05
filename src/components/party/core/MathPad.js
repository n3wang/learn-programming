import React, {useEffect, useState} from 'react';
import {L} from './strings';
import {HINTS, POOLS, POOL_LABEL, lineText, normalizePools} from './mathQuestions';
import styles from './party.module.css';

/**
 * Compact angle chart for bisector questions: rays OA, OB and bisector OC.
 * `deg` is ∠AOB; drawn opening right, symmetric about the horizontal.
 */
function AngleBisectFigure({deg = 80, lang = 'en'}) {
  const total = Math.max(40, Math.min(160, Number(deg) || 80));
  const half = total / 2;
  const toRad = (d) => (d * Math.PI) / 180;
  // O on the left with room for both rays (up to ±80°) and labels.
  const cx = 40;
  const cy = 78;
  const R = 70;
  const pt = (ang, r = R) => ({
    x: cx + r * Math.cos(toRad(ang)),
    y: cy - r * Math.sin(toRad(ang)),
  });
  const a = pt(half);
  const b = pt(-half);
  const c = pt(0);
  // Short arc from upper ray → lower ray (clockwise in SVG = through +x).
  const arc = (r, from, to) => {
    const p0 = pt(from, r);
    const p1 = pt(to, r);
    const large = Math.abs(to - from) > 180 ? 1 : 0;
    return `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  };
  const mid = pt(half / 2, 34);
  const label = lang === 'zh' ? '平分' : 'bisects';
  const la = pt(half, R + 14);
  const lb = pt(-half, R + 14);
  const lc = pt(0, R + 14);
  return (
    <svg className={styles.mathFigure} viewBox="0 0 200 156" width="200" height="156" aria-hidden="true">
      <path d={arc(26, half, -half)} className={styles.mathFigureArc} />
      <path d={arc(18, half, 0)} className={styles.mathFigureArcHalf} />
      <path d={arc(18, 0, -half)} className={styles.mathFigureArcHalf} />
      <line x1={cx} y1={cy} x2={a.x} y2={a.y} className={styles.mathFigureRay} />
      <line x1={cx} y1={cy} x2={b.x} y2={b.y} className={styles.mathFigureRay} />
      <line x1={cx} y1={cy} x2={c.x} y2={c.y} className={styles.mathFigureBisect} />
      <circle cx={cx} cy={cy} r={3} className={styles.mathFigureDot} />
      <text x={la.x} y={la.y} textAnchor="middle" dominantBaseline="middle" className={styles.mathFigureLabel}>
        A
      </text>
      <text x={lb.x} y={lb.y} textAnchor="middle" dominantBaseline="middle" className={styles.mathFigureLabel}>
        B
      </text>
      <text x={lc.x} y={lc.y} textAnchor="middle" dominantBaseline="middle" className={styles.mathFigureLabel}>
        C
      </text>
      <text x={cx - 12} y={cy + 5} textAnchor="middle" className={styles.mathFigureLabel}>
        O
      </text>
      <text x={mid.x} y={mid.y} textAnchor="middle" dominantBaseline="middle" className={styles.mathFigureDeg}>
        {total}°
      </text>
      <text x={c.x * 0.55 + cx * 0.45} y={cy - 10} textAnchor="middle" className={styles.mathFigureCaption}>
        {label}
      </text>
    </svg>
  );
}

function MathFigure({figure, lang}) {
  if (!figure) return null;
  if (figure.kind === 'bisect') return <AngleBisectFigure deg={figure.deg} lang={lang} />;
  return null;
}

/**
 * Turn plain math text into stacked fractions: "2/6 × 5/6" shows real
 * numerator-over-denominator bars. Incomplete typed answers like "3/" keep
 * an empty denominator slot while the student finishes.
 */
export function MathRich({text}) {
  if (text == null || text === '') return null;
  const s = String(text).replace(/-/g, '−');
  const parts = [];
  const re = /([−]?\d+)\/(\d*)/g;
  let last = 0;
  let m;
  let k = 0;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) parts.push(s.slice(last, m.index));
    parts.push(
      <span key={k++} className={styles.mathFrac}>
        <span className={styles.mathFracNum}>{m[1]}</span>
        <span className={styles.mathFracBar} aria-hidden="true" />
        <span className={styles.mathFracDen}>{m[2] || '\u00a0'}</span>
      </span>,
    );
    last = re.lastIndex;
  }
  if (last < s.length) parts.push(s.slice(last));
  return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : <>{parts}</>;
}

/**
 * On-screen number pad for a question from mathQuestions.js. The typed
 * answer replaces the "?" in the question; fraction questions get a "/" key
 * and order-of-operations questions (answers may be negative) a "−" key.
 * Solve-for-x p2 also gets "/" "−" and ".". The inequalities pool also gets
 * < > ≤ ≥ x and ∅.
 * onAnswer(typed) fires on OK; the pad then clears for the next question.
 * Physical keyboard digits / Backspace / Enter work the same as the pad.
 */
export default function MathPad({question, lang, onAnswer, flash = null, okLabel}) {
  const [typed, setTyped] = useState('');
  const ineq = question && question.pool === 'inequalities';
  const linear2 = question && question.pool === 'linear2';
  // Fractions / linear2 — do not enable "/" for inequalities (it blocks OK until deleted).
  const fraction = question && (question.pool === 'fractions' || linear2);
  const negative = question && (question.pool === 'chain' || linear2 || ineq);
  const decimal = linear2;
  const maxLen = ineq ? 16 : linear2 ? 8 : 5;
  const press = (k) => {
    if (k === 'del') setTyped((x) => x.slice(0, -1));
    else if (k === 'ok') {
      setTyped((x) => {
        if (!x || x === '-' || x === '−' || x === '.' || x === '-.' || x.endsWith('/') || x.endsWith('.') || /[<>≤≥]-$/.test(x)) return x;
        if (ineq && /^[<>≤≥x]+$/.test(x)) return x;
        onAnswer(x);
        return '';
      });
    } else if (k === '∅') setTyped('∅');
    else if (k === '/') setTyped((x) => (x && x !== '∅' && !x.includes('/') && !x.includes('.') ? `${x}/` : x));
    else if (k === '.') {
      setTyped((x) => {
        if (!decimal || x === '∅' || x.includes('.') || x.includes('/')) return x;
        if (!x || x === '-') return `${x}.`;
        return `${x}.`;
      });
    } else if (k === '=') {
      // Keyboard: "<=" / ">=" become ≤ / ≥ (pad already has ≤ ≥ keys).
      setTyped((x) => {
        if (!ineq) return x;
        if (x.endsWith('<')) return `${x.slice(0, -1)}≤`;
        if (x.endsWith('>')) return `${x.slice(0, -1)}≥`;
        return x;
      });
    } else if (k === '-') {
      setTyped((x) => {
        if (x === '∅') return '-';
        if (ineq) {
          // After < > ≤ ≥ append a minus (≤−2, or 3>x>−1). Toggle that trailing minus if pressed again.
          if (/[<>≤≥]$/.test(x)) return x.length < maxLen ? `${x}-` : x;
          if (/[<>≤≥]-$/.test(x)) return x.slice(0, -1);
          // Leading minus for answers like −2<x≤3 (no relation yet).
          if (!x || x === '-') return x === '-' ? '' : '-';
          if (!/[<>≤≥]/.test(x) && /^-?\d*$/.test(x)) return x.startsWith('-') ? x.slice(1) : `-${x}`;
          return x;
        }
        // Whole-number / decimal / fraction answers: toggle a leading minus.
        return x.startsWith('-') ? x.slice(1) : `-${x}`;
      });
    } else if (k === '<' || k === '>' || k === '≤' || k === '≥' || k === 'x') {
      setTyped((x) => (x === '∅' ? k : x.length < maxLen ? x + k : x));
    } else setTyped((x) => (x === '∅' ? k : x.length < maxLen ? x + k : x));
  };

  useEffect(() => {
    if (!question) return undefined;
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      const tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      const k = e.key;
      if (k >= '0' && k <= '9') {
        e.preventDefault();
        press(k);
        return;
      }
      if (k === 'Backspace' || k === 'Delete') {
        e.preventDefault();
        press('del');
        return;
      }
      if (k === 'Enter') {
        e.preventDefault();
        press('ok');
        return;
      }
      if (fraction && k === '/') {
        e.preventDefault();
        press('/');
        return;
      }
      if (decimal && k === '.') {
        e.preventDefault();
        press('.');
        return;
      }
      if (negative && (k === '-' || k === '−')) {
        e.preventDefault();
        press('-');
        return;
      }
      if (ineq && (k === '<' || k === '>')) {
        e.preventDefault();
        press(k);
        return;
      }
      if (ineq && k === '=') {
        e.preventDefault();
        press('=');
        return;
      }
      if (ineq && (k === 'x' || k === 'X')) {
        e.preventDefault();
        press('x');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, fraction, negative, decimal, ineq, onAnswer]);

  if (!question) return null;
  // Inequalities: digits, then < > ≤ ≥ − x ∅ (no "/" — answers are never fractions).
  const keys = ineq
    ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok', '<', '>', '≤', '≥', '-', 'x', '∅']
    : [
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        'del',
        '0',
        'ok',
        ...(fraction ? ['/'] : []),
        ...(decimal ? ['.'] : []),
        ...(negative ? ['-'] : []),
      ];
  const kindOf = (k) => {
    if (k === '/') return 'frac';
    if (k === '.') return 'dot';
    if (k === '-') return 'neg';
    if (k === '∅') return 'empty';
    if (k === '<' || k === '>' || k === '≤' || k === '≥' || k === 'x') return 'ineq';
    return k;
  };
  const labelOf = (k) => {
    if (k === 'del') return '⌫';
    if (k === 'ok') return okLabel || 'OK';
    if (k === '/') return lang === 'zh' ? '分数 /' : 'fraction /';
    if (k === '-') return '−';
    if (k === '∅') return '∅';
    return k;
  };
  return (
    <div className={styles.mathPad}>
      {question.figure && <MathFigure figure={question.figure} lang={lang} />}
      <div className={styles.mathQ} data-flash={flash} data-ineq={ineq ? '1' : undefined} data-frac={fraction ? '1' : undefined}>
        {(question.lines || []).map((raw, i) => {
          const line = lineText(raw, lang);
          const qi = line.indexOf('?');
          if (qi < 0) {
            return (
              <span key={i}>
                <MathRich text={line} />
              </span>
            );
          }
          return (
            <span key={i}>
              <MathRich text={line.slice(0, qi)} />
              <b>
                <MathRich text={typed || '?'} />
              </b>
              <MathRich text={line.slice(qi + 1)} />
            </span>
          );
        })}
      </div>
      {question.hint && <p className={styles.mathHint}>{L(HINTS[question.hint], lang)}</p>}
      <div className={styles.numpad} data-ineq={ineq ? '1' : undefined}>
        {keys.map((k) => (
          <button key={k} type="button" className={styles.numKey} data-kind={kindOf(k)} onClick={() => press(k)}>
            {labelOf(k)}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Settings row: toggle question pools on and off (at least one stays on). */
export function PoolPicker({value, onChange, lang}) {
  const on = normalizePools(value);
  const toggle = (k) => {
    const next = on.includes(k) ? on.filter((x) => x !== k) : [...on, k];
    if (next.length) onChange(normalizePools(next));
  };
  return (
    <span className={styles.buttonRow}>
      {POOLS.map((k) => (
        <button key={k} type="button" role="checkbox" aria-checked={on.includes(k)} className="button button--sm button--secondary" onClick={() => toggle(k)}>
          {L(POOL_LABEL[k], lang)}
        </button>
      ))}
    </span>
  );
}
