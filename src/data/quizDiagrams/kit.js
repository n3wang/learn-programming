/**
 * Drawing kit for quiz diagrams. Plain functions that return SVG strings, with
 * no React or DOM, so the site and scripts/export-anki.mjs draw the same picture.
 *
 * One diagram is `{hook, draw}`. `draw(pen)` runs twice: once with the answer
 * hidden (before) and once revealed (after). See README.md in this folder.
 */
import {icon} from './icons.js';

export {icon};

const W = 640;
const H = 250;

export const INK = '#1f2937';
export const GRAY = '#6b7280';
export const RED = '#dc2626';
export const GREEN = '#15803d';
export const BLUE = '#1d4ed8';
export const AMBER = '#b45309';
const COLORS = [INK, GRAY, RED, GREEN, BLUE, AMBER];

/** Box styles: [fill, stroke, text] */
const STYLES = {
  plain: ['#ffffff', '#d1d5db', INK],
  gray: ['#f3f4f6', GRAY, INK],
  good: ['#dcfce7', GREEN, INK],
  bad: ['#fee2e2', RED, INK],
  info: ['#dbeafe', BLUE, INK],
  warn: ['#fef3c7', AMBER, INK],
  dark: ['#111827', INK, '#e5e7eb'],
};
const TERM = {g: '#4ade80', r: '#f87171', y: '#fcd34d', b: '#93c5fd', d: '#9ca3af'};

const SANS = 'Helvetica,Arial,Roboto,sans-serif';
const MONO = "Menlo,Consolas,'DejaVu Sans Mono',monospace";

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const flat = (parts) => [parts].flat(Infinity).filter(Boolean).join('');

/** Largest size up to `z` at which the longest line fits in `w`. */
function fit(lines, z, w, mono) {
  const longest = Math.max(1, ...lines.map((l) => l.length));
  return Math.min(z, Math.floor((w / (longest * (mono ? 0.605 : 0.55))) * 10) / 10);
}

/** Text. o: z size, c color, a anchor, b bold, m mono, w max width */
export function t(x, y, s, o = {}) {
  const z = o.w ? fit([String(s)], o.z || 15, o.w, o.m) : o.z || 15;
  return `<text x="${x}" y="${y}" font-size="${z}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}" font-weight="${o.b ? 700 : 400}" font-family="${o.m ? MONO : SANS}" xml:space="preserve">${esc(s)}</text>`;
}

/**
 * Rounded box with centered text (\n for lines) that shrinks to fit.
 * o.icon adds a miniature (see ICONS.md): above the text, or left of it when
 * the box is shorter than 64.
 */
export function box(x, y, w, h, s = '', style = 'gray', o = {}) {
  const [fill, stroke, ink] = STYLES[style];
  const lines = s ? String(s).split('\n') : [];
  // the area left for the text
  let tx = x;
  let ty = y;
  let tw = w;
  let th = h;
  let picture = '';
  if (o.icon) {
    const color = style === 'dark' ? ink : style === 'plain' ? INK : stroke;
    if (!lines.length || h >= 64) {
      const size = Math.min(30, h * (lines.length ? 0.3 : 0.6), w - 12);
      picture = icon(o.icon, x + (w - size) / 2, y + (lines.length ? 8 : (h - size) / 2), size, color);
      ty = y + size + 8;
      th = h - size - 10;
    } else {
      const size = Math.min(h - 8, 26);
      picture = icon(o.icon, x + 8, y + (h - size) / 2, size, color);
      tx = x + size + 10;
      tw = w - size - 12;
    }
  }
  const z = Math.min(fit(lines, o.z || 15, tw - 12, o.m), lines.length ? (th - 4) / (lines.length * 1.24) : 99);
  const y0 = ty + th / 2 - (lines.length - 1) * z * 0.62 + z * 0.35;
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw || 2}"/>` +
    picture +
    lines.map((l, i) => t(tx + tw / 2, +(y0 + i * z * 1.24).toFixed(1), l, {z, c: o.c || ink, b: 1, m: o.m})).join('')
  );
}

export function line(x1, y1, x2, y2, c = INK, o = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${o.w || 3}"${o.d ? ' stroke-dasharray="7 5"' : ''}${o.head ? ` marker-end="url(#m${c.slice(1)})"` : ''}/>`;
}
export const arrow = (x1, y1, x2, y2, c = INK, o = {}) => line(x1, y1, x2, y2, c, {...o, head: 1});
/** Free path with an arrow head at the end ({plain: 1}: no head). */
export const curve = (d, c = INK, o = {}) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${o.w || 3}"${o.d ? ' stroke-dasharray="7 5"' : ''}${o.plain ? '' : ` marker-end="url(#m${c.slice(1)})"`}/>`;

export const cross = (x, y, r = 11) =>
  `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`;
export const tick = (x, y, r = 10) =>
  `<path d="M${x - r} ${y}L${x - r / 4} ${y + r * 0.8}L${x + r * 1.2} ${y - r}" fill="none" stroke="${GREEN}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
export const dot = (x, y, c = INK, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

export function person(x, y, c = BLUE, label) {
  return (
    `<circle cx="${x}" cy="${y}" r="10" fill="${c}"/><path d="M${x - 17} ${y + 34}a17 20 0 0 1 34 0z" fill="${c}"/>` +
    (label ? t(x, y + 53, label, {z: 14, c, b: 1}) : '')
  );
}
export const lock = (x, y, c = AMBER) =>
  `<path d="M${x - 11} ${y}v-10a11 11 0 0 1 22 0v10" fill="none" stroke="${c}" stroke-width="5"/><rect x="${x - 18}" y="${y}" width="36" height="28" rx="4" fill="${c}"/>`;
export const key = (x, y, c = GREEN) =>
  `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${c}" stroke-width="5"/><path d="M${x + 9} ${y}h28v9M${x + 28} ${y}v8" fill="none" stroke="${c}" stroke-width="5"/>`;

export function disk(x, y, w, h, s = '', style = 'info', o = {}) {
  const [fill, stroke] = STYLES[style];
  const r = 9;
  const lines = s ? String(s).split('\n') : [];
  const z = fit(lines, o.z || 14, w - 10, o.m);
  return (
    `<path d="M${x} ${y + r}V${y + h - r}A${w / 2} ${r} 0 0 0 ${x + w} ${y + h - r}V${y + r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
    `<ellipse cx="${x + w / 2}" cy="${y + r}" rx="${w / 2}" ry="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
    lines
      .map((l, i) => t(x + w / 2, +(y + h / 2 + r + 3 + (i - (lines.length - 1) / 2) * z * 1.2).toFixed(1), l, {z, b: 1, m: o.m}))
      .join('')
  );
}
export function folder(x, y, w, h, s = '', style = 'warn', o = {}) {
  const [fill, stroke] = STYLES[style];
  return (
    `<path d="M${x} ${y + 12}v-6a6 6 0 0 1 6 -6h${w * 0.28}l12 12z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
    box(x, y + 12, w, h - 12, '', style) +
    (s ? t(x + w / 2, y + 32, s, {z: o.z || 15, b: 1, m: 1, w: w - 12}) : '')
  );
}

function questionBox(x, y, w, h) {
  const z = Math.min(40, h * 0.7, w * 0.8);
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff" stroke="${AMBER}" stroke-width="3" stroke-dasharray="8 6"/>` +
    t(x + w / 2, +(y + h / 2 + z * 0.35).toFixed(1), '?', {z, c: AMBER, b: 1})
  );
}

/** The pen carries everything that depends on before/after. */
function makePen(shown) {
  const q = (x, y, w, h, ...els) => (shown ? flat(els) : questionBox(x, y, w, h));

  /**
   * Terminal. Markup inside a line: {g|text} colors it (g r y b d) and
   * {?|text} is the answer: "?" before, green after.
   */
  function term(x, y, w, h, lines, o = {}) {
    const parsed = lines.map((l) =>
      [...String(l).matchAll(/\{([grybd?])\|([^}]*)\}|([^{]+|\{)/g)].map((m) =>
        m[1] ? {k: m[1], s: m[1] === '?' && !shown ? ' ? ' : m[2]} : {k: '', s: m[3]},
      ),
    );
    const widths = parsed.map((segs) => 'x'.repeat(segs.reduce((n, s) => n + s.s.length, 0)));
    const lh = (h - 16) / lines.length;
    const z = Math.min(fit(widths, o.z || 18, w - 28, true), lh / 1.25);
    const cw = z * 0.602;
    return (
      box(x, y, w, h, '', 'dark') +
      parsed
        .map((segs, i) => {
          let cx = x + 14;
          const cy = +(y + 8 + lh * (i + 0.5) + z * 0.35).toFixed(1);
          return segs
            .map((s) => {
              const at = +cx.toFixed(1);
              cx += s.s.length * cw;
              if (s.k === '?' && !shown) {
                return (
                  `<rect x="${at}" y="${(cy - z).toFixed(1)}" width="${(cw * 3).toFixed(1)}" height="${(z * 1.3).toFixed(1)}" rx="4" fill="#fff" stroke="${AMBER}" stroke-width="2" stroke-dasharray="5 3"/>` +
                  t(+(at + cw * 1.5).toFixed(1), cy, '?', {z, c: AMBER, b: 1})
                );
              }
              const c = s.k === '?' ? TERM.g : TERM[s.k] || '#e5e7eb';
              return t(at, cy, s.s, {z, c, a: 'start', m: 1, b: s.k === '?'});
            })
            .join('');
        })
        .join('')
    );
  }

  /**
   * Side-by-side options. item: {top, big, sub, hit}. `hide` lists the fields
   * masked before the answer; `mark` highlights the asked-about card up front
   * (only when the question itself names it).
   */
  function cards(items, o = {}) {
    const {y = 14, h = 222, hide = ['big', 'sub'], mark = false} = o;
    const gap = 12;
    const w = (W - 40 - gap * (items.length - 1)) / items.length;
    return items
      .map((it, i) => {
        const x = +(20 + i * (w + gap)).toFixed(1);
        const lit = it.hit && (shown || mark);
        const c = lit ? GREEN : INK;
        const mid = x + w / 2;
        const part = (name, py, ph, el) => (it[name] ? (hide.includes(name) ? q(x + 12, py, w - 24, ph, el) : el) : '');
        const topLines = String(it.top || '').split('\n');
        const subLines = String(it.sub || '').split('\n');
        const zTop = fit(topLines, 16, w - 16, false);
        const zSub = fit(subLines, 15, w - 16, false);
        return (
          box(x, y, w, h, '', lit ? 'good' : 'plain', {sw: lit ? 4 : 2}) +
          part('top', y + 14, h * 0.22, topLines.map((l, j) => t(mid, y + 32 + j * 20, l, {z: zTop, b: 1})).join('')) +
          part('big', y + h * 0.36, h * 0.26, t(mid, y + h * 0.56, it.big, {z: o.z || 34, c, b: 1, m: 1, w: w - 18})) +
          part('sub', y + h * 0.7, h * 0.24, subLines.map((l, j) => t(mid, y + h * 0.8 + j * 19, l, {z: zSub, c: lit ? GREEN : GRAY, b: lit})).join(''))
        );
      })
      .join('');
  }

  /** Boxes joined by arrows. item: [text, style, hidden?, {m}] */
  function chain(items, o = {}) {
    const {x = 20, y = 90, w = 600, h = 70, gap = 34} = o;
    const bw = (w - gap * (items.length - 1)) / items.length;
    return items
      .map(([s, style = 'gray', hidden, bo], i) => {
        const bx = +(x + i * (bw + gap)).toFixed(1);
        const b = box(bx, y, bw, h, s, style, {z: 16, ...bo});
        return (
          (hidden ? q(bx, y, bw, h, b) : b) +
          (i < items.length - 1 ? arrow(bx + bw + 3, y + h / 2, bx + bw + gap - 4, y + h / 2) : '')
        );
      })
      .join('');
  }

  /**
   * Numbered steps for "put these in order" questions: every step is masked.
   * item: 'text' or ['text', icon], where the icon shows what the step leaves
   * behind (see ICONS.md). It is revealed together with the text.
   */
  function steps(items) {
    const list = items.map((it) => (Array.isArray(it) ? it : [it]));
    const tall = list.some(([, pic]) => pic); // icons need a taller box
    const bh = tall ? 106 : 88;
    const pitch = tall ? 124 : 118;
    const cols = list.length > 6 ? 4 : list.length === 4 || list.length === 2 ? 2 : 3;
    const y0 = list.length <= cols ? (tall ? 72 : 78) : tall ? 14 : 22; // one row: in the middle
    const gap = 26;
    const bw = (600 - gap * (cols - 1)) / cols;
    return list
      .map(([s, pic], i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = 20 + c * (bw + gap);
        const y = y0 + r * pitch;
        const next = i === list.length - 1 ? '' : c < cols - 1
          ? arrow(x + bw + 2, y + bh / 2, x + bw + gap - 3, y + bh / 2)
          : curve(`M${x + bw / 2} ${y + bh + 2}V${y + bh + (tall ? 8 : 15)}H${20 + bw / 2}V${y + pitch - 3}`, INK, {w: 2});
        return (
          q(x, y, bw, bh, box(x, y, bw, bh, s, i === list.length - 1 ? 'good' : 'info', {z: cols === 4 ? 17 : 19, icon: pic})) +
          next +
          dot(x + 4, y + 2, INK, 13) +
          t(x + 4, y + 7, i + 1, {z: 14, c: '#fff', b: 1})
        );
      })
      .join('');
  }

  /**
   * Table of "this gives that". item: [left, right, style, hide] where hide is
   * 'r' (default), 'l', 'b' (both) or '' (nothing). o: heads, lw, m, rm, z,
   * low (bottom edge, to leave room for something below)
   */
  function rows(items, o = {}) {
    const {heads, lw = 300, m = 1, rm = 0, z = 20, low = 234} = o;
    const top = heads ? 44 : 18;
    const gap = 12;
    const h = Math.min(84, (low - top - gap * (items.length - 1)) / items.length);
    const y0 = top + (low - top - h * items.length - gap * (items.length - 1)) / 2;
    const rx = 20 + lw + 44;
    const rw = 620 - rx;
    return (
      (heads ? t(20 + lw / 2, 32, heads[0], {b: 1, z: 17}) + t(rx + rw / 2, 32, heads[1], {b: 1, z: 17}) : '') +
      items
        .map(([l, r, style = 'good', hide = 'r'], i) => {
          const y = +(y0 + i * (h + gap)).toFixed(1);
          const left = box(20, y, lw, h, l, 'gray', {m, z});
          const right = box(rx, y, rw, h, r, style, {m: rm, z});
          return (
            (hide === 'l' || hide === 'b' ? q(20, y, lw, h, left) : left) +
            arrow(20 + lw + 5, y + h / 2, rx - 6, y + h / 2) +
            (hide === 'r' || hide === 'b' ? q(rx, y, rw, h, right) : right)
          );
        })
        .join('')
    );
  }

  /** A list drawn as boxes with index numbers. o: x, y, w, h, hit, hide, idx, style */
  function cells(items, o = {}) {
    const {x = 20, y = 60, w = 600, h = 64, hit = [], hide = [], idx = true, style = 'info'} = o;
    const cw = w / items.length;
    return items
      .map((s, i) => {
        const cx = +(x + i * cw).toFixed(1);
        const el = box(cx, y, cw - 6, h, s, shown && hit.includes(i) ? 'good' : style, {z: 22, m: 1});
        return (idx ? t(cx + (cw - 6) / 2, y - 8, i, {z: 15, c: GRAY, m: 1}) : '') + (hide.includes(i) ? q(cx, y, cw - 6, h, el) : el);
      })
      .join('');
  }

  return {
    shown,
    q,
    back: (...els) => (shown ? flat(els) : ''),
    front: (...els) => (shown ? '' : flat(els)),
    term,
    cards,
    chain,
    steps,
    rows,
    cells,
  };
}

const marker = (c) =>
  `<marker id="m${c.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;

/** Whole picture as an SVG string. After the answer, a memory hook is added. */
export function renderDiagram({hook, draw}, shown) {
  const body = flat(draw(makePen(shown)));
  const h = shown ? H + 50 : H;
  const defs = COLORS.filter((c) => body.includes(`url(#m${c.slice(1)})`)).map(marker).join('');
  const strip = shown
    ? `<path d="M0 252H640V288a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="${INK}"/>` +
      t(W / 2, 282, hook, {z: 17, c: '#fff', b: 1, w: 610})
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">${defs && `<defs>${defs}</defs>`}<rect width="${W}" height="${h}" rx="12" fill="#fff"/>${body}${strip}</svg>`;
}
