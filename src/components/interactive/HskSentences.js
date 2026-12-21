import React, {useState} from 'react';
import Button from '@site/src/components/ui/Button';
import {Speak, shuffle} from './HskVocab';
import styles from './hsk.module.css';

/**
 * 连词成句: tap the word chips into order.
 * <HskSentences items={[{parts: ['他', '把', '书', '放在桌子上']}, …]} />
 * `parts` is in the right order; `also` lists other orders that are correct, as plain text.
 */

function mix(parts) {
  const ids = parts.map((_, i) => i);
  const mixed = shuffle(ids);
  return mixed.every((v, i) => v === i) ? ids.reverse() : mixed;
}

function Sentence({parts, also = [], number, onSolved}) {
  const [bank] = useState(() => mix(parts));
  const [line, setLine] = useState([]);
  const [shown, setShown] = useState(false);
  const full = line.length === parts.length;
  // Compare text, not position: two identical chips are interchangeable.
  const text = line.map((i) => parts[i]).join('');
  const right = full && [parts.join(''), ...also].includes(text);
  // Chips already in place from the start; these survive a retry.
  const firstWrong = line.findIndex((id, i) => parts[id] !== parts[i]);
  const kept = firstWrong < 0 ? line : line.slice(0, firstWrong);

  const add = (i) => {
    const next = [...line, i];
    setLine(next);
    if (!shown && next.length === parts.length && [parts.join(''), ...also].includes(next.map((k) => parts[k]).join(''))) {
      onSolved();
    }
  };

  return (
    <li className={styles.item}>
      <div className={`${styles.line} ${full ? (right ? styles.right : styles.wrong) : ''}`} role="group" aria-label={`第 ${number} 句`} lang="zh-CN">
        {line.map((i, k) => (
          <button
            key={i}
            type="button"
            className={`${styles.chip} ${full && !right && k < kept.length ? styles.right : ''}`}
            disabled={right}
            title={right ? undefined : '点一下拿掉'}
            onClick={() => setLine((l) => l.filter((x) => x !== i))}
          >
            {parts[i]}
          </button>
        ))}
        {!line.length ? <span className={styles.muted}>按顺序点下面的词</span> : null}
      </div>
      {!full ? (
        <div className={styles.bank} lang="zh-CN">
          {bank.map((i) => (
            <button key={i} type="button" className={styles.chip} disabled={line.includes(i)} onClick={() => add(i)}>
              {parts[i]}
            </button>
          ))}
        </div>
      ) : (
        <div className={styles.feedback}>
          <p role="status">
            {right
              ? shown ? '参考答案' : '对了！'
              : kept.length ? '绿色的词位置对了，后面的再想想。' : '语序不对，再想想第一个词。'}
          </p>
          {right ? (
            <Speak text={text} />
          ) : (
            <>
              <Button
                size="small"
                onClick={() => {
                  setShown(true);
                  setLine(parts.map((_, i) => i));
                }}
              >
                看答案
              </Button>
              <Button size="small" variant="contained" onClick={() => setLine(kept)}>再试</Button>
            </>
          )}
        </div>
      )}
    </li>
  );
}

export default function HskSentences({items = []}) {
  const [solved, setSolved] = useState(0);
  return (
    <>
      <p className={styles.muted} role="status">做对 {solved} / {items.length}</p>
      <ol className={styles.items}>
        {items.map(({parts, also}, i) => (
          <Sentence key={parts.join('')} parts={parts} also={also} number={i + 1} onSolved={() => setSolved((n) => n + 1)} />
        ))}
      </ol>
    </>
  );
}
