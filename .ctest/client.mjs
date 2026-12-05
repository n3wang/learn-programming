import {JSDOM} from 'jsdom';
const dom = new JSDOM('<!doctype html><div id="root"></div>', {pretendToBeVisual: true, url: 'https://example.org/party/play'});
Object.defineProperty(globalThis, 'navigator', {value: dom.window.navigator, configurable: true}); for (const k of ['window', 'document', 'HTMLElement', 'Node', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) globalThis[k] = dom.window[k] ?? globalThis[k];
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.matchMedia = window.matchMedia || (() => ({matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}}));
const React = (await import('react')).default;
const {createRoot} = await import('react-dom/client');
const {act} = await import('react-dom/test-utils');
const {setupSultan, timeout} = await import('./rules.bundle.mjs');
const {botMove} = await import('./rules.bundle.mjs');
const {makeRng} = await import('./rules.bundle.mjs');
const which = process.argv[2];
const sultan = (await import(which === 'old' ? './old.bundle.mjs' : './new.bundle.mjs')).default;
const errs = new Map();
const origErr = console.error; console.error = (...a) => { const m = String(a[0] && a[0].message || a[0]); if (/Rendered (more|fewer) hooks|change in the order of Hooks|Minified React error/.test(m)) errs.set(m.slice(0, 120), (errs.get(m.slice(0, 120)) || 0) + 1); };
class Boundary extends React.Component { constructor(p) { super(p); this.state = {err: null}; } static getDerivedStateFromError(err) { return {err}; } componentDidCatch(err) { const m = String(err.message).slice(0, 120); errs.set('CRASH: ' + m, (errs.get('CRASH: ' + m) || 0) + 1); } render() { return this.state.err ? null : this.props.children; } }
let crashes = 0, transitions = 0, taps = 0, keeps = 0, kinds = {};
for (let seed = 1; seed <= 6; seed++) {
  const rng = makeRng(seed); let now = Date.now();
  const ctx = () => ({rng, now, speed: 1, lang: 'en', seatOf: () => 1});
  const seats = ['a', 'b', 'c'];
  const g = {players: Object.fromEntries(seats.map((id, i) => [id, {name: id, color: '#e4572e', seat: i + 1}])), settings: {}};
  const s = setupSultan(seats, ctx(), seed % 2 ? {} : {select: 'auction'}); s.seats = seats;
  // One mounted phone for player 'a', re-rendered like PlayerShell does.
  const el = document.createElement('div'); document.body.appendChild(el);
  const root = createRoot(el);
  let key = 0;
  const show = async (view, pending = []) => { await act(async () => { root.render(React.createElement(Boundary, {key}, React.createElement(sultan.PhoneView, {view, lang: 'en', send: () => {}, pending}))); }); };
  for (let step = 0; step < 2500 && !s.over; step++) {
    now += 400;
    const v = sultan.view(s, g, 'a', ctx());
    await show(v); transitions++;
    // Let the phone's own short timers (quiz → bid pause, reveal) run out, as on a real phone.
    if (v.kind === 'turn' && v.turn && v.turn.step === 'income' && !el.querySelector('[class*=incomePick]')) {
      await act(async () => { await new Promise((r) => setTimeout(r, 2300)); });
    }
    kinds[v.kind + (v.turn ? ':' + v.turn.step : '')] = (kinds[v.kind + (v.turn ? ':' + v.turn.step : '')] || 0) + 1;
    if (v.kind === 'turn' && v.turn && v.turn.step === 'income') {
      taps++;
      // Tap "2 coins": instant screen first, then the host's answer.
      if (taps === 1) console.log('INCOME SCREEN TEXT:', el.textContent.slice(0, 120));
      const pickCards = taps % 2 === 0;
      const msg = {action: pickCards ? 'cards' : 'gold', card: v.turn.card, round: v.round};
      await show(v, [msg]); transitions++;
      sultan.input(s, g, 'a', msg, ctx());
      const v2 = sultan.view(s, g, 'a', ctx());
      await show(v2); transitions++;
      if (v2.kind === 'turn' && v2.turn && v2.turn.step === 'keep') {
        keeps++;
        const keep = {action: 'keep', uid: v2.turn.drawn[0].uid, card: v2.turn.card, round: v2.round};
        await show(v2, [keep]); transitions++;
        sultan.input(s, g, 'a', keep, ctx());
        await show(sultan.view(s, g, 'a', ctx())); transitions++;
      }
    } else { const m = botMove(s, 'a', rng); if (m) sultan.input(s, g, 'a', m, ctx()); }
    for (const id of ['b', 'c']) { const m = botMove(s, id, rng); if (m) sultan.input(s, g, id, m, ctx()); }
    if (s.deadline && now >= s.deadline) timeout(s, ctx());
    if ([...errs.keys()].some((k) => k.startsWith('CRASH'))) { key++; }
  }
  await act(async () => root.unmount());
}
crashes = [...errs.entries()].filter(([k]) => k.startsWith('CRASH')).reduce((n, [, c]) => n + c, 0);
console.log(which, '| screen updates:', transitions, '| income taps:', taps, '| keep-a-card picks:', keeps, '| crashes:', crashes, JSON.stringify(kinds));
for (const [k, c] of errs) console.log('  ', c, '×', k);
