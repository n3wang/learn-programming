import {ankiCsv, questionKind, quizCard, quizGuid, termCard} from '@site/src/data/anki/format';
import {loadDiagram} from '@site/src/data/quizDiagrams';

/** The lesson index made at build time by plugins/anki-quiz-index.mjs. */
export const loadQuizIndex = () => import('@generated/anki-quiz-index/default/index.js');

const slug = (text) =>
  String(text)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase() || 'deck';

function download(name, text) {
  const url = URL.createObjectURL(new Blob([text], {type: 'text/csv;charset=utf-8'}));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The quizzes of a level's lessons, with the heading and Anki tag of each lesson. */
export async function lessonQuizzes(index, level) {
  const withQuiz = level.docs.filter((doc) => doc.choice + doc.order);
  const files = new Map();
  await Promise.all(
    [...new Set(withQuiz.map((doc) => doc.c))].map(async (name) => {
      files.set(name, (await index.chunks[name]()).default);
    }),
  );
  return withQuiz.map((doc) => {
    const parts = doc.s.split('/');
    // Same tag as `npm run anki`: "<folder chosen>::<lesson>".
    const course = level.lesson ? parts[parts.length - 2] : level.dir.split('/').pop();
    return {
      quizzes: files.get(doc.c)[doc.s],
      heading: `${level.label} / ${doc.t}`,
      tag: `${course}::${parts[parts.length - 1]}`.replace(/\s+/g, '-'),
    };
  });
}

/**
 * Download one Anki file. Questions need a diagram and a kind listed in `kinds`;
 * deck cards are added only when passed. Returns the file name and note count.
 */
export async function exportToAnki({deck, cards = [], lessons = [], kinds = ['choice'], onProgress}) {
  const wanted = (q) => q.diagram && kinds.includes(questionKind(q)) && Array.isArray(q.choices || q.items);
  const rows = [];
  const ids = new Set();
  const total = lessons.reduce((n, lesson) => n + lesson.quizzes.reduce((m, quiz) => m + quiz.questions.filter(wanted).length, 0), 0);
  let done = 0;
  for (const {quizzes, heading, tag} of lessons) {
    for (const quiz of quizzes) {
      for (let step = 0; step < quiz.questions.length; step += 1) {
        const q = quiz.questions[step];
        if (!wanted(q)) {
          continue;
        }
        done += 1;
        const id = await quizGuid(quiz, step);
        if (ids.has(id)) {
          continue;
        }
        ids.add(id);
        const diagram = await loadDiagram(q.diagram).catch(() => null);
        if (!diagram) {
          continue;
        }
        const card = quizCard(quiz, step, heading, diagram);
        rows.push([id, card.front, card.back, tag]);
        if (done % 25 === 0) {
          onProgress?.(done, total);
        }
      }
    }
  }
  for (const card of cards) {
    const {front, back} = termCard(card, deck);
    rows.push([card.id, front, back, card.category.replace(/\s+/g, '-').replace(/\//g, '::')]);
  }
  const name = `${slug(deck)}.csv`;
  download(name, ankiCsv(deck, rows));
  return {name, count: rows.length};
}
