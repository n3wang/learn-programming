import React from 'react';
import {L} from './strings';
import {explainQuestion} from './mathSteps';
import styles from './mathExplain.module.css';

const TITLE = {en: '💡 How to solve it', zh: '💡 怎么解', es: '💡 Cómo resolverlo'};

function Chip({tok, lang}) {
  const text = L(tok.t, lang);
  return (
    <span className={styles.chip} data-c={tok.c || undefined} data-x={tok.x ? '1' : undefined}>
      {tok.to != null && <span className={styles.to}>{tok.to}</span>}
      <span className={styles.chipText}>{text}</span>
    </span>
  );
}

function Tokens({list, lang}) {
  return list.map((tok, i) => {
    if (tok == null) return null;
    if (typeof tok === 'string') return <span key={i}>{tok}</span>;
    if (tok.top) {
      return (
        <span key={i} className={styles.frac}>
          <span className={styles.fracPart}>
            <Tokens list={tok.top} lang={lang} />
          </span>
          <span className={styles.fracBar} aria-hidden="true" />
          <span className={styles.fracPart}>
            <Tokens list={tok.bot} lang={lang} />
          </span>
        </span>
      );
    }
    return <Chip key={i} tok={tok} lang={lang} />;
  });
}

/** Sentence with {name} slots filled by colored chips. */
function Say({say, vars, lang}) {
  const text = L(say, lang);
  const parts = text.split(/(\{\w+\})/);
  return parts.map((part, i) => {
    const m = /^\{(\w+)\}$/.exec(part);
    if (m && vars && vars[m[1]]) return <Chip key={i} tok={vars[m[1]]} lang={lang} />;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

/**
 * Colored step-by-step walkthrough for a missed question. Renders nothing
 * when the question's kind has no walkthrough (see mathSteps.js).
 */
export default function MathExplain({question, lang = 'en', defaultOpen = true}) {
  const steps = explainQuestion(question);
  if (!steps || !steps.length) return null;
  return (
    <details className={styles.box} open={defaultOpen}>
      <summary className={styles.title}>{L(TITLE, lang)}</summary>
      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <li key={i} className={styles.step}>
            <p className={styles.say}>
              <Say say={step.say} vars={step.vars} lang={lang} />
            </p>
            {step.rows.map((row, r) => (
              <div key={r} className={styles.row}>
                {r > 0 && <span className={styles.arrow}>→</span>}
                <Tokens list={row} lang={lang} />
              </div>
            ))}
          </li>
        ))}
      </ol>
    </details>
  );
}
