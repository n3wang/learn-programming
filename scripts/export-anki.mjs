#!/usr/bin/env node
/**
 * Export the <MultipleChoice> questions of a docs folder to an Anki CSV.
 *
 *   npm run anki -- redhat                 folder name, or
 *   npm run anki -- fundamentals/network-ccna   a path
 *   npm run anki -- redhat --check         validate only, write nothing
 *
 * Questions come from the .mdx files, pictures from src/data/quizDiagrams.
 * Output: exports/anki/<folder>.csv
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {unified} from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkMdx from 'remark-mdx';
import {choiceOrderFor} from '../src/components/MultipleChoice/choiceOrder.js';
import {loadDiagram} from '../src/data/quizDiagrams/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'build', 'src', 'static', 'scripts', 'i18n', 'exports', 'docker']);
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const target = args.find((a) => !a.startsWith('--'));

function fail(message) {
  console.error(message);
  process.exit(1);
}

function subfolders(dir) {
  return fs
    .readdirSync(dir, {withFileTypes: true})
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !SKIP.has(d.name))
    .flatMap((d) => [path.join(dir, d.name), ...subfolders(path.join(dir, d.name))]);
}

function resolveFolder(name) {
  const direct = path.resolve(ROOT, name);
  if (fs.existsSync(direct) && fs.statSync(direct).isDirectory()) {
    return direct;
  }
  const hits = subfolders(ROOT).filter((d) => path.basename(d) === name);
  if (hits.length !== 1) {
    fail(hits.length ? `"${name}" is ambiguous:\n${hits.map((h) => `  ${path.relative(ROOT, h)}`).join('\n')}` : `No folder named "${name}".`);
  }
  return hits[0];
}

function lessonFiles(dir) {
  return fs
    .readdirSync(dir, {recursive: true})
    .filter((f) => /\.mdx?$/.test(f))
    .sort()
    .map((f) => path.join(dir, f));
}

/** Docusaurus accepts a few things plain MDX does not; blank them out first. */
function toPlainMdx(source) {
  return source
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/[ \t]*\{#[\w-]+\}[ \t]*$/gm, '');
}

const parser = unified().use(remarkParse).use(remarkMath).use(remarkMdx);

function readQuizzes(file) {
  const quizzes = [];
  const visit = (node) => {
    if (node.name === 'MultipleChoice') {
      const props = {};
      for (const attr of node.attributes) {
        props[attr.name] =
          attr.value && typeof attr.value === 'object' ? vm.runInNewContext(`(${attr.value.value})`) : attr.value;
      }
      quizzes.push(props);
    }
    (node.children || []).forEach(visit);
  };
  visit(parser.parse(toPlainMdx(fs.readFileSync(file, 'utf8'))));
  return quizzes;
}

function lessonTitle(file) {
  const source = fs.readFileSync(file, 'utf8');
  const title = source.match(/^title:\s*(.+)$/m) || source.match(/^#\s+(.+)$/m);
  return title ? title[1].trim().replace(/^(['"])(.*)\1$/, '$2') : path.basename(file).replace(/\.mdx?$/, '');
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Escaped text with $math$ as MathJax. "$5 for $(date)" is money, not math. */
function rich(text) {
  return esc(text ?? '')
    .replace(/\$\$([^$]+)\$\$/g, (_, m) => `\\[${m.trim()}\\]`)
    .replace(/\$(?!\s)([^$]+?)(?<!\s)\$/g, (_, m) => `\\(${m}\\)`)
    .replace(/```\w*\n([\s\S]*?)\n?```/g, '<pre>$1</pre>')
    .replace(/\n/g, '<br>');
}

const list = (items) => `<ol>${items.map((s) => `<li>${rich(s)}</li>`).join('')}</ol>`;
const image = (svg, alt) =>
  `<div><img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}" alt="${esc(alt).replace(/"/g, '&quot;')}" style="width:100%;max-width:640px;height:auto;"></div>`;

function toCard(quiz, step, heading, diagram) {
  const q = quiz.questions[step];
  const isOrder = q.type === 'order' || (Array.isArray(q.items) && !q.choices);
  const multi = q.answers || (Array.isArray(q.answer) ? q.answer : null);
  let options;
  let answer;
  if (isOrder) {
    const items = q.items;
    const correct = q.order || (q.correctOrder ? q.correctOrder.map((s) => items.indexOf(s)) : items.map((_, i) => i));
    let shown = choiceOrderFor(quiz.id, step, {choices: items, prompt: q.prompt});
    if (shown.every((v, i) => v === correct[i])) {
      shown = [...shown].reverse();
    }
    options = shown.map((i) => items[i]);
    answer = list(correct.map((i) => items[i]));
  } else {
    options = choiceOrderFor(quiz.id, step, q).map((i) => q.choices[i]);
    answer = multi ? `<ul>${multi.map((i) => `<li>${rich(q.choices[i])}</li>`).join('')}</ul>` : rich(q.choices[q.answer]);
  }
  const code = q.code ? `<pre>${esc(String(q.code).trim())}</pre>` : '';
  const front =
    `<div><b>${esc(heading)}</b></div><div>${rich(q.prompt)}</div>${code}` +
    `${multi ? '<div><i>Choose every correct option.</i></div>' : ''}${list(options)}` +
    (diagram ? image(diagram.before, 'Diagram of the question with the answer hidden') : '');
  const back =
    `<div><b>Correct answer:</b> ${answer}</div><hr>` +
    (q.why ? `<div><b>Explanation:</b> ${rich(q.why)}</div>` : '') +
    (diagram ? image(diagram.after, diagram.hook) : '');
  return {front, back, correctText: isOrder || multi ? null : q.choices[q.answer]};
}

const plain = (s) => String(s).replace(/<[^>]+>/g, '\n').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

if (!target) {
  fail('Usage: npm run anki -- <folder> [--check]');
}

const folder = resolveFolder(target);
const course = path.basename(folder);
const categoryFile = path.join(folder, '_category_.json');
const deck = fs.existsSync(categoryFile) ? JSON.parse(fs.readFileSync(categoryFile, 'utf8')).label || course : course;

const errors = [];
const rows = [];
const guids = new Set();
let withDiagram = 0;

for (const file of lessonFiles(folder)) {
  const rel = path.relative(ROOT, file);
  const lesson = path.basename(file).replace(/\.mdx?$/, '');
  let quizzes;
  try {
    quizzes = readQuizzes(file);
  } catch (err) {
    errors.push(`${rel}: cannot read quizzes (${err.message.split('\n')[0]})`);
    continue;
  }
  const heading = `${deck} / ${lessonTitle(file)}`;
  for (const quiz of quizzes) {
    for (let step = 0; step < (quiz.questions || []).length; step += 1) {
      const q = quiz.questions[step];
      const where = `${rel} ${quiz.id}[${step}]`;
      if (q.type === 'order' ? !Array.isArray(q.items) : !Array.isArray(q.choices || q.items)) {
        errors.push(`${where}: ${q.type === 'order' ? "type 'order' needs `items`" : 'no `choices`'}`);
        continue;
      }
      let diagram = null;
      if (q.diagram) {
        let problem = 'does not exist';
        diagram = await loadDiagram(q.diagram).catch((err) => {
          problem = `failed to draw: ${err.message.split('\n')[0]}`;
          return null;
        });
        if (diagram) {
          withDiagram += 1;
        } else {
          errors.push(`${where}: diagram "${q.diagram}" ${problem}`);
        }
      }
      const card = toCard(quiz, step, heading, diagram);
      if (diagram && card.correctText && card.correctText.length > 2) {
        const shown = plain(diagram.before).split('\n').map((s) => s.trim());
        // Listing several options side by side is fine; only the right one alone is a leak.
        const others = (q.choices || []).filter((c, i) => i !== q.answer && shown.includes(String(c))).length;
        if (shown.includes(card.correctText) && others < 2 && !q.prompt.includes(card.correctText)) {
          errors.push(`${where}: the "before" diagram shows the answer "${card.correctText}"`);
        }
      }
      // Fixed note id: a later import updates the note and keeps its history.
      const guid = q.diagram || `${quiz.id}/${createHash('sha1').update(`${q.prompt}${q.code || ''}`).digest('hex').slice(0, 10)}`;
      if (guids.has(guid)) {
        errors.push(`${where}: duplicate note id "${guid}"`);
      }
      guids.add(guid);
      rows.push([guid, card.front, card.back, `${course}::${lesson}`]);
    }
  }
}

console.log(`${deck}: ${rows.length} questions, ${withDiagram} with diagrams, ${rows.length - withDiagram} without.`);
if (errors.length) {
  fail(`${errors.length} problem(s):\n${errors.map((e) => `  ${e}`).join('\n')}`);
}
if (!rows.length) {
  fail('No <MultipleChoice> questions found.');
}
if (!checkOnly) {
  const out = path.join(ROOT, 'exports', 'anki', `${course}.csv`);
  const header = ['#separator:Comma', '#html:true', '#notetype:Basic', `#deck:${deck}`, '#columns:Id,Front,Back,Tags', '#guid column:1', '#tags column:4'];
  const body = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(','));
  fs.mkdirSync(path.dirname(out), {recursive: true});
  fs.writeFileSync(out, `${[...header, ...body].join('\n')}\n`);
  console.log(`Wrote ${path.relative(ROOT, out)} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
}
