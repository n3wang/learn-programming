#!/usr/bin/env node
/**
 * Check every <KeywordMatch … /> of every course in keywordMatch/glossaries.js:
 * 2–5 keywords, all in the course glossary, each one in the code since the
 * previous game on that page, never asked twice on a page, no equal
 * definitions; and no unused or long glossary entries.
 *
 *   node scripts/verify-keyword-match.mjs            all courses
 *   node scripts/verify-keyword-match.mjs springboot one course
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LISTS = path.join(ROOT, 'src/components/interactive/keywordMatch');
const load = (name) =>
  import(`data:text/javascript,${encodeURIComponent(fs.readFileSync(path.join(LISTS, `${name}.js`), 'utf8'))}`);

/** Whole-word search, so `f1` is not found inside `load_f1`. */
const has = (code, word) => {
  const esc = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`${/^\w/.test(word) ? '(?<!\\w)' : ''}${esc}${/\w$/.test(word) ? '(?!\\w)' : ''}`).test(code);
};

// Code fences (also inside lists), runner blocks, and games.
const PARTS =
  /^[ \t]*(`{3,})[^\n]*\n([\s\S]*?)^[ \t]*\1[ \t]*$|^<(?:PistonRunner|PythonBlocksEditor)\n([\s\S]*?)^\/>$|^<KeywordMatch (?:course="(\w+)" )?words=\{(\[.*\])\} \/>$/gm;

const {FOLDERS, GLOSSARIES} = await load('glossaries');
const only = process.argv[2];
if (only && !FOLDERS[only]) {
  console.log(`Unknown course ${only}. Courses: ${Object.keys(FOLDERS).join(', ')}`);
  process.exit(1);
}

let total = 0;
let failures = 0;
const fail = (where, what) => {
  console.log(`✗ ${where}: ${what}`);
  failures += 1;
};

for (const [course, folder] of Object.entries(FOLDERS)) {
  if (only && only !== course) continue;
  if (!GLOSSARIES[course]) fail(course, 'missing in GLOSSARIES');
  const {KEYWORDS} = await load(course);
  const used = new Set();
  let games = 0;
  let pages = 0;
  for (const file of fs.readdirSync(path.join(ROOT, folder)).filter((f) => /\.mdx?$/.test(f)).sort()) {
    const text = fs.readFileSync(path.join(ROOT, folder, file), 'utf8');
    const asked = new Set();
    let fresh = '';
    let here = 0;
    for (const [, , fence, runner, tagged, list] of text.matchAll(PARTS)) {
      if (!list) {
        fresh += fence ?? runner;
        continue;
      }
      here += 1;
      const where = `${folder}/${file} game ${here}`;
      const words = new Function(`return ${list}`)();
      if ((tagged || 'aiEngineering') !== course) fail(where, `course is ${tagged}, not ${course}`);
      if (words.length < 2 || words.length > 5) fail(where, `${words.length} keywords`);
      for (const w of words) {
        used.add(w);
        if (!KEYWORDS[w]) fail(where, `not in glossary: ${w}`);
        if (!has(fresh, w)) fail(where, `not in the code above: ${w}`);
        if (asked.has(w)) fail(where, `asked twice on the page: ${w}`);
        asked.add(w);
      }
      if (new Set(words.map((w) => KEYWORDS[w])).size !== words.length) fail(where, 'equal definitions');
      fresh = '';
    }
    if (here !== text.split('<KeywordMatch').length - 1) fail(`${folder}/${file}`, 'a game is not on one line of its own');
    games += here;
    pages += here ? 1 : 0;
  }
  for (const [w, does] of Object.entries(KEYWORDS)) {
    if (!used.has(w)) fail(course, `unused entry: ${w}`);
    if (does.length > 52) fail(course, `long definition: ${w}`);
  }
  total += games;
  console.log(`${course}: ${games} games on ${pages} pages`);
}
console.log(failures ? `\n${failures} problems` : `\nAll ${total} games passed`);
process.exit(failures ? 1 : 0);
