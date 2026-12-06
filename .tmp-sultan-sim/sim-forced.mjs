import sultan from '../src/components/party/games/sultan/index.js';

function mulberry(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const problems = [];
const stats = {games: 0, wins: {}, hits: {}, buysViews: 0, destroysViews: 0, stealViews: 0, multiOwner: 0, maxRoundNews: 0, staleNews: 0};

function check(cond, msg) {
  if (!cond) problems.push(msg);
}

function runGame(seed, n, mode) {
  const rng = mulberry(seed);
  let now = 1_000_000;
  const ctx = {rng, get now() { return now; }};
  const seats = Array.from({length: n}, (_, i) => `p${i}`);
  const g = {settings: {mode, events: mode === 'madness' ? 'on' : 'off', math: 'off', civil: 'off'}, players: Object.fromEntries(seats.map((p, i) => [p, {name: `P${i}`, avatar: '🙂', color: '#123'}]))};
  const s = sultan.setup(g, seats, ctx);
  const realNow = Date.now;
  Date.now = () => now;
  try {
    for (let step = 0; step < 20000 && !s.over; step++) {
      let moved = false;
      for (const id of seats) {
        if (s.phase === 'call' && step % 7 === 0) s.gold[id] = Math.max(s.gold[id], 12);
        let msg = sultan.bot(s, g, id, {...ctx, rng});
        if (msg && msg.action === 'guess') {
          const hidden = s.hold[msg.target].filter((k) => !s.revealed[k]);
          if (hidden.length) msg = {...msg, guess: hidden[0]};
        }
        if (msg && sultan.input(s, g, id, {...msg, round: s.round}, ctx)) moved = true;
        // Every seat's phone view must build without throwing.
        const v = sultan.view(s, g, id, ctx);
        if (v.turn) {
          if (v.turn.buys.length) stats.buysViews++;
          if (v.turn.destroys.length) stats.destroysViews++;
          if (v.turn.stealFrom) stats.stealViews++;
          for (const list of [v.turn.buys, v.turn.destroys, v.turn.targets, v.turn.stealFrom || []]) {
            for (const x of list) check(x.ownerId && seats.includes(x.ownerId), `target without ownerId seed=${seed}`);
            const owners = new Set(list.map((x) => x.ownerId));
            if (owners.size > 1) stats.multiOwner++;
          }
        }
        check(v.players.every((p) => typeof p.letter === 'string' && p.letter), `player without letter seed=${seed}`);
        if (v.news && v.news.hits) {
          const rounds = new Set(((s.hitNews && s.hitNews[id]) || []).map((h) => h.round));
          check(rounds.size <= 1, `hitNews has several rounds seed=${seed} ${[...rounds]}`);
          for (const h of v.news.hits) {
            if (h.win) stats.wins[h.kind] = (stats.wins[h.kind] || 0) + 1;
            else stats.hits[h.kind] = (stats.hits[h.kind] || 0) + 1;
            check(h.actorName && h.actorName !== '?', `news without name seed=${seed} ${JSON.stringify(h)}`);
            check(h.actor !== id, `news names self seed=${seed} ${JSON.stringify(h)}`);
            if (h.win && h.kind === 'robbed') check(h.n > 0, `rob win with 0 coins seed=${seed}`);
            if (h.win && h.kind === 'guessed') check(h.guess, `guess win without card seed=${seed}`);
            if (h.win && h.kind === 'stole') check(h.card && h.code, `steal win without card/code seed=${seed}`);
          }
          const raw = (s.hitNews && s.hitNews[id]) || [];
          const newest = Math.max(0, ...raw.map((h) => h.round || 0));
          if (v.news.hits.length && newest < s.round - 1) stats.staleNews++;
        }
      }
      now += moved ? 300 : 5000;
      sultan.tick(s, g, ctx);
    }
  } finally {
    Date.now = realNow;
  }
  check(s.over, `game did not finish seed=${seed} n=${n} round=${s.round} phase=${s.phase}`);
  stats.games++;
}

for (let seed = 1; seed <= 18; seed++) {
  const n = 3 + (seed % 6);
  try {
    runGame(seed, n, seed % 3 === 0 ? 'madness' : 'classic');
  } catch (e) {
    problems.push(`crash seed=${seed} n=${n}: ${e && e.stack ? e.stack.split('\n').slice(0, 4).join(' | ') : e}`);
  }
}

console.log(JSON.stringify(stats, null, 1));
const uniq = [...new Set(problems)];
console.log(`problems: ${uniq.length}`);
for (const p of uniq.slice(0, 30)) console.log(' -', p);
