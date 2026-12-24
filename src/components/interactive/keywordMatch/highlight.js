/**
 * Highlights each game's keywords in the lesson code above it.
 *
 * Uses the CSS Custom Highlight API: it paints text ranges and never touches the
 * DOM, so React, Prism and CodeMirror keep control of their own nodes. Browsers
 * without it just show plain code.
 *
 * Searched code: normal code blocks and PistonRunner editors (marked with
 * data-lesson-code), from the previous game down to this one. Exercises are left out.
 */
const CODE = '.theme-code-block pre, [data-lesson-code] .cm-content';
const GAME = '[data-keyword-match]';
const ALL = 'keyword-match';
const ACTIVE = 'keyword-match-active';

const games = new Map(); // game element -> {words, active}
let observer = null;
let timer = 0;

/** Same whole-word rule as scripts/verify-keyword-match.mjs. */
const pattern = (word) => {
  const esc = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // No lookbehind: older Safari cannot parse it. Group 1 is the character before the word.
  return new RegExp(`${/^\w/.test(word) ? '(^|\\W)' : '()'}(${esc})${/\w$/.test(word) ? '(?!\\w)' : ''}`, 'g');
};

/** Ranges of `word` in one line of code; a keyword may span several colored tokens. */
function rangesIn(line, word) {
  const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let text = '';
  while (walker.nextNode()) {
    nodes.push([walker.currentNode, text.length]);
    text += walker.currentNode.data;
  }
  const point = (at, isEnd) =>
    nodes.findLast(([, start]) => (isEnd ? start < at : start <= at));
  return [...text.matchAll(pattern(word))].map((m) => {
    const from = m.index + m[1].length;
    const to = from + m[2].length;
    const range = document.createRange();
    const [a, aStart] = point(from, false);
    const [b, bStart] = point(to, true);
    range.setStart(a, from - aStart);
    range.setEnd(b, to - bStart);
    return range;
  });
}

function paint() {
  const all = [];
  const active = [];
  let blocks = [];
  for (const el of document.querySelectorAll(`${CODE}, ${GAME}`)) {
    if (!el.matches(GAME)) {
      blocks.push(el);
      continue;
    }
    const game = games.get(el);
    if (game) {
      const lines = blocks.flatMap((b) => [...b.querySelectorAll('.token-line, .cm-line')]);
      for (const word of game.words) {
        const into = word === game.active ? active : all;
        for (const line of lines) into.push(...rangesIn(line, word));
      }
    }
    blocks = [];
  }
  CSS.highlights.set(ALL, new Highlight(...all));
  const strong = new Highlight(...active);
  strong.priority = 1;
  CSS.highlights.set(ACTIVE, strong);
}

const schedule = () => {
  window.clearTimeout(timer);
  timer = window.setTimeout(paint, 120);
};

/** Show (or update) a game's keywords; `active` is the one being dragged or picked. */
export function highlightWords(el, words, active) {
  if (!el || typeof Highlight === 'undefined' || !CSS.highlights) return;
  const isNew = !games.has(el);
  games.set(el, {words, active});
  if (!observer) {
    // Code can appear later: lazy runners, opened solutions, lab steps, theme change.
    observer = new MutationObserver(schedule);
    observer.observe(document.body, {childList: true, subtree: true, characterData: true});
  }
  if (isNew) schedule();
  else paint();
}

export function clearWords(el) {
  if (!games.delete(el)) return;
  if (games.size) {
    schedule();
    return;
  }
  window.clearTimeout(timer);
  observer?.disconnect();
  observer = null;
  CSS.highlights.delete(ALL);
  CSS.highlights.delete(ACTIVE);
}
