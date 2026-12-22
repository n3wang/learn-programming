import React, {useEffect, useMemo, useRef, useState} from 'react';
import Button from '@site/src/components/ui/Button';
import {CATEGORIES, getCards} from '@site/src/data/cards';
import styles from './hsk.module.css';

/**
 * Vocabulary trainer for one HSK lesson: word list, flashcards, matching, cloze, listening.
 * Practice runs in short groups that together cover every word, and ends with the missed words.
 * Words come from the card decks, so a lesson only names its category.
 *
 * <HskVocab lesson="chinese/hsk-5a/l01" />
 * <HskVocab lesson="chinese/hsk-5a" pick />   whole book, with a lesson picker
 */

const MODES = [
  ['list', '词表'],
  ['cards', '闪卡'],
  ['match', '配对'],
  ['cloze', '填空'],
  ['listen', '听力'],
];
const PAIRS = 6;
const GROUP = 10;
const CHOICES = 4;

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** “（躲）藏” can appear in a sentence as 躲藏 or 藏. */
function spellings(term) {
  return [term.replace(/[（）]/g, ''), term.replace(/（[^）]*）/g, '')].filter(Boolean);
}

function toWord(card) {
  const zh = card.translations['zh-Hans'];
  const [, pos, note] = card.definition.match(/^\(([^)]*)\)\s*(.*)$/) || [null, '', card.definition];
  const [sentence, english] = card.example.split(' — ');
  const all = spellings(zh.term);
  const used = all.find((s) => sentence.includes(s)) || all[0];
  return {
    id: card.id,
    term: zh.term,
    say: all[0],
    used,
    pinyin: card.pinyin,
    image: card.image,
    pos,
    en: card.term,
    note,
    zh: zh.definition,
    sentence,
    english,
    extra: (card.tags || []).includes('超纲'),
  };
}

function zhVoice() {
  const voices = window.speechSynthesis?.getVoices() || [];
  return voices.find((v) => /^zh[-_](CN|Hans)/i.test(v.lang)) || voices.find((v) => /^zh/i.test(v.lang));
}

export function speak(text) {
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.voice = zhVoice() || null;
  u.rate = 0.85;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export function Speak({text}) {
  if (!('speechSynthesis' in window)) return null;
  return (
    <button type="button" className={styles.speak} onClick={() => speak(text)} aria-label={`朗读：${text}`}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </button>
  );
}

function Check({checked, onChange, children}) {
  return (
    <label className={styles.check}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {children}
    </label>
  );
}

function WordList({words}) {
  const [pinyin, setPinyin] = useState(true);
  const [meaning, setMeaning] = useState(true);
  const [examples, setExamples] = useState(false);
  const [open, setOpen] = useState({});

  return (
    <>
      <div className={styles.tools}>
        <Check checked={pinyin} onChange={setPinyin}>拼音</Check>
        <Check checked={meaning} onChange={setMeaning}>意思</Check>
        <Check
          checked={examples}
          onChange={(on) => {
            setExamples(on);
            setOpen({});
          }}
        >
          例句
        </Check>
        <span className={styles.count}>{words.length} 个词</span>
      </div>
      <ul className={styles.list}>
        {words.map((w) => {
          const shown = open[w.id] ?? false;
          return (
            <li key={w.id} className={styles.row}>
              <Speak text={w.say} />
              <button
                type="button"
                className={styles.rowMain}
                aria-expanded={shown || examples}
                onClick={() => setOpen((o) => ({...o, [w.id]: !shown}))}
              >
                <span className={styles.head}>
                  <span className={styles.word} lang="zh-CN">{w.term}{w.extra ? <sup>*</sup> : null}</span>
                  {pinyin || shown ? <span className={styles.pinyin}>{w.pinyin}</span> : null}
                </span>
                {meaning || shown ? (
                  <span className={styles.meaning}>
                    <span><i>{w.pos}</i> {w.en}</span>
                    <span lang="zh-CN" className={styles.muted}>{w.zh}</span>
                  </span>
                ) : null}
                {examples || shown ? (
                  <span className={styles.example}>
                    <span lang="zh-CN">{w.sentence}</span>
                    <span className={styles.muted}>{w.english}</span>
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** Splits a shuffled word list into groups, so practising on covers every word once. */
function useGroups(words, size) {
  const [order, setOrder] = useState(() => shuffle(words));
  const [index, setIndex] = useState(0);
  const total = Math.ceil(order.length / size);
  return {
    items: order.slice(index * size, (index + 1) * size),
    index,
    total,
    isLast: index + 1 >= total,
    next: () => {
      if (index + 1 < total) {
        setIndex(index + 1);
      } else {
        setOrder(shuffle(words));
        setIndex(0);
      }
    },
  };
}

function Progress({value, max, children}) {
  return (
    <div className={styles.progress}>
      <div className={styles.progressText}>{children}</div>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.bar} style={{width: `${max ? (value / max) * 100 : 0}%`}} />
      </div>
    </div>
  );
}

function Result({right, total, missed, onRetry, onNext, isLast}) {
  return (
    <div className={styles.done} role="status">
      <p className={styles.score}>{right} / {total}</p>
      {missed.length ? (
        <>
          <p>这些词再看一眼：</p>
          <ul className={styles.missed}>
            {missed.map((w) => (
              <li key={w.id}>
                <Speak text={w.say} />
                <span><b lang="zh-CN">{w.term}</b> <span className={styles.pinyin}>{w.pinyin}</span></span>
                <span className={styles.muted}>{w.en}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p>全对！</p>
      )}
      <div className={styles.actions}>
        {missed.length ? <Button variant="contained" onClick={onRetry}>再练错的</Button> : null}
        <Button variant={missed.length ? 'outlined' : 'contained'} onClick={onNext}>{isLast ? '从头再来' : '下一组'}</Button>
      </div>
    </div>
  );
}

/** Runs one group of words, then the result screen, then a retry or the next group. */
function Rounds({words, Round}) {
  const groups = useGroups(words, GROUP);
  const [retry, setRetry] = useState(null);
  const [result, setResult] = useState(null);
  const [run, setRun] = useState(0);
  const items = retry || groups.items;
  const start = (list) => {
    setRetry(list);
    setResult(null);
    setRun((n) => n + 1);
  };

  if (result) {
    return (
      <Result
        right={items.length - result.length}
        total={items.length}
        missed={result}
        isLast={groups.isLast}
        onRetry={() => start(shuffle(result))}
        onNext={() => {
          groups.next();
          start(null);
        }}
      />
    );
  }
  const name = retry ? '错词' : groups.total > 1 ? `第 ${groups.index + 1} 组，共 ${groups.total} 组` : '';
  return <Round key={run} items={items} words={words} name={name} onDone={setResult} />;
}

/** Decorative deck image, shown only after the flip so it does not give the answer away. */
function CardPicture({src}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img className={styles.picture} src={src} alt="" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
  );
}

function CardRound({items, name, onDone}) {
  const [queue, setQueue] = useState(items);
  const [flipped, setFlipped] = useState(false);
  const [missed, setMissed] = useState([]);
  const w = queue[0];
  const left = new Set(queue.map((q) => q.id)).size;

  const answer = (ok) => {
    const rest = queue.slice(1);
    const nextMissed = ok || missed.includes(w) ? missed : [...missed, w];
    // A missed word comes back a few cards later.
    if (!ok) rest.splice(Math.min(3, rest.length), 0, w);
    if (!rest.length) {
      onDone(nextMissed);
      return;
    }
    setMissed(nextMissed);
    setQueue(rest);
    setFlipped(false);
  };

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === '1') answer(false);
        if (e.key === '2') answer(true);
      }}
    >
      <Progress value={items.length - left} max={items.length}>
        <span>{name}</span>
        <span>会了 {items.length - left} / {items.length}</span>
      </Progress>
      <button type="button" className={styles.card} onClick={() => setFlipped((f) => !f)} aria-expanded={flipped}>
        <span className={styles.big} lang="zh-CN">{w.term}</span>
        {flipped ? (
          <>
            {w.image ? <CardPicture key={w.id} src={w.image} /> : null}
            <span className={styles.pinyin}>{w.pinyin}</span>
            <span><i>{w.pos}</i> {w.en}</span>
            <span className={styles.muted} lang="zh-CN">{w.zh}</span>
            <span className={styles.cardExample} lang="zh-CN">{w.sentence}</span>
            <span className={styles.muted}>{w.english}</span>
          </>
        ) : (
          <span className={styles.muted}>想一想意思，再点开看</span>
        )}
      </button>
      <div className={styles.actions}>
        <Speak text={w.say} />
        <Button variant="outlined" onClick={() => answer(false)}>再练</Button>
        <Button variant="contained" onClick={() => answer(true)}>会了</Button>
      </div>
      <p className={styles.keys}>键盘：空格翻卡，1 再练，2 会了</p>
    </div>
  );
}

function Match({words}) {
  const groups = useGroups(words, PAIRS);
  return <MatchGroup key={groups.items.map((w) => w.id).join()} groups={groups} />;
}

function MatchGroup({groups}) {
  const {items} = groups;
  const [right] = useState(() => shuffle(items));
  const [inChinese, setInChinese] = useState(false);
  const [sel, setSel] = useState({});
  const [solved, setSolved] = useState({left: [], right: []});
  const [wrong, setWrong] = useState(null);
  const count = solved.left.length;
  const done = count === items.length;

  const pick = (side, w) => {
    const next = {...sel, [side]: w};
    setWrong(null);
    if (!next.left || !next.right) {
      setSel(next);
      return;
    }
    // Synonyms can share a gloss (未必 / 不见得: “not necessarily”), so either pairing is right.
    if (next.left.id === next.right.id || (!inChinese && next.left.en === next.right.en)) {
      setSolved((s) => ({left: [...s.left, next.left.id], right: [...s.right, next.right.id]}));
    }
    else setWrong(next);
    setSel({});
  };
  const cell = (side, w, text) => {
    const isDone = solved[side].includes(w.id);
    const state = isDone ? styles.right : wrong?.[side]?.id === w.id ? styles.wrong : sel[side]?.id === w.id ? styles.selected : '';
    return (
      <button key={w.id} type="button" className={`${styles.option} ${state}`} disabled={isDone} aria-pressed={sel[side]?.id === w.id} onClick={() => pick(side, w)}>
        {text}
      </button>
    );
  };

  return (
    <>
      <Progress value={count} max={items.length}>
        <span>{groups.total > 1 ? `第 ${groups.index + 1} 组，共 ${groups.total} 组` : ''}</span>
        <span role="status">{wrong ? '不是一对，再试试' : done ? '全部配好了！' : `配好 ${count} / ${items.length}`}</span>
      </Progress>
      <Check checked={inChinese} onChange={setInChinese}>用中文解释</Check>
      <div className={styles.columns}>
        <div className={styles.column} lang="zh-CN">{items.map((w) => cell('left', w, w.term))}</div>
        <div className={styles.column}>{right.map((w) => cell('right', w, inChinese ? w.zh : w.en))}</div>
      </div>
      <div className={styles.actions}>
        <Button variant={done ? 'contained' : 'outlined'} onClick={groups.next}>
          {groups.isLast ? '从头再来' : done ? '下一组' : '跳到下一组'}
        </Button>
      </div>
    </>
  );
}

const mainPos = (w) => w.pos.split('/')[0];
const glossWords = (w) => w.en.toLowerCase().match(/[a-z]{4,}/g) || [];

/** Could also fit the blank: shares a gloss word, or one word explains the other. */
function tooClose(a, b) {
  const gloss = glossWords(a);
  return glossWords(b).some((g) => gloss.includes(g)) || a.zh.includes(b.used) || b.zh.includes(a.used);
}

function clozeChoices(word, words) {
  const pool = shuffle(words.filter((w) => w.used !== word.used && !word.sentence.includes(w.used) && !tooClose(word, w)));
  // Same part of speech first, so grammar alone doesn't give it away.
  pool.sort((a, b) => (mainPos(b) === mainPos(word)) - (mainPos(a) === mainPos(word)));
  return shuffle([word, ...pool.slice(0, CHOICES - 1)]);
}

function listenChoices(word, words) {
  const syllables = word.pinyin.split(' ');
  const alike = (w) => {
    const other = w.pinyin.split(' ');
    return (other.length === syllables.length ? 2 : 0) + (other[0][0] === syllables[0][0] ? 1 : 0);
  };
  // Homophones (权力 / 权利) can't be told apart by ear.
  const pool = shuffle(words.filter((w) => w.pinyin !== word.pinyin && w.say !== word.say));
  pool.sort((a, b) => alike(b) - alike(a));
  return shuffle([word, ...pool.slice(0, CHOICES - 1)]);
}

function ChoiceRound({items, words, name, onDone, listen = false}) {
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const [missed, setMissed] = useState([]);
  const root = useRef(null);
  const word = items[pos];
  const choices = useMemo(
    () => (listen ? listenChoices : clozeChoices)(word, words),
    [listen, word, words],
  );

  const pick = (c) => {
    if (picked) return;
    setPicked(c.id);
    if (c.id !== word.id) setMissed((m) => [...m, word]);
  };
  const next = () => {
    if (pos + 1 >= items.length) {
      onDone(missed);
      return;
    }
    if (listen) speak(items[pos + 1].say);
    setPicked(null);
    setPos(pos + 1);
    root.current?.focus({preventScroll: true});
  };
  const at = word.sentence.indexOf(word.used);
  const answered = pos + (picked ? 1 : 0);

  return (
    <div
      ref={root}
      tabIndex={-1}
      className={styles.round}
      onKeyDown={(e) => {
        const c = choices[Number(e.key) - 1];
        if (c) pick(c);
      }}
    >
      <Progress value={answered} max={items.length}>
        <span>{name}</span>
        <span>答对 {answered - missed.length} / {items.length}</span>
      </Progress>
      {listen ? (
        <div className={styles.listen}>
          <Button variant="outlined" onClick={() => speak(word.say)}>播放</Button>
          <span className={styles.muted}>听一听，选出你听到的词</span>
        </div>
      ) : (
        <>
          <p className={styles.sentence} lang="zh-CN">
            {word.sentence.slice(0, at)}
            <span className={`${styles.blank} ${picked ? styles.filled : ''}`}>{picked ? word.used : '\u3000\u3000'}</span>
            {word.sentence.slice(at + word.used.length)}
          </p>
          <p className={styles.muted}>{word.english}</p>
        </>
      )}
      <div className={styles.grid}>
        {choices.map((c, i) => (
          <button
            key={c.id}
            type="button"
            lang="zh-CN"
            disabled={!!picked}
            className={`${styles.option} ${picked && c.id === word.id ? styles.right : picked === c.id ? styles.wrong : ''}`}
            onClick={() => pick(c)}
          >
            <span className={styles.num}>{i + 1}</span>
            {listen ? c.say : c.used}
          </button>
        ))}
      </div>
      {picked ? (
        <div className={styles.feedback}>
          <div role="status" className={styles.explain}>
            <p>
              {picked === word.id ? '对了！' : '不对，应该是'} <b lang="zh-CN">{word.term}</b> <span className={styles.pinyin}>{word.pinyin}</span>
            </p>
            <p className={styles.muted}>{word.en} · {word.zh}</p>
          </div>
          <Speak text={listen ? word.say : word.sentence} />
          <Button variant="contained" autoFocus onClick={next}>{pos + 1 < items.length ? '下一题' : '看结果'}</Button>
        </div>
      ) : (
        <p className={styles.keys}>键盘：1–4 选择，回车下一题</p>
      )}
    </div>
  );
}

const ListenRound = (props) => <ChoiceRound {...props} listen />;

function Listen({words}) {
  const [ready, setReady] = useState(() => !!zhVoice());
  useEffect(() => {
    const synth = window.speechSynthesis;
    const check = () => setReady(!!zhVoice());
    synth?.addEventListener?.('voiceschanged', check);
    return () => synth?.removeEventListener?.('voiceschanged', check);
  }, []);
  if (!ready) {
    return <p className={styles.muted}>这个浏览器没有中文语音，听力练习用不了。可以换 Chrome、Edge 或 Safari 试试。</p>;
  }
  return <Rounds words={words} Round={ListenRound} />;
}

const Flashcards = ({words}) => <Rounds words={words} Round={CardRound} />;
const Cloze = ({words}) => <Rounds words={words} Round={ChoiceRound} />;

const VIEWS = {list: WordList, cards: Flashcards, match: Match, cloze: Cloze, listen: Listen};

export default function HskVocab({lesson, pick = false}) {
  const [mode, setMode] = useState(pick ? 'cards' : 'list');
  const [scope, setScope] = useState(lesson);
  const words = useMemo(() => getCards(scope).map(toWord), [scope]);
  const lessons = useMemo(
    () => (pick ? Object.keys(CATEGORIES).filter((c) => c.startsWith(`${lesson}/`)) : []),
    [pick, lesson],
  );

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (!words.length) return null;
  const View = VIEWS[mode];

  return (
    <section className={styles.wrap} aria-label="生词练习">
      <div className={styles.top}>
        <div className={styles.tabs} role="group" aria-label="练习方式">
          {MODES.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={mode === id} className={`${styles.tab} ${mode === id ? styles.active : ''}`} onClick={() => setMode(id)}>
              {label}
            </button>
          ))}
        </div>
        {pick ? (
          <select className={styles.select} value={scope} onChange={(e) => setScope(e.target.value)} aria-label="选择课">
            <option value={lesson}>全部</option>
            {lessons.map((c) => (
              <option key={c} value={c}>{CATEGORIES[c].translations['zh-Hans'].label}</option>
            ))}
          </select>
        ) : null}
      </div>
      <View key={`${mode}:${scope}`} words={words} />
    </section>
  );
}
