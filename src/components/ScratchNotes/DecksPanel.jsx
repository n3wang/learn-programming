import React, {useEffect, useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import AnkiExportDialog from './AnkiExportDialog';
import {CARDS, CATEGORIES, DECKS, localizeCard} from '@site/src/data/cards';
import PinyinTerm from '@site/src/components/PinyinTerm';
import {bestMatch, charDiff} from './cardMatch';
import styles from './styles.module.css';

const TERM_LIMIT = 60;
const LANGUAGES = [
  {id: 'en', label: 'English'},
  {id: 'zh-Hans', label: '中文'},
];
const ALT_LOCALE = {en: 'zh-Hans', 'zh-Hans': 'en'};

/** Practice modes shown as buttons; add new ones here as they are built. */
const PRACTICE_MODES = [
  {id: 'definition', label: 'Definition'},
  {id: 'translate', label: 'Translate'},
];

function shuffle(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function cardMatches(card, q) {
  if (!q) {
    return true;
  }
  const zh = card.translations?.['zh-Hans'] || {};
  const hay = [card.term, card.definition, card.example, card.prompt, card.answer, zh.term, zh.definition]
    .filter(Boolean)
    .join('\n')
    .toLowerCase();
  return hay.includes(q);
}

function categoryLabel(path, locale) {
  const row = CATEGORIES[path];
  if (!row) {
    return path.split('/').pop();
  }
  return row.translations?.[locale]?.label || row.label;
}

function deckTitle(deck, locale) {
  return deck.translations?.[locale]?.title || deck.title;
}

/** The other-language term shown beside the main one, if any. */
function altTerm(card, locale) {
  const alt = ALT_LOCALE[locale];
  if (alt === 'en') {
    return card.translations?.[locale] ? card.term : '';
  }
  return card.translations?.[alt]?.term || '';
}

/** Card image from the deck JSON; hides itself if the URL fails. */
function CardImage({card, size = 'small'}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [card.image]);
  if (!card.image || failed) {
    return null;
  }
  return (
    <img
      className={size === 'large' ? styles.cardImageLarge : styles.cardImage}
      src={card.image}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function CardDetail({card, locale, onNavigate, showImage = true}) {
  const shown = localizeCard(card, locale);
  const alt = ALT_LOCALE[locale];
  const altText = alt === 'en' ? card : card.translations?.[alt];
  return (
    <div className={styles.termDetail}>
      {showImage ? <CardImage card={card} /> : null}
      <p className={styles.termDefinition}>
        <PinyinTerm text={shown.definition} block />
      </p>
      {card.example ? <p className={styles.termExample}>{card.example}</p> : null}
      {altText && altText.definition !== shown.definition ? (
        <p className={styles.termAlt}>
          <PinyinTerm text={altText.term} /> — <PinyinTerm text={altText.definition} block />
        </p>
      ) : null}
      {card.link ? (
        <Link className={styles.wikiLesson} to={card.link} onClick={onNavigate}>
          Open lesson
        </Link>
      ) : null}
    </div>
  );
}

function hasTranslation(card, langs) {
  return langs.every((id) => id === 'en' || Boolean(card.translations?.[id]?.term));
}

/** Character diff of the typed answer against the matched spelling. */
function DiffLine({parts}) {
  return (
    <span className={styles.diffLine}>
      {parts.map((part, i) => (
        <span
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          className={
            part.type === 'same' ? styles.diffSame : part.type === 'extra' ? styles.diffExtra : styles.diffMissing
          }>
          {part.text}
        </span>
      ))}
    </span>
  );
}

/**
 * write → choice → choice→write (staged: learn by recognition first, then recall) → complete
 * (complete: the meaning is shown and the term is spelled into hangman-style blanks).
 */
const ANSWER_MODES = ['write', 'choice', 'staged', 'complete'];
const ANSWER_MODE_LABEL = {write: 'write', choice: 'choice', staged: 'choice → write', complete: 'complete'};

/** Whitespace-insensitive at the ends and between words; case matters (tar -cJf ≠ tar -cjf). */
function normTerm(text) {
  return String(text || '').trim().replace(/\s+/g, ' ');
}

/** How `complete` compares a card: `formula` and `code` cards ignore every space, `anyCase` cards ignore capitals. */
function cardNorm(card) {
  return (text) => {
    const out = card?.formula || card?.code ? String(text || '').replace(/\s+/g, '') : normTerm(text);
    return card?.anyCase ? out.toLowerCase() : out;
  };
}

/**
 * One blank per character of the term (spaces stay gaps). Typed characters fill the blanks in order;
 * after a wrong check, right letters turn green and wrong ones red. Letters given as hints are marked.
 */
function HangmanSlots({target, typed, checked, hinted, anyCase}) {
  const typedChars = [...typed.replace(/\s+/g, '')];
  let k = -1;
  const words = [];
  let current = [];
  [...target].forEach((ch, i) => {
    if (/\s/.test(ch)) {
      if (current.length) {
        words.push(current);
      }
      current = [];
      return;
    }
    k += 1;
    const got = typedChars[k] || '';
    let cls = styles.slot;
    if (hinted.has(k)) {
      cls = `${styles.slot} ${styles.slotHint}`;
    } else if (checked && got) {
      const same = anyCase ? got.toLowerCase() === ch.toLowerCase() : got === ch;
      cls = `${styles.slot} ${same ? styles.slotOk : styles.slotBad}`;
    } else if (got) {
      cls = `${styles.slot} ${styles.slotFilled}`;
    }
    current.push(
      <span key={i} className={cls}>
        {got || '\u00a0'}
      </span>,
    );
  });
  if (current.length) {
    words.push(current);
  }
  const letters = k + 1;
  return (
    <div className={styles.hangman} aria-label={`${letters} characters`}>
      {words.map((w, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <span key={i} className={styles.slotWord}>
          {w}
        </span>
      ))}
    </div>
  );
}

const SETTINGS_KEY = 'cards-practice-settings';
const DEFAULT_SETTINGS = {
  queueSize: 10,
  choices: 4,
  passPercent: 90,
  playAndStudy: false,
};
const SETTING_OPTIONS = {
  queueSize: [3, 5, 10, 20, 0],
  choices: [3, 4, 5, 6],
  passPercent: [70, 80, 90, 100],
  playAndStudy: [false, true],
};

/** Study block ends after either 5 learned terms or 5 minutes, then a 5-minute break. */
const PLAY_STUDY_TERMS = 5;
const PLAY_STUDY_MS = 5 * 60 * 1000;
const PLAY_BREAK_MS = 5 * 60 * 1000;

function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Soft alert beep; caller stops via returned handle. Loops until stop(). */
function startContinueAlarm() {
  let ctx = null;
  let timer = null;
  let stopped = false;

  const beep = () => {
    if (stopped) {
      return;
    }
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) {
          return;
        }
        ctx = new AC();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.value = 0.0001;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch {
      // autoplay / audio restrictions: UI still works
    }
  };

  beep();
  timer = window.setInterval(beep, 1600);

  return {
    stop() {
      stopped = true;
      if (timer != null) {
        window.clearInterval(timer);
        timer = null;
      }
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
      }
    },
  };
}

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    return raw ? {...DEFAULT_SETTINGS, ...JSON.parse(raw)} : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(next) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch {
    // private mode / blocked storage: keep settings for this session only
  }
}

/** Up to 3 in-progress deck topics, keyed by deck + category + mode (+ search). */
const PROGRESS_KEY = 'cards-practice-slots';
const MAX_DECK_SLOTS = 3;

function makeTopicKey({deckId, category, mode, search}) {
  return [deckId || 'all', category || '', mode, (search || '').trim().toLowerCase()].join('|');
}

function loadSlots() {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((s) => s && s.key).slice(0, MAX_DECK_SLOTS) : [];
  } catch {
    return [];
  }
}

function saveSlots(slots) {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(slots.slice(0, MAX_DECK_SLOTS)));
  } catch {
    // private mode / blocked storage
  }
}

/** Insert or update a slot; if full and key is new, replace the longest-unused (oldest updatedAt). */
function upsertSlot(slots, entry) {
  const next = {...entry, updatedAt: entry.updatedAt || Date.now()};
  const idx = slots.findIndex((s) => s.key === next.key);
  if (idx >= 0) {
    const copy = slots.slice();
    copy[idx] = next;
    return copy;
  }
  if (slots.length < MAX_DECK_SLOTS) {
    return [...slots, next];
  }
  let oldest = 0;
  for (let i = 1; i < slots.length; i += 1) {
    if ((slots[i].updatedAt || 0) < (slots[oldest].updatedAt || 0)) {
      oldest = i;
    }
  }
  const copy = slots.slice();
  copy[oldest] = next;
  return copy;
}

function poolForSlot(slot) {
  const deck = slot.deckId ? DECKS.find((d) => d.id === slot.deckId) : null;
  let base = deck ? deck.cards : CARDS;
  if (slot.category) {
    base = base.filter((c) => c.category === slot.category);
  }
  if (slot.search) {
    const q = slot.search.toLowerCase();
    base = base.filter((c) => cardMatches(c, q));
  }
  if (slot.mode === 'translate') {
    base = base.filter((c) => c.translations && Object.keys(c.translations).length);
  }
  return base;
}

function hydrateFromSlot(saved, pool, settings, translate) {
  const answerMode = saved?.answerMode && ANSWER_MODES.includes(saved.answerMode) ? saved.answerMode : 'write';
  const stage = startStage(answerMode, translate);
  if (!saved?.queue) {
    return {
      session: buildQueue(pool, settings.queueSize, stage),
      known: 0,
      missed: 0,
      answerMode,
      reverse: false,
      lang: null,
      toLang: null,
    };
  }
  const byId = new Map(pool.map((c) => [c.id, c]));
  const queue = (saved.queue || [])
    .map((row) => {
      const card = byId.get(row.id);
      return card ? {card, stage: row.stage || stage} : null;
    })
    .filter(Boolean);
  const backlog = (saved.backlog || []).map((id) => byId.get(id)).filter(Boolean);
  const seen = new Set([...queue.map((e) => e.card.id), ...backlog.map((c) => c.id)]);
  const extras = shuffle(pool.filter((c) => !seen.has(c.id)));
  return {
    session: {queue, backlog: [...backlog, ...extras]},
    known: saved.known || 0,
    missed: saved.missed || 0,
    answerMode,
    reverse: Boolean(saved.reverse),
    lang: saved.lang || null,
    toLang: saved.toLang || null,
  };
}

function formatSlotAge(updatedAt) {
  if (!updatedAt) {
    return '';
  }
  const mins = Math.floor((Date.now() - updatedAt) / 60000);
  if (mins < 1) {
    return 'just now';
  }
  if (mins < 60) {
    return `${mins}m ago`;
  }
  const hours = Math.floor(mins / 60);
  if (hours < 48) {
    return `${hours}h ago`;
  }
  return `${Math.floor(hours / 24)}d ago`;
}

/** Cards still to learn: active queue + waiting backlog (not just the working set). */
function slotRemaining(slot) {
  if (!slot) {
    return 0;
  }
  return (slot.queue || []).length + (slot.backlog || []).length;
}

function startStage(answerMode, translate) {
  if (translate) {
    return 'write';
  }
  return answerMode === 'staged' ? 'choice' : answerMode;
}

/** Split a pool into the active learning queue (≤ size) and the waiting backlog. */
function buildQueue(pool, size, stage) {
  const cards = shuffle(pool);
  const n = size > 0 ? size : cards.length;
  return {
    queue: cards.slice(0, n).map((card) => ({card, stage})),
    backlog: cards.slice(n),
  };
}

function GearIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}

function SettingRow({label, hint, value, options, format, onChange}) {
  return (
    <div className={styles.settingRow}>
      <div className={styles.settingLabel}>
        {label}
        {hint ? <span className={styles.settingHint}>{hint}</span> : null}
      </div>
      <div className={styles.filters}>
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={value === opt ? styles.filterOn : styles.filter}
            onClick={() => onChange(opt)}>
            {format ? format(opt) : opt}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * One card at a time from a small learning queue; new cards join as others are learned.
 * Answer modes (definition): write · choice · choice→write. Translate is always write.
 * Keys: Enter reveal/check · 1–n pick (choice) · after reveal 0 retry · 1 again · 2 got it ·
 * Enter = automatic verdict (spelling check or chosen option).
 */
function Practice({
  mode,
  pool: fullPool,
  initialLang,
  title,
  topicKey,
  topicMeta,
  savedSlot,
  onProgress,
  onBack,
  onNavigate,
}) {
  const translate = mode === 'translate';
  const languages = useMemo(
    () => LANGUAGES.filter((l) => l.id === 'en' || fullPool.some((c) => c.translations?.[l.id])),
    [fullPool],
  );
  const [settings, setSettings] = useState(loadSettings);
  const startLang =
    savedSlot?.lang && languages.some((l) => l.id === savedSlot.lang) ? savedSlot.lang : initialLang;
  const startToLang = (() => {
    if (savedSlot?.toLang && languages.some((l) => l.id === savedSlot.toLang)) {
      return savedSlot.toLang;
    }
    const other = languages.find((l) => l.id !== startLang);
    return other ? other.id : initialLang;
  })();
  const startPool = translate
    ? fullPool.filter((c) => hasTranslation(c, [startLang, startToLang]))
    : fullPool;
  const boot = hydrateFromSlot(savedSlot, startPool, settings, translate);
  const [showSettings, setShowSettings] = useState(false);
  const [lang, setLang] = useState(startLang);
  const [toLang, setToLang] = useState(startToLang);
  const [answerMode, setAnswerMode] = useState(boot.answerMode);
  const pool = useMemo(
    () => (translate ? fullPool.filter((c) => hasTranslation(c, [lang, toLang])) : fullPool),
    [translate, fullPool, lang, toLang],
  );
  const [session, setSession] = useState(boot.session);
  const [revealed, setRevealed] = useState(false);
  const [reverse, setReverse] = useState(boot.reverse);
  const [picked, setPicked] = useState(null);
  const [attempt, setAttempt] = useState('');
  /** After reveal, lock the box only if something was typed; empty → allow rewrite. */
  const [attemptLocked, setAttemptLocked] = useState(false);
  /** complete mode: wrong checks, letters given, and whether the term was finished. */
  const [completeWrongs, setCompleteWrongs] = useState(0);
  const [completeChecked, setCompleteChecked] = useState(false);
  const [completeSolved, setCompleteSolved] = useState(false);
  const [hinted, setHinted] = useState(() => new Set());
  const [known, setKnown] = useState(boot.known);
  const [missed, setMissed] = useState(boot.missed);
  const [turn, setTurn] = useState(0);
  const [studyPhase, setStudyPhase] = useState('study'); // study | break | alarm
  const [studyTerms, setStudyTerms] = useState(0);
  const [studyStartedAt, setStudyStartedAt] = useState(() => Date.now());
  const [breakEndsAt, setBreakEndsAt] = useState(null);
  const [nowTick, setNowTick] = useState(() => Date.now());
  const inputRef = useRef(null);
  const alarmRef = useRef(null);
  const total = pool.length;
  const entry = session.queue[0] || null;
  const card = entry?.card || null;
  const stage = entry?.stage || 'write';
  const choice = !translate && stage === 'choice';
  const complete = !translate && stage === 'complete';
  const playAndStudy = Boolean(settings.playAndStudy);

  function resetCard() {
    setRevealed(false);
    setAttempt('');
    setPicked(null);
    setAttemptLocked(false);
    setCompleteWrongs(0);
    setCompleteChecked(false);
    setCompleteSolved(false);
    setHinted(new Set());
    setTurn((n) => n + 1);
  }

  function reveal() {
    const typed = attempt.trim().length > 0;
    setRevealed(true);
    setAttemptLocked(typed);
    if (typed) {
      inputRef.current?.blur();
    } else {
      // Peeked with an empty box — keep focus so they can rewrite against the answer.
      window.requestAnimationFrame(() => {
        inputRef.current?.focus({preventScroll: true});
      });
    }
  }

  function stopAlarm() {
    alarmRef.current?.stop?.();
    alarmRef.current = null;
  }

  function beginStudyBlock() {
    stopAlarm();
    setStudyPhase('study');
    setStudyTerms(0);
    setStudyStartedAt(Date.now());
    setBreakEndsAt(null);
  }

  function beginBreak() {
    stopAlarm();
    setStudyPhase('break');
    setBreakEndsAt(Date.now() + PLAY_BREAK_MS);
  }

  function beginAlarm() {
    setStudyPhase('alarm');
    setBreakEndsAt(null);
    if (!alarmRef.current) {
      alarmRef.current = startContinueAlarm();
    }
  }

  function continueAfterBreak() {
    beginStudyBlock();
  }

  function persistSlot(overrides = {}) {
    if (!onProgress || !topicKey) {
      return;
    }
    const nextSession = overrides.session || session;
    onProgress({
      key: topicKey,
      title,
      deckId: topicMeta?.deckId ?? null,
      category: topicMeta?.category ?? '',
      search: topicMeta?.search ?? '',
      mode,
      lang: overrides.lang ?? lang,
      toLang: overrides.toLang ?? toLang,
      answerMode: overrides.answerMode ?? answerMode,
      reverse: overrides.reverse ?? reverse,
      known: overrides.known ?? known,
      missed: overrides.missed ?? missed,
      queue: nextSession.queue.map(({card, stage: st}) => ({id: card.id, stage: st})),
      backlog: nextSession.backlog.map((c) => c.id),
      updatedAt: Date.now(),
    });
  }

  // Claim / refresh this topic's slot when practice opens.
  useEffect(() => {
    persistSlot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicKey]);

  function grade(gotIt) {
    if (!entry || studyPhase !== 'study') {
      return;
    }
    const [head, ...rest] = session.queue;
    let nextSession;
    let nextKnown = known;
    let nextMissed = missed;
    if (!gotIt) {
      nextSession = {queue: [...rest, head], backlog: session.backlog};
      nextMissed = missed + 1;
    } else if (answerMode === 'staged' && head.stage === 'choice') {
      // Recognised it: queue the same card again, this time to write.
      nextSession = {queue: [...rest, {...head, stage: 'write'}], backlog: session.backlog};
    } else {
      const [next, ...waiting] = session.backlog;
      const joined = next ? [{card: next, stage: startStage(answerMode, translate)}] : [];
      nextSession = {queue: [...rest, ...joined], backlog: waiting};
      nextKnown = known + 1;
      if (playAndStudy) {
        setStudyTerms((n) => {
          const count = n + 1;
          if (count >= PLAY_STUDY_TERMS) {
            window.setTimeout(() => beginBreak(), 0);
          }
          return count;
        });
      }
    }
    setSession(nextSession);
    setKnown(nextKnown);
    setMissed(nextMissed);
    persistSlot({session: nextSession, known: nextKnown, missed: nextMissed});
    resetCard();
  }

  /** Flip the same card back, clear the text, try again. Not counted as a miss. */
  function retry() {
    resetCard();
  }

  function restart(nextPool = pool, nextSettings = settings, nextMode = answerMode) {
    const nextSession = buildQueue(nextPool, nextSettings.queueSize, startStage(nextMode, translate));
    setSession(nextSession);
    setKnown(0);
    setMissed(0);
    persistSlot({session: nextSession, known: 0, missed: 0, answerMode: nextMode});
    resetCard();
  }

  function chooseDirection(from, to) {
    setLang(from);
    setToLang(to);
    const nextPool = fullPool.filter((c) => hasTranslation(c, [from, to]));
    const nextSession = buildQueue(nextPool, settings.queueSize, startStage(answerMode, translate));
    setSession(nextSession);
    setKnown(0);
    setMissed(0);
    persistSlot({
      session: nextSession,
      known: 0,
      missed: 0,
      lang: from,
      toLang: to,
    });
    resetCard();
  }

  function cycleAnswerMode() {
    const next = ANSWER_MODES[(ANSWER_MODES.indexOf(answerMode) + 1) % ANSWER_MODES.length];
    setAnswerMode(next);
    // Keep progress; just re-ask the active cards in the new style.
    const stageNow = startStage(next, translate);
    const nextSession = {
      queue: session.queue.map((e) => ({...e, stage: stageNow})),
      backlog: session.backlog,
    };
    setSession(nextSession);
    persistSlot({session: nextSession, answerMode: next});
    resetCard();
  }

  function updateSetting(key, value) {
    const next = {...settings, [key]: value};
    setSettings(next);
    saveSettings(next);
    if (key === 'queueSize') {
      restart(pool, next);
    }
    if (key === 'playAndStudy') {
      if (value) {
        beginStudyBlock();
      } else {
        stopAlarm();
        setStudyPhase('study');
        setBreakEndsAt(null);
        setStudyTerms(0);
      }
    }
  }

  // Each new card (and empty-reveal rewrite) starts with the cursor in the answer box.
  useEffect(() => {
    if ((!revealed || !attemptLocked) && !showSettings && studyPhase === 'study') {
      inputRef.current?.focus({preventScroll: true});
    }
  }, [turn, revealed, attemptLocked, reverse, lang, showSettings, studyPhase]);

  // Play-and-study clock: end study after 5 minutes; end break after 5 minutes → alarm.
  useEffect(() => {
    if (!playAndStudy) {
      return undefined;
    }
    const id = window.setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      if (studyPhase === 'study' && now - studyStartedAt >= PLAY_STUDY_MS) {
        beginBreak();
      } else if (studyPhase === 'break' && breakEndsAt && now >= breakEndsAt) {
        beginAlarm();
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [playAndStudy, studyPhase, studyStartedAt, breakEndsAt]);

  useEffect(() => () => stopAlarm(), []);

  useEffect(() => {
    if (!playAndStudy && studyPhase !== 'study') {
      beginStudyBlock();
    }
  }, [playAndStudy]);

  const shown = card ? localizeCard(card, lang) : null;
  const target = card && translate ? localizeCard(card, toLang) : null;
  const match = useMemo(
    () => (revealed && target ? bestMatch(attempt, target.term, settings.passPercent / 100) : null),
    [revealed, target, attempt, settings.passPercent],
  );

  // Multiple choice: the card plus random others, shown on the side opposite the front.
  const optionText = (c) => {
    const l = localizeCard(c, lang);
    if (card?.prompt) {
      return c.answer || l.term;
    }
    return reverse ? l.term : l.definition;
  };
  const options = useMemo(() => {
    if (!choice || !card) {
      return [];
    }
    const seen = new Set([optionText(card)]);
    const others = [];
    [shuffle(pool), shuffle(CARDS)].forEach((source) => {
      source.forEach((c) => {
        const text = optionText(c);
        if (others.length < settings.choices - 1 && c.id !== card.id && text && !seen.has(text)) {
          seen.add(text);
          others.push(c);
        }
      });
    });
    return shuffle([card, ...others]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choice, card?.id, turn, reverse, lang, settings.choices]);
  const correctIndex = options.findIndex((c) => c.id === card?.id);

  function pick(i) {
    if (revealed || !options[i]) {
      return;
    }
    setPicked(i);
    setRevealed(true);
  }

  /** Automatic verdict Enter accepts after reveal: spelling check or chosen option. */
  let verdict = null;
  if (revealed && translate && match) {
    verdict = match.pass;
  } else if (revealed && choice && picked !== null) {
    verdict = picked === correctIndex;
  } else if (revealed && complete) {
    // Spelled it with no letters given → got it; with hints or after "see the answer" → again.
    verdict = completeSolved && hinted.size === 0;
  }

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target?.tagName;
      if (showSettings || tag === 'INPUT' || tag === 'TEXTAREA' || event.isComposing) {
        return;
      }
      if (
        playAndStudy &&
        (studyPhase === 'alarm' || studyPhase === 'break') &&
        (event.key === 'Enter' || event.key === ' ')
      ) {
        event.preventDefault();
        continueAfterBreak();
        return;
      }
      if (playAndStudy && studyPhase !== 'study') {
        return;
      }
      const digit = /^[1-9]$/.test(event.key) ? Number(event.key) : null;
      if (choice && !revealed && digit && digit <= options.length) {
        event.preventDefault();
        pick(digit - 1);
      } else if (event.key === ' ' && card && !revealed && !choice) {
        event.preventDefault();
        reveal();
      } else if (revealed && ['0', '1', '2'].includes(event.key)) {
        // Swallow the key: the next card focuses the textbox before the keypress would land.
        event.preventDefault();
        if (event.key === '0') {
          retry();
        } else {
          grade(event.key === '2');
        }
      } else if (revealed && verdict !== null && event.key === 'Enter') {
        event.preventDefault();
        grade(verdict);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const modeLabel = PRACTICE_MODES.find((m) => m.id === mode)?.label || mode;
  const alt = card ? altTerm(card, lang) : '';
  // complete always asks meaning → term.
  const asksTerm = reverse || complete;
  const front = shown ? (card.prompt ? card.prompt : asksTerm ? shown.definition : shown.term) : '';
  const frontIsTerm = card && !card.prompt && !asksTerm;
  let expected = '';
  if (card && !translate) {
    expected = card.prompt ? card.answer || shown.term : asksTerm ? shown.term : shown.definition;
  }
  const norm = cardNorm(card);
  const completeTargets = card && complete ? [expected, ...(card.aliases || [])].map(norm) : [];

  function finishComplete(solved) {
    setCompleteSolved(solved);
    setRevealed(true);
    setAttemptLocked(true);
    inputRef.current?.blur();
  }

  function checkComplete() {
    if (revealed) {
      return;
    }
    if (completeTargets.includes(norm(attempt))) {
      finishComplete(true);
      return;
    }
    setCompleteChecked(true);
    setCompleteWrongs((n) => n + 1);
  }

  /** Fill the first wrong or empty blank: keep the right prefix, drop what follows it. */
  function completeLetter() {
    if (revealed || !expected) {
      return;
    }
    const typedChars = [...attempt.replace(/\s+/g, '')];
    const chars = [...expected];
    let k = 0;
    let cut = -1;
    for (let i = 0; i < chars.length; i += 1) {
      if (/\s/.test(chars[i])) {
        continue;
      }
      if (norm(typedChars[k]) !== norm(chars[i])) {
        cut = i;
        break;
      }
      k += 1;
    }
    if (cut < 0) {
      finishComplete(hinted.size === 0);
      return;
    }
    let next = chars.slice(0, cut + 1).join('');
    if (chars[cut + 1] && /\s/.test(chars[cut + 1])) {
      next += ' ';
    }
    const nextHinted = new Set(hinted).add(k);
    setHinted(nextHinted);
    setAttempt(next);
    setCompleteChecked(false);
    if (norm(next) === norm(expected)) {
      finishComplete(false);
      return;
    }
    window.requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.focus({preventScroll: true});
        el.setSelectionRange?.(next.length, next.length);
      }
    });
  }
  const langLabel = (id) => LANGUAGES.find((l) => l.id === id)?.label || id;
  const directions = translate
    ? languages.flatMap((a) => languages.filter((b) => b.id !== a.id).map((b) => [a.id, b.id]))
    : [];

  let placeholder = frontIsTerm ? 'Write the meaning in your own words (optional)' : 'Write the answer (optional)';
  if (translate) {
    placeholder = `Type the term in ${langLabel(toLang)}`;
  }

  return (
    <div className={styles.bodyEditor}>
      <div className={styles.noteBar}>
        <button type="button" className={styles.back} onClick={onBack} aria-label="Back">
          ‹
        </button>
        <h3 className={styles.wikiTitle}>
          {modeLabel} · {title}
        </h3>
        <span className={styles.rowDate}>
          {known}/{total}
        </span>
        <button
          type="button"
          className={showSettings ? styles.gearOn : styles.gear}
          aria-pressed={showSettings}
          aria-label="Practice settings"
          title="Practice settings"
          onClick={() => setShowSettings((v) => !v)}>
          <GearIcon />
        </button>
      </div>

      {showSettings ? (
        <div className={styles.wikiDetail}>
          <SettingRow
            label="Learning queue"
            hint="cards in rotation at once; new ones join as you learn"
            value={settings.queueSize}
            options={SETTING_OPTIONS.queueSize}
            format={(v) => (v === 0 ? 'all' : v)}
            onChange={(v) => updateSetting('queueSize', v)}
          />
          <SettingRow
            label="Choices"
            hint="options per multiple-choice question"
            value={settings.choices}
            options={SETTING_OPTIONS.choices}
            onChange={(v) => updateSetting('choices', v)}
          />
          <SettingRow
            label="Translate pass"
            hint="spelling similarity that counts as correct"
            value={settings.passPercent}
            options={SETTING_OPTIONS.passPercent}
            format={(v) => `${v}%`}
            onChange={(v) => updateSetting('passPercent', v)}
          />
          <SettingRow
            label="Play and study"
            hint="study 5 terms or 5 minutes, then a 5-minute break; alarm loops until you continue"
            value={settings.playAndStudy}
            options={SETTING_OPTIONS.playAndStudy}
            format={(v) => (v ? 'On' : 'Off')}
            onChange={(v) => updateSetting('playAndStudy', v)}
          />
          <p className={styles.choiceHint}>Saved on this device. Changing the queue size restarts the session.</p>
        </div>
      ) : playAndStudy && studyPhase !== 'study' ? (
        <div className={styles.wikiDetail}>
          <div className={styles.flashcard}>
            {studyPhase === 'break' ? (
              <>
                <p className={styles.flashText}>Break time</p>
                <p className={styles.queueInfo}>
                  Back in {formatCountdown((breakEndsAt || nowTick) - nowTick)}
                </p>
                <p className={styles.choiceHint}>5-minute rest. An alert will play when it is time to continue.</p>
                <div className={styles.flashActions}>
                  <button
                    type="button"
                    className={styles.wikiPracticeBtn}
                    onClick={continueAfterBreak}>
                    Skip break
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className={styles.flashText}>Break over — continue studying</p>
                <p className={styles.choiceHint}>Alert is playing until you continue.</p>
                <div className={styles.flashActions}>
                  <button
                    type="button"
                    className={styles.wikiPracticeBtn}
                    onClick={continueAfterBreak}>
                    Continue studying
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.wikiDetail}>
          {playAndStudy ? (
            <p className={styles.queueInfo}>
              Play &amp; study · {studyTerms}/{PLAY_STUDY_TERMS} terms ·{' '}
              {formatCountdown(PLAY_STUDY_MS - (nowTick - studyStartedAt))} left
            </p>
          ) : null}
          <div className={styles.filters}>
            {translate ? (
              directions.length === 2 ? (
                // Two languages: one button that flips the direction.
                <button
                  type="button"
                  className={styles.filterOn}
                  title="Click to flip direction"
                  onClick={() => chooseDirection(toLang, lang)}>
                  {langLabel(lang)} ⇄ {langLabel(toLang)}
                </button>
              ) : (
                directions.map(([from, to]) => (
                  <button
                    key={`${from}-${to}`}
                    type="button"
                    className={lang === from && toLang === to ? styles.filterOn : styles.filter}
                    onClick={() => chooseDirection(from, to)}>
                    {langLabel(from)} → {langLabel(to)}
                  </button>
                ))
              )
            ) : (
              <>
                {answerMode === 'complete' ? (
                  <button
                    type="button"
                    className={styles.filterOn}
                    disabled
                    title="complete always shows the meaning and asks for the term">
                    meaning → term
                  </button>
                ) : (
                  <button
                    type="button"
                    className={styles.filterOn}
                    title="Click to flip direction"
                    onClick={() => {
                      const next = !reverse;
                      setReverse(next);
                      persistSlot({reverse: next});
                    }}>
                    {reverse ? 'meaning ⇄ term' : 'term ⇄ meaning'}
                  </button>
                )}
                <button
                  type="button"
                  className={styles.filterOn}
                  title="Click to cycle: write → choice → choice then write → complete"
                  onClick={cycleAnswerMode}>
                  {ANSWER_MODE_LABEL[answerMode]}
                </button>
                {languages.length > 1 ? (
                  <span className={styles.filterGroup}>
                    {/* One button cycling through the available languages. */}
                    <button
                      type="button"
                      className={styles.filterOn}
                      title="Click to switch language"
                      onClick={() => {
                        const i = languages.findIndex((l) => l.id === lang);
                        setLang(languages[(i + 1) % languages.length].id);
                      }}>
                      {langLabel(lang)}
                    </button>
                  </span>
                ) : null}
              </>
            )}
            {missed > 0 ? <span className={styles.pending}>again ×{missed}</span> : null}
          </div>

          {card ? (
            <>
              <div className={styles.flashcard}>
                {answerMode === 'staged' && !translate ? (
                  <span className={styles.stageTag}>
                    {stage === 'choice' ? 'step 1 · choose' : 'step 2 · write'}
                  </span>
                ) : null}
                {translate || frontIsTerm || card.prompt ? <CardImage card={card} size="large" /> : null}
                {translate ? (
                  <>
                    <p className={styles.flashTerm}>
                      <PinyinTerm text={shown.term} />
                    </p>
                    <p className={styles.flashDefinition}>
                      <PinyinTerm text={shown.definition} block />
                    </p>
                  </>
                ) : (
                  <>
                    <p className={frontIsTerm ? styles.flashTerm : styles.flashText}>
                      <PinyinTerm text={front} block={!frontIsTerm} />
                    </p>
                    {frontIsTerm && alt ? (
                      <p className={styles.termAltInline}>
                        <PinyinTerm text={alt} />
                      </p>
                    ) : null}
                  </>
                )}
              </div>

              {choice ? (
                <ol className={styles.choices}>
                  {options.map((c, i) => {
                    let state = '';
                    if (revealed && i === correctIndex) {
                      state = styles.choiceRight;
                    } else if (revealed && i === picked) {
                      state = styles.choiceWrong;
                    }
                    const showsTerm = reverse || card.prompt;
                    return (
                      <li key={c.id}>
                        <button
                          type="button"
                          className={`${styles.choice} ${state}`}
                          disabled={revealed}
                          onClick={() => pick(i)}>
                          <span className={styles.choiceKey}>{i + 1}</span>
                          {showsTerm ? <CardImage card={c} /> : null}
                          <span className={showsTerm ? styles.choiceTerm : styles.choiceText}>
                            <PinyinTerm text={optionText(c)} block={!showsTerm} />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              ) : complete ? (
                <>
                  <HangmanSlots
                    target={expected}
                    typed={revealed && !completeSolved ? expected : attempt}
                    checked={completeChecked || (revealed && completeSolved)}
                    hinted={hinted}
                    anyCase={card.anyCase}
                  />
                  <input
                    ref={inputRef}
                    className={styles.attemptLine}
                    value={attempt}
                    onChange={(e) => {
                      setAttempt(e.target.value);
                      setCompleteChecked(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing || e.keyCode === 229) {
                        return;
                      }
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (!revealed) {
                          checkComplete();
                        } else if (verdict !== null) {
                          grade(verdict);
                        }
                      }
                    }}
                    readOnly={revealed}
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder="Type the term"
                    aria-label="Type the term"
                  />
                </>
              ) : (
                <textarea
                  ref={inputRef}
                  className={styles.attempt}
                  value={attempt}
                  onChange={(e) => setAttempt(e.target.value)}
                  onKeyDown={(e) => {
                    // Enter while an IME (e.g. pinyin) is composing confirms the candidate; leave it alone.
                    if (e.nativeEvent.isComposing || e.keyCode === 229) {
                      return;
                    }
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (!revealed) {
                        reveal();
                      } else if (!attemptLocked && match) {
                        grade(match.pass);
                      }
                    }
                  }}
                  readOnly={revealed && attemptLocked}
                  rows={translate ? 1 : 3}
                  placeholder={
                    revealed && !attemptLocked
                      ? translate
                        ? `Rewrite in ${langLabel(toLang)}`
                        : 'Rewrite the answer'
                      : placeholder
                  }
                  aria-label="Your answer"
                />
              )}

              {revealed ? (
                <>
                  {translate ? (
                    <div className={styles.answerCard}>
                      <div className={styles.compareHead}>{langLabel(toLang)}</div>
                      <p className={styles.flashTerm}>
                        <PinyinTerm text={target.term} />
                      </p>
                      <p className={styles.compareText}>
                        <PinyinTerm text={target.definition} block />
                      </p>
                      {match ? (
                        <div className={styles.matchRow}>
                          {attempt.trim() ? (
                            <DiffLine parts={charDiff(attempt, match.target)} />
                          ) : (
                            <span className={styles.compareHead}>
                              {attemptLocked ? 'nothing typed' : 'rewrite above'}
                            </span>
                          )}
                          <span className={match.pass ? styles.matchPass : styles.matchFail}>
                            {Math.round(match.score * 100)}% · {match.pass ? 'pass' : 'not yet'}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  ) : choice ? null : (
                    <div className={styles.answerCard}>
                      <div className={styles.compareHead}>answer</div>
                      <p className={styles.compareText}>
                        <PinyinTerm text={expected} block={!(asksTerm && !card.prompt)} />
                        {asksTerm && !card.prompt && alt ? (
                          <span className={styles.termAltInline}>
                            {' '}
                            · <PinyinTerm text={alt} />
                          </span>
                        ) : null}
                      </p>
                    </div>
                  )}
                  {!translate && !choice && !frontIsTerm && !card.prompt ? <CardImage card={card} size="large" /> : null}
                  {card.example ? <p className={styles.termExample}>{card.example}</p> : null}
                  {card.link ? (
                    <Link className={styles.wikiLesson} to={card.link} onClick={onNavigate}>
                      Open lesson
                    </Link>
                  ) : null}
                  <div className={styles.flashActions}>
                    <button type="button" className={styles.textBtn} onClick={retry}>
                      retry <span className={styles.rowDate}>0</span>
                    </button>
                    <button
                      type="button"
                      className={verdict === false ? styles.wikiPracticeBtn : styles.textBtn}
                      onClick={() => grade(false)}>
                      again <span className={styles.rowDate}>{verdict === false ? '1 · Enter' : '1'}</span>
                    </button>
                    <button
                      type="button"
                      className={verdict !== false ? styles.wikiPracticeBtn : styles.textBtn}
                      onClick={() => grade(true)}>
                      got it <span className={styles.rowDate}>{verdict === true ? '2 · Enter' : '2'}</span>
                    </button>
                  </div>
                </>
              ) : choice ? (
                <p className={styles.choiceHint}>press 1–{options.length} or click an option</p>
              ) : complete ? (
                <>
                  {completeChecked && completeWrongs > 0 ? (
                    <p className={styles.completeWrong} role="status">
                      Not quite{completeWrongs > 1 ? ` (×${completeWrongs})` : ''} — fix it, or take some help:
                    </p>
                  ) : null}
                  <div className={styles.flashActions}>
                    {completeWrongs > 0 ? (
                      <>
                        <button type="button" className={styles.textBtn} onClick={completeLetter}>
                          1 · complete a letter
                        </button>
                        <button type="button" className={styles.textBtn} onClick={() => finishComplete(false)}>
                          2 · see the answer
                        </button>
                      </>
                    ) : null}
                    <button type="button" className={styles.wikiPracticeBtn} onClick={checkComplete}>
                      check <span className={styles.rowDate}>Enter</span>
                    </button>
                  </div>
                  {hinted.size ? (
                    <p className={styles.queueInfo}>
                      {hinted.size} letter{hinted.size === 1 ? '' : 's'} given
                    </p>
                  ) : null}
                </>
              ) : (
                <div className={styles.flashActions}>
                  <button type="button" className={styles.wikiPracticeBtn} onClick={reveal}>
                    {translate ? 'check' : 'show answer'} <span className={styles.rowDate}>Enter</span>
                  </button>
                </div>
              )}
              <p className={styles.queueInfo}>
                learning {session.queue.length}
                {session.backlog.length ? ` · ${session.backlog.length} waiting` : ''}
              </p>
            </>
          ) : (
            <div className={styles.flashcard}>
              <p className={styles.flashText}>
                {total === 0
                  ? 'No cards with both languages here.'
                  : `Done — ${total} cards, ${missed} repeat${missed === 1 ? '' : 's'}.`}
              </p>
              <div className={styles.flashActions}>
                {total > 0 ? (
                  <button type="button" className={styles.wikiPracticeBtn} onClick={() => restart()}>
                    practice again
                  </button>
                ) : null}
                <button type="button" className={styles.textBtn} onClick={onBack}>
                  back to list
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function DecksPanel({onNavigate}) {
  const {i18n} = useDocusaurusContext();
  const locale = i18n?.currentLocale || 'en';
  const [deckId, setDeckId] = useState(null);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState(null);
  const [practice, setPractice] = useState(null);
  const [slots, setSlots] = useState(loadSlots);
  const [chooser, setChooser] = useState(false);

  const deck = DECKS.find((d) => d.id === deckId) || null;
  const q = search.trim().toLowerCase();

  const subCategories = useMemo(() => {
    if (!deck) {
      return [];
    }
    const counts = new Map();
    deck.cards.forEach((card) => counts.set(card.category, (counts.get(card.category) || 0) + 1));
    return [...counts.entries()].map(([path, count]) => ({path, count}));
  }, [deck]);

  // Inside a deck: that deck only. On the deck list: every term.
  const terms = useMemo(() => {
    const base = deck ? deck.cards : CARDS;
    return base.filter((card) => {
      if (deck && category && card.category !== category) {
        return false;
      }
      return cardMatches(card, q);
    });
  }, [deck, category, q]);

  const translatable = useMemo(() => terms.filter((c) => c.translations && Object.keys(c.translations).length), [terms]);

  const recentSlots = useMemo(
    () => slots.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)),
    [slots],
  );

  function openDeck(id) {
    setDeckId(id);
    setCategory('');
    setSearch('');
    setOpenId(null);
  }

  function backToDecks() {
    setDeckId(null);
    setCategory('');
    setSearch('');
    setOpenId(null);
  }

  function practiceTitle() {
    let title = q ? `“${search.trim()}”` : 'all decks';
    if (deck) {
      title = category ? categoryLabel(category, locale) : deckTitle(deck, locale);
      if (q) {
        title += ` · “${search.trim()}”`;
      }
    }
    return title;
  }

  function startPractice(modeId, pool) {
    const key = makeTopicKey({
      deckId,
      category,
      mode: modeId,
      search: q,
    });
    const saved = slots.find((s) => s.key === key) || null;
    // Resume only when cards remain (queue + backlog); otherwise start fresh.
    const usable = saved && slotRemaining(saved) > 0 ? saved : null;
    setPractice({
      mode: modeId,
      pool,
      key,
      title: practiceTitle(),
      deckId,
      category,
      search: q,
      saved: usable,
    });
  }

  function resumeSlot(slot) {
    const pool = poolForSlot(slot);
    setDeckId(slot.deckId || null);
    setCategory(slot.category || '');
    setSearch(slot.search || '');
    setOpenId(null);
    setPractice({
      mode: slot.mode,
      pool,
      key: slot.key,
      title: slot.title || 'deck',
      deckId: slot.deckId || null,
      category: slot.category || '',
      search: slot.search || '',
      saved: slot,
    });
  }

  function onPracticeProgress(entry) {
    setSlots((prev) => {
      const next = upsertSlot(prev, entry);
      saveSlots(next);
      return next;
    });
  }

  /** Cards in the language being shown. */
  const inLocale = (cards) =>
    cards.map((card) => {
      const shown = localizeCard(card, locale);
      return {...shown, rich: shown.definition === card.definition ? card.rich : undefined};
    });

  if (practice) {
    return (
      <Practice
        mode={practice.mode}
        pool={practice.pool}
        initialLang={locale}
        title={practice.title}
        topicKey={practice.key}
        topicMeta={{
          deckId: practice.deckId,
          category: practice.category,
          search: practice.search,
        }}
        savedSlot={practice.saved}
        onProgress={onPracticeProgress}
        onBack={() => {
          setPractice(null);
          setSlots(loadSlots());
        }}
        onNavigate={onNavigate}
      />
    );
  }

  const showTerms = Boolean(deck) || Boolean(q);
  const visible = terms.slice(0, TERM_LIMIT);
  const poolFor = (mode) => (mode === 'translate' ? translatable : terms);
  const topicKeyFor = (modeId) =>
    makeTopicKey({deckId, category, mode: modeId, search: q});

  return (
    <div className={deck ? styles.bodyEditor : styles.body}>
      {deck ? (
        <div className={styles.noteBar}>
          <button type="button" className={styles.back} onClick={backToDecks} aria-label="Back to decks">
            ‹
          </button>
          <h3 className={styles.wikiTitle}>{deckTitle(deck, locale)}</h3>
          <span className={styles.rowDate}>{deck.cards.length} cards</span>
        </div>
      ) : null}
      <div className={deck ? styles.deckBody : undefined}>
        <div className={styles.searchRow}>
          <input
            className={styles.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={deck ? 'search this deck' : 'search all terms'}
            aria-label="Search terms"
          />
        </div>

        {showTerms ? (
          <div className={styles.filters}>
            <span className={styles.practiceModes}>
              {PRACTICE_MODES.map((mode) => {
                const n = poolFor(mode.id).length;
                const saved = slots.find((s) => s.key === topicKeyFor(mode.id));
                const left = slotRemaining(saved);
                return (
                  <button
                    key={mode.id}
                    type="button"
                    className={styles.wikiPracticeBtn}
                    onClick={() => startPractice(mode.id, poolFor(mode.id))}
                    disabled={n === 0}>
                    {saved && left > 0 ? `Continue ${mode.label}` : mode.label}
                    {saved && left > 0 ? (
                      <span className={styles.rowDate}> · {left} left</span>
                    ) : null}
                  </button>
                );
              })}
            </span>
          </div>
        ) : null}

        {deck && subCategories.length > 1 ? (
          <div className={styles.filters}>
            {subCategories.map(({path, count}) => (
              <button
                key={path}
                type="button"
                className={category === path ? styles.filterOn : styles.filter}
                onClick={() => setCategory(category === path ? '' : path)}>
                {categoryLabel(path, locale)} {count}
              </button>
            ))}
          </div>
        ) : null}

        {!showTerms ? (
          DECKS.length === 0 ? (
            <p className={styles.empty}>No decks yet.</p>
          ) : (
            <>
              <button type="button" className={styles.wikiPracticeBtn} onClick={() => setChooser(true)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
                </svg>{' '}
                Export to Anki…
              </button>
              {chooser ? <AnkiExportDialog localize={inLocale} onClose={() => setChooser(false)} /> : null}
              {recentSlots.length > 0 ? (
                <div className={styles.continueBlock}>
                  <p className={styles.sectionLabel}>Continue</p>
                  <ul className={styles.list}>
                    {recentSlots.map((slot) => {
                      const modeLabel =
                        PRACTICE_MODES.find((m) => m.id === slot.mode)?.label || slot.mode;
                      const left = slotRemaining(slot);
                      return (
                        <li key={slot.key}>
                          <button
                            type="button"
                            className={styles.deckRow}
                            onClick={() => resumeSlot(slot)}>
                            <span className={styles.rowTitle}>{slot.title || 'deck'}</span>
                            <span className={styles.rowDate}>
                              {modeLabel}
                              {left > 0 ? ` · ${left} left` : ' · done'}
                              {slot.updatedAt ? ` · ${formatSlotAge(slot.updatedAt)}` : ''}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
              <p className={styles.sectionLabel}>Decks</p>
              <ul className={styles.list}>
                {DECKS.map((d) => {
                  const active = slots.filter((s) => s.deckId === d.id);
                  return (
                    <li key={d.id}>
                      <button type="button" className={styles.deckRow} onClick={() => openDeck(d.id)}>
                        <span className={styles.rowTitle}>{deckTitle(d, locale)}</span>
                        <span className={styles.rowDate}>
                          {d.cards.length} cards · {Object.keys(d.categories || {}).length} topics
                          {active.length
                            ? ` · ${active.length} saved`
                            : ''}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )
        ) : visible.length === 0 ? (
          <p className={styles.empty}>No matching terms.</p>
        ) : (
          <ul className={styles.list}>
            {visible.map((card) => {
              const shown = localizeCard(card, locale);
              const alt = altTerm(card, locale);
              const isOpen = openId === card.id;
              return (
                <li key={card.id}>
                  <button
                    type="button"
                    className={styles.termRow}
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : card.id)}>
                    <span className={styles.rowTitle}>
                      <PinyinTerm text={shown.term} />
                    </span>
                    <span className={styles.rowDate}>
                      <PinyinTerm text={alt} />
                      {!deck ? ` · ${categoryLabel(card.category, locale)}` : ''}
                    </span>
                  </button>
                  {isOpen ? <CardDetail card={card} locale={locale} onNavigate={onNavigate} /> : null}
                </li>
              );
            })}
          </ul>
        )}
        {showTerms && terms.length > TERM_LIMIT ? (
          <p className={styles.empty}>
            Showing {TERM_LIMIT} of {terms.length}. Search or pick a topic to narrow; practice uses all {terms.length}.
          </p>
        ) : null}
      </div>
    </div>
  );
}
