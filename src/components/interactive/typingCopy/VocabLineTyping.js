import React, {useEffect, useMemo, useRef, useState} from 'react';
import Box from '@site/src/components/ui/Box';
import Button from '@site/src/components/ui/Button';
import Typography from '@site/src/components/ui/Typography';
import {CATEGORIES, DECKS, getCards} from '@site/src/data/cards';
import {shuffle, speak} from '../HskVocab';
import LineDiffPreview from './LineDiffPreview';

const CHINESE_DECKS = DECKS.filter(
  (deck) =>
    deck.category?.startsWith('chinese/') &&
    deck.cards.some((card) => card.translations?.['zh-Hans']?.term),
);
const DEFAULT_DECK = CHINESE_DECKS.find((deck) => deck.id === 'hsk-5a') || CHINESE_DECKS[0];

const selectStyle = {
  maxWidth: '100%',
  padding: '0.35rem 0.45rem',
  font: 'inherit',
  fontSize: '0.85rem',
  color: 'inherit',
  border: '1px solid var(--ifm-color-emphasis-400)',
  borderRadius: 6,
  background: 'var(--ifm-background-color)',
};

function deckLabel(deck) {
  return deck.translations?.['zh-Hans']?.title || deck.title;
}

function categoryLabel(category) {
  const entry = CATEGORIES[category];
  return entry?.translations?.['zh-Hans']?.label || entry?.label || category;
}

function spellings(term) {
  return [...new Set([
    term,
    term.replace(/[（）]/g, ''),
    term.replace(/（[^）]*）/g, ''),
  ])].filter(Boolean);
}

function toSentence(card) {
  const translation = card.translations?.['zh-Hans'];
  if (!translation?.term || !card.example) return null;
  const separator = card.example.indexOf(' — ');
  const sentence = (separator >= 0 ? card.example.slice(0, separator) : card.example).trim();
  const english = separator >= 0 ? card.example.slice(separator + 3).trim() : card.term;
  const answers = spellings(translation.term);
  if (!sentence || !answers.some((answer) => sentence.includes(answer))) return null;
  return {
    id: card.id,
    term: translation.term,
    sentence,
    english,
    meaning: card.term,
    definition: translation.definition || '',
    image: card.image || '',
  };
}

function VocabSession({sentences, onAdvance, onComplete}) {
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState('listen');
  const [buffer, setBuffer] = useState('');
  const [wrong, setWrong] = useState(false);
  const [hadMistake, setHadMistake] = useState(false);
  const [notice, setNotice] = useState('');
  const [done, setDone] = useState(false);
  const inputRef = useRef(null);
  const busy = useRef(false);
  const current = sentences[index];

  useEffect(() => {
    if (current && round === 'listen') speak(current.sentence);
  }, [current, index, round]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  useEffect(() => {
    inputRef.current?.focus();
  }, [index, round]);

  const advanceAttempt = () => {
    if (round === 'listen') {
      window.speechSynthesis?.cancel();
      setRound('recall');
      setBuffer('');
      setWrong(false);
      setNotice('第二遍：不看答案、没有音频，根据意思再输入一次。');
      return;
    }
    const clean = !hadMistake;
    const next = index + 1;
    onAdvance?.(clean ? 1 : 0, clean ? 0 : 1);
    if (next >= sentences.length) {
      setDone(true);
      window.speechSynthesis?.cancel();
      onComplete?.();
      return;
    }
    setIndex(next);
    setRound('listen');
    setBuffer('');
    setWrong(false);
    setHadMistake(false);
    setNotice('');
  };

  const submit = (value = buffer) => {
    if (busy.current || done || !current) return;
    busy.current = true;
    queueMicrotask(() => {
      busy.current = false;
    });
    if (value.trim() === current.sentence) {
      advanceAttempt();
      return;
    }
    if (!value.trim()) {
      setNotice('先输入整个中文句子。');
      return;
    }
    setWrong(true);
    setHadMistake(true);
    setNotice('还不对。对照差异修改，粘贴和拖入文字已禁用。');
  };

  const reveal = () => {
    setBuffer(current.sentence);
    setWrong(true);
    setHadMistake(true);
    setNotice(round === 'listen' ? '答案已显示。按 Enter 进入无音频第二遍。' : '答案已显示。按 Enter 进入下一句。');
    inputRef.current?.focus();
  };

  if (done) {
    return <Typography sx={{m: 0, fontWeight: 700}}>本组例句已完成。</Typography>;
  }
  if (!current) return null;

  return (
    <Box sx={{display: 'flex', gap: 1.5, alignItems: 'flex-start', width: '100%', minWidth: 0}}>
      <Box sx={{display: 'grid', gap: 1, flex: '1 1 320px', minWidth: 0}}>
        <Typography variant="body2" color="text.secondary" sx={{m: 0}}>
          句子 {index + 1} / {sentences.length} · {round === 'listen' ? '第一遍：听音输入' : '第二遍：无音频输入'}
        </Typography>
        <Box
          sx={{
            p: 2,
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'primary.main',
            backgroundColor: 'background.paper',
            maxWidth: 420,
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{display: 'block', mb: 0.5}}>
            输入包含这些生词的完整中文句子，不显示拼音
          </Typography>
          <Typography sx={{m: 0, fontSize: '1.8rem', fontWeight: 700}} lang="zh-CN">
            {current.term}
          </Typography>
          <Typography variant="body2" sx={{m: 0, mt: 0.75}}>
            {current.english}
          </Typography>
        </Box>
        {round === 'listen' ? (
          <Button size="small" variant="text" onClick={() => speak(current.sentence)}>
            重播句子音频
          </Button>
        ) : null}
        <Box sx={{position: 'relative', maxWidth: 420}}>
          <Typography variant="caption" color="text.secondary">
            Current sentence
          </Typography>
          <Box
            component="input"
            ref={inputRef}
            value={buffer}
            lang="zh-CN"
            onChange={(event) => {
              const value = event.target.value;
              setBuffer(value);
              setWrong(false);
              setNotice('');
              if (!event.nativeEvent.isComposing && value.trim() === current.sentence) submit(value);
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || event.keyCode === 229) return;
              if (event.key === 'Enter') {
                event.preventDefault();
                submit();
              } else if (event.key === 'Tab') {
                event.preventDefault();
                reveal();
              }
            }}
            onPaste={(event) => {
              event.preventDefault();
              setNotice('已阻止粘贴。请用中文输入法输入整个句子。');
            }}
            onDrop={(event) => {
              event.preventDefault();
              setNotice('已阻止拖入文字。请用中文输入法输入整个句子。');
            }}
            placeholder="输入完整中文句子…"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="输入完整中文句子"
            sx={{
              display: 'block',
              width: '100%',
              mt: 0.5,
              p: 1.25,
              fontSize: '1.25rem',
              fontFamily: 'inherit',
              borderRadius: 2,
              border: '2px solid',
              borderColor: 'primary.main',
              backgroundColor: 'background.paper',
              color: 'text.primary',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </Box>
        {wrong ? <LineDiffPreview expected={current.sentence} typed={buffer} byChar /> : null}
        <Typography variant="caption" color="text.secondary" sx={{m: 0}}>
          {notice || '完整句子打对后自动进入下一遍。Enter 检查；Tab 显示答案。禁止粘贴。'}
        </Typography>
        <Box sx={{display: 'flex', gap: 1}}>
          <Button size="small" variant="outlined" onClick={() => submit()}>
            检查句子
          </Button>
          <Button size="small" variant="text" onClick={reveal}>
            显示答案
          </Button>
        </Box>
      </Box>
      <Box
        sx={{
          width: 240,
          flex: '0 0 240px',
          display: 'grid',
          gap: 0.75,
          alignContent: 'start',
          justifyItems: 'center',
          textAlign: 'center',
        }}
      >
        {current.image ? (
          <img
            key={current.id}
            src={current.image}
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
            style={{width: '100%', height: 140, objectFit: 'contain', borderRadius: 8}}
          />
        ) : null}
        <Typography sx={{m: 0, fontSize: '1.5rem', fontWeight: 700}} lang="zh-CN">
          {current.term}
        </Typography>
        <Typography sx={{m: 0, fontWeight: 700}}>{current.meaning}</Typography>
        {current.definition ? (
          <Typography variant="body2" color="text.secondary" sx={{m: 0}} lang="zh-CN">
            {current.definition}
          </Typography>
        ) : null}
      </Box>
    </Box>
  );
}

export default function VocabLineTyping({goal = 10, onAdvance, onComplete, onTotal, onReset}) {
  const [deckId, setDeckId] = useState(DEFAULT_DECK?.id || '');
  const [scope, setScope] = useState(DEFAULT_DECK?.category || '');
  const [run, setRun] = useState(0);
  const deck = CHINESE_DECKS.find((item) => item.id === deckId) || DEFAULT_DECK;
  const categories = useMemo(
    () => deck ? Object.keys(CATEGORIES).filter((category) => category.startsWith(`${deck.category}/`)) : [],
    [deck],
  );
  const sentences = useMemo(() => {
    const rows = getCards(scope).map(toSentence).filter(Boolean);
    return shuffle(rows).slice(0, Math.min(goal, rows.length));
  }, [scope, goal, run]);

  useEffect(() => {
    onTotal?.(sentences.length);
  }, [sentences.length, onTotal]);

  const restart = () => {
    onReset?.();
    setRun((value) => value + 1);
  };

  if (!deck) return null;

  return (
    <Box sx={{display: 'grid', gap: 1.25, width: '100%', minWidth: 0}}>
      <Box sx={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1}}>
        <Typography variant="caption" color="text.secondary">词库</Typography>
        <Box
          component="select"
          value={deckId}
          style={selectStyle}
          onChange={(event) => {
            const nextDeck = CHINESE_DECKS.find((item) => item.id === event.target.value);
            restart();
            setDeckId(nextDeck.id);
            setScope(nextDeck.category);
          }}
          aria-label="选择生词词库"
        >
          {CHINESE_DECKS.map((item) => <option key={item.id} value={item.id}>{deckLabel(item)}</option>)}
        </Box>
        <Box
          component="select"
          value={scope}
          style={selectStyle}
          onChange={(event) => {
            restart();
            setScope(event.target.value);
          }}
          aria-label="选择生词范围"
        >
          <option value={deck.category}>整本词库</option>
          {categories.map((category) => <option key={category} value={category}>{categoryLabel(category)}</option>)}
        </Box>
        <Button size="small" variant="text" onClick={restart}>
          换一批句子
        </Button>
      </Box>
      {sentences.length ? (
        <VocabSession
          key={`${scope}:${run}`}
          sentences={sentences}
          onAdvance={onAdvance}
          onComplete={onComplete}
        />
      ) : (
        <Typography variant="body2" color="text.secondary" sx={{m: 0}}>
          这个分类还没有可用于打字的例句。
        </Typography>
      )}
    </Box>
  );
}
