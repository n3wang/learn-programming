/**
 * Check cards for java/junior-lessons — one Check after EVERY junior lesson.
 * Lessons follow the interview chapters of Cracking the Coding Interview
 * (6th ed., Part IX); wording and solutions here are our own.
 *
 * Every card is tagged `lesson: 'junior-N'`; packs.js makes one block per lesson.
 * Students write the declarations (collections, arrays, objects, methods).
 */

import {STREAK_GOAL, declares, declaresArray, declaresObject, wrapBare, wrapUtil} from './packHelpers';

export {STREAK_GOAL};

/** main is supplied after the student's method(s); `imports` adds `import java.util.*;`. */
const wrapFns = (mainBody, imports = true) => ({
  wrapPrefix: `${imports ? 'import java.util.*;\n\n' : ''}public class Main {\n`,
  wrapSuffix: `\n    public static void main(String[] args) {\n${mainBody}    }\n}\n`,
});

/** Linked-list cards: Node + build/show helpers are given, student writes a method. */
const LIST_HELPERS = `    static class Node {
        int data;
        Node next;
        Node(int data) { this.data = data; }
    }

    static Node build(int... vals) {
        Node head = null, tail = null;
        for (int v : vals) {
            Node n = new Node(v);
            if (head == null) head = n; else tail.next = n;
            tail = n;
        }
        return head;
    }

    static String show(Node n) {
        StringBuilder sb = new StringBuilder();
        for (; n != null; n = n.next) sb.append(n.data).append(n.next == null ? "" : " -> ");
        return sb.toString();
    }
`;
const wrapList = (mainBody) => ({
  wrapPrefix: `import java.util.*;\n\npublic class Main {\n${LIST_HELPERS}\n`,
  wrapSuffix: `\n    public static void main(String[] args) {\n${mainBody}    }\n}\n`,
});

/** Linked-list cards where the student writes inside main. */
const wrapListMain = (setup) => ({
  wrapPrefix: `import java.util.*;\n\npublic class Main {\n${LIST_HELPERS}\n    public static void main(String[] args) {\n${setup}`,
  wrapSuffix: `\n    }\n}\n`,
});

/** Tree cards: TreeNode is given, student writes a method. */
const TREE_HELPERS = `    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
    }

    static TreeNode t(int v) { return new TreeNode(v); }
    static TreeNode t(int v, TreeNode l, TreeNode r) { return new TreeNode(v, l, r); }
`;
const wrapTree = (mainBody) => ({
  wrapPrefix: `import java.util.*;\n\npublic class Main {\n${TREE_HELPERS}\n`,
  wrapSuffix: `\n    public static void main(String[] args) {\n${mainBody}    }\n}\n`,
});

const defines = (name, sig) => ({
  name: `Defines ${name}`,
  pattern: `\\b${name}\\s*\\(`,
  must: true,
  hint: sig,
});

const uses = (name, pattern, hint) => ({name, pattern, must: true, hint});

export const API_DOCS = {
  'junior-threads': {
    label: 'Threads',
    color: 'red',
    blurb: '`start()` then `join()`. Guard shared state with [[green:synchronized]], a `ReentrantLock` or an `AtomicInteger`; avoid [[red:deadlock]] by always locking in the same order.',
    methods: [
      {name: 'new Thread(() -> …).start()'},
      {name: 'synchronized void inc()'},
      {name: 'AtomicInteger.incrementAndGet()'},
      {name: 'lock.lock(); try { … } finally { lock.unlock(); }'},
      {name: 'ExecutorService pool = Executors.newFixedThreadPool(2);'},
    ],
  },
  'junior-java': {
    label: 'Java',
    color: 'orange',
    blurb: 'Language specifics: [[blue:final]] vs [[green:finally]], `@Override`, `equals` + `hashCode`, generics with bounds, and [[purple:lambdas]] / streams.',
    methods: [
      {name: 'list.sort(Comparator.comparing(String::length))'},
      {name: 'stream().filter(…).map(…).collect(Collectors.toList())'},
      {name: 'static <T extends Comparable<T>> T max(…)'},
      {name: 'Objects.hash(a, b)'},
    ],
  },
  'junior-testing': {
    label: 'Testing',
    color: 'green',
    blurb: 'Compare **expected** vs **actual** with `Objects.equals`; cover [[green:normal]], [[orange:edge]] and [[red:null / illegal]] inputs; assert that bad input **throws**.',
    methods: [
      {name: 'Objects.equals(expected, actual)'},
      {name: 'Arrays.equals(a, b)'},
      {name: 'try { … } catch (IllegalArgumentException e) { … }'},
      {name: 'Integer.MAX_VALUE'},
    ],
  },
  'junior-scale': {
    label: 'Scalability',
    color: 'green',
    blurb: '[[green:Cache]] hot reads, [[purple:shard]] with `Math.floorMod(key.hashCode(), n)`, and push slow work onto a [[orange:queue]].',
    methods: [
      {name: 'new LinkedHashMap<>(16, 0.75f, true)'},
      {name: 'Math.floorMod(key.hashCode(), n)'},
      {name: 'Queue<Job> jobs = new ArrayDeque<>();'},
      {name: 'map.merge(word, 1, Integer::sum)'},
    ],
  },
  'junior-ood': {
    label: 'OOD',
    color: 'blue',
    blurb: '[[blue:Encapsulate]] with `private` fields, share behavior with `extends` / `implements`, and let [[orange:polymorphism]] pick the method at runtime.',
    methods: [
      {name: 'interface Shape { double area(); }'},
      {name: 'abstract class Vehicle { abstract int wheels(); }'},
      {name: 'enum Suit { CLUBS, HEARTS }'},
      {name: '@Override public String toString()'},
    ],
  },
  'junior-math': {
    label: 'Math',
    color: 'purple',
    blurb: 'Primes: try divisors while [[green:i * i <= n]]. Euclid: `gcd(a, b) = gcd(b, a % b)`. Probability: **at least one** = 1 − P(none).',
    methods: [
      {name: 'n % i == 0'},
      {name: 'boolean[] composite = new boolean[n + 1];'},
      {name: 'Math.pow(p, k)'},
      {name: 'a / gcd(a, b) * b'},
    ],
  },
  'junior-hash': {
    label: 'Hash tables',
    color: 'blue',
    blurb: '`HashMap` counts and `HashSet` membership: [[green:O(1) average]] per operation.',
    methods: [
      {name: 'map.getOrDefault(k, 0)'},
      {name: 'map.put(k, v)'},
      {name: 'set.add(x) → false if already there'},
      {name: 'set.contains(x)'},
    ],
  },
  'junior-strings': {
    label: 'Strings & arrays',
    color: 'purple',
    blurb: 'Strings are [[red:immutable]], so build new ones with `StringBuilder`. Use `int[26]` counts for a–z.',
    methods: [
      {name: 'sb.append(x)'},
      {name: 'sb.reverse()'},
      {name: 's.charAt(i)'},
      {name: "counts[c - 'a']++"},
    ],
  },
  'junior-list': {
    label: 'Linked lists',
    color: 'orange',
    blurb: '`Node { int data; Node next; }`. **Walk** with `while (n != null) { …; n = n.next; }`.',
    methods: [
      {name: 'Node runner = head;'},
      {name: 'slow = slow.next; fast = fast.next.next;'},
      {name: 'prev.next = cur.next; // unlink cur'},
    ],
  },
  'junior-stack': {
    label: 'Stacks & queues',
    color: 'green',
    blurb: 'Stack = [[orange:LIFO]] (`push` / `pop` / `peek`). Queue = [[green:FIFO]] (`offer` / `poll` / `peek`). Prefer `ArrayDeque` for both.',
    methods: [
      {name: 'Deque<Integer> stack = new ArrayDeque<>(); stack.push(x); stack.pop();'},
      {name: 'Queue<Integer> q = new LinkedList<>(); q.offer(x); q.poll();'},
      {name: 'isEmpty()'},
    ],
  },
  'junior-tree': {
    label: 'Trees',
    color: 'green',
    blurb: '`TreeNode { int val; TreeNode left, right; }`. Recursion: handle **null** first, then left and right.',
    methods: [
      {name: 'if (node == null) return …;'},
      {name: 'height = 1 + Math.max(h(left), h(right))'},
      {name: 'BFS: Queue<TreeNode> q = new LinkedList<>();'},
    ],
  },
  'junior-graph': {
    label: 'Graphs',
    color: 'blue',
    blurb: 'Adjacency list: `Map<Integer, List<Integer>>`. BFS = a **queue** + a **visited** set.',
    methods: [
      {name: 'graph.computeIfAbsent(a, k -> new ArrayList<>()).add(b)'},
      {name: 'visited.add(n)'},
      {name: 'queue.poll()'},
    ],
  },
  'junior-bits': {
    label: 'Bits',
    color: 'purple',
    blurb: 'Masks: [[blue:get]] `(n & (1<<i)) != 0`, [[green:set]] `n | (1<<i)`, [[red:clear]] `n & ~(1<<i)`.',
    methods: [
      {name: '1 << i'},
      {name: 'n & 1 / n >>> 1'},
      {name: 'Integer.toBinaryString(n)'},
      {name: 'n & (n - 1) → clears lowest 1'},
    ],
  },
  'junior-recursion': {
    label: 'Recursion & DP',
    color: 'orange',
    blurb: '**Base case** first, then the recursive step. [[purple:Memoize]] repeated subproblems.',
    methods: [
      {name: 'if (n <= 1) return n;'},
      {name: 'long[] memo = new long[n + 1];'},
      {name: 'HashMap<Integer, Long> memo'},
    ],
  },
  'junior-sort': {
    label: 'Sorting & searching',
    color: 'red',
    blurb: 'Binary search needs [[green:sorted]] input: `lo`, `hi`, `mid = lo + (hi - lo) / 2`.',
    methods: [
      {name: 'Arrays.sort(arr)'},
      {name: 'int mid = low + (high - low) / 2;'},
      {name: 'merge two sorted runs with two indexes'},
    ],
  },
};

// ------------------------------------------------------------------ Junior 1

const junior1 = [
  {
    id: 'j1-char-count-map',
    api: 'junior-hash',
    lesson: 'ctci-1',
    title: 'Count with HashMap',
    prompt: 'Declare `HashMap<Character, Integer> counts`. Count **every letter** of `word`, then print `counts.get(\'a\')`.',
    starter: ``,
    solution: `HashMap<Character, Integer> counts = new HashMap<>();
for (char c : word.toCharArray()) {
    counts.put(c, counts.getOrDefault(c, 0) + 1);
}
System.out.println(counts.get('a'));
`,
    ...wrapUtil('        String word = "banana";\n'),
    sourceChecks: [declares('HashMap', ['Character', 'Integer'], 'counts')],
    tests: [{name: '3', equals: '3'}],
  },
  {
    id: 'j1-first-repeat',
    api: 'junior-hash',
    lesson: 'ctci-1',
    title: 'First repeated char',
    prompt: 'Declare `HashSet<Character> seen`. Walk `word` left to right and print the **first character that was already seen**.',
    starter: ``,
    solution: `HashSet<Character> seen = new HashSet<>();
for (char c : word.toCharArray()) {
    if (!seen.add(c)) {
        System.out.println(c);
        break;
    }
}
`,
    ...wrapUtil('        String word = "programming";\n'),
    sourceChecks: [declares('HashSet', ['Character'], 'seen')],
    tests: [{name: 'r', equals: 'r'}],
  },
  {
    id: 'j1-letter-array',
    api: 'junior-strings',
    lesson: 'ctci-1',
    title: 'int[26] letter counts',
    prompt: "Declare `int[] counts = new int[26];`. Count the letters of `word` with `counts[c - 'a']++`, then print the count for `'l'`.",
    starter: ``,
    solution: `int[] counts = new int[26];
for (char c : word.toCharArray()) {
    counts[c - 'a']++;
}
System.out.println(counts['l' - 'a']);
`,
    ...wrapBare('        String word = "hello";\n'),
    sourceChecks: [
      declaresArray('int', 'counts', 'int[] counts = new int[26];'),
      uses('Indexes by letter', "-\\s*'a'", "counts[c - 'a']++"),
    ],
    tests: [{name: '2', equals: '2'}],
  },
  {
    id: 'j1-sb-reverse',
    api: 'junior-strings',
    lesson: 'ctci-1',
    title: 'Reverse with StringBuilder',
    prompt: 'Declare `StringBuilder sb = new StringBuilder();`. Append the characters of `word` from **last to first** (a loop, [[red:not `reverse()`]]), then print `sb`.',
    starter: ``,
    solution: `StringBuilder sb = new StringBuilder();
for (int i = word.length() - 1; i >= 0; i--) {
    sb.append(word.charAt(i));
}
System.out.println(sb);
`,
    ...wrapBare('        String word = "stack";\n'),
    sourceChecks: [
      declaresObject('StringBuilder', 'sb'),
      {name: 'No reverse()', pattern: '\\.reverse\\s*\\(', must: false, hint: 'write the loop yourself'},
    ],
    tests: [{name: 'kcats', equals: 'kcats'}],
  },
  {
    id: 'j1-grid',
    api: 'junior-strings',
    lesson: 'ctci-1',
    title: '2D array + transpose',
    prompt: 'Declare `int[][] grid = {{1, 2, 3}, {4, 5, 6}};`. Print the **column sums** on one line separated by spaces.',
    starter: ``,
    solution: `int[][] grid = {{1, 2, 3}, {4, 5, 6}};
StringBuilder out = new StringBuilder();
for (int c = 0; c < grid[0].length; c++) {
    int sum = 0;
    for (int r = 0; r < grid.length; r++) sum += grid[r][c];
    out.append(c == 0 ? "" : " ").append(sum);
}
System.out.println(out);
`,
    ...wrapBare(''),
    sourceChecks: [
      {name: 'Declares grid', pattern: '\\bint\\s*\\[\\s*\\]\\s*\\[\\s*\\]\\s*grid\\s*=', must: true, hint: 'int[][] grid = {{1, 2, 3}, {4, 5, 6}};'},
    ],
    tests: [{name: '5 7 9', equals: '5 7 9'}],
  },
  {
    id: 'j1-is-unique',
    api: 'junior-hash',
    lesson: 'ctci-1',
    title: 'isUnique method',
    prompt: 'Write `static boolean isUnique(String s)` using a `HashSet<Character>`. `main` prints it for "java" and "code".',
    starter: ``,
    solution: `static boolean isUnique(String s) {
    HashSet<Character> seen = new HashSet<>();
    for (char c : s.toCharArray()) {
        if (!seen.add(c)) return false;
    }
    return true;
}
`,
    ...wrapFns('        System.out.println(isUnique("java"));\n        System.out.println(isUnique("code"));\n'),
    sourceChecks: [defines('isUnique', 'static boolean isUnique(String s)'), uses('Uses HashSet', 'HashSet', 'HashSet<Character> seen = new HashSet<>();')],
    tests: [{name: 'false / true', equals: 'false\ntrue'}],
  },
  {
    id: 'j1-is-rotation',
    api: 'junior-strings',
    lesson: 'ctci-1',
    title: 'String rotation (CtCI 1.9)',
    prompt: 'Write `static boolean isRotation(String a, String b)`: true if b is a rotated by some amount ("waterbottle" → "erbottlewat"). Trick: [[purple:b must be inside `a + a`]]. `main` prints two cases.',
    starter: ``,
    solution: `static boolean isRotation(String a, String b) {
    return a.length() == b.length() && (a + a).contains(b);
}
`,
    ...wrapFns('        System.out.println(isRotation("waterbottle", "erbottlewat"));\n        System.out.println(isRotation("abcd", "acbd"));\n', false),
    sourceChecks: [defines('isRotation', 'static boolean isRotation(String a, String b)'), uses('Uses contains', '\\.contains\\s*\\(', '(a + a).contains(b)')],
    tests: [{name: 'true / false', equals: 'true\nfalse'}],
  },
];


// ------------------------------------------------------------------ Junior 2

const junior2 = [
  {
    id: 'j2-push-front',
    api: 'junior-list',
    lesson: 'ctci-2',
    title: 'Insert at the front',
    prompt: 'The list `rest` holds 1 -> 2. Declare `Node head = new Node(0);`, **point it at `rest`**, and print `show(head)`.',
    starter: ``,
    solution: `Node head = new Node(0);
head.next = rest;
System.out.println(show(head));
`,
    ...wrapListMain('        Node rest = build(1, 2);\n'),
    sourceChecks: [declaresObject('Node', 'head'), uses('Links to rest', 'head\\.next\\s*=\\s*rest', 'head.next = rest;')],
    tests: [{name: '0 -> 1 -> 2', equals: '0 -> 1 -> 2'}],
  },
  {
    id: 'j2-length',
    api: 'junior-list',
    lesson: 'ctci-2',
    title: 'length(head)',
    prompt: 'Write `static int length(Node head)` that walks the list with a `while` loop and counts the nodes. `main` prints the length of 4 -> 8 -> 15 -> 16 and of an empty list.',
    starter: ``,
    solution: `static int length(Node head) {
    int count = 0;
    Node n = head;
    while (n != null) {
        count++;
        n = n.next;
    }
    return count;
}
`,
    ...wrapList('        System.out.println(length(build(4, 8, 15, 16)));\n        System.out.println(length(null));\n'),
    sourceChecks: [defines('length', 'static int length(Node head)'), uses('Uses while', '\\bwhile\\s*\\(', 'while (n != null)')],
    tests: [{name: '4 / 0', equals: '4\n0'}],
  },
  {
    id: 'j2-middle',
    api: 'junior-list',
    lesson: 'ctci-2',
    title: 'Middle with runners',
    prompt: 'Write `static int middle(Node head)` using [[green:slow]] / [[orange:fast]] pointers (fast moves 2). For an odd-length list return the exact middle. `main` prints middle of 1..5 and of 10 -> 20 -> 30.',
    starter: ``,
    solution: `static int middle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow.data;
}
`,
    ...wrapList('        System.out.println(middle(build(1, 2, 3, 4, 5)));\n        System.out.println(middle(build(10, 20, 30)));\n'),
    sourceChecks: [defines('middle', 'static int middle(Node head)'), uses('Fast moves 2', 'next\\.next', 'fast = fast.next.next;')],
    tests: [{name: '3 / 20', equals: '3\n20'}],
  },
  {
    id: 'j2-reverse',
    api: 'junior-list',
    lesson: 'ctci-2',
    title: 'Reverse a list',
    prompt: 'Write `static Node reverse(Node head)` that reverses the list in place with **three pointers** (prev, cur, next) and returns the new head.',
    starter: ``,
    solution: `static Node reverse(Node head) {
    Node prev = null;
    Node cur = head;
    while (cur != null) {
        Node next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}
`,
    ...wrapList('        System.out.println(show(reverse(build(1, 2, 3, 4, 5))));\n'),
    sourceChecks: [defines('reverse', 'static Node reverse(Node head)')],
    tests: [{name: '5 -> 4 -> 3 -> 2 -> 1', equals: '5 -> 4 -> 3 -> 2 -> 1'}],
  },
  {
    id: 'j2-remove-all',
    api: 'junior-list',
    lesson: 'ctci-2',
    title: 'Remove every match',
    prompt: 'Write `static Node removeAll(Node head, int val)` that unlinks every node holding `val` ([[red:the head too!]]) and returns the new head. Tip: start from a [[purple:dummy node]] in front of head.',
    starter: ``,
    solution: `static Node removeAll(Node head, int val) {
    Node dummy = new Node(0);
    dummy.next = head;
    Node prev = dummy;
    while (prev.next != null) {
        if (prev.next.data == val) prev.next = prev.next.next;
        else prev = prev.next;
    }
    return dummy.next;
}
`,
    ...wrapList('        System.out.println(show(removeAll(build(7, 7, 3, 7, 9), 7)));\n'),
    sourceChecks: [defines('removeAll', 'static Node removeAll(Node head, int val)')],
    tests: [{name: '3 -> 9', equals: '3 -> 9'}],
  },
  {
    id: 'j2-palindrome',
    api: 'junior-list',
    lesson: 'ctci-2',
    title: 'Palindrome list (CtCI 2.6)',
    prompt: 'Write `static boolean isPalindrome(Node head)`. Push the values onto a stack (`Deque<Integer> stack = new ArrayDeque<>();`), then walk the list again and compare each value with `stack.pop()`.',
    starter: ``,
    solution: `static boolean isPalindrome(Node head) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (Node n = head; n != null; n = n.next) stack.push(n.data);
    for (Node n = head; n != null; n = n.next) {
        if (n.data != stack.pop()) return false;
    }
    return true;
}
`,
    ...wrapList('        System.out.println(isPalindrome(build(1, 2, 3, 2, 1)));\n        System.out.println(isPalindrome(build(1, 2, 2, 3)));\n'),
    sourceChecks: [defines('isPalindrome', 'static boolean isPalindrome(Node head)'), uses('Uses a stack', '\\.push\\s*\\(', 'stack.push(n.data);')],
    tests: [{name: 'true / false', equals: 'true\nfalse'}],
  },
  {
    id: 'j2-partition',
    api: 'junior-list',
    lesson: 'ctci-2',
    title: 'Partition (CtCI 2.4)',
    prompt: 'Write `static Node partition(Node head, int x)`: all nodes [[green:< x]] come first, then [[blue:the rest]], each part **keeping its original order**. Build two lists (before / after) and join them.',
    starter: ``,
    solution: `static Node partition(Node head, int x) {
    Node beforeHead = new Node(0), before = beforeHead;
    Node afterHead = new Node(0), after = afterHead;
    for (Node n = head; n != null; n = n.next) {
        if (n.data < x) { before.next = n; before = n; }
        else { after.next = n; after = n; }
    }
    after.next = null;
    before.next = afterHead.next;
    return beforeHead.next;
}
`,
    ...wrapList('        System.out.println(show(partition(build(3, 5, 8, 5, 10, 2, 1), 5)));\n'),
    sourceChecks: [defines('partition', 'static Node partition(Node head, int x)')],
    tests: [{name: 'stable partition', equals: '3 -> 2 -> 1 -> 5 -> 8 -> 5 -> 10'}],
  },
];

// ------------------------------------------------------------------ Junior 3

const junior3 = [
  {
    id: 'j3-stack-basics',
    api: 'junior-stack',
    lesson: 'ctci-3',
    title: 'Declare a stack',
    prompt: 'Declare `Deque<Integer> stack = new ArrayDeque<>();`. Push 1, 2, 3, then print `stack.pop()` and then `stack.peek()` ([[orange:LIFO]]).',
    starter: ``,
    solution: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(1);
stack.push(2);
stack.push(3);
System.out.println(stack.pop());
System.out.println(stack.peek());
`,
    ...wrapUtil(''),
    sourceChecks: [{name: 'Declares stack', pattern: '\\b(?:Deque|ArrayDeque)\\s*<\\s*Integer\\s*>\\s+stack\\s*=\\s*new\\s+ArrayDeque\\s*<', must: true, hint: 'Deque<Integer> stack = new ArrayDeque<>();'}, uses('Uses push', '\\.push\\s*\\(', 'stack.push(1);')],
    tests: [{name: '3 then 2', equals: '3\n2'}],
  },
  {
    id: 'j3-queue-basics',
    api: 'junior-stack',
    lesson: 'ctci-3',
    title: 'Declare a queue',
    prompt: 'Declare `Queue<String> queue = new LinkedList<>();`. Offer "a", "b", "c", then print `queue.poll()` twice ([[green:FIFO]]).',
    starter: ``,
    solution: `Queue<String> queue = new LinkedList<>();
queue.offer("a");
queue.offer("b");
queue.offer("c");
System.out.println(queue.poll());
System.out.println(queue.poll());
`,
    ...wrapUtil(''),
    sourceChecks: [
      {name: 'Declares queue', pattern: '\\b(?:Queue|LinkedList|Deque|ArrayDeque)\\s*<\\s*String\\s*>\\s+queue\\s*=\\s*new\\s+(?:LinkedList|ArrayDeque)\\s*<', must: true, hint: 'Queue<String> queue = new LinkedList<>();'},
      uses('Uses poll', '\\.poll\\s*\\(', 'queue.poll()'),
    ],
    tests: [{name: 'a then b', equals: 'a\nb'}],
  },
  {
    id: 'j3-reverse-string',
    api: 'junior-stack',
    lesson: 'ctci-3',
    title: 'Reverse with a stack',
    prompt: 'Write `static String reverse(String s)`: push every char onto a `Deque<Character>`, then pop them all into a `StringBuilder`.',
    starter: ``,
    solution: `static String reverse(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) stack.push(c);
    StringBuilder sb = new StringBuilder();
    while (!stack.isEmpty()) sb.append(stack.pop());
    return sb.toString();
}
`,
    ...wrapFns('        System.out.println(reverse("queue"));\n'),
    sourceChecks: [defines('reverse', 'static String reverse(String s)'), uses('Uses a stack', '\\.push\\s*\\(', 'stack.push(c);')],
    tests: [{name: 'eueuq', equals: 'eueuq'}],
  },
  {
    id: 'j3-balanced',
    api: 'junior-stack',
    lesson: 'ctci-3',
    title: 'Balanced parentheses',
    prompt: 'Write `static boolean balanced(String s)` for strings made only of `(` and `)`, using a stack. `main` prints two cases.',
    starter: ``,
    solution: `static boolean balanced(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(c);
        else {
            if (stack.isEmpty()) return false;
            stack.pop();
        }
    }
    return stack.isEmpty();
}
`,
    ...wrapFns('        System.out.println(balanced("(()())"));\n        System.out.println(balanced("())("));\n'),
    sourceChecks: [defines('balanced', 'static boolean balanced(String s)')],
    tests: [{name: 'true / false', equals: 'true\nfalse'}],
  },
  {
    id: 'j3-min-stack',
    api: 'junior-stack',
    lesson: 'ctci-3',
    title: 'MinStack class',
    prompt: 'Write `static class MinStack` with `push(int)`, `pop()` and `min()`, all [[green:O(1)]], using two `Deque<Integer>` fields (values and mins).',
    starter: ``,
    solution: `static class MinStack {
    Deque<Integer> values = new ArrayDeque<>();
    Deque<Integer> mins = new ArrayDeque<>();

    void push(int x) {
        values.push(x);
        if (mins.isEmpty() || x <= mins.peek()) mins.push(x);
    }

    int pop() {
        int x = values.pop();
        if (x == mins.peek()) mins.pop();
        return x;
    }

    int min() {
        return mins.peek();
    }
}
`,
    ...wrapFns('        MinStack s = new MinStack();\n        s.push(4); s.push(1); s.push(6);\n        System.out.println(s.min());\n        s.pop(); s.pop();\n        System.out.println(s.min());\n'),
    sourceChecks: [uses('Defines MinStack', 'class\\s+MinStack', 'static class MinStack { … }')],
    tests: [{name: '1 then 4', equals: '1\n4'}],
  },
  {
    id: 'j3-queue-two-stacks',
    api: 'junior-stack',
    lesson: 'ctci-3',
    title: 'Queue from two stacks',
    prompt: 'Write `static class MyQueue` with `add(int)` and `remove()` using two stacks (newest, oldest). Pour newest → oldest **only when oldest is empty**.',
    starter: ``,
    solution: `static class MyQueue {
    Deque<Integer> newest = new ArrayDeque<>();
    Deque<Integer> oldest = new ArrayDeque<>();

    void add(int x) {
        newest.push(x);
    }

    int remove() {
        if (oldest.isEmpty()) {
            while (!newest.isEmpty()) oldest.push(newest.pop());
        }
        return oldest.pop();
    }
}
`,
    ...wrapFns('        MyQueue q = new MyQueue();\n        q.add(10); q.add(20);\n        System.out.println(q.remove());\n        q.add(30);\n        System.out.println(q.remove());\n        System.out.println(q.remove());\n'),
    sourceChecks: [uses('Defines MyQueue', 'class\\s+MyQueue', 'static class MyQueue { … }')],
    tests: [{name: '10 20 30', equals: '10\n20\n30'}],
  },
];

// ------------------------------------------------------------------ Junior 4

const SAMPLE_TREE = '        TreeNode root = t(8, t(3, t(1), t(6)), t(10, null, t(14)));\n';

const junior4 = [
  {
    id: 'j4-count-nodes',
    api: 'junior-tree',
    lesson: 'ctci-4',
    title: 'Count nodes',
    prompt: 'Write `static int count(TreeNode n)` recursively: **0 for null**, otherwise 1 + count(left) + count(right).',
    starter: ``,
    solution: `static int count(TreeNode n) {
    if (n == null) return 0;
    return 1 + count(n.left) + count(n.right);
}
`,
    ...wrapTree(`${SAMPLE_TREE}        System.out.println(count(root));\n`),
    sourceChecks: [defines('count', 'static int count(TreeNode n)')],
    tests: [{name: '6', equals: '6'}],
  },
  {
    id: 'j4-height',
    api: 'junior-tree',
    lesson: 'ctci-4',
    title: 'Height',
    prompt: 'Write `static int height(TreeNode n)`: 0 for null, otherwise 1 + the larger child height.',
    starter: ``,
    solution: `static int height(TreeNode n) {
    if (n == null) return 0;
    return 1 + Math.max(height(n.left), height(n.right));
}
`,
    ...wrapTree(`${SAMPLE_TREE}        System.out.println(height(root));\n`),
    sourceChecks: [defines('height', 'static int height(TreeNode n)'), uses('Uses Math.max', 'Math\\.max', 'Math.max(height(n.left), height(n.right))')],
    tests: [{name: '3', equals: '3'}],
  },
  {
    id: 'j4-inorder',
    api: 'junior-tree',
    lesson: 'ctci-4',
    title: 'In-order into a list',
    prompt: 'Write `static void inOrder(TreeNode n, List<Integer> out)` ([[blue:left]], [[orange:node]], [[blue:right]]). `main` declares the list and prints it.',
    starter: ``,
    solution: `static void inOrder(TreeNode n, List<Integer> out) {
    if (n == null) return;
    inOrder(n.left, out);
    out.add(n.val);
    inOrder(n.right, out);
}
`,
    ...wrapTree(`${SAMPLE_TREE}        List<Integer> out = new ArrayList<>();\n        inOrder(root, out);\n        System.out.println(out);\n`),
    sourceChecks: [defines('inOrder', 'static void inOrder(TreeNode n, List<Integer> out)')],
    tests: [{name: 'sorted', equals: '[1, 3, 6, 8, 10, 14]'}],
  },
  {
    id: 'j4-preorder',
    api: 'junior-tree',
    lesson: 'ctci-4',
    title: 'Pre-order',
    prompt: 'Write `static void preOrder(TreeNode n, List<Integer> out)` ([[orange:node]], [[blue:left]], [[blue:right]]).',
    starter: ``,
    solution: `static void preOrder(TreeNode n, List<Integer> out) {
    if (n == null) return;
    out.add(n.val);
    preOrder(n.left, out);
    preOrder(n.right, out);
}
`,
    ...wrapTree(`${SAMPLE_TREE}        List<Integer> out = new ArrayList<>();\n        preOrder(root, out);\n        System.out.println(out);\n`),
    sourceChecks: [defines('preOrder', 'static void preOrder(TreeNode n, List<Integer> out)')],
    tests: [{name: 'root first', equals: '[8, 3, 1, 6, 10, 14]'}],
  },
  {
    id: 'j4-bst-contains',
    api: 'junior-tree',
    lesson: 'ctci-4',
    title: 'Search a BST',
    prompt: 'Write `static boolean contains(TreeNode n, int x)` that uses the BST order: go **left if x is smaller, right if larger**. [[red:No full traversal.]]',
    starter: ``,
    solution: `static boolean contains(TreeNode n, int x) {
    while (n != null) {
        if (x == n.val) return true;
        n = x < n.val ? n.left : n.right;
    }
    return false;
}
`,
    ...wrapTree(`${SAMPLE_TREE}        System.out.println(contains(root, 6));\n        System.out.println(contains(root, 7));\n`),
    sourceChecks: [defines('contains', 'static boolean contains(TreeNode n, int x)')],
    tests: [{name: 'true / false', equals: 'true\nfalse'}],
  },
  {
    id: 'j4-heap',
    api: 'junior-tree',
    lesson: 'ctci-4',
    title: 'Min-heap with PriorityQueue',
    prompt: 'Declare `PriorityQueue<Integer> heap = new PriorityQueue<>();`. Add 7, 2, 9, 4, then print `heap.poll()` twice.',
    starter: ``,
    solution: `PriorityQueue<Integer> heap = new PriorityQueue<>();
heap.add(7);
heap.add(2);
heap.add(9);
heap.add(4);
System.out.println(heap.poll());
System.out.println(heap.poll());
`,
    ...wrapUtil(''),
    sourceChecks: [declares('PriorityQueue', ['Integer'], 'heap')],
    tests: [{name: '2 then 4', equals: '2\n4'}],
  },
  {
    id: 'j4-graph-bfs',
    api: 'junior-graph',
    lesson: 'ctci-4',
    title: 'BFS order',
    prompt: 'Write `static List<Integer> bfs(Map<Integer, List<Integer>> g, int start)` that returns nodes in BFS order. Use a [[green:`Queue<Integer>`]] and a [[blue:`Set<Integer> visited`]].',
    starter: ``,
    solution: `static List<Integer> bfs(Map<Integer, List<Integer>> g, int start) {
    List<Integer> order = new ArrayList<>();
    Queue<Integer> queue = new LinkedList<>();
    Set<Integer> visited = new HashSet<>();
    queue.offer(start);
    visited.add(start);
    while (!queue.isEmpty()) {
        int n = queue.poll();
        order.add(n);
        for (int next : g.getOrDefault(n, List.of())) {
            if (visited.add(next)) queue.offer(next);
        }
    }
    return order;
}
`,
    ...wrapFns(`        Map<Integer, List<Integer>> g = new HashMap<>();
        g.put(0, List.of(1, 4, 5));
        g.put(1, List.of(0, 3));
        g.put(3, List.of(1, 2));
        g.put(5, List.of(0, 2));
        g.put(2, List.of(3, 5));
        g.put(4, List.of(0));
        System.out.println(bfs(g, 0));
`),
    sourceChecks: [defines('bfs', 'static List<Integer> bfs(Map<Integer, List<Integer>> g, int start)'), uses('Uses a queue', '\\.poll\\s*\\(', 'queue.poll()')],
    tests: [{name: 'level order', equals: '[0, 1, 4, 5, 3, 2]'}],
  },
  {
    id: 'j4-graph-build',
    api: 'junior-graph',
    lesson: 'ctci-4',
    title: 'Build an adjacency list',
    prompt: 'Declare `Map<Integer, List<Integer>> graph = new HashMap<>();`. For each pair in `edges` add a directed edge with `computeIfAbsent`, then print `graph.get(2)`.',
    starter: ``,
    solution: `Map<Integer, List<Integer>> graph = new HashMap<>();
for (int[] e : edges) {
    graph.computeIfAbsent(e[0], k -> new ArrayList<>()).add(e[1]);
}
System.out.println(graph.get(2));
`,
    ...wrapUtil('        int[][] edges = {{0, 1}, {1, 2}, {2, 0}, {2, 3}, {3, 2}};\n'),
    sourceChecks: [
      {name: 'Declares graph', pattern: '\\b(?:Map|HashMap)\\s*<\\s*Integer\\s*,\\s*List\\s*<\\s*Integer\\s*>\\s*>\\s+graph\\s*=\\s*new\\s+HashMap\\s*<', must: true, hint: 'Map<Integer, List<Integer>> graph = new HashMap<>();'},
      uses('Uses computeIfAbsent', 'computeIfAbsent', 'graph.computeIfAbsent(a, k -> new ArrayList<>()).add(b);'),
    ],
    tests: [{name: '[0, 3]', equals: '[0, 3]'}],
  },
];

// ------------------------------------------------------------------ Junior 5

const junior5 = [
  {
    id: 'j5-binary-string',
    api: 'junior-bits',
    lesson: 'ctci-5',
    title: 'Binary literal',
    prompt: 'Declare `int mask = 0b1011;` (a binary literal). Print it in decimal, then print `Integer.toBinaryString(mask << 2)`.',
    starter: ``,
    solution: `int mask = 0b1011;
System.out.println(mask);
System.out.println(Integer.toBinaryString(mask << 2));
`,
    ...wrapBare(''),
    sourceChecks: [uses('Declares mask with 0b', '\\bint\\s+mask\\s*=\\s*0b1011', 'int mask = 0b1011;')],
    tests: [{name: '11 / 101100', equals: '11\n101100'}],
  },
  {
    id: 'j5-get-bit',
    api: 'junior-bits',
    lesson: 'ctci-5',
    title: 'getBit',
    prompt: 'Write `static boolean getBit(int n, int i)` with a mask [[purple:`1 << i`]]. `main` prints bit 0 and bit 1 of 5.',
    starter: ``,
    solution: `static boolean getBit(int n, int i) {
    return (n & (1 << i)) != 0;
}
`,
    ...wrapFns('        System.out.println(getBit(5, 0));\n        System.out.println(getBit(5, 1));\n', false),
    sourceChecks: [defines('getBit', 'static boolean getBit(int n, int i)'), uses('Uses 1 << i', '1\\s*<<\\s*i', '1 << i')],
    tests: [{name: 'true / false', equals: 'true\nfalse'}],
  },
  {
    id: 'j5-set-clear',
    api: 'junior-bits',
    lesson: 'ctci-5',
    title: 'setBit and clearBit',
    prompt: 'Write `static int setBit(int n, int i)` and `static int clearBit(int n, int i)`. `main` prints setBit(8, 0) and clearBit(15, 3).',
    starter: ``,
    solution: `static int setBit(int n, int i) {
    return n | (1 << i);
}

static int clearBit(int n, int i) {
    return n & ~(1 << i);
}
`,
    ...wrapFns('        System.out.println(setBit(8, 0));\n        System.out.println(clearBit(15, 3));\n', false),
    sourceChecks: [defines('setBit', 'static int setBit(int n, int i)'), defines('clearBit', 'static int clearBit(int n, int i)'), uses('Uses ~', '~', 'n & ~(1 << i)')],
    tests: [{name: '9 / 7', equals: '9\n7'}],
  },
  {
    id: 'j5-count-ones',
    api: 'junior-bits',
    lesson: 'ctci-5',
    title: 'Count 1 bits',
    prompt: 'Write `static int countOnes(int n)` without `Integer.bitCount`: loop while n != 0, add `n & 1`, then `n >>>= 1` ([[orange:logical shift]] so negatives finish).',
    starter: ``,
    solution: `static int countOnes(int n) {
    int count = 0;
    while (n != 0) {
        count += n & 1;
        n >>>= 1;
    }
    return count;
}
`,
    ...wrapFns('        System.out.println(countOnes(0b101101));\n        System.out.println(countOnes(-1));\n', false),
    sourceChecks: [
      defines('countOnes', 'static int countOnes(int n)'),
      {name: 'No bitCount', pattern: 'bitCount', must: false, hint: 'count yourself'},
    ],
    tests: [{name: '4 / 32', equals: '4\n32'}],
  },
  {
    id: 'j5-power-two',
    api: 'junior-bits',
    lesson: 'ctci-5',
    title: 'Power of two',
    prompt: 'Write `static boolean isPowerOfTwo(int n)` with the `n & (n - 1)` trick. `main` prints 32, 12 and 0.',
    starter: ``,
    solution: `static boolean isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}
`,
    ...wrapFns('        System.out.println(isPowerOfTwo(32));\n        System.out.println(isPowerOfTwo(12));\n        System.out.println(isPowerOfTwo(0));\n', false),
    sourceChecks: [defines('isPowerOfTwo', 'static boolean isPowerOfTwo(int n)'), uses('Uses n & (n - 1)', 'n\\s*&\\s*\\(\\s*n\\s*-\\s*1\\s*\\)', '(n & (n - 1)) == 0')],
    tests: [{name: 'true / false / false', equals: 'true\nfalse\nfalse'}],
  },
  {
    id: 'j5-xor-single',
    api: 'junior-bits',
    lesson: 'ctci-5',
    title: 'The lonely number (XOR)',
    prompt: 'Every value in `nums` appears twice except one. Declare `int result = 0;` and XOR every value into it ([[purple:x ^ x = 0]]), then print `result`.',
    starter: ``,
    solution: `int result = 0;
for (int x : nums) {
    result ^= x;
}
System.out.println(result);
`,
    ...wrapBare('        int[] nums = {4, 9, 2, 4, 2};\n'),
    sourceChecks: [uses('Declares result', '\\bint\\s+result\\s*=\\s*0', 'int result = 0;'), uses('Uses XOR', '\\^', 'result ^= x;')],
    tests: [{name: '9', equals: '9'}],
  },
  {
    id: 'j5-flips',
    api: 'junior-bits',
    lesson: 'ctci-5',
    title: 'Bits to flip (CtCI 5.6)',
    prompt: 'Write `static int bitsToFlip(int a, int b)`: count the 1s in `a ^ b` using `c = c & (c - 1)`.',
    starter: ``,
    solution: `static int bitsToFlip(int a, int b) {
    int count = 0;
    for (int c = a ^ b; c != 0; c = c & (c - 1)) count++;
    return count;
}
`,
    ...wrapFns('        System.out.println(bitsToFlip(10, 5));\n', false),
    sourceChecks: [defines('bitsToFlip', 'static int bitsToFlip(int a, int b)'), uses('Uses XOR', '\\^', 'a ^ b')],
    tests: [{name: '4', equals: '4'}],
  },
];

// ------------------------------------------------------------------ Junior 6

const junior6 = [
  {
    id: 'j6-factorial',
    api: 'junior-recursion',
    lesson: 'ctci-8',
    title: 'Factorial',
    prompt: 'Write `static long factorial(int n)` recursively ([[green:base case]]: n <= 1 returns 1).',
    starter: ``,
    solution: `static long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
`,
    ...wrapFns('        System.out.println(factorial(5));\n        System.out.println(factorial(20));\n', false),
    sourceChecks: [defines('factorial', 'static long factorial(int n)'), uses('Recursive call', 'factorial\\s*\\(\\s*n\\s*-\\s*1\\s*\\)', 'factorial(n - 1)')],
    tests: [{name: '120 / 20!', equals: '120\n2432902008176640000'}],
  },
  {
    id: 'j6-fib-memo',
    api: 'junior-recursion',
    lesson: 'ctci-8',
    title: 'Fibonacci with a memo array',
    prompt: 'Write `static long fib(int n, long[] memo)` ([[purple:top-down]]). `main` declares the memo array — you write the method; fib(0) = 0, fib(1) = 1.',
    starter: ``,
    solution: `static long fib(int n, long[] memo) {
    if (n <= 1) return n;
    if (memo[n] == 0) memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
    return memo[n];
}
`,
    ...wrapFns('        long[] memo = new long[91];\n        System.out.println(fib(10, memo));\n        System.out.println(fib(90, memo));\n', false),
    sourceChecks: [defines('fib', 'static long fib(int n, long[] memo)'), uses('Reads memo', 'memo\\s*\\[\\s*n\\s*\\]', 'memo[n]')],
    tests: [{name: '55 / fib(90)', equals: '55\n2880067194370816120'}],
  },
  {
    id: 'j6-fib-table',
    api: 'junior-recursion',
    lesson: 'ctci-8',
    title: 'Fibonacci bottom-up',
    prompt: 'Declare `long[] dp = new long[n + 1];`, set dp[1] = 1, fill it with a loop ([[purple:bottom-up]]) (dp[i] = dp[i-1] + dp[i-2]) and print `dp[n]`.',
    starter: ``,
    solution: `long[] dp = new long[n + 1];
dp[1] = 1;
for (int i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
}
System.out.println(dp[n]);
`,
    ...wrapBare('        int n = 50;\n'),
    sourceChecks: [declaresArray('long', 'dp', 'long[] dp = new long[n + 1];'), uses('Uses a loop', '\\bfor\\s*\\(', 'for (int i = 2; i <= n; i++)')],
    tests: [{name: 'fib(50)', equals: '12586269025'}],
  },
  {
    id: 'j6-triple-step',
    api: 'junior-recursion',
    lesson: 'ctci-8',
    title: 'Triple step (CtCI 8.1)',
    prompt: 'Write `static long ways(int n)` bottom-up: ways(0) = 1, and ways(n) adds the three previous values (treat negative steps as 0).',
    starter: ``,
    solution: `static long ways(int n) {
    long[] w = new long[n + 1];
    w[0] = 1;
    for (int i = 1; i <= n; i++) {
        w[i] = w[i - 1] + (i >= 2 ? w[i - 2] : 0) + (i >= 3 ? w[i - 3] : 0);
    }
    return w[n];
}
`,
    ...wrapFns('        System.out.println(ways(4));\n        System.out.println(ways(10));\n', false),
    sourceChecks: [defines('ways', 'static long ways(int n)')],
    tests: [{name: '7 / 274', equals: '7\n274'}],
  },
  {
    id: 'j6-sum-digits',
    api: 'junior-recursion',
    lesson: 'ctci-8',
    title: 'Sum of digits',
    prompt: 'Write `static int digitSum(int n)` recursively: the **last digit** (n % 10) plus digitSum(n / 10); [[green:base case]] n == 0.',
    starter: ``,
    solution: `static int digitSum(int n) {
    if (n == 0) return 0;
    return n % 10 + digitSum(n / 10);
}
`,
    ...wrapFns('        System.out.println(digitSum(4096));\n', false),
    sourceChecks: [defines('digitSum', 'static int digitSum(int n)'), uses('Recursive call', 'digitSum\\s*\\(\\s*n\\s*/\\s*10\\s*\\)', 'digitSum(n / 10)')],
    tests: [{name: '19', equals: '19'}],
  },
  {
    id: 'j6-grid-paths',
    api: 'junior-recursion',
    lesson: 'ctci-8',
    title: 'Grid paths table',
    prompt: 'Declare `int[][] paths = new int[rows][cols];`. Fill row 0 and column 0 with 1, then **paths[r][c] = above + left**. Print the bottom-right cell.',
    starter: ``,
    solution: `int[][] paths = new int[rows][cols];
for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
        if (r == 0 || c == 0) paths[r][c] = 1;
        else paths[r][c] = paths[r - 1][c] + paths[r][c - 1];
    }
}
System.out.println(paths[rows - 1][cols - 1]);
`,
    ...wrapBare('        int rows = 3, cols = 4;\n'),
    sourceChecks: [{name: 'Declares paths', pattern: '\\bint\\s*\\[\\s*\\]\\s*\\[\\s*\\]\\s*paths\\s*=', must: true, hint: 'int[][] paths = new int[rows][cols];'}],
    tests: [{name: '10', equals: '10'}],
  },
  {
    id: 'j6-power-set-count',
    api: 'junior-recursion',
    lesson: 'ctci-8',
    title: 'Subsets with recursion',
    prompt: 'Write `static void subsets(String s, int i, String cur, List<String> out)`: at each index either [[blue:skip]] or [[orange:take]] s.charAt(i); at i == s.length() add cur. main prints the list.',
    starter: ``,
    solution: `static void subsets(String s, int i, String cur, List<String> out) {
    if (i == s.length()) {
        out.add(cur);
        return;
    }
    subsets(s, i + 1, cur, out);
    subsets(s, i + 1, cur + s.charAt(i), out);
}
`,
    ...wrapFns('        List<String> out = new ArrayList<>();\n        subsets("ab", 0, "", out);\n        System.out.println(out);\n'),
    sourceChecks: [defines('subsets', 'static void subsets(String s, int i, String cur, List<String> out)')],
    tests: [{name: 'skip first, then take', equals: '[, b, a, ab]'}],
  },
];

// ------------------------------------------------------------------ Junior 7

const junior7 = [
  {
    id: 'j7-arrays-sort',
    api: 'junior-sort',
    lesson: 'ctci-10',
    title: 'Sort, then scan',
    prompt: 'Declare `int[] nums = {9, 4, 7, 4, 1};`, sort it with `Arrays.sort`, then print `Arrays.toString(nums)`.',
    starter: ``,
    solution: `int[] nums = {9, 4, 7, 4, 1};
Arrays.sort(nums);
System.out.println(Arrays.toString(nums));
`,
    ...wrapUtil(''),
    sourceChecks: [declaresArray('int', 'nums', 'int[] nums = {9, 4, 7, 4, 1};'), uses('Uses Arrays.sort', 'Arrays\\.sort', 'Arrays.sort(nums);')],
    tests: [{name: 'sorted', equals: '[1, 4, 4, 7, 9]'}],
  },
  {
    id: 'j7-binary-search',
    api: 'junior-sort',
    lesson: 'ctci-10',
    title: 'Binary search',
    prompt: 'Write `static int binarySearch(int[] a, int x)` with lo/hi/mid ([[red:no library call]]). Return −1 if missing.',
    starter: ``,
    solution: `static int binarySearch(int[] a, int x) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}
`,
    ...wrapFns('        int[] a = {1, 3, 5, 7, 9, 11};\n        System.out.println(binarySearch(a, 9));\n        System.out.println(binarySearch(a, 4));\n', false),
    sourceChecks: [
      defines('binarySearch', 'static int binarySearch(int[] a, int x)'),
      {name: 'No library search', pattern: 'Arrays\\.binarySearch', must: false, hint: 'write the loop yourself'},
    ],
    tests: [{name: '4 / -1', equals: '4\n-1'}],
  },
  {
    id: 'j7-bubble',
    api: 'junior-sort',
    lesson: 'ctci-10',
    title: 'Bubble sort',
    prompt: 'Write `static void bubbleSort(int[] a)`: repeat passes that **swap neighbors** when a[j] > a[j + 1].',
    starter: ``,
    solution: `static void bubbleSort(int[] a) {
    for (int i = 0; i < a.length - 1; i++) {
        for (int j = 0; j < a.length - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
        }
    }
}
`,
    ...wrapFns('        int[] a = {5, 1, 4, 2, 8};\n        bubbleSort(a);\n        System.out.println(Arrays.toString(a));\n'),
    sourceChecks: [defines('bubbleSort', 'static void bubbleSort(int[] a)'), {name: 'No Arrays.sort', pattern: 'Arrays\\.sort', must: false, hint: 'swap neighbors yourself'}],
    tests: [{name: 'sorted', equals: '[1, 2, 4, 5, 8]'}],
  },
  {
    id: 'j7-selection',
    api: 'junior-sort',
    lesson: 'ctci-10',
    title: 'Selection sort',
    prompt: 'Write `static void selectionSort(int[] a)`: for each i, find the **smallest** value in a[i..] and swap it into position i.',
    starter: ``,
    solution: `static void selectionSort(int[] a) {
    for (int i = 0; i < a.length; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }
        int tmp = a[i];
        a[i] = a[min];
        a[min] = tmp;
    }
}
`,
    ...wrapFns('        int[] a = {29, 10, 14, 37, 13};\n        selectionSort(a);\n        System.out.println(Arrays.toString(a));\n'),
    sourceChecks: [defines('selectionSort', 'static void selectionSort(int[] a)'), {name: 'No Arrays.sort', pattern: 'Arrays\\.sort', must: false, hint: 'swap the minimum in yourself'}],
    tests: [{name: 'sorted', equals: '[10, 13, 14, 29, 37]'}],
  },
  {
    id: 'j7-merge-two',
    api: 'junior-sort',
    lesson: 'ctci-10',
    title: 'Merge two sorted arrays',
    prompt: 'Write `static int[] merge(int[] a, int[] b)` that returns a new sorted array, using **two indexes** (the merge step of merge sort).',
    starter: ``,
    solution: `static int[] merge(int[] a, int[] b) {
    int[] out = new int[a.length + b.length];
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) {
        out[k++] = a[i] <= b[j] ? a[i++] : b[j++];
    }
    while (i < a.length) out[k++] = a[i++];
    while (j < b.length) out[k++] = b[j++];
    return out;
}
`,
    ...wrapFns('        System.out.println(Arrays.toString(merge(new int[]{1, 4, 9}, new int[]{2, 3, 10, 12})));\n'),
    sourceChecks: [defines('merge', 'static int[] merge(int[] a, int[] b)'), {name: 'No Arrays.sort', pattern: 'Arrays\\.sort', must: false, hint: 'merge with two indexes'}],
    tests: [{name: 'merged', equals: '[1, 2, 3, 4, 9, 10, 12]'}],
  },
  {
    id: 'j7-anagram-key',
    api: 'junior-sort',
    lesson: 'ctci-10',
    title: 'Anagram key',
    prompt: 'Declare `char[] letters = word.toCharArray();`, sort it with `Arrays.sort`, and print `new String(letters)`.',
    starter: ``,
    solution: `char[] letters = word.toCharArray();
Arrays.sort(letters);
System.out.println(new String(letters));
`,
    ...wrapUtil('        String word = "listen";\n'),
    sourceChecks: [declaresArray('char', 'letters', 'char[] letters = word.toCharArray();')],
    tests: [{name: 'eilnst', equals: 'eilnst'}],
  },
  {
    id: 'j7-first-occurrence',
    api: 'junior-sort',
    lesson: 'ctci-10',
    title: 'First occurrence',
    prompt: 'Write `static int firstIndex(int[] a, int x)` in [[green:O(log n)]]: binary search, but when a[mid] == x, remember mid and **keep searching LEFT**.',
    starter: ``,
    solution: `static int firstIndex(int[] a, int x) {
    int lo = 0, hi = a.length - 1, found = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) { found = mid; hi = mid - 1; }
        else if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    return found;
}
`,
    ...wrapFns('        int[] a = {1, 2, 2, 2, 2, 3, 5};\n        System.out.println(firstIndex(a, 2));\n        System.out.println(firstIndex(a, 4));\n', false),
    sourceChecks: [defines('firstIndex', 'static int firstIndex(int[] a, int x)')],
    tests: [{name: '1 / -1', equals: '1\n-1'}],
  },
];

// ------------------------------------------------------------------ Ch. 6 Math & Logic

const ch6 = [
  {
    id: 'c6-is-prime',
    api: 'junior-math',
    lesson: 'ctci-6',
    title: 'isPrime',
    prompt: 'Write `static boolean isPrime(int n)` that only tries divisors while **i * i <= n**. `main` prints 29 and 39.',
    starter: ``,
    solution: `static boolean isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}
`,
    ...wrapFns('        System.out.println(isPrime(29));\n        System.out.println(isPrime(39));\n', false),
    sourceChecks: [defines('isPrime', 'static boolean isPrime(int n)'), uses('Stops at √n', 'i\\s*\\*\\s*i\\s*<=\\s*n', 'i * i <= n')],
    tests: [{name: 'true / false', equals: 'true\nfalse'}],
  },
  {
    id: 'c6-sieve-count',
    api: 'junior-math',
    lesson: 'ctci-6',
    title: 'Sieve count',
    prompt: 'Declare `boolean[] composite = new boolean[max + 1];`, run the [[purple:sieve]], and print how many primes are ≤ `max`.',
    starter: ``,
    solution: `boolean[] composite = new boolean[max + 1];
int count = 0;
for (int p = 2; p <= max; p++) {
    if (composite[p]) continue;
    count++;
    for (long m = (long) p * p; m <= max; m += p) composite[(int) m] = true;
}
System.out.println(count);
`,
    ...wrapBare('        int max = 100;\n'),
    sourceChecks: [declaresArray('boolean', 'composite', 'boolean[] composite = new boolean[max + 1];')],
    tests: [{name: '25 primes', equals: '25'}],
  },
  {
    id: 'c6-gcd',
    api: 'junior-math',
    lesson: 'ctci-6',
    title: 'Euclid gcd',
    prompt: 'Write `static int gcd(int a, int b)` **recursively** with Euclid: gcd(a, 0) = a, otherwise gcd(b, a % b).',
    starter: ``,
    solution: `static int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}
`,
    ...wrapFns('        System.out.println(gcd(84, 36));\n', false),
    sourceChecks: [defines('gcd', 'static int gcd(int a, int b)'), uses('Uses %', '%', 'a % b')],
    tests: [{name: '12', equals: '12'}],
  },
  {
    id: 'c6-lcm',
    api: 'junior-math',
    lesson: 'ctci-6',
    title: 'lcm from gcd',
    prompt: 'A `gcd` method is given. Write `static long lcm(long a, long b)` as [[green:a / gcd(a, b) * b]] (divide first).',
    starter: ``,
    solution: `static long lcm(long a, long b) {
    return a / gcd(a, b) * b;
}
`,
    wrapPrefix: 'public class Main {\n    static long gcd(long a, long b) { return b == 0 ? a : gcd(b, a % b); }\n\n',
    wrapSuffix: '\n    public static void main(String[] args) {\n        System.out.println(lcm(4, 6));\n        System.out.println(lcm(21, 6));\n    }\n}\n',
    sourceChecks: [defines('lcm', 'static long lcm(long a, long b)'), uses('Uses gcd', 'gcd\\s*\\(', 'a / gcd(a, b) * b')],
    tests: [{name: '12 / 42', equals: '12\n42'}],
  },
  {
    id: 'c6-at-least-one',
    api: 'junior-math',
    lesson: 'ctci-6',
    title: 'At least one six',
    prompt: 'Declare `double pNone = Math.pow(5.0 / 6, rolls);`. Print the probability of **at least one six** in `rolls` dice rolls, rounded to 3 decimals with `String.format("%.3f", …)`.',
    starter: ``,
    solution: `double pNone = Math.pow(5.0 / 6, rolls);
System.out.println(String.format("%.3f", 1 - pNone));
`,
    ...wrapBare('        int rolls = 4;\n'),
    sourceChecks: [uses('Declares pNone', '\\bdouble\\s+pNone\\s*=\\s*Math\\.pow', 'double pNone = Math.pow(5.0 / 6, rolls);')],
    tests: [{name: '0.518', equals: '0.518'}],
  },
  {
    id: 'c6-lockers',
    api: 'junior-math',
    lesson: 'ctci-6',
    title: 'Open lockers pattern',
    prompt: 'Only perfect squares stay open. Write `static int openLockers(int n)` that counts the squares ≤ n **without simulating** (loop while k * k <= n).',
    starter: ``,
    solution: `static int openLockers(int n) {
    int k = 0;
    while ((k + 1) * (k + 1) <= n) k++;
    return k;
}
`,
    ...wrapFns('        System.out.println(openLockers(100));\n        System.out.println(openLockers(50));\n', false),
    sourceChecks: [defines('openLockers', 'static int openLockers(int n)'), {name: 'No simulation array', pattern: 'new\\s+boolean', must: false, hint: 'count squares, do not simulate'}],
    tests: [{name: '10 / 7', equals: '10\n7'}],
  },
];

// ------------------------------------------------------------------ Ch. 7 Object-Oriented Design

const ch7 = [
  {
    id: 'c7-interface',
    api: 'junior-ood',
    lesson: 'ctci-7',
    title: 'Implement an interface',
    prompt: 'The interface `Shape { double area(); }` is given. Write `static class Square implements Shape` with a `side` field and an `area()` method. `main` prints `new Square(3).area()`.',
    starter: ``,
    solution: `static class Square implements Shape {
    private final double side;
    Square(double side) { this.side = side; }
    public double area() { return side * side; }
}
`,
    wrapPrefix: 'public class Main {\n    interface Shape { double area(); }\n\n',
    wrapSuffix: '\n    public static void main(String[] args) {\n        Shape s = new Square(3);\n        System.out.println(s.area());\n    }\n}\n',
    sourceChecks: [uses('implements Shape', 'class\\s+Square\\s+implements\\s+Shape', 'static class Square implements Shape { … }')],
    tests: [{name: '9.0', equals: '9.0'}],
  },
  {
    id: 'c7-polymorphism',
    api: 'junior-ood',
    lesson: 'ctci-7',
    title: 'Polymorphic list',
    prompt: 'Declare `List<Animal> zoo = new ArrayList<>();`, add a `new Dog()` and a `new Cat()`, then loop and print each `speak()`. [[orange:No instanceof]], since each class overrides speak().',
    starter: ``,
    solution: `List<Animal> zoo = new ArrayList<>();
zoo.add(new Dog());
zoo.add(new Cat());
for (Animal a : zoo) {
    System.out.println(a.speak());
}
`,
    wrapPrefix: 'import java.util.*;\n\npublic class Main {\n    static abstract class Animal { abstract String speak(); }\n    static class Dog extends Animal { String speak() { return "woof"; } }\n    static class Cat extends Animal { String speak() { return "meow"; } }\n\n    public static void main(String[] args) {\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [declares('ArrayList', ['Animal'], 'zoo'), {name: 'No instanceof', pattern: 'instanceof', must: false, hint: 'let the override decide'}],
    tests: [{name: 'woof meow', equals: 'woof\nmeow'}],
  },
  {
    id: 'c7-enum',
    api: 'junior-ood',
    lesson: 'ctci-7',
    title: 'Enum with a field',
    prompt: 'Write `enum Coin` with PENNY(1), NICKEL(5), DIME(10), QUARTER(25): a `cents` field, a constructor, and `int cents()`. `main` sums every `Coin.values()`.',
    starter: ``,
    solution: `enum Coin {
    PENNY(1), NICKEL(5), DIME(10), QUARTER(25);

    private final int cents;
    Coin(int cents) { this.cents = cents; }
    int cents() { return cents; }
}
`,
    ...wrapFns('        int total = 0;\n        for (Coin c : Coin.values()) total += c.cents();\n        System.out.println(total);\n', false),
    sourceChecks: [uses('Declares enum Coin', 'enum\\s+Coin', 'enum Coin { PENNY(1), … }')],
    tests: [{name: '41', equals: '41'}],
  },
  {
    id: 'c7-singleton',
    api: 'junior-ood',
    lesson: 'ctci-7',
    title: 'Singleton',
    prompt: 'Write `static class Registry` as a **Singleton**: a private constructor, a `private static Registry instance`, and `static Registry getInstance()`. `main` checks both calls return the same object.',
    starter: ``,
    solution: `static class Registry {
    private static Registry instance;
    private Registry() { }

    static synchronized Registry getInstance() {
        if (instance == null) instance = new Registry();
        return instance;
    }
}
`,
    ...wrapFns('        System.out.println(Registry.getInstance() == Registry.getInstance());\n', false),
    sourceChecks: [uses('Private constructor', 'private\\s+Registry\\s*\\(', 'private Registry() { }'), uses('Static instance', 'static\\s+Registry\\s+instance', 'private static Registry instance;')],
    tests: [{name: 'true', equals: 'true'}],
  },
  {
    id: 'c7-factory',
    api: 'junior-ood',
    lesson: 'ctci-7',
    title: 'Factory method',
    prompt: 'Write `static Shape create(String kind)` returning a `Circle` for "circle" and a `Square` for "square", and throwing `IllegalArgumentException` otherwise ([[purple:Factory Method]]).',
    starter: ``,
    solution: `static Shape create(String kind) {
    switch (kind) {
        case "circle": return new Circle();
        case "square": return new Square();
        default: throw new IllegalArgumentException(kind);
    }
}
`,
    wrapPrefix: 'public class Main {\n    interface Shape { String name(); }\n    static class Circle implements Shape { public String name() { return "Circle"; } }\n    static class Square implements Shape { public String name() { return "Square"; } }\n\n',
    wrapSuffix: '\n    public static void main(String[] args) {\n        System.out.println(create("square").name());\n        try {\n            create("hexagon");\n        } catch (IllegalArgumentException e) {\n            System.out.println("bad: " + e.getMessage());\n        }\n    }\n}\n',
    sourceChecks: [defines('create', 'static Shape create(String kind)'), uses('Throws', 'throw\\s+new\\s+IllegalArgumentException', 'throw new IllegalArgumentException(kind);')],
    tests: [{name: 'Square / bad', equals: 'Square\nbad: hexagon'}],
  },
  {
    id: 'c7-tostring',
    api: 'junior-ood',
    lesson: 'ctci-7',
    title: 'Encapsulation + toString',
    prompt: 'Write `static class Card` with **private final** `value` and `suit` fields, a constructor, and `@Override public String toString()` returning e.g. `Q of HEARTS` (11 → J, 12 → Q, 13 → K, 1 → A).',
    starter: ``,
    solution: `static class Card {
    private final int value;
    private final String suit;

    Card(int value, String suit) {
        this.value = value;
        this.suit = suit;
    }

    @Override
    public String toString() {
        String face;
        switch (value) {
            case 1: face = "A"; break;
            case 11: face = "J"; break;
            case 12: face = "Q"; break;
            case 13: face = "K"; break;
            default: face = String.valueOf(value);
        }
        return face + " of " + suit;
    }
}
`,
    ...wrapFns('        System.out.println(new Card(12, "HEARTS"));\n        System.out.println(new Card(7, "CLUBS"));\n', false),
    sourceChecks: [uses('Private fields', 'private\\s+final\\s+int\\s+value', 'private final int value;'), uses('Overrides toString', 'public\\s+String\\s+toString\\s*\\(', '@Override public String toString()')],
    tests: [{name: 'two cards', equals: 'Q of HEARTS\n7 of CLUBS'}],
  },
];

// ------------------------------------------------------------------ Ch. 9 System Design & Scalability

const ch9 = [
  {
    id: 'c9-cache-aside',
    api: 'junior-scale',
    lesson: 'ctci-9',
    title: 'Cache-aside',
    prompt: 'Declare `Map<Integer, String> cache = new HashMap<>();`. For each id in `requests`, read from the cache if present, otherwise call `slowDb(id)` and store the result. Print `dbCalls` at the end.',
    starter: ``,
    solution: `Map<Integer, String> cache = new HashMap<>();
for (int id : requests) {
    String v = cache.get(id);
    if (v == null) {
        v = slowDb(id);
        cache.put(id, v);
    }
}
System.out.println(dbCalls);
`,
    wrapPrefix: 'import java.util.*;\n\npublic class Main {\n    static int dbCalls = 0;\n    static String slowDb(int id) { dbCalls++; return "row" + id; }\n\n    public static void main(String[] args) {\n        int[] requests = {1, 2, 1, 1, 3, 2, 1};\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [declares('HashMap', ['Integer', 'String'], 'cache')],
    tests: [{name: '3 db calls', equals: '3'}],
  },
  {
    id: 'c9-lru',
    api: 'junior-scale',
    lesson: 'ctci-9',
    title: 'LRU via LinkedHashMap',
    prompt: 'Declare `LinkedHashMap<String, Integer> lru = new LinkedHashMap<>(16, 0.75f, true);` ([[orange:access order]]). Put a=1, b=2, c=3, then `get("a")`, and print `lru.keySet()`.',
    starter: ``,
    solution: `LinkedHashMap<String, Integer> lru = new LinkedHashMap<>(16, 0.75f, true);
lru.put("a", 1);
lru.put("b", 2);
lru.put("c", 3);
lru.get("a");
System.out.println(lru.keySet());
`,
    ...wrapUtil(''),
    sourceChecks: [uses('Access order', 'new\\s+LinkedHashMap\\s*<\\s*>\\s*\\(\\s*16\\s*,\\s*0\\.75f\\s*,\\s*true\\s*\\)', 'new LinkedHashMap<>(16, 0.75f, true)')],
    tests: [{name: '[b, c, a]', equals: '[b, c, a]'}],
  },
  {
    id: 'c9-shard',
    api: 'junior-scale',
    lesson: 'ctci-9',
    title: 'Pick a shard',
    prompt: 'Write `static int shard(String key, int n)` using [[purple:Math.floorMod]] so negative hash codes still give 0…n−1. `main` prints the shard for "polygenelubricants" (whose hashCode is Integer.MIN_VALUE) with n = 3.',
    starter: ``,
    solution: `static int shard(String key, int n) {
    return Math.floorMod(key.hashCode(), n);
}
`,
    ...wrapFns('        System.out.println(shard("polygenelubricants", 3));\n', false),
    sourceChecks: [defines('shard', 'static int shard(String key, int n)'), uses('floorMod', 'Math\\.floorMod', 'Math.floorMod(key.hashCode(), n)')],
    tests: [{name: 'shard 1', equals: '1'}],
  },
  {
    id: 'c9-queue',
    api: 'junior-scale',
    lesson: 'ctci-9',
    title: 'Async job queue',
    prompt: 'Declare `Queue<String> jobs = new ArrayDeque<>();`. The web request only **enqueues** "resize:1", "resize:2" and "email:7", then prints `accepted 3`. A worker loop then `poll`s and prints `done <job>` until the queue is empty.',
    starter: ``,
    solution: `Queue<String> jobs = new ArrayDeque<>();
jobs.offer("resize:1");
jobs.offer("resize:2");
jobs.offer("email:7");
System.out.println("accepted " + jobs.size());
while (!jobs.isEmpty()) {
    System.out.println("done " + jobs.poll());
}
`,
    ...wrapUtil(''),
    sourceChecks: [{name: 'Declares jobs', pattern: '\\bQueue\\s*<\\s*String\\s*>\\s+jobs\\s*=\\s*new\\s+ArrayDeque', must: true, hint: 'Queue<String> jobs = new ArrayDeque<>();'}],
    tests: [{name: 'FIFO', equals: 'accepted 3\ndone resize:1\ndone resize:2\ndone email:7'}],
  },
  {
    id: 'c9-word-count',
    api: 'junior-scale',
    lesson: 'ctci-9',
    title: 'Reduce with merge',
    prompt: 'Declare `Map<String, Integer> counts = new TreeMap<>();` and count every word of every doc with `counts.merge(w, 1, Integer::sum)` (the **reduce** step). Print `counts`.',
    starter: ``,
    solution: `Map<String, Integer> counts = new TreeMap<>();
for (String doc : docs) {
    for (String w : doc.split(" ")) {
        counts.merge(w, 1, Integer::sum);
    }
}
System.out.println(counts);
`,
    ...wrapUtil('        String[] docs = {"to be or", "not to be"};\n'),
    sourceChecks: [{name: 'Declares counts', pattern: '\\b(?:Map|TreeMap)\\s*<\\s*String\\s*,\\s*Integer\\s*>\\s+counts\\s*=\\s*new\\s+TreeMap', must: true, hint: 'Map<String, Integer> counts = new TreeMap<>();'}, uses('merge', '\\.merge\\s*\\(', 'counts.merge(w, 1, Integer::sum)')],
    tests: [{name: 'counts', equals: '{be=2, not=1, or=1, to=2}'}],
  },
];

// ------------------------------------------------------------------ Ch. 11 Testing

const ch11 = [
  {
    id: 'c11-assert',
    api: 'junior-testing',
    lesson: 'ctci-11',
    title: 'assertEquals',
    prompt: 'Write `static void assertEquals(Object expected, Object actual)` that prints `ok` when they are equal ([[green:null-safe]], with Objects.equals) and `expected X got Y` otherwise.',
    starter: ``,
    solution: `static void assertEquals(Object expected, Object actual) {
    if (Objects.equals(expected, actual)) System.out.println("ok");
    else System.out.println("expected " + expected + " got " + actual);
}
`,
    ...wrapFns('        assertEquals(4, 2 + 2);\n        assertEquals("a", null);\n        assertEquals(null, null);\n'),
    sourceChecks: [defines('assertEquals', 'static void assertEquals(Object expected, Object actual)'), uses('Objects.equals', 'Objects\\.equals', 'Objects.equals(expected, actual)')],
    tests: [{name: 'three asserts', equals: 'ok\nexpected a got null\nok'}],
  },
  {
    id: 'c11-arrays-equal',
    api: 'junior-testing',
    lesson: 'ctci-11',
    title: 'Test a sort',
    prompt: 'Declare `int[] expected = {1, 2, 3, 5};`. Sort a copy of `input` with `Arrays.sort` and print `Arrays.equals(expected, copy)`. ([[red:==]] on arrays compares references, not contents.)',
    starter: ``,
    solution: `int[] expected = {1, 2, 3, 5};
int[] copy = Arrays.copyOf(input, input.length);
Arrays.sort(copy);
System.out.println(Arrays.equals(expected, copy));
`,
    ...wrapUtil('        int[] input = {5, 3, 1, 2};\n'),
    sourceChecks: [declaresArray('int', 'expected', 'int[] expected = {1, 2, 3, 5};'), uses('Arrays.equals', 'Arrays\\.equals', 'Arrays.equals(expected, copy)')],
    tests: [{name: 'true', equals: 'true'}],
  },
  {
    id: 'c11-expect-throw',
    api: 'junior-testing',
    lesson: 'ctci-11',
    title: 'Assert it throws',
    prompt: 'Test that `sqrtInt(-4)` throws **IllegalArgumentException**: call it inside try/catch, print `FAIL no exception` if it returns, and `PASS ` + the message if it throws.',
    starter: ``,
    solution: `try {
    sqrtInt(-4);
    System.out.println("FAIL no exception");
} catch (IllegalArgumentException e) {
    System.out.println("PASS " + e.getMessage());
}
`,
    wrapPrefix: 'public class Main {\n    static int sqrtInt(int n) {\n        if (n < 0) throw new IllegalArgumentException("negative: " + n);\n        return (int) Math.sqrt(n);\n    }\n\n    public static void main(String[] args) {\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [uses('Catches IllegalArgumentException', 'catch\\s*\\(\\s*IllegalArgumentException', 'catch (IllegalArgumentException e)')],
    tests: [{name: 'PASS', equals: 'PASS negative: -4'}],
  },
  {
    id: 'c11-edge-cases',
    api: 'junior-testing',
    lesson: 'ctci-11',
    title: 'Edge-case table',
    prompt: 'Declare `int[][] cases = { … };` with [[orange:edge cases]] for `max` of an array: one element {7}, all negatives {-3, -1, -2}, and max at the end {1, 2, 9}. Print `max(c)` for each.',
    starter: ``,
    solution: `int[][] cases = {{7}, {-3, -1, -2}, {1, 2, 9}};
for (int[] c : cases) {
    System.out.println(max(c));
}
`,
    wrapPrefix: 'public class Main {\n    static int max(int[] a) {\n        int best = a[0];\n        for (int x : a) best = Math.max(best, x);\n        return best;\n    }\n\n    public static void main(String[] args) {\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [{name: 'Declares cases', pattern: '\\bint\\s*\\[\\s*\\]\\s*\\[\\s*\\]\\s*cases\\s*=', must: true, hint: 'int[][] cases = {{7}, {-3, -1, -2}, {1, 2, 9}};'}],
    tests: [{name: '7 -1 9', equals: '7\n-1\n9'}],
  },
  {
    id: 'c11-overflow',
    api: 'junior-testing',
    lesson: 'ctci-11',
    title: 'Catch an overflow',
    prompt: 'Write `static int safeAdd(int a, int b)` with **Math.addExact**, so overflow throws ArithmeticException instead of wrapping. `main` tries MAX_VALUE + 1.',
    starter: ``,
    solution: `static int safeAdd(int a, int b) {
    return Math.addExact(a, b);
}
`,
    ...wrapFns('        System.out.println(safeAdd(2, 3));\n        try {\n            safeAdd(Integer.MAX_VALUE, 1);\n            System.out.println("wrapped!");\n        } catch (ArithmeticException e) {\n            System.out.println("overflow caught");\n        }\n', false),
    sourceChecks: [defines('safeAdd', 'static int safeAdd(int a, int b)'), uses('addExact', 'Math\\.addExact', 'Math.addExact(a, b)')],
    tests: [{name: '5 / caught', equals: '5\noverflow caught'}],
  },
  {
    id: 'c11-null-guard',
    api: 'junior-testing',
    lesson: 'ctci-11',
    title: 'Null guard',
    prompt: 'Write `static int countVowels(String s)` that returns **0 for null** (instead of crashing) and otherwise counts a, e, i, o, u (case-insensitive).',
    starter: ``,
    solution: `static int countVowels(String s) {
    if (s == null) return 0;
    int n = 0;
    for (char c : s.toLowerCase().toCharArray()) {
        if ("aeiou".indexOf(c) >= 0) n++;
    }
    return n;
}
`,
    ...wrapFns('        System.out.println(countVowels("Interview"));\n        System.out.println(countVowels(""));\n        System.out.println(countVowels(null));\n', false),
    sourceChecks: [defines('countVowels', 'static int countVowels(String s)'), uses('Null check', '==\\s*null', 'if (s == null) return 0;')],
    tests: [{name: '4 0 0', equals: '4\n0\n0'}],
  },
];

// ------------------------------------------------------------------ Ch. 13 Java

const ch13 = [
  {
    id: 'c13-comparator',
    api: 'junior-java',
    lesson: 'ctci-13',
    title: 'Sort with a lambda',
    prompt: 'Declare `List<String> names = new ArrayList<>(List.of("Eve", "Bartholomew", "Al", "Dana"));`, sort it by **length** with a lambda or `Comparator.comparingInt(String::length)`, and print it.',
    starter: ``,
    solution: `List<String> names = new ArrayList<>(List.of("Eve", "Bartholomew", "Al", "Dana"));
names.sort(Comparator.comparingInt(String::length));
System.out.println(names);
`,
    ...wrapUtil(''),
    sourceChecks: [declares('ArrayList', ['String'], 'names'), uses('Sorts', '\\.sort\\s*\\(', 'names.sort(Comparator.comparingInt(String::length));')],
    tests: [{name: 'by length', equals: '[Al, Eve, Dana, Bartholomew]'}],
  },
  {
    id: 'c13-stream',
    api: 'junior-java',
    lesson: 'ctci-13',
    title: 'filter → map → collect',
    prompt: 'Declare `List<Integer> squares` as the [[purple:stream]] of `nums` filtered to **even** numbers, mapped to `n * n`, and collected with `Collectors.toList()`. Print it.',
    starter: ``,
    solution: `List<Integer> squares = nums.stream()
        .filter(n -> n % 2 == 0)
        .map(n -> n * n)
        .collect(Collectors.toList());
System.out.println(squares);
`,
    wrapPrefix: 'import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [uses('Declares squares', '\\bList\\s*<\\s*Integer\\s*>\\s+squares\\s*=\\s*nums\\.stream\\(\\)', 'List<Integer> squares = nums.stream()…'), {name: 'No for loop', pattern: '\\bfor\\s*\\(', must: false, hint: 'use the stream'}],
    tests: [{name: '[4, 16, 36]', equals: '[4, 16, 36]'}],
  },
  {
    id: 'c13-generic',
    api: 'junior-java',
    lesson: 'ctci-13',
    title: 'Generic method',
    prompt: 'Write `static <T> T last(List<T> list)` that returns the last element, or `null` if the list is empty. One method works for every type, thanks to [[purple:generics]].',
    starter: ``,
    solution: `static <T> T last(List<T> list) {
    return list.isEmpty() ? null : list.get(list.size() - 1);
}
`,
    ...wrapFns('        System.out.println(last(List.of(1, 2, 3)));\n        System.out.println(last(List.of("a", "b")));\n        System.out.println(last(new ArrayList<String>()));\n'),
    sourceChecks: [uses('Generic', 'static\\s*<\\s*T\\s*>\\s*T\\s+last\\s*\\(\\s*List\\s*<\\s*T\\s*>', 'static <T> T last(List<T> list)')],
    tests: [{name: '3 b null', equals: '3\nb\nnull'}],
  },
  {
    id: 'c13-equals-hash',
    api: 'junior-java',
    lesson: 'ctci-13',
    title: 'equals + hashCode',
    prompt: 'Write `static class Tag` with a `private final String name`, and override **both** `equals(Object)` and `hashCode()` (via `Objects.hash`), so a `HashSet` drops the duplicate.',
    starter: ``,
    solution: `static class Tag {
    private final String name;
    Tag(String name) { this.name = name; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Tag && ((Tag) o).name.equals(name);
    }

    @Override
    public int hashCode() {
        return Objects.hash(name);
    }
}
`,
    ...wrapFns('        Set<Tag> tags = new HashSet<>(List.of(new Tag("java"), new Tag("sql")));\n        tags.add(new Tag("java"));\n        System.out.println(tags.size());\n'),
    sourceChecks: [uses('equals(Object)', 'public\\s+boolean\\s+equals\\s*\\(\\s*Object', 'public boolean equals(Object o)'), uses('hashCode', 'public\\s+int\\s+hashCode\\s*\\(', 'public int hashCode()')],
    tests: [{name: '2', equals: '2'}],
  },
  {
    id: 'c13-treemap',
    api: 'junior-java',
    lesson: 'ctci-13',
    title: 'TreeMap navigation',
    prompt: 'Declare `TreeMap<Integer, String> grades = new TreeMap<>();` with 90 → A, 80 → B, 70 → C, 0 → F. For each score, print `grades.floorEntry(score).getValue()` ([[green:sorted keys]] make this O(log n)).',
    starter: ``,
    solution: `TreeMap<Integer, String> grades = new TreeMap<>();
grades.put(90, "A");
grades.put(80, "B");
grades.put(70, "C");
grades.put(0, "F");
for (int score : scores) {
    System.out.println(grades.floorEntry(score).getValue());
}
`,
    ...wrapUtil('        int[] scores = {95, 80, 72, 12};\n'),
    sourceChecks: [{name: 'Declares grades', pattern: '\\bTreeMap\\s*<\\s*Integer\\s*,\\s*String\\s*>\\s+grades\\s*=\\s*new\\s+TreeMap', must: true, hint: 'TreeMap<Integer, String> grades = new TreeMap<>();'}, uses('floorEntry', 'floorEntry', 'grades.floorEntry(score)')],
    tests: [{name: 'A B C F', equals: 'A\nB\nC\nF'}],
  },
  {
    id: 'c13-final-list',
    api: 'junior-java',
    lesson: 'ctci-13',
    title: 'final reference',
    prompt: 'Declare `final List<String> log = new ArrayList<>();`, then add "start" and "stop" to it. [[blue:final]] freezes the **variable**, not the object, so adding still works. Print `log`.',
    starter: ``,
    solution: `final List<String> log = new ArrayList<>();
log.add("start");
log.add("stop");
System.out.println(log);
`,
    ...wrapUtil(''),
    sourceChecks: [uses('final List', '\\bfinal\\s+List\\s*<\\s*String\\s*>\\s+log\\s*=', 'final List<String> log = new ArrayList<>();')],
    tests: [{name: '[start, stop]', equals: '[start, stop]'}],
  },
];

// ------------------------------------------------------------------ Ch. 15 Threads & Locks

const CONC_IMPORTS = 'import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\n';
const wrapConc = (setup) => ({
  wrapPrefix: `${CONC_IMPORTS}public class Main {\n    public static void main(String[] args) throws Exception {\n${setup}`,
  wrapSuffix: '\n    }\n}\n',
});
const wrapConcFns = (mainBody) => ({
  wrapPrefix: `${CONC_IMPORTS}public class Main {\n`,
  wrapSuffix: `\n    public static void main(String[] args) throws Exception {\n${mainBody}    }\n}\n`,
});
const RUN4 =
  '        List<Thread> ts = new ArrayList<>();\n' +
  '        for (int t = 0; t < 4; t++) { Thread th = new Thread(() -> { for (int i = 0; i < 5000; i++) inc(); }); ts.add(th); th.start(); }\n' +
  '        for (Thread th : ts) th.join();\n';

const ch15 = [
  {
    id: 'c15-start-join',
    api: 'junior-threads',
    lesson: 'ctci-15',
    title: 'start + join',
    prompt: 'Declare `Thread worker = new Thread(() -> result[0] = 6 * 7);`, **start** it, **join** it, then print `result[0]`.',
    starter: ``,
    solution: `Thread worker = new Thread(() -> result[0] = 6 * 7);
worker.start();
worker.join();
System.out.println(result[0]);
`,
    ...wrapConc('        int[] result = new int[1];\n'),
    sourceChecks: [uses('Declares worker', '\\bThread\\s+worker\\s*=\\s*new\\s+Thread\\s*\\(', 'Thread worker = new Thread(() -> …);'), uses('start()', 'worker\\.start\\(\\)', 'worker.start();'), uses('join()', 'worker\\.join\\(\\)', 'worker.join();')],
    tests: [{name: '42', equals: '42'}],
  },
  {
    id: 'c15-synchronized',
    api: 'junior-threads',
    lesson: 'ctci-15',
    title: 'synchronized method',
    prompt: 'Write `static synchronized void inc()` that does `count++` on the static `count`. `main` runs 4 threads × 5000 increments, so the total must be exactly 20000.',
    starter: ``,
    solution: `static int count = 0;

static synchronized void inc() {
    count++;
}
`,
    ...wrapConcFns(RUN4 + '        System.out.println(count);\n'),
    sourceChecks: [uses('synchronized', 'static\\s+synchronized\\s+void\\s+inc\\s*\\(', 'static synchronized void inc()')],
    tests: [{name: '20000', equals: '20000'}],
  },
  {
    id: 'c15-atomic',
    api: 'junior-threads',
    lesson: 'ctci-15',
    title: 'AtomicInteger',
    prompt: 'Lock-free: declare `static final AtomicInteger count = new AtomicInteger();` and write `static void inc()` using **incrementAndGet()**. Print `count.get()` after 4 × 5000 increments.',
    starter: ``,
    solution: `static final AtomicInteger count = new AtomicInteger();

static void inc() {
    count.incrementAndGet();
}
`,
    ...wrapConcFns(RUN4 + '        System.out.println(count.get());\n'),
    sourceChecks: [uses('AtomicInteger', '\\bAtomicInteger\\s+count\\s*=\\s*new\\s+AtomicInteger', 'static final AtomicInteger count = new AtomicInteger();'), {name: 'No synchronized', pattern: 'synchronized', must: false, hint: 'atomics need no lock'}],
    tests: [{name: '20000', equals: '20000'}],
  },
  {
    id: 'c15-lock',
    api: 'junior-threads',
    lesson: 'ctci-15',
    title: 'ReentrantLock',
    prompt: 'Declare `static final ReentrantLock lock = new ReentrantLock();` and a `static int count`. Write `inc()` that calls `lock.lock()`, increments, and **unlocks in finally**.',
    starter: ``,
    solution: `static final ReentrantLock lock = new ReentrantLock();
static int count = 0;

static void inc() {
    lock.lock();
    try {
        count++;
    } finally {
        lock.unlock();
    }
}
`,
    ...wrapConcFns(RUN4 + '        System.out.println(count);\n'),
    sourceChecks: [uses('Declares lock', '\\bReentrantLock\\s+lock\\s*=\\s*new\\s+ReentrantLock', 'static final ReentrantLock lock = new ReentrantLock();'), uses('unlock in finally', 'finally\\s*\\{\\s*lock\\.unlock\\(\\)', 'finally { lock.unlock(); }')],
    tests: [{name: '20000', equals: '20000'}],
  },
  {
    id: 'c15-executor',
    api: 'junior-threads',
    lesson: 'ctci-15',
    title: 'Thread pool + Future',
    prompt: 'Declare `ExecutorService pool = Executors.newFixedThreadPool(2);`, submit two tasks returning 10 and 32 as `Future<Integer>`s, print the sum of their `get()`s, then `shutdown()` the pool.',
    starter: ``,
    solution: `ExecutorService pool = Executors.newFixedThreadPool(2);
Future<Integer> a = pool.submit(() -> 10);
Future<Integer> b = pool.submit(() -> 32);
System.out.println(a.get() + b.get());
pool.shutdown();
`,
    ...wrapConc(''),
    sourceChecks: [uses('Declares pool', '\\bExecutorService\\s+pool\\s*=\\s*Executors\\.newFixedThreadPool\\s*\\(\\s*2\\s*\\)', 'ExecutorService pool = Executors.newFixedThreadPool(2);'), uses('shutdown', 'pool\\.shutdown\\(\\)', 'pool.shutdown();')],
    tests: [{name: '42', equals: '42'}],
  },
  {
    id: 'c15-latch',
    api: 'junior-threads',
    lesson: 'ctci-15',
    title: 'Wait for all workers',
    prompt: 'Declare `CountDownLatch done = new CountDownLatch(3);`. Start 3 threads that each add their number (1, 2, 3) to the AtomicInteger `total` and then call `done.countDown()`. In main, `done.await()` and print `total`.',
    starter: ``,
    solution: `CountDownLatch done = new CountDownLatch(3);
for (int i = 1; i <= 3; i++) {
    int n = i;
    new Thread(() -> {
        total.addAndGet(n);
        done.countDown();
    }).start();
}
done.await();
System.out.println(total.get());
`,
    ...wrapConc('        AtomicInteger total = new AtomicInteger();\n'),
    sourceChecks: [uses('Declares done', '\\bCountDownLatch\\s+done\\s*=\\s*new\\s+CountDownLatch\\s*\\(\\s*3\\s*\\)', 'CountDownLatch done = new CountDownLatch(3);'), uses('await', 'done\\.await\\(\\)', 'done.await();')],
    tests: [{name: '6', equals: '6'}],
  },
];

export const CHALLENGES = [...junior1, ...junior2, ...junior3, ...junior4, ...junior5, ...junior6, ...junior7, ...ch6, ...ch7, ...ch9, ...ch11, ...ch13, ...ch15];
