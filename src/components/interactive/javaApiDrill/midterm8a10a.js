/**
 * Check challenges for Chapters 8a–10a (arrays, methods, collections).
 * Each one is tagged with its `lesson`; packs.js groups them into the
 * 4-lesson Check blocks, so a challenge may land in a neighbouring block.
 */

import {CHALLENGES as COLLECTIONS, API_DOCS as COLLECTIONS_DOCS} from './challenges';
import {STREAK_GOAL, declaresArray, wrapBare, wrapMethods} from './packHelpers';

export {STREAK_GOAL};

export const API_DOCS = {
  ...COLLECTIONS_DOCS,
  arrays: {
    blurb: 'Fixed-size list of same-type values. Indexes start at 0. Use .length (no parentheses).',
    methods: [
      {name: 'arr[i]'},
      {name: 'arr.length'},
      {name: 'new int[n]'},
    ],
  },
  methods: {
    blurb: 'Named reusable block: return type, name, parameters, optional return.',
    methods: [
      {name: 'public static int f(int n)'},
      {name: 'return …;'},
      {name: 'void → no value'},
    ],
  },
};

const fromLessons = [
  {
    id: 'arr-index',
    api: 'arrays',
    lesson: 'lesson-8a',
    title: 'Read index',
    prompt: 'Declare `int[] nums` holding 5, 10, 15. Print `nums[2]`.',
    starter: ``,
    solution: `int[] nums = {5, 10, 15};\nSystem.out.println(nums[2]);\n`,
    ...wrapBare(''),
    sourceChecks: [
      declaresArray('int', 'nums', 'int[] nums = {5, 10, 15};'),
      {name: 'Indexes array', pattern: 'nums\\s*\\[\\s*2\\s*\\]', must: true, hint: 'nums[2]'},
    ],
    tests: [{name: '15', equals: '15'}],
  },
  {
    id: 'arr-length',
    api: 'arrays',
    lesson: 'lesson-8a',
    title: 'length field',
    prompt: 'Declare `int[] nums` holding 1, 2, 3, 4. Print `nums.length` (no parentheses).',
    starter: ``,
    solution: `int[] nums = {1, 2, 3, 4};\nSystem.out.println(nums.length);\n`,
    ...wrapBare(''),
    sourceChecks: [
      declaresArray('int', 'nums', 'int[] nums = {1, 2, 3, 4};'),
      {name: 'Uses .length', pattern: 'nums\\.length\\b', must: true, hint: 'nums.length'},
      {name: 'No length()', pattern: 'nums\\.length\\s*\\(', must: false, hint: 'length is a field'},
    ],
    tests: [{name: '4', equals: '4'}],
  },
  {
    id: 'arr-sum',
    api: 'arrays',
    lesson: 'lesson-8a',
    title: 'Sum array',
    prompt: 'Declare `int[] nums` holding 2, 3, 5. Loop over it and print the sum of all elements.',
    starter: ``,
    solution: `int[] nums = {2, 3, 5};
int sum = 0;
for (int i = 0; i < nums.length; i++) {
    sum += nums[i];
}
System.out.println(sum);
`,
    ...wrapBare(''),
    sourceChecks: [
      declaresArray('int', 'nums', 'int[] nums = {2, 3, 5};'),
      {name: 'Uses a loop', pattern: '\\bfor\\s*\\(|\\bwhile\\s*\\(', must: true, hint: 'for (int i = 0; …)'},
    ],
    tests: [{name: '10', equals: '10'}],
  },
  {
    id: 'method-square',
    api: 'methods',
    lesson: 'lesson-9a',
    title: 'square method',
    prompt: 'Write `public static int square(int n)` that returns `n * n`. `main` already prints `square(4)`.',
    starter: ``,
    solution: `public static int square(int n) {
    return n * n;
}
`,
    ...wrapMethods('        System.out.println(square(4));\n'),
    sourceChecks: [
      {name: 'Defines square', pattern: 'int\\s+square\\s*\\(', must: true, hint: 'public static int square(int n)'},
      {name: 'Uses return', pattern: '\\breturn\\b', must: true, hint: 'return n * n;'},
    ],
    tests: [{name: '16', equals: '16'}],
  },
  {
    id: 'method-add',
    api: 'methods',
    lesson: 'lesson-9a',
    title: 'add method',
    prompt: 'Write `public static int add(int a, int b)` that returns the sum. `main` prints `add(2, 3)`.',
    starter: ``,
    solution: `public static int add(int a, int b) {
    return a + b;
}
`,
    ...wrapMethods('        System.out.println(add(2, 3));\n'),
    sourceChecks: [
      {name: 'Defines add', pattern: 'int\\s+add\\s*\\(', must: true, hint: 'public static int add(int a, int b)'},
      {name: 'Uses return', pattern: '\\breturn\\b', must: true, hint: 'return a + b;'},
    ],
    tests: [{name: '5', equals: '5'}],
  },
  {
    id: 'method-max2',
    api: 'methods',
    lesson: 'lesson-9a',
    title: 'maxOf method',
    prompt: 'Write `public static int maxOf(int a, int b)` returning the larger value. `main` prints `maxOf(9, 4)`.',
    starter: ``,
    solution: `public static int maxOf(int a, int b) {
    if (a > b) return a;
    return b;
}
`,
    ...wrapMethods('        System.out.println(maxOf(9, 4));\n'),
    sourceChecks: [
      {name: 'Defines maxOf', pattern: 'int\\s+maxOf\\s*\\(', must: true, hint: 'public static int maxOf(int a, int b)'},
      {name: 'Uses return', pattern: '\\breturn\\b', must: true, hint: 'return the larger'},
    ],
    tests: [{name: '9', equals: '9'}],
  },
];

const collectionIds = [
  'hashset-unique-count',
  'hashmap-put-get',
  'arraylist-build',
  'arrays-sort',
  'collections-reverse',
  'arraylist-get',
];

const collectionSlice = COLLECTIONS.filter((c) => collectionIds.includes(c.id)).map((c) => ({
  ...c,
  lesson: 'lesson-10a',
}));

export const CHALLENGES = [...fromLessons, ...collectionSlice];
