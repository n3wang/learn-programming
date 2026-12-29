#!/usr/bin/env node
/**
 * Verify the Check cards of AI Engineering (src/components/interactive/pyApiDrill)
 * and intermediate C++ (…/cppApiDrill):
 * every solution prints its expected output, every starter fails, and every
 * docs link loads and can (or cannot) be embedded as its flag says.
 *
 *   node scripts/verify-ai-checks.mjs            # cards + links
 *   node scripts/verify-ai-checks.mjs aie4       # cards whose id contains "aie4"
 *   node scripts/verify-ai-checks.mjs cpp        # the C++ cards
 *   node scripts/verify-ai-checks.mjs --links    # links only
 *
 * Cards run on the site's own Piston runner (PISTON_URL overrides it), because
 * that is where numpy, pandas, scipy and Pillow are installed.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PISTON = process.env.PISTON_URL || 'https://piston.l.l0l.in/api/v2/execute';
const arg = process.argv[2] || '';

/** Node needs file extensions and ESM; load a temp copy of a drill folder. */
async function loadPacks(folder) {
  const src = path.join(ROOT, 'src/components/interactive', folder);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-checks-'));
  for (const f of fs.readdirSync(src).filter((n) => n.endsWith('.js'))) {
    const code = fs.readFileSync(path.join(src, f), 'utf8').replace(/from '(\.\/\w+)'/g, "from '$1.mjs'");
    fs.writeFileSync(path.join(tmp, f.replace(/\.js$/, '.mjs')), code);
  }
  const {DRILL_PACKS} = await import(pathToFileURL(path.join(tmp, 'packs.mjs')).href);
  fs.rmSync(tmp, {recursive: true, force: true});
  return Object.values(DRILL_PACKS);
}
const DRILLS = [
  {lang: 'python', file: 'main.py', packs: await loadPacks('pyApiDrill')},
  {lang: 'c++', file: 'main.cpp', packs: await loadPacks('cppApiDrill')},
];

const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
let failures = 0;
const report = (label, problems) => {
  console.log(`${problems.length ? '✗' : '✓'} ${label}`);
  problems.forEach((p) => console.log(`    ${p}`));
  if (problems.length) failures += 1;
};

/** Run `fn` over `items`, a few at a time: quick, but gentle on the runner and docs sites. */
async function eachParallel(items, fn, limit = 6) {
  const todo = [...items];
  await Promise.all(Array.from({length: limit}, async () => {
    while (todo.length) await fn(todo.shift());
  }));
}

/** Fetch a page, following <meta refresh> too (PyTorch's /stable/ pages are such stubs). */
async function fetchPage(url) {
  const res = await fetch(url);
  const html = await res.text();
  const next = html.length < 5000 && /http-equiv="refresh"[^>]*url=([^"]+)"/.exec(html);
  return next ? fetchPage(new URL(next[1], res.url).href) : {res, html};
}

async function run({language, file}, content) {
  const res = await fetch(PISTON, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({language, version: '*', files: [{name: file, content}], run_timeout: 15000, run_cpu_time: 10000}),
  });
  if (!res.ok) throw new Error(`runner: HTTP ${res.status}`);
  const {run: ran, compile} = await res.json();
  if (compile?.code) return {code: compile.code, stdout: '', stderr: compile.stderr || compile.output || ''};
  return ran;
}

const cards = DRILLS.flatMap(({lang, file, packs}) =>
  packs.flatMap((p) => p.challenges.map((c) => ({...c, language: lang, file}))));
if (arg !== '--links') {
  const seen = new Set();
  await eachParallel(cards.filter((x) => x.id.includes(arg)), async (c) => {
    const problems = [];
    if (seen.has(c.id)) problems.push('duplicate id');
    seen.add(c.id);
    const want = c.tests[0].equals;
    const good = await run(c, c.solution);
    if (good.code !== 0 || norm(good.stdout) !== norm(want)) {
      problems.push(`solution: want ${JSON.stringify(want)}`, `got ${JSON.stringify(good.stdout + good.stderr.slice(-400))}`);
    }
    if (norm((await run(c, c.starter)).stdout) === norm(want)) problems.push('starter already passes');
    for (const s of c.sourceChecks) {
      const re = new RegExp(s.pattern, s.flags || '');
      if (re.test(c.solution) !== (s.must !== false)) problems.push(`solution fails source check "${s.name}"`);
    }
    report(c.id, problems);
  });
}

if (!arg || arg === '--links') {
  const links = new Map();
  for (const {lang, packs} of DRILLS) {
    const {apiDocs} = packs[0];
    const used = new Set(packs.flatMap((p) => p.challenges).map((c) => c.api));
    report(`${lang}: every card has docs, every docs entry is used`, [
      ...[...used].filter((a) => !apiDocs[a]).map((a) => `no docs: ${a}`),
      ...Object.keys(apiDocs).filter((a) => !used.has(a)).map((a) => `unused docs: ${a}`),
    ]);
    Object.values(apiDocs).flatMap((d) => d.links).forEach((l) => links.set(l.url, l));
  }
  await eachParallel(links.values(), async ({url, embed}) => {
    const problems = [];
    try {
      const {res, html} = await fetchPage(url);
      const [, hash] = url.split('#');
      if (!res.ok) problems.push(`HTTP ${res.status}`);
      else if (hash && !new RegExp(`(id|name)=["']?${hash.replace(/[.]/g, '\\.')}["'\\s>]`).test(html)) problems.push(`no #${hash} on the page`);
      const csp = /frame-ancestors([^;]*)/.exec(res.headers.get('content-security-policy') || '');
      const blocked = Boolean(res.headers.get('x-frame-options')) || Boolean(csp && !csp[1].includes('*'));
      if (blocked !== (embed === false)) problems.push(blocked ? 'refuses iframes: mark it linkOnly' : 'can be embedded: use page()');
    } catch (e) {
      problems.push(e.message);
    }
    report(url, problems);
  });
}

console.log(failures ? `\n${failures} failed` : '\nAll passed');
process.exit(failures ? 1 : 0);
