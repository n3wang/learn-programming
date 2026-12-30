import React, {useEffect, useRef, useState} from 'react';
import Head from '@docusaurus/Head';
import {GameLogo} from './GamePicker';
import Sprite from './Sprite';
import {createPartySocket} from '@site/src/api/partyClient';
import {REACTIONS, isValidAvatar, randomAvatar} from '@site/src/components/BetsAndWagers/logic';
import {Avatar, AvatarPicker, ConnectionBadge, Countdown, readJson, writeJson} from '@site/src/components/BetsAndWagers/ui';
import {LangSwitch, useLang} from '@site/src/components/BetsAndWagers/strings';
import {generateName, isGeneratedName} from '@site/src/components/BetsAndWagers/names';
import {CLASS_ROSTERS} from '@site/src/data/classRosters';
import {L, st} from './strings';
import RulesSheet from './RulesSheet';
import {playSfx, playSfxBurst, usePartySfx, usePhoneCues} from './sfx';
import useBlockSwipeBack from './useBlockSwipeBack';
import {usePartyOfflineShell, usePreloadImages} from './preload';
import styles from './party.module.css';

function classRoster(id) {
  return id && CLASS_ROSTERS[id] ? CLASS_ROSTERS[id] : null;
}

/** Class roster picks — every base name stays selectable; duplicates become "Name 2". */
function openClassNames(roster) {
  return roster ? [...roster.names] : [];
}

/** Map "Nelson 2" back to roster base "Nelson" for the select value. */
function rosterSelectValue(roster, name) {
  if (!roster || !name) return '';
  if (roster.names.includes(name)) return name;
  const m = String(name).match(/^(.*) (\d+)$/);
  if (m && roster.names.includes(m[1])) return m[1];
  return roster.names[0] || '';
}

/**
 * A phone in a /party game. Same join flow as Bets & Wagers (room code,
 * generated name with the dice, avatar grid) so every game feels the same;
 * once seated it shows the game's PhoneView with whatever the host sent.
 */

const SEAT_KEY = 'party-seat-v1';
const NAME_KEY = 'bw-name-v1';
const AVATAR_KEY = 'bw-avatar-v1';
const NAME_MAX = 16;
/**
 * Offline-first moves: every tap goes into an outbox (kept in sessionStorage,
 * so a reload or a dead socket loses nothing) and is re-sent until the host
 * acknowledges its `cid`. The host drops repeats, so re-sending is safe.
 */
const OUTBOX_KEY = 'party-outbox-v1';
const OUTBOX_RETRY_MS = 3000;
// Long enough for a phone to sit out a dead patch of Wi-Fi; games reject moves that went stale (e.g. Sultan's round tag).
const OUTBOX_TTL_MS = 15 * 60 * 1000;
/** The last screen the host sent, so a reload (or a page the phone evicted) shows it at once, even offline. */
const SCREEN_KEY = 'party-screen-v1';
const SCREEN_TTL_MS = 30 * 60 * 1000;

function readScreen(seat) {
  if (!seat) return null;
  try {
    const box = JSON.parse(window.sessionStorage.getItem(SCREEN_KEY) || 'null');
    if (!box || box.code !== seat.code || box.playerId !== seat.playerId || Date.now() - box.at > SCREEN_TTL_MS) return null;
    return box;
  } catch {
    return null;
  }
}

function writeScreen(seat, env, at) {
  try {
    if (!seat || !env) window.sessionStorage.removeItem(SCREEN_KEY);
    else window.sessionStorage.setItem(SCREEN_KEY, JSON.stringify({code: seat.code, playerId: seat.playerId, env, at}));
  } catch {
    // blocked or full storage: the screen just isn't kept
  }
}

function newCid() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

function readOutbox(seat) {
  if (!seat) return [];
  try {
    const box = JSON.parse(window.sessionStorage.getItem(OUTBOX_KEY) || 'null');
    if (!box || box.code !== seat.code || box.playerId !== seat.playerId) return [];
    return (box.items || []).filter((it) => it && it.cid && Date.now() - it.at < OUTBOX_TTL_MS);
  } catch {
    return [];
  }
}

function writeOutbox(seat, items) {
  try {
    if (!seat || !items.length) window.sessionStorage.removeItem(OUTBOX_KEY);
    else window.sessionStorage.setItem(OUTBOX_KEY, JSON.stringify({code: seat.code, playerId: seat.playerId, items}));
  } catch {
    // blocked storage
  }
}

/** Same as the relay's kick rule: equal, or one letter added, removed or changed. */
function nearName(a, b) {
  if (a === b) return true;
  const [x, y] = a.length <= b.length ? [a, b] : [b, a];
  if (y.length - x.length > 1) return false;
  let i = 0;
  while (i < x.length && x[i] === y[i]) i += 1;
  return x.length === y.length ? x.slice(i + 1) === y.slice(i + 1) : x.slice(i) === y.slice(i + 1);
}
const SEAT_ERRORS = {
  'room-not-found': 'errRoomNotFound',
  'room-full': 'errRoomFull',
  'name-taken': 'errNameTaken',
};

function query(key) {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get(key) || '';
}

function readSeat() {
  try {
    const own = JSON.parse(window.sessionStorage.getItem(SEAT_KEY) || 'null');
    if (own) return own;
  } catch {
    // blocked storage
  }
  return readJson(SEAT_KEY);
}

function writeSeat(seat) {
  try {
    if (seat) window.sessionStorage.setItem(SEAT_KEY, JSON.stringify(seat));
    else window.sessionStorage.removeItem(SEAT_KEY);
  } catch {
    // blocked storage
  }
  writeJson(SEAT_KEY, seat);
}

/** Open the phone page for the game a room is really playing. */
function goToGame(code, game) {
  const params = new URLSearchParams(window.location.search);
  params.set('room', code);
  if (game && game !== 'wagers') params.set('game', game);
  else params.delete('game');
  window.location.replace(`${window.location.pathname}?${params.toString()}`);
}

export default function PlayerShell({mod}) {
  usePartySfx(mod.sfxFiles);
  const gameId = mod.id;
  const queryRoom = query('room').trim().toUpperCase().slice(0, 4);
  const saved = useRef(undefined);
  if (saved.current === undefined) saved.current = readSeat();
  const initialSeat =
    saved.current && saved.current.game === gameId && (!queryRoom || queryRoom === saved.current.code) ? saved.current : null;

  const seatRef = useRef(initialSeat);
  const socketRef = useRef(null);
  const outboxRef = useRef(null);
  if (outboxRef.current === null) outboxRef.current = typeof window === 'undefined' ? [] : readOutbox(initialSeat);
  const [, setOutboxVer] = useState(0);
  const [seat, setSeat] = useState(initialSeat);
  // Seat held → block edge-swipe / browser back (students hit this a lot).
  useBlockSwipeBack(Boolean(seat));
  const [lang, setLang] = useLang();
  const [status, setStatus] = useState('connecting');
  const [base, setBase] = useState('');
  const screenRef = useRef(undefined);
  if (screenRef.current === undefined) screenRef.current = typeof window === 'undefined' ? null : readScreen(initialSeat);
  const [env, setEnv] = useState(() => (screenRef.current ? screenRef.current.env : null));
  const [receivedAt, setReceivedAt] = useState(() => (screenRef.current ? screenRef.current.at : 0));
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [joining, setJoining] = useState(false);
  const [roomInfo, setRoomInfo] = useState(null);
  const [pickingAvatar, setPickingAvatar] = useState(false);
  /** null = follow server name; '' = player cleared the field (must not fall back to you.name). */
  const [lobbyName, setLobbyName] = useState(null);
  const [showRules, setShowRules] = useState(false);
  /** A tap went out and the host hasn't answered yet: block double taps. */
  const [sending, setSending] = useState(false);
  const sendingTimerRef = useRef(null);
  const [, setTick] = useState(0);
  const [form, setForm] = useState({
    code: queryRoom || saved.current?.code || '',
    name: saved.current?.name || readJson(NAME_KEY) || generateName('en'),
    avatar: [saved.current?.avatar, readJson(AVATAR_KEY)].find(isValidAvatar) || randomAvatar(),
  });

  function rememberSeat(next) {
    seatRef.current = next;
    setSeat(next);
    writeSeat(next);
  }

  function setOutbox(items) {
    outboxRef.current = items;
    writeOutbox(seatRef.current, items);
    setOutboxVer((n) => n + 1);
  }

  function dropSeat(message) {
    rememberSeat(null);
    setOutbox([]);
    setEnv(null);
    writeScreen(null);
    setJoining(false);
    setError(message);
  }

  function rawSend(msg) {
    return Boolean(socketRef.current && socketRef.current.send(msg));
  }

  /** Send every queued move the host hasn't acknowledged (or only the stale ones). */
  function flushOutbox(onlyStale = false) {
    const now = Date.now();
    const live = outboxRef.current.filter((it) => now - it.at < OUTBOX_TTL_MS);
    if (live.length !== outboxRef.current.length) setOutbox(live);
    for (const it of live) {
      if (onlyStale && now - (it.sentAt || 0) < OUTBOX_RETRY_MS) continue;
      // Every relay version forwards `bet` frames (the deployed one doesn't know `input`).
      if (rawSend({type: 'bet', input: it.msg})) it.sentAt = now;
    }
  }

  /**
   * A game action. It is queued first, so a dead connection never loses it.
   * Moves the game can show at once (`mod.localFirst(msg)`) skip the
   * "Sending…" veil: the phone keeps going while the host catches up.
   */
  function sendInput(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.action !== '__here') playSfx('place');
    const item = {cid: newCid(), msg: {...msg}, at: Date.now(), sentAt: 0};
    item.msg.cid = item.cid;
    setOutbox([...outboxRef.current, item]);
    flushOutbox(true);
    // Practice / quiz answers are rapid and async, and local-first moves show at once: no Sending veil.
    const quiet = msg.action === '__here' || msg.action === 'practice' || msg.action === 'quiz' || Boolean(mod.localFirst && mod.localFirst(msg));
    if (!quiet) {
      setSending(true);
      window.clearTimeout(sendingTimerRef.current);
      // A move the host ignores gets no reply; let the phone go again soon anyway.
      sendingTimerRef.current = window.setTimeout(() => setSending(false), 2500);
    }
    setTick((n) => n + 1);
  }

  function handleMessage(msg) {
    switch (msg.type) {
      case 'joined': {
        numberedTriesRef.current = 0;
        playSfx('pop');
        const prevPlayerId = seatRef.current && seatRef.current.playerId;
        rememberSeat({code: msg.code, playerId: msg.playerId, name: msg.name, avatar: isValidAvatar(msg.avatar) ? msg.avatar : seatRef.current?.avatar, game: gameId});
        writeJson(NAME_KEY, msg.name);
        // Host may uniquify ("Alice" → "Alice 2"); keep the lobby field in sync.
        setLobbyName(msg.name);
        setError(null);
        setJoining(false);
        setNotice(msg.hostConnected ? null : 'hostAway');
        // A fresh seat id means the queued moves belonged to an old seat: drop them.
        if (prevPlayerId && prevPlayerId !== msg.playerId) setOutbox([]);
        else if (outboxRef.current.length) {
          setOutbox(outboxRef.current);
          flushOutbox(false);
        }
        break;
      }
      case 'room_info':
        setRoomInfo(msg);
        if (msg.found && (msg.settings?.game || 'wagers') !== gameId && msg.code === form.code.trim().toUpperCase()) {
          setNotice('wrongGame');
          goToGame(msg.code, msg.settings?.game);
        }
        break;
      case 'state': {
        if (msg.game && msg.game !== gameId) {
          goToGame(seatRef.current?.code, msg.game);
          return;
        }
        const current = seatRef.current;
        if (current && msg.you && msg.you.name !== current.name) {
          rememberSeat({...current, name: msg.you.name});
          if (msg.phase === 'lobby') setLobbyName(msg.you.name);
        }
        if (Array.isArray(msg.acks) && outboxRef.current.length) {
          const acked = new Set(msg.acks);
          const left = outboxRef.current.filter((it) => !acked.has(it.cid));
          if (left.length !== outboxRef.current.length) setOutbox(left);
        }
        setSending(false);
        setEnv(msg);
        setReceivedAt(Date.now());
        writeScreen(seatRef.current, msg, Date.now());
        break;
      }
      case 'host_left':
        setNotice('hostAway');
        break;
      case 'host_back':
        setNotice(null);
        break;
      case 'room_closed':
        dropSeat('errClosed');
        break;
      case 'seat_taken':
        dropSeat('errSeatTaken');
        break;
      case 'kicked':
        dropSeat('errKicked');
        break;
      case 'error':
        if (msg.message === 'name-taken' && retryNumbered()) {
          // A live player already has the name: join as "Name 2" instead.
        } else if (SEAT_ERRORS[msg.message]) {
          playSfx('invalid');
          dropSeat(SEAT_ERRORS[msg.message]);
        }
        break;
      default:
        break;
    }
  }

  const handlerRef = useRef(handleMessage);
  handlerRef.current = handleMessage;

  useEffect(() => {
    const socket = createPartySocket({
      onMessage: (msg) => handlerRef.current(msg),
      onOpen: () => {
        const current = seatRef.current;
        if (current) socket.send({type: 'join', code: current.code, name: current.name, playerId: current.playerId, avatar: current.avatar});
      },
      onStatus: (next, reached) => {
        setStatus(next);
        if (reached) setBase(reached);
      },
    });
    socketRef.current = socket;
    return () => socket.close();
  }, []);

  // Weak Wi-Fi: keep re-sending unacknowledged moves until the host has them.
  useEffect(() => {
    const timer = setInterval(() => {
      if (outboxRef.current.length && seatRef.current && seatRef.current.playerId) flushOutbox(true);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  /** "I'm here": tells the host to hand the seat back from the autopilot (at most every 3 s). */
  const hereAtRef = useRef(0);
  function sendHere() {
    const now = Date.now();
    if (now - hereAtRef.current < 3000) return;
    hereAtRef.current = now;
    sendInput({action: '__here'});
  }
  const sendHereRef = useRef(sendHere);
  sendHereRef.current = sendHere;

  // While the autopilot has (or is about to take) this seat, any touch or key counts as a sign of play.
  const autopilotMode = env && env.phase !== 'lobby' ? env.autopilot || null : null;
  useEffect(() => {
    if (!autopilotMode) return undefined;
    const onAny = () => sendHereRef.current();
    window.addEventListener('pointerdown', onAny, true);
    window.addEventListener('keydown', onAny, true);
    return () => {
      window.removeEventListener('pointerdown', onAny, true);
      window.removeEventListener('keydown', onAny, true);
    };
  }, [autopilotMode]);

  // Card art downloads in the background from the join screen on.
  usePreloadImages(mod.preload);
  usePartyOfflineShell();

  const formCode = form.code.trim().toUpperCase();
  useEffect(() => {
    if (seat || status !== 'open' || formCode.length !== 4) return undefined;
    const peek = () => socketRef.current.send({type: 'peek', code: formCode});
    peek();
    const timer = setInterval(peek, 5000);
    return () => clearInterval(timer);
  }, [seat, status, formCode]);

  const roomSettings = roomInfo && roomInfo.found && roomInfo.code === formCode ? roomInfo.settings || {} : null;
  const nameClass = roomSettings?.nameClass || env?.nameClass || null;
  const roster = classRoster(nameClass);
  const locked = Boolean(roomSettings?.lockedNames) && !roster;
  const takenNames = roomInfo && roomInfo.code === formCode ? roomInfo.takenNames || [] : [];
  const takenAvatars = roomInfo && roomInfo.code === formCode ? roomInfo.takenAvatars || [] : [];
  const joinClassNames = openClassNames(roster);
  const lobbyClassNames = openClassNames(roster);

  useEffect(() => {
    if (seat || !locked || isGeneratedName(form.name)) return;
    setForm((f) => ({...f, name: generateName(lang, takenNames)}));
  }, [seat, locked, lang]);

  useEffect(() => {
    if (seat || !roster) return;
    setForm((f) => {
      if (joinClassNames.includes(f.name)) return f;
      return {...f, name: joinClassNames[0] || roster.names[0] || ''};
    });
  }, [seat, nameClass, takenNames.join('|')]);

  useEffect(() => {
    if (!env || !env.endsIn) return undefined;
    const timer = setInterval(() => setTick((n) => n + 1), 500);
    return () => clearInterval(timer);
  }, [env]);

  // Game sounds for this player (your character's turn, dice…), when the game sends its cues in the view.
  usePhoneCues(env?.data?.cues, env?.data?.cueSeq || 0, mod.cueSfx);

  // A short buzz when the phone's task changes, so heads come up from desks.
  const taskKey = env?.data?.task || env?.phase || '';
  const urgent = Boolean(env?.data?.urgent);
  const prevTaskRef = useRef('');
  const prevDataRef = useRef(null);
  useEffect(() => {
    if (!taskKey) return;
    // Games with `phoneSfx(view, prevView)` choose the one sound (and buzz) themselves, or none.
    if (mod.phoneSfx) {
      const sound = prevTaskRef.current && prevTaskRef.current !== taskKey ? mod.phoneSfx(env?.data || {}, prevDataRef.current || {}) : null;
      if (sound) {
        // 'buzz' is a silent nudge: the game's own cue already makes the sound.
        if (sound !== 'buzz') playSfx(sound);
        if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(sound === 'hint' || sound === 'buzz' || urgent ? [90, 60, 90] : 40);
      }
      prevTaskRef.current = taskKey;
      prevDataRef.current = env?.data || null;
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(urgent ? [90, 60, 90] : 40);
    }
    if (prevTaskRef.current && prevTaskRef.current !== taskKey) {
      if (env?.phase === 'end') playSfx('bonus');
      else if (/draft|discard|keep|cards|hand|roles|fake/.test(taskKey)) playSfxBurst('deal', 4, 75);
      else if (urgent) playSfx('hint');
      else playSfx('flip');
    }
    prevTaskRef.current = taskKey;
  }, [taskKey]);

  function join(event) {
    event.preventDefault();
    const name = Array.from(form.name.trim()).slice(0, NAME_MAX).join('');
    if (formCode.length !== 4) return setError('errCode');
    if (!name) return setError('errName');
    setError(null);
    seatRef.current = {code: formCode, name, playerId: null, avatar: form.avatar, game: gameId};
    writeJson(AVATAR_KEY, form.avatar);
    if (rawSend({type: 'join', code: formCode, name, avatar: form.avatar})) setJoining(true);
    else setError('errStillConnecting');
    return undefined;
  }

  /**
   * Two students may pick the same name (e.g. from a class list). When the
   * relay refuses a name that a player in the room has right now, retry as
   * "Name 2", "Name 3", … Names refused for another reason (a kicked
   * player's) are not retried.
   */
  const numberedTriesRef = useRef(0);
  function retryNumbered() {
    const current = seatRef.current;
    const live = roomInfo && current && roomInfo.code === current.code ? (roomInfo.takenNames || []).map((n) => String(n).toLowerCase()) : [];
    const base = current ? String(current.name).replace(/ \d+$/, '') : '';
    // Retry when the name is known to be live in the room, or when this phone already holds a seat (a rename: never a kicked player).
    // Never for a name within one letter of a kicked player's (the relay keeps those out on purpose).
    const kicked = roomInfo && current && roomInfo.code === current.code ? (roomInfo.blockedNames || []).map((n) => String(n).toLowerCase()) : [];
    const fair = !kicked.some((k) => nearName(k, base.toLowerCase())) || live.includes(String(current.name).toLowerCase());
    if (!current || !base || !fair || numberedTriesRef.current >= 20) return false;
    numberedTriesRef.current += 1;
    // Already "Name 2" and refused again: go on to 3, and so on.
    const had = String(current.name).match(/ (\d+)$/);
    let n = had ? Number(had[1]) + 1 : 2;
    let next = `${base} ${n}`;
    while (live.includes(next.toLowerCase())) next = `${base} ${(n += 1)}`;
    // Keep it within the name limit by trimming the base, never the number.
    const suffix = next.slice(base.length);
    next = Array.from(base).slice(0, NAME_MAX - suffix.length).join('') + suffix;
    seatRef.current = {...current, name: next};
    rawSend({type: 'join', code: current.code, name: next, playerId: current.playerId, avatar: current.avatar});
    return true;
  }

  function rejoinWith(patch) {
    const current = seatRef.current;
    if (!current) return;
    const next = {...current, ...patch};
    if (next.name) {
      next.name = Array.from(String(next.name).trim()).slice(0, NAME_MAX).join('');
      if (!next.name) return;
      writeJson(NAME_KEY, next.name);
    }
    seatRef.current = next;
    if (patch.avatar) writeJson(AVATAR_KEY, patch.avatar);
    rawSend({type: 'join', code: next.code, name: next.name, playerId: next.playerId, avatar: next.avatar});
  }

  function leave() {
    if (!window.confirm(st(lang, 'leaveConfirm'))) return;
    rawSend({type: 'leave'});
    dropSeat(null);
  }

  useEffect(() => {
    if (env?.phase === 'lobby' && env.you?.name) {
      // First lobby paint only — do not wipe an in-progress edit on every state tick.
      setLobbyName((prev) => (prev == null ? env.you.name : prev));
      return;
    }
    if (env?.phase !== 'lobby') setLobbyName(null);
  }, [env?.phase, env?.you?.name]);

  const msLeft = env ? env.endsIn - (Date.now() - receivedAt) : 0;
  const offline = Boolean(seat) && status !== 'open';
  const {PhoneView, YouBar} = mod;
  /** Moves still in the outbox: games draw them on top of the last host view. */
  const pendingMoves = outboxRef.current.map((it) => it.msg).filter((m) => m.action !== '__here');
  // Use != null so clearing the field to '' does not snap back to you.name.
  const lobbyDraft = lobbyName != null ? lobbyName : env?.you?.name || '';
  const canSaveLobbyName = Boolean(lobbyDraft.trim()) && lobbyDraft.trim() !== (env?.you?.name || '');

  return (
    <div
      className={`${styles.shell} ${styles.phone} ${mod.themeClass || ''}`}
      data-night={Boolean(mod.night && env && env.phase !== 'lobby' && env.data && mod.night(env.data))}
      data-urgent={Boolean(urgent && env && env.phase !== 'lobby')}
      data-waiting={Boolean(seat && env && env.phase !== 'lobby' && !urgent)}
      lang={lang === 'zh' ? 'zh-Hans' : lang === 'es' ? 'es' : 'en'}>
      <Head>
        <title>{L(mod.title, lang)}</title>
      </Head>
      <header className={`${styles.phoneHeader} ${styles.phoneHeaderSlim}`}>
        <span className={styles.headerRight}>
          <ConnectionBadge status={status} base={base} lang={lang} compact />
          {seat && (
            <button type="button" className={styles.headerExit} onClick={leave}>
              {st(lang, 'headerExit')}
            </button>
          )}
          {mod.howTo && (
            <button type="button" className={styles.helpButton} aria-pressed={showRules} onClick={() => setShowRules(!showRules)} aria-label={st(lang, 'howToPlay')}>
              ?
            </button>
          )}
          <LangSwitch lang={lang} setLang={setLang} />
        </span>
      </header>

      {showRules && (
        <div className={styles.phoneRulesOverlay} onClick={() => setShowRules(false)} role="presentation">
          <div
            className={styles.phoneRulesCard}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={st(lang, 'howToPlay')}>
            <div className={styles.overlayHead}>
              <b>{st(lang, 'howToPlay')}</b>
              <button type="button" className="button button--sm button--secondary" onClick={() => setShowRules(false)}>
                ✕ {st(lang, 'close')}
              </button>
            </div>
            <RulesSheet mod={mod} lang={lang} settings={env?.settings} view={env?.data} compact />
          </div>
        </div>
      )}

      {error && <p className={styles.error}>{st(lang, error, {n: 64})}</p>}
      {offline && <p className={styles.notice}>{st(lang, env && env.phase !== 'lobby' && env.data ? 'offlinePlay' : 'reconnectingSaved')}</p>}
      {notice && !offline && <p className={styles.notice}>{st(lang, notice)}</p>}

      {!seat && (
        <form className={styles.joinForm} onSubmit={join}>
          <label>
            {st(lang, 'roomCode')}
            <input
              className={styles.codeInput}
              value={form.code}
              maxLength={4}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              placeholder="ABCD"
              onChange={(e) => setForm({...form, code: e.target.value.toUpperCase().replace(/[^A-Z]/g, '')})}
            />
          </label>
          <label>
            {st(lang, roster ? 'pickClassName' : 'nickname')}
            {roster ? (
              <>
                <select
                  className={styles.nameSelect}
                  value={rosterSelectValue(roster, form.name)}
                  disabled={!joinClassNames.length}
                  onChange={(e) => setForm({...form, name: e.target.value})}>
                  {joinClassNames.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </>
            ) : (
              <span className={styles.nameRow}>
                <input
                  value={form.name}
                  readOnly={locked}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(e) => setForm({...form, name: Array.from(e.target.value).slice(0, NAME_MAX).join('')})}
                />
                <button type="button" className={styles.diceButton} onClick={() => { playSfx('dice'); setForm({...form, name: generateName(lang, takenNames)}); }} aria-label={st(lang, 'newName')}>
                  <Sprite path="clocktower/role-gambler.webp" emoji="" label="" tint="#ffe566" shape="icon" size="30px" />
                </button>
              </span>
            )}
            {locked && <span className={styles.hint}>{st(lang, 'namesLockedNote')}</span>}
          </label>
          <div className={styles.avatarField}>
            <span>{st(lang, 'chooseAvatar')}</span>
            <AvatarPicker value={form.avatar} taken={takenAvatars} onChange={(avatar) => setForm({...form, avatar})} lang={lang} />
          </div>
          <button type="submit" className="button button--lg button--block" disabled={status !== 'open' || joining || (Boolean(roster) && !roster.names.length)}>
            {st(lang, status !== 'open' ? 'connectingButton' : joining ? 'joining' : 'joinParty')}
          </button>
        </form>
      )}

      {seat && !env && <p className={styles.waiting}>{st(lang, 'joiningRoom', {code: seat.code})}</p>}

      {seat && env && (
        <>
          {YouBar && env.phase !== 'lobby' && env.data ? (
            <YouBar env={env} view={env.data} lang={lang} msLeft={msLeft} />
          ) : (
            <div className={styles.youBar} style={{borderLeftColor: env.you?.color}}>
              <Avatar avatar={env.you?.avatar} color={env.you?.color} size="md" />
              <span>{env.you?.name}</span>
              {env.you?.seat > 0 && env.phase !== 'lobby' && (
                <span className={styles.seatBadge}>{env.data?.letter || st(lang, 'seat', {n: env.you.seat})}</span>
              )}
              {msLeft > 0 && (
                <span className={styles.youTimer}>
                  <Countdown msLeft={msLeft} lang={lang} />
                </span>
              )}
            </div>
          )}

          <div className={styles.phoneBody} data-urgent={urgent && env.phase !== 'lobby'} data-sending={sending}>
            {sending && <div className={styles.sendingVeil}>{st(lang, 'sending')}</div>}
            {env.phase === 'lobby' && (
              <div className={styles.waiting}>
                <p className={styles.lobbyGame}>
                  <GameLogo game={mod} size={40} /> <b>{L(mod.title, lang)}</b>
                </p>
                <p>{st(lang, 'youreIn')}</p>
                <p className={styles.muted}>{st(lang, 'waitingStart', {n: env.playerCount})}</p>
                {env.nameClass && classRoster(env.nameClass) ? (
                  <div className={styles.lobbyNameEdit}>
                    <label className={styles.lobbyNameLabel}>
                      {st(lang, 'pickClassName')}
                      <select
                        className={styles.nameSelect}
                        value={rosterSelectValue(classRoster(env.nameClass), lobbyDraft || env.you?.name)}
                        onChange={(e) => setLobbyName(e.target.value)}>
                        {lobbyClassNames.map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      className="button button--secondary"
                      disabled={!canSaveLobbyName}
                      onClick={() => rejoinWith({name: lobbyDraft.trim()})}>
                      {st(lang, 'saveName')}
                    </button>
                  </div>
                ) : env.lockedNames ? (
                  <button type="button" className="button button--secondary" onClick={() => rejoinWith({name: generateName(lang, [seatRef.current?.name])})}>
                    {st(lang, 'newName')}
                  </button>
                ) : (
                  <div className={styles.lobbyNameEdit}>
                    <label className={styles.lobbyNameLabel}>
                      {st(lang, 'nickname')}
                      <span className={styles.nameRow}>
                        <input
                          value={lobbyDraft}
                          autoComplete="off"
                          spellCheck={false}
                          maxLength={NAME_MAX}
                          onChange={(e) => setLobbyName(Array.from(e.target.value).slice(0, NAME_MAX).join(''))}
                        />
                        <button
                          type="button"
                          className={styles.diceButton}
                          onClick={() => {
                            playSfx('dice');
                            setLobbyName(generateName(lang, [env.you?.name, seatRef.current?.name].filter(Boolean)));
                          }}
                          aria-label={st(lang, 'newName')}>
                          <Sprite path="clocktower/role-gambler.webp" emoji="" label="" tint="#ffe566" shape="icon" size="30px" />
                        </button>
                      </span>
                    </label>
                    <button
                      type="button"
                      className="button button--secondary"
                      disabled={!canSaveLobbyName}
                      onClick={() => rejoinWith({name: lobbyDraft.trim()})}>
                      {st(lang, 'saveName')}
                    </button>
                  </div>
                )}
                {pickingAvatar ? (
                  <div className={styles.avatarField}>
                    <AvatarPicker
                      value={env.you?.avatar}
                      onChange={(avatar) => rejoinWith({avatar})}
                      lang={lang}
                    />
                    <button type="button" className="button button--secondary button--block" onClick={() => setPickingAvatar(false)}>
                      {st(lang, 'done')}
                    </button>
                  </div>
                ) : (
                  <button type="button" className="button button--secondary" onClick={() => setPickingAvatar(true)}>
                    {st(lang, 'changeAvatar')}
                  </button>
                )}
                {mod.howTo && (
                  <div className={styles.card} style={{textAlign: 'left', width: '100%'}}>
                    <b>{st(lang, 'howToPlay')}</b>
                    <RulesSheet mod={{howTo: mod.howTo, howFilm: mod.howFilm}} lang={lang} settings={env?.settings} compact />
                  </div>
                )}
              </div>
            )}
            {env.phase !== 'lobby' && env.audience && <p className={styles.waiting}>{L(mod.audienceText || {en: 'This game is full. Watch the big screen!', zh: '这局已满员，看大屏幕吧！'}, lang)}</p>}
            {env.phase !== 'lobby' && env.data && env.autopilot && (
              <div className={styles.autopilotBar} data-mode={env.autopilot}>
                <span>{st(lang, env.autopilot === 'on' ? 'autopilotOn' : 'autopilotSoon')}</span>
                <button type="button" className="button button--sm button--primary" onClick={sendHere}>
                  {st(lang, 'autopilotHere')}
                </button>
              </div>
            )}
            {env.phase !== 'lobby' && env.data && pendingMoves.length > 0 && (
              <p className={styles.syncBadge}>{st(lang, 'syncing', {n: pendingMoves.length})}</p>
            )}
            {env.phase !== 'lobby' && env.data && <PhoneView view={env.data} envelope={env} lang={lang} send={sendInput} pending={pendingMoves} msLeft={msLeft} />}
          </div>

          <div className={styles.phoneDock}>
            {REACTIONS.map((r) => (
              <button key={r.key} type="button" className={styles.reactButton} onClick={() => { playSfx('pop'); rawSend({type: 'react', emoji: r.key}); }}>
                {r.emoji}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
