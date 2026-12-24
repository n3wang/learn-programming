#!/usr/bin/env node
/**
 * Verify the AI Engineering Check cards (src/components/interactive/pyApiDrill):
 * every solution prints its expected output, every starter fails, and every
 * docs link loads and can (or cannot) be embedded as its flag says.
 *
 *   node scripts/verify-ai-checks.mjs            # cards + links
 *   node scripts/verify-ai-checks.mjs aie4       # cards whose id contains "aie4"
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
const SRC = path.join(ROOT, 'src/components/interactive/pyApiDrill');
const PISTON = process.env.PISTON_URL || 'https://piston.l.l0l.in/api/v2/execute';
const arg = process.argv[2] || '';

// Node needs file extensions and ESM; load a temp copy of the pack.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-checks-'));
for (const f of fs.readdirSync(SRC).filter((n) => n.endsWith('.js'))) {
  const code = fs.readFileSync(path.join(SRC, f), 'utf8').replace(/from '(\.\/\w+)'/g, "from '$1.mjs'");
  fs.writeFileSync(path.join(tmp, f.replace(/\.js$/, '.mjs')), code);
}
const {DRILL_PACKS} = await import(pathToFileURL(path.join(tmp, 'packs.mjs')).href);
fs.rmSync(tmp, {recursive: true, force: true});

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

async function run(content) {
  const res = await fetch(PISTON, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({language: 'python', version: '*', files: [{name: 'main.py', content}], run_timeout: 15000, run_cpu_time: 10000}),
  });
  if (!res.ok) throw new Error(`runner: HTTP ${res.status}`);
  return (await res.json()).run;
}

const cards = Object.values(DRILL_PACKS).flatMap((p) => p.challenges);
if (arg !== '--links') {
  const seen = new Set();
  await eachParallel(cards.filter((x) => x.id.includes(arg)), async (c) => {
    const problems = [];
    if (seen.has(c.id)) problems.push('duplicate id');
    seen.add(c.id);
    const want = c.tests[0].equals;
    const good = await run(c.solution);
    if (good.code !== 0 || norm(good.stdout) !== norm(want)) {
      problems.push(`solution: want ${JSON.stringify(want)}`, `got ${JSON.stringify(good.stdout + good.stderr.slice(-400))}`);
    }
    if (norm((await run(c.starter)).stdout) === norm(want)) problems.push('starter already passes');
    for (const s of c.sourceChecks) {
      const re = new RegExp(s.pattern, s.flags || '');
      if (!re.test(c.solution)) problems.push(`solution fails source check "${s.name}"`);
    }
    report(c.id, problems);
  });
}

if (!arg || arg === '--links') {
  const apiDocs = Object.values(DRILL_PACKS)[0].apiDocs;
  const used = new Set(cards.map((c) => c.api));
  report('every card has docs, every docs entry is used', [
    ...[...used].filter((a) => !apiDocs[a]).map((a) => `no docs: ${a}`),
    ...Object.keys(apiDocs).filter((a) => !used.has(a)).map((a) => `unused docs: ${a}`),
  ]);
  const links = new Map(Object.values(apiDocs).flatMap((d) => d.links).map((l) => [l.url, l]));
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
