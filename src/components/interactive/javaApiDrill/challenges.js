/**
 * Tiny Java util API drills for interview warm-ups.
 * Authoring guide: keep intended solutions short (about ≤6 lines in the editable
 * body). That is a design target, not a runtime reject.
 * Wrap supplies imports + scaffold around the student body.
 */

import {declares, declaresArray} from './packHelpers';

const JAVA8 = 'https://docs.oracle.com/javase/8/docs/api/java/util';

export const API_DOCS = {
  HashSet: {
    url: `${JAVA8}/HashSet.html`,
    blurb: 'Unordered set of unique elements. Backed by a hash table.',
    methods: [
      {name: 'add(e)', tip: 'Insert; returns false if already present'},
      {name: 'contains(e)', tip: 'True if e is in the set'},
      {name: 'remove(e)', tip: 'Delete one element'},
      {name: 'size()', tip: 'Number of elements'},
      {name: 'isEmpty()', tip: 'True when size is 0'},
    ],
  },
  HashMap: {
    url: `${JAVA8}/HashMap.html`,
    blurb: 'Key → value map. Average O(1) get/put.',
    methods: [
      {name: 'put(k, v)', tip: 'Store or replace a mapping'},
      {name: 'get(k)', tip: 'Value or null if missing'},
      {name: 'getOrDefault(k, d)', tip: 'Value or fallback d'},
      {name: 'containsKey(k)', tip: 'True if key exists'},
      {name: 'keySet()', tip: 'Set view of keys'},
    ],
  },
  ArrayList: {
    url: `${JAVA8}/ArrayList.html`,
    blurb: 'Resizable array list. Fast random access.',
    methods: [
      {name: 'add(e)', tip: 'Append at the end'},
      {name: 'get(i)', tip: 'Element at index i'},
      {name: 'size()', tip: 'Number of elements'},
      {name: 'remove(i)', tip: 'Delete by index (or by object)'},
      {name: 'contains(e)', tip: 'Linear search'},
    ],
  },
  Arrays: {
    url: `${JAVA8}/Arrays.html`,
    blurb: 'Static helpers for arrays.',
    methods: [
      {name: 'sort(a)', tip: 'In-place ascending sort'},
      {name: 'asList(...)', tip: 'Fixed-size List view'},
      {name: 'toString(a)', tip: 'Readable "[1, 2]" form'},
      {name: 'binarySearch(a, k)', tip: 'Need a sorted array first'},
    ],
  },
  Collections: {
    url: `${JAVA8}/Collections.html`,
    blurb: 'Static helpers for collections.',
    methods: [
      {name: 'sort(list)', tip: 'Sort a List in place'},
      {name: 'reverse(list)', tip: 'Reverse a List in place'},
      {name: 'frequency(c, o)', tip: 'How many times o appears'},
      {name: 'max(c) / min(c)', tip: 'Largest / smallest element'},
    ],
  },
};

const wrap = (setup, bodyHint = '') => ({
  wrapPrefix: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n${setup}`,
  wrapSuffix: `\n    }\n}\n`,
  bodyHint,
});

/**
 * Every card has the student write the collection's declaration themselves
 * (e.g. `HashSet<Integer> set = new HashSet<>();`) — practising the generic
 * declaration is half the point. Plain input data (`int[] nums`, `String s`)
 * stays in the given code.
 * @type {Array<object>}
 */
export const CHALLENGES = [
  {
    id: 'hashset-unique-count',
    api: 'HashSet',
    title: 'Unique count',
    prompt: 'Declare a `HashSet<Integer> set`, add every value from `nums`, then print `set.size()`.',
    maxLines: 5,
    starter: ``,
    solution: `HashSet<Integer> set = new HashSet<>();
for (int n : nums) set.add(n);
System.out.println(set.size());
`,
    ...wrap('        int[] nums = {1, 2, 2, 3, 1};\n'),
    sourceChecks: [
      declares('HashSet', ['Integer'], 'set'),
      {name: 'Calls add', pattern: '\\.add\\s*\\(', must: true, hint: 'set.add(...)'},
      {name: 'Calls size', pattern: '\\.size\\s*\\(\\s*\\)', must: true, hint: 'set.size()'},
    ],
    tests: [{name: 'size', equals: '3'}],
  },
  {
    id: 'hashset-contains',
    api: 'HashSet',
    title: 'Membership',
    prompt: 'Declare a `HashSet<Integer> set`, fill it from `nums`, then print whether it contains `7`.',
    maxLines: 5,
    starter: ``,
    solution: `HashSet<Integer> set = new HashSet<>();
for (int n : nums) set.add(n);
System.out.println(set.contains(7));
`,
    ...wrap('        int[] nums = {3, 7, 9};\n'),
    sourceChecks: [
      declares('HashSet', ['Integer'], 'set'),
      {name: 'Calls contains', pattern: '\\.contains\\s*\\(', must: true, hint: 'set.contains(7)'},
    ],
    tests: [{name: 'has 7', equals: 'true'}],
  },
  {
    id: 'hashset-remove',
    api: 'HashSet',
    title: 'Remove then size',
    prompt: 'Declare a `HashSet<Integer> set`, add 1, 2, 3, `remove(2)`, print the size.',
    maxLines: 6,
    starter: ``,
    solution: `HashSet<Integer> set = new HashSet<>();
set.add(1);
set.add(2);
set.add(3);
set.remove(2);
System.out.println(set.size());
`,
    ...wrap(''),
    sourceChecks: [
      declares('HashSet', ['Integer'], 'set'),
      {name: 'Calls remove', pattern: '\\.remove\\s*\\(', must: true, hint: 'set.remove(2)'},
    ],
    tests: [{name: 'size', equals: '2'}],
  },
  {
    id: 'hashset-from-list',
    api: 'HashSet',
    title: 'Dedupe a list',
    prompt: 'Declare `HashSet<Integer> unique` built from `list` (pass `list` to the constructor), print its size.',
    maxLines: 3,
    starter: ``,
    solution: `HashSet<Integer> unique = new HashSet<>(list);
System.out.println(unique.size());
`,
    ...wrap(
      '        ArrayList<Integer> list = new ArrayList<>();\n        list.add(1);\n        list.add(1);\n        list.add(2);\n',
    ),
    sourceChecks: [declares('HashSet', ['Integer'], 'unique')],
    tests: [{name: 'unique', equals: '2'}],
  },
  {
    id: 'hashmap-put-get',
    api: 'HashMap',
    title: 'put / get',
    prompt: 'Declare a `HashMap<String, Integer> map`, `put` Ada→36 and Lin→41, then print `map.get("Ada")`.',
    maxLines: 5,
    starter: ``,
    solution: `HashMap<String, Integer> map = new HashMap<>();
map.put("Ada", 36);
map.put("Lin", 41);
System.out.println(map.get("Ada"));
`,
    ...wrap(''),
    sourceChecks: [
      declares('HashMap', ['String', 'Integer'], 'map'),
      {name: 'Calls put', pattern: '\\.put\\s*\\(', must: true, hint: 'map.put(...)'},
      {name: 'Calls get', pattern: '\\.get\\s*\\(', must: true, hint: 'map.get("Ada")'},
    ],
    tests: [{name: 'Ada', equals: '36'}],
  },
  {
    id: 'hashmap-get-or-default',
    api: 'HashMap',
    title: 'getOrDefault',
    prompt: 'Declare a `HashMap<String, Integer> map` and put `"a"→2`. Print `getOrDefault("b", 0)` (missing key → 0).',
    maxLines: 4,
    starter: ``,
    solution: `HashMap<String, Integer> map = new HashMap<>();
map.put("a", 2);
System.out.println(map.getOrDefault("b", 0));
`,
    ...wrap(''),
    sourceChecks: [
      declares('HashMap', ['String', 'Integer'], 'map'),
      {name: 'Calls getOrDefault', pattern: 'getOrDefault\\s*\\(', must: true, hint: 'map.getOrDefault("b", 0)'},
    ],
    tests: [{name: 'missing', equals: '0'}],
  },
  {
    id: 'hashmap-contains-key',
    api: 'HashMap',
    title: 'containsKey',
    prompt: 'Declare a `HashMap<String, Integer> map`, put `"x"→1` and `"y"→2`, then print whether it `containsKey("x")`.',
    maxLines: 5,
    starter: ``,
    solution: `HashMap<String, Integer> map = new HashMap<>();
map.put("x", 1);
map.put("y", 2);
System.out.println(map.containsKey("x"));
`,
    ...wrap(''),
    sourceChecks: [
      declares('HashMap', ['String', 'Integer'], 'map'),
      {name: 'Calls containsKey', pattern: 'containsKey\\s*\\(', must: true, hint: 'map.containsKey("x")'},
    ],
    tests: [{name: 'has x', equals: 'true'}],
  },
  {
    id: 'hashmap-frequency',
    api: 'HashMap',
    title: 'Count letters',
    prompt: 'Declare a `HashMap<Character, Integer> freq`, count each char in `s`, and print the count for `a`.',
    maxLines: 5,
    starter: ``,
    solution: `HashMap<Character, Integer> freq = new HashMap<>();
for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
System.out.println(freq.get('a'));
`,
    ...wrap('        String s = "banana";\n'),
    sourceChecks: [
      declares('HashMap', ['Character', 'Integer'], 'freq'),
      {name: 'Uses getOrDefault or containsKey', pattern: 'getOrDefault\\s*\\(|containsKey\\s*\\(', must: true, hint: 'freq.getOrDefault(c, 0)'},
    ],
    tests: [{name: 'a count', equals: '3'}],
  },
  {
    id: 'arraylist-build',
    api: 'ArrayList',
    title: 'Build a list',
    prompt: 'Declare an `ArrayList<String> list`, add `"red"` and `"blue"`, print `list.size()`.',
    maxLines: 5,
    starter: ``,
    solution: `ArrayList<String> list = new ArrayList<>();
list.add("red");
list.add("blue");
System.out.println(list.size());
`,
    ...wrap(''),
    sourceChecks: [
      declares('ArrayList', ['String'], 'list'),
      {name: 'Calls add', pattern: '\\.add\\s*\\(', must: true, hint: 'list.add(...)'},
    ],
    tests: [{name: 'size', equals: '2'}],
  },
  {
    id: 'arraylist-get',
    api: 'ArrayList',
    title: 'get index',
    prompt: 'Declare an `ArrayList<String> list` holding `"zero"`, `"one"`, `"two"`. Print `list.get(1)`.',
    maxLines: 5,
    starter: ``,
    solution: `ArrayList<String> list = new ArrayList<>();
list.add("zero");
list.add("one");
list.add("two");
System.out.println(list.get(1));
`,
    ...wrap(''),
    sourceChecks: [
      declares('ArrayList', ['String'], 'list'),
      {name: 'Calls get', pattern: '\\.get\\s*\\(', must: true, hint: 'list.get(1)'},
    ],
    tests: [{name: 'index 1', equals: 'one'}],
  },
  {
    id: 'arraylist-remove',
    api: 'ArrayList',
    title: 'remove by index',
    prompt: 'Declare an `ArrayList<String> list` holding `"a"`, `"b"`, `"c"`. Remove index `0`, then print `list.get(0)`.',
    maxLines: 6,
    starter: ``,
    solution: `ArrayList<String> list = new ArrayList<>();
list.add("a");
list.add("b");
list.add("c");
list.remove(0);
System.out.println(list.get(0));
`,
    ...wrap(''),
    sourceChecks: [
      declares('ArrayList', ['String'], 'list'),
      {name: 'Calls remove', pattern: '\\.remove\\s*\\(', must: true, hint: 'list.remove(0)'},
    ],
    tests: [{name: 'new head', equals: 'b'}],
  },
  {
    id: 'arraylist-contains',
    api: 'ArrayList',
    title: 'contains',
    prompt: 'Declare an `ArrayList<String> list` holding `"dog"` and `"cat"`. Print whether `list.contains("cat")`.',
    maxLines: 4,
    starter: ``,
    solution: `ArrayList<String> list = new ArrayList<>();
list.add("dog");
list.add("cat");
System.out.println(list.contains("cat"));
`,
    ...wrap(''),
    sourceChecks: [
      declares('ArrayList', ['String'], 'list'),
      {name: 'Calls contains', pattern: '\\.contains\\s*\\(', must: true, hint: 'list.contains("cat")'},
    ],
    tests: [{name: 'has cat', equals: 'true'}],
  },
  {
    id: 'arrays-sort',
    api: 'Arrays',
    title: 'Arrays.sort',
    prompt: 'Declare `int[] nums` holding 3, 1, 2. Sort it with `Arrays.sort`, then print `Arrays.toString(nums)`.',
    maxLines: 3,
    starter: ``,
    solution: `int[] nums = {3, 1, 2};
Arrays.sort(nums);
System.out.println(Arrays.toString(nums));
`,
    ...wrap(''),
    sourceChecks: [
      declaresArray('int', 'nums', 'int[] nums = {3, 1, 2};'),
      {name: 'Calls Arrays.sort', pattern: 'Arrays\\.sort\\s*\\(', must: true, hint: 'Arrays.sort(nums)'},
      {name: 'Calls Arrays.toString', pattern: 'Arrays\\.toString\\s*\\(', must: true, hint: 'Arrays.toString(nums)'},
    ],
    tests: [{name: 'sorted', equals: '[1, 2, 3]'}],
  },
  {
    id: 'collections-reverse',
    api: 'Collections',
    title: 'Collections.reverse',
    prompt: 'Declare an `ArrayList<Integer> list` holding 1, 2, 3. Reverse it with `Collections.reverse`, then print `list.get(0)`.',
    maxLines: 6,
    starter: ``,
    solution: `ArrayList<Integer> list = new ArrayList<>();
list.add(1);
list.add(2);
list.add(3);
Collections.reverse(list);
System.out.println(list.get(0));
`,
    ...wrap(''),
    sourceChecks: [
      declares('ArrayList', ['Integer'], 'list'),
      {name: 'Calls Collections.reverse', pattern: 'Collections\\.reverse\\s*\\(', must: true, hint: 'Collections.reverse(list)'},
    ],
    tests: [{name: 'first', equals: '3'}],
  },
  {
    id: 'collections-frequency',
    api: 'Collections',
    title: 'Collections.frequency',
    prompt: 'Declare an `ArrayList<String> list` holding `"x"`, `"y"`, `"x"`. Print how many times `"x"` appears using `Collections.frequency`.',
    maxLines: 5,
    starter: ``,
    solution: `ArrayList<String> list = new ArrayList<>();
list.add("x");
list.add("y");
list.add("x");
System.out.println(Collections.frequency(list, "x"));
`,
    ...wrap(''),
    sourceChecks: [
      declares('ArrayList', ['String'], 'list'),
      {name: 'Calls frequency', pattern: 'Collections\\.frequency\\s*\\(', must: true, hint: 'Collections.frequency(list, "x")'},
    ],
    tests: [{name: 'count', equals: '2'}],
  },
];

export const STREAK_GOAL = 10;

export function shuffleChallenges(rng = Math.random) {
  const copy = [...CHALLENGES];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Next `n` cards from a rotating shuffled pool. */
export function takeChallenges(n = STREAK_GOAL, rng = Math.random) {
  return shuffleChallenges(rng).slice(0, n);
}

export function countCodeLines(code) {
  return String(code || '')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('//')).length;
}
