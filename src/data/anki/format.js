/**
 * Builds files Anki can import. Used by the notes panel (Decks → export icon) and by
 * scripts/export-anki.mjs, so both give the same notes.
 */
import {choiceOrderFor} from '../../components/MultipleChoice/choiceOrder.js';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Escaped text with $math$ as MathJax. "$5 for $(date)" is money, not math. */
function rich(text) {
  return esc(text ?? '')
    .replace(/\$\$([^$]+)\$\$/g, (_, m) => `\\[${m.trim()}\\]`)
    .replace(/\$(?!\s)([^$]+?)(?<!\s)\$/g, (_, m) => `\\(${m}\\)`)
    .replace(/```\w*\n([\s\S]*?)\n?```/g, '<pre>$1</pre>')
    .replace(/\n/g, '<br>');
}

const list = (items) => `<ol>${items.map((s) => `<li>${rich(s)}</li>`).join('')}</ol>`;

function base64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

const image = (svg, alt) =>
  `<div><img src="data:image/svg+xml;base64,${base64(svg)}" alt="${esc(alt).replace(/"/g, '&quot;')}" style="width:100%;max-width:640px;height:auto;"></div>`;

/** 'order' for "put these in order" questions, 'choice' for multiple choice. */
export const questionKind = (q) => (q.type === 'order' || (Array.isArray(q.items) && !q.choices) ? 'order' : 'choice');

/** Front and back of one <MultipleChoice> question. `diagram` comes from loadDiagram(). */
export function quizCard(quiz, step, heading, diagram) {
  const q = quiz.questions[step];
  const isOrder = questionKind(q) === 'order';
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

/** A question's fixed note id: a later import updates the note and keeps its history. */
export async function quizGuid(quiz, step) {
  const q = quiz.questions[step];
  if (q.diagram) {
    return q.diagram;
  }
  const bytes = new TextEncoder().encode(`${q.prompt}${q.code || ''}`);
  // crypto.subtle is missing on plain-http addresses other than localhost.
  const digest = globalThis.crypto?.subtle
    ? new Uint8Array(await globalThis.crypto.subtle.digest('SHA-1', bytes))
    : bytes.reduce((h, b) => Uint8Array.from(h, (v, i) => (v * 31 + b + i) % 256), new Uint8Array(5));
  const hex = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${quiz.id}/${hex.slice(0, 10)}`;
}

/** Deck text with `backticked` parts as code. */
const marked = (text) =>
  String(text ?? '')
    .split('`')
    .map((part, i) => (i % 2 ? `<code>${esc(part)}</code>` : esc(part).replace(/\n/g, '<br>')))
    .join('');

/**
 * Front and back of one deck card. Commands and formulas are asked from their meaning,
 * so you recall them; words are asked from the term.
 */
export function termCard(card, heading) {
  const recall = Boolean(card.code || card.formula);
  const term = recall ? `<code>${esc(card.term)}</code>` : `<b>${esc(card.term)}</b>`;
  const meaning = marked(card.rich || card.definition);
  let [front, back] = recall ? [meaning, term] : [term, meaning];
  if (card.prompt) {
    front = marked(card.prompt);
    back = `${card.answer ? `<pre>${esc(card.answer)}</pre>` : term}<div>${meaning}</div>`;
  }
  const example = card.example ? `<div><i>${esc(card.example)}</i></div>` : '';
  const picture = /^https:\/\//.test(card.image || '') ? `<div><img src="${esc(card.image).replace(/"/g, '&quot;')}" style="width:64px;"></div>` : '';
  return {front: `<div>${esc(heading)}</div><div>${front}</div>`, back: `<div>${back}</div>${example}${picture}`};
}

/** rows: [id, front, back, tag]. The header lines tell Anki how to read the file. */
export function ankiCsv(deck, rows) {
  const header = ['#separator:Comma', '#html:true', '#notetype:Basic', `#deck:${deck}`, '#columns:Id,Front,Back,Tags', '#guid column:1', '#tags column:4'];
  const body = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','));
  return `${[...header, ...body].join('\n')}\n`;
}
