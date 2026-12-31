#!/usr/bin/env node
/**
 * Export the multiple-choice questions with diagrams of a docs folder to an Anki CSV.
 *
 *   npm run anki -- redhat                 folder name, or
 *   npm run anki -- fundamentals/network-ccna   a path
 *   npm run anki -- redhat --check         validate only, write nothing
 *   npm run anki -- redhat --all           also ordering questions and ones without a diagram
 *
 * Questions come from the .mdx files, pictures from src/data/quizDiagrams.
 * Output: exports/anki/<folder>.csv
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ankiCsv, questionKind, quizCard, quizGuid} from '../src/data/anki/format.js';
import {loadDiagram} from '../src/data/quizDiagrams/index.js';
import {readQuizzes} from './lib/readQuizzes.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'build', 'src', 'static', 'scripts', 'i18n', 'exports', 'docker']);
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const everything = args.includes('--all');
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

function lessonTitle(file) {
  const source = fs.readFileSync(file, 'utf8');
  const title = source.match(/^title:\s*(.+)$/m) || source.match(/^#\s+(.+)$/m);
  return title ? title[1].trim().replace(/^(['"])(.*)\1$/, '$2') : path.basename(file).replace(/\.mdx?$/, '');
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
      const card = quizCard(quiz, step, heading, diagram);
      if (diagram && card.correctText && card.correctText.length > 2) {
        const shown = plain(diagram.before).split('\n').map((s) => s.trim());
        // Listing several options side by side is fine; only the right one alone is a leak.
        const others = (q.choices || []).filter((c, i) => i !== q.answer && shown.includes(String(c))).length;
        if (shown.includes(card.correctText) && others < 2 && !q.prompt.includes(card.correctText)) {
          errors.push(`${where}: the "before" diagram shows the answer "${card.correctText}"`);
        }
      }
      const guid = await quizGuid(quiz, step);
      if (guids.has(guid)) {
        errors.push(`${where}: duplicate note id "${guid}"`);
      }
      guids.add(guid);
      if (everything || (diagram && questionKind(q) === 'choice')) {
        rows.push([guid, card.front, card.back, `${course}::${lesson}`]);
      }
    }
  }
}

console.log(`${deck}: ${guids.size} questions, ${withDiagram} with diagrams, ${guids.size - withDiagram} without.`);
if (errors.length) {
  fail(`${errors.length} problem(s):\n${errors.map((e) => `  ${e}`).join('\n')}`);
}
if (!rows.length) {
  fail('No <MultipleChoice> questions found.');
}
if (!checkOnly) {
  const out = path.join(ROOT, 'exports', 'anki', `${course}.csv`);
  fs.mkdirSync(path.dirname(out), {recursive: true});
  fs.writeFileSync(out, ankiCsv(deck, rows));
  console.log(`Exported ${rows.length} ${everything ? 'questions' : 'multiple-choice questions with diagrams'}.`);
  console.log(`Wrote ${path.relative(ROOT, out)} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
}
