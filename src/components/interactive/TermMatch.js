import React, {useMemo, useState} from 'react';
import {CATEGORIES, DECKS, getCards} from '@site/src/data/cards';
import styles from './termMatch.module.css';

/**
 * Match terms to their definitions, a few pairs at a time.
 * The pairs come from the card decks, so the same terms are practised in the Decks panel too:
 *
 *   <TermMatch category="linux-redhat/processes" />
 *
 * Add or edit a term once, in src/data/cards/decks/*.json, and both places pick it up.
 */

const PAIRS = 5;

/** Text with `backticked` parts drawn as code. */
const withCode = (text) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) {
    out.push(list.slice(i, i + size));
  }
  // Don't leave a lonely last pair: fold a short tail into the group before it.
  if (out.length > 1 && out[out.length - 1].length < 3) {
    out[out.length - 2] = out[out.length - 2].concat(out.pop());
  }
  return out;
}

function Group({items, label, onNext, isLast}) {
  const [right] = useState(() => shuffle(items));
  const [sel, setSel] = useState({});
  const [solved, setSolved] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [misses, setMisses] = useState(0);
  const done = solved.length === items.length;

  const pick = (side, card) => {
    const next = {...sel, [side]: card};
    setWrong(null);
    if (!next.left || !next.right) {
      setSel(next);
      return;
    }
    if (next.left.id === next.right.id) {
      setSolved((s) => [...s, next.left.id]);
    } else {
      setWrong(next);
      setMisses((n) => n + 1);
    }
    setSel({});
  };

  const cell = (side, card, text, mono) => {
    const isDone = solved.includes(card.id);
    let state = '';
    if (isDone) {
      state = styles.right;
    } else if (wrong?.[side]?.id === card.id) {
      state = styles.wrong;
    } else if (sel[side]?.id === card.id) {
      state = styles.selected;
    }
    return (
      <button
        key={card.id}
        type="button"
        className={`${styles.option} ${mono ? styles.term : ''} ${state}`}
        disabled={isDone}
        aria-pressed={sel[side]?.id === card.id}
        onClick={() => pick(side, card)}>
        {text}
      </button>
    );
  };

  let status = `${solved.length} / ${items.length} matched`;
  if (wrong) {
    status = 'Not a pair, try again';
  } else if (done) {
    status = misses ? `All matched · ${misses} wrong ${misses === 1 ? 'try' : 'tries'}` : 'All matched, no mistakes!';
  }

  return (
    <>
      <div className={styles.progressText}>
        <span>{label}</span>
        <span role="status">{status}</span>
      </div>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.bar} style={{width: `${(solved.length / items.length) * 100}%`}} />
      </div>
      <div className={styles.columns}>
        <div className={styles.column}>{items.map((c) => cell('left', c, c.term, c.formula || !c.anyCase))}</div>
        <div className={styles.column}>{right.map((c) => cell('right', c, c.rich ? withCode(c.rich) : c.definition, false))}</div>
      </div>
      <div className={styles.actions}>
        <button type="button" className={done ? styles.primary : styles.secondary} onClick={onNext}>
          {isLast ? 'Start over' : done ? 'Next group →' : 'Skip to next group'}
        </button>
      </div>
    </>
  );
}

export default function TermMatch({category, pairs = PAIRS, title}) {
  const cards = useMemo(() => getCards(category), [category]);
  const [round, setRound] = useState(0);
  const groups = useMemo(() => chunk(shuffle(cards), pairs), [cards, pairs, round]);
  const [index, setIndex] = useState(0);

  if (!cards.length) {
    return <p className={styles.empty}>No deck cards found for “{category}”.</p>;
  }
  const deck = DECKS.find((d) => d.id === cards[0].deck);
  const heading = title || CATEGORIES[category]?.label || category;
  const isLast = index + 1 >= groups.length;
  const next = () => {
    if (isLast) {
      setRound((r) => r + 1);
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  };
  const items = groups[Math.min(index, groups.length - 1)];

  return (
    <div className={styles.box}>
      <p className={styles.title}>Match them · {heading}</p>
      <p className={styles.hint}>{deck?.matchHint || 'Pick a command on the left, then what it does on the right.'}</p>
      <Group
        key={`${round}-${index}`}
        items={items}
        label={groups.length > 1 ? `Group ${index + 1} of ${groups.length}` : ''}
        onNext={next}
        isLast={isLast}
      />
      {deck ? (
        <p className={styles.footer}>
          These {cards.length} {cards.some((c) => c.formula) ? 'terms and formulas' : 'terms'} are also in the{' '}
          <b>{deck.title}</b> deck (notes panel → Decks), where you can practise them with write, choice or complete.
        </p>
      ) : null}
    </div>
  );
}
