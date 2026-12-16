#!/usr/bin/env node
/**
 * Verify java/junior-lessons: every <CodeExercise> solution and every junior
 * Check card compiles and prints what its tests expect; every starter fails.
 *
 *   node scripts/verify-junior-exercises.mjs            # all
 *   node scripts/verify-junior-exercises.mjs ch02   # pages matching (pack ids: ctci-2)
 *   node scripts/verify-junior-exercises.mjs ej-    # Intermediate Check cards (effective.js)
 *   node scripts/verify-junior-exercises.mjs cpp/   # cpp/intermediate-lessons pages
 *
 * Java runs in source-file mode (like Piston's `java Main.java`); C++ with clang++ -std=c++14 (portable to the online runner);
 * SqlExercise blocks through Python's sqlite3 (same wrapper as the component).
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIRS = [path.join(ROOT, 'java', 'junior-lessons'), path.join(ROOT, 'cpp', 'intermediate-lessons')];
const filter = process.argv[2] || '';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'junior-verify-'));

/** Read a balanced {...} starting at s[i] === '{', skipping strings / template literals. */
function readBraced(s, i) {
  let depth = 0;
  let j = i;
  while (j < s.length) {
    const ch = s[j];
    if (ch === '"' || ch === "'" || ch === '`') {
      const q = ch;
      j++;
      while (j < s.length && s[j] !== q) {
        if (s[j] === '\\') j++;
        j++;
      }
    } else if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return [s.slice(i + 1, j), j + 1];
    }
    j++;
  }
  throw new Error('unbalanced braces');
}

function parseExercises(src, scope = {}) {
  const out = [];
  const re = /<(CodeExercise|SqlExercise)\b/g;
  let m;
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length;
    const props = {kind: m[1]};
    for (;;) {
      while (/\s/.test(src[i])) i++;
      if (src.startsWith('/>', i)) break;
      const name = /^[A-Za-z]+/.exec(src.slice(i))[0];
      i += name.length + 1; // name=
      if (src[i] === '"') {
        const end = src.indexOf('"', i + 1);
        props[name] = src.slice(i + 1, end);
        i = end + 1;
      } else {
        const [expr, next] = readBraced(src, i);
        props[name] = new Function(...Object.keys(scope), `return (${expr});`)(...Object.values(scope));
        i = next;
      }
    }
    out.push(props);
    re.lastIndex = i;
  }
  return out;
}

/** Same Runner-lifting as src/components/CodeExercise buildProgram(). */
function buildProgram(code, prefix = '', suffix = '') {
  if (/class\s+Runner\b/.test(suffix)) {
    const m = suffix.match(/class\s+Runner\s*\{([\s\S]*)\}\s*$/);
    if (m) {
      const mainBody = m[1].replace(/^\n+/, '').replace(/\n+$/, '');
      const stripped = code.replace(/\}\s*$/, '');
      if (stripped !== code) return `${prefix}${stripped}\n${mainBody}\n}\n`;
    }
  }
  return prefix + code + suffix;
}

const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();

function run(program, stdin = '', lang = 'java') {
  const dir = fs.mkdtempSync(path.join(tmp, 'p'));
  const opts = {input: stdin, timeout: 30000, stdio: ['pipe', 'pipe', 'pipe']};
  try {
    if (lang === 'c++' || lang === 'cpp') {
      const file = path.join(dir, 'main.cpp');
      fs.writeFileSync(file, program);
      execFileSync('clang++', ['-std=c++14', '-Wall', '-O1', '-o', path.join(dir, 'a.out'), file], opts);
      return {ok: true, out: execFileSync(path.join(dir, 'a.out'), [], opts).toString()};
    }
    if (lang === 'sql') {
      const file = path.join(dir, 'main.py');
      fs.writeFileSync(file, program);
      return {ok: true, out: execFileSync('python3', ['-I', file], opts).toString()};
    }
    const file = path.join(dir, 'Main.java');
    fs.writeFileSync(file, program);
    return {ok: true, out: execFileSync('java', ['--source', '15', file], opts).toString()};
  } catch (e) {
    return {ok: false, out: String(e.stdout || '') + String(e.stderr || '')};
  }
}

/** Mirror of SqlExercise's Python sqlite3 runner. */
function sqlProgram(seed, query) {
  return `import sqlite3
SEED = ${JSON.stringify(String(seed || ''))}
QUERY = ${JSON.stringify(String(query || '').trim())}
conn = sqlite3.connect(":memory:")
conn.executescript(SEED)
cur = conn.cursor()
sql = QUERY.strip().rstrip(";")
if not sql:
    raise SystemExit("Empty query")
cur.execute(sql)
if cur.description is None:
    print(conn.total_changes)
else:
    for row in cur.fetchall():
        print("|".join("" if v is None else str(v) for v in row))
`;
}

function passes(out, t) {
  if (t.equals != null) return norm(out) === norm(t.equals);
  return (t.includes || []).every((n) => norm(out).includes(norm(n)));
}

function check(label, {starter, solution, prefix, suffix, tests, sourceChecks, lang = 'java', seed}) {
  const problems = [];
  const build = (code) => (lang === 'sql' ? sqlProgram(seed, code) : lang === 'java' ? buildProgram(code, prefix, suffix) : (prefix || '') + code + (suffix || ''));
  for (const t of tests || []) {
    const r = run(build(solution), t.stdin, lang);
    if (!r.ok || !passes(r.out, t)) problems.push(`solution fails "${t.name}": got ${JSON.stringify(r.out.slice(0, 400))}`);
  }
  let starterPassesAll = (tests || []).length > 0;
  for (const t of tests || []) {
    const r = run(build(starter), t.stdin, lang);
    if (r.ok && passes(r.out, t)) continue;
    starterPassesAll = false;
  }
  for (const c of sourceChecks || []) {
    const re = new RegExp(c.pattern, c.flags || '');
    const must = c.must !== false;
    if (must !== re.test(solution)) problems.push(`solution fails source check "${c.name}"`);
  }
  const starterSrcFails = (sourceChecks || []).some((c) => (c.must !== false) !== new RegExp(c.pattern, c.flags || '').test(starter));
  if (starterPassesAll && !starterSrcFails) problems.push('starter already passes');
  console.log(`${problems.length ? '✗' : '✓'} ${label}`);
  for (const p of problems) console.log(`    ${p}`);
  return problems.length;
}

let failures = 0;
let count = 0;
const seedFile = path.join(tmp, 'rentalSeed.mjs');
fs.copyFileSync(path.join(ROOT, 'src/components/SqlExercise/ctciRentalSeed.js'), seedFile);
const SEEDS = await import(pathToFileURL(seedFile).href);
for (const [DIR, f] of DIRS.flatMap((d) => (fs.existsSync(d) ? fs.readdirSync(d).map((n) => [d, n]) : []))
  .filter(([d, n]) => n.endsWith('.mdx') && path.join(path.relative(ROOT, d), n).includes(filter))
  .sort((a, b) => a[1].localeCompare(b[1]))) {
  const src = fs.readFileSync(path.join(DIR, f), 'utf8');
  for (const ex of parseExercises(src, SEEDS)) {
    count++;
    const lang = ex.kind === 'SqlExercise' ? 'sql' : String(ex.lang || 'java').toLowerCase();
    failures += check(`${path.relative(ROOT, DIR)}/${f} — ${ex.title}`, {
      starter: ex.starter ?? (lang === 'sql' ? 'SELECT\n  *\nFROM users\nLIMIT 5;\n' : ''),
      solution: ex.solution,
      prefix: ex.wrapPrefix,
      suffix: ex.wrapSuffix,
      tests: ex.tests,
      sourceChecks: ex.sourceChecks,
      lang,
      seed: ex.seed,
    });
  }
}

// Check packs (junior.js). Imported through a temp .mjs copy so Node treats it as ESM.
const juniorSrc = path.join(ROOT, 'src/components/interactive/javaApiDrill');
const helpers = path.join(tmp, 'packHelpers.mjs');
fs.copyFileSync(path.join(juniorSrc, 'packHelpers.js'), helpers);
const CHALLENGES = [];
for (const name of ['junior', 'effective']) {
  const jfile = path.join(tmp, `${name}.mjs`);
  fs.writeFileSync(
    jfile,
    fs.readFileSync(path.join(juniorSrc, `${name}.js`), 'utf8').replace("from './packHelpers'", "from './packHelpers.mjs'"),
  );
  CHALLENGES.push(...(await import(pathToFileURL(jfile).href)).CHALLENGES);
}
for (const c of CHALLENGES.filter((x) => x.lesson.includes(filter))) {
  count++;
  failures += check(`pack ${c.lesson} — ${c.id}`, {
    starter: c.starter,
    solution: c.solution,
    prefix: c.wrapPrefix,
    suffix: c.wrapSuffix,
    tests: c.tests,
    sourceChecks: c.sourceChecks,
  });
}

fs.rmSync(tmp, {recursive: true, force: true});
console.log(`\n${count - failures}/${count} passed`);
process.exit(failures ? 1 : 0);
