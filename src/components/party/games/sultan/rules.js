/**
 * City of the Sultan, variant edition (Citadels-like), pure.
 *
 * A round: secret character selection in crown order (waves of 4 at big
 * tables), an optional Pyrrhic duel, then characters are called by number
 * 0 → 13 and every card of that number takes its turn at the same time:
 * gather (2 coins, or draw 2 keep 1), use the ability, build. Conquests
 * resolve at the end of the round. A city of `goal` districts ends the game
 * after that round.
 *
 * Questions to other players (a deal, a bet, the Priest's shield) are
 * `s.prompt`: one at a time, answered on that phone or defaulted on timeout.
 * Full rules: the "City of the Sultan: Variant Rules Plan" doc.
 */

import {cue, duration, log, shuffle} from '../../core/partyCore';
import {checkAnswer, makeQuestion, normalizePools} from '../../core/mathQuestions';
import {cubesPack} from '@site/src/components/BetsAndWagers/cubesPack';
import {statsPack} from '@site/src/components/BetsAndWagers/statsPack';
import {CHARS, DISTRICT, DISTRICTS, EVENTS, FRAMES, NOBLE_CHARS, basePool, charOf, commandTierCounts} from './data';

const DRAFT_S = 25;
// Auction selection: a math round earns coins, then everyone bids at once.
// Per character a player picks: 2-pick games get twice the time.
const AUCTION_S = 120;
/** Problems per round: a short first round (+ gift below), then more when each player takes two characters. */
export const QUIZ_FIRST = 2;
export const QUIZ_N = 4;
export const QUIZ_N_DOUBLE = 6;
/** Right answers it takes to earn 1 coin. A spare one is kept for the next round (`s.quizSpare`). */
export const QUIZ_PER_COIN = 2;
export const quizCount = (s) => (s.round === 1 ? QUIZ_FIRST : s.st.picks >= 2 ? QUIZ_N_DOUBLE : QUIZ_N);
/** Free bid-purse coins on round 1 so players still get a full purse after one solve. */
const quizGift = (s) => (s.round === 1 && s.st.math !== 'off' ? 2 * s.st.picks : 0);
const TURN_S = 50;
const CALL_PAUSE_S = 2;
const PROMPT_S = 15;
const PYRRHIC_S = 15;
const DICE_S = 5;
/** How long a thrown die tumbles before it rests on its result (the drawing in Dice3D uses this too). */
export const DICE_ROLL_MS = 1100;
/** Then it lies still this long, so everyone reads the number before anything happens. */
export const DICE_READ_MS = 500;
/** Room for a slow screen to start the tumble, so the reading time is never cut short. */
const DICE_LAG_MS = 100;
const DICE_SHOW_MS = DICE_ROLL_MS + DICE_READ_MS + DICE_LAG_MS;
/** After a duel / date / conquest / extravagance result: pause so the table can read it. */
const RESULT_SHOW_S = 3;
const MAX_NUMBER = 13;

export const settingsOf = (n, raw = {}) => {
  const picks = raw.picks === 1 || raw.picks === 2 ? raw.picks : n <= 3 ? 2 : 1;
  // Sultan's Madness is built on the events, so it always has them on.
  // 'says' kept as a legacy alias for madness.
  const mode = raw.mode === 'says' || raw.mode === 'madness' ? 'madness' : 'classic';
  const events = raw.events === 'on' || mode === 'madness';
  const kinds = Object.keys(EVENTS).filter((k) => raw[k] !== false);
  const goal = [6, 7, 8, 9, 16].includes(raw.goal) ? raw.goal : n <= 3 ? 8 : 7;
  return {
    picks,
    mode,
    pool: ['classic', 'all'].includes(raw.pool) ? raw.pool : 'auto',
    events: events ? (kinds.length || mode !== 'madness' ? kinds : Object.keys(EVENTS)) : [],
    goal,
    wave: n <= 7 ? 1 : 4,
    // One district set per 8 players (ceil): 20 → 3, 64 → 8.
    // Goal 16 (4×4 cities) doubles the district pool so the longer game stays stocked.
    decks: Math.max(1, Math.ceil(n / 8)) * (goal === 16 ? 2 : 1),
    turnS: [30, 45, 60, 90, 120].includes(raw.turnSeconds) ? raw.turnSeconds : TURN_S,
    select: raw.select === 'pick' ? 'pick' : 'auction',
    math: raw.math === 'off' ? 'off' : 'on',
    mathPools: normalizePools(raw.mathPools),
    // Default on: once-per-round civil exam (one easy/medium cubes or ledger → free district).
    civil: raw.civil === 'off' ? 'off' : 'on',
    // Default on: dates / marriage only between male and female characters.
    heteroDates: raw.heteroDates !== false,
  };
};

/** True when these two characters may date under the table’s marriage rule. */
export function canDatePair(s, a, b) {
  if (!a || !b || a === b) return false;
  if (!s.st || s.st.heteroDates === false) return true;
  const ga = charOf(a) && charOf(a).gender;
  const gb = charOf(b) && charOf(b).gender;
  return Boolean(ga && gb && ga !== gb);
}

export const ownerOf = (s, card) => s.owner[card] || null;
export const numberOf = (card) => charOf(card).n;

/** District letter in seat order: A–Z, then AA, AB… (never a seat number). */
export function districtLetter(i) {
  let n = i + 1;
  let out = '';
  while (n > 0) {
    const r = (n - 1) % 26;
    out = String.fromCharCode(65 + r) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}

export const letterOf = (s, id) => (s.seats.includes(id) ? districtLetter(s.seats.indexOf(id)) : '?');

/**
 * Freeze the current phase clock across a duel / date / conquest animation.
 * Remaining ms are restored after the result has been on screen.
 */
/**
 * A timed phase must never be left without a clock: nothing would end it if
 * a player is away (and the host's skip key needs a running clock).
 */
const TIMED_PHASES = ['draft', 'auction', 'pyrrhic', 'call', 'conquest'];
const RESUME_FALLBACK_S = 15;
function resumeClock(s, ctx, held) {
  if (held > 0) s.deadline = ctx.now + held;
  else s.deadline = !s.over && TIMED_PHASES.includes(s.phase) ? ctx.now + duration(ctx, RESUME_FALLBACK_S) : 0;
}

function holdDeadline(s, ctx) {
  if (s.heldMs != null) return;
  s.heldMs = s.deadline && s.deadline > ctx.now ? s.deadline - ctx.now : 0;
}

/** Show the arena result, then `after` ('resume' | 'startCalling' | 'nextConquest'). */
function beginResultShow(s, ctx, after) {
  s.afterResult = after || 'resume';
  s.resultUntil = ctx.now + duration(ctx, RESULT_SHOW_S);
  s.deadline = s.resultUntil;
}

function finishResultShow(s, ctx) {
  const after = s.afterResult || 'resume';
  const held = s.heldMs || 0;
  s.afterResult = null;
  s.resultUntil = null;
  s.heldMs = null;
  s.rolls = [];
  // Never restart a round whose characters are already being called.
  if (after === 'startCalling' && s.phase !== 'call') return startCalling(s, ctx);
  if (after === 'nextConquest') return nextConquest(s, ctx);
  resumeClock(s, ctx, held);
  return undefined;
}

/**
 * Contested rolls (marriage / conquest / pyrrhic) or Lucky gamble: sides each
 * have a `who`. Same player may own both (dating your own pair) — keys stay
 * distinct. Tap before the 5s deadline → +1 attention; auto-launch otherwise.
 * Madness + Lucky: that side rolls twice — keep the higher, or sum if doubles.
 */
function beginDice(s, ctx, spec) {
  const [whoA, whoB] = spec.rollers || [];
  if (!whoA) return;
  const showing = s.resultUntil ? s.afterResult || 'resume' : null;
  // One throw at a time: another one waits its turn instead of replacing dice still in the air.
  if (s.dice || (showing && showing !== 'resume')) {
    s.diceQueue = [...(s.diceQueue || []), spec];
    return;
  }
  // The new dice cover the last result; left running, its clock would hold these ones back.
  if (showing) {
    s.resultUntil = null;
    s.afterResult = null;
  }
  holdDeadline(s, ctx);
  const sides = {
    a: {who: whoA, launched: false, bonus: 0, face: null, fortune: null},
  };
  if (whoB) sides.b = {who: whoB, launched: false, bonus: 0, face: null, fortune: null};
  s.dice = {
    kind: spec.kind,
    meta: spec.meta || {},
    after: spec.after,
    sides,
    deadline: ctx.now + duration(ctx, DICE_S),
    revealed: false,
  };
  // Replace the phase clock with the dice window; heldMs keeps the old remainder.
  pinDiceClock(s);
}

/**
 * While dice are out, the clock is theirs: it runs out when they roll by themselves, then when they
 * have been read. Called after every move too, since a question asked meanwhile pushes the clock back.
 */
export function pinDiceClock(s) {
  if (s.dice) s.deadline = s.dice.revealed ? s.dice.revealAt + DICE_SHOW_MS : s.dice.deadline;
}

/** Throw the next waiting dice once the table is free; one whose players or characters are gone is dropped. */
function startQueuedDice(s, ctx) {
  while (!s.over && !s.dice && !s.resultUntil && s.diceQueue && s.diceQueue.length) {
    const spec = s.diceQueue[0];
    s.diceQueue = s.diceQueue.slice(1);
    const m = spec.meta || {};
    const live = spec.rollers.every((p) => s.seats.includes(p)) && (spec.after !== 'marriage' || (ownerOf(s, m.mine) === m.suitor && ownerOf(s, m.other) === m.otherOwner));
    if (live) beginDice(s, ctx, spec);
  }
}

export const diceHasPlayer = (d, id) => Boolean(d && Object.values(d.sides || {}).some((side) => side.who === id));

export function launchDice(s, ctx, id) {
  const d = s.dice;
  if (!d || d.revealed) return false;
  // One tap launches one of your unlaunched sides (same player can own both).
  const next = Object.values(d.sides).find((side) => side.who === id && !side.launched);
  if (!next) return false;
  next.launched = true;
  next.bonus = ctx.now < d.deadline ? 1 : 0;
  if (Object.values(d.sides).every((side) => side.launched)) settleDice(s, ctx);
  return true;
}

function forceLaunchRemaining(s, ctx) {
  const d = s.dice;
  if (!d || d.revealed) return false;
  for (const side of Object.values(d.sides)) {
    if (!side.launched) {
      side.launched = true;
      side.bonus = 0;
    }
  }
  settleDice(s, ctx);
  return true;
}

/** Madness Lucky: two faces — keep the higher, or add them when they match. */
function fortuneRoll(ctx) {
  const d1 = roll(ctx);
  const d2 = roll(ctx);
  const doubles = d1 === d2;
  return {
    faces: [d1, d2],
    face: doubles ? d1 + d2 : Math.max(d1, d2),
    doubles,
    best: doubles ? null : d1 >= d2 ? 0 : 1,
  };
}

/** True when this contested side should use Lucky’s Madness fortune roll. */
function sideUsesFortune(s, d, key) {
  if (!madnessMode(s) || !d) return false;
  if (d.after === 'gamble') return true;
  if (d.after === 'marriage') {
    const card = key === 'a' ? d.meta && d.meta.mine : d.meta && d.meta.other;
    return card === 'lucky';
  }
  if (d.after === 'duel' && s.duel) {
    const card = key === 'a' ? s.duel.champA : s.duel.champB;
    return card === 'lucky';
  }
  if (d.after === 'conquest') {
    const c = s.conquests && d.meta && s.conquests[d.meta.index];
    if (!c) return false;
    const who = key === 'a' ? c.attacker : c.defender;
    return Boolean(who && (s.hold[who] || []).includes('lucky'));
  }
  return false;
}

function assignSideFace(s, ctx, d, key) {
  const side = d.sides[key];
  if (!side) return;
  if (sideUsesFortune(s, d, key)) {
    const f = fortuneRoll(ctx);
    side.face = f.face;
    side.fortune = f;
    return;
  }
  // Classic Lucky + Twins on own gamble: two dice summed into the face.
  if (d.after === 'gamble' && d.meta && d.meta.twins) {
    const d1 = roll(ctx);
    const d2 = roll(ctx);
    side.face = d1 + d2;
    side.fortune = {faces: [d1, d2], face: d1 + d2, doubles: false, best: null, twinsSum: true};
    return;
  }
  side.face = roll(ctx);
  side.fortune = null;
}

function settleDice(s, ctx) {
  const d = s.dice;
  if (!d || d.revealed) return;
  for (const key of Object.keys(d.sides)) assignSideFace(s, ctx, d, key);
  d.revealed = true;
  d.revealAt = ctx.now;
  cue(s, 'dice');
  pinDiceClock(s);
  // Leave faces on state so phones can play the 3D settle, then applyDiceOutcome via tick.
}

function sideTotal(s, key, base) {
  const side = s.dice && s.dice.sides && s.dice.sides[key];
  if (!side) return base || 0;
  return (side.face || 0) + (side.bonus || 0) + (base || 0);
}

function packDieSide(side, extra = {}) {
  if (!side) return null;
  return {
    ...extra,
    die: side.face,
    bonus: side.bonus,
    fortune: side.fortune || null,
  };
}

function resumeAfterGambleDice(s, ctx) {
  s.dice = null;
  // Another result came up meanwhile: it ends first, and gives the clock back itself.
  if (s.resultUntil) {
    s.deadline = s.resultUntil;
    return;
  }
  const held = s.heldMs || 0;
  s.heldMs = null;
  resumeClock(s, ctx, held);
}

function applyDiceOutcome(s, ctx) {
  const d = s.dice;
  if (!d || !d.sides || !d.sides.a) {
    s.dice = null;
    return;
  }
  if (d.after === 'gamble') {
    const id = d.meta && d.meta.gambler;
    const side = d.sides.a;
    const won = Math.max(0, (side.face || 0) + (side.bonus || 0) - 1);
    if (id) {
      gainGold(s, id, won);
      s.rolls = [
        {
          kind: 'lucky',
          a: packDieSide(side, {who: id, card: 'lucky', total: won}),
          at: ctx.now,
        },
      ];
      log(s, {kind: 'gamble', actor: id, n: won});
    }
    resumeAfterGambleDice(s, ctx);
    return;
  }
  if (!d.sides.b) {
    s.dice = null;
    return;
  }
  if (d.after === 'marriage') {
    const {suitor, mine, other} = d.meta || {};
    const otherOwner = d.meta.otherOwner || ownerOf(s, other);
    const chaMine = mine ? charismaOf(s, mine) : 0;
    const chaOther = other ? charismaOf(s, other) : 0;
    let a = sideTotal(s, 'a', chaMine);
    let b = sideTotal(s, 'b', chaOther);
    // Fresh faces only if the totals tied after bonuses (keep tap bonuses).
    while (a === b) {
      assignSideFace(s, ctx, d, 'a');
      assignSideFace(s, ctx, d, 'b');
      a = sideTotal(s, 'a', chaMine);
      b = sideTotal(s, 'b', chaOther);
    }
    s.rolls = [
      {
        kind: 'marriage',
        command: commandSnap(s, suitor, 'marriage'),
        a: packDieSide(d.sides.a, {who: suitor, card: mine, total: a}),
        b: packDieSide(d.sides.b, {who: otherOwner, card: other, total: b}),
        ok: a > b,
        at: ctx.now,
      },
    ];
    if (a > b && canFormMarriage(s, mine, other)) {
      linkMarriage(s, mine, other);
      cue(s, 'married');
      log(s, {kind: 'married', actor: suitor, card: mine, other});
      autoBreakCommand(s, ctx, suitor, 'marriage');
      // Invitee with a marriage command: if either dating character meets their tier, theirs breaks too.
      if (otherOwner && otherOwner !== suitor) maybeBreakCommand(s, ctx, otherOwner, 'marriage', [mine, other]);
    } else log(s, {kind: 'date_failed', actor: suitor, card: mine, other});
    s.dice = null;
    beginResultShow(s, ctx, 'resume');
    return;
  }
  if (d.after === 'conquest') {
    const c = s.conquests && s.conquests[d.meta && d.meta.index];
    if (!c) {
      s.dice = null;
      s.heldMs = null;
      return nextConquest(s, ctx);
    }
    const attack = sideTotal(s, 'a', combatOf(s, c.attacker) + combatOf(s, c.ally));
    const wall = valueOf(s, c.uid);
    const military = typeCount(s, c.defender, 'military');
    const defend = sideTotal(s, 'b', combatOf(s, c.defender) + combatOf(s, c.defAlly) + wall + military);
    s.rolls = [
      {
        kind: 'conquest',
        command: commandSnap(s, c.attacker, 'conquest'),
        a: packDieSide(d.sides.a, {
          who: c.attacker,
          ally: c.ally,
          cards: (s.hold[c.attacker] || []).filter((k) => s.revealed[k]),
          allyCards: c.ally ? (s.hold[c.ally] || []).filter((k) => s.revealed[k]) : [],
          total: attack,
        }),
        b: packDieSide(d.sides.b, {
          who: c.defender,
          ally: c.defAlly,
          cards: (s.hold[c.defender] || []).filter((k) => s.revealed[k]),
          allyCards: c.defAlly ? (s.hold[c.defAlly] || []).filter((k) => s.revealed[k]) : [],
          wall,
          military,
          total: defend,
        }),
        card: s.cards[c.uid],
        won: attack > defend && !blocksDup(s, c.attacker, s.cards[c.uid]),
        at: ctx.now,
      },
    ];
    s.dice = null;
    if (attack > defend && !blocksDup(s, c.attacker, s.cards[c.uid])) {
      // Value (incl. Scholar invest) before ownership changes — ally tier check uses it too.
      const uid = c.uid;
      const taken = s.cards[uid];
      moveDistrict(s, c.defender, c.attacker, uid);
      cue(s, 'conquered');
      log(s, {kind: 'conquered', actor: c.attacker, target: c.defender, card: taken});
      noteHit(s, c.defender, {
        kind: 'conquered',
        actor: c.attacker,
        card: taken,
        roles: (s.hold[c.attacker] || []).filter((k) => s.revealed[k]),
      });
      autoBreakCommand(s, ctx, c.attacker, 'conquest');
      // Attack ally: same district can break their Conquest if its value covers their tier.
      if (c.ally) maybeBreakConquestByDistrict(s, ctx, c.ally, uid);
    } else log(s, {kind: 'held', actor: c.defender, target: c.attacker, card: s.cards[c.uid]});
    beginResultShow(s, ctx, 'nextConquest');
    return;
  }
  if (d.after === 'duel') {
    if (!s.duel) {
      s.dice = null;
      s.heldMs = null;
      return;
    }
    const {a, b, bet, champA, champB} = s.duel;
    const combatA = champA && charOf(champA) ? charOf(champA).combat : 0;
    const combatB = champB && charOf(champB) ? charOf(champB).combat : 0;
    let ra = sideTotal(s, 'a', combatA);
    let rb = sideTotal(s, 'b', combatB);
    while (ra === rb) {
      assignSideFace(s, ctx, d, 'a');
      assignSideFace(s, ctx, d, 'b');
      ra = sideTotal(s, 'a', combatA);
      rb = sideTotal(s, 'b', combatB);
    }
    const [win, loseCard, lose] = ra > rb ? [a, champB, b] : [b, champA, a];
    s.gold[a] -= bet;
    s.gold[b] -= bet;
    const pot = gainCommandGold(s, win, bet * 2);
    s.rolls = [
      {
        kind: 'pyrrhic',
        command: commandSnap(s, a, 'pyrrhic'),
        a: packDieSide(d.sides.a, {who: a, card: champA, total: ra}),
        b: packDieSide(d.sides.b, {who: b, card: champB, total: rb}),
        lost: loseCard,
        at: ctx.now,
      },
    ];
    if (lose && loseCard) removeCard(s, lose, loseCard);
    log(s, {kind: 'duel', actor: win, target: lose, card: loseCard, n: pot});
    autoBreakCommand(s, ctx, a, 'pyrrhic');
    // Challenged player with a Pyrrhic: if a champion on the field meets their tier, theirs breaks too.
    maybeBreakCommand(s, ctx, b, 'pyrrhic', [champA, champB].filter(Boolean));
    cue(s, 'duel_end');
    s.duel = null;
    s.dice = null;
    beginResultShow(s, ctx, 'startCalling');
  }
}
export const statOf = (card, stat) => charOf(card)[stat];

const madnessMode = (s) => Boolean(s.st && (s.st.mode === 'madness' || s.st.mode === 'says'));

/**
 * Effective Charisma. In Sultan's Madness, the Weaver grants +4 Charisma to
 * your other character (not to the Weaver herself).
 */
export function charismaOf(s, key) {
  const c = charOf(key);
  if (!c) return 0;
  let n = c.charisma || 0;
  if (key !== 'weaver' && madnessMode(s)) {
    const who = ownerOf(s, key);
    if (who && (s.hold[who] || []).includes('weaver')) n += 4;
  }
  return n;
}

/** Coins to hand out for Extravagance: sum of Charisma, doubled if you hold the King. */
export function extravaganceTotal(s, id) {
  const base = (s.hold[id] || []).reduce((n, k) => n + charismaOf(s, k), 0);
  return (s.hold[id] || []).includes('king') ? base * 2 : base;
}

/** Coins gained this character-call (income, effects, gifts) — shown as +N beside the purse. */
function resetTurnGains(s) {
  s.turnGain = Object.fromEntries((s.seats || []).map((id) => [id, 0]));
}

function gainGold(s, id, n) {
  const amt = Math.max(0, Math.floor(Number(n) || 0));
  if (!amt || !id) return 0;
  s.gold[id] = (s.gold[id] || 0) + amt;
  if (!s.turnGain) s.turnGain = {};
  s.turnGain[id] = (s.turnGain[id] || 0) + amt;
  return amt;
}

/** Madness Merchant: coins from Sultan-command events are doubled while you hold that agent. */
function holdsMerchant(s, id) {
  return madnessMode(s) && Boolean(id) && (s.hold[id] || []).includes('merchant');
}

/**
 * Pay coins that come from a Sultan command / command event (reward, refuse bribe,
 * duel pot, ally hire, Extravagance gift, …). Merchant Madness doubles the take.
 */
function gainCommandGold(s, id, n) {
  const amt = Math.max(0, Math.floor(Number(n) || 0));
  if (!amt || !id) return 0;
  return gainGold(s, id, holdsMerchant(s, id) ? amt * 2 : amt);
}

/**
 * Madness + King: after handing out Extravagance gifts, the issuer loses every coin
 * they still hold (command reward is paid afterward by completeCommand).
 */
function extravaganceKingRuin(s, id) {
  if (!madnessMode(s) || !(s.hold[id] || []).includes('king')) return;
  const lost = s.gold[id] || 0;
  if (lost <= 0) return;
  s.gold[id] = 0;
  log(s, {kind: 'king_ruin', actor: id, n: lost});
}

/**
 * Madness Thief: after a successful rob of `n` coins, the poorest half of
 * the other players (excluding the victim) each gain `n`. Auto-breaks Extravagance.
 */
function applyRobinHood(s, ctx, thief, victim, n) {
  if (!madnessMode(s) || !thief || n <= 0) return;
  const others = activeSeats(s)
    .filter((p) => p !== thief && p !== victim)
    .sort((a, b) => (s.gold[a] || 0) - (s.gold[b] || 0) || String(a).localeCompare(String(b)));
  const k = Math.floor(others.length / 2);
  const recipients = others.slice(0, k);
  for (const p of recipients) gainGold(s, p, n);
  if (recipients.length) log(s, {kind: 'robin', actor: thief, n, score: recipients.length});
  autoBreakCommand(s, ctx, thief, 'extravagance');
}

/** Soft / turn Extravagance: bank gifts → optional King ruin → break the card. */
function resolveExtravagance(s, ctx, id, gifts) {
  const total = extravaganceTotal(s, id);
  const sum = Object.entries(gifts || {}).reduce(
    (n, [p, v]) => n + (p !== id && s.seats.includes(p) ? Math.max(0, Math.floor(Number(v) || 0)) : 0),
    0,
  );
  if (sum !== total) return false;
  for (const [p, v] of Object.entries(gifts || {})) {
    if (p !== id && s.seats.includes(p)) gainCommandGold(s, p, v);
  }
  log(s, {kind: 'extravagance', actor: id, n: total});
  extravaganceKingRuin(s, id);
  holdDeadline(s, ctx);
  s.rolls = [
    {
      kind: 'extravagance',
      command: commandSnap(s, id, 'extravagance'),
      a: {who: id, total, cards: (s.hold[id] || []).filter((k) => s.revealed[k])},
      gifts: Object.fromEntries(Object.entries(gifts || {}).filter(([p, v]) => p !== id && s.seats.includes(p) && v > 0)),
      at: ctx.now,
    },
  ];
  cue(s, 'extravagance');
  autoBreakCommand(s, ctx, id, 'extravagance');
  beginResultShow(s, ctx, 'resume');
  return true;
}

/** Spouse list for a character (`married` is a string or, for Twins×2, an array). */
export function partnersOf(s, key) {
  const m = s.married && s.married[key];
  if (!m) return [];
  return Array.isArray(m) ? m.filter(Boolean) : [m];
}

/** Every character that travels together when this one is picked (Twins + both spouses). */
export function marriageBundle(s, key) {
  const seen = new Set();
  const q = [key];
  while (q.length) {
    const k = q.shift();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    for (const p of partnersOf(s, k)) if (!seen.has(p)) q.push(p);
  }
  return [...seen];
}

/** Twins in Madness may hold a second spouse; everyone else is one-and-done. */
function canAcceptSpouse(s, key) {
  const n = partnersOf(s, key).length;
  if (n === 0) return true;
  return key === 'twins' && madnessMode(s) && n < 2;
}

export function canFormMarriage(s, a, b) {
  if (!a || !b || a === b || !s.owner[a] || !s.owner[b]) return false;
  const na = partnersOf(s, a).length;
  const nb = partnersOf(s, b).length;
  if (na === 0 && nb === 0) return true;
  if (na > 0 && nb > 0) return false;
  if (na === 1 && nb === 0) return a === 'twins' && madnessMode(s);
  if (nb === 1 && na === 0) return b === 'twins' && madnessMode(s);
  return false;
}

function writePartners(s, key, list) {
  if (!list.length) delete s.married[key];
  else if (list.length === 1) s.married[key] = list[0];
  else s.married[key] = list;
}

function linkMarriage(s, a, b) {
  s.married = {...s.married};
  writePartners(s, a, [...partnersOf(s, a), b]);
  writePartners(s, b, [...partnersOf(s, b), a]);
}

function clearMarriageFor(s, key) {
  s.married = {...s.married};
  for (const p of partnersOf(s, key)) writePartners(s, p, partnersOf(s, p).filter((x) => x !== key));
  delete s.married[key];
}

/** Characters taken from `available` when `key` is drafted/won (includes all spouses). */
function takeMarriageGroup(s, key, available) {
  const avail = new Set(available);
  return marriageBundle(s, key).filter((k) => avail.has(k));
}

/** Lowest-number character in a marriage group still on the board (shared bid key). */
function marriageLotPrimary(s, key, available) {
  const take = takeMarriageGroup(s, key, available);
  if (!take.length) return null;
  return [...take].sort((a, b) => (numberOf(a) ?? 99) - (numberOf(b) ?? 99) || String(a).localeCompare(String(b)))[0];
}

/**
 * Collapse bids so a married pair/trio is one lot: any partner key maps to the
 * primary, amounts on the same couple add up.
 */
export function collapseCoupleBids(s, raw, lots) {
  const avail = lots || (s.auction && s.auction.lots) || [];
  const out = {};
  for (const [key, v] of Object.entries(raw || {})) {
    const n = Math.floor(Number(v) || 0);
    if (n <= 0) continue;
    const primary = marriageLotPrimary(s, key, avail);
    if (!primary) continue;
    out[primary] = (out[primary] || 0) + n;
  }
  return out;
}

/** Draft/auction pick slots: 1-pick → 1 (spouses free); 2-pick → min(2, group size). */
function marriagePickCost(s, take) {
  if (s.st.picks >= 2 && take.length > 1) return Math.min(s.st.picks, take.length);
  return 1;
}
const cardOf = (s, uid) => DISTRICT[s.cards[uid]];
export const valueOf = (s, uid) => cardOf(s, uid).cost + (s.invest[uid] || 0);
const has = (s, id, key) => s.city[id].some((u) => s.cards[u] === key);
/** Goal 16: cities may hold duplicate district names. */
export const allowsDupDistricts = (s) => Boolean(s.st && s.st.goal === 16);
/** True when this city already has that district name and duplicates are banned. */
const blocksDup = (s, id, key) => !allowsDupDistricts(s) && has(s, id, key);
const roll = (ctx) => 1 + Math.floor(ctx.rng() * 6);
export const neighbours = (s, id) => {
  const i = s.seats.indexOf(id);
  const n = s.seats.length;
  return n < 2 ? [] : [...new Set([s.seats[(i + n - 1) % n], s.seats[(i + 1) % n]])].filter((p) => p !== id);
};

export function setupSultan(seats, ctx, raw = {}) {
  const n = seats.length;
  const st = settingsOf(n, raw);
  const s = {
    seats,
    st,
    gold: {},
    hand: {},
    city: {},
    cards: {},
    invest: {},
    deck: [],
    crown: seats[Math.floor(ctx.rng() * n)],
    round: 0,
    lastRound: false,
    firstDone: null,
    removed: [],
    married: {},
    priestUsed: false,
    reserved: {},
    hold: {},
    owner: {},
    revealed: {},
    prompt: null,
    rolls: [],
    log: [],
    cues: [],
  };
  let uid = 0;
  for (let d = 0; d < st.decks; d++) {
    for (const [key, , , copies] of DISTRICTS) {
      for (let c = 0; c < copies; c++) {
        s.cards[uid] = key;
        s.deck.push(uid);
        uid += 1;
      }
    }
  }
  s.deck = shuffle(s.deck, ctx.rng);
  for (const id of seats) {
    s.gold[id] = 2;
    s.hand[id] = s.deck.splice(0, 4);
    s.city[id] = [];
  }
  cue(s, 'welcome');
  startRound(s, ctx);
  return s;
}

/** Seats from the crown holder round the table, without players who are out. */
function crownOrder(s) {
  const i = Math.max(0, s.seats.indexOf(s.crown));
  return [...s.seats.slice(i), ...s.seats.slice(0, i)].filter((id) => !isOut(s, id));
}

/** This round's pool: the table's characters, minus removed ones, topped up with Citizens. */
function roundPool(s) {
  const n = Math.max(1, activeSeats(s).length);
  const pool = basePool(n, s.st.pool, s.st.picks).filter((k) => !s.removed.includes(k));
  let extra = 4;
  while (pool.length < n * s.st.picks + 2) {
    const key = `citizen${extra}`;
    extra += 1;
    if (!s.removed.includes(key)) pool.push(key);
  }
  return pool;
}

/** Max free practice questions per player per round. */
export const PRACTICE_MAX = 10;

function blankPractice() {
  return {score: 0, asked: 0, q: null, last: null};
}

function resetPractice(s) {
  s.practice = Object.fromEntries(s.seats.map((id) => [id, blankPractice()]));
}

/** Once-per-round civil exam: one easy or medium cubes/ledger question; exact → free district. */
function blankCivil() {
  return {used: false, pack: null, q: null, last: null, won: false, reward: null};
}

function resetCivil(s) {
  s.civil = Object.fromEntries(s.seats.map((id) => [id, blankCivil()]));
}

function ensureCivil(s, id) {
  if (!s.civil) resetCivil(s);
  if (!s.civil[id]) s.civil[id] = blankCivil();
  return s.civil[id];
}

function civilBand(pack, lo, hi) {
  return (pack.questions || []).filter((q) => {
    const d = Number(q.difficulty) || 0;
    return d >= lo && d < hi;
  });
}

function civilSnap(q) {
  return {
    id: q.id,
    difficulty: q.difficulty,
    text: q.text,
    textZh: q.textZh,
    answer: String(q.answer),
    unit: q.unit || '',
    unitZh: q.unitZh || '',
    cubes: q.cubes || null,
    table: q.table || null,
  };
}

function pickCivilQ(rng) {
  const packs = [cubesPack, statsPack];
  const order = rng() < 0.5 ? packs : [packs[1], packs[0]];
  for (const pack of order) {
    const easy = civilBand(pack, 1, 2);
    const medium = civilBand(pack, 2, 3);
    const pool = rng() < 0.5 ? easy : medium;
    const fallback = pool.length ? pool : easy.length ? easy : medium;
    if (!fallback.length) continue;
    return {
      pack: pack.id,
      q: civilSnap(fallback[Math.floor(rng() * fallback.length)]),
    };
  }
  return null;
}

/** Exact numeric match (civil exam — closest does not count). */
function exactCivilAnswer(q, value) {
  if (!q) return false;
  const want = Number(String(q.answer).replace(/,/g, '').replace(/−/g, '-'));
  const got = Number(
    String(value == null ? '' : value)
      .trim()
      .replace(/,/g, '')
      .replace(/−/g, '-'),
  );
  return Number.isFinite(want) && Number.isFinite(got) && got === want;
}

/** Same idle window as practice; hidden once this round’s chance is spent. */
export function canCivilExam(s, id) {
  if (!s.st || s.st.civil === 'off') return false;
  if (!canPractice(s, id)) return false;
  const c = ensureCivil(s, id);
  return !c.used;
}

/** Open or resume the civil exam (locks the one question for this attempt). */
export function startCivilExam(s, ctx, id) {
  if (!canCivilExam(s, id)) return false;
  const c = ensureCivil(s, id);
  if (c.q) return true;
  const picked = pickCivilQ(ctx.rng);
  if (!picked) return false;
  c.pack = picked.pack;
  c.q = picked.q;
  c.last = null;
  c.won = false;
  c.reward = null;
  return true;
}

/** Answer the civil question; exact → free district, wrong ends the chance. */
export function answerCivilExam(s, ctx, id, value) {
  if (!canCivilExam(s, id)) return false;
  const c = ensureCivil(s, id);
  if (!c.q) {
    if (!startCivilExam(s, ctx, id)) return false;
  }
  const q = c.q;
  if (!q) return false;
  const ok = exactCivilAnswer(q, value);
  c.last = {
    ok,
    given: value == null ? '' : String(value),
    a: q.answer,
    text: q.text,
    textZh: q.textZh,
    unit: q.unit,
    unitZh: q.unitZh,
  };
  c.used = true;
  c.q = null;
  tallyMath(s, id, ok, 'civil', {text: q.text, textZh: q.textZh, given: c.last.given, a: q.answer});
  if (!ok) {
    log(s, {kind: 'civil_fail', actor: id});
    return true;
  }
  c.won = true;
  const [uid] = draw(s, 1);
  if (uid) {
    s.hand[id].push(uid);
    c.reward = {kind: 'card', uid, key: s.cards[uid]};
  } else {
    gainGold(s, id, 1);
    c.reward = {kind: 'gold', n: 1};
  }
  log(s, {kind: 'civil', actor: id, card: c.reward.kind === 'card' ? c.reward.key : null});
  return true;
}

/**
 * Idle-phone math: while you are not the one who must act, solve up to
 * PRACTICE_MAX free problems. At round end, practicers are ranked by score;
 * place p (1-based) among n practicers earns max(0, min(n, 5) - p + 1) coins
 * (1st capped at 5). A perfect PRACTICE_MAX/PRACTICE_MAX adds +1 coin.
 */
export function canPractice(s, id) {
  if (!s.st || s.over || !s.seats.includes(id) || isOut(s, id)) return false;
  if (s.dice) return false;
  if (s.prompt && s.prompt.to === id) return false;
  if (s.phase === 'draft' && picksLeft(s, id) > 0) return false;
  if (s.phase === 'auction') {
    if (quizLeft(s, id) > 0) return false;
    if (!hasBid(s, id)) return false;
  }
  if (s.phase === 'pyrrhic' && canUseEvent(s, id, commandFor(s, id, 'pyrrhic'))) return false;
  if (s.phase === 'call' && s.turn && s.turn.cards.some((k) => acting(s, id, k))) return false;
  return ['draft', 'auction', 'pyrrhic', 'call', 'conquest'].includes(s.phase);
}

function ensurePractice(s, id) {
  if (!s.practice) resetPractice(s);
  if (!s.practice[id]) s.practice[id] = blankPractice();
  if (s.practice[id].asked == null) s.practice[id].asked = 0;
  return s.practice[id];
}

const practiceDone = (p) => (p.asked || 0) >= PRACTICE_MAX;

/** Open practice (or keep the current problem). Returns true when a new question was dealt. */
export function startPractice(s, ctx, id) {
  if (!canPractice(s, id)) return false;
  const p = ensurePractice(s, id);
  if (practiceDone(p) || p.q) return false;
  p.q = makeQuestion(s.st.mathPools, ctx.rng);
  p.last = null;
  return true;
}

const MATH_HISTORY_MAX = 40;

/** Per-seat math tally for the end screens: totals, per round, per source, recent answers. */
function tallyMath(s, id, ok, src, entry) {
  if (!s.mathStats) s.mathStats = {};
  const m = s.mathStats[id] || (s.mathStats[id] = {ok: 0, wrong: 0, rounds: {}, src: {}, history: []});
  const key = ok ? 'ok' : 'wrong';
  m[key] += 1;
  const r = m.rounds[s.round] || (m.rounds[s.round] = {ok: 0, wrong: 0});
  r[key] += 1;
  const bySrc = m.src[src] || (m.src[src] = {ok: 0, wrong: 0});
  bySrc[key] += 1;
  m.history = [...m.history, {...entry, ok, src, round: s.round}].slice(-MATH_HISTORY_MAX);
}

/** Host float: wrong math (practice or bid quiz) over that seat’s city. */
function pushMathMiss(s, id, q, given) {
  if (!q) return;
  s.mathMissSeq = (s.mathMissSeq || 0) + 1;
  s.mathMiss = [
    ...(s.mathMiss || []).slice(-15),
    {
      seq: s.mathMissSeq,
      id,
      lines: q.lines,
      given: given == null ? '' : String(given),
      a: q.a,
    },
  ];
}

/** One free practice answer; right answers raise this round’s practice score. Caps at PRACTICE_MAX. */
export function answerPractice(s, ctx, id, value) {
  if (!canPractice(s, id)) return false;
  const p = ensurePractice(s, id);
  if (practiceDone(p)) return false;
  if (!p.q) p.q = makeQuestion(s.st.mathPools, ctx.rng);
  const ok = checkAnswer(p.q, value);
  p.last = {
    ok,
    given: value == null ? '' : String(value),
    a: p.q.a,
    lines: p.q.lines,
    pool: p.q.pool,
  };
  p.asked = (p.asked || 0) + 1;
  tallyMath(s, id, ok, 'practice', {lines: p.q.lines, given: p.last.given, a: p.q.a});
  if (ok) p.score += 1;
  else pushMathMiss(s, id, p.q, value);
  p.q = practiceDone(p) ? null : makeQuestion(s.st.mathPools, ctx.rng);
  return true;
}

/** Pay coins to this round’s practicers; call once at endRound before the next round. */
function payPractice(s) {
  s.practicePayout = {};
  if (!s.practice) return;
  const order = crownOrder(s);
  const ranked = order
    .filter((id) => (s.practice[id] && s.practice[id].score > 0))
    .sort((a, b) => s.practice[b].score - s.practice[a].score || order.indexOf(a) - order.indexOf(b));
  const n = ranked.length;
  if (!n) return;
  const cap = Math.min(n, 5);
  ranked.forEach((id, i) => {
    let reward = Math.max(0, cap - i);
    const p = s.practice[id];
    const perfect = (p.asked || 0) >= PRACTICE_MAX && p.score >= PRACTICE_MAX;
    if (perfect) reward += 1;
    if (reward < 1) return;
    gainGold(s, id, reward);
    s.practicePayout[id] = {
      n: reward,
      rank: i + 1,
      of: n,
      score: p.score,
      asked: p.asked || 0,
      perfect,
      round: s.round,
    };
    log(s, {kind: 'practice', actor: id, n: reward, score: p.score});
  });
}

function startRound(s, ctx) {
  s.round += 1;
  resetPractice(s);
  resetCivil(s);
  resetTurnGains(s);
  s.hold = Object.fromEntries(s.seats.map((id) => [id, []]));
  s.owner = {};
  s.revealed = {};
  s.priestUsed = false;
  s.silenced = [];
  s.robbed = {};
  s.conquests = [];
  s.prompt = null;
  s.rolls = [];
  s.turn = null;
  s.calling = -1;
  let pool = roundPool(s);
  // Public: which characters are in this round (the Fighter guesses among them).
  s.poolKeys = [...pool];
  // The Princess's reserved character comes first, free and on top of the picks.
  for (const [id, key] of Object.entries(s.reserved)) {
    if (pool.includes(key) && s.seats.includes(id)) {
      const pair = takeMarriageGroup(s, key, pool);
      pool = pool.filter((k) => !pair.includes(k));
      for (const k of pair) giveCard(s, id, k);
    }
  }
  s.reserved = {};
  s.plans = {};
  dealCommands(s, ctx);
  cue(s, 'round_start');
  if (s.st.select === 'auction') return startQuiz(s, ctx, pool);
  s.draft = {order: crownOrder(s), pos: 0, wave: [], available: shuffle(pool, ctx.rng), picked: {}};
  s.phase = 'draft';
  cue(s, 'draft');
  return nextWave(s, ctx);
}

// ------------------------------------------------------------------ auction selection
//
// Instead of picking in turn, everyone gets one shared window (AUCTION_S per
// pick: 2 min, or 4 min when each player takes two characters): first
// quizCount problems (+1 gold per 2 right; round 1 also gifts coins), then
// secret bids. Finishing the math early leaves more time to bid. You may bid
// any amount of your treasure gold. Highest bid wins; ties → crown first,
// then seat order. Only winners pay; passing is free. Citizens are
// not auctioned: they are what you get when you win nothing.

/** Personal rosters: each player starts with this many characters to bid on, and unlocks more every round. */
export const ROSTER_START = 4;
export const ROSTER_STEP = 2;

/**
 * Characters this player may bid on this round. `s.roster[id]` is their own
 * random record ({from: first auction round, keys}) and only ever grows, so
 * nobody faces the whole cast at once. Characters missing this round (reserved
 * or removed) do not count toward the target. A married partner comes along,
 * since a couple is one lot.
 */
function openRoster(s, ctx, id, lots) {
  if (!s.roster) s.roster = {};
  const r = s.roster[id] || (s.roster[id] = {from: s.round, keys: []});
  const target = ROSTER_START + ROSTER_STEP * (s.round - r.from);
  const missing = target - r.keys.filter((k) => lots.includes(k)).length;
  const added = missing > 0 ? shuffle(lots.filter((k) => !r.keys.includes(k)), ctx.rng).slice(0, missing) : [];
  // Unlocked this round, to stand out on the phone (nothing stands out in the first round: all are new).
  r.fresh = r.keys.length ? added : [];
  r.keys = [...r.keys, ...added];
  const open = new Set(r.keys.flatMap((k) => (lots.includes(k) ? takeMarriageGroup(s, k, lots) : [])));
  return lots.filter((k) => open.has(k));
}

/** The lots this player sees and may bid on (all of them in auctions saved before rosters). */
export const lotsFor = (s, id) => (s.auction && s.auction.open && s.auction.open[id]) || (s.auction && s.auction.lots) || [];

const isCitizen = (k) => /^citizen/.test(k);
const newQuiz = (s, ctx) => (s.st.math === 'off' ? [] : Array.from({length: quizCount(s)}, () => ({...makeQuestion(s.st.mathPools, ctx.rng), state: null})));

function startQuiz(s, ctx, pool) {
  s.phase = 'auction';
  const gift = quizGift(s);
  const earned = {};
  for (const id of activeSeats(s)) {
    earned[id] = gift;
    if (gift > 0) gainGold(s, id, gift);
  }
  const lots = shuffle(pool.filter((k) => !isCitizen(k)), ctx.rng);
  s.auction = {
    lots,
    open: Object.fromEntries(activeSeats(s).map((id) => [id, openRoster(s, ctx, id, lots)])),
    citizens: pool.filter(isCitizen),
    quiz: Object.fromEntries(activeSeats(s).map((id) => [id, newQuiz(s, ctx)])),
    earned,
    // Quiz coins are already in treasure; used to migrate mid-game auctions from the old purse model.
    goldSynced: true,
    bids: {},
    won: {},
  };
  s.deadline = ctx.now + duration(ctx, AUCTION_S * s.st.picks);
  cue(s, 'draft');
  return undefined;
}

/** Math problems this player has not answered yet (0 once done, or outside the auction). */
export const quizLeft = (s, id) => (s.phase === 'auction' && s.auction.quiz[id] ? s.auction.quiz[id].filter((q) => !q.state).length : 0);

/** One try per problem: every QUIZ_PER_COIN right ones earn 1 gold into your treasure (and the round counter). */
export function answerQuiz(s, ctx, id, index, value) {
  const q = s.phase === 'auction' && s.auction.quiz[id] && s.auction.quiz[id][index];
  if (!q || q.state) return false;
  q.given = value == null ? '' : String(value);
  q.state = checkAnswer(q, value) ? 'ok' : 'wrong';
  tallyMath(s, id, q.state === 'ok', 'quiz', {lines: q.lines, given: q.given, a: q.a});
  if (q.state === 'ok') {
    if (!s.quizSpare) s.quizSpare = {};
    s.quizSpare[id] = (s.quizSpare[id] || 0) + 1;
    if (s.quizSpare[id] >= QUIZ_PER_COIN) {
      s.quizSpare[id] = 0;
      s.auction.earned[id] = (s.auction.earned[id] || 0) + 1;
      gainGold(s, id, 1);
    }
  } else pushMathMiss(s, id, q, value);
  return true;
}

/** Old auctions kept quiz coins only in `earned` — fold them into treasure once. */
function syncAuctionGold(s) {
  if (!s.auction || s.auction.goldSynced) return;
  if (s.st.math !== 'off') {
    for (const id of activeSeats(s)) {
      const n = s.auction.earned[id] || 0;
      if (n > 0) gainGold(s, id, n);
    }
  }
  s.auction.goldSynced = true;
}

/** Coins this player may bid: their full treasure. */
export const bidCap = (s, id) => {
  syncAuctionGold(s);
  return Math.max(0, s.gold[id] || 0);
};
export const hasBid = (s, id) => s.phase === 'auction' && Boolean(s.auction.bids[id]);
/** Bidding opens for a player once their math is done. */
export const canBid = (s, id) => s.phase === 'auction' && s.seats.includes(id) && !isOut(s, id) && quizLeft(s, id) === 0;

/** Clean a bid message into {key: amount}, or null if it breaks a rule. */
export function cleanBids(s, id, raw) {
  const lots = lotsFor(s, id);
  for (const [key, v] of Object.entries(raw || {})) {
    const n = Math.floor(Number(v) || 0);
    if (n <= 0) continue;
    if (!marriageLotPrimary(s, key, lots)) return null;
  }
  const bids = collapseCoupleBids(s, raw, lots);
  if (Object.values(bids).reduce((a, b) => a + b, 0) > bidCap(s, id)) return null;
  return bids;
}

/** Place (or change) bids; the auction closes once everyone has bid, or at the deadline. */
export function placeBids(s, ctx, id, raw) {
  if (!canBid(s, id)) return false;
  const bids = cleanBids(s, id, raw);
  if (!bids) return false;
  s.auction.bids[id] = bids;
  if (activeSeats(s).every((p) => s.auction.bids[p])) resolveAuction(s, ctx);
  return true;
}

// ------------------------------------------------------------------ late joiners

/**
 * A player who joins mid-game gets a seat with the starting coins and hand.
 * During an auction they join it at once (with their own problems); in a
 * pick draft or later in the round they wait for the next round.
 */
export function joinLate(s, ctx, id) {
  if (s.over || s.seats.includes(id)) return false;
  s.seats = [...s.seats, id];
  s.gold[id] = 2;
  s.hand[id] = s.deck.splice(0, 4);
  s.city[id] = [];
  s.hold[id] = [];
  if (s.phase === 'auction' && s.auction) {
    s.auction.quiz[id] = newQuiz(s, ctx);
    if (s.auction.open) s.auction.open[id] = openRoster(s, ctx, id, s.auction.lots);
    const gift = quizGift(s);
    s.auction.earned[id] = gift;
    if (gift > 0) gainGold(s, id, gift);
  }
  if (s.practice) s.practice[id] = blankPractice();
  if (s.civil) s.civil[id] = blankCivil();
  log(s, {kind: 'joined', actor: id});
  return true;
}

function resolveAuction(s, ctx) {
  syncAuctionGold(s);
  const a = s.auction;
  const order = crownOrder(s);
  const left = Object.fromEntries(s.seats.map((id) => [id, s.st.picks]));
  const won = Object.fromEntries(s.seats.map((id) => [id, []]));
  const paid = Object.fromEntries(s.seats.map((id) => [id, 0]));
  let lots = [...a.lots];
  // Married partners share one lot: merge any partner-keyed bids onto the primary.
  for (const id of s.seats) {
    if (a.bids[id]) a.bids[id] = collapseCoupleBids(s, a.bids[id], a.lots);
  }
  const entries = s.seats
    .flatMap((id) => Object.entries(a.bids[id] || {}).map(([key, n]) => ({id, key, n})))
    .sort((x, y) => y.n - x.n || order.indexOf(x.id) - order.indexOf(y.id));
  // All bids on each lot (for the phone’s short reveal animation).
  const lotBids = {};
  for (const {id, key, n} of entries) (lotBids[key] ||= []).push({id, n});
  for (const {id, key, n} of entries) if (n > 0) notePick(s, id, key);
  const revealLots = [];
  const awarded = new Set();
  for (const {id, key, n} of entries) {
    const purse = (s.gold[id] || 0) - paid[id];
    if (!lots.includes(key) || left[id] < 1 || purse < n) continue;
    const take = takeMarriageGroup(s, key, lots);
    if (!take.length) continue;
    const cost = marriagePickCost(s, take);
    // Same rule as the pick draft: in 2-pick games a married group needs that many picks.
    if (cost > left[id]) continue;
    const primary = marriageLotPrimary(s, key, take) || key;
    lots = lots.filter((k) => !take.includes(k));
    for (const k of take) giveCard(s, id, k);
    left[id] -= cost;
    paid[id] += n;
    // One win record for the couple: paid on the primary, spouses listed with paid 0.
    won[id].push({key: primary, paid: n, take: [...take]});
    for (const k of take) if (k !== primary) won[id].push({key: k, paid: 0, with: primary});
    if (!awarded.has(primary)) {
      awarded.add(primary);
      for (const k of take) awarded.add(k);
      revealLots.push({
        key: primary,
        bids: lotBids[primary] || lotBids[key] || [],
        winner: id,
        paid: n,
        take: [...take].sort((a, b) => (numberOf(a) ?? 99) - (numberOf(b) ?? 99) || String(a).localeCompare(String(b))),
      });
    }
  }
  // Lots that drew bids but nobody won them (all lost) still appear in the reveal.
  for (const key of Object.keys(lotBids)) {
    if (awarded.has(key)) continue;
    const take = takeMarriageGroup(s, key, a.lots);
    const primary = marriageLotPrimary(s, key, a.lots) || key;
    if (awarded.has(primary)) continue;
    awarded.add(primary);
    revealLots.push({
      key: primary,
      bids: lotBids[key] || [],
      winner: null,
      paid: 0,
      take: take.length
        ? [...take].sort((a, b) => (numberOf(a) ?? 99) - (numberOf(b) ?? 99) || String(a).localeCompare(String(b)))
        : [key],
    });
  }
  // Only winners pay, from treasure (sitting out is free); losers keep what they did not spend.
  for (const id of s.seats) {
    s.gold[id] = Math.max(0, (s.gold[id] || 0) - paid[id]);
  }
  // Nothing won (or a pick to spare): first a random leftover character
  // (one from their own roster if any is left),
  // handed out from the crown going right; once those run out, a Citizen
  // (there are always more Citizens).
  for (const id of order) {
    while (left[id] > 0 && lots.length) {
      const open = lots.filter((key) => marriagePickCost(s, takeMarriageGroup(s, key, lots)) <= left[id]);
      if (!open.length) break;
      const known = open.filter((key) => lotsFor(s, id).includes(key));
      const from = known.length ? known : open;
      const key = from[Math.floor(ctx.rng() * from.length)];
      const take = takeMarriageGroup(s, key, lots);
      const cost = marriagePickCost(s, take);
      lots = lots.filter((k) => !take.includes(k));
      for (const k of take) giveCard(s, id, k);
      left[id] -= cost;
      for (const k of take) won[id].push({key: k, paid: 0, leftover: true});
    }
  }
  const citizens = [...a.citizens];
  let extra = 4;
  const nextCitizen = () => {
    if (citizens.length) return citizens.shift();
    while (s.removed.includes(`citizen${extra}`) || s.owner[`citizen${extra}`]) extra += 1;
    const key = `citizen${extra}`;
    extra += 1;
    return key;
  };
  const given = [];
  for (const id of order) {
    while (left[id] > 0) {
      const key = nextCitizen();
      giveCard(s, id, key);
      given.push(key);
      won[id].push({key, paid: 0, citizen: true});
      left[id] -= 1;
    }
  }
  a.won = won;
  a.reveal = {round: s.round, lots: revealLots};
  // The Fighter guesses among the characters in play this round.
  s.poolKeys = [...a.lots, ...given];
  s.draft = {order, pos: order.length, wave: [], available: lots, picked: {}};
  log(s, {kind: 'auction', n: entries.length});
  return afterDraft(s, ctx);
}

/** End-screen tally, per seat: how often a player chose a character (a bid on it, or a draft pick). */
function notePick(s, id, key) {
  if (!s.charPicks) s.charPicks = {};
  const mine = s.charPicks[id] || (s.charPicks[id] = {});
  mine[key] = (mine[key] || 0) + 1;
}

function giveCard(s, id, key) {
  s.hold[id] = [...s.hold[id], key];
  s.owner[key] = id;
}

function nextWave(s, ctx) {
  const d = s.draft;
  if (d.pos >= d.order.length) return afterDraft(s, ctx);
  d.wave = d.order.slice(d.pos, d.pos + s.st.wave);
  d.pos += d.wave.length;
  for (const id of d.wave) d.picked[id] = 0;
  s.deadline = ctx.now + duration(ctx, DRAFT_S);
  return undefined;
}

/** Picks a player still needs this round. */
export const picksLeft = (s, id) => (s.phase === 'draft' && s.draft.wave.includes(id) ? s.st.picks - s.draft.picked[id] : 0);

/** Can this player take this card now (a married group can cost 2 picks in 2-pick games)? */
export function canPick(s, id, key) {
  const left = picksLeft(s, id);
  if (left < 1 || !s.draft.available.includes(key)) return false;
  return marriagePickCost(s, takeMarriageGroup(s, key, s.draft.available)) <= left;
}

export function draftPick(s, ctx, id, key) {
  if (!canPick(s, id, key)) return false;
  const d = s.draft;
  const take = takeMarriageGroup(s, key, d.available);
  d.available = d.available.filter((k) => !take.includes(k));
  notePick(s, id, key);
  for (const k of take) giveCard(s, id, k);
  // In 1-pick games spouses come free; in 2-pick games a couple/trio uses up to both picks.
  d.picked[id] += marriagePickCost(s, take);
  if (d.wave.every((w) => d.picked[w] >= s.st.picks)) nextWave(s, ctx);
  return true;
}

/** Start a Pyrrhic queued during math/auction once both sides have characters. */
function tryStartPendingPyrrhic(s, ctx) {
  const p = s.pendingPyrrhic;
  if (!p) return false;
  s.pendingPyrrhic = null;
  const ev = s.commands && s.commands[p.a];
  const release = () => {
    if (ev && ev.tried === s.round) ev.tried = 0;
  };
  if (!ev || ev.kind !== 'pyrrhic' || ev.done || ev.failed) return false;
  if (isOut(s, p.a) || isOut(s, p.b) || !(s.hold[p.b] || []).length) {
    release();
    return false;
  }
  // Issuer still needs a character of the command tier once cards are dealt.
  if (!(s.hold[p.a] || []).some((k) => meetsTier(k, ev.frame))) {
    release();
    return false;
  }
  // The auction is over: leave its phase, or bids changed during the duel would run it again.
  s.phase = 'pyrrhic';
  cue(s, 'pyrrhic');
  return targetPlayer(s, ctx, {kind: 'pyrrhic', actor: p.a, target: p.b});
}

function afterDraft(s, ctx) {
  s.unpicked = [...s.draft.available];
  if (tryStartPendingPyrrhic(s, ctx)) return undefined;
  if (s.seats.some((id) => canUseEvent(s, id, commandFor(s, id, 'pyrrhic')))) {
    s.phase = 'pyrrhic';
    s.deadline = ctx.now + duration(ctx, PYRRHIC_S);
    cue(s, 'pyrrhic_open');
    return undefined;
  }
  return startCalling(s, ctx);
}

// ------------------------------------------------------------------ commands
//
// Commands (the Sultan's decrees) are personal and secret: each player holds
// one card. New cards are dealt only every COMMAND_DEAL_EVERY rounds (1, 5,
// 9…), so finishing early does not hand you another decree right away. Frame
// tier: Stone < Bronze < Silver < Gold (keys brown/green/blue/gold). Start it
// with a character of that tier or higher. Starting is free, once a round;
// success pays 4/8/12/16 and the card is broken for good — it never returns
// to the pool. Pulled into someone else's duel or date with the same kind: if
// any character in play meets your tier, yours succeeds too. Shortcuts: the
// General’s destroy / Official’s buy break Conquest by district value
// (1–2 Stone, 3+ Bronze, 4+ Silver, 5+ Gold); joining a successful Conquest as
// attack ally breaks yours the same way if the district covers your tier; a
// correct Fighter guess breaks Pyrrhic (any tier); both Bandits silencing a
// number breaks Pyrrhic if that number’s character tier is high enough. Each
// card must succeed within COMMAND_ROUNDS rounds. Classic: miss it and that
// player is out. Sultan's Madness (co-op): miss any and everyone loses; empty
// the finite pool to win. Pool size scales with the table (see commandTierCounts).
// One redraw / game.

const TIER = {brown: 0, green: 1, blue: 2, gold: 3};
export const REWARD = {brown: 4, green: 8, blue: 12, gold: 16};

/** Coins to refuse a Pyrrhic: base 2, +1 per tier above Stone (Bronze 3 … Gold 5). */
export function refuseCostForFrame(frame) {
  return 2 + (TIER[frame] || 0);
}

export function pyrrhicRefuseCost(s, challengerId) {
  const m = s.commands && s.commands[challengerId];
  const frame = m && m.kind === 'pyrrhic' ? m.frame : 'brown';
  return refuseCostForFrame(frame);
}

/** Coins the suitor pays the invitee on a refused date: base 2, +2 per tier above Stone (4 / 6 / 8). */
export function dateRefuseCostForFrame(frame) {
  return 2 + 2 * (TIER[frame] || 0);
}

export function marriageRefuseCost(s, suitorId) {
  const m = s.commands && s.commands[suitorId];
  const frame = m && m.kind === 'marriage' ? m.frame : 'brown';
  return dateRefuseCostForFrame(frame);
}
export const COMMAND_ROUNDS = 4;
/** Issue fresh commands only on these rounds (1-indexed): 1, 5, 9… */
export const COMMAND_DEAL_EVERY = 4;
export const meetsTier = (key, frame) => TIER[charOf(key).frame] >= TIER[frame];
const makeCommand = (kind, frame) => ({kind, frame, reward: REWARD[frame], tried: 0, done: false});

/** Highest frame tier among characters that share this call number (e.g. 12 → Twins/Silver). */
function maxTierForNumber(num) {
  let best = -1;
  for (const key of Object.keys(CHARS)) {
    const c = CHARS[key];
    if (c.n === num && TIER[c.frame] > best) best = TIER[c.frame];
  }
  return best;
}

/**
 * Max Conquest command tier for this district value (cost + Scholar invest):
 * 1–2 Stone, 3+ Bronze, 4+ Silver, 5+ Gold.
 * Used both for General/Official shortcuts and for which districts a Conquest may target.
 */
export function conquestTierCapFromValue(value) {
  if (value >= 5) return TIER.gold;
  if (value >= 4) return TIER.blue;
  if (value >= 3) return TIER.green;
  if (value >= 1) return TIER.brown;
  return -1;
}

/**
 * True when this district value matches the Conquest frame:
 * Stone → 1–2 only; Bronze → 3+; Silver → 4+; Gold → 5+.
 */
export function conquestValueMeetsFrame(value, frame) {
  const need = TIER[frame] || 0;
  const cap = conquestTierCapFromValue(value);
  if (need === 0) return cap === 0;
  return cap >= need;
}

/** Break your Conquest if the district’s value covers its tier (unblocked destroy/buy). */
function maybeBreakConquestByDistrict(s, ctx, who, uid) {
  const conquest = commandFor(s, who, 'conquest');
  if (!conquest || !conquestValueMeetsFrame(valueOf(s, uid), conquest.frame)) return;
  autoBreakCommand(s, ctx, who, 'conquest');
}

/** Districts you may march on with your open Conquest (dup rule + value tier). */
export function conquestTargets(s, id) {
  const ev = commandFor(s, id, 'conquest');
  if (!ev) return [];
  return s.seats
    .filter((p) => p !== id)
    .flatMap((p) =>
      s.city[p]
        .filter((u) => !blocksDup(s, id, s.cards[u]) && conquestValueMeetsFrame(valueOf(s, u), ev.frame))
        .map((u) => ({owner: p, uid: u})),
    );
}

export const isOut = (s, id) => Boolean(s.out && s.out[id]);
export const activeSeats = (s) => s.seats.filter((id) => !isOut(s, id));
/** Live games may still carry the old `missions` field — fold it into `commands`. */
function commandsBag(s) {
  if (!s.commands && s.missions) s.commands = s.missions;
  if (!s.commands) s.commands = {};
  return s.commands;
}

/** This player's open command (of that kind, if given), or null. Failed/out commands stay for display. */
export const commandFor = (s, id, kind) => {
  const m = commandsBag(s)[id];
  return m && !m.done && !m.failed && (!kind || m.kind === kind) ? m : null;
};
export function canUseEvent(s, id, ev) {
  return Boolean(ev) && !ev.done && ev.tried !== s.round && !isOut(s, id) && s.hold[id].some((k) => meetsTier(k, ev.frame));
}

/** Starting a command is free; it only uses up this round's try. */
function payEvent(s, id, ev) {
  ev.tried = s.round;
}

const isMadness = (s) => madnessMode(s);

/** Finite pool of {kind, frame} copies; broken commands never re-enter. */
function buildCommandDeck(kinds, n, rng) {
  const counts = commandTierCounts(n);
  const deck = [];
  for (const kind of kinds) {
    for (const [frame, copies] of Object.entries(counts)) {
      for (let i = 0; i < copies; i++) deck.push({kind, frame});
    }
  }
  return shuffle(deck, rng);
}

function ensureCommandPool(s, ctx) {
  if (isMadness(s)) {
    if (!s.says) {
      const deck = buildCommandDeck(s.st.events, s.seats.length, ctx.rng);
      s.says = {deck, broken: [], total: deck.length, result: null};
    }
    return s.says.deck;
  }
  if (!s.commandPool) {
    s.commandPool = buildCommandDeck(s.st.events, s.seats.length, ctx.rng);
    s.commandBroken = [];
  }
  return s.commandPool;
}

function drawCard(s, ctx) {
  const pool = ensureCommandPool(s, ctx);
  return pool.length ? pool.shift() : null;
}

/** Round start: on deal waves only, every active player without an open command gets one. */
function dealCommands(s, ctx) {
  if (!s.st.events.length) return;
  // Keep the table calmer: no new decrees until the previous wave's window has turned over.
  if ((s.round - 1) % COMMAND_DEAL_EVERY !== 0) return;
  commandsBag(s);
  ensureCommandPool(s, ctx);
  for (const id of activeSeats(s)) {
    if (commandFor(s, id)) continue;
    const c = drawCard(s, ctx);
    s.commands[id] = c ? {...makeCommand(c.kind, c.frame), due: s.round + COMMAND_ROUNDS - 1} : null;
  }
}

/** Once a game: swap your command for a fresh card (the deadline stays). Unfinished cards go back into the pool; only broken ones stay out. */
export function redrawCommand(s, ctx, id) {
  const m = commandFor(s, id);
  if (!m || s.over || isOut(s, id) || (s.redraws && s.redraws[id])) return false;
  const pool = ensureCommandPool(s, ctx);
  const c = drawCard(s, ctx);
  if (!c) return false;
  // Unfinished — return to the bottom of the pool (never treat as broken).
  pool.push({kind: m.kind, frame: m.frame});
  s.redraws = {...(s.redraws || {}), [id]: true};
  s.commands[id] = {...makeCommand(c.kind, c.frame), due: m.due};
  return true;
}

/** A command succeeded: pay the reward; the card is broken and never returns to the pool. */
function completeCommand(s, ctx, kind, who) {
  const m = commandFor(s, who, kind);
  if (!m) return;
  const paid = gainCommandGold(s, who, m.reward);
  m.done = true;
  log(s, {kind: 'command', actor: who, card: kind, n: paid});
  if (isMadness(s)) s.says.broken = [...s.says.broken, {kind: m.kind, frame: m.frame, by: who}];
  else s.commandBroken = [...(s.commandBroken || []), {kind: m.kind, frame: m.frame, by: who}];
}

/**
 * Ability shortcut: on effect success, if `who` holds an open command of `kind`,
 * break it automatically (no-op when they don’t). Used by Fighter / Bandit /
 * Thief / General / Official and other character shortcuts.
 */
function autoBreakCommand(s, ctx, who, kind) {
  if (!who || !commandFor(s, who, kind)) return false;
  completeCommand(s, ctx, kind, who);
  return true;
}

/**
 * Opportunistic break: you were pulled into someone else's duel/date, hold the
 * same kind of command, and one of the characters in play meets your tier —
 * your card succeeds too (you did not need to start it yourself).
 */
function maybeBreakCommand(s, ctx, who, kind, agents) {
  if (!who || isOut(s, who)) return false;
  const m = commandFor(s, who, kind);
  if (!m || !(agents || []).some((k) => k && meetsTier(k, m.frame))) return false;
  return autoBreakCommand(s, ctx, who, kind);
}

/** Snapshot of the command that started an arena show (survives after the command is done). */
export function commandSnap(s, id, kind) {
  const m = s.commands && s.commands[id];
  if (m && (!kind || m.kind === kind)) {
    return {kind: m.kind, frame: m.frame, who: id, due: m.due, failed: Boolean(m.failed), done: Boolean(m.done)};
  }
  return kind ? {kind, frame: 'gold', who: id} : null;
}

function finishGame(s) {
  s.phase = 'over';
  s.over = true;
  s.deadline = 0;
  s.scoreCards = Object.fromEntries(s.seats.map((id) => [id, scoreBreakdown(s, id)]));
  s.scores = Object.fromEntries(s.seats.map((id) => [id, s.scoreCards[id].total]));
  const pool = activeSeats(s).length ? activeSeats(s) : s.seats;
  s.winner = [...pool].sort((a, b) => s.scores[b] - s.scores[a] || s.gold[b] - s.gold[a])[0];
}

/**
 * Round end: a command past its deadline puts its player out (classic) or
 * loses the game for everyone (Sultan's Madness). Done cards are cleared for
 * a new deal (broken cards stay out of the pool). Returns true when over.
 */
function commandsRoundEnd(s) {
  if (!s.commands) return false;
  const madness = isMadness(s);
  for (const id of s.seats) {
    const m = commandFor(s, id);
    if (!m || isOut(s, id) || s.round < m.due) continue;
    if (madness) {
      s.says.result = 'lose';
      s.says.missed = {kind: m.kind, frame: m.frame};
      finishGame(s);
      cue(s, 'says_lose');
      return true;
    }
    s.out = {...(s.out || {}), [id]: true};
    // Keep the card on the dead phone with a failed flag (never returns to the pool).
    s.commands[id] = {...m, failed: true};
    log(s, {kind: 'out', actor: id, card: m.kind});
    cue(s, 'player_out');
  }
  for (const id of s.seats) if (s.commands[id] && s.commands[id].done && !s.commands[id].failed) s.commands[id] = null;
  if (madness && !s.says.deck.length && s.seats.every((id) => !s.commands[id])) {
    s.says.result = 'win';
    finishGame(s);
    cue(s, 'says_win');
    return true;
  }
  if (!madness && s.seats.length > 1 && activeSeats(s).length <= 1) {
    finishGame(s);
    cue(s, 'winner');
    return true;
  }
  return false;
}

/** True during math/auction when this seat may queue a Pyrrhic challenge early (tier checked when cards are dealt). */
/** A duel (or any roll or question) is still under way, its result screen included: no new challenge until it is over. */
export const duelBusy = (s) => Boolean(s.prompt || s.duel || s.pendingPyrrhic || s.dice || s.resultUntil);

export function canChallengeEarly(s, id) {
  const ev = commandFor(s, id, 'pyrrhic');
  return (
    s.phase === 'auction' &&
    !duelBusy(s) &&
    !isOut(s, id) &&
    Boolean(ev) &&
    !ev.done &&
    !ev.failed &&
    ev.tried !== s.round
  );
}

/** Pyrrhic: during auction/math (queued until characters are dealt) or in the pre-turn window. */
export function challenge(s, ctx, id, target) {
  const ev = commandFor(s, id, 'pyrrhic');
  if (!ev || duelBusy(s)) return false;
  if (target === id || !s.seats.includes(target) || isOut(s, target)) return false;
  if (s.phase === 'auction') {
    if (!canChallengeEarly(s, id)) return false;
    payEvent(s, id, ev);
    s.pendingPyrrhic = {a: id, b: target};
    log(s, {kind: 'challenge', actor: id, target});
    cue(s, 'pyrrhic');
    return true;
  }
  if (s.phase !== 'pyrrhic' || !canUseEvent(s, id, ev)) return false;
  if (!(s.hold[target] || []).length) return false;
  payEvent(s, id, ev);
  log(s, {kind: 'challenge', actor: id, target});
  cue(s, 'pyrrhic');
  return targetPlayer(s, ctx, {kind: 'pyrrhic', actor: id, target});
}

function startDuel(s, ctx, eff) {
  const bet = Math.min(1, s.gold[eff.actor], s.gold[eff.target]);
  s.duel = {a: eff.actor, b: eff.target, bet};
  ask(s, ctx, {kind: 'raise', to: eff.target, from: eff.actor, max: Math.max(bet, Math.min(5, s.gold[eff.actor], s.gold[eff.target]))});
}

function finishDuel(s, ctx) {
  const {a, b} = s.duel || {};
  if (!a || !b) {
    s.duel = null;
    return startCalling(s, ctx);
  }
  beginDice(s, ctx, {kind: 'pyrrhic', after: 'duel', rollers: [a, b]});
  return undefined;
}

/** A character leaves the game for good (Pyrrhic): its partners are single again (or Twins keep the other spouse). */
function removeCard(s, id, key) {
  s.removed = [...s.removed, key];
  s.hold[id] = s.hold[id].filter((k) => k !== key);
  delete s.owner[key];
  if (partnersOf(s, key).length) clearMarriageFor(s, key);
}

/**
 * Host kick mid-game: drop the seat from the table and queue a room kick.
 * Their hand returns to the deck; characters are removed for the rest of the game.
 */
export function kickSeat(s, id) {
  if (!id || s.over || !s.seats.includes(id)) return false;
  if (s.seats.length <= 1) return false;
  // Clear anything that was waiting on this player.
  if (s.prompt && (s.prompt.to === id || s.prompt.from === id || (s.prompt.eff && s.prompt.eff.actor === id))) s.prompt = null;
  if (s.dice && Object.values(s.dice.sides || {}).some((side) => side.who === id)) {
    s.dice = null;
    s.heldMs = null;
    s.resultUntil = null;
    s.afterResult = null;
  }
  if (s.duel && (s.duel.a === id || s.duel.b === id)) s.duel = null;
  if (s.pendingPyrrhic && (s.pendingPyrrhic.a === id || s.pendingPyrrhic.b === id)) s.pendingPyrrhic = null;
  if (s.conquests)
    s.conquests = s.conquests.filter(
      (c) => c.attacker !== id && c.defender !== id && c.ally !== id && c.askAlly !== id && c.defAlly !== id && c.askDefAlly !== id,
    );
  if (Array.isArray(s.hand[id])) s.deck.push(...s.hand[id]);
  for (const key of [...(s.hold[id] || [])]) removeCard(s, id, key);
  if (s.crown === id) {
    const rest = s.seats.filter((p) => p !== id);
    s.crown = rest[0] || null;
  }
  s.seats = s.seats.filter((p) => p !== id);
  delete s.gold[id];
  delete s.hand[id];
  delete s.city[id];
  delete s.hold[id];
  if (s.commands) delete s.commands[id];
  if (s.out) delete s.out[id];
  if (s.reserved) delete s.reserved[id];
  if (s.redraws) delete s.redraws[id];
  if (s.turn && s.turn.cards) {
    s.turn.cards = s.turn.cards.filter((k) => s.owner[k]);
    if (!s.turn.cards.length) s.turn = null;
  }
  log(s, {kind: 'kick', actor: id});
  s.pendingKicks = [...(s.pendingKicks || []), id];
  if (activeSeats(s).length <= 1) {
    finishGame(s);
    cue(s, 'winner');
  }
  return true;
}

// ------------------------------------------------------------------ prompts

/** Open a question to one player; the turn clock waits for it. */
function ask(s, ctx, prompt) {
  s.prompt = {...prompt, deadline: ctx.now + duration(ctx, PROMPT_S)};
  s.deadline = Math.max(s.deadline || 0, s.prompt.deadline + duration(ctx, 10));
}

/** Is this player waiting on a question they caused? */
/** True when this player started a prompt and must wait for the reply (others may keep acting). */
export const waitingOn = (s, id) => Boolean(s.prompt) && (s.prompt.from === id || (s.prompt.eff && s.prompt.eff.actor === id));

/**
 * Soft actions (princess reserve, commands) stay open after your characters
 * finish until calling ends — End turn / wait on a date without losing them.
 */
export const softWindow = (s) => s.phase === 'call' && Boolean(s.turn);

/** True once every character you hold has been called and finished this wave. */
export function softReady(s, id) {
  if (!softWindow(s) || isOut(s, id)) return false;
  const hold = s.hold[id] || [];
  if (!hold.length) return false;
  const t = s.turn;
  return hold.every((k) => {
    const n = numberOf(k);
    return n == null || n < (s.calling || 0) || (t && t.done[k]);
  });
}

export function canSoftReserve(s, id) {
  return softReady(s, id) && s.hold[id].includes('princess') && !s.reserved[id] && (s.unpicked || []).some((k) => !Object.values(s.reserved).includes(k));
}

export function canSoftCommand(s, id, kind) {
  if (!softReady(s, id) || s.prompt) return false;
  return canUseEvent(s, id, commandFor(s, id, kind));
}

/** Princess reserve / commands after your turn, until calling ends. */
export function softAction(s, ctx, id, msg) {
  if (!softReady(s, id)) return false;
  switch (msg.action) {
    case 'reserve': {
      if (!canSoftReserve(s, id)) return false;
      if (!(s.unpicked || []).includes(msg.pick) || Object.values(s.reserved).includes(msg.pick)) return false;
      s.reserved[id] = msg.pick;
      log(s, {kind: 'reserved', actor: id});
      return true;
    }
    case 'marry': {
      const ev = commandFor(s, id, 'marriage');
      if (!canSoftCommand(s, id, 'marriage')) return false;
      const {mine, other} = msg;
      const open = (k) => s.owner[k] && s.revealed[k] && canAcceptSpouse(s, k);
      if (mine === other || !s.hold[id].includes(mine) || !open(mine) || !open(other) || !canFormMarriage(s, mine, other) || !canDatePair(s, mine, other)) return false;
      payEvent(s, id, ev);
      const otherOwner = ownerOf(s, other);
      if (otherOwner !== id) {
        ask(s, ctx, {kind: 'date', to: otherOwner, from: id, mine, other});
        return true;
      }
      finishDate(s, ctx, id, mine, other);
      return true;
    }
    case 'conquer': {
      const ev = commandFor(s, id, 'conquest');
      if (!canSoftCommand(s, id, 'conquest')) return false;
      const defender = s.seats.find((p) => p !== id && s.city[p].includes(msg.uid));
      const ally = msg.ally && msg.ally !== id && msg.ally !== defender && s.seats.includes(msg.ally) ? msg.ally : null;
      if (!defender || blocksDup(s, id, s.cards[msg.uid]) || !conquestValueMeetsFrame(valueOf(s, msg.uid), ev.frame)) return false;
      payEvent(s, id, ev);
      // Ally (if any) names their own fee at resolution; same for the defender’s hire.
      s.conquests = [
        ...s.conquests,
        {
          attacker: id,
          defender,
          uid: msg.uid,
          askAlly: ally,
          ally: null,
          offer: 0,
          askDefAlly: null,
          defAlly: null,
          defOffer: 0,
        },
      ];
      log(s, {kind: 'conquer', actor: id, target: defender, card: s.cards[msg.uid]});
      return true;
    }
    case 'extravagance': {
      const ev = commandFor(s, id, 'extravagance');
      if (!canSoftCommand(s, id, 'extravagance')) return false;
      payEvent(s, id, ev);
      return resolveExtravagance(s, ctx, id, msg.gifts || {});
    }
    default:
      return false;
  }
}

/** An effect aimed at a player: the Priest (once per round) may cancel it first. */
function targetPlayer(s, ctx, eff) {
  const t = eff.target;
  const priestHolder = s.hold[t] && s.hold[t].includes('priest');
  if (t !== eff.actor && priestHolder && !s.priestUsed) {
    ask(s, ctx, {kind: 'shield', to: t, eff});
    return true;
  }
  applyEffect(s, ctx, eff);
  return true;
}

/** Phone news for one seat; only the current round is kept. */
function pushNews(s, seat, entry) {
  if (!s.hitNews) s.hitNews = {};
  const prev = (s.hitNews[seat] || []).filter((h) => h.round === s.round);
  const roles =
    entry.roles ||
    (entry.role ? [entry.role] : (s.hold[entry.actor] || []).filter((k) => s.revealed[k]));
  s.hitNews[seat] = [
    ...prev,
    {
      ...entry,
      roles,
      role: entry.role || roles[0] || null,
      round: s.round,
      at: Date.now(),
    },
  ].slice(-6);
}

/** Phone news for the victim when another seat acts on them (buy / destroy / …). */
function noteHit(s, target, entry) {
  if (!target || !entry || target === entry.actor) return;
  // Seat letter on the city the district came from (victim).
  pushNews(s, target, {...entry, code: entry.code || letterOf(s, target)});
}

/** Phone news for the actor when their Thief / Fighter lands. */
function noteWin(s, actor, entry) {
  if (!actor || !entry || actor === entry.target) return;
  pushNews(s, actor, {...entry, actor, win: true, code: entry.code || (entry.target ? letterOf(s, entry.target) : null)});
}

function applyEffect(s, ctx, eff) {
  switch (eff.kind) {
    case 'pyrrhic':
      return startDuel(s, ctx, eff);
    case 'steal':
      s.turn.stealFrom[eff.card] = eff.target;
      return undefined;
    case 'swap': {
      const mine = s.hand[eff.actor];
      s.hand[eff.actor] = s.hand[eff.target];
      s.hand[eff.target] = mine;
      // Madness: also trade open Sultan’s commands (none ↔ card is fine).
      if (madnessMode(s)) {
        if (!s.commands) s.commands = {};
        const myCommand = s.commands[eff.actor] || null;
        s.commands[eff.actor] = s.commands[eff.target] || null;
        s.commands[eff.target] = myCommand;
      }
      log(s, {kind: 'swap', actor: eff.actor, target: eff.target});
      noteHit(s, eff.target, {kind: 'swap', actor: eff.actor, role: 'mage'});
      return undefined;
    }
    case 'destroy':
      if (!s.city[eff.target].includes(eff.uid)) return undefined;
      // Value (incl. Scholar invest) before the district leaves the board.
      maybeBreakConquestByDistrict(s, ctx, eff.actor, eff.uid);
      s.gold[eff.actor] -= eff.price;
      s.city[eff.target] = s.city[eff.target].filter((u) => u !== eff.uid);
      delete s.invest[eff.uid];
      const destroyedCard = s.cards[eff.uid];
      s.deck.push(eff.uid);
      cue(s, 'destroyed');
      log(s, {kind: 'destroyed', actor: eff.actor, target: eff.target, card: destroyedCard});
      noteHit(s, eff.target, {kind: 'destroyed', actor: eff.actor, card: destroyedCard, role: 'general'});
      return undefined;
    case 'buy':
      if (!s.city[eff.target].includes(eff.uid) || s.gold[eff.actor] < eff.price) return undefined;
      // Official: a successful (unblocked) buy breaks Conquest by the district’s value tier.
      maybeBreakConquestByDistrict(s, ctx, eff.actor, eff.uid);
      s.gold[eff.actor] -= eff.price;
      gainGold(s, eff.target, eff.price);
      const boughtCard = s.cards[eff.uid];
      moveDistrict(s, eff.target, eff.actor, eff.uid);
      log(s, {kind: 'bought', actor: eff.actor, target: eff.target, card: boughtCard});
      noteHit(s, eff.target, {kind: 'bought', actor: eff.actor, card: boughtCard, role: 'official'});
      return undefined;
    case 'conquest':
      return resolveConquest(s, ctx, eff);
    default:
      return undefined;
  }
}

function moveDistrict(s, from, to, uid) {
  s.city[from] = s.city[from].filter((u) => u !== uid);
  s.city[to] = [...s.city[to], uid];
  checkGoal(s, to);
}

/** Answer the open prompt (only its addressee may). */
export function answer(s, ctx, id, msg) {
  const p = s.prompt;
  if (!p || p.to !== id) return false;
  s.prompt = null;
  switch (p.kind) {
    case 'shield':
      if (msg.yes) {
        s.priestUsed = true;
        s.revealed.priest = true;
        noteAgent(s, id, 'priest');
        cue(s, 'shield');
        log(s, {kind: 'shield', actor: id, target: p.eff.actor});
        if (p.eff.kind === 'pyrrhic') return startCalling(s, ctx) || true;
        if (p.eff.kind === 'conquest') return nextConquest(s, ctx) || true;
        return true;
      }
      applyEffect(s, ctx, p.eff);
      return true;
    case 'raise': {
      // Stale raise after the duel was cleared (timeout / hot reload): drop it.
      if (!s.duel) return startCalling(s, ctx) || true;
      // Challenged player may refuse: cost scales with the issuer’s Pyrrhic tier; coins go to the issuer.
      if (msg.yes === false) {
        const cost = pyrrhicRefuseCost(s, p.from || s.duel.a);
        if ((s.gold[id] || 0) < cost) return false;
        s.gold[id] -= cost;
        const issuer = p.from || s.duel.a;
        const paid = issuer ? gainCommandGold(s, issuer, cost) : 0;
        log(s, {kind: 'duel_refused', actor: id, target: issuer, n: paid || cost});
        s.duel = null;
        return startCalling(s, ctx) || true;
      }
      const bet = Math.max(s.duel.bet || 1, Math.min(p.max || 1, Math.floor(Number(msg.bet) || 0)));
      s.duel.bet = bet;
      ask(s, ctx, {kind: 'champion', to: s.duel.a});
      return true;
    }
    case 'champion': {
      if (!s.duel) return startCalling(s, ctx) || true;
      const hold = s.hold[id] || [];
      const key = hold.includes(msg.card) ? msg.card : hold[0];
      if (!key) {
        s.duel = null;
        return startCalling(s, ctx) || true;
      }
      if (id === s.duel.a) {
        s.duel.champA = key;
        ask(s, ctx, {kind: 'champion', to: s.duel.b});
        return true;
      }
      s.duel.champB = key;
      finishDuel(s, ctx);
      return true;
    }
    case 'date': {
      // Agreeing is free; refusing (or timeout) makes the suitor pay by Marriage tier.
      // Base 2, +2 per tier above Stone. The date still happens either way.
      if (!msg.yes) {
        const cost = marriageRefuseCost(s, p.from);
        const paid = Math.min(cost, Math.max(0, s.gold[p.from] || 0));
        if (paid > 0) {
          s.gold[p.from] -= paid;
          const got = gainCommandGold(s, id, paid);
          log(s, {kind: 'date_refused', actor: id, target: p.from, n: got});
        }
      }
      finishDate(s, ctx, p.from, p.mine, p.other);
      return true;
    }
    case 'ally': {
      // Hired help: you name the fee; if the payer can afford it you join automatically.
      const c = s.conquests[p.index];
      if (!c) return nextConquest(s, ctx) || true;
      const side = p.side === 'defend' ? 'defend' : 'attack';
      const fee = Math.max(0, Math.min(5, Math.floor(Number(msg.fee != null ? msg.fee : msg.n) || 0)));
      const payer = side === 'defend' ? c.defender : c.attacker;
      if (fee > 0 && (s.gold[payer] || 0) >= fee) {
        s.gold[payer] -= fee;
        const got = gainCommandGold(s, id, fee);
        if (side === 'defend') {
          c.defAlly = id;
          c.defOffer = fee;
        } else {
          c.ally = id;
          c.offer = fee;
        }
        log(s, {kind: 'ally_hire', actor: id, target: payer, n: got});
      }
      if (side === 'defend') c.defAllyResolved = true;
      else c.allyResolved = true;
      advanceConquestSetup(s, ctx, p.index);
      return true;
    }
    case 'defAllyPick': {
      const c = s.conquests[p.index];
      if (!c) return nextConquest(s, ctx) || true;
      const ally =
        msg.ally && msg.ally !== c.defender && msg.ally !== c.attacker && s.seats.includes(msg.ally) ? msg.ally : null;
      c.defAllyPickDone = true;
      c.askDefAlly = ally;
      if (!ally) c.defAllyResolved = true;
      advanceConquestSetup(s, ctx, p.index);
      return true;
    }
    default:
      return false;
  }
}

/** Default answer when a prompt times out. */
function promptTimeout(s, ctx) {
  const p = s.prompt;
  const def = {
    shield: {yes: false},
    raise: {bet: 0},
    champion: {card: null},
    date: {yes: false},
    ally: {fee: 0},
    defAllyPick: {ally: null},
  }[p.kind] || {};
  return answer(s, ctx, p.to, def);
}

// ------------------------------------------------------------------ calling

function startCalling(s, ctx) {
  s.phase = 'call';
  s.calling = -1;
  return callNext(s, ctx);
}

const cardsWithNumber = (s, num) => crownOrder(s).flatMap((id) => s.hold[id].filter((k) => numberOf(k) === num));

const AGENTS_KEPT = 3;
/** Last characters each player showed, newest first ([{key, round}]). Only revealed ones: this list is public. */
function noteAgent(s, id, key) {
  if (!s.agents) s.agents = {};
  const list = s.agents[id] || [];
  if (list.some((a) => a.key === key && a.round === s.round)) return;
  s.agents[id] = [{key, round: s.round}, ...list].slice(0, AGENTS_KEPT);
}

/**
 * Call the next number. Every character with that number acts in parallel on
 * one shared `turnS` clock; `callNext` runs again only when all are done
 * (or the shared deadline force-ends the rest).
 */
function callNext(s, ctx) {
  let num = s.calling + 1;
  while (num <= MAX_NUMBER && !cardsWithNumber(s, num).length) num += 1;
  if (num > MAX_NUMBER) return startConquests(s, ctx);
  s.calling = num;
  const cards = cardsWithNumber(s, num);
  s.turn = {num, cards, step: {}, built: {}, uses: {}, drawn: {}, done: {}, again: {}, smithy: {}, lab: {}, dated: {}, stealFrom: {}};
  // `cards`: who was called, so the host plays the right character's sound.
  cue(s, `call_${num}`, {cards, round: s.round});
  for (const key of cards) {
    s.revealed[key] = true;
    const id = ownerOf(s, key);
    noteAgent(s, id, key);
    // The Weaver shows itself beside its owner's first called character.
    if (s.hold[id].includes('weaver')) {
      s.revealed.weaver = true;
      noteAgent(s, id, 'weaver');
    }
    if (s.silenced.includes(num)) {
      s.turn.done[key] = true;
      log(s, {kind: 'silenced', actor: id, card: key});
      const bandits = ['banditA', 'banditB'];
      const boss = ownerOf(s, 'banditA');
      if (boss && bandits.every((b) => ownerOf(s, b) === boss) && boss !== id && s.gold[id] > 0) {
        s.gold[id] -= 1;
        gainGold(s, boss, 1);
      }
      continue;
    }
    startTurn(s, ctx, key);
  }
  if (cards.every((k) => s.turn.done[k])) {
    cue(s, 'silenced');
    s.turn.pause = true;
    s.deadline = ctx.now + duration(ctx, CALL_PAUSE_S);
    return undefined;
  }
  // One shared window for every seat holding this number.
  s.deadline = ctx.now + duration(ctx, s.st.turnS);
  // Orders queued ahead on a phone run the moment the card is called.
  const t = s.turn;
  for (const key of cards) {
    if (s.turn !== t || s.over) break;
    if (!t.done[key]) runPlan(s, ctx, key);
  }
  return undefined;
}

// ------------------------------------------------------------------ queued turn orders
//
// Weak Wi-Fi: while waiting to be called, a phone may send its turn ahead —
// income (2 coins or draw 2), districts to build in order, and whether to end
// the turn. The host keeps it and plays it the instant that player's first
// character is called this round; a build that is no longer possible
// (not enough gold, card gone) is skipped. Abilities stay manual.

export const PLAN_MAX_BUILDS = 4;

/** Save (or clear, with null) this player's queued orders for their next turn this round. */
export function setPlan(s, id, raw) {
  if (!s.st || s.over || !s.seats.includes(id) || isOut(s, id)) return false;
  s.plans = s.plans || {};
  if (raw == null || raw === false) {
    delete s.plans[id];
    return true;
  }
  if (typeof raw !== 'object') return false;
  const income = raw.income === 'gold' || raw.income === 'cards' ? raw.income : null;
  const builds = [...new Set(Array.isArray(raw.builds) ? raw.builds : [])].filter((u) => s.hand[id].includes(u)).slice(0, PLAN_MAX_BUILDS);
  s.plans[id] = {income, builds, end: Boolean(raw.end), round: s.round};
  return true;
}

/** This round's queued orders for a player, or null. */
export const planOf = (s, id) => (s.plans && s.plans[id] && s.plans[id].round === s.round ? s.plans[id] : null);

function runPlan(s, ctx, key) {
  const id = ownerOf(s, key);
  const plan = planOf(s, id);
  if (!plan || !acting(s, id, key)) return;
  delete s.plans[id];
  const t = s.turn;
  if (plan.income && t.step[key] === 'income') {
    turnAction(s, ctx, id, {action: plan.income, card: key});
    // Drew two: keep the dearer one (the plan may want to build it).
    if (s.turn === t && t.step[key] === 'keep') {
      const drawn = t.drawn[key] || [];
      const want = drawn.find((u) => plan.builds.includes(u));
      const best = want || [...drawn].sort((a, b) => cardOf(s, b).cost - cardOf(s, a).cost)[0];
      if (best) turnAction(s, ctx, id, {action: 'keep', uid: best, card: key});
    }
  }
  if (s.turn !== t || t.step[key] !== 'main') return;
  log(s, {kind: 'planned', actor: id, card: key});
  for (const uid of plan.builds) {
    if (s.turn !== t || s.over) return;
    if (canBuild(s, id, key, uid)) turnAction(s, ctx, id, {action: 'build', uid, card: key});
  }
  if (plan.end && s.turn === t && acting(s, id, key) && !waitingOn(s, id)) turnAction(s, ctx, id, {action: 'end', card: key});
}

/** Double effects this round (the Weaver). */
const times = (s, id) => (s.hold[id].includes('weaver') ? 2 : 1);

/** Districts of a type, the School of Magic counting as every type. */
const typeCount = (s, id, type) => s.city[id].filter((u) => cardOf(s, u).type === type || s.cards[u] === 'school-of-magic').length;
const nobleChars = (s, id) => s.hold[id].filter((k) => NOBLE_CHARS.includes(k)).length;

function startTurn(s, ctx, key) {
  const id = ownerOf(s, key);
  const x = times(s, id);
  // New character call: refresh “+N this turn” for everyone, then apply income.
  resetTurnGains(s);
  s.turn.step[key] = 'income';
  s.turn.uses[key] = 0;
  // Robbed: the thief takes what the owner holds as the turn starts.
  const thief = s.robbed[numberOf(key)];
  if (thief && thief !== id && s.gold[id] > 0) {
    const taken = s.gold[id];
    gainGold(s, thief, taken);
    s.gold[id] = 0;
    log(s, {kind: 'robbed', actor: thief, target: id, n: taken});
    cue(s, 'robbed');
    noteHit(s, id, {kind: 'robbed', actor: thief, n: taken, role: 'thief'});
    noteWin(s, thief, {kind: 'robbed', target: id, n: taken, role: 'thief'});
    applyRobinHood(s, ctx, thief, id, taken);
  }
  const base = key.startsWith('citizen') ? 'citizen' : key;
  switch (base) {
    case 'citizen':
      gainGold(s, id, x);
      break;
    case 'king':
      if (s.crown !== id) cue(s, 'crown_moves');
      s.crown = id;
      gainGold(s, id, x * typeCount(s, id, 'noble'));
      break;
    case 'princess':
      gainGold(s, id, x * s.hold[id].length);
      break;
    case 'official':
      if (nobleChars(s, id)) gainGold(s, id, x);
      for (const p of neighbours(s, id)) if (nobleChars(s, p)) gainGold(s, p, x);
      break;
    case 'merchant':
      gainGold(
        s,
        id,
        x * (1 + [id, ...neighbours(s, id)].reduce((n, p) => n + nobleChars(s, p), 0) + typeCount(s, id, 'trade')),
      );
      break;
    case 'priest':
      gainGold(s, id, x * typeCount(s, id, 'religious'));
      break;
    case 'general':
      gainGold(s, id, x * typeCount(s, id, 'military'));
      break;
    case 'scholar':
      gainGold(
        s,
        id,
        s.city[id].reduce((n, u) => n + (s.invest[u] || 0), 0),
      );
      break;
    case 'builder':
      s.hand[id].push(...draw(s, 2 * x));
      break;
    default:
  }
}

function draw(s, k) {
  return s.deck.splice(0, k);
}

export const buildLimit = (key) => (key === 'builder' ? 2 : 1);

/** Is it this card's turn, owned by this player, and not finished? */
export function acting(s, id, key) {
  return s.phase === 'call' && s.turn && s.turn.cards.includes(key) && ownerOf(s, key) === id && !s.turn.done[key];
}

export function canBuild(s, id, key, uid) {
  const card = cardOf(s, uid);
  if (!card || !acting(s, id, key) || s.turn.step[key] !== 'main' || !s.hand[id].includes(uid)) return false;
  if ((s.turn.built[key] || 0) >= buildLimit(key)) return false;
  return s.gold[id] >= card.cost && !blocksDup(s, id, card.key);
}

const usesLeft = (s, id, key) => times(s, id) - (s.turn.uses[key] || 0);

/** Numbers the Bandit may silence or the Thief rob. */
export function nameableNumbers(s, key) {
  const from = key === 'thief' ? 4 : 2;
  return Array.from({length: MAX_NUMBER - from + 1}, (_, i) => from + i).filter((n) => !s.silenced.includes(n) && n > s.calling);
}

/** Players the Fighter may question: they still hide a character. */
export function hiddenPlayers(s, id) {
  return s.seats.filter((p) => p !== id && s.hold[p].some((k) => !s.revealed[k]));
}

/** Districts the General may destroy: [{owner, uid, price}]. */
export function generalTargets(s, id) {
  return s.seats
    .filter((o) => o !== id && s.city[o].length < s.st.goal)
    .flatMap((o) => s.city[o].filter((u) => s.cards[u] !== 'keep').map((u) => ({owner: o, uid: u, price: Math.max(0, valueOf(s, u) - 1)})))
    .filter((t) => t.price <= s.gold[id]);
}

/** Districts the Official may buy: value +1 (and not a name you already have, unless goal 16). */
export function officialTargets(s, id) {
  return s.seats
    .filter((o) => o !== id)
    .flatMap((o) => s.city[o].map((u) => ({owner: o, uid: u, price: valueOf(s, u) + 1})))
    .filter((t) => t.price <= s.gold[id] && !blocksDup(s, id, s.cards[t.uid]));
}

function checkGoal(s, id) {
  if (s.city[id].length >= s.st.goal) {
    if (!s.firstDone) s.firstDone = id;
    if (!s.lastRound) {
      s.lastRound = true;
      cue(s, 'last_round');
    }
  }
}

/** One action for one of this player's cards whose turn it is. */
export function turnAction(s, ctx, id, msg) {
  const key = msg.card;
  const onTurn = key && acting(s, id, key);
  // Soft command after your characters finish (no card / wrong card).
  if (!onTurn) return softAction(s, ctx, id, msg);
  // Dice rollers resolve the roll first; other same-number seats keep acting.
  if (s.dice && diceHasPlayer(s.dice, id)) return false;
  // Waiting on a reply you started: keep building / using abilities, but don't
  // open another prompt (date / conquest ally / duel) until they answer.
  if (waitingOn(s, id) && (msg.action === 'marry' || msg.action === 'conquer' || msg.action === 'challenge')) return false;
  const t = s.turn;
  const step = t.step[key];
  const ability = (fn) => {
    if (step !== 'main' || usesLeft(s, id, key) < 1) return false;
    const ok = fn();
    if (ok) t.uses[key] = (t.uses[key] || 0) + 1;
    return ok;
  };
  switch (msg.action) {
    case 'gold':
      if (step !== 'income') return false;
      gainGold(s, id, 2);
      t.step[key] = 'main';
      return true;
    case 'cards': {
      if (step !== 'income') return false;
      const cards = draw(s, 2);
      if (has(s, id, 'library') || cards.length < 2) {
        s.hand[id].push(...cards);
        t.step[key] = 'main';
      } else {
        t.drawn[key] = cards;
        t.step[key] = 'keep';
      }
      return true;
    }
    case 'keep': {
      const drawn = t.drawn[key] || [];
      if (step !== 'keep' || !drawn.includes(msg.uid)) return false;
      s.hand[id].push(msg.uid);
      s.deck.push(...drawn.filter((u) => u !== msg.uid));
      t.drawn[key] = null;
      t.step[key] = 'main';
      return true;
    }
    case 'build': {
      if (!canBuild(s, id, key, msg.uid)) return false;
      const card = cardOf(s, msg.uid);
      s.gold[id] -= card.cost;
      s.hand[id] = s.hand[id].filter((u) => u !== msg.uid);
      s.city[id].push(msg.uid);
      t.built[key] = (t.built[key] || 0) + 1;
      log(s, {kind: 'built', actor: id, card: card.key});
      cue(s, `build_${card.type}`);
      checkGoal(s, id);
      return true;
    }
    case 'silence':
      return ability(() => {
        if (!['banditA', 'banditB'].includes(key) || !nameableNumbers(s, key).includes(msg.number)) return false;
        s.silenced = [...s.silenced, msg.number];
        log(s, {kind: 'named', actor: id, number: msg.number, verb: 'silence'});
        // Both Bandits: silence auto-breaks Pyrrhic when the number’s tier covers the card.
        const bothBandits = ['banditA', 'banditB'].every((b) => ownerOf(s, b) === id);
        const pyrrhic = bothBandits && commandFor(s, id, 'pyrrhic');
        if (pyrrhic && maxTierForNumber(msg.number) >= TIER[pyrrhic.frame]) {
          autoBreakCommand(s, ctx, id, 'pyrrhic');
        }
        return true;
      });
    case 'rob':
      return ability(() => {
        if (key !== 'thief' || !nameableNumbers(s, key).includes(msg.number) || s.robbed[msg.number]) return false;
        s.robbed[msg.number] = id;
        log(s, {kind: 'named', actor: id, number: msg.number, verb: 'rob'});
        return true;
      });
    case 'guess':
      return ability(() => {
        if (key !== 'fighter' || !hiddenPlayers(s, id).includes(msg.target) || !charOf(msg.guess)) return false;
        const right = s.hold[msg.target].includes(msg.guess) && !s.revealed[msg.guess];
        log(s, {kind: 'guess', actor: id, target: msg.target, card: msg.guess, right});
        if (right) noteWin(s, id, {kind: 'guessed', target: msg.target, guess: msg.guess, role: key});
        if (right && s.city[msg.target].length) targetPlayer(s, ctx, {kind: 'steal', actor: id, target: msg.target, card: key});
        // Fighter: a correct guess auto-breaks Pyrrhic (any tier).
        if (right) autoBreakCommand(s, ctx, id, 'pyrrhic');
        return true;
      });
    case 'steal': {
      const from = t.stealFrom[key];
      if (!from || !s.city[from].includes(msg.uid) || blocksDup(s, id, s.cards[msg.uid])) return false;
      delete t.stealFrom[key];
      const stoleCard = s.cards[msg.uid];
      moveDistrict(s, from, id, msg.uid);
      log(s, {kind: 'stole', actor: id, target: from, card: stoleCard});
      noteHit(s, from, {kind: 'stole', actor: id, card: stoleCard, role: key});
      noteWin(s, id, {kind: 'stole', target: from, card: stoleCard, role: key});
      return true;
    }
    case 'swapHand':
      return ability(() => {
        if (key !== 'mage' || !s.seats.includes(msg.target) || msg.target === id) return false;
        return targetPlayer(s, ctx, {kind: 'swap', actor: id, target: msg.target});
      });
    case 'redraw':
      return ability(() => {
        const out = (msg.uids || []).filter((u) => s.hand[id].includes(u));
        if (key !== 'mage' || !out.length) return false;
        s.hand[id] = s.hand[id].filter((u) => !out.includes(u));
        s.deck.push(...out);
        s.hand[id].push(...draw(s, out.length + 1));
        return true;
      });
    case 'reserve':
      return ability(() => {
        if (key !== 'princess' || !(s.unpicked || []).includes(msg.pick) || Object.values(s.reserved).includes(msg.pick)) return false;
        s.reserved[id] = msg.pick;
        log(s, {kind: 'reserved', actor: id});
        return true;
      });
    case 'buy':
      return ability(() => {
        const tg = key === 'official' && officialTargets(s, id).find((x) => x.uid === msg.uid);
        return tg ? targetPlayer(s, ctx, {kind: 'buy', actor: id, target: tg.owner, uid: tg.uid, price: tg.price}) : false;
      });
    case 'destroy':
      return ability(() => {
        const tg = key === 'general' && generalTargets(s, id).find((x) => x.uid === msg.uid);
        return tg ? targetPlayer(s, ctx, {kind: 'destroy', actor: id, target: tg.owner, uid: tg.uid, price: tg.price}) : false;
      });
    case 'invest':
      return ability(() => {
        const n = Math.floor(Number(msg.n) || 0);
        if (key !== 'scholar' || !s.city[id].includes(msg.uid) || n < 1 || n > 2 || s.gold[id] < n) return false;
        s.gold[id] -= n;
        s.invest[msg.uid] = (s.invest[msg.uid] || 0) + n;
        return true;
      });
    case 'gamble':
      return ability(() => {
        if (key !== 'lucky' || s.gold[id] < 1 || s.dice) return false;
        s.gold[id] -= 1;
        beginDice(s, ctx, {
          kind: 'lucky',
          after: 'gamble',
          rollers: [id],
          meta: {gambler: id, twins: (s.hold[id] || []).includes('twins') && !madnessMode(s)},
        });
        return true;
      });
    case 'smithy':
      if (step !== 'main' || t.smithy[key] || !has(s, id, 'smithy') || s.gold[id] < 2) return false;
      t.smithy[key] = true;
      s.gold[id] -= 2;
      s.hand[id].push(...draw(s, 3));
      return true;
    case 'lab':
      if (step !== 'main' || t.lab[key] || !has(s, id, 'laboratory') || !s.hand[id].includes(msg.uid)) return false;
      t.lab[key] = true;
      s.hand[id] = s.hand[id].filter((u) => u !== msg.uid);
      s.deck.push(msg.uid);
      gainGold(s, id, 2);
      return true;
    case 'marry': {
      const ev = commandFor(s, id, 'marriage');
      if (step !== 'main' || t.dated[key] || !canUseEvent(s, id, ev) || s.prompt) return false;
      const {mine, other} = msg;
      const open = (k) => s.owner[k] && s.revealed[k] && canAcceptSpouse(s, k);
      if (mine === other || !s.hold[id].includes(mine) || !open(mine) || !open(other) || !canFormMarriage(s, mine, other) || !canDatePair(s, mine, other)) return false;
      payEvent(s, id, ev);
      t.dated[key] = true;
      const otherOwner = ownerOf(s, other);
      if (otherOwner !== id) {
        ask(s, ctx, {kind: 'date', to: otherOwner, from: id, mine, other});
        return true;
      }
      finishDate(s, ctx, id, mine, other);
      return true;
    }
    case 'conquer': {
      const ev = commandFor(s, id, 'conquest');
      if (step !== 'main' || !canUseEvent(s, id, ev)) return false;
      const defender = s.seats.find((p) => p !== id && s.city[p].includes(msg.uid));
      const ally = msg.ally && msg.ally !== id && msg.ally !== defender && s.seats.includes(msg.ally) ? msg.ally : null;
      if (!defender || blocksDup(s, id, s.cards[msg.uid]) || !conquestValueMeetsFrame(valueOf(s, msg.uid), ev.frame)) return false;
      payEvent(s, id, ev);
      s.conquests = [
        ...s.conquests,
        {
          attacker: id,
          defender,
          uid: msg.uid,
          askAlly: ally,
          ally: null,
          offer: 0,
          askDefAlly: null,
          defAlly: null,
          defOffer: 0,
        },
      ];
      log(s, {kind: 'conquer', actor: id, target: defender, card: s.cards[msg.uid]});
      return true;
    }
    case 'extravagance': {
      const ev = commandFor(s, id, 'extravagance');
      if (step !== 'main' || !canUseEvent(s, id, ev)) return false;
      payEvent(s, id, ev);
      return resolveExtravagance(s, ctx, id, msg.gifts || {});
    }
    case 'end': {
      if (step === 'income' || step === 'keep') return false;
      // The Twins take a second full turn right away.
      if (key === 'twins' && !t.again[key]) {
        t.again[key] = true;
        t.step[key] = 'income';
        t.built[key] = 0;
        t.uses[key] = 0;
        t.smithy[key] = false;
        t.lab[key] = false;
        t.dated[key] = false;
        cue(s, 'twins_again');
        return true;
      }
      t.done[key] = true;
      if (t.cards.every((k) => t.done[k])) callNext(s, ctx);
      return true;
    }
    default:
      return false;
  }
}

/** Marriage date: both sides roll (tap for +1) die + Charisma; suitor must be higher. */
function finishDate(s, ctx, id, mine, other) {
  const otherOwner = ownerOf(s, other);
  if (!otherOwner || !s.owner[mine]) return;
  beginDice(s, ctx, {
    kind: 'marriage',
    after: 'marriage',
    rollers: [id, otherOwner],
    meta: {suitor: id, mine, other, otherOwner},
  });
}

// ------------------------------------------------------------------ conquest + round end

function startConquests(s, ctx) {
  s.turn = null;
  s.phase = 'conquest';
  s.conquestAt = -1;
  return nextConquest(s, ctx);
}

function nextConquest(s, ctx) {
  s.conquestAt += 1;
  const c = s.conquests[s.conquestAt];
  if (!c) return endRound(s, ctx);
  if (!s.city[c.defender].includes(c.uid)) return nextConquest(s, ctx);
  s.deadline = ctx.now + duration(ctx, PROMPT_S * 2);
  return advanceConquestSetup(s, ctx, s.conquestAt);
}

/**
 * Conquest hire chain: attack ally names a fee → defender picks a hire →
 * that hire names a fee → then the wall fight (priest shield still applies).
 */
function advanceConquestSetup(s, ctx, index) {
  const c = s.conquests[index];
  if (!c) return nextConquest(s, ctx);
  if (c.askAlly && !c.allyResolved) {
    ask(s, ctx, {kind: 'ally', to: c.askAlly, from: c.attacker, index, side: 'attack'});
    return undefined;
  }
  if (!c.defAllyPickDone) {
    const options = s.seats.filter((x) => x !== c.defender && x !== c.attacker);
    if (!options.length) {
      c.defAllyPickDone = true;
      c.defAllyResolved = true;
    } else {
      ask(s, ctx, {kind: 'defAllyPick', to: c.defender, from: c.attacker, index});
      return undefined;
    }
  }
  if (c.askDefAlly && !c.defAllyResolved) {
    ask(s, ctx, {kind: 'ally', to: c.askDefAlly, from: c.defender, index, side: 'defend'});
    return undefined;
  }
  return targetPlayer(s, ctx, {kind: 'conquest', actor: c.attacker, target: c.defender, index});
}

const combatOf = (s, id) => (id ? s.hold[id].reduce((n, k) => n + statOf(k, 'combat'), 0) : 0);

function resolveConquest(s, ctx, eff) {
  const c = s.conquests[eff.index];
  if (!c || !c.attacker || !c.defender) return nextConquest(s, ctx);
  beginDice(s, ctx, {
    kind: 'conquest',
    after: 'conquest',
    rollers: [c.attacker, c.defender],
    meta: {index: eff.index},
  });
  return undefined;
}

export function score(s, id) {
  return scoreBreakdown(s, id).total;
}

/** Points + line items + flavour notes for the end-game table. */
export function scoreBreakdown(s, id) {
  const city = s.city[id].map((u) => cardOf(s, u));
  const buildings = s.city[id].map((u) => {
    const d = cardOf(s, u);
    return {uid: u, key: d.key, pts: valueOf(s, u), en: d.en, zh: d.zh, es: d.es};
  });
  const districts = buildings.reduce((n, b) => n + b.pts, 0);
  const lines = [{id: 'districts', pts: districts, en: 'Districts', zh: '区域', es: 'Distritos'}];
  const effects = [];
  const types = new Set(city.map((c) => c.type));
  const missing = ['noble', 'religious', 'trade', 'military', 'unique'].filter((t) => !types.has(t)).length;
  const haunted = city.some((c) => c.key === 'haunted-quarter') && city.length > 1;
  if (missing === 0 || (haunted && missing <= 1)) {
    lines.push({id: 'types', pts: 3, en: 'All five types', zh: '五种类型齐全', es: 'Los cinco tipos'});
    if (haunted && missing === 1) {
      effects.push({
        en: 'Haunted Quarter filled a missing type.',
        zh: '鬼街补齐了缺失的类型。',
        es: 'El Barrio Encantado cubrió un tipo que faltaba.',
      });
    }
  }
  if (s.firstDone === id) {
    lines.push({id: 'first', pts: 4, en: 'First to finish', zh: '最先完成', es: 'Primero en terminar'});
    effects.push({
      en: 'First city to reach the goal.',
      zh: '最先达到目标城区数。',
      es: 'Primera ciudad en llegar a la meta.',
    });
  } else if (city.length >= s.st.goal) {
    lines.push({id: 'finish', pts: 2, en: 'Finished city', zh: '完成城区', es: 'Ciudad terminada'});
  }
  if (has(s, id, 'dragon-gate')) {
    lines.push({id: 'dragon-gate', pts: 2, en: 'Dragon Gate', zh: '龙门', es: 'Puerta del Dragón'});
    effects.push({en: 'Dragon Gate: +2.', zh: '龙门：+2。', es: 'Puerta del Dragón: +2.'});
  }
  if (has(s, id, 'map-room')) {
    const n = s.hand[id].length;
    lines.push({
      id: 'map-room',
      pts: n,
      en: `Map Room (${n} in hand)`,
      zh: `地图室（手牌 ${n}）`,
      es: `Sala de mapas (${n} en mano)`,
    });
    effects.push({
      en: `Map Room scored ${n} from cards in hand.`,
      zh: `地图室按手牌计 ${n} 分。`,
      es: `La sala de mapas sumó ${n} por cartas en mano.`,
    });
  }
  if (has(s, id, 'imperial-treasury')) {
    const n = s.gold[id];
    lines.push({
      id: 'imperial-treasury',
      pts: n,
      en: `Imperial Treasury (${n} gold)`,
      zh: `帝国金库（${n} 金币）`,
      es: `Tesoro imperial (${n} monedas)`,
    });
    effects.push({
      en: `Imperial Treasury scored leftover gold (${n}).`,
      zh: `帝国金库按剩余金币计 ${n} 分。`,
      es: `El tesoro imperial sumó el oro sobrante (${n}).`,
    });
  }
  if (has(s, id, 'statue') && s.crown === id) {
    lines.push({id: 'statue', pts: 5, en: 'Statue (crown)', zh: '雕像（持有王冠）', es: 'Estatua (corona)'});
    effects.push({
      en: 'Statue: +5 while holding the crown.',
      zh: '雕像：持有王冠时 +5。',
      es: 'Estatua: +5 si tienes la corona.',
    });
  }
  if (isOut(s, id)) {
    effects.push({
      en: 'Executed: command timed out.',
      zh: '已处决：敕令超时。',
      es: 'Ejecutado: el mandato se agotó.',
    });
  }
  const couples = (s.hold[id] || []).flatMap((k) => {
    const ps = partnersOf(s, k);
    return ps.length ? [`${charOf(k).en} + ${ps.map((p) => charOf(p).en).join('&')}`] : [];
  });
  const couplesZh = (s.hold[id] || []).flatMap((k) => {
    const ps = partnersOf(s, k);
    return ps.length ? [`${charOf(k).zh} + ${ps.map((p) => charOf(p).zh).join('、')}`] : [];
  });
  const couplesEs = (s.hold[id] || []).flatMap((k) => {
    const ps = partnersOf(s, k);
    return ps.length ? [`${charOf(k).es || charOf(k).en} + ${ps.map((p) => charOf(p).es || charOf(p).en).join('&')}`] : [];
  });
  if (couples.length) {
    effects.push({
      en: `Couple: ${couples.join(', ')}.`,
      zh: `一对：${couplesZh.join('；')}。`,
      es: `Pareja: ${couplesEs.join(', ')}.`,
    });
  }
  if (s.crown === id) {
    effects.push({
      en: 'Held the crown at the end.',
      zh: '终局持有王冠。',
      es: 'Tenía la corona al final.',
    });
  }
  const total = lines.reduce((n, row) => n + row.pts, 0);
  return {total, lines, effects, buildings};
}

function endRound(s, ctx) {
  s.turn = null;
  payPractice(s);
  if (commandsRoundEnd(s)) return undefined;
  if (isMadness(s)) return startRound(s, ctx);
  if (s.lastRound) {
    finishGame(s);
    cue(s, 'winner', {letter: letterOf(s, s.winner)});
    return undefined;
  }
  return startRound(s, ctx);
}

/** Time ran out: answer the prompt, pick for sleepy seats, or end unfinished turns. */
export function timeout(s, ctx) {
  if (!s.st) return false; // a game saved by the old 8-role edition
  // Arena result still on screen — wait, then resume the held clock / next phase.
  // (Dice in the air go first: a command used meanwhile must not hold them up.)
  if (s.resultUntil && !s.dice) {
    if (ctx.now < s.resultUntil) return false;
    finishResultShow(s, ctx);
    startQueuedDice(s, ctx);
    return true;
  }
  if (s.dice) {
    if (!s.dice.revealed) {
      if (ctx.now < s.dice.deadline) return false;
      return forceLaunchRemaining(s, ctx);
    }
    if (ctx.now < (s.dice.revealAt || 0) + DICE_SHOW_MS) return false;
    applyDiceOutcome(s, ctx);
    startQueuedDice(s, ctx);
    return true;
  }
  if (s.prompt) {
    if (ctx.now < s.prompt.deadline) return false;
    const done = promptTimeout(s, ctx);
    if (s.phase === 'call') s.deadline = Math.max(s.deadline, ctx.now + duration(ctx, 15));
    return done;
  }
  if (s.phase === 'draft') {
    for (const id of [...s.draft.wave]) {
      while (s.phase === 'draft' && s.draft.wave.includes(id) && picksLeft(s, id) > 0) {
        const options = s.draft.available.filter((k) => canPick(s, id, k));
        if (!options.length) {
          s.draft.picked[id] = s.st.picks;
          if (s.draft.wave.every((w) => s.draft.picked[w] >= s.st.picks)) nextWave(s, ctx);
          break;
        }
        draftPick(s, ctx, id, options[Math.floor(ctx.rng() * options.length)]);
      }
    }
    return true;
  }
  // Unanswered problems earn nothing; no bid by the deadline = pass (free).
  if (s.phase === 'auction') {
    resolveAuction(s, ctx);
    return true;
  }
  if (s.phase === 'pyrrhic') {
    startCalling(s, ctx);
    return true;
  }
  if (s.phase === 'conquest') {
    nextConquest(s, ctx);
    return true;
  }
  // Shared number window expired: auto-finish every seat still acting, then advance.
  if (s.phase === 'call' && s.turn) {
    if (s.turn.pause) {
      callNext(s, ctx);
      return true;
    }
    for (const key of s.turn.cards) {
      if (s.turn.done[key]) continue;
      const id = ownerOf(s, key);
      if (s.turn.step[key] === 'income') gainGold(s, id, 2);
      if (s.turn.step[key] === 'keep') {
        const drawn = s.turn.drawn[key] || [];
        if (drawn.length) {
          s.hand[id].push(drawn[0]);
          s.deck.push(...drawn.slice(1));
        }
      }
      // Twins mid-double-turn: don't grant a free second pass on timeout.
      s.turn.done[key] = true;
    }
    callNext(s, ctx);
    return true;
  }
  return false;
}
