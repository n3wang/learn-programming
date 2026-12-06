import sultan from '../src/components/party/games/sultan/index.js';

let seed = 1;
const rng = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
let now = 1_000_000;
const ctx = {rng, get now() { return now; }};
const seats = ['p0', 'p1', 'p2', 'p3'];
const g = {settings: {math: 'off', civil: 'off'}, players: Object.fromEntries(seats.map((p, i) => [p, {name: `P${i}`}]))};
const s = sultan.setup(g, seats, ctx);
Date.now = () => now;
let lastPhase = '';
for (let step = 0; step < 400 && !s.over; step++) {
  for (const id of seats) {
    const msg = sultan.bot(s, g, id, {...ctx, rng});
    const ok = msg ? sultan.input(s, g, id, {...msg, round: s.round}, ctx) : null;
    if (msg && step < 60) console.log(step, s.round, s.phase, id, JSON.stringify(msg).slice(0, 90), ok);
  }
  const ph = `${s.round}:${s.phase}`;
  if (ph !== lastPhase) {
    console.log('--', ph, 'cities', seats.map((p) => s.city[p].length).join(','), 'gold', seats.map((p) => s.gold[p]).join(','), 'hold', seats.map((p) => s.hold[p].length).join(','), 'deadline', s.deadline ? s.deadline - now : null);
    lastPhase = ph;
  }
  now += 1000;
  sultan.tick(s, g, ctx);
}
console.log('goal', s.st.goal, 'over', s.over, 'round', s.round);
