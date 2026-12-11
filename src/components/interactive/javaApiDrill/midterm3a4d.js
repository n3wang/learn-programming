/**
 * Check challenges for Chapters 3a–4d (input, errors, conditionals, if/else, strings).
 * Each one is tagged with its `lesson`; packs.js groups them into the
 * 4-lesson Check blocks, so a challenge may land in a neighbouring block.
 */

import {STREAK_GOAL, wrapBare, wrapUtil} from './packHelpers';

export {STREAK_GOAL};

export const API_DOCS = {
  input: {
    blurb: 'Read text into a String, then parse when you need a number.',
    methods: [
      {name: 'Integer.parseInt(s)'},
      {name: 'String length / charAt'},
    ],
  },
  errors: {
    blurb: 'Compile-time mistakes vs runtime crashes. Fix the obvious bugs.',
    methods: [{name: 'missing ;'}, {name: 'wrong type'}],
  },
  'if/else': {
    blurb: 'Branch on a boolean; chain with else if / else.',
    methods: [
      {name: 'if (cond) { … }'},
      {name: 'else if (cond) { … }'},
      {name: 'else { … }'},
    ],
  },
  strings: {
    blurb: 'Compare text with equals / equalsIgnoreCase, not ==.',
    methods: [
      {name: 's.equals(t)'},
      {name: 's.equalsIgnoreCase(t)'},
      {name: 's.compareTo(t)'},
    ],
  },
};

export const CHALLENGES = [
  {
    id: 'parse-int',
    api: 'input',
    lesson: 'lesson-3a',
    title: 'parseInt',
    prompt: '`text` holds digits. Print `Integer.parseInt(text) + 1`.',
    starter: ``,
    solution: `System.out.println(Integer.parseInt(text) + 1);\n`,
    ...wrapBare('        String text = "41";\n'),
    sourceChecks: [
      {name: 'Uses parseInt', pattern: 'parseInt\\s*\\(', must: true, hint: 'Integer.parseInt(text)'},
    ],
    tests: [{name: '42', equals: '42'}],
  },
  {
    id: 'string-length',
    api: 'input',
    lesson: 'lesson-3a',
    title: 'String length',
    prompt: 'Print `name.length()`.',
    starter: ``,
    solution: `System.out.println(name.length());\n`,
    ...wrapBare('        String name = "Ada";\n'),
    sourceChecks: [
      {name: 'Calls length', pattern: '\\.length\\s*\\(\\s*\\)', must: true, hint: 'name.length()'},
    ],
    tests: [{name: '3', equals: '3'}],
  },
  {
    id: 'fix-type',
    api: 'errors',
    lesson: 'lesson-3b',
    title: 'Fix the type',
    prompt: '`broken` is wrong. Declare `int age = 15;` and print `age` (do not use the bad line).',
    starter: `// String age = 15;\n`,
    solution: `int age = 15;\nSystem.out.println(age);\n`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses int age', pattern: '\\bint\\s+age\\b', must: true, hint: 'int age = 15;'},
    ],
    tests: [{name: '15', equals: '15'}],
  },
  {
    id: 'if-positive',
    api: 'if/else',
    lesson: 'lesson-4a',
    title: 'Positive?',
    prompt: 'Print `positive` if `n > 0`, otherwise print `not positive`.',
    starter: ``,
    solution: `if (n > 0) {
    System.out.println("positive");
} else {
    System.out.println("not positive");
}
`,
    ...wrapBare('        int n = 4;\n'),
    sourceChecks: [
      {name: 'Uses if', pattern: '\\bif\\s*\\(', must: true, hint: 'if (n > 0)'},
    ],
    tests: [{name: 'pos', equals: 'positive'}],
  },
  {
    id: 'if-parity',
    api: 'if/else',
    lesson: 'lesson-4b',
    title: 'Even or odd',
    prompt: '`n` is given. Print `even` if divisible by 2, otherwise `odd`.',
    starter: ``,
    solution: `if (n % 2 == 0) {
    System.out.println("even");
} else {
    System.out.println("odd");
}
`,
    ...wrapBare('        int n = 7;\n'),
    sourceChecks: [
      {name: 'Uses if', pattern: '\\bif\\s*\\(', must: true, hint: 'if (n % 2 == 0)'},
      {name: 'Uses else', pattern: '\\belse\\b', must: true, hint: 'else { … }'},
    ],
    tests: [{name: 'odd', equals: 'odd'}],
  },
  {
    id: 'if-signal',
    api: 'if/else',
    lesson: 'lesson-4c',
    title: 'Traffic signal',
    prompt:
      '`signal` is given. Print `Stop your vehicle` for 1, `Slow down and bring the vehicle to a stop` for 2, `Keep driving` for 3, else `Invalid signal`.',
    starter: ``,
    solution: `if (signal == 1) {
    System.out.println("Stop your vehicle");
} else if (signal == 2) {
    System.out.println("Slow down and bring the vehicle to a stop");
} else if (signal == 3) {
    System.out.println("Keep driving");
} else {
    System.out.println("Invalid signal");
}
`,
    ...wrapBare('        int signal = 2;\n'),
    sourceChecks: [
      {name: 'Uses else if', pattern: 'else\\s+if', must: true, hint: 'else if (signal == …)'},
    ],
    tests: [{name: 'signal 2', equals: 'Slow down and bring the vehicle to a stop'}],
  },
  {
    id: 'if-grade',
    api: 'if/else',
    lesson: 'lesson-4b',
    title: 'Pass or fail',
    prompt: '`score` is given. Print `pass` if score ≥ 60, otherwise `fail`.',
    starter: ``,
    solution: `if (score >= 60) {
    System.out.println("pass");
} else {
    System.out.println("fail");
}
`,
    ...wrapBare('        int score = 59;\n'),
    sourceChecks: [
      {name: 'Uses if', pattern: '\\bif\\s*\\(', must: true, hint: 'if (score >= 60)'},
    ],
    tests: [{name: 'fail', equals: 'fail'}],
  },
  {
    id: 'str-equals',
    api: 'strings',
    lesson: 'lesson-4d',
    title: 'equals',
    prompt: 'Print whether `a.equals(b)` is true or false.',
    starter: ``,
    solution: `System.out.println(a.equals(b));\n`,
    ...wrapBare('        String a = "cat";\n        String b = "cat";\n'),
    sourceChecks: [
      {name: 'Calls equals', pattern: '\\.equals\\s*\\(', must: true, hint: 'a.equals(b)'},
      {name: 'Avoids == for strings', pattern: '==', must: false, hint: 'use equals, not =='},
    ],
    tests: [{name: 'true', equals: 'true'}],
  },
  {
    id: 'str-equals-ignore',
    api: 'strings',
    lesson: 'lesson-4d',
    title: 'equalsIgnoreCase',
    prompt: 'Print `a.equalsIgnoreCase(b)`.',
    starter: ``,
    solution: `System.out.println(a.equalsIgnoreCase(b));\n`,
    ...wrapBare('        String a = "Hi";\n        String b = "hi";\n'),
    sourceChecks: [
      {
        name: 'Calls equalsIgnoreCase',
        pattern: 'equalsIgnoreCase\\s*\\(',
        must: true,
        hint: 'a.equalsIgnoreCase(b)',
      },
    ],
    tests: [{name: 'true', equals: 'true'}],
  },
  {
    id: 'str-compare-to',
    api: 'strings',
    lesson: 'lesson-4d',
    title: 'compareTo',
    prompt: 'Print `a.compareTo(b)` (0 when equal).',
    starter: ``,
    solution: `System.out.println(a.compareTo(b));\n`,
    ...wrapBare('        String a = "hi";\n        String b = "hi";\n'),
    sourceChecks: [
      {name: 'Calls compareTo', pattern: 'compareTo\\s*\\(', must: true, hint: 'a.compareTo(b)'},
    ],
    tests: [{name: '0', equals: '0'}],
  },
  {
    id: 'if-max-two',
    api: 'if/else',
    lesson: 'lesson-4a',
    title: 'Larger of two',
    prompt: 'Print the larger of `a` and `b` using if/else (not Math.max).',
    starter: ``,
    solution: `if (a > b) {
    System.out.println(a);
} else {
    System.out.println(b);
}
`,
    ...wrapBare('        int a = 9;\n        int b = 12;\n'),
    sourceChecks: [
      {name: 'Uses if', pattern: '\\bif\\s*\\(', must: true, hint: 'if (a > b)'},
      {name: 'No Math.max', pattern: 'Math\\.max', must: false, hint: 'write if/else yourself'},
    ],
    tests: [{name: '12', equals: '12'}],
  },
  {
    id: 'str-not-equal',
    api: 'strings',
    lesson: 'lesson-4d',
    title: 'Different words',
    prompt: 'Print `a.equals(b)` for two different strings.',
    starter: ``,
    solution: `System.out.println(a.equals(b));\n`,
    ...wrapBare('        String a = "dog";\n        String b = "cat";\n'),
    sourceChecks: [
      {name: 'Calls equals', pattern: '\\.equals\\s*\\(', must: true, hint: 'a.equals(b)'},
    ],
    tests: [{name: 'false', equals: 'false'}],
  },
  {
    id: 'fix-average',
    api: 'errors',
    lesson: 'lesson-3b',
    title: 'Fix the logic error',
    prompt:
      'This compiles but prints the wrong average (`20`, not `15`). It is a logical error: fix the order of operations and print the average of `a` and `b`.',
    starter: `int avg = a + b / 2;\nSystem.out.println(avg);\n`,
    solution: `int avg = (a + b) / 2;\nSystem.out.println(avg);\n`,
    ...wrapBare('        int a = 10;\n        int b = 20;\n'),
    sourceChecks: [
      {name: 'Groups a + b', pattern: '\\(\\s*a\\s*\\+\\s*b\\s*\\)', must: true, hint: '(a + b) / 2'},
    ],
    tests: [{name: '15', equals: '15'}],
  },
  {
    id: 'bool-compare',
    api: 'if/else',
    lesson: 'lesson-4a',
    title: 'Boolean expression',
    prompt: 'Print whether `score` is at least `passMark` — print the comparison itself (`true` / `false`), no `if` needed.',
    starter: ``,
    solution: `System.out.println(score >= passMark);\n`,
    ...wrapBare('        int score = 70;\n        int passMark = 70;\n'),
    sourceChecks: [
      {name: 'Uses >=', pattern: '>=', must: true, hint: 'score >= passMark'},
      {name: 'No if', pattern: '\\bif\\s*\\(', must: false, hint: 'just print the comparison'},
    ],
    tests: [{name: 'true', equals: 'true'}],
  },
  {
    id: 'sprinkler',
    api: 'if/else',
    lesson: 'lesson-4c',
    title: 'Smart sprinkler',
    prompt:
      '`temp` and `daysSinceRain` are read for you. Print `Water the yard` when: over 90 and no rain for 1+ days; 70–90 and 2+ days; under 70 and 3+ days. Otherwise print `Skip watering`.',
    starter: ``,
    solution: `if (temp > 90 && daysSinceRain >= 1) {
    System.out.println("Water the yard");
} else if (temp >= 70 && temp <= 90 && daysSinceRain >= 2) {
    System.out.println("Water the yard");
} else if (temp < 70 && daysSinceRain >= 3) {
    System.out.println("Water the yard");
} else {
    System.out.println("Skip watering");
}
`,
    ...wrapUtil('        Scanner sc = new Scanner(System.in);\n        int temp = sc.nextInt();\n        int daysSinceRain = sc.nextInt();\n'),
    sourceChecks: [
      {name: 'Uses &&', pattern: '&&', must: true, hint: 'temp > 90 && daysSinceRain >= 1'},
    ],
    tests: [
      {name: 'hot, 1 day', stdin: '95 1', equals: 'Water the yard'},
      {name: 'mild, 1 day', stdin: '80 1', equals: 'Skip watering'},
      {name: 'mild, 2 days', stdin: '80 2', equals: 'Water the yard'},
      {name: 'cool, 2 days', stdin: '60 2', equals: 'Skip watering'},
      {name: 'cool, 3 days', stdin: '60 3', equals: 'Water the yard'},
    ],
  },
];
