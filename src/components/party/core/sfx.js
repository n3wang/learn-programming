import {useEffect, useRef} from 'react';

/**
 * Party / quiz sound effects. Each file is loaded once per tab and replayed
 * from a small pool so a burst of taps does not refetch the mp3.
 */

const POOL = 3;

const SRC = {
  tap: '/audio/tiles/tile_select_01.wav',
  place: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Piece Impact - 1.mp3',
  place2: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Piece Impact - 2.mp3',
  move: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Piece Move - 1.mp3',
  deal: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Deck Deal - 1.mp3',
  deal2: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Deck Deal - 2.mp3',
  shuffle: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Deck Shuffle - 1.mp3',
  shuffle2: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Deck Shuffle - 2.mp3',
  dice: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Dice Roll - 1.mp3',
  pickup: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Dice Pickup - 1.mp3',
  flip: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Paper Flip - 1.mp3',
  move2: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Piece Move - 2.mp3',
  pickup2: '/audio/decks/JDSherbert - Tabletop Games SFX Pack - Dice Pickup - 2.mp3',
  pop: '/audio/pops/bubble_pop_01.wav',
  squish: '/audio/pops/jelly_squish_01.wav',
  boing: '/audio/pops/boing_01.wav',
  invalid: '/audio/tiles/swap_invalid_01.wav',
  win: '/audio/game_flow/level_complete_01.wav',
  lose: '/audio/game_flow/level_fail_01.wav',
  start: '/audio/game_flow/level_start_01.wav',
  tick: '/audio/game_flow/timer_tick_01.wav',
  bonus: '/audio/rewards/bonus_01.wav',
  hint: '/audio/game_flow/hint_01.wav',
};

const ALIAS = {
  place: ['place', 'place2'],
  deal: ['deal', 'deal2'],
  shuffle: ['shuffle', 'shuffle2'],
  move: ['move', 'move2'],
  // "Your move" call (math time…): a long rotation with no bell in it. Feedback sounds (build, coins, taps) stay fixed.
  nudge: ['flip', 'boing', 'deal2', 'squish', 'pickup', 'shuffle2', 'pickup2', 'deal'],
};

/** url → HTMLAudioElement[] */
const nodes = new Map();
const pick = new Map();
let unlocked = false;
let primed = false;

function href(path) {
  return encodeURI(path);
}

function makeNode(url) {
  const audio = new Audio(href(url));
  audio.preload = 'auto';
  audio.setAttribute('playsinline', '');
  return audio;
}

function poolFor(url) {
  let list = nodes.get(url);
  if (!list) {
    list = [makeNode(url)];
    nodes.set(url, list);
  }
  return list;
}

function acquire(url) {
  const list = poolFor(url);
  let audio = list.find((node) => node.paused || node.ended);
  if (!audio && list.length < POOL) {
    audio = makeNode(url);
    list.push(audio);
  }
  if (!audio) audio = list[0];
  return audio;
}

// ------------------------------------------------------------------ a game's own clips
//
// Files given by path (`mod.sfxFiles`) are decoded into memory up front, so
// they start at once: phones often ignore `preload` on <audio>.

let audioCtx = null;
/** path → AudioBuffer */
const buffers = new Map();
/** path → load in progress */
const loading = new Map();

function audioContext() {
  if (audioCtx || typeof window === 'undefined') return audioCtx;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (Ctx) audioCtx = new Ctx();
  return audioCtx;
}

/** Browsers keep audio off until a tap, and phones may suspend it again after a lock or a call. */
function resumeAudio() {
  const ac = audioContext();
  if (ac && ac.state !== 'running') ac.resume().catch(() => {});
}

/** Download and decode these files now. A failed one is retried the next time it is needed. */
export function preloadFiles(paths) {
  const ac = audioContext();
  if (!ac) return;
  for (const path of paths || []) {
    if (buffers.has(path) || loading.has(path)) continue;
    const job = fetch(href(path))
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.arrayBuffer();
      })
      // Callback form: older Safari has no promise here.
      .then((data) => new Promise((ok, fail) => ac.decodeAudioData(data, ok, fail)))
      .then((buffer) => buffers.set(path, buffer))
      .catch(() => {})
      .finally(() => loading.delete(path));
    loading.set(path, job);
  }
}

/** Play a decoded clip. False when it is not ready, so the caller can use a plain <audio>. */
function playBuffer(path, volume) {
  const ac = audioContext();
  const buffer = buffers.get(path);
  if (!ac || !buffer || ac.state !== 'running') {
    if (ac) {
      resumeAudio();
      preloadFiles([path]);
    }
    return false;
  }
  const source = ac.createBufferSource();
  const gain = ac.createGain();
  gain.gain.value = volume;
  source.buffer = buffer;
  source.connect(gain).connect(ac.destination);
  source.start();
  return true;
}

/** Warm the catalog in the background. Safe to call more than once. */
export function preloadSfx() {
  if (typeof window === 'undefined' || primed) return;
  primed = true;
  Object.values(SRC).forEach((url) => {
    const audio = poolFor(url)[0];
    try {
      audio.load();
    } catch {
      // private mode
    }
  });
}

/**
 * iOS only starts download/play after a user gesture. Mute-play-rewind the
 * pool so later play() calls are allowed.
 */
export function unlockSfx() {
  if (typeof window === 'undefined' || unlocked) return;
  unlocked = true;
  preloadSfx();
  nodes.forEach((list) => {
    list.forEach((audio) => {
      audio.muted = true;
      const go = audio.play();
      if (go && typeof go.then === 'function') {
        go.then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
        }).catch(() => {
          audio.muted = false;
        });
      } else {
        audio.muted = false;
      }
    });
  });
}

/** Several deal/move hits in a row — a hand hitting the table. */
export function playSfxBurst(id, count = 3, gap = 85) {
  if (typeof window === 'undefined') return;
  const n = Math.max(1, Math.min(8, Number(count) || 1));
  for (let i = 0; i < n; i++) {
    window.setTimeout(() => playSfx(id, {volume: 0.72}), i * gap);
  }
}

/** Tabletop clip for a game voice cue (`round_start`, `draft`, `role_reveal`…). */
export function sfxForCue(id) {
  const key = String(id || '');
  if (/round_start|welcome|draw_start|dusk|day|^turn$/.test(key)) return 'start';
  if (/draft|role_reveal|nominate|draw|cards|reshuffle|fake_start|duo_swap|power_peek/.test(key)) return 'deal';
  if (/chaos|deadlock|shuffle/.test(key)) return 'shuffle';
  if (/vote_open|vote_start|^vote$/.test(key)) return 'tap';
  if (/vote_pass|law_liberal|claim_true|win_|everyone_right|reveal_truth/.test(key)) return 'win';
  if (/vote_fail|law_fascist|claim_false|nobody_right|slain|died|executed|player_out/.test(key)) return 'lose';
  if (/last_round|danger|overthrow|challenge|veto|ten_credits/.test(key)) return 'hint';
  if (/build_|audit|journalist|enacted|fake_start|keep/.test(key)) return 'flip';
  if (/crown|winner|bonus|round_end/.test(key)) return 'bonus';
  if (/destroyed|card_lost|caught_/.test(key)) return 'place';
  return null;
}

export function playCueSfx(id) {
  const sound = sfxForCue(id);
  if (!sound) return;
  if (sound === 'deal') playSfxBurst('deal', 4, 75);
  else if (sound === 'start') {
    playSfx('start');
    playSfxBurst('deal', 3, 80);
  } else playSfx(sound);
}

/** Play a named clip, or a file by its path (`/audio/…`). Overlapping taps reuse a free node or restart the oldest. */
export function playSfx(id, {volume = 0.85} = {}) {
  if (typeof window === 'undefined') return;
  const names = ALIAS[id] || [id];
  const n = (pick.get(id) || 0) % names.length;
  pick.set(id, n + 1);
  const file = String(names[n]).startsWith('/') ? names[n] : null;
  if (file && playBuffer(file, volume)) return;
  const url = SRC[names[n]] || file;
  if (!url) return;
  const audio = acquire(url);
  audio.volume = volume;
  audio.muted = false;
  try {
    audio.currentTime = 0;
  } catch {
    // not loaded yet
  }
  audio.play().catch(() => {});
}

/** Cached play for one-off URLs (host voice lines). */
export function playUrl(url, {onError} = {}) {
  if (typeof window === 'undefined' || !url) return Promise.resolve();
  const audio = acquire(url);
  audio.onerror = onError || null;
  try {
    audio.currentTime = 0;
  } catch {
    // not loaded yet
  }
  const go = audio.play();
  if (onError && go && typeof go.catch === 'function') go.catch(onError);
  return go || Promise.resolve();
}

const SFX_GAP_MS = 550;

/** Play one clip, or a list of them one after another. */
export function playSfxList(sounds) {
  [].concat(sounds || []).forEach((sound, i) => {
    if (i) window.setTimeout(() => playSfx(sound), i * SFX_GAP_MS);
    else playSfx(sound);
  });
}

/** After a reconnect or a locked screen, only this many of the missed cues are played. */
const CATCH_UP = 2;

/**
 * Phone: play the cues the host put in this player's view (`[{seq, id, vars}]`), each once.
 * `lastSeq` is the game's own cue count, since a view may leave cues out.
 */
export function usePhoneCues(cues, lastSeq, cueSfx) {
  const playedRef = useRef(null);
  useEffect(() => {
    if (!cues || !cueSfx) return;
    // The first view after joining or a reload: those cues are old news.
    if (playedRef.current === null) {
      playedRef.current = lastSeq;
      return;
    }
    // A fresh game starts its count again.
    if (lastSeq < playedRef.current) playedRef.current = 0;
    const fresh = cues.filter((c) => c.seq > playedRef.current).slice(-CATCH_UP);
    playedRef.current = lastSeq;
    fresh.forEach((c) => playSfxList(cueSfx(c.id, c.vars || {})));
  }, [Boolean(cues), lastSeq]);
}

/** Preload the catalog (and the game's own `files`) and unlock on the first tap anywhere on this page. */
export function usePartySfx(files) {
  useEffect(() => {
    if (!files || !files.length) return undefined;
    preloadFiles(files);
    const events = ['pointerdown', 'pointerup', 'touchend', 'keydown'];
    const onVisible = () => {
      if (document.visibilityState === 'visible') resumeAudio();
    };
    events.forEach((e) => window.addEventListener(e, resumeAudio, {capture: true, passive: true}));
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      events.forEach((e) => window.removeEventListener(e, resumeAudio, {capture: true}));
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [files]);
  useEffect(() => {
    preloadSfx();
    const unlock = () => unlockSfx();
    window.addEventListener('pointerdown', unlock, {capture: true, once: true});
    window.addEventListener('keydown', unlock, {capture: true, once: true});
    return () => {
      window.removeEventListener('pointerdown', unlock, {capture: true});
      window.removeEventListener('keydown', unlock, {capture: true});
    };
  }, []);
}
