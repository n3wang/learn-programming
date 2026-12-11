/**
 * Check challenges for Chapters 5a–7a (Random, while, for, nested loops).
 * Each one is tagged with its `lesson`; packs.js groups them into the
 * 4-lesson Check blocks, so a challenge may land in a neighbouring block.
 */

import {STREAK_GOAL, declaresObject, wrapBare, wrapUtil} from './packHelpers';

export {STREAK_GOAL};

export const API_DOCS = {
  Random: {
    url: 'https://docs.oracle.com/javase/8/docs/api/java/util/Random.html',
    blurb: 'Pseudo-random numbers.',
    methods: [
      {name: 'nextInt(bound)', tip: '0 … bound-1'},
      {name: 'nextInt()', tip: 'Any int'},
    ],
  },
  while: {
    blurb: 'Repeat while the condition stays true.',
    methods: [
      {name: 'while (cond) { … }'},
      {name: 'i++ / i--', tip: 'Update so the loop can end'},
    ],
  },
  for: {
    blurb: 'for (init; condition; update) when you know the count.',
    methods: [{name: 'for (int i = 0; i < n; i++)'}],
  },
  nested: {
    blurb: 'An outer loop with an inner loop — rows × columns.',
    methods: [{name: 'for (…) { for (…) { … } }'}],
  },
};

export const CHALLENGES = [
  {
    id: 'random-bound',
    api: 'Random',
    lesson: 'lesson-5a',
    title: 'nextInt bound',
    prompt: 'Declare `Random rand` (a new `Random`), then print `rand.nextInt(1)` (always 0).',
    starter: ``,
    solution: `Random rand = new Random();\nSystem.out.println(rand.nextInt(1));\n`,
    ...wrapUtil(''),
    sourceChecks: [
      declaresObject('Random', 'rand'),
      {name: 'Calls nextInt', pattern: 'nextInt\\s*\\(', must: true, hint: 'rand.nextInt(1)'},
    ],
    tests: [{name: 'zero', equals: '0'}],
  },
  {
    id: 'random-mod',
    api: 'Random',
    lesson: 'lesson-5b',
    title: 'Dice face range',
    prompt:
      '`roll` is already a non-negative int. Print a die face 1–6 using `roll % 6 + 1`.',
    starter: ``,
    solution: `System.out.println(roll % 6 + 1);\n`,
    ...wrapBare('        int roll = 8;\n'),
    sourceChecks: [
      {name: 'Uses %', pattern: '%', must: true, hint: 'roll % 6 + 1'},
    ],
    tests: [{name: 'face', equals: '3'}],
  },
  {
    id: 'while-count',
    api: 'while',
    lesson: 'lesson-6a',
    title: 'Count up',
    prompt: 'Using a `while` loop, print `0` then `1` then `2` (each on its own line).',
    starter: `int i = 0;\n`,
    solution: `int i = 0;
while (i < 3) {
    System.out.println(i);
    i++;
}
`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses while', pattern: '\\bwhile\\s*\\(', must: true, hint: 'while (i < 3)'},
    ],
    tests: [{name: '0..2', equals: '0\n1\n2'}],
  },
  {
    id: 'while-sum',
    api: 'while',
    lesson: 'lesson-6a',
    title: 'Sum 1..n',
    prompt: '`n` is 4. Use a `while` loop to add 1+2+…+n into `sum`, then print `sum`.',
    starter: `int sum = 0;\nint i = 1;\n`,
    solution: `int sum = 0;
int i = 1;
while (i <= n) {
    sum += i;
    i++;
}
System.out.println(sum);
`,
    ...wrapBare('        int n = 4;\n'),
    sourceChecks: [
      {name: 'Uses while', pattern: '\\bwhile\\s*\\(', must: true, hint: 'while (i <= n)'},
    ],
    tests: [{name: 'sum', equals: '10'}],
  },
  {
    id: 'for-count',
    api: 'for',
    lesson: 'lesson-6b',
    title: 'for 1..3',
    prompt: 'Using a `for` loop, print `1` `2` `3` each on its own line.',
    starter: ``,
    solution: `for (int i = 1; i <= 3; i++) {
    System.out.println(i);
}
`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses for', pattern: '\\bfor\\s*\\(', must: true, hint: 'for (int i = 1; i <= 3; i++)'},
    ],
    tests: [{name: '1..3', equals: '1\n2\n3'}],
  },
  {
    id: 'for-sum',
    api: 'for',
    lesson: 'lesson-6b',
    title: 'for sum',
    prompt: 'Use a `for` loop to sum 1..`n` (`n` is 5), then print the sum.',
    starter: `int sum = 0;\n`,
    solution: `int sum = 0;
for (int i = 1; i <= n; i++) {
    sum += i;
}
System.out.println(sum);
`,
    ...wrapBare('        int n = 5;\n'),
    sourceChecks: [
      {name: 'Uses for', pattern: '\\bfor\\s*\\(', must: true, hint: 'for (int i = 1; i <= n; i++)'},
    ],
    tests: [{name: '15', equals: '15'}],
  },
  {
    id: 'for-evens',
    api: 'for',
    lesson: 'lesson-6b',
    title: 'Even numbers',
    prompt: 'Using a `for` loop, print even numbers from 2 through 6 (each on its own line).',
    starter: ``,
    solution: `for (int i = 2; i <= 6; i += 2) {
    System.out.println(i);
}
`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses for', pattern: '\\bfor\\s*\\(', must: true, hint: 'for (int i = 2; i <= 6; i += 2)'},
    ],
    tests: [{name: 'evens', equals: '2\n4\n6'}],
  },
  {
    id: 'nested-grid',
    api: 'nested',
    lesson: 'lesson-7a',
    title: '2×2 pairs',
    prompt:
      'With nested loops, print every pair `r,c` for r=0..1 and c=0..1 as `r-c` (four lines: `0-0`, `0-1`, `1-0`, `1-1`).',
    starter: ``,
    solution: `for (int r = 0; r < 2; r++) {
    for (int c = 0; c < 2; c++) {
        System.out.println(r + "-" + c);
    }
}
`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses nested for', pattern: 'for\\s*\\([\\s\\S]*for\\s*\\(', must: true, hint: 'outer for + inner for'},
    ],
    tests: [{name: 'grid', equals: '0-0\n0-1\n1-0\n1-1'}],
  },
  {
    id: 'nested-stars',
    api: 'nested',
    lesson: 'lesson-7a',
    title: 'Star rows',
    prompt:
      'Print 3 rows of stars: row 1 has `*`, row 2 has `**`, row 3 has `***` (use nested loops; each row on its own line).',
    starter: ``,
    solution: `for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}
`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses nested for', pattern: 'for\\s*\\([\\s\\S]*for\\s*\\(', must: true, hint: 'outer for + inner for'},
    ],
    tests: [{name: 'triangle', equals: '*\n**\n***'}],
  },
  {
    id: 'while-countdown',
    api: 'while',
    lesson: 'lesson-6a',
    title: 'Countdown',
    prompt: 'Using `while`, print `3` then `2` then `1` then `0`.',
    starter: `int i = 3;\n`,
    solution: `int i = 3;
while (i >= 0) {
    System.out.println(i);
    i--;
}
`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Uses while', pattern: '\\bwhile\\s*\\(', must: true, hint: 'while (i >= 0)'},
    ],
    tests: [{name: 'down', equals: '3\n2\n1\n0'}],
  },
  {
    id: 'random-die',
    api: 'Random',
    lesson: 'lesson-5a',
    title: 'Roll a die',
    prompt: 'Declare `Random rand`, then set `int roll` to a random die face from 1 to 6 (use `nextInt`). The last line prints `ok` if it is in range.',
    starter: `int roll = 0;\n`,
    solution: `Random rand = new Random();\nint roll = rand.nextInt(6) + 1;\n`,
    wrapPrefix: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n`,
    wrapSuffix: `\n        System.out.println(roll >= 1 && roll <= 6 ? "ok" : "out of range: " + roll);\n    }\n}\n`,
    sourceChecks: [
      declaresObject('Random', 'rand'),
      {name: 'Uses nextInt(6) + 1', pattern: 'nextInt\\s*\\(\\s*6\\s*\\)\\s*\\+\\s*1', must: true, hint: 'rand.nextInt(6) + 1'},
    ],
    tests: [{name: 'in range', equals: 'ok'}],
  },
  {
    id: 'percent-letter',
    api: 'Random',
    lesson: 'lesson-5b',
    title: 'Percent to a word',
    prompt:
      '`pct` (0–99, as if from `rand.nextInt(100)`) is read for you. Print `low` under 33, `mid` for 33–65, `high` for 66 and up.',
    starter: ``,
    solution: `if (pct < 33) {
    System.out.println("low");
} else if (pct <= 65) {
    System.out.println("mid");
} else {
    System.out.println("high");
}
`,
    ...wrapUtil('        Scanner sc = new Scanner(System.in);\n        int pct = sc.nextInt();\n'),
    sourceChecks: [{name: 'Uses else if', pattern: 'else\\s+if', must: true, hint: 'else if (pct <= 65)'}],
    tests: [
      {name: 'low', stdin: '10', equals: 'low'},
      {name: 'edge 33', stdin: '33', equals: 'mid'},
      {name: 'edge 65', stdin: '65', equals: 'mid'},
      {name: 'high', stdin: '80', equals: 'high'},
    ],
  },
];
