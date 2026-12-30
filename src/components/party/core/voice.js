import {useEffect, useRef, useState} from 'react';
import {fillVars} from './partyCore';
import {playCueSfx, playSfxList, playUrl} from './sfx';
import {L} from './strings';

/**
 * Big-screen voice. A cue plays `static/audio/party/<game>/<id>.<lang>.mp3`
 * when that file exists; until then the browser's speech engine reads the
 * line (a placeholder voice). Subtitles only show while voice is on. Phones
 * never play voice, so no phone gives away a secret.
 */
const LANG_TAG = {zh: 'zh-CN', en: 'en-US'};

function speak(text, lang) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  const u = new window.SpeechSynthesisUtterance(text);
  u.lang = LANG_TAG[lang] || 'en-US';
  u.rate = 1;
  window.speechSynthesis.speak(u);
}

/**
 * `cueSfx(id, vars)` (optional, from the game): the sound for that cue (a clip name or an `/audio/…` path), a list of
 * them to play one after another, or null for none; replaces the default cue sounds.
 */
export function useVoice({gameId, lines, state, lang, enabled, cueSfx}) {
  const [subtitle, setSubtitle] = useState(null);
  const playedRef = useRef(null);
  const queueRef = useRef([]);
  const busyRef = useRef(false);
  const timerRef = useRef(null);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  function clearQueue() {
    queueRef.current = [];
    busyRef.current = false;
    window.clearTimeout(timerRef.current);
    setSubtitle(null);
  }

  function playNext() {
    if (!enabledRef.current) {
      clearQueue();
      return;
    }
    const item = queueRef.current.shift();
    if (!item) {
      busyRef.current = false;
      return;
    }
    busyRef.current = true;
    setSubtitle(item.text);
    window.clearTimeout(timerRef.current);
    // Long enough to read; the next line waits for this one.
    const readMs = 1400 + item.text.length * (lang === 'zh' ? 180 : 60);
    timerRef.current = window.setTimeout(() => {
      setSubtitle(null);
      playNext();
    }, readMs);
    const fallback = () => speak(item.text, lang);
    playUrl(`/audio/party/${gameId}/${item.id}.${lang}.mp3`, {onError: fallback});
  }

  const cues = (state && state.cues) || [];
  const lastSeq = cues.length ? cues[cues.length - 1].seq : 0;
  useEffect(() => {
    // The first render after a reload marks old cues as played.
    if (playedRef.current === null) {
      playedRef.current = lastSeq;
      return;
    }
    // "Play again" starts a new count without passing through 0.
    if (lastSeq < playedRef.current) playedRef.current = 0;
    for (const c of cues) {
      if (c.seq <= playedRef.current) continue;
      playedRef.current = c.seq;
      if (cueSfx) {
        playSfxList(cueSfx(c.id, c.vars || {}));
      } else playCueSfx(c.id);
      if (!enabledRef.current) continue;
      const line = lines && lines[c.id];
      if (!line) continue;
      queueRef.current.push({id: c.id, text: fillVars(L(line, lang), c.vars || {}, lang)});
    }
    // A fast game (or test mode) must not fall behind: keep only the newest lines.
    if (queueRef.current.length > 2) queueRef.current = queueRef.current.slice(-2);
    if (enabledRef.current && !busyRef.current) playNext();
  }, [lastSeq]);

  // A fresh game starts its cue count again.
  useEffect(() => {
    if (lastSeq === 0) playedRef.current = 0;
  }, [lastSeq]);

  // Voice off: drop the caption and any queued lines.
  useEffect(() => {
    if (!enabled) clearQueue();
  }, [enabled]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);
  return subtitle;
}
