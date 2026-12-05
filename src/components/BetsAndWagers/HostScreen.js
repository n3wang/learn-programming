import React, {useEffect, useRef, useState} from 'react';
import {apiOverride, createPartySocket} from '@site/src/api/partyClient';
import {
  BET_SECONDS,
  BOT_ID_PREFIX,
  GUESS_SECONDS,
  MAX_ANSWERS,
  MAX_PLAYERS,
  MIN_PLAYERS,
  STARTING_COINS,
  PACKS,
  ROUND_CHOICES,
  applyBotMoves,
  buildBoard,
  chipAllowance,
  findQuestion,
  formatNumber,
  PLACE_SECONDS,
  SMALLER_KEY,
  isBot,
  nextPlayerColor,
  normalizePlayer,
  playerCoins,
  reactionEmoji,
  isValidAvatar,
  isValidGuess,
  placeBoard,
  randomAvatar,
  settlePlace,
  localized,
  unitSuffix,
  pickQuestionIds,
  migratePackIds,
  questionsForPacks,
  rankPlayers,
  sanitizeBet,
  settleRound,
  slotTokens,
  uniqueName,
} from './logic';
import {AnimatedBank, AtLeastNumber, Avatar, Coin, CoinPile, ConnectionBadge, Countdown, QuestionImage, RevealNote, boardDensity, readJson, writeJson} from './ui';
import {noteFor, noteFromResult} from '@site/src/data/party/notes';
import {LangSwitch, t, useLang} from './strings';
import {generateUnblockedName, isBlockedName, isGeneratedName, rememberBlockedName} from './names';
import {playSfx, playSfxBurst, usePartySfx} from '@site/src/components/party/core/sfx';
import GamePicker from '@site/src/components/party/core/GamePicker';
import CubeStack from './CubeStack';
import StatsTable from './StatsTable';
import {statsFlipSeconds, statsPostFlipSeconds} from './statsPack';
import styles from './styles.module.css';

/**
 * The shared screen. It is the referee: questions, timers, board and scores
 * all live here, and every phone only ever sees the view this screen sends it.
 * State is saved to localStorage so a reloaded tab reclaims the same room.
 */

const HOST_KEY = 'bw-host-v1';
/** Question ids from recent games, so Start does not deal the same set again. */
const RECENT_Q_KEY = 'bw-recent-questions-v1';
const RECENT_Q_KEEP = 80;
const REACTION_GAP_MS = 900;
const REACTION_SHOW_MS = 3600;
const MAX_REACTIONS_ON_SCREEN = 12;
/** The host's own defaults for new rooms (today: whether names are locked). */
const HOST_PREFS_KEY = 'bw-host-prefs-v1';

/** Locked unless this host chose otherwise: a fresh class gets safe names. */
function defaultLockedNames() {
  const prefs = readJson(HOST_PREFS_KEY);
  return prefs && typeof prefs.lockedNames === 'boolean' ? prefs.lockedNames : true;
}

/** Locked rooms keep only generated names; anything typed is swapped for one. */
function renameUnsafePlayers(g, lang) {
  const blocked = g.blockedNames || [];
  for (const p of Object.values(g.players)) {
    const others = Object.values(g.players).filter((other) => other !== p).map((other) => other.name);
    if (isBlockedName(p.name, blocked) || (g.lockedNames && !isGeneratedName(p.name))) {
      p.name = generateUnblockedName(lang, others, blocked);
    }
  }
}

function newGame(settings = {}) {
  return {
    phase: 'lobby',
    packs: settings.packs || PACKS.map((pack) => pack.id),
    rounds: settings.rounds || 7,
    lockedNames: typeof settings.lockedNames === 'boolean' ? settings.lockedNames : defaultLockedNames(),
    /** Names kicked this room — exact or 1 character off is refused on join. */
    blockedNames: Array.isArray(settings.blockedNames) ? [...settings.blockedNames] : [],
    players: {},
    questionIds: [],
    dealtAt: 0,
    round: 0,
    deadline: 0,
    guesses: {},
    guessAt: {},
    board: null,
    bets: {},
    result: null,
    nextBot: 1,
  };
}

function admitWagersName(g, wanted, lang, others) {
  const blocked = g.blockedNames || [];
  const raw = String(wanted || '').trim();
  if (isBlockedName(raw, blocked) || (g.lockedNames && !isGeneratedName(raw))) {
    return generateUnblockedName(lang, others, blocked);
  }
  const unique = uniqueName(raw, others);
  if (isBlockedName(unique, blocked)) return generateUnblockedName(lang, others, blocked);
  return unique;
}

function resetCoins(players) {
  for (const p of Object.values(players)) {
    normalizePlayer(p);
    p.coins = STARTING_COINS;
  }
}

function seatPlayer(g, playerId, fields) {
  const others = Object.values(g.players);
  g.players[playerId] = normalizePlayer({
    name: fields.name,
    color: nextPlayerColor(others.map((p) => p.color)),
    avatar: isValidAvatar(fields.avatar) ? fields.avatar : fields.bot ? randomAvatar() : null,
    coins: STARTING_COINS,
    connected: true,
    bot: Boolean(fields.bot),
  });
}

function addBotSeat(g, lang) {
  if (Object.keys(g.players).length >= MAX_PLAYERS) return false;
  const n = g.nextBot || 1;
  g.nextBot = n + 1;
  const id = `${BOT_ID_PREFIX}${n}`;
  seatPlayer(g, id, {
    name: generateUnblockedName(lang, Object.values(g.players).map((p) => p.name), g.blockedNames || []),
    avatar: randomAvatar(),
    bot: true,
  });
  return true;
}

/** A leftover projector tab should not replay yesterday's cards. */
const STALE_DEAL_MS = 45 * 60 * 1000;

function migrateGame(raw) {
  const g = raw && typeof raw === 'object' ? raw : newGame();
  if (!g.nextBot) g.nextBot = 1;
  if (!g.guessAt) g.guessAt = {};
  if (g.phase === 'end' && !Array.isArray(g.endRoster)) g.endRoster = Object.keys(g.players || {});
  g.packs = migratePackIds(g.packs);
  for (const [id, p] of Object.entries(g.players || {})) {
    normalizePlayer(p);
    if (isBot(p, id)) p.connected = true;
  }
  const stale = g.phase !== 'lobby' && g.dealtAt && Date.now() - g.dealtAt > STALE_DEAL_MS;
  if (!Array.isArray(g.blockedNames)) g.blockedNames = [];
  if (g.phase === 'end' || stale) {
    const next = newGame({packs: g.packs, rounds: g.rounds, lockedNames: g.lockedNames, blockedNames: g.blockedNames});
    next.players = g.players || {};
    resetCoins(next.players);
    return next;
  }
  return g;
}

// ------------------------------------------------- phase transitions (drafts)

function startGuess(g, now) {
  g.guesses = {};
  g.guessAt = {};
  g.bets = {};
  g.result = null;
  const question = findQuestion(g.questionIds[g.round]);
  if (question && question.type === 'place') {
    // Coin questions have fixed options: straight to betting.
    g.board = placeBoard(question);
    g.phase = 'bet';
    g.deadline = now + PLACE_SECONDS * 1000;
    playSfx('start');
    playSfxBurst('deal', g.board.length, 70);
    return;
  }
  g.phase = 'guess';
  // Ledger: ready beat (no table) then page flips; hold until the last page ends.
  // Percentage questions use timeScale 2 on the table (double countdowns).
  if (question && question.table) {
    g.flipUntil = now + statsFlipSeconds(question.table) * 1000;
    g.deadline = g.flipUntil + statsPostFlipSeconds(question.table) * 1000;
  } else {
    g.flipUntil = 0;
    g.deadline = now + GUESS_SECONDS * 1000;
  }
  g.board = null;
  playSfx('start');
  playSfxBurst('deal', 3, 80);
}

function endGuess(g, now) {
  g.board = buildBoard(g.guesses, findQuestion(g.questionIds[g.round]).unit, g.guessAt);
  g.phase = 'bet';
  g.flipUntil = 0;
  g.deadline = now + BET_SECONDS * 1000;
  playSfxBurst('deal', (g.board && g.board.length) || 4, 70);
}

function endBet(g) {
  const question = findQuestion(g.questionIds[g.round]);
  const place = question.type === 'place';
  const playerIds = Object.keys(g.players);
  const {winner, deltas} = place
    ? settlePlace({question, bets: g.bets, playerIds})
    : settleRound({board: g.board, answer: question.answer, bets: g.bets, playerIds});
  for (const [playerId, delta] of Object.entries(deltas)) {
    if (!g.players[playerId]) continue;
    g.players[playerId].coins = Math.max(0, playerCoins(g.players[playerId]) + delta);
  }
  const answerLabel = place
    ? question.options.find((option) => option.key === question.answer).label
    : formatNumber(question.answer, question.unit);
  g.result = {
    winner,
    deltas,
    answerLabel,
    note: noteFor(question, 'en'),
    noteZh: noteFor(question, 'zh'),
  };
  g.phase = 'reveal';
  g.deadline = 0;
  playSfx('flip');
}

function nextRound(g, now) {
  g.round += 1;
  if (g.round >= g.questionIds.length) {
    g.phase = 'end';
    g.deadline = 0;
    g.endRoster = Object.keys(g.players);
    playSfx('bonus');
  } else {
    startGuess(g, now);
  }
}

const activeIds = (g) => Object.keys(g.players).filter((id) => g.players[id].connected);
const everyoneDid = (g, map) => {
  const active = activeIds(g);
  return active.length > 0 && active.every((id) => map[id] != null);
};

/** Ledger pages must finish flipping before an early “everyone guessed” ends the phase. */
const canEndGuess = (g, now) => everyoneDid(g, g.guesses) && !(g.flipUntil && now < g.flipUntil);

function viewFor(g, playerId, now) {
  const p = g.players[playerId];
  const inRound = g.phase === 'guess' || g.phase === 'bet' || g.phase === 'reveal';
  const q = inRound ? findQuestion(g.questionIds[g.round]) : null;
  return {
    type: 'state',
    to: playerId,
    phase: g.phase,
    round: g.round + 1,
    rounds: g.questionIds.length,
    endsIn: g.deadline ? Math.max(0, g.deadline - now) : 0,
    playerCount: Object.keys(g.players).length,
    lockedNames: g.lockedNames,
    progress:
      g.phase === 'guess' || g.phase === 'bet'
        ? {
            done: activeIds(g).filter((id) => (g.phase === 'guess' ? g.guesses : g.bets)[id] != null).length,
            total: activeIds(g).length,
          }
        : null,
    // The question itself (text, picture) is only on the big screen, so it
    // can't be copied from a phone into a search. Phones get what they need:
    // the kind of round, the topic, and the unit for the read-back. A cube
    // stack can't be searched, so phones get it to turn for themselves.
    question: q && {
      type: q.type || 'number',
      cubes: q.cubes || null,
      unit: q.unit,
      unitZh: q.unitZh,
      topic: q.topic,
      topicZh: q.topicZh,
    },
    board:
      g.board && (g.phase === 'bet' || g.phase === 'reveal')
        ? g.board.map((s) => {
            const tokens = slotTokens(g.bets, g.players, s.key);
            return {
              key: s.key,
              label: s.label,
              detail: s.detail || '',
              odds: s.odds,
              mine: s.authors.includes(playerId),
              coins: tokens.length,
              tokens: tokens.map((tok) => ({
                color: tok.color,
                kind: tok.kind,
                avatar: tok.avatar,
                name: tok.name,
                mine: tok.playerId === playerId,
              })),
            };
          })
        : null,
    you: {
      name: p.name,
      color: p.color,
      avatar: p.avatar,
      coins: playerCoins(p),
      a1: true,
      allowance: chipAllowance(p),
      guess: g.guesses[playerId] != null ? formatNumber(g.guesses[playerId], q && q.unit) : null,
      bet: g.bets[playerId] || null,
      delta: g.result ? g.result.deltas[playerId] ?? 0 : null,
    },
    result:
      g.phase === 'reveal' && g.result
        ? {
            winner: g.result.winner,
            answerLabel: g.result.answerLabel,
            note: g.result.note || noteFor(q, 'en'),
            noteZh: g.result.noteZh || noteFor(q, 'zh'),
          }
        : null,
    ranking: g.phase === 'end' ? rankPlayers(g.players) : null,
  };
}

// ------------------------------------------------------------------ component

export default function HostScreen() {
  usePartySfx();
  const saved = useRef(null);
  if (saved.current === null) saved.current = readJson(HOST_KEY) || {};
  const gameRef = useRef(migrateGame(saved.current.game));
  const roomRef = useRef({code: saved.current.code || null, hostToken: saved.current.hostToken || null});
  const socketRef = useRef(null);
  const hostRef = useRef(null);
  const [, setTick] = useState(0);
  const [status, setStatus] = useState('connecting');
  const [base, setBase] = useState('');
  const [qr, setQr] = useState(null);
  const [lang, setLang] = useLang();
  /** Emoji pop-ups on screen now: [{uid, playerId, emoji, x}]. Not part of the saved game. */
  const [reactions, setReactions] = useState([]);
  const lastReactionRef = useRef({});
  const botTimerRef = useRef(null);

  const rerender = () => setTick((t) => t + 1);
  /** Another window reclaimed this room; this one goes quiet until taken back. */
  const replacedRef = useRef(false);

  function persist() {
    writeJson(HOST_KEY, {...roomRef.current, game: gameRef.current});
  }

  /** Phones read these (via the relay's peek) before they join. */
  function sendSettings() {
    if (!socketRef.current || replacedRef.current) return;
    socketRef.current.send({type: 'settings', settings: {lockedNames: gameRef.current.lockedNames}});
  }

  function broadcast() {
    const socket = socketRef.current;
    if (!socket || replacedRef.current) return;
    const g = gameRef.current;
    const now = Date.now();
    for (const playerId of activeIds(g)) {
      if (isBot(g.players[playerId], playerId)) continue;
      socket.send(viewFor(g, playerId, now));
    }
  }

  /** Every change goes through here: mutate a copy, save, push views, redraw. */
  function commit(mutate) {
    const draft = structuredClone(gameRef.current);
    if (mutate(draft, Date.now()) === false) return;
    gameRef.current = draft;
    persist();
    broadcast();
    rerender();
    scheduleBots();
  }

  /** Bots lock in shortly after a phase starts so the host can see them move. */
  function scheduleBots() {
    window.clearTimeout(botTimerRef.current);
    const g = gameRef.current;
    if (g.phase !== 'guess' && g.phase !== 'bet') return;
    const waiting = Object.entries(g.players).some(
      ([id, p]) => isBot(p, id) && (g.phase === 'guess' ? g.guesses[id] == null : g.bets[id] == null),
    );
    if (!waiting) return;
    // Wait out ledger page flips so bots do not end the guess before page 1 finishes.
    const delay =
      g.phase === 'guess' && g.flipUntil
        ? Math.max(700, g.flipUntil - Date.now() + 400)
        : 700;
    botTimerRef.current = window.setTimeout(() => {
      commit((draft, now) => {
        if (!applyBotMoves(draft, Math.random, now)) return false;
        if (draft.phase === 'guess' && canEndGuess(draft, now)) endGuess(draft, now);
        else if (draft.phase === 'bet' && everyoneDid(draft, draft.bets)) endBet(draft);
      });
    }, delay);
  }

  function handleMessage(msg) {
    const id = msg.playerId;
    switch (msg.type) {
      case 'room': {
        const sameRoom = roomRef.current.code === msg.code;
        roomRef.current = {code: msg.code, hostToken: msg.hostToken};
        commit((g) => {
          if (!sameRoom) {
            Object.assign(g, newGame({packs: g.packs, rounds: g.rounds, lockedNames: g.lockedNames}));
            // Fresh room code → clear kick blocks from the previous room.
            return;
          }
          for (const [playerId, p] of Object.entries(g.players)) {
            normalizePlayer(p);
            if (isBot(p, playerId)) {
              p.connected = true;
              continue;
            }
            const row = msg.players.find((r) => r.playerId === playerId);
            p.connected = Boolean(row && row.connected);
            if (row && isValidAvatar(row.avatar)) p.avatar = row.avatar;
          }
        });
        sendSettings();
        break;
      }
      case 'player_joined':
        commit((g) => {
          const existing = g.players[id];
          if (existing) {
            normalizePlayer(existing);
            existing.connected = true;
            // A rejoin from the lobby may carry a newly picked avatar or name.
            if (isValidAvatar(msg.avatar)) existing.avatar = msg.avatar;
            const others = Object.entries(g.players).filter(([pid]) => pid !== id).map(([, p]) => p.name);
            if (msg.name && msg.name !== existing.name) {
              existing.name = admitWagersName(g, msg.name, lang, others);
            }
            return;
          }
          if (Object.keys(g.players).length >= MAX_PLAYERS) return false;
          const others = Object.values(g.players).map((p) => p.name);
          seatPlayer(g, id, {
            name: admitWagersName(g, msg.name, lang, others),
            avatar: isValidAvatar(msg.avatar) ? msg.avatar : null,
          });
        });
        break;
      case 'player_left':
        commit((g, now) => {
          if (!g.players[id]) return false;
          if (msg.reason === 'left' || msg.reason === 'kicked') {
            delete g.players[id];
            // A removed player's guess leaves the board only while it is still being built.
            if (g.phase === 'guess') {
              delete g.guesses[id];
              if (g.guessAt) delete g.guessAt[id];
            }
            delete g.bets[id];
          } else {
            g.players[id].connected = false;
          }
          if (g.phase === 'guess' && canEndGuess(g, now)) endGuess(g, now);
          else if (g.phase === 'bet' && everyoneDid(g, g.bets)) endBet(g);
        });
        break;
      case 'guess':
        commit((g, now) => {
          if (g.phase !== 'guess' || !g.players[id]) return false;
          const value = Number(msg.value);
          if (!isValidGuess(value)) return false;
          g.guesses[id] = value;
          if (!g.guessAt) g.guessAt = {};
          g.guessAt[id] = now;
          if (canEndGuess(g, now)) endGuess(g, now);
        });
        break;
      case 'bet':
        commit((g) => {
          if (g.phase !== 'bet' || !g.players[id] || isBot(g.players[id], id)) return false;
          const question = findQuestion(g.questionIds[g.round]);
          const chips = sanitizeBet(msg.chips, g.board, g.players[id], {
            place: question && question.type === 'place',
          });
          if (!chips) return false;
          g.bets[id] = chips;
          if (everyoneDid(g, g.bets)) endBet(g);
        });
        break;
      case 'react': {
        const emoji = reactionEmoji(msg.emoji);
        const g = gameRef.current;
        const now = Date.now();
        // Known emoji from a seated player, at most one a second each.
        if (!emoji || !g.players[id] || now - (lastReactionRef.current[id] || 0) < REACTION_GAP_MS) break;
        lastReactionRef.current[id] = now;
        const ids = Object.keys(g.players);
        // Spread players across the screen by seat, so everyone has their own spot.
        const x = 6 + ((ids.indexOf(id) + 0.5) / ids.length) * 88;
        const uid = `${id}-${now}`;
        // One bubble per player: a new reaction replaces theirs (the new key restarts the animation).
        setReactions((list) => [
          ...list.filter((r) => r.playerId !== id).slice(-(MAX_REACTIONS_ON_SCREEN - 1)),
          {uid, playerId: id, emoji, x},
        ]);
        setTimeout(() => setReactions((list) => list.filter((r) => r.uid !== uid)), REACTION_SHOW_MS);
        break;
      }
      case 'host_replaced':
        replacedRef.current = true;
        rerender();
        break;
      case 'error':
        if (msg.message === 'room-not-found' || msg.message === 'bad-host-token') {
          // The server restarted or the room expired: open a fresh one.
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
    return () => {
      window.clearTimeout(botTimerRef.current);
      socket.close();
    };
  }, []);

  // Timers: advance when the clock runs out, redraw the countdown meanwhile.
  useEffect(() => {
    const timer = setInterval(() => {
      const g = gameRef.current;
      if (replacedRef.current) return;
      const now = Date.now();
      // Ledger: if everyone already guessed, end as soon as pages finish flipping.
      if (g.phase === 'guess' && g.flipUntil && now >= g.flipUntil && canEndGuess(g, now)) {
        commit(endGuess);
        return;
      }
      if (!g.deadline) return;
      if (now >= g.deadline) {
        if (g.phase === 'guess') commit(endGuess);
        else if (g.phase === 'bet') commit(endBet);
      } else {
        rerender();
      }
    }, 250);
    return () => clearInterval(timer);
  }, []);

  const code = roomRef.current.code;
  // Built from this page's own path so the link matches whatever locale prefix
  // (or none) the host page is being served under.
  const api = apiOverride();
  const playPath =
    typeof window !== 'undefined' ? window.location.pathname.replace(/party\/host\/?$/, 'party/play') : '';
  const joinUrl =
    code && playPath
      ? `${window.location.origin}${playPath}?room=${code}${api ? `&api=${encodeURIComponent(api)}` : ''}`
      : '';

  useEffect(() => {
    if (!joinUrl) return;
    let cancelled = false;
    import('qrcode')
      .then((mod) => (mod.default || mod).toDataURL(joinUrl, {margin: 1, width: 280}))
      .then((url) => !cancelled && setQr(url))
      .catch(() => !cancelled && setQr(null));
    return () => {
      cancelled = true;
    };
  }, [joinUrl]);

  // ---------------------------------------------------------------- actions

  const dealAndStart = (g, now) => {
    const stored = readJson(RECENT_Q_KEY);
    const recent = Array.isArray(stored) ? stored : [];
    playSfx('shuffle');
    g.questionIds = pickQuestionIds(g.packs, g.rounds, Math.random, recent);
    g.dealtAt = now;
    writeJson(
      RECENT_Q_KEY,
      [...g.questionIds, ...recent.filter((id) => !g.questionIds.includes(id))].slice(0, RECENT_Q_KEEP),
    );
    g.round = 0;
    g.endRoster = undefined;
    resetCoins(g.players);
    startGuess(g, now);
  };
  const start = () =>
    commit((g, now) => {
      dealAndStart(g, now);
    });
  const skip = () =>
    commit((g, now) => {
      if (g.phase === 'guess') endGuess(g, now);
      else if (g.phase === 'bet') endBet(g);
      else return false;
    });
  const next = () => commit(nextRound);
  /** F advances: end timer on guess/bet, next question on reveal. */
  const advanceRef = useRef(() => {});
  advanceRef.current = () => {
    const phase = gameRef.current.phase;
    if (phase === 'guess' || phase === 'bet') skip();
    else if (phase === 'reveal') next();
  };
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'f' && e.key !== 'F') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      const tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      e.preventDefault();
      advanceRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const resetToLobby = () =>
    commit((g) => {
      const players = g.players;
      Object.assign(g, newGame({packs: g.packs, rounds: g.rounds, lockedNames: g.lockedNames, blockedNames: g.blockedNames}));
      g.players = players;
      resetCoins(players);
    });
  const playAgain = () =>
    commit((g, now) => {
      if (Object.keys(g.players).length < MIN_PLAYERS) return false;
      dealAndStart(g, now);
    });
  const backToMenu = () => {
    if (gameRef.current.phase === 'lobby') return;
    if (gameRef.current.phase !== 'end' && !window.confirm(t(lang, 'menuConfirm'))) return;
    resetToLobby();
  };
  const newRoom = () => {
    socketRef.current.send({type: 'leave'});
    roomRef.current = {code: null, hostToken: null};
    const {packs, rounds, lockedNames} = gameRef.current;
    gameRef.current = newGame({packs, rounds, lockedNames});
    persist();
    setQr(null);
    socketRef.current.send({type: 'create_room'});
    rerender();
  };
  const togglePack = (packId) =>
    commit((g) => {
      const on = g.packs.includes(packId);
      if (on && g.packs.length === 1) return false;
      g.packs = on ? g.packs.filter((p) => p !== packId) : [...g.packs, packId];
    });
  const setRounds = (rounds) => commit((g) => void (g.rounds = rounds));
  const setLockedNames = (locked) => {
    commit((g) => {
      if (g.lockedNames === locked) return false;
      g.lockedNames = locked;
      renameUnsafePlayers(g, lang);
    });
    // This choice becomes the default for the next room on this device.
    writeJson(HOST_PREFS_KEY, {...(readJson(HOST_PREFS_KEY) || {}), lockedNames: locked});
    sendSettings();
  };
  const addTime = () =>
    commit((g) => {
      if (!g.deadline) return false;
      g.deadline += 15000;
    });
  const kick = (playerId) => {
    const p = gameRef.current.players[playerId];
    if (!p || !window.confirm(t(lang, 'removeConfirm', {name: p.name}))) return;
    commit((g) => {
      g.blockedNames = rememberBlockedName(g.blockedNames, p.name);
    });
    if (isBot(p, playerId)) {
      commit((g, now) => {
        delete g.players[playerId];
        delete g.guesses[playerId];
        if (g.guessAt) delete g.guessAt[playerId];
        delete g.bets[playerId];
        if (g.phase === 'guess' && canEndGuess(g, now)) endGuess(g, now);
        else if (g.phase === 'bet' && everyoneDid(g, g.bets)) endBet(g);
      });
      return;
    }
    // The relay confirms with player_left (reason "kicked"), which drops the seat here.
    socketRef.current.send({type: 'kick', playerId});
  };
  const addBots = (count = 1) =>
    commit((g) => {
      let added = 0;
      for (let i = 0; i < count; i++) {
        if (!addBotSeat(g, lang)) break;
        added += 1;
      }
      return added ? undefined : false;
    });
  const toggleFullscreen = () => {
    // Only the game goes full screen, not the site navbar around it.
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else hostRef.current?.requestFullscreen?.().catch(() => {});
  };
  const takeBack = () => {
    // This window's saved state may be older than the other window's.
    const latest = readJson(HOST_KEY);
    if (latest && latest.code === roomRef.current.code && latest.game) gameRef.current = latest.game;
    replacedRef.current = false;
    const {code: roomCode, hostToken} = roomRef.current;
    socketRef.current.send({type: 'resume_host', code: roomCode, hostToken});
    rerender();
  };
  const [copied, setCopied] = useState(false);
  const copyLink = () => {
    navigator.clipboard
      ?.writeText(joinUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => {});
  };

  // ----------------------------------------------------------------- render

  const g = gameRef.current;
  const now = Date.now();
  const playerIds = Object.keys(g.players);
  const question = g.phase === 'guess' || g.phase === 'bet' || g.phase === 'reveal'
    ? findQuestion(g.questionIds[g.round])
    : null;
  const available = questionsForPacks(g.packs).length;
  const shown = localized(question, lang);
  const uniqueGuesses = new Set(Object.values(g.guesses).filter((value) => typeof value === 'number')).size;
  const boardAnswers = g.board ? g.board.filter((slot) => slot.key !== SMALLER_KEY).length : 0;

  const seatDone = (pid) =>
    g.phase === 'guess' ? g.guesses[pid] != null : g.phase === 'bet' || g.phase === 'reveal' ? g.bets[pid] != null : false;

  const seatRow = (pid) => {
    const p = g.players[pid];
    const delta = g.phase === 'reveal' && g.result ? g.result.deltas[pid] : 0;
    return (
      <li
        key={pid}
        data-done={seatDone(pid) || undefined}
        className={p.connected ? '' : styles.offline}
        style={{'--seat': p.color}}>
        <Coin kind="a1" color={p.color} avatar={p.avatar} size="sm" />
        <AnimatedBank
          coins={playerCoins(p)}
          color={p.color}
          avatar={p.avatar}
          playKey={`${g.round}-${g.phase}`}
        />
        {delta ? (
          <em className={delta > 0 ? styles.gain : styles.loss}>{delta > 0 ? `+${delta}` : delta}</em>
        ) : null}
        <span className={styles.sideName}>
          {p.name}
          {isBot(p, pid) && <span className={styles.botTag}>{t(lang, 'bot')}</span>}
          {!p.connected && <span className={styles.muted}> {t(lang, 'reconnecting')}</span>}
        </span>
        {seatDone(pid) ? <span className={styles.sideDone}>✓</span> : null}
        <button
          type="button"
          className={styles.kick}
          onClick={() => kick(pid)}
          aria-label={t(lang, 'removeName', {name: p.name})}
          title={t(lang, 'removePlayer')}>
          ×
        </button>
      </li>
    );
  };

  return (
    <div
      className={`${styles.host} ${g.phase === 'end' ? styles.hostEnd : ''}`}
      ref={hostRef}
      lang={lang === 'zh' ? 'zh-Hans' : 'en'}>
      {replacedRef.current && (
        <div className={styles.replaced} role="alertdialog" aria-labelledby="bw-replaced-title">
          <h2 id="bw-replaced-title">{t(lang, 'replacedTitle')}</h2>
          <p>{t(lang, 'replacedBody')}</p>
          <button type="button" className="button button--primary button--lg" onClick={takeBack}>
            {t(lang, 'useThisWindow')}
          </button>
        </div>
      )}
      <header className={styles.hostHeader}>
        <GamePicker gameId="wagers" lang={lang} />
        {code && (
          <span className={styles.headerCode}>
            {t(lang, 'room')} <b>{code}</b>
          </span>
        )}
        <ConnectionBadge status={status} base={base} lang={lang} />
        <LangSwitch lang={lang} setLang={setLang} />
        {g.phase !== 'lobby' && (
          <button type="button" className="button button--sm button--secondary" onClick={backToMenu}>
            {t(lang, 'menu')}
          </button>
        )}
        <button type="button" className="button button--sm button--secondary" onClick={toggleFullscreen}>
          {t(lang, 'fullScreen')}
        </button>
      </header>

      {g.phase === 'lobby' && (
        <div className={styles.lobby}>
          <section className={styles.joinPanel}>
            <p className={styles.kicker}>{t(lang, 'joinOnPhone')}</p>
            <div className={styles.bigCode}>{code || '····'}</div>
            {qr ? <img className={styles.qr} src={qr} alt={t(lang, 'qrFor', {url: joinUrl})} /> : <div className={styles.qrPlaceholder} />}
            <p className={styles.joinUrl}>{joinUrl || t(lang, 'openingRoom')}</p>
            {joinUrl && (
              <button type="button" className="button button--sm button--secondary" onClick={copyLink}>
                {t(lang, copied ? 'copied' : 'copyLink')}
              </button>
            )}
          </section>

          <section className={styles.panel}>
            <h2>
              {t(lang, 'players')} <span className={styles.muted}>{playerIds.length} / {MAX_PLAYERS}</span>
            </h2>
            {playerIds.length === 0 ? (
              <p className={styles.muted}>{t(lang, 'nobodyYet')}</p>
            ) : (
              <ul className={styles.playerList}>
                {playerIds.map((pid) => (
                  <li
                    key={pid}
                    className={g.players[pid].connected ? '' : styles.offline}
                    style={{'--seat': g.players[pid].color}}>
                    <Coin kind="a1" color={g.players[pid].color} avatar={g.players[pid].avatar} size="sm" />
                    {g.players[pid].name}
                    {isBot(g.players[pid], pid) && <span className={styles.botTag}>{t(lang, 'bot')}</span>}
                    <button
                      type="button"
                      className={styles.kick}
                      onClick={() => kick(pid)}
                      aria-label={t(lang, 'removeName', {name: g.players[pid].name})}
                      title={t(lang, 'removePlayer')}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className={styles.packRow}>
              <button
                type="button"
                className="button button--sm button--secondary"
                disabled={playerIds.length >= MAX_PLAYERS}
                onClick={() => addBots(1)}>
                {t(lang, 'addBot')}
              </button>
              <button
                type="button"
                className="button button--sm button--secondary"
                disabled={playerIds.length >= MAX_PLAYERS}
                onClick={() => addBots(3)}>
                {t(lang, 'addBots', {n: 3})}
              </button>
            </div>

            <h2>{t(lang, 'topics')}</h2>
            <div className={styles.packRow} role="group" aria-label={t(lang, 'topics')}>
              {PACKS.map((pack) => {
                const on = g.packs.includes(pack.id);
                return (
                  <button
                    key={pack.id}
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    className={`button button--sm ${styles.packChip} ${on ? styles.packChipOn : ''}`}
                    onClick={() => togglePack(pack.id)}>
                    {lang === 'zh' ? pack.titleZh : pack.title}{' '}
                    <span className={styles.muted}>({pack.questions.length})</span>
                  </button>
                );
              })}
            </div>

            <h2>{t(lang, 'names')}</h2>
            <div className={styles.packRow} role="radiogroup" aria-label={t(lang, 'names')}>
              {[true, false].map((locked) => (
                <button
                  key={String(locked)}
                  type="button"
                  role="radio"
                  aria-checked={g.lockedNames === locked}
                  className={`button button--sm ${g.lockedNames === locked ? 'button--primary' : 'button--secondary'}`}
                  onClick={() => setLockedNames(locked)}>
                  {t(lang, locked ? 'lockedNames' : 'freeNames')}
                </button>
              ))}
            </div>

            <h2>{t(lang, 'rounds')}</h2>
            <div className={styles.packRow}>
              {ROUND_CHOICES.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`button button--sm ${g.rounds === n ? 'button--primary' : 'button--secondary'}`}
                  disabled={n > available}
                  onClick={() => setRounds(n)}>
                  {n}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`button button--primary button--lg ${styles.startButton}`}
              disabled={playerIds.length < MIN_PLAYERS || status !== 'open'}
              onClick={start}>
              {t(lang, 'startGame')}
            </button>
            {playerIds.length < MIN_PLAYERS && (
              <p className={styles.muted}>{t(lang, 'needPlayers', {n: MIN_PLAYERS})}</p>
            )}
          </section>
        </div>
      )}

      {question && (
        <div className={styles.stage}>
          <div className={styles.stageMain}>
            <p className={styles.kicker}>
              {t(lang, 'questionOf', {topic: shown.topic, n: g.round + 1, total: g.questionIds.length})}
            </p>
            <div className={`${styles.questionRow} ${question.table ? styles.questionRowStack : ''}`}>
              <h1 className={styles.question}>{shown.text}</h1>
              <QuestionImage image={question.image} alt={shown.alt} lang={lang} />
              {question.cubes && (
                <div className={styles.cubeHost}>
                  <CubeStack cubes={question.cubes} height={420} />
                </div>
              )}
              {question.table && (
                <StatsTable
                  table={question.table}
                  lang={lang}
                  mode={g.phase === 'guess' ? 'flip' : 'full'}
                  roundKey={`${g.round}-${g.questionIds[g.round]}`}
                />
              )}
            </div>

            {g.phase === 'guess' && (
              <div className={styles.phaseRow}>
                <span>{t(lang, 'typeGuess')}</span>
                <Countdown msLeft={g.deadline - now} lang={lang} />
              </div>
            )}

            {(g.phase === 'bet' || g.phase === 'reveal') && (
              <>
                <div className={styles.phaseRow}>
                  {g.phase === 'bet' ? (
                    <>
                      <span>{t(lang, question.type === 'place' ? 'placeCoins' : 'placeBets')}</span>
                      <Countdown msLeft={g.deadline - now} lang={lang} />
                    </>
                  ) : (
                    <span className={styles.answer}>
                      {t(lang, 'answer')}
                      {g.result.answerLabel}
                      {unitSuffix(question, lang)}
                    </span>
                  )}
                </div>
                {question.type !== 'place' && uniqueGuesses > boardAnswers && (
                    <p className={styles.muted}>{t(lang, 'firstAnswers', {n: MAX_ANSWERS})}</p>
                  )}
                {g.phase === 'reveal' && (
                  <RevealNote
                    title={t(lang, 'curiousNote')}
                    text={noteFromResult(g.result, lang) || shown.note}
                  />
                )}
                <ol
                  className={`${styles.board} ${question.type === 'place' ? styles.placeBoard : ''}`}
                  data-density={boardDensity(g.board.length)}
                  style={{'--slots': g.board.length}}>
                  {g.board.map((slot) => {
                    const tokens = slotTokens(g.bets, g.players, slot.key);
                    const won = g.phase === 'reveal' && g.result.winner === slot.key;
                    return (
                      <li
                        key={slot.key}
                        className={`${styles.slot} ${won ? styles.slotWon : ''}`}
                        data-kind={slot.value == null ? 'smaller' : 'guess'}
                        data-place={question.type === 'place' ? 'true' : undefined}>
                        <div className={styles.cardCoins}>
                          <CoinPile tokens={tokens} lang={lang} size="sm" perch />
                        </div>
                        <div className={styles.cardFace}>
                          <span className={styles.slotOdds}>{slot.odds}:1</span>
                          {slot.key === SMALLER_KEY ? (
                            <span className={styles.slotLabel}>{t(lang, 'smallerThanAll')}</span>
                          ) : question.type === 'place' ? (
                            <span className={styles.slotLabel}>{slot.label}</span>
                          ) : (
                            <AtLeastNumber label={slot.label} className={styles.slotLabel} />
                          )}
                          {slot.detail && <span className={styles.slotDetail}>{slot.detail}</span>}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}

            <div className={styles.controls}>
              {(g.phase === 'guess' || g.phase === 'bet') && (
                <>
                  <button type="button" className="button button--secondary" onClick={addTime}>
                    {t(lang, 'addTime')}
                  </button>
                  <button type="button" className="button button--secondary" onClick={skip}>
                    {t(lang, 'endTimer')}
                  </button>
                </>
              )}
              {g.phase === 'reveal' && (
                <button type="button" className="button button--primary button--lg" onClick={next}>
                  {t(lang, g.round + 1 >= g.questionIds.length ? 'finalScores' : 'nextQuestion')}
                </button>
              )}
            </div>
          </div>
          <aside className={styles.sidePanel} aria-label={t(lang, 'players')}>
            <h2>{t(lang, 'scores')}</h2>
            <ul>{rankPlayers(g.players).map((row) => seatRow(row.playerId))}</ul>
          </aside>
        </div>
      )}

      {g.phase === 'end' && (
        <div className={styles.final}>
          <h1>{t(lang, 'finalScores')}</h1>
          <div className={styles.finalGrid}>
            <div className={styles.finalMain}>
              {(() => {
                const finished = new Set(Array.isArray(g.endRoster) ? g.endRoster : playerIds);
                const ranking = rankPlayers(
                  Object.fromEntries(Object.entries(g.players).filter(([id]) => finished.has(id))),
                );
                const podium = ranking.slice(0, 3);
                if (podium.length < 3) return null;
                return (
                  <ol className={styles.podium} aria-label={t(lang, 'topThree')}>
                    {[podium[1], podium[0], podium[2]].map((row, i) => (
                      <li key={row.playerId} data-place={[2, 1, 3][i]}>
                        <span className={styles.podiumName}>
                          <Avatar avatar={row.avatar} color={row.color} size="md" /> {row.name}
                        </span>
                        <span className={styles.podiumScore}>{t(lang, 'pts', {n: row.coins})}</span>
                        <span className={styles.podiumStep} style={{borderTopColor: row.color}}>
                          {row.rank}
                        </span>
                      </li>
                    ))}
                  </ol>
                );
              })()}
              <ol className={styles.ranking}>
                {(() => {
                  const finished = new Set(Array.isArray(g.endRoster) ? g.endRoster : playerIds);
                  const ranking = rankPlayers(
                    Object.fromEntries(Object.entries(g.players).filter(([id]) => finished.has(id))),
                  );
                  return ranking.slice(ranking.length >= 3 ? 3 : 0).map((row) => (
                    <li key={row.playerId} data-rank={row.rank}>
                      <span className={styles.rank}>{row.rank}</span>
                      <Avatar avatar={row.avatar} color={row.color} />
                      <span className={styles.scoreName}>
                        {row.name}
                        {row.bot && <span className={styles.botTag}>{t(lang, 'bot')}</span>}
                      </span>
                      <span className={styles.scoreValue}>{row.coins}</span>
                    </li>
                  ));
                })()}
              </ol>
              <div className={styles.controls}>
                <button
                  type="button"
                  className="button button--primary button--lg"
                  disabled={playerIds.length < MIN_PLAYERS}
                  onClick={playAgain}>
                  {t(lang, 'playAgain')}
                </button>
                <button type="button" className="button button--secondary button--lg" onClick={newRoom}>
                  {t(lang, 'newRoom')}
                </button>
              </div>
              <div className={styles.packRow}>
                <button
                  type="button"
                  className="button button--sm button--secondary"
                  disabled={playerIds.length >= MAX_PLAYERS}
                  onClick={() => addBots(1)}>
                  {t(lang, 'addBot')}
                </button>
                <button
                  type="button"
                  className="button button--sm button--secondary"
                  disabled={playerIds.length >= MAX_PLAYERS}
                  onClick={() => addBots(3)}>
                  {t(lang, 'addBots', {n: 3})}
                </button>
              </div>
              <section className={styles.finalNew} aria-label={t(lang, 'newPlayers')}>
                <h2>{t(lang, 'newPlayers')}</h2>
                {(() => {
                  const seen = new Set(Array.isArray(g.endRoster) ? g.endRoster : playerIds);
                  const newcomers = playerIds.filter((pid) => !seen.has(pid));
                  if (!newcomers.length) return null;
                  return (
                    <ul className={styles.playerList}>
                      {newcomers.map((pid) => (
                        <li
                          key={pid}
                          className={g.players[pid].connected ? '' : styles.offline}
                          style={{'--seat': g.players[pid].color}}>
                          <Coin kind="a1" color={g.players[pid].color} avatar={g.players[pid].avatar} size="sm" />
                          {g.players[pid].name}
                          {isBot(g.players[pid], pid) && <span className={styles.botTag}>{t(lang, 'bot')}</span>}
                          <button
                            type="button"
                            className={styles.kick}
                            onClick={() => kick(pid)}
                            aria-label={t(lang, 'removeName', {name: g.players[pid].name})}
                            title={t(lang, 'removePlayer')}>
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>
                  );
                })()}
              </section>
            </div>
            <section className={styles.finalJoin} aria-label={t(lang, 'joinOnPhone')}>
              <div className={styles.finalCode}>{code || '····'}</div>
              {qr ? (
                <img className={styles.finalQr} src={qr} alt={t(lang, 'qrFor', {url: joinUrl})} />
              ) : (
                <div className={`${styles.qrPlaceholder} ${styles.finalQr}`} />
              )}
            </section>
          </div>
        </div>
      )}
      <div className={styles.reactionLayer} aria-live="polite">
        {reactions.map((r) => {
          const p = gameRef.current.players[r.playerId];
          if (!p) return null;
          return (
            <div key={r.uid} className={styles.reaction} style={{left: `${r.x}%`}}>
              <span className={styles.reactionFace}>
                <Avatar avatar={p.avatar} color={p.color} size="lg" />
                <span className={styles.bubble} role="img" aria-label={t(lang, 'reactedBy', {name: p.name, emoji: r.emoji})}>
                  {r.emoji}
                </span>
              </span>
              <span className={styles.reactionName}>{p.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
