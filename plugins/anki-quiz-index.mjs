/**
 * Index of every lesson and its <MultipleChoice> questions, so the notes panel can export a
 * whole course to Anki. The browser loads it only when the export dialog is used.
 *
 * Generated: @generated/anki-quiz-index/default/index.js, plus one JSON file per lesson folder.
 */
import fs from 'node:fs';
import path from 'node:path';
import {readQuizzes} from '../scripts/lib/readQuizzes.mjs';
import {questionKind} from '../src/data/anki/format.js';

const posix = (p) => p.split(path.sep).join('/');
const pretty = (name) =>
  name
    .replace(/^\d+[-_.]/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());

export default function ankiQuizIndex({siteDir}) {
  // Reading every quiz takes a while the first time, so results are kept per file.
  const cacheFile = path.join(siteDir, 'node_modules', '.cache', 'anki-quiz-index.json');
  let cache = null;
  let changed = false;

  function quizzesOf(file) {
    const {mtimeMs} = fs.statSync(file);
    if (cache[file]?.mtime !== mtimeMs) {
      let quizzes = [];
      try {
        if (fs.readFileSync(file, 'utf8').includes('<MultipleChoice')) {
          quizzes = readQuizzes(file).map(({id, questions}) => ({id, questions: questions || []}));
        }
      } catch (err) {
        console.warn(`[anki-quiz-index] ${path.relative(siteDir, file)}: ${err.message.split('\n')[0]}`);
      }
      cache[file] = {mtime: mtimeMs, quizzes};
      changed = true;
    }
    return cache[file].quizzes;
  }

  function folderLabel(dir) {
    try {
      const {label} = JSON.parse(fs.readFileSync(path.join(siteDir, dir, '_category_.json'), 'utf8'));
      if (label) {
        return label;
      }
    } catch {
      /* no category file */
    }
    return pretty(path.posix.basename(dir));
  }

  return {
    name: 'anki-quiz-index',

    async allContentLoaded({allContent, actions}) {
      if (!cache) {
        try {
          cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
        } catch {
          cache = {};
        }
      }
      const docs = [];
      const folders = {};
      const chunks = new Map();

      for (const content of Object.values(allContent['docusaurus-plugin-content-docs'] || {})) {
        for (const version of content.loadedVersions) {
          const root = posix(path.relative(siteDir, version.contentPath));
          for (const doc of version.docs) {
            const file = path.join(siteDir, doc.source.replace(/^@site\//, ''));
            const folder = doc.sourceDirName === '.' ? root : `${root}/${doc.sourceDirName}`;
            const key = `${folder}/${path.basename(file).replace(/\.mdx?$/, '')}`;
            const quizzes = quizzesOf(file);
            const questions = quizzes.flatMap((quiz) => quiz.questions);
            const count = questions.length;
            const drawn = questions.filter((q) => q.diagram);
            const order = drawn.filter((q) => questionKind(q) === 'order').length;
            const chunk = count ? `${folder.replace(/[^\w-]+/g, '_')}.json` : '';
            if (count) {
              if (!chunks.has(chunk)) {
                chunks.set(chunk, {});
              }
              chunks.get(chunk)[key] = quizzes;
            }
            docs.push({s: key, p: doc.permalink, t: doc.title, choice: drawn.length - order, order, c: chunk});

            const parts = folder.split('/');
            for (let i = 1; i <= parts.length; i += 1) {
              const dir = parts.slice(0, i).join('/');
              folders[dir] ??= folderLabel(dir);
            }
          }
        }
      }

      docs.sort((a, b) => a.s.localeCompare(b.s));
      for (const [name, data] of chunks) {
        await actions.createData(name, JSON.stringify(data));
      }
      const loaders = [...chunks.keys()].map((name) => `  ${JSON.stringify(name)}: () => import(${JSON.stringify(`./${name}`)}),`);
      await actions.createData(
        'index.js',
        `export const docs = ${JSON.stringify(docs)};\nexport const folders = ${JSON.stringify(folders)};\nexport const chunks = {\n${loaders.join('\n')}\n};\n`,
      );

      if (changed) {
        fs.mkdirSync(path.dirname(cacheFile), {recursive: true});
        fs.writeFileSync(cacheFile, JSON.stringify(cache));
        changed = false;
      }
    },
  };
}
