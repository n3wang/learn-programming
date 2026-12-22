import React, {useEffect, useMemo, useRef, useState} from 'react';
import Button from '@site/src/components/ui/Button';
import {CATEGORIES, DECKS, getCards} from '@site/src/data/cards';
import {shuffle, speak, zhVoice} from './HskVocab';
import styles from './hsk.module.css';

const CHINESE_DECKS = DECKS.filter(
  (deck) =>
    deck.category?.startsWith('chinese/') &&
    deck.cards.some((card) => card.translations?.['zh-Hans']?.term),
);
const DEFAULT_DECK = CHINESE_DECKS.find((deck) => deck.id === 'hsk-5a') || CHINESE_DECKS[0];
const ROUND_SIZES = [10, 20, 30];

function deckLabel(deck) {
  return deck.translations?.['zh-Hans']?.title || deck.title;
}

function categoryLabel(category) {
  const entry = CATEGORIES[category];
  return entry?.translations?.['zh-Hans']?.label || entry?.label || category;
}

function acceptedSpellings(term) {
  return [...new Set([
    term,
    term.replace(/[（）]/g, ''),
    term.replace(/（[^）]*）/g, ''),
  ])].filter(Boolean);
}

function toWord(card) {
  const translation = card.translations?.['zh-Hans'];
  if (!translation?.term) return null;
  const answers = acceptedSpellings(translation.term);
  return {
    id: card.id,
    term: translation.term,
    say: answers[0],
    answers,
    en: card.term,
    zh: translation.definition || '',
    image: card.image || '',
  };
}

function WordImage({src, className}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <img
      className={className}
      src={src}
      alt=""
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function Gallery({words, onStart, onNewSet, speechAvailable}) {
  return (
    <div>
      <p>先看这一组词卡：汉字、图片和意思，不显示拼音。</p>
      <div className={styles.typingGallery}>
        {words.map((word) => (
          <article key={word.id} className={styles.typingGalleryItem}>
            <strong className={styles.typingGalleryWord} lang="zh-CN">{word.term}</strong>
            <WordImage src={word.image} className={styles.typingGalleryPicture} />
            <span>{word.en}</span>
            {word.zh ? <span className={styles.muted} lang="zh-CN">{word.zh}</span> : null}
          </article>
        ))}
      </div>
      {!speechAvailable ? (
        <p className={styles.typingNotice}>这个浏览器没有中文语音。可换 Chrome、Edge 或 Safari 后再练听音打字。</p>
      ) : null}
      <div className={styles.actions}>
        <Button variant="contained" onClick={onStart}>第一轮：听音打字</Button>
        <Button variant="outlined" onClick={onNewSet}>换一批</Button>
      </div>
    </div>
  );
}

function RoundProgress({phase, index, total, answered}) {
  const label = phase === 'listen' ? '第一轮 · 听音打字' : '第二轮 · 看意思打字（无音频）';
  return (
    <div className={styles.progress}>
      <div className={styles.progressText}>
        <span>{label}</span>
        <span>{answered} / {total}</span>
      </div>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.bar} style={{width: `${total ? ((index + (answered > index ? 1 : 0)) / total) * 100 : 0}%`}} />
      </div>
    </div>
  );
}

function score(entries) {
  return entries.filter((entry) => entry.ok).length;
}

function MissedWords({entries}) {
  const seen = new Set();
  const missed = entries.filter((entry) => {
    if (entry.ok || seen.has(entry.word.id)) return false;
    seen.add(entry.word.id);
    return true;
  });
  if (!missed.length) return <p>全部一次打对！</p>;
  return (
    <ul className={styles.typingMissed}>
      {missed.map(({word}) => (
        <li key={word.id}>
          <strong lang="zh-CN">{word.term}</strong>
          <span>{word.en}</span>
        </li>
      ))}
    </ul>
  );
}

function RoundSummary({entries, onNext}) {
  return (
    <div className={styles.done} role="status">
      <p>第一轮完成：{score(entries)} / {entries.length} 一次打对。</p>
      <MissedWords entries={entries} />
      <p>第二轮会换顺序，只显示意思和图片，不播放音频。</p>
      <Button variant="contained" onClick={onNext}>开始第二轮</Button>
    </div>
  );
}

function FinalSummary({results, onRetry, onNewSet}) {
  const all = [...results.listen, ...results.recall];
  return (
    <div className={styles.done} role="status">
      <p className={styles.score}>练习完成</p>
      <p>听音：{score(results.listen)} / {results.listen.length} · 无音频：{score(results.recall)} / {results.recall.length}</p>
      <MissedWords entries={all} />
      <div className={styles.actions}>
        <Button variant="contained" onClick={onRetry}>同一批再练</Button>
        <Button variant="outlined" onClick={onNewSet}>换一批</Button>
      </div>
    </div>
  );
}

function Practice({words, onNewSet}) {
  const [phase, setPhase] = useState('gallery');
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [outcome, setOutcome] = useState(null);
  const [failed, setFailed] = useState(false);
  const [notice, setNotice] = useState('');
  const [speechAvailable, setSpeechAvailable] = useState(true);
  const [results, setResults] = useState({listen: [], recall: []});
  const inputRef = useRef(null);
  const queues = useMemo(() => ({listen: words, recall: shuffle(words)}), [words]);
  const word = queues[phase]?.[index];

  const resetCurrent = () => {
    setInput('');
    setOutcome(null);
    setFailed(false);
    setNotice('');
  };

  const startRound = (nextPhase) => {
    resetCurrent();
    setIndex(0);
    setPhase(nextPhase);
  };

  const retry = () => {
    setResults({listen: [], recall: []});
    startRound('gallery');
  };

  useEffect(() => {
    const synth = window.speechSynthesis;
    const checkVoice = () => setSpeechAvailable(Boolean(synth && zhVoice()));
    checkVoice();
    synth?.addEventListener?.('voiceschanged', checkVoice);
    return () => {
      synth?.removeEventListener?.('voiceschanged', checkVoice);
      synth?.cancel();
    };
  }, []);

  useEffect(() => {
    if (phase === 'listen' && word && !outcome) speak(word.say);
  }, [phase, word, outcome]);

  useEffect(() => {
    if ((phase === 'listen' || phase === 'recall') && !outcome) {
      inputRef.current?.focus();
    }
  }, [phase, index, outcome]);

  const finish = (correct) => {
    if (outcome || !word) return;
    const firstTry = correct && !failed;
    window.speechSynthesis?.cancel();
    setOutcome({correct, firstTry});
    setResults((current) => ({
      ...current,
      [phase]: [...current[phase], {word, ok: firstTry}],
    }));
    if (!correct) setInput(word.say);
  };

  const check = () => {
    if (!word || outcome) return;
    if (word.answers.includes(input.trim())) {
      finish(true);
      return;
    }
    if (!input.trim()) {
      setNotice('先用中文输入法输入答案。');
      return;
    }
    setFailed(true);
    setNotice('还不对，再试一次。');
    setInput('');
    inputRef.current?.focus();
  };

  const next = () => {
    if (!outcome) return;
    if (index + 1 < words.length) {
      setIndex((value) => value + 1);
      resetCurrent();
      return;
    }
    window.speechSynthesis?.cancel();
    resetCurrent();
    setPhase(phase === 'listen' ? 'between' : 'done');
  };

  if (phase === 'gallery') {
    return <Gallery words={words} speechAvailable={speechAvailable} onStart={() => startRound('listen')} onNewSet={onNewSet} />;
  }
  if (phase === 'between') {
    return <RoundSummary entries={results.listen} onNext={() => startRound('recall')} />;
  }
  if (phase === 'done') {
    return <FinalSummary results={results} onRetry={retry} onNewSet={onNewSet} />;
  }

  const answered = results[phase].length;
  const feedback = outcome
    ? outcome.correct
      ? outcome.firstTry
        ? '一次打对！按 Enter 继续。'
        : '打对了；这个词会留在待复习列表。'
      : '已显示答案；这个词会计入待复习。'
    : '禁止粘贴。输入完整词语后自动检查，或按 Enter 检查。';
  return (
    <div>
      <RoundProgress phase={phase} index={index} total={words.length} answered={answered} />
      <div className={styles.typingPrompt}>
        {outcome ? (
          <strong className={styles.typingAnswer} lang="zh-CN">{word.term}</strong>
        ) : (
          <span className={styles.muted}>{phase === 'listen' ? '听发音，输入汉字' : '根据意思和图片，输入汉字'}</span>
        )}
        <WordImage key={word.id} src={word.image} className={styles.typingPicture} />
        <strong>{word.en}</strong>
        {word.zh ? <span className={styles.muted} lang="zh-CN">{word.zh}</span> : null}
      </div>
      {phase === 'listen' && !outcome ? (
        <div className={styles.listen}>
          <Button variant="outlined" onClick={() => speak(word.say)}>播放 / 重播</Button>
          <span className={styles.muted}>已自动播放；不显示拼音或汉字答案。</span>
        </div>
      ) : null}
      <label className={styles.typingLabel} htmlFor="chinese-vocab-typing-input">输入汉字</label>
      <input
        id="chinese-vocab-typing-input"
        ref={inputRef}
        className={styles.typingInput}
        value={input}
        readOnly={Boolean(outcome)}
        lang="zh-CN"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        onChange={(event) => {
          const value = event.target.value;
          setNotice('');
          setInput(value);
          if (!event.nativeEvent.isComposing && word.answers.includes(value.trim())) finish(true);
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing || event.keyCode === 229) return;
          if (event.key !== 'Enter') return;
          event.preventDefault();
          if (outcome) next();
          else check();
        }}
        onPaste={(event) => {
          event.preventDefault();
          setNotice('已阻止粘贴。请用中文输入法自己输入。');
        }}
        onDrop={(event) => {
          event.preventDefault();
          setNotice('已阻止拖入文字。请用中文输入法自己输入。');
        }}
      />
      <p className={styles.typingNotice} aria-live="polite">
        {notice || feedback}
      </p>
      <div className={styles.actions}>
        {outcome ? (
          <Button variant="contained" onClick={next}>{index + 1 < words.length ? '下一个' : phase === 'listen' ? '完成第一轮' : '看结果'}</Button>
        ) : (
          <>
            <Button variant="contained" onClick={check}>检查</Button>
            <Button variant="outlined" onClick={() => finish(false)}>显示答案 / 跳过</Button>
          </>
        )}
      </div>
    </div>
  );
}

export default function ChineseVocabTyping() {
  const [deckId, setDeckId] = useState(DEFAULT_DECK?.id || '');
  const [scope, setScope] = useState(DEFAULT_DECK?.category || '');
  const [size, setSize] = useState(ROUND_SIZES[0]);
  const [run, setRun] = useState(0);
  const deck = CHINESE_DECKS.find((item) => item.id === deckId) || DEFAULT_DECK;
  const categories = useMemo(
    () => deck ? Object.keys(CATEGORIES).filter((category) => category.startsWith(`${deck.category}/`)) : [],
    [deck],
  );
  const words = useMemo(
    () => getCards(scope).map(toWord).filter(Boolean),
    [scope],
  );
  const practiceWords = useMemo(
    () => shuffle(words).slice(0, Math.min(size, words.length)),
    [words, size, run],
  );

  if (!deck || !words.length) return null;

  return (
    <section className={`${styles.wrap} notranslate`} translate="no" aria-label="中文生词自由打字">
      <div className={styles.tools}>
        <label>
          词库{' '}
          <select
            className={styles.select}
            value={deckId}
            onChange={(event) => {
              const nextDeck = CHINESE_DECKS.find((item) => item.id === event.target.value);
              setDeckId(nextDeck.id);
              setScope(nextDeck.category);
            }}
          >
            {CHINESE_DECKS.map((item) => <option key={item.id} value={item.id}>{deckLabel(item)}</option>)}
          </select>
        </label>
        <label>
          范围{' '}
          <select className={styles.select} value={scope} onChange={(event) => setScope(event.target.value)}>
            <option value={deck.category}>整本词库</option>
            {categories.map((category) => <option key={category} value={category}>{categoryLabel(category)}</option>)}
          </select>
        </label>
        <label>
          每组{' '}
          <select className={styles.select} value={size} onChange={(event) => setSize(Number(event.target.value))}>
            {ROUND_SIZES.map((count) => <option key={count} value={count}>{count} 词</option>)}
          </select>
        </label>
        <span className={styles.count}>范围内 {words.length} 词</span>
      </div>
      <Practice
        key={`${deckId}:${scope}:${size}:${run}`}
        words={practiceWords}
        onNewSet={() => setRun((value) => value + 1)}
      />
    </section>
  );
}
