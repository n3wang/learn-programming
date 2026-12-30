import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {createRequire} from 'module';
import {GlobExcludeDefault} from '@docusaurus/utils';
import {katexTrust} from './src/utils/katexOptions.js';
import {remarkVcaLetters} from './src/remark/vcaLetters.js';

const require = createRequire(import.meta.url);
const defaultSidebar = require.resolve('./sidebars.js');
const fundamentalsSidebar = require.resolve('./sidebars.fundamentals.js');

/**
 * Ignore known noisy KaTeX strict cases; keep other warnings.
 * - newLineInDisplayMode: \\ inside $$…$$
 * - curly “ ” in prose that leaks into math tokenization
 */
function katexStrict(errorCode, errorMsg) {
  if (errorCode === 'newLineInDisplayMode' || errorCode === 'htmlExtension') {
    return 'ignore';
  }
  if (
    errorCode === 'unknownSymbol' &&
    typeof errorMsg === 'string' &&
    (/[\u201C\u201D]/.test(errorMsg) || /\(822[01]\)/.test(errorMsg))
  ) {
    return 'ignore';
  }
  return 'warn';
}

const mathRemark = [remarkMath];
const vcaRemark = [remarkMath, remarkVcaLetters];
const mathRehype = [[rehypeKatex, {strict: katexStrict, throwOnError: false, trust: katexTrust}]];

/** @type {Array<[string, import('@docusaurus/plugin-content-docs').Options]>} */
const DOC_INSTANCES = [
  ['python', {path: 'python', routeBasePath: 'python', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['java', {path: 'java', routeBasePath: 'java'}],
  ['cpp', {path: 'cpp', routeBasePath: 'cpp'}],
  ['godot', {path: 'godot', routeBasePath: 'godot'}],
  ['misc', {path: 'misc', routeBasePath: 'misc'}],
  ['robotics', {path: 'robotics', routeBasePath: 'robotics'}],
  ['javascript', {path: 'javascript', routeBasePath: 'javascript'}],
  ['ios', {path: 'ios', routeBasePath: 'ios'}],
  ['game-dev', {path: 'game-dev', routeBasePath: 'game-dev'}],
  ['math', {path: 'math', routeBasePath: 'math', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['math-1', {path: 'classes/math-1', routeBasePath: 'classes/math-1', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['math-2', {path: 'classes/math-2', routeBasePath: 'classes/math-2', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['math-3', {path: 'classes/math-3', routeBasePath: 'classes/math-3', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['math-4', {path: 'classes/math-4', routeBasePath: 'classes/math-4', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['math-5', {path: 'classes/math-5', routeBasePath: 'classes/math-5', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['math-6', {path: 'classes/math-6', routeBasePath: 'classes/math-6', remarkPlugins: mathRemark, rehypePlugins: mathRehype}],
  ['hsk-5a', {path: 'classes/hsk-5a', routeBasePath: 'classes/hsk-5a'}],
  ['hsk-5b', {path: 'classes/hsk-5b', routeBasePath: 'classes/hsk-5b'}],
  ['biancheng', {path: 'classes/programming', routeBasePath: 'classes/programming'}],
  ['conducir', {path: 'classes/conducir', routeBasePath: 'classes/conducir'}],
];

/** Top-level folders under fundamentals/ (for DOC_FUND_ONLY / DOC_FUND_EXCLUDE). */
export const FUNDAMENTALS_FOLDERS = [
  'administration',
  'algorithms',
  'artificial-intelligence',
  'computer-engineering',
  'network-ccna',
  'data-science',
  'electronics',
  'engineering',
  'finance',
  'international-business',
  'game-engine-development',
  'graphics',
  'math-and-science',
  'scalable-systems',
];

/** All plugin ids for DOC_BUILD / DOC_BUILD_EXCLUDE. */
export const DOC_INSTANCE_IDS = [
  ...DOC_INSTANCES.map(([id]) => id),
  'fundamentals',
];

export function isSubsetDocBuild() {
  return Boolean(
    process.env.DOC_BUILD ||
      process.env.DOC_BUILD_EXCLUDE ||
      process.env.DOC_FUND_ONLY ||
      process.env.DOC_FUND_EXCLUDE,
  );
}

/** Skip preset docs/ + blog (use with DOC_BUILD for smoke tests). */
export function isMinimalPresetBuild() {
  return process.env.DOC_BUILD_MINIMAL === '1';
}

/** Short chapter names for the Visual Complex Analysis sidebar. */
const VCA_CHAPTERS = {
  1: '1. Geometry and Arithmetic',
  2: '2. Complex Functions',
  3: '3. Möbius and Inversion',
  4: '4. Differentiation',
  5: '5. Further Geometry',
  6: '6. Non-Euclidean Geometry',
  7: '7. Winding Numbers',
  8: '8. Complex Integration',
  9: "9. Cauchy's Formula",
  10: '10. Vector Fields',
  11: '11. Fields and Integration',
  12: '12. Flows and Harmonics',
};

/** Short chapter names for the Group Theory sidebar. */
const GROUP_CHAPTERS = {
  1: '1. Isometries',
  2: '2. Groups',
  3: '3. Subgroups and Maps',
  4: '4. Groups in Action',
  5: '5. Presentations',
  6: '6. Products',
  7: '7. Finite Groups',
  8: '8. Abelian and Solvable',
  9: '9. The Hyperbolic Plane',
  10: '10. Hyperbolic Groups',
};

/** Short chapter names for the Linear Algebra sidebar. */
const LINEAR_CHAPTERS = {
  1: '1. Vector Spaces',
  2: '2. Bases and Dimension',
  3: '3. Linear Maps',
  4: '4. Polynomials',
  5: '5. Eigenvalues',
  6: '6. Inner Products',
  7: '7. Operators and Lengths',
  8: '8. Jordan Form',
  9: '9. Determinants',
};

/** Short chapter names for the Abstract Algebra sidebar. */
const ALGEBRA_CHAPTERS = {
  0: '0. Integers',
  1: '1. Groups',
  2: '2. Subgroups',
  3: '3. Quotient Groups',
  4: '4. Group Actions',
  5: '5. Products of Groups',
  6: '6. More Group Theory',
  7: '7. Rings',
  8: '8. Factorization',
  9: '9. Polynomial Rings',
  10: '10. Modules',
  11: '11. Vector Spaces',
  12: '12. Modules over PIDs',
  13: '13. Field Extensions',
  14: '14. Galois Theory',
  15: '15. Algebra and Geometry',
  16: '16. Dedekind Domains',
  17: '17. Homological Algebra',
  18: '18. Representations',
  19: '19. Characters at Work',
};

function chapterNumber(item) {
  const label = String(item.label || '');
  const dotted = label.match(/^(\d+)\./);
  if (dotted) return Number(dotted[1]);
  const fromId = String(item.id || '').match(/(?:^|\/)(\d{2})-/);
  return fromId ? Number(fromId[1]) : null;
}

/** Group the flat lesson list into chapters. Inactive chapters stay collapsed. */
export function groupVisualComplexChapters(category, names = VCA_CHAPTERS) {
  const loose = [];
  const groups = new Map();
  for (const item of category.items) {
    const n = item.type === 'doc' ? chapterNumber(item) : null;
    if (n === null) {
      loose.push(item);
      continue;
    }
    if (!groups.has(n)) groups.set(n, []);
    groups.get(n).push(item);
  }
  const chapters = [...groups.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([n, items]) => ({
      type: 'category',
      label: names[n] || `Chapter ${n}`,
      collapsible: true,
      collapsed: true,
      items,
    }));
  return {...category, collapsible: true, collapsed: true, items: [...loose, ...chapters]};
}

function collapseMathBooks(items) {
  return items.map((item) => {
    if (item.type !== 'category') return item;
    if (item.label === 'Visual Complex Analysis') return groupVisualComplexChapters(item);
    if (item.label === 'Group Theory') return groupVisualComplexChapters(item, GROUP_CHAPTERS);
    if (item.label === 'Linear Algebra') return groupVisualComplexChapters(item, LINEAR_CHAPTERS);
    if (item.label === 'Abstract Algebra') return groupVisualComplexChapters(item, ALGEBRA_CHAPTERS);
    if (item.label === 'Calculus' || item.label === 'Computational Physics') {
      return {...item, collapsible: true, collapsed: true};
    }
    return item;
  });
}

async function fundamentalsSidebarItemsGenerator({defaultSidebarItemsGenerator, ...args}) {
  const items = await defaultSidebarItemsGenerator(args);
  const byId = new Map(args.docs.map((d) => [d.id, d]));
  const dirName = String(args.item?.dirName || '');

  const decorate = (list) =>
    list.map((item) => {
      if (item.type === 'category' && Array.isArray(item.items)) {
        return {...item, items: decorate(item.items)};
      }
      if (item.type === 'doc' && /(^|\/)(computer-engineering|administration)\//.test(String(item.id))) {
        const meta = byId.get(item.id);
        const pos = meta?.sidebarPosition;
        const title = item.label || meta?.title;
        if (typeof pos === 'number' && title && !/^\d+\s*-\s*/.test(title)) {
          return {...item, label: `${pos} - ${title}`};
        }
      }
      return item;
    });

  const decorated = decorate(items);
  if (dirName === 'math-and-science') return collapseMathBooks(decorated);
  return decorated;
}

function docPlugin(id, options) {
  const sidebarPath = id === 'fundamentals' ? fundamentalsSidebar : defaultSidebar;
  return [
    '@docusaurus/plugin-content-docs',
    {
      id,
      sidebarPath,
      ...options,
    },
  ];
}

/**
 * Binary-search OOM builds (no need to comment plugins in this file):
 *   DOC_BUILD=biancheng DOC_BUILD_MINIMAL=1 npm run build
 *   DOC_BUILD_EXCLUDE=fundamentals npm run build
 *   DOC_BUILD=fundamentals DOC_BUILD_MINIMAL=1 npm run build
 *   DOC_BUILD=fundamentals DOC_FUND_ONLY=algorithms DOC_BUILD_MINIMAL=1 npm run build
 *   DOC_BUILD=fundamentals DOC_FUND_EXCLUDE=computer-engineering,scalable-systems DOC_BUILD_MINIMAL=1 npm run build
 *
 * DOC_BUILD = include plugin ids. DOC_BUILD_EXCLUDE = exclude plugin ids.
 * DOC_FUND_ONLY / DOC_FUND_EXCLUDE = top-level folders under fundamentals/.
 * INCLUDE wins if both are set. DOC_BUILD_MINIMAL=1 disables preset docs/ + blog.
 */
function parseIdList(raw) {
  return new Set(
    String(raw || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );
}

function fundamentalsExcludeGlobs() {
  const only = parseIdList(process.env.DOC_FUND_ONLY);
  const excl = parseIdList(process.env.DOC_FUND_EXCLUDE);
  if (only.size === 0 && excl.size === 0) {
    return undefined;
  }

  for (const id of [...only, ...excl]) {
    if (!FUNDAMENTALS_FOLDERS.includes(id)) {
      console.warn(
        `[docPlugins] unknown DOC_FUND folder (ignored): ${id}. Known: ${FUNDAMENTALS_FOLDERS.join(', ')}`,
      );
    }
  }

  const drop =
    only.size > 0
      ? FUNDAMENTALS_FOLDERS.filter((f) => !only.has(f))
      : FUNDAMENTALS_FOLDERS.filter((f) => excl.has(f));

  const kept =
    only.size > 0
      ? FUNDAMENTALS_FOLDERS.filter((f) => only.has(f))
      : FUNDAMENTALS_FOLDERS.filter((f) => !excl.has(f));

  console.log(
    `[docPlugins] fundamentals folders: ${kept.join(', ') || '(none)'} (excluded ${drop.length})`,
  );

  // Must include GlobExcludeDefault — passing `exclude` replaces the plugin default.
  return [
    ...GlobExcludeDefault,
    ...drop.flatMap((folder) => [`${folder}/**/*.{md,mdx}`, `${folder}/**`]),
  ];
}

function fundamentalsPlugin() {
  const exclude = fundamentalsExcludeGlobs();
  return docPlugin('fundamentals', {
    path: 'fundamentals',
    routeBasePath: 'fundamentals',
    remarkPlugins: vcaRemark,
    rehypePlugins: mathRehype,
    sidebarItemsGenerator: fundamentalsSidebarItemsGenerator,
    ...(exclude ? {exclude} : {}),
  });
}

export function docPlugins() {
  const all = DOC_INSTANCES.map(([id, options]) => docPlugin(id, options)).concat([
    fundamentalsPlugin(),
  ]);

  const include = parseIdList(process.env.DOC_BUILD);
  const exclude = parseIdList(process.env.DOC_BUILD_EXCLUDE);
  if (include.size === 0 && exclude.size === 0) {
    return all;
  }

  const known = new Set(all.map(([, opts]) => opts.id));
  for (const id of [...include, ...exclude]) {
    if (!known.has(id)) {
      console.warn(
        `[docPlugins] unknown DOC_BUILD id (ignored): ${id}. Known: ${DOC_INSTANCE_IDS.join(', ')}`,
      );
    }
  }

  const filtered =
    include.size > 0
      ? all.filter(([, opts]) => include.has(opts.id))
      : all.filter(([, opts]) => !exclude.has(opts.id));

  const kept = filtered.map(([, opts]) => opts.id).join(', ') || '(none)';
  console.log(`[docPlugins] building ${filtered.length}/${all.length} instances: ${kept}`);
  if (isMinimalPresetBuild()) {
    console.log('[docPlugins] DOC_BUILD_MINIMAL=1 — preset docs/ and blog disabled');
  }
  return filtered;
}

export function webpackMemoryPlugin() {
  return {
    name: 'docusaurus-webpack-memory-tune',
    configureWebpack(_config, isServer) {
      // react-confetti@6 uses package "exports"; some webpack resolves miss the
      // package root — pin an explicit file so StudentPickDock always builds.
      const confettiAlias = {
        'react-confetti': require.resolve('react-confetti'),
      };
      if (!isServer) {
        return {
          resolve: {alias: confettiAlias},
        };
      }
      // One module at a time, no compile cache, no server source maps.
      // The Docker build was dying at Node's default ~4GB heap during SSG.
      return {
        parallelism: 1,
        cache: false,
        devtool: false,
        resolve: {alias: confettiAlias},
      };
    },
  };
}
