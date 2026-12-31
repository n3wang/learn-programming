/** Reads the <MultipleChoice> props out of a lesson. Used by export-anki.mjs and the site's quiz index. */
import fs from 'node:fs';
import vm from 'node:vm';
import {unified} from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkMdx from 'remark-mdx';

/** Docusaurus accepts a few things plain MDX does not; blank them out first. */
function toPlainMdx(source) {
  return source
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/[ \t]*\{#[\w-]+\}[ \t]*$/gm, '');
}

const parser = unified().use(remarkParse).use(remarkMath).use(remarkMdx);

export function readQuizzes(file) {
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
