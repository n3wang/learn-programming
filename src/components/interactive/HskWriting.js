import React, {useState} from 'react';
import styles from './hsk.module.css';

/**
 * Short writing task: counts characters and ticks target words as they are used.
 * The text is kept in this browser.
 *
 * <HskWriting id="hsk5a-l01-writing" words={['细节', '抱怨']} goal={100} />
 * A word may list alternatives: '炒/煮'.
 */

function load(key) {
  try {
    return window.localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

export default function HskWriting({id, words = [], goal = 100}) {
  const key = `hsk-writing:${id}`;
  const [text, setText] = useState(() => load(key));
  const [saved, setSaved] = useState(true);
  const length = (text.match(/[㐀-鿿]/g) || []).length;
  // “由……组成” is a frame: both halves, in order, within one sentence.
  const isUsed = (word) =>
    word.split('/').some((w) => {
      const [first, last] = w.split('……');
      return last ? new RegExp(`${first}[^。！？]+${last}`).test(text) : text.includes(w);
    });

  return (
    <div className={styles.writing}>
      <ul className={styles.targets} aria-label="要用的词">
        {words.map((w) => {
          const used = isUsed(w);
          return (
            <li key={w} className={used ? styles.right : ''} lang="zh-CN">
              {used ? '✓ ' : ''}{w}
              <span className={styles.srOnly}>{used ? '，用了' : '，还没用'}</span>
            </li>
          );
        })}
      </ul>
      <textarea
        className={styles.area}
        lang="zh-CN"
        rows={7}
        value={text}
        placeholder="在这里写……"
        aria-label="写一写"
        onChange={(e) => {
          setText(e.target.value);
          try {
            window.localStorage.setItem(key, e.target.value);
            setSaved(true);
          } catch {
            setSaved(false);
          }
        }}
      />
      <p className={styles.progressText}>
        <span>{length} / {goal} 字 · 用了 {words.filter(isUsed).length} / {words.length} 个词</span>
        <span>{saved ? '只保存在这个浏览器里' : '没能保存，请先复制下来'}</span>
      </p>
    </div>
  );
}
