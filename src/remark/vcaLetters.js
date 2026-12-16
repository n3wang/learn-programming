import {LETTER_ORDER, colorLessonMath} from '../components/lesson/varColors.js';

/** remark-math copies the source into hast children at parse time, so both must change. */
function writeMath(node, tex) {
  node.value = tex;
  const data = node.data;
  if (!data) return;
  if (node.type === 'inlineMath' && Array.isArray(data.hChildren)) {
    const text = data.hChildren.find((child) => child && child.type === 'text');
    if (text) text.value = tex;
    else data.hChildren.push({type: 'text', value: tex});
  }
  if (node.type === 'math' && Array.isArray(data.hChildren)) {
    const code = data.hChildren[0];
    const text = code && Array.isArray(code.children) ? code.children.find((child) => child && child.type === 'text') : null;
    if (text) text.value = tex;
  }
}

/** Folder → book. The book decides what each letter in the key means. */
const BOOKS = [['/group-theory/', 'group'], ['/linear-algebra/', 'linear'], ['/abstract-algebra/', 'algebra']];

function walk(node, fn) {
  fn(node);
  if (Array.isArray(node.children)) {
    for (const child of node.children) walk(child, fn);
  }
}

/**
 * On Visual Complex Analysis, Group Theory, Linear Algebra and Abstract Algebra lessons, colour known letters in the math
 * and add the Letters key. The Euler page already has its own key.
 */
export function remarkVcaLetters() {
  return (tree, file) => {
    const filePath = String(file.path || file.history?.[0] || '').replace(/\\/g, '/');
    const book = BOOKS.find(([dir]) => filePath.includes(dir))?.[1];
    if (!book && !filePath.includes('visual-complex-analysis')) return;
    if (String(file.value || '').includes('<VarKey')) return;

    const seen = new Set();
    walk(tree, (node) => {
      if (node.type !== 'math' && node.type !== 'inlineMath') return;
      const colored = colorLessonMath(node.value || '', book);
      writeMath(node, colored.tex);
      colored.ids.forEach((id) => seen.add(id));
    });
    if (!seen.size) return;

    const ids = LETTER_ORDER.filter((id) => seen.has(id)).join(' ');
    const keyNode = {
      type: 'mdxJsxFlowElement',
      name: 'VarKey',
      attributes: [{type: 'mdxJsxAttribute', name: 'ids', value: ids}],
      children: [],
    };
    if (book) keyNode.attributes.push({type: 'mdxJsxAttribute', name: 'book', value: book});
    let at = 0;
    const heading = tree.children.findIndex((node) => node.type === 'heading' && node.depth === 1);
    if (heading >= 0) at = heading + 1;
    tree.children.splice(at, 0, keyNode);
  };
}
