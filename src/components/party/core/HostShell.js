import React, {useEffect, useRef, useState} from 'react';
import Head from '@docusaurus/Head';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import GamePicker from './GamePicker';
import {apiOverride, createPartySocket} from '@site/src/api/partyClient';
import {reactionEmoji} from '@site/src/components/BetsAndWagers/logic';
import {Avatar, ConnectionBadge, Countdown, readJson, writeJson} from '@site/src/components/BetsAndWagers/ui';
import {LangSwitch, useLang} from '@site/src/components/BetsAndWagers/strings';
import {rememberBlockedName} from '@site/src/components/BetsAndWagers/names';
import {
  MAX_SEATS,
  addBot,
  admittedName,
  isBotId,
  isTestMode,
  makeRng,
  newShellGame,
  numberSeats,
  seatPlayer,
  seatedIds,
} from './partyCore';
import {CLASS_ROSTERS} from '@site/src/data/classRosters';
import {useVoice} from './voice';
import {playSfx, usePartySfx} from './sfx';
import {usePartyOfflineShell, usePreloadImages} from './preload';
import RulesSheet from './RulesSheet';
import SettingHelp from './SettingHelp';
import {L, st} from './strings';
import styles from './party.module.css';

/**
 * The big screen for every /party game except Bets & Wagers. It is the
 * referee: the game module's rules run here, and each phone only ever gets
 * the view `mod.view` builds for its seat (the anti-cheat line).
 *
 * Module contract (see ../registry.js): setup, input, tick, view, bot,
 * optional hostInput, voiceLines, HostView, PhoneView, SettingsView, and
 * night(stateOrView) → true turns a game's theme dark (host and phones).
 */

const HOST_PREFS_KEY = 'party-host-prefs-v1';
const REACTION_SHOW_MS = 3600;
const BOT_STEP_MS = 1600;
/**
 * Autopilot: an idle seat is taken over by its bot in the last 10 s of its
 * clock (warned 5 s before) and stays bot-played — every later move, a short
 * beat after each new clock starts — until that phone shows any sign of play.
 */
const AUTOPILOT_MS = 10000;
const AUTOPILOT_GRACE_MS = 2000;
const AUTOPILOT_WARN_MS = 15000;
/** "Idle" = nothing from this phone since its clock started, nor in the last 20 s. */
const AUTOPILOT_QUIET_MS = 20000;
/** Input ids remembered per seat, so a phone's re-sent move runs once. */
const ACK_KEEP = 40;

/** Autopilot runs for games that opt in (`mod.autopilot`) unless the host turned it off. */
const autopilotEnabled = (mod, g) => Boolean(mod.autopilot) && (!g.settings || g.settings.autopilot !== false);

function hostKey(gameId) {
  return `party-host-${gameId}-v1`;
}

/** Every seat that is in the running game (bots included). */
function inGame(g, id) {
  return Boolean(g.state && g.state.seats && g.state.seats.includes(id));
}

export default function HostShell({mod}) {
  usePartySfx(mod.sfxFiles);
  const gameId = mod.id;
  const test = isTestMode();
  const saved = useRef(null);
  if (saved.current === null) saved.current = readJson(hostKey(gameId)) || {};
  const gameRef = useRef(saved.current.game && saved.current.game.gameId === gameId ? saved.current.game : newShellGame(gameId, mod, readJson(HOST_PREFS_KEY) || {}));
  const roomRef = useRef({code: saved.current.code || null, hostToken: saved.current.hostToken || null});
  const socketRef = useRef(null);
  const replacedRef = useRef(false);
  const rngRef = useRef(null);
  if (!rngRef.current) rngRef.current = makeRng(typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('seed') : null);
  const [, setTick] = useState(0);
  const [status, setStatus] = useState('connecting');
  const [base, setBase] = useState('');
  const [qr, setQr] = useState(null);
  const [copied, setCopied] = useState(false);
  const [lang, setLang] = useLang();
  const [voiceOn, setVoiceOn] = useState(false);
  const [inspect, setInspect] = useState(null);
  const [showRules, setShowRules] = useState(false);
  const [reactions, setReactions] = useState([]);
  /** Last envelope sent to each phone (minus the ticking clock): unchanged views are not re-sent. */
  const lastSentRef = useRef({});
  /** When each human last sent a move (host clock). */
  const activeRef = useRef({});
  /** Per seat: the deadline it is playing against and when that clock was first seen. */
  const windowRef = useRef({});
  /** Per seat: null, 'soon' or 'on'. */
  const autoRef = useRef({});
  /** Per seat: when the autopilot took it over (it keeps it until the player acts after this). */
  const takenRef = useRef({});
  const langRef = useRef(lang);
  langRef.current = lang;

  const rerender = () => setTick((n) => n + 1);
  /** What rules get besides the state: dice, clock, language, and seat numbers for voice lines. */
  const ctx = (now = Date.now(), g = gameRef.current) => ({
    rng: rngRef.current,
    speed: test ? 0.2 : 1,
    now,
    lang: langRef.current,
    test,
    seatOf: (id) => (g.players[id] ? g.players[id].seat : 0),
  });

  function persist() {
    writeJson(hostKey(gameId), {...roomRef.current, game: gameRef.current});
  }

  function sendSettings() {
    if (!socketRef.current || replacedRef.current) return;
    const g = gameRef.current;
    socketRef.current.send({
      type: 'settings',
      settings: {game: gameId, lockedNames: g.lockedNames && !g.nameClass, nameClass: g.nameClass || null},
    });
  }

  function envelope(g, playerId, now) {
    const p = g.players[playerId];
    const seated = inGame(g, playerId);
    const state = g.state;
    return {
      type: 'state',
      to: playerId,
      game: gameId,
      phase: g.phase,
      playerCount: Object.keys(g.players).length,
      lockedNames: Boolean(g.lockedNames && !g.nameClass),
      nameClass: g.nameClass || null,
      endsIn: state && state.deadline ? Math.max(0, state.deadline - now) : 0,
      you: p && {name: p.name, avatar: p.avatar, color: p.color, seat: p.seat},
      audience: g.phase !== 'lobby' && !seated,
      // So phones can show the rules for the mode being played.
      settings: g.settings || null,
      data: g.phase !== 'lobby' && seated ? mod.view(state, g, playerId, ctx(now, g)) : null,
      // Offline-first phones drop queued moves once their id shows up here.
      acks: (g.acks && g.acks[playerId]) || [],
      autopilot: (g.phase === 'play' && seated && autoRef.current[playerId]) || null,
    };
  }

  /** One phone's view; skipped when nothing but the clock changed (weak Wi-Fi gets fewer, smaller frames). */
  function sendTo(g, id, now, force = false) {
    const socket = socketRef.current;
    if (!socket || replacedRef.current) return;
    const env = envelope(g, id, now);
    const key = JSON.stringify({...env, endsIn: g.state && g.state.deadline ? g.state.deadline : 0});
    if (!force && lastSentRef.current[id] === key) return;
    if (socket.send(env)) lastSentRef.current[id] = key;
  }

  function broadcast() {
    const socket = socketRef.current;
    if (!socket || replacedRef.current) return;
    const g = gameRef.current;
    const now = Date.now();
    for (const id of Object.keys(g.players)) {
      if (isBotId(id) || !g.players[id].connected) continue;
      sendTo(g, id, now);
    }
  }

  /**
   * Room kick (lobby ✕, clear buttons, or game rules e.g. university AFK).
   * Lobby always deletes the seat locally — offline phones never send
   * `player_left`, so waiting on the relay alone left ghost rows.
   */
  /**
   * Remove seats. `block` (a kick) also keeps that name and near copies out
   * of the room; clearing the room or offline seats does not.
   */
  function removePlayers(playerIds, {block = true} = {}) {
    const midGame = gameRef.current.phase === 'play' || gameRef.current.phase === 'end';
    const humans = [];
    commit((draft) => {
      for (const playerId of playerIds) {
        const p = draft.players[playerId];
        if (!p) continue;
        if (block) draft.blockedNames = rememberBlockedName(draft.blockedNames, p.name);
        if (isBotId(playerId) || !midGame) delete draft.players[playerId];
        else {
          p.connected = false;
          p.gone = true;
        }
        if (!isBotId(playerId)) humans.push(playerId);
      }
    });
    for (const playerId of humans) socketRef.current?.send({type: 'kick', playerId, block});
  }

  function kickPlayer(playerId) {
    if (!gameRef.current.players[playerId]) return;
    removePlayers([playerId]);
  }

  /** Every change: mutate a copy, settle the end, save, push views, redraw. */
  function commit(mutate) {
    const draft = structuredClone(gameRef.current);
    const now = Date.now();
    if (mutate(draft, now) === false) return false;
    if (draft.phase === 'play' && draft.state && draft.state.over) {
      draft.phase = 'end';
      playSfx('bonus');
    }
    const kicks = draft.state && Array.isArray(draft.state.pendingKicks) ? [...draft.state.pendingKicks] : [];
    if (draft.state && kicks.length) draft.state.pendingKicks = [];
    gameRef.current = draft;
    persist();
    broadcast();
    rerender();
    if (kicks.length) {
      queueMicrotask(() => {
        for (const id of kicks) kickPlayer(id);
      });
    }
    return true;
  }

  /** Remember that this seat's move `cid` was handled (applied or refused). */
  function ackInput(g, playerId, cid) {
    g.acks = g.acks || {};
    g.acks[playerId] = [...(g.acks[playerId] || []), cid].slice(-ACK_KEEP);
  }

  /**
   * A move from a phone (or a bot). Phones tag moves with `cid` and re-send
   * them until acknowledged, so a repeat is only re-acknowledged, never re-run.
   * `auto` marks autopilot moves, which do not count as the player being active.
   */
  function applyInput(playerId, raw, {auto = false} = {}) {
    if (!raw || typeof raw !== 'object') return false;
    const {cid: rawCid, type: _type, playerId: _pid, ...msg} = raw;
    const cid = typeof rawCid === 'string' && rawCid ? rawCid.slice(0, 32) : null;
    const before = gameRef.current;
    if (cid && before.acks && (before.acks[playerId] || []).includes(cid)) {
      // Already handled: the ack is in the view this phone was sent (or gets on rejoin).
      if (before.players[playerId]) sendTo(before, playerId, Date.now());
      return false;
    }
    if (!auto && !isBotId(playerId)) {
      // Any sign of play from the phone hands the seat back.
      activeRef.current[playerId] = Date.now();
      delete takenRef.current[playerId];
      if (autoRef.current[playerId]) {
        autoRef.current[playerId] = null;
        delete lastSentRef.current[playerId];
      }
    }
    // "I'm here" (autopilot warning) only marks the player active.
    if (msg.action === '__here') {
      if (cid) commit((g) => ackInput(g, playerId, cid));
      return true;
    }
    const ok = commit((g, now) => {
      if (g.phase === 'lobby' || !g.state || !inGame(g, playerId) || g.state.over) return false;
      if (!mod.input(g.state, g, playerId, msg, ctx(now, g))) return false;
      if (cid) ackInput(g, playerId, cid);
      return undefined;
    });
    // Refused (stale, or the host moved on): still acknowledge so the phone stops re-sending.
    if (!ok && cid && gameRef.current.players[playerId]) commit((g) => ackInput(g, playerId, cid));
    return ok;
  }

  function hostAct(msg) {
    if (!mod.hostInput) return;
    commit((g, now) => (g.state && mod.hostInput(g.state, g, msg, ctx(now, g)) ? undefined : false));
  }

  /** Host clicks the big-screen timer (or presses F) to end the current phase early. */
  function skipTimer() {
    commit((draft, now) => {
      if (draft.phase !== 'play' || !draft.state || !mod.tick) return false;
      if (!draft.state.deadline || draft.state.deadline <= now) return false;
      draft.state.deadline = now;
      // Games may skip a follow-up reveal wait when the host cuts the clock.
      draft.state.cutTimer = true;
      return mod.tick(draft.state, draft, ctx(now, draft)) ? undefined : false;
    });
  }
  const skipTimerRef = useRef(skipTimer);
  skipTimerRef.current = skipTimer;

  function startGame() {
    playSfx('shuffle');
    takenRef.current = {};
    autoRef.current = {};
    windowRef.current = {};
    commit((g, now) => {
      numberSeats(g);
      const seats = seatedIds(g).slice(0, mod.players.max);
      g.state = mod.setup(g, seats, ctx(now, g));
      g.state.seats = seats;
      g.phase = 'play';
    });
    setInspect(null);
    window.scrollTo(0, 0);
  }

  function toLobby() {
    commit((g) => {
      g.phase = 'lobby';
      g.state = null;
      // Players who left mid-game give their seat back now.
      for (const [id, p] of Object.entries(g.players)) if (p.gone) delete g.players[id];
    });
  }

  function handleMessage(msg) {
    const id = msg.playerId;
    switch (msg.type) {
      case 'room':
        roomRef.current = {code: msg.code, hostToken: msg.hostToken};
        replacedRef.current = false;
        lastSentRef.current = {};
        commit((g) => {
          for (const p of msg.players || []) {
            if (g.players[p.playerId]) g.players[p.playerId].connected = p.connected;
          }
        });
        sendSettings();
        break;
      case 'player_joined':
        // A (re)joined phone has nothing: send it the full view.
        delete lastSentRef.current[id];
        commit((g, now) => {
          const existing = g.players[id];
          if (existing) {
            existing.connected = true;
            existing.gone = false;
            if (msg.avatar) existing.avatar = msg.avatar;
            if (msg.name && msg.name !== existing.name) existing.name = admittedName({...g, players: Object.fromEntries(Object.entries(g.players).filter(([k]) => k !== id))}, msg.name, langRef.current);
            return undefined;
          }
          seatPlayer(g, id, {name: admittedName(g, msg.name, langRef.current), avatar: msg.avatar}, now);
          // Games with `lateJoin` seat a newcomer straight into the running game; others keep them watching.
          if (g.phase === 'play' && g.state && !g.state.over && mod.lateJoin && (g.state.seats || []).length < mod.players.max) {
            g.players[id].seat = Math.max(0, ...Object.values(g.players).map((p) => p.seat || 0)) + 1;
            mod.lateJoin(g.state, g, id, ctx(now, g));
          }
          return undefined;
        });
        break;
      case 'player_left':
        commit((g) => {
          const p = g.players[id];
          if (!p) return false;
          if (msg.reason === 'left' || msg.reason === 'kicked') {
            if (g.phase === 'lobby') delete g.players[id];
            else {
              p.connected = false;
              p.gone = true;
            }
          } else {
            p.connected = false;
          }
          return undefined;
        });
        break;
      case 'input':
        applyInput(id, msg);
        break;
      case 'bet':
        // Older relays only forward guess/bet/react: phones then wrap their input in a bet.
        if (msg.input && typeof msg.input === 'object') applyInput(id, msg.input);
        break;
      case 'react': {
        const emoji = reactionEmoji(msg.emoji);
        const g = gameRef.current;
        if (!emoji || !g.players[id]) break;
        const uid = `${id}-${Date.now()}`;
        setReactions((list) => [...list.filter((r) => r.playerId !== id).slice(-11), {uid, playerId: id, emoji}]);
        setTimeout(() => setReactions((list) => list.filter((r) => r.uid !== uid)), REACTION_SHOW_MS);
        break;
      }
      case 'host_replaced':
        replacedRef.current = true;
        rerender();
        break;
      case 'error':
        if (msg.message === 'room-not-found' || msg.message === 'bad-host-token') {
          roomRef.current = {code: null, hostToken: null};
          socketRef.current.send({type: 'create_room'});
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
        const {code, hostToken} = roomRef.current;
        socket.send(code && hostToken ? {type: 'resume_host', code, hostToken} : {type: 'create_room'});
      },
      onStatus: (next, reached) => {
        setStatus(next);
        if (reached) setBase(reached);
      },
    });
    socketRef.current = socket;
    return () => socket.close();
  }, []);

  // Clock: run out deadlines, redraw countdowns.
  useEffect(() => {
    const timer = setInterval(() => {
      const g = gameRef.current;
      if (replacedRef.current || g.phase !== 'play' || !g.state) return;
      if (g.state.deadline && Date.now() >= g.state.deadline) {
        commit((draft, now) => (mod.tick(draft.state, draft, ctx(now, draft)) ? undefined : false));
      } else {
        rerender();
      }
    }, 250);
    return () => clearInterval(timer);
  }, []);

  // Shortcut: F finishes the current timer / advances the phase.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'f' && e.key !== 'F') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      const tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      e.preventDefault();
      skipTimerRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /**
   * Autopilot: in the last 10 s of a seat's clock, a human who has sent
   * nothing (since that clock started, and for 20 s) is played by the bot —
   * e.g. a phone whose Wi-Fi died. Phones see 'soon' 5 s earlier and can tap
   * "I'm here"; any move of their own takes the seat back.
   */
  function runAutopilot() {
    const g = gameRef.current;
    if (replacedRef.current || g.phase !== 'play' || !g.state || g.state.over) return;
    const on = autopilotEnabled(mod, g);
    const now = Date.now();
    let changed = false;
    for (const id of g.state.seats) {
      if (isBotId(id)) continue;
      const deadline = on ? (mod.autopilotDeadline ? mod.autopilotDeadline(g.state, id) : g.state.deadline) || 0 : 0;
      const win = windowRef.current[id];
      if (!win || win.deadline !== deadline) windowRef.current[id] = {deadline, start: now};
      const start = windowRef.current[id].start;
      const left = deadline - now;
      const lastActive = activeRef.current[id] || 0;
      // Already taken over and nothing from the phone since: keep playing this seat.
      const taken = on && Boolean(takenRef.current[id]) && lastActive < takenRef.current[id];
      if (!taken) delete takenRef.current[id];
      let mode = null;
      let act = false;
      if (taken) {
        mode = 'on';
        act = deadline > now && now - start >= AUTOPILOT_GRACE_MS;
      } else if (on && deadline && left > 0 && lastActive < Math.max(start, now - AUTOPILOT_QUIET_MS)) {
        if (left <= AUTOPILOT_MS) {
          mode = 'on';
          act = true;
          takenRef.current[id] = now;
        } else if (left <= AUTOPILOT_WARN_MS) mode = 'soon';
      }
      if ((autoRef.current[id] || null) !== mode) {
        autoRef.current[id] = mode;
        changed = true;
      }
      if (!act) continue;
      const current = gameRef.current;
      if (!current.state || current.state.over) return;
      const move = mod.bot(current.state, current, id, {...ctx(now, current), autopilot: true});
      if (move) applyInput(id, move, {auto: true});
    }
    if (changed) broadcast();
  }
  const runAutopilotRef = useRef(runAutopilot);
  runAutopilotRef.current = runAutopilot;

  // Bots: every step, each bot may make the move its seat is waiting on.
  useEffect(() => {
    const timer = setInterval(() => {
      const g = gameRef.current;
      if (replacedRef.current || g.phase !== 'play' || !g.state || g.state.over) return;
      runAutopilotRef.current();
      const bots = g.state.seats.filter((id) => isBotId(id));
      for (const id of bots) {
        if (rngRef.current() > (test ? 0.55 : 0.18)) continue;
        const current = gameRef.current;
        if (!current.state || current.state.over) return;
        const move = mod.bot(current.state, current, id, ctx());
        if (move) applyInput(id, move);
      }
    }, (test ? 1 / 3 : 1) * (mod.botStepMs || BOT_STEP_MS));
    return () => clearInterval(timer);
  }, []);

  const code = roomRef.current.code;
  const api = apiOverride();
  const playPath = typeof window !== 'undefined' ? window.location.pathname.replace(/party\/host\/?$/, 'party/play') : '';
  const joinUrl = code && playPath ? `${window.location.origin}${playPath}?room=${code}&game=${gameId}${api ? `&api=${encodeURIComponent(api)}` : ''}` : '';

  useEffect(() => {
    if (!joinUrl) return;
    import('qrcode')
      .then((m) => (m.default || m).toDataURL(joinUrl, {margin: 1, width: 360}))
      .then(setQr)
      .catch(() => setQr(null));
  }, [joinUrl]);

  useEffect(() => {
    sendSettings();
  }, [code]);

  usePreloadImages(mod.preload);
  usePartyOfflineShell();

  const g = gameRef.current;
  const subtitle = useVoice({gameId, lines: mod.voiceLines, state: g.state, lang, enabled: voiceOn, cueSfx: mod.cueSfx});
  const ids = seatedIds(g);
  const humans = ids.filter((id) => !isBotId(id));
  const offlineIds = ids.filter((id) => !g.players[id].connected);
  const max = Math.min(mod.players.max, MAX_SEATS);
  const canStart = ids.length >= mod.players.min;
  const now = Date.now();
  const msLeft = g.state && g.state.deadline ? g.state.deadline - now : 0;

  const setLocked = (locked) =>
    commit((draft) => {
      draft.lockedNames = locked;
      draft.nameClass = null;
      writeJson(HOST_PREFS_KEY, {lockedNames: locked, nameClass: null});
    }) && sendSettings();

  const setNameClass = (rosterId) =>
    commit((draft) => {
      const next = rosterId && CLASS_ROSTERS[rosterId] ? rosterId : null;
      draft.nameClass = next;
      if (next) draft.lockedNames = false;
      writeJson(HOST_PREFS_KEY, {lockedNames: draft.lockedNames, nameClass: next});
    }) && sendSettings();

  const addBots = (n) =>
    commit((draft) => {
      for (let i = 0; i < n && Object.keys(draft.players).length < max; i++) addBot(draft, langRef.current);
    });

  const removeBots = () =>
    commit((draft) => {
      for (const id of Object.keys(draft.players)) if (isBotId(id)) delete draft.players[id];
    });

  const clearOffline = () => {
    const offline = Object.keys(gameRef.current.players).filter((id) => !gameRef.current.players[id].connected);
    if (offline.length) removePlayers(offline, {block: false});
  };

  /** A fresh start: everyone leaves and earlier kicks are forgotten, so every name is free again. */
  const clearRoom = () => {
    const all = Object.keys(gameRef.current.players);
    if (all.length) removePlayers(all, {block: false});
    commit((draft) => {
      draft.blockedNames = [];
    });
  };

  const kick = (playerId) => kickPlayer(playerId);

  const fullScreen = () => {
    const el = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else el.requestFullscreen?.();
  };

  const {HostView, SettingsView, PhoneView} = mod;

  return (
    // The host is a big-screen app: this class hides the site navbar and footer here only.
    <HtmlClassNameProvider className="party-host-page">
    <div className={`${styles.shell} ${styles.host} ${mod.themeClass || ''}`} data-night={Boolean(mod.night && g.phase !== 'lobby' && g.state && mod.night(g.state))} lang={lang === 'zh' ? 'zh-Hans' : lang === 'es' ? 'es' : 'en'}>
      <Head>
        <title>{`${L(mod.title, lang)} — ${lang === 'zh' ? '主持' : lang === 'es' ? 'Anfitrión' : 'Host'}`}</title>
      </Head>
      <header className={styles.hostHeader}>
        <GamePicker gameId={mod.id} lang={lang} />
        {code && (
          <span className={styles.roomCode}>
            {st(lang, 'room')} <b>{code}</b>
          </span>
        )}
        {test && <span className={styles.testBadge}>{st(lang, 'testMode')}</span>}
        <span className={styles.headerRight}>
          <ConnectionBadge status={status} base={base} lang={lang} />
          <button type="button" className="button button--sm button--secondary" onClick={() => setVoiceOn(!voiceOn)}>
            {st(lang, voiceOn ? 'voiceOn' : 'voiceOff')}
          </button>
          {mod.autopilot && (
            <button
              type="button"
              role="switch"
              aria-checked={autopilotEnabled(mod, gameRef.current)}
              className="button button--sm button--secondary"
              title={st(lang, 'autopilotSetting')}
              onClick={() =>
                commit((draft) => {
                  draft.settings = {...draft.settings, autopilot: !autopilotEnabled(mod, draft)};
                })
              }>
              {st(lang, autopilotEnabled(mod, gameRef.current) ? 'autopilotOnShort' : 'autopilotOffShort')}
            </button>
          )}
          {mod.howTo && (
            <button type="button" className="button button--sm button--secondary" aria-pressed={showRules} onClick={() => setShowRules(!showRules)}>
              {st(lang, 'howToPlay')}
            </button>
          )}
          <LangSwitch lang={lang} setLang={setLang} />
          <button type="button" className="button button--sm button--secondary" onClick={fullScreen}>
            {st(lang, 'fullScreen')}
          </button>
        </span>
      </header>

      {replacedRef.current && <p className={styles.notice}>{st(lang, 'replacedBody')}</p>}

      {g.phase === 'lobby' && (
        <div className={styles.lobby}>
          <section className={styles.panel}>
            <p className={styles.kicker}>{st(lang, 'joinOnPhone')}</p>
            <div className={styles.bigCode}>{code || '····'}</div>
            {qr ? <img className={styles.qr} src={qr} alt={joinUrl} /> : <div className={styles.qrPlaceholder} />}
            {joinUrl && (
              <p className={styles.joinUrl}>
                <code>{joinUrl.replace(/^https?:\/\//, '')}</code>
                <button
                  type="button"
                  className="button button--sm button--secondary"
                  onClick={() => {
                    navigator.clipboard?.writeText(joinUrl);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}>
                  {st(lang, copied ? 'copied' : 'copyLink')}
                </button>
              </p>
            )}
            {mod.howTo && (
              <>
                <h3 className={styles.subTitle}>{st(lang, 'howToPlay')}</h3>
                <RulesSheet mod={{howTo: mod.howTo, howFilm: mod.howFilm}} lang={lang} settings={g.settings} compact />
              </>
            )}
          </section>

          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>
              {st(lang, 'players')} <span className={styles.muted}>{ids.length} / {max}</span>
            </h2>
            <ul className={styles.playerList}>
              {ids.map((id) => {
                const p = g.players[id];
                return (
                  <li key={id} data-offline={!p.connected}>
                    <Avatar avatar={p.avatar} color={p.color} size="sm" />
                    <span>{p.name}</span>
                    {p.bot && <span className={styles.tag}>{st(lang, 'bot')}</span>}
                    {!p.connected && <span className={styles.tag}>{st(lang, 'offline')}</span>}
                    <button type="button" className={styles.kick} onClick={() => kick(id)} aria-label="remove">
                      ✕
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className={styles.buttonRow}>
              <button type="button" className="button button--sm button--secondary" onClick={() => addBots(1)} disabled={ids.length >= max}>
                {st(lang, 'addBot')}
              </button>
              <button type="button" className="button button--sm button--secondary" onClick={() => addBots(3)} disabled={ids.length >= max}>
                {st(lang, 'addBots')}
              </button>
              <button type="button" className="button button--sm button--secondary" onClick={() => addBots(max)} disabled={ids.length >= max}>
                {st(lang, 'fillBots', {n: max})}
              </button>
              {ids.length > humans.length && (
                <button type="button" className="button button--sm button--secondary" onClick={removeBots}>
                  {st(lang, 'removeBots')}
                </button>
              )}
              {offlineIds.length > 0 && (
                <button type="button" className="button button--sm button--secondary" onClick={clearOffline}>
                  {st(lang, 'clearOffline')}
                </button>
              )}
              {ids.length > 0 && (
                <button type="button" className="button button--sm button--secondary" onClick={clearRoom}>
                  {st(lang, 'clearRoom')}
                </button>
              )}
            </div>

            <h3 className={styles.subTitle}>
              {st(lang, 'names')}{' '}
              {g.nameClass ? (
                <SettingHelp text={st(lang, 'classNamesHint', {class: CLASS_ROSTERS[g.nameClass].label})} />
              ) : null}
            </h3>
            <div className={styles.buttonRow} role="radiogroup" aria-label={st(lang, 'names')}>
              <button type="button" role="radio" aria-checked={Boolean(g.lockedNames && !g.nameClass)} className="button button--sm button--secondary" onClick={() => setLocked(true)}>
                {st(lang, 'lockedNames')}
              </button>
              <button type="button" role="radio" aria-checked={Boolean(!g.lockedNames && !g.nameClass)} className="button button--sm button--secondary" onClick={() => setLocked(false)}>
                {st(lang, 'freeNames')}
              </button>
              {Object.keys(CLASS_ROSTERS).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={g.nameClass === id}
                  className="button button--sm button--secondary"
                  onClick={() => setNameClass(id)}>
                  {CLASS_ROSTERS[id].label}
                </button>
              ))}
            </div>

            {SettingsView && (
              <>
                <h3 className={styles.subTitle}>{st(lang, 'settings')}</h3>
                <SettingsView
                  settings={g.settings}
                  playerCount={ids.length}
                  lang={lang}
                  set={(patch) =>
                    commit((draft) => {
                      draft.settings = {...draft.settings, ...patch};
                    })
                  }
                />
              </>
            )}

            <button type="button" className={`button button--lg button--block ${styles.startButton}`} disabled={!canStart} onClick={startGame}>
              {st(lang, 'startGame')}
            </button>
            {!canStart && <p className={styles.muted}>{st(lang, 'needPlayers', {n: mod.players.min})}</p>}
            {ids.length >= max && <p className={styles.muted}>{st(lang, 'tooMany', {n: max})}</p>}
          </section>
        </div>
      )}

      {g.phase !== 'lobby' && g.state && (
        <div className={styles.stage}>
          <div className={styles.stageMain}>
            {(typeof mod.hostHud === 'function' || msLeft > 0) && (
              <div className={styles.stageHud}>
                {typeof mod.hostHud === 'function' &&
                  (() => {
                    const hud = mod.hostHud(g.state, lang, g);
                    if (hud == null || hud === false) return null;
                    // Strings stay in the chip; React nodes own their own layout (e.g. miniatures + round).
                    if (typeof hud === 'string' || typeof hud === 'number') {
                      return <span className={styles.stageHudMeta}>{hud}</span>;
                    }
                    return hud;
                  })()}
                {msLeft > 0 && (
                  <button
                    type="button"
                    className={styles.stageTimer}
                    onClick={skipTimer}
                    title={st(lang, 'skipTimer')}
                    aria-label={st(lang, 'skipTimer')}>
                    <Countdown msLeft={msLeft} lang={lang} />
                  </button>
                )}
              </div>
            )}
            <HostView g={g} state={g.state} lang={lang} ctx={ctx()} hostAct={hostAct} />
            <div className={styles.buttonRow}>
              {g.phase === 'end' && (
                <button type="button" className="button button--secondary" onClick={startGame}>
                  {st(lang, 'playAgain')}
                </button>
              )}
              <button
                type="button"
                className="button button--sm button--secondary"
                onClick={() => (g.phase === 'end' || window.confirm(st(lang, 'endConfirm'))) && toLobby()}>
                {st(lang, g.phase === 'end' ? 'toLobby' : 'endGame')}
              </button>
              {test && (
                <select className={styles.inspectSelect} value={inspect || ''} onChange={(e) => setInspect(e.target.value || null)}>
                  <option value="">{st(lang, 'inspect')}…</option>
                  {g.state.seats.map((id) => (
                    <option key={id} value={id}>
                      {g.players[id] ? `${g.players[id].seat}. ${g.players[id].name}` : id}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
          {test && inspect && g.players[inspect] && (
            <aside className={styles.inspector}>
              <p className={styles.kicker}>
                {st(lang, 'inspect')} · {g.players[inspect].seat}. {g.players[inspect].name}
              </p>
              <p className={styles.muted}>{st(lang, 'inspectHint')}</p>
              <div className={styles.phoneFrame}>
                <PhoneView
                  view={envelope(g, inspect, now).data}
                  envelope={envelope(g, inspect, now)}
                  lang={lang}
                  send={(msg) => applyInput(inspect, msg)}
                />
              </div>
            </aside>
          )}
        </div>
      )}

      {showRules && (
        <div className={styles.overlay} onClick={() => setShowRules(false)} role="presentation">
          <div className={styles.overlayCard} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={st(lang, 'howToPlay')}>
            <div className={styles.overlayHead}>
              <h2>
                {L(mod.title, lang)} · {st(lang, 'howToPlay')}
              </h2>
              <button type="button" className="button button--sm button--secondary" onClick={() => setShowRules(false)}>
                ✕ {st(lang, 'close')}
              </button>
            </div>
            <RulesSheet mod={mod} lang={lang} settings={g.settings} />
          </div>
        </div>
      )}

      {subtitle && <div className={styles.subtitle}>{subtitle}</div>}

      <div className={styles.reactionLayer} aria-hidden="true">
        {reactions.map((r) => {
          const p = g.players[r.playerId];
          const i = ids.indexOf(r.playerId);
          return (
            <span key={r.uid} className={styles.reactionBubble} style={{left: `${6 + ((i + 0.5) / Math.max(1, ids.length)) * 88}%`}}>
              <span>{r.emoji}</span>
              {p && <Avatar avatar={p.avatar} color={p.color} size="xs" />}
            </span>
          );
        })}
      </div>
    </div>
    </HtmlClassNameProvider>
  );
}
