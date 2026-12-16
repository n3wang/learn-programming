/**
 * Check packs — one Check page after every 3 lesson notes.
 *
 *   1a, 2a, 2b   → after-2b   (lesson-2b-check)
 *   2c, 2d, 3a   → after-3a   (lesson-3a-check)
 *   3b, 4a, 4b   → after-4b   (lesson-4b-check)
 *   4c, 4d, 5a   → after-5a   (lesson-5a-check)
 *   5b, 6a, 6b   → after-6b   (lesson-6b-check)
 *   7a, 8a, 9a   → after-9a   (lesson-9a-check)
 *   10a          → after-10a  (lesson-10-check-collections)
 *
 * Junior lessons (java/junior-lessons) get a Check after EVERY lesson:
 *   junior-N     → junior-N   (junior-N-check), cards in junior.js
 *
 * Every challenge carries a `lesson` tag; a pack is the challenges whose
 * lesson is in its block, plus the API docs those challenges point at. The
 * midterm*.js / challenges.js files are just where challenges are written.
 *
 * Like the intermediate CodeExercise cards, a Check card shows its base code:
 * the whole program (class, main, the given values) with a `// TODO` where
 * the student writes, and the expected output as a preview. withBase() turns
 * a snippet challenge (wrapPrefix + starter + wrapSuffix) into that form.
 */

import {API_DOCS as D1, CHALLENGES as C1} from './midterm1a2d';
import {API_DOCS as D2, CHALLENGES as C2} from './midterm3a4d';
import {API_DOCS as D3, CHALLENGES as C3} from './midterm5a7a';
import {API_DOCS as D4, CHALLENGES as C4} from './midterm8a10a';
import {
  API_DOCS as COLLECTIONS_DOCS,
  CHALLENGES as COLLECTIONS_CHALLENGES,
  STREAK_GOAL as COLLECTIONS_GOAL,
} from './challenges';
import {API_DOCS as JUNIOR_DOCS, CHALLENGES as JUNIOR_CHALLENGES} from './junior';
import {API_DOCS as EJ_DOCS, CHALLENGES as EJ_CHALLENGES} from './effective';
import {STREAK_GOAL} from './packHelpers';

const ALL_DOCS = {...COLLECTIONS_DOCS, ...D1, ...D2, ...D3, ...D4, ...JUNIOR_DOCS, ...EJ_DOCS};
const ALL_CHALLENGES = [
  ...C1,
  ...C2,
  ...C3,
  ...C4.filter((c) => c.lesson !== 'lesson-10a'),
  ...COLLECTIONS_CHALLENGES.map((c) => ({...c, lesson: 'lesson-10a'})),
  ...JUNIOR_CHALLENGES,
  ...EJ_CHALLENGES,
];

/** The blocks, in course order. */
export const CHECK_BLOCKS = [
  {
    id: 'after-2b',
    title: 'Check — Ch. 1a–2b',
    covers: 'Variables, data types, typecasting',
    lessons: ['lesson-1a', 'lesson-2a', 'lesson-2b'],
  },
  {
    id: 'after-3a',
    title: 'Check — Ch. 2c–3a',
    covers: 'Math methods, char, user input/parsing',
    lessons: ['lesson-2c', 'lesson-2d', 'lesson-3a'],
  },
  {
    id: 'after-4b',
    title: 'Check — Ch. 3b–4b',
    covers: 'Errors, boolean comparisons, if/else',
    lessons: ['lesson-3b', 'lesson-4a', 'lesson-4b'],
  },
  {
    id: 'after-5a',
    title: 'Check — Ch. 4c–5a',
    covers: 'Conditionals practice, string comparison, Random',
    lessons: ['lesson-4c', 'lesson-4d', 'lesson-5a'],
  },
  {
    id: 'after-6b',
    title: 'Check — Ch. 5b–6b',
    covers: 'More Random, while loops, for loops',
    lessons: ['lesson-5b', 'lesson-6a', 'lesson-6b'],
  },
  {
    id: 'after-9a',
    title: 'Check — Ch. 7a–9a',
    covers: 'Nested loops, arrays, methods',
    lessons: ['lesson-7a', 'lesson-8a', 'lesson-9a'],
  },
  {
    id: 'after-10a',
    title: 'Check — Ch. 10a',
    covers: 'Java Collections API',
    lessons: ['lesson-10a'],
  },
];

/** Junior lessons: one Check per lesson (pack id = lesson id). */
export const JUNIOR_BLOCKS = [
  ['ctci-1', 'Arrays, Strings & Hash Tables'],
  ['ctci-2', 'Linked Lists'],
  ['ctci-3', 'Stacks & Queues'],
  ['ctci-4', 'Trees & Graphs'],
  ['ctci-5', 'Bit Manipulation'],
  ['ctci-6', 'Math & Logic Puzzles'],
  ['ctci-7', 'Object-Oriented Design'],
  ['ctci-8', 'Recursion & Dynamic Programming'],
  ['ctci-9', 'System Design & Scalability'],
  ['ctci-10', 'Sorting & Searching'],
  ['ctci-11', 'Testing'],
  ['ctci-13', 'Java'],
  ['ctci-15', 'Threads & Locks'],
].map(([id, covers]) => ({id, title: `Check — ${covers}`, covers, lessons: [id]}));

/** Intermediate (Effective Java) lessons: a Check every 3–4 lessons, cards in effective.js. */
export const EJ_BLOCKS = [
  ['ej-1', 'Check 1 — Creating Objects & Object Methods', 'Items 1–14: factories, builders, singletons, try-with-resources, equals/hashCode, Comparable'],
  ['ej-2', 'Check 2 — Classes, Interfaces & Generics', 'Items 15–33: immutability, composition, interfaces, generic types and methods, wildcards'],
  ['ej-3', 'Check 3 — Enums, Annotations, Lambdas & Streams', 'Items 34–48'],
  ['ej-4', 'Check 4 — Methods & General Programming', 'Items 49–68'],
  ['ej-5', 'Check 5 — Exceptions & Concurrency', 'Items 69–81'],
  ['ej-6', 'Check 6 — Thread Safety & Serialization', 'Items 82–90'],
].map(([id, title, covers]) => ({id, title, covers, lessons: [id]}));

/** Pack ids from older layouts, kept so old embeds still load the block that covers them now. */
const LEGACY_IDS = {'after-2d': 'after-3a', 'after-4d': 'after-5a', 'after-7a': 'after-9a'};

/** Indent every non-empty line of `text` by `pad`. */
const indent = (text, pad) =>
  String(text)
    .split('\n')
    .map((line) => (line.trim() ? pad + line : line))
    .join('\n');

/**
 * Snippet challenge → full base program shown in the editor. The student's
 * part is indented to sit where the wrap left off; the student's part starts with
 * a `// TODO` line (unless the starter already has one). Tests and source checks are unchanged.
 */
export function withBase(c) {
  if (c.base || !(c.wrapPrefix || c.wrapSuffix)) return c;
  const prefix = c.wrapPrefix || '';
  const suffix = c.wrapSuffix || '';
  const lines = prefix.replace(/\n$/, '').split('\n');
  const last = lines[lines.length - 1] || '';
  const lead = (last.match(/^\s*/) || [''])[0];
  const pad = /\{\s*$/.test(last) ? `${lead}    ` : lead;
  const todo = '// TODO: write your code here';
  const body = (starter) => {
    const own = String(starter || '').replace(/\n+$/, '');
    return indent(/TODO/.test(own) ? own : own ? `${todo}\n${own}` : todo, pad);
  };
  const head = prefix.endsWith('\n') ? prefix : `${prefix}\n`;
  const join = (part) => `${head}${part}\n${suffix.replace(/^\n/, '')}`;
  return {
    ...c,
    base: true,
    starter: join(body(c.starter)),
    solution: join(indent(String(c.solution || '').replace(/\n+$/, ''), pad)),
    wrapPrefix: '',
    wrapSuffix: '',
  };
}

function blockPack(block) {
  const challenges = ALL_CHALLENGES.filter((c) => block.lessons.includes(c.lesson)).map(withBase);
  const apiDocs = {};
  for (const c of challenges) if (ALL_DOCS[c.api]) apiDocs[c.api] = ALL_DOCS[c.api];
  // A 3-lesson block may hold fewer than 10 cards: the streak is then one pass through the deck.
  return {...block, apiDocs, challenges, streakGoal: Math.min(STREAK_GOAL, challenges.length)};
}

/** @type {Record<string, object>} */
export const DRILL_PACKS = {
  ...Object.fromEntries([...CHECK_BLOCKS, ...JUNIOR_BLOCKS, ...EJ_BLOCKS].map((b) => [b.id, blockPack(b)])),
  /** Topic-only pool (snippet style, no base code). */
  collections: {
    id: 'collections',
    title: 'Java Collections API',
    covers: 'Chapter 10a only',
    lessons: ['lesson-10a'],
    apiDocs: COLLECTIONS_DOCS,
    challenges: COLLECTIONS_CHALLENGES,
    streakGoal: COLLECTIONS_GOAL,
  },
};

export function getDrillPack(packId = 'after-2b') {
  return DRILL_PACKS[packId] || DRILL_PACKS[LEGACY_IDS[packId]] || DRILL_PACKS['after-2b'];
}

export function shufflePackChallenges(packObj, rng = Math.random) {
  const copy = [...(packObj.challenges || [])];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
