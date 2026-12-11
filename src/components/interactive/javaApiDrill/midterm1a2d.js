/**
 * Check challenges for Chapters 1a–2d (variables, types, casting, Math, char).
 * Each one is tagged with its `lesson`; packs.js groups them into the
 * 4-lesson Check blocks, so a challenge may land in a neighbouring block.
 */

import {STREAK_GOAL, wrapBare} from './packHelpers';

export {STREAK_GOAL};

export const API_DOCS = {
  variables: {
    blurb: 'Declare a type, name, and value. Use +, -, *, / on ints.',
    methods: [{name: 'int x = …'}, {name: 'System.out.println(…)'}],
  },
  types: {
    blurb: 'Common primitives: int, double, boolean, char, String.',
    methods: [{name: 'int / double / boolean / char'}, {name: 'String'}],
  },
  casting: {
    blurb: 'Narrowing needs an explicit cast: (int) value.',
    methods: [{name: '(int) x'}, {name: '(double) n'}],
  },
  Math: {
    url: 'https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html',
    blurb: 'Static helpers on java.lang.Math.',
    methods: [
      {name: 'Math.max(a, b)'},
      {name: 'Math.min(a, b)'},
      {name: 'Math.abs(x)'},
      {name: 'Math.pow(a, b)'},
      {name: 'Math.sqrt(x)'},
    ],
  },
  char: {
    blurb: "char holds one character in single quotes: 'A'.",
    methods: [{name: "char c = 'A'"}, {name: 'Character / charAt'}],
  },
};

export const CHALLENGES = [
  {
    id: 'var-sum',
    api: 'variables',
    lesson: 'lesson-1a',
    title: 'Add two ints',
    prompt: '`a` and `b` are given. Print `a + b`.',
    starter: ``,
    solution: `System.out.println(a + b);\n`,
    ...wrapBare('        int a = 20;\n        int b = 10;\n'),
    sourceChecks: [{name: 'Uses +', pattern: '\\+', must: true, hint: 'a + b'}],
    tests: [{name: 'sum', equals: '30'}],
  },
  {
    id: 'var-product',
    api: 'variables',
    lesson: 'lesson-1a',
    title: 'Multiply',
    prompt: 'Print the product of `a` and `b`.',
    starter: ``,
    solution: `System.out.println(a * b);\n`,
    ...wrapBare('        int a = 6;\n        int b = 7;\n'),
    sourceChecks: [{name: 'Uses *', pattern: '\\*', must: true, hint: 'a * b'}],
    tests: [{name: 'product', equals: '42'}],
  },
  {
    id: 'type-boolean',
    api: 'types',
    lesson: 'lesson-2a',
    title: 'Boolean flag',
    prompt: 'Declare `boolean ok = true;` then print `ok`.',
    starter: ``,
    solution: `boolean ok = true;\nSystem.out.println(ok);\n`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses boolean', pattern: '\\bboolean\\b', must: true, hint: 'boolean ok = true;'},
    ],
    tests: [{name: 'true', equals: 'true'}],
  },
  {
    id: 'type-double',
    api: 'types',
    lesson: 'lesson-2a',
    title: 'Double value',
    prompt: 'Declare `double price = 9.99;` then print `price`.',
    starter: ``,
    solution: `double price = 9.99;\nSystem.out.println(price);\n`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses double', pattern: '\\bdouble\\b', must: true, hint: 'double price = 9.99;'},
    ],
    tests: [{name: 'price', equals: '9.99'}],
  },
  {
    id: 'cast-to-int',
    api: 'casting',
    lesson: 'lesson-2b',
    title: 'Cast to int',
    prompt: '`x` is a double. Print `(int) x` (truncate toward zero).',
    starter: ``,
    solution: `System.out.println((int) x);\n`,
    ...wrapBare('        double x = 9.75;\n'),
    sourceChecks: [
      {name: 'Casts to int', pattern: '\\(int\\)', must: true, hint: '(int) x'},
    ],
    tests: [{name: 'truncated', equals: '9'}],
  },
  {
    id: 'cast-to-double',
    api: 'casting',
    lesson: 'lesson-2b',
    title: 'Widen to double',
    prompt: '`n` is an int. Print `(double) n / 2` (not integer division).',
    starter: ``,
    solution: `System.out.println((double) n / 2);\n`,
    ...wrapBare('        int n = 5;\n'),
    sourceChecks: [
      {name: 'Casts or uses 2.0', pattern: '\\(double\\)|2\\.0', must: true, hint: '(double) n / 2'},
    ],
    tests: [{name: '2.5', equals: '2.5'}],
  },
  {
    id: 'math-max',
    api: 'Math',
    lesson: 'lesson-2c',
    title: 'Math.max',
    prompt: 'Print `Math.max(a, b)`.',
    starter: ``,
    solution: `System.out.println(Math.max(a, b));\n`,
    ...wrapBare('        int a = 3;\n        int b = 11;\n'),
    sourceChecks: [
      {name: 'Calls Math.max', pattern: 'Math\\.max\\s*\\(', must: true, hint: 'Math.max(a, b)'},
    ],
    tests: [{name: 'max', equals: '11'}],
  },
  {
    id: 'math-abs',
    api: 'Math',
    lesson: 'lesson-2c',
    title: 'Math.abs',
    prompt: 'Print `Math.abs(n)`.',
    starter: ``,
    solution: `System.out.println(Math.abs(n));\n`,
    ...wrapBare('        int n = -8;\n'),
    sourceChecks: [
      {name: 'Calls Math.abs', pattern: 'Math\\.abs\\s*\\(', must: true, hint: 'Math.abs(n)'},
    ],
    tests: [{name: 'abs', equals: '8'}],
  },
  {
    id: 'math-pow',
    api: 'Math',
    lesson: 'lesson-2c',
    title: 'Math.pow',
    prompt: 'Print `(int) Math.pow(2, 3)` (8).',
    starter: ``,
    solution: `System.out.println((int) Math.pow(2, 3));\n`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Calls Math.pow', pattern: 'Math\\.pow\\s*\\(', must: true, hint: 'Math.pow(2, 3)'},
    ],
    tests: [{name: '8', equals: '8'}],
  },
  {
    id: 'char-print',
    api: 'char',
    lesson: 'lesson-2d',
    title: 'Print a char',
    prompt: "Declare `char grade = 'A';` then print `grade`.",
    starter: ``,
    solution: `char grade = 'A';\nSystem.out.println(grade);\n`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses char', pattern: '\\bchar\\b', must: true, hint: "char grade = 'A';"},
    ],
    tests: [{name: 'A', equals: 'A'}],
  },
  {
    id: 'char-at',
    api: 'char',
    lesson: 'lesson-2d',
    title: 'charAt',
    prompt: 'Print the first character of `word` using `charAt(0)`.',
    starter: ``,
    solution: `System.out.println(word.charAt(0));\n`,
    ...wrapBare('        String word = "Java";\n'),
    sourceChecks: [
      {name: 'Calls charAt', pattern: 'charAt\\s*\\(', must: true, hint: 'word.charAt(0)'},
    ],
    tests: [{name: 'J', equals: 'J'}],
  },
  {
    id: 'var-remainder',
    api: 'variables',
    lesson: 'lesson-1a',
    title: 'Remainder',
    prompt: 'Print `n % 2` (remainder when `n` is divided by 2).',
    starter: ``,
    solution: `System.out.println(n % 2);\n`,
    ...wrapBare('        int n = 17;\n'),
    sourceChecks: [{name: 'Uses %', pattern: '%', must: true, hint: 'n % 2'}],
    tests: [{name: 'rem', equals: '1'}],
  },
  {
    id: 'char-upper',
    api: 'char',
    lesson: 'lesson-2d',
    title: 'Upper case',
    prompt: "`ch` is `'q'`. Print it as an upper-case letter with `Character.toUpperCase`.",
    starter: ``,
    solution: `System.out.println(Character.toUpperCase(ch));\n`,
    ...wrapBare("        char ch = 'q';\n"),
    sourceChecks: [
      {name: 'Uses toUpperCase', pattern: 'Character\\.toUpperCase\\s*\\(', must: true, hint: 'Character.toUpperCase(ch)'},
    ],
    tests: [{name: 'Q', equals: 'Q'}],
  },
];
