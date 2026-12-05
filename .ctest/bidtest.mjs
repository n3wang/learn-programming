import {JSDOM} from 'jsdom';
const dom = new JSDOM('<!doctype html><div id="root"></div>', {pretendToBeVisual: true, url: 'https://example.org/party/play'});
Object.defineProperty(globalThis, 'navigator', {value: dom.window.navigator, configurable: true});
for (const k of ['window', 'document', 'HTMLElement', 'Node', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) globalThis[k] = dom.window[k] ?? globalThis[k];
globalThis.IS_REACT_ACT_ENVIRONMENT = true; console.error = () => {};
const React = (await import('react')).default; const {createRoot} = await import('react-dom/client'); const {act} = await import('react-dom/test-utils');
const {setupSultan, timeout, botMove, makeRng} = await import('./rules.bundle.mjs');
const which = process.argv[2];
const sultan = (await import(which === 'old' ? './old.bundle.mjs' : './new.bundle.mjs')).default;
// Get a real auction where 'a' is on the bid screen.
const rng = makeRng(3); let now = Date.now(); const ctx = () => ({rng, now, speed: 1, lang: 'en', seatOf: () => 1});
const seats = ['a', 'b', 'c']; const g = {players: Object.fromEntries(seats.map((id, i) => [id, {name: id, color: '#e4572e', seat: i + 1}])), settings: {}};
const s = setupSultan(seats, ctx(), {select: 'auction'}); s.seats = seats;
let v;
for (let i = 0; i < 400; i++) { now += 400; v = sultan.view(s, g, 'a', ctx()); if (v.kind === 'bid' && v.bid.cap >= 2) break;
  const m = v.kind === 'quiz' ? botMove(s, 'a', () => 0.1) : null; if (m && m.action === 'quiz') { m.value = s.auction.quiz.a[m.index].a; sultan.input(s, g, 'a', m, ctx()); }
  if (s.deadline && now >= s.deadline) timeout(s, ctx()); }
if (!v || v.kind !== 'bid') { s.gold.a = 5; v = sultan.view(s, g, 'a', ctx()); }
const el = document.getElementById('root'); const root = createRoot(el);
const show = (view, msLeft = 60000) => act(async () => root.render(React.createElement(sultan.PhoneView, {view, lang: 'en', send: (m) => sent.push(m), pending: [], msLeft})));
const sent = [];
await show(v);
await act(async () => { await new Promise((r) => setTimeout(r, 2300)); }); // quiz → bid pause
await show(v);
const plus = () => [...el.querySelectorAll('button')].find((b) => b.textContent.trim() === '+' && !b.disabled);
const badge = () => { const t = [...el.querySelectorAll('[class*=bidBadge]')].map((x) => x.textContent).join(','); return t || '(none)'; };
if (!plus()) { console.log(which, 'no + button; kind', v.kind, 'cap', v.bid && v.bid.cap); process.exit(); }
await act(async () => plus().click()); await act(async () => plus().click());
const before = badge();
// Bad Wi-Fi: the host's next update (someone else moved, an ack…) arrives as a fresh copy of the same screen.
await show(JSON.parse(JSON.stringify(sultan.view(s, g, 'a', ctx()))));
await show(JSON.parse(JSON.stringify(sultan.view(s, g, 'a', ctx()))));
const after = badge();
console.log(which, '| stacked coins before update:', before, '| after host updates:', after, after === before ? 'KEPT' : 'LOST');
// Clock nearly out with unsent coins → the phone sends them itself (new code only).
await show(JSON.parse(JSON.stringify(sultan.view(s, g, 'a', ctx()))), 6000);
console.log(which, '| auto-sent near deadline:', JSON.stringify(sent));
