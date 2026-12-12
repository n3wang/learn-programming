/**
 * Intermediate Lessons (Effective Java, 3rd ed.) — Check cards.
 * One Check page every 3–4 lessons (java/intermediate-lessons/check-*.mdx):
 *
 *   ej-1  lessons 1a, 2, 3        Items 1–14   Creating objects, equals/hashCode/Comparable
 *   ej-2  lessons 4a, 4b, 5a, 5b  Items 15–33  Classes, interfaces, generics
 *   ej-3  lessons 6a, 6b, 7a, 7b  Items 34–48  Enums, annotations, lambdas, streams
 *   ej-4  lessons 8a, 8b, 9a, 9b  Items 49–68  Methods and general programming
 *   ej-5  lessons 10a, 10b, 11a   Items 69–81  Exceptions and concurrency
 *   ej-6  lessons 11b, 12a, 12b   Items 82–90  Thread safety, lazy init, serialization
 *
 * Card code must compile on Java 15 (Piston): no records, no switch expressions.
 * Verify with: node scripts/verify-junior-exercises.mjs ej-
 */
import {STREAK_GOAL, declares, wrapUtil} from './packHelpers';

export {STREAK_GOAL};

/** Student writes class members (methods / nested classes); main is supplied. */
const wrapFns = (mainBody, imports = 'import java.util.*;\n\n') => ({
  wrapPrefix: `${imports}public class Main {\n`,
  wrapSuffix: `\n    public static void main(String[] args) throws Exception {\n${mainBody}    }\n}\n`,
});

const CONC = 'import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n\n';
const SER = 'import java.io.*;\nimport java.util.*;\n\n';
/** Serialization helpers available to ej-6 cards. */
const SER_HELPERS = `    static byte[] ser(Object o) throws IOException {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {
            out.writeObject(o);
        }
        return bytes.toByteArray();
    }

    static Object de(byte[] b) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(b))) {
            return in.readObject();
        }
    }

`;
const wrapSer = (mainBody) => ({
  wrapPrefix: `${SER}public class Main {\n${SER_HELPERS}`,
  wrapSuffix: `\n    public static void main(String[] args) throws Exception {\n${mainBody}    }\n}\n`,
});

const has = (name, pattern, hint) => ({name, pattern, must: true, hint});
const not = (name, pattern, hint) => ({name, pattern, must: false, hint});

export const API_DOCS = {
  'ej-creating': {
    label: 'Creating objects',
    color: 'blue',
    blurb:
      'Named [[purple:static factories]], a **Builder** for many optional parameters, an `enum` singleton, a `private` constructor for utilities, and [[green:try-with-resources]] for anything `AutoCloseable`.',
    methods: [
      {name: 'static Foo of(int x) { return new Foo(x); }'},
      {name: 'new Pizza.Builder(12).cheese().build()'},
      {name: 'enum Elvis { INSTANCE; }'},
      {name: 'try (Res r = new Res()) { … }'},
      {name: 'Objects.hash(a, b)'},
      {name: 'Comparator.comparing(…).thenComparing(…)'},
    ],
  },
  'ej-classes': {
    label: 'Classes & generics',
    color: 'purple',
    blurb:
      'Make classes **immutable** (`final`, `private final` fields), favor [[green:composition]] over inheritance, and use generics with bounded wildcards: [[orange:PECS]] = producer `extends`, consumer `super`.',
    methods: [
      {name: 'public final class Point { private final int x; }'},
      {name: 'class Box<T> { private T value; }'},
      {name: 'static <E> Set<E> union(Set<E> a, Set<E> b)'},
      {name: 'Collection<? extends Number>'},
      {name: 'type.cast(map.get(type))'},
    ],
  },
  'ej-enums': {
    label: 'Enums & lambdas',
    color: 'orange',
    blurb:
      'Enums carry fields and **constant-specific methods**; use `EnumSet` / `EnumMap` instead of bits and ordinals. Prefer [[purple:lambdas]] and method references, standard functional interfaces, and side-effect-free stream collectors.',
    methods: [
      {name: 'EnumSet.of(Style.BOLD, Style.ITALIC)'},
      {name: 'new EnumMap<>(Lifecycle.class)'},
      {name: '@Retention(RetentionPolicy.RUNTIME)'},
      {name: 'Function<Integer, Integer> f = x -> x * 2;'},
      {name: 'Collectors.groupingBy(f, TreeMap::new, Collectors.counting())'},
    ],
  },
  'ej-methods': {
    label: 'Methods',
    color: 'green',
    blurb:
      'Check parameters ([[red:fail fast]]), make **defensive copies**, return empty collections (not `null`), use `Optional` for "maybe no result", and `BigDecimal` when the answer must be exact.',
    methods: [
      {name: 'Objects.requireNonNull(x, "x")'},
      {name: 'new ArrayList<>(input)  /  Collections.unmodifiableList(list)'},
      {name: 'Optional.empty() / Optional.of(v) / .orElse(d)'},
      {name: 'static int min(int first, int... rest)'},
      {name: 'new BigDecimal("0.10")'},
      {name: 'StringBuilder sb = new StringBuilder();'},
    ],
  },
  'ej-exceptions': {
    label: 'Exceptions & threads',
    color: 'red',
    blurb:
      'Checked exceptions for **recoverable** conditions, runtime ones for bugs. Translate low-level exceptions (keep the [[orange:cause]]), check state **before** mutating, and share data between threads with `volatile`, executors and concurrent collections.',
    methods: [
      {name: 'class Foo extends Exception'},
      {name: 'throw new ConfigException(msg, e);'},
      {name: 'private static volatile boolean stop;'},
      {name: 'pool.invokeAll(tasks)'},
      {name: 'map.merge(k, 1, Integer::sum)  // ConcurrentHashMap'},
    ],
  },
  'ej-serial': {
    label: 'Lazy init & serialization',
    color: 'purple',
    blurb:
      'Lazy-init a static field with the **holder class** idiom, an instance field with [[orange:double-checked locking]] on a `volatile`. If you must serialize: `transient` for non-state, **validate in readObject**, an `enum` for singletons, a serialization **proxy** for invariants.',
    methods: [
      {name: 'private static class Holder { static final T F = …; }'},
      {name: 'private transient String password;'},
      {name: 'private void readObject(ObjectInputStream in)'},
      {name: 'throw new InvalidObjectException("…")'},
      {name: 'private Object writeReplace()  /  readResolve()'},
    ],
  },
};

// ------------------------------------------------------------------ ej-1 · Items 1–14

const ej1 = [
  {
    id: 'ej1-static-factory',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'Static factory (Item 1)',
    prompt:
      'Write `static class Temperature` with a **private** constructor taking kelvin, and two named factories `ofCelsius(double c)` and `ofFahrenheit(double f)`. `toString()` returns e.g. `293.15 K`.',
    starter: ``,
    solution: `static class Temperature {
    private final double kelvin;

    private Temperature(double kelvin) { this.kelvin = kelvin; }

    static Temperature ofCelsius(double c) { return new Temperature(c + 273.15); }

    static Temperature ofFahrenheit(double f) { return new Temperature((f - 32) * 5 / 9 + 273.15); }

    @Override
    public String toString() { return String.format("%.2f K", kelvin); }
}
`,
    ...wrapFns('        System.out.println(Temperature.ofCelsius(20));\n        System.out.println(Temperature.ofFahrenheit(212));\n'),
    sourceChecks: [
      has('Private constructor', 'private\\s+Temperature\\s*\\(', 'private Temperature(double kelvin)'),
      has('ofCelsius', 'static\\s+Temperature\\s+ofCelsius\\s*\\(', 'static Temperature ofCelsius(double c)'),
    ],
    tests: [{name: 'two temps', equals: '293.15 K\n373.15 K'}],
  },
  {
    id: 'ej1-builder',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'Builder (Item 2)',
    prompt:
      '`Pizza` has a required `size` and optional `cheese` / `pepperoni`. Write its nested `static class Builder` with `Builder(int size)`, chainable `cheese()` and `pepperoni()` that **return this**, and `build()`.',
    starter: ``,
    solution: `static class Pizza {
    private final int size;
    private final boolean cheese, pepperoni;

    private Pizza(Builder b) {
        size = b.size;
        cheese = b.cheese;
        pepperoni = b.pepperoni;
    }

    static class Builder {
        private final int size;
        private boolean cheese, pepperoni;

        Builder(int size) { this.size = size; }

        Builder cheese() { cheese = true; return this; }

        Builder pepperoni() { pepperoni = true; return this; }

        Pizza build() { return new Pizza(this); }
    }

    @Override
    public String toString() {
        return size + "in" + (cheese ? " +cheese" : "") + (pepperoni ? " +pepperoni" : "");
    }
}
`,
    ...wrapFns(
      '        System.out.println(new Pizza.Builder(12).cheese().pepperoni().build());\n        System.out.println(new Pizza.Builder(8).build());\n',
    ),
    sourceChecks: [
      has('Nested Builder', 'static\\s+class\\s+Builder', 'static class Builder { … }'),
      has('Chainable', 'return\\s+this\\s*;', 'return this;'),
    ],
    tests: [{name: 'two pizzas', equals: '12in +cheese +pepperoni\n8in'}],
  },
  {
    id: 'ej1-enum-singleton',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'Enum singleton (Item 3)',
    prompt:
      'Write `enum Counter` with one constant `INSTANCE`, an `int count` field, and `int next()` returning `++count`. An enum is the [[green:simplest safe singleton]] (also safe against serialization and reflection).',
    starter: ``,
    solution: `enum Counter {
    INSTANCE;

    private int count;

    int next() { return ++count; }
}
`,
    ...wrapFns('        Counter.INSTANCE.next();\n        Counter.INSTANCE.next();\n        System.out.println(Counter.INSTANCE.next());\n'),
    sourceChecks: [has('enum INSTANCE', 'enum\\s+Counter\\s*\\{\\s*INSTANCE', 'enum Counter { INSTANCE; … }')],
    tests: [{name: '3', equals: '3'}],
  },
  {
    id: 'ej1-utility',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'Noninstantiable utility (Item 4)',
    prompt:
      'Write `static final class MathUtil` with a **private constructor that throws AssertionError** and `static int clamp(int x, int lo, int hi)`.',
    starter: ``,
    solution: `static final class MathUtil {
    private MathUtil() {
        throw new AssertionError("no instances");
    }

    static int clamp(int x, int lo, int hi) {
        return Math.max(lo, Math.min(x, hi));
    }
}
`,
    ...wrapFns('        System.out.println(MathUtil.clamp(15, 0, 10));\n        System.out.println(MathUtil.clamp(-3, 0, 10));\n'),
    sourceChecks: [
      has('Private constructor', 'private\\s+MathUtil\\s*\\(\\s*\\)', 'private MathUtil() { … }'),
      has('Throws AssertionError', 'throw\\s+new\\s+AssertionError', 'throw new AssertionError();'),
    ],
    tests: [{name: '10 0', equals: '10\n0'}],
  },
  {
    id: 'ej1-twr',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'try-with-resources (Item 9)',
    prompt:
      '`Res` implements `AutoCloseable` and prints on open/close. Open two of them, "a" and "b", in **one try-with-resources** header and call `use()` on both. Resources close in [[orange:reverse order]].',
    starter: ``,
    solution: `try (Res a = new Res("a"); Res b = new Res("b")) {
    a.use();
    b.use();
}
`,
    wrapPrefix:
      'public class Main {\n    static class Res implements AutoCloseable {\n        final String name;\n        Res(String name) { this.name = name; System.out.println("open " + name); }\n        void use() { System.out.println("use " + name); }\n        @Override public void close() { System.out.println("close " + name); }\n    }\n\n    public static void main(String[] args) {\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [has('try-with-resources', 'try\\s*\\(\\s*Res\\s+a', 'try (Res a = …; Res b = …) { … }')],
    tests: [{name: 'order', equals: 'open a\nopen b\nuse a\nuse b\nclose b\nclose a'}],
  },
  {
    id: 'ej1-autobox',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'No accidental boxing (Item 6)',
    prompt:
      'Declare `long sum = 0;` (a **primitive**, not `Long`, which would box a new object on every `+=`), add every `i` from 0 to 1,000,000, and print `sum`.',
    starter: ``,
    solution: `long sum = 0;
for (long i = 0; i <= 1_000_000; i++) {
    sum += i;
}
System.out.println(sum);
`,
    ...wrapUtil(''),
    sourceChecks: [
      has('Declares long sum', '\\blong\\s+sum\\s*=', 'long sum = 0;'),
      not('No Long', '\\bLong\\b', 'use primitive long'),
    ],
    tests: [{name: 'sum', equals: '500000500000'}],
  },
  {
    id: 'ej1-equals',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'equals + hashCode + toString (Items 10–12)',
    prompt:
      'Give `PhoneNumber(area, number)` an `equals(Object)` (same class, same fields), a matching `hashCode()` and `toString()` returning `(area) number`. The `HashSet` must keep one copy.',
    starter: ``,
    solution: `static final class PhoneNumber {
    private final int area, number;

    PhoneNumber(int area, int number) {
        this.area = area;
        this.number = number;
    }

    @Override
    public boolean equals(Object o) {
        if (o == this) return true;
        if (!(o instanceof PhoneNumber)) return false;
        PhoneNumber p = (PhoneNumber) o;
        return p.area == area && p.number == number;
    }

    @Override
    public int hashCode() {
        return 31 * Integer.hashCode(area) + Integer.hashCode(number);
    }

    @Override
    public String toString() {
        return "(" + area + ") " + number;
    }
}
`,
    ...wrapFns(
      '        Set<PhoneNumber> set = new HashSet<>();\n        set.add(new PhoneNumber(707, 5551234));\n        set.add(new PhoneNumber(707, 5551234));\n        System.out.println(set.size() + " " + set.iterator().next());\n',
    ),
    sourceChecks: [
      has('equals(Object)', 'public\\s+boolean\\s+equals\\s*\\(\\s*Object', 'public boolean equals(Object o)'),
      has('hashCode', 'public\\s+int\\s+hashCode', 'public int hashCode()'),
    ],
    tests: [{name: 'deduped', equals: '1 (707) 5551234'}],
  },
  {
    id: 'ej1-comparable',
    api: 'ej-creating',
    lesson: 'ej-1',
    title: 'Comparable with comparators (Item 14)',
    prompt:
      'Make `Person` implement `Comparable<Person>`: order by **last name, then first name**, using a `static final Comparator<Person>` built with `Comparator.comparing(...).thenComparing(...)`.',
    starter: ``,
    solution: `static final class Person implements Comparable<Person> {
    final String first, last;

    Person(String first, String last) {
        this.first = first;
        this.last = last;
    }

    private static final Comparator<Person> ORDER =
            Comparator.comparing((Person p) -> p.last).thenComparing(p -> p.first);

    @Override
    public int compareTo(Person o) {
        return ORDER.compare(this, o);
    }

    @Override
    public String toString() {
        return first + " " + last;
    }
}
`,
    ...wrapFns(
      '        List<Person> ps = new ArrayList<>(List.of(new Person("Zoe", "Ali"), new Person("Bo", "Kim"), new Person("Al", "Kim"), new Person("Cy", "Ali")));\n        Collections.sort(ps);\n        System.out.println(ps);\n',
    ),
    sourceChecks: [
      has('implements Comparable', 'implements\\s+Comparable\\s*<\\s*Person\\s*>', 'implements Comparable<Person>'),
      has('thenComparing', 'thenComparing', 'Comparator.comparing(…).thenComparing(…)'),
    ],
    tests: [{name: 'sorted', equals: '[Cy Ali, Zoe Ali, Al Kim, Bo Kim]'}],
  },
];

// ------------------------------------------------------------------ ej-2 · Items 15–33

const ej2 = [
  {
    id: 'ej2-immutable',
    api: 'ej-classes',
    lesson: 'ej-2',
    title: 'Immutable class (Item 17)',
    prompt:
      'Write `static final class Point` with `private final int x, y`, a constructor, `withX(int nx)` that returns a **new** Point (no setters!), and `toString()` → `(x, y)`.',
    starter: ``,
    solution: `static final class Point {
    private final int x, y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    Point withX(int nx) {
        return new Point(nx, y);
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
`,
    ...wrapFns('        Point p = new Point(1, 2);\n        Point q = p.withX(9);\n        System.out.println(p + " " + q);\n'),
    sourceChecks: [
      has('final class', 'final\\s+class\\s+Point', 'static final class Point'),
      has('private final fields', 'private\\s+final\\s+int\\s+x', 'private final int x, y;'),
      not('No setters', 'void\\s+set[A-Z]', 'no setX'),
    ],
    tests: [{name: 'unchanged original', equals: '(1, 2) (9, 2)'}],
  },
  {
    id: 'ej2-composition',
    api: 'ej-classes',
    lesson: 'ej-2',
    title: 'Composition over inheritance (Item 18)',
    prompt:
      'Write `static class CountingSet<E>` that **wraps** a `Set<E>` (a field, not `extends HashSet`). Count every element offered through `add` and `addAll`. Inheriting from HashSet would double-count, because `HashSet.addAll` calls `add`.',
    starter: ``,
    solution: `static class CountingSet<E> {
    private final Set<E> inner;
    private int attempts = 0;

    CountingSet(Set<E> inner) { this.inner = inner; }

    boolean add(E e) {
        attempts++;
        return inner.add(e);
    }

    boolean addAll(Collection<? extends E> c) {
        attempts += c.size();
        return inner.addAll(c);
    }

    int attempts() { return attempts; }

    int size() { return inner.size(); }
}
`,
    ...wrapFns(
      '        CountingSet<String> s = new CountingSet<>(new HashSet<>());\n        s.addAll(List.of("a", "b", "c"));\n        s.add("a");\n        System.out.println(s.attempts() + " " + s.size());\n',
    ),
    sourceChecks: [
      not('No extends HashSet', 'extends\\s+HashSet', 'wrap, do not extend'),
      has('Wraps a Set', 'private\\s+final\\s+Set\\s*<\\s*E\\s*>', 'private final Set<E> inner;'),
    ],
    tests: [{name: '4 attempts, 3 elements', equals: '4 3'}],
  },
  {
    id: 'ej2-hierarchy',
    api: 'ej-classes',
    lesson: 'ej-2',
    title: 'Hierarchy, not tagged class (Item 23)',
    prompt:
      'Replace a "tagged" Figure (`if (shape == CIRCLE)`) with `abstract static class Figure { abstract double area(); }` plus `Circle(radius)` and `Rectangle(w, h)` subclasses.',
    starter: ``,
    solution: `abstract static class Figure {
    abstract double area();
}

static class Circle extends Figure {
    private final double radius;
    Circle(double radius) { this.radius = radius; }
    @Override double area() { return Math.PI * radius * radius; }
}

static class Rectangle extends Figure {
    private final double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    @Override double area() { return w * h; }
}
`,
    ...wrapFns(
      '        for (Figure f : List.of(new Circle(1), new Rectangle(2, 3))) {\n            System.out.printf("%.2f%n", f.area());\n        }\n',
    ),
    sourceChecks: [
      has('abstract area', 'abstract\\s+double\\s+area\\s*\\(', 'abstract double area();'),
      not('No tag field', 'enum\\s+Shape|switch\\s*\\(', 'no tag'),
    ],
    tests: [{name: 'areas', equals: '3.14\n6.00'}],
  },
  {
    id: 'ej2-generic-type',
    api: 'ej-classes',
    lesson: 'ej-2',
    title: 'Generic type (Item 29)',
    prompt:
      'Write `static class Stack<E>` backed by an `ArrayList<E>` with `push`, `pop` (throwing **EmptyStackException** when empty) and `isEmpty()`. No casts and no raw types.',
    starter: ``,
    solution: `static class Stack<E> {
    private final List<E> items = new ArrayList<>();

    void push(E e) { items.add(e); }

    E pop() {
        if (items.isEmpty()) throw new EmptyStackException();
        return items.remove(items.size() - 1);
    }

    boolean isEmpty() { return items.isEmpty(); }
}
`,
    ...wrapFns(
      '        Stack<String> s = new Stack<>();\n        for (String w : "a b c".split(" ")) s.push(w);\n        StringBuilder sb = new StringBuilder();\n        while (!s.isEmpty()) sb.append(s.pop());\n        System.out.println(sb);\n        try { s.pop(); } catch (EmptyStackException e) { System.out.println("empty"); }\n',
    ),
    sourceChecks: [
      has('Generic class', 'class\\s+Stack\\s*<\\s*E\\s*>', 'static class Stack<E>'),
      not('No casts', '\\(\\s*E\\s*\\)', 'no (E) casts needed with a List<E>'),
    ],
    tests: [{name: 'cba / empty', equals: 'cba\nempty'}],
  },
  {
    id: 'ej2-generic-method',
    api: 'ej-classes',
    lesson: 'ej-2',
    title: 'Generic method (Item 30)',
    prompt:
      'Write `static <E> Set<E> union(Set<E> a, Set<E> b)` returning a **new** `TreeSet` with both sets\' elements (the inputs stay unchanged).',
    starter: ``,
    solution: `static <E> Set<E> union(Set<E> a, Set<E> b) {
    Set<E> result = new TreeSet<>(a);
    result.addAll(b);
    return result;
}
`,
    ...wrapFns(
      '        Set<String> a = Set.of("tom", "dick"), b = Set.of("harry", "tom");\n        System.out.println(union(a, b));\n        System.out.println(a.size());\n',
    ),
    sourceChecks: [has('Generic signature', 'static\\s*<\\s*E\\s*>\\s*Set\\s*<\\s*E\\s*>\\s*union', 'static <E> Set<E> union(Set<E> a, Set<E> b)')],
    tests: [{name: 'union', equals: '[dick, harry, tom]\n2'}],
  },
  {
    id: 'ej2-pecs',
    api: 'ej-classes',
    lesson: 'ej-2',
    title: 'Bounded wildcards (Item 31)',
    prompt:
      'Write `static double sum(Collection<? extends Number> nums)` ([[orange:producer → extends]]) and `static void fillOnes(List<? super Integer> out, int n)` ([[orange:consumer → super]]). `main` passes a `List<Integer>`, a `List<Double>` and a `List<Number>`.',
    starter: ``,
    solution: `static double sum(Collection<? extends Number> nums) {
    double total = 0;
    for (Number n : nums) total += n.doubleValue();
    return total;
}

static void fillOnes(List<? super Integer> out, int n) {
    for (int i = 0; i < n; i++) out.add(1);
}
`,
    ...wrapFns(
      '        System.out.println(sum(List.of(1, 2, 3)));\n        System.out.println(sum(List.of(1.5, 2.5)));\n        List<Number> nums = new ArrayList<>();\n        fillOnes(nums, 3);\n        System.out.println(nums);\n',
    ),
    sourceChecks: [
      has('? extends Number', '\\?\\s*extends\\s+Number', 'Collection<? extends Number>'),
      has('? super Integer', '\\?\\s*super\\s+Integer', 'List<? super Integer>'),
    ],
    tests: [{name: 'PECS', equals: '6.0\n4.0\n[1, 1, 1]'}],
  },
  {
    id: 'ej2-hetero',
    api: 'ej-classes',
    lesson: 'ej-2',
    title: 'Typesafe heterogeneous container (Item 33)',
    prompt:
      'Write `static class Favorites` backed by a `Map<Class<?>, Object>` with `<T> void put(Class<T> type, T value)` and `<T> T get(Class<T> type)` that returns `type.cast(...)`, so the caller needs no cast.',
    starter: ``,
    solution: `static class Favorites {
    private final Map<Class<?>, Object> map = new HashMap<>();

    <T> void put(Class<T> type, T value) {
        map.put(Objects.requireNonNull(type), value);
    }

    <T> T get(Class<T> type) {
        return type.cast(map.get(type));
    }
}
`,
    ...wrapFns(
      '        Favorites f = new Favorites();\n        f.put(String.class, "Java");\n        f.put(Integer.class, 0xcafe);\n        String s = f.get(String.class);\n        int i = f.get(Integer.class);\n        System.out.println(s + " " + Integer.toHexString(i));\n',
    ),
    sourceChecks: [has('type.cast', '\\.cast\\s*\\(', 'return type.cast(map.get(type));')],
    tests: [{name: 'Java cafe', equals: 'Java cafe'}],
  },
];

// ------------------------------------------------------------------ ej-3 · Items 34–48

const ej3 = [
  {
    id: 'ej3-enum-methods',
    api: 'ej-enums',
    lesson: 'ej-3',
    title: 'Constant-specific methods (Item 34)',
    prompt:
      'Write `enum Operation` with PLUS("+"), MINUS("-"), TIMES("*"): a `symbol` field, `abstract double apply(double x, double y)` implemented in **each constant\'s body**, and `toString()` returning the symbol.',
    starter: ``,
    solution: `enum Operation {
    PLUS("+") {
        double apply(double x, double y) { return x + y; }
    },
    MINUS("-") {
        double apply(double x, double y) { return x - y; }
    },
    TIMES("*") {
        double apply(double x, double y) { return x * y; }
    };

    private final String symbol;

    Operation(String symbol) { this.symbol = symbol; }

    abstract double apply(double x, double y);

    @Override
    public String toString() { return symbol; }
}
`,
    ...wrapFns('        for (Operation op : Operation.values()) {\n            System.out.println("6 " + op + " 3 = " + op.apply(6, 3));\n        }\n'),
    sourceChecks: [
      has('abstract apply', 'abstract\\s+double\\s+apply', 'abstract double apply(double x, double y);'),
      not('No switch on this', 'switch\\s*\\(\\s*this', 'use constant bodies, not switch'),
    ],
    tests: [{name: 'three ops', equals: '6 + 3 = 9.0\n6 - 3 = 3.0\n6 * 3 = 18.0'}],
  },
  {
    id: 'ej3-enumset',
    api: 'ej-enums',
    lesson: 'ej-3',
    title: 'EnumSet, not bit fields (Item 36)',
    prompt:
      'Declare `Set<Style> styles = EnumSet.of(Style.BOLD, Style.UNDERLINE);`, add `Style.ITALIC`, and print `styles` and whether it contains `STRIKETHROUGH`.',
    starter: ``,
    solution: `Set<Style> styles = EnumSet.of(Style.BOLD, Style.UNDERLINE);
styles.add(Style.ITALIC);
System.out.println(styles);
System.out.println(styles.contains(Style.STRIKETHROUGH));
`,
    wrapPrefix:
      'import java.util.*;\n\npublic class Main {\n    enum Style { BOLD, ITALIC, UNDERLINE, STRIKETHROUGH }\n\n    public static void main(String[] args) {\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [has('EnumSet.of', 'Set\\s*<\\s*Style\\s*>\\s+styles\\s*=\\s*EnumSet\\.of', 'Set<Style> styles = EnumSet.of(…);')],
    tests: [{name: 'declaration order', equals: '[BOLD, ITALIC, UNDERLINE]\nfalse'}],
  },
  {
    id: 'ej3-enummap',
    api: 'ej-enums',
    lesson: 'ej-3',
    title: 'EnumMap, not ordinal() (Item 37)',
    prompt:
      'Declare `Map<Life, List<String>> byLife = new EnumMap<>(Life.class);`, put an empty list for every `Life.values()`, then add each plant name under its lifecycle. Print `byLife`.',
    starter: ``,
    solution: `Map<Life, List<String>> byLife = new EnumMap<>(Life.class);
for (Life l : Life.values()) byLife.put(l, new ArrayList<>());
for (int i = 0; i < names.length; i++) {
    byLife.get(lives[i]).add(names[i]);
}
System.out.println(byLife);
`,
    wrapPrefix:
      'import java.util.*;\n\npublic class Main {\n    enum Life { ANNUAL, PERENNIAL, BIENNIAL }\n\n    public static void main(String[] args) {\n        String[] names = {"basil", "thyme", "parsley", "dill", "mint"};\n        Life[] lives = {Life.ANNUAL, Life.PERENNIAL, Life.BIENNIAL, Life.ANNUAL, Life.PERENNIAL};\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [
      has('EnumMap', 'new\\s+EnumMap\\s*<\\s*>\\s*\\(\\s*Life\\.class\\s*\\)', 'new EnumMap<>(Life.class)'),
      not('No ordinal()', 'ordinal\\s*\\(', 'no ordinal indexing'),
    ],
    tests: [{name: 'grouped', equals: '{ANNUAL=[basil, dill], PERENNIAL=[thyme, mint], BIENNIAL=[parsley]}'}],
  },
  {
    id: 'ej3-annotation',
    api: 'ej-enums',
    lesson: 'ej-3',
    title: 'Annotations, not naming patterns (Item 39)',
    prompt:
      'Declare a marker annotation `@interface Check` with `@Retention(RetentionPolicy.RUNTIME)` and `@Target(ElementType.METHOD)`. Then annotate `a()` and `c()` (but not `b()`) so that the runner, which uses reflection, invokes exactly those two.',
    starter: ``,
    solution: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Check { }

static class Tests {
    @Check public static void a() { System.out.println("a ran"); }
    public static void b() { System.out.println("b ran"); }
    @Check public static void c() { System.out.println("c ran"); }
}
`,
    ...wrapFns(
      '        List<java.lang.reflect.Method> ms = new ArrayList<>(Arrays.asList(Tests.class.getDeclaredMethods()));\n        ms.sort(Comparator.comparing(java.lang.reflect.Method::getName));\n        int n = 0;\n        for (java.lang.reflect.Method m : ms) {\n            if (m.isAnnotationPresent(Check.class)) { m.invoke(null); n++; }\n        }\n        System.out.println(n + " checks");\n',
      'import java.lang.annotation.*;\nimport java.util.*;\n\n',
    ),
    sourceChecks: [
      has('RUNTIME retention', 'RetentionPolicy\\.RUNTIME', '@Retention(RetentionPolicy.RUNTIME)'),
      has('@interface', '@interface\\s+Check', '@interface Check { }'),
    ],
    tests: [{name: 'a and c', equals: 'a ran\nc ran\n2 checks'}],
  },
  {
    id: 'ej3-functional',
    api: 'ej-enums',
    lesson: 'ej-3',
    title: 'Standard functional interfaces (Item 44)',
    prompt:
      'Declare `UnaryOperator<String> shout = s -> s.toUpperCase() + "!";`, `Predicate<String> isLong = s -> s.length() > 3;` and `BinaryOperator<Integer> add = Integer::sum;`. Print `shout.apply("hi")`, `isLong.test("java")` and `add.apply(2, 3)`.',
    starter: ``,
    solution: `UnaryOperator<String> shout = s -> s.toUpperCase() + "!";
Predicate<String> isLong = s -> s.length() > 3;
BinaryOperator<Integer> add = Integer::sum;
System.out.println(shout.apply("hi"));
System.out.println(isLong.test("java"));
System.out.println(add.apply(2, 3));
`,
    wrapPrefix: 'import java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [
      has('UnaryOperator', 'UnaryOperator\\s*<\\s*String\\s*>\\s+shout', 'UnaryOperator<String> shout = …'),
      has('Method reference', 'Integer::sum', 'Integer::sum'),
    ],
    tests: [{name: 'three calls', equals: 'HI!\ntrue\n5'}],
  },
  {
    id: 'ej3-method-ref',
    api: 'ej-enums',
    lesson: 'ej-3',
    title: 'Method references (Items 42–43)',
    prompt:
      'Sort `words` by length, then alphabetically, using `Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())`. No anonymous class. Print the list.',
    starter: ``,
    solution: `words.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));
System.out.println(words);
`,
    ...wrapUtil('        List<String> words = new ArrayList<>(List.of("pear", "fig", "apple", "kiwi", "date"));\n'),
    sourceChecks: [
      has('String::length', 'String::length', 'Comparator.comparingInt(String::length)'),
      not('No anonymous class', 'new\\s+Comparator', 'no anonymous Comparator'),
    ],
    tests: [{name: 'sorted', equals: '[fig, date, kiwi, pear, apple]'}],
  },
  {
    id: 'ej3-collectors',
    api: 'ej-enums',
    lesson: 'ej-3',
    title: 'Side-effect-free streams (Item 46)',
    prompt:
      'Build `Map<Character, Long> freq` from `words` **with a collector**, not `forEach` + `put`: group by first letter into a `TreeMap` and count with `Collectors.counting()`. Print it.',
    starter: ``,
    solution: `Map<Character, Long> freq = words.stream()
        .collect(Collectors.groupingBy(w -> w.charAt(0), TreeMap::new, Collectors.counting()));
System.out.println(freq);
`,
    wrapPrefix:
      'import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = List.of("apple", "avocado", "banana", "cherry", "blueberry", "apricot");\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [
      has('groupingBy', 'groupingBy', 'Collectors.groupingBy(…, TreeMap::new, Collectors.counting())'),
      not('No forEach side effects', 'forEach', 'collect, do not forEach'),
    ],
    tests: [{name: 'counts', equals: '{a=3, b=2, c=1}'}],
  },
];

// ------------------------------------------------------------------ ej-4 · Items 49–68

const ej4 = [
  {
    id: 'ej4-validate',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'Check parameters (Item 49)',
    prompt:
      'Write `static String repeat(String s, int times)` that [[red:fails fast]]: `Objects.requireNonNull(s, "s")` and `IllegalArgumentException("times < 0: " + times)` for a negative count.',
    starter: ``,
    solution: `static String repeat(String s, int times) {
    Objects.requireNonNull(s, "s");
    if (times < 0) throw new IllegalArgumentException("times < 0: " + times);
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < times; i++) sb.append(s);
    return sb.toString();
}
`,
    ...wrapFns(
      '        System.out.println(repeat("ab", 3));\n        try { repeat(null, 1); } catch (NullPointerException e) { System.out.println("NPE " + e.getMessage()); }\n        try { repeat("x", -2); } catch (IllegalArgumentException e) { System.out.println("IAE " + e.getMessage()); }\n',
    ),
    sourceChecks: [has('requireNonNull', 'Objects\\.requireNonNull', 'Objects.requireNonNull(s, "s")')],
    tests: [{name: 'three calls', equals: 'ababab\nNPE s\nIAE times < 0: -2'}],
  },
  {
    id: 'ej4-defensive',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'Defensive copies (Item 50)',
    prompt:
      'Write `static final class Team` whose constructor stores a **copy** of the members list, and whose `members()` returns an **unmodifiable view**. Changing the caller\'s list must not change the team.',
    starter: ``,
    solution: `static final class Team {
    private final List<String> members;

    Team(List<String> members) {
        this.members = new ArrayList<>(members);
    }

    List<String> members() {
        return Collections.unmodifiableList(members);
    }
}
`,
    ...wrapFns(
      '        List<String> input = new ArrayList<>(List.of("ana", "ben"));\n        Team t = new Team(input);\n        input.add("eve");\n        System.out.println(t.members());\n        try { t.members().add("mallory"); } catch (UnsupportedOperationException e) { System.out.println("read-only"); }\n',
    ),
    sourceChecks: [
      has('Copies input', 'new\\s+ArrayList\\s*<\\s*>\\s*\\(\\s*members\\s*\\)|List\\.copyOf', 'this.members = new ArrayList<>(members);'),
      has('Unmodifiable view', 'unmodifiableList|List\\.copyOf', 'Collections.unmodifiableList(members)'),
    ],
    tests: [{name: 'safe', equals: '[ana, ben]\nread-only'}],
  },
  {
    id: 'ej4-empty',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'Empty, not null (Item 54)',
    prompt:
      'Write `static List<String> inStock(Map<String, Integer> stock)` returning the names with quantity > 0, or an **empty list** (never `null`), so callers can loop without null checks.',
    starter: ``,
    solution: `static List<String> inStock(Map<String, Integer> stock) {
    List<String> out = new ArrayList<>();
    for (Map.Entry<String, Integer> e : stock.entrySet()) {
        if (e.getValue() > 0) out.add(e.getKey());
    }
    return out;
}
`,
    ...wrapFns(
      '        System.out.println(inStock(new TreeMap<>(Map.of("tea", 3, "jam", 0, "oat", 9))));\n        for (String s : inStock(Map.of("jam", 0))) System.out.println(s);\n        System.out.println(inStock(Map.of()).size());\n',
    ),
    sourceChecks: [not('No return null', 'return\\s+null', 'return an empty list')],
    tests: [{name: 'lists', equals: '[oat, tea]\n0'}],
  },
  {
    id: 'ej4-optional',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'Optional results (Item 55)',
    prompt:
      'Write `static Optional<String> longest(List<String> words)`: `Optional.empty()` for an empty list, otherwise `Optional.of` the longest word. `main` uses `orElse`.',
    starter: ``,
    solution: `static Optional<String> longest(List<String> words) {
    if (words.isEmpty()) return Optional.empty();
    String best = words.get(0);
    for (String w : words) if (w.length() > best.length()) best = w;
    return Optional.of(best);
}
`,
    ...wrapFns(
      '        System.out.println(longest(List.of("a", "abcd", "ab")).orElse("none"));\n        System.out.println(longest(List.of()).orElse("none"));\n',
    ),
    sourceChecks: [
      has('Returns Optional', 'static\\s+Optional\\s*<\\s*String\\s*>\\s+longest', 'static Optional<String> longest(…)'),
      has('Optional.empty', 'Optional\\.empty\\(\\)', 'Optional.empty()'),
    ],
    tests: [{name: 'abcd / none', equals: 'abcd\nnone'}],
  },
  {
    id: 'ej4-varargs',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'Varargs with a required first (Item 53)',
    prompt:
      'Write `static int min(int first, int... rest)`. Requiring `first` makes "no arguments" a **compile** error instead of a runtime one.',
    starter: ``,
    solution: `static int min(int first, int... rest) {
    int m = first;
    for (int x : rest) m = Math.min(m, x);
    return m;
}
`,
    ...wrapFns('        System.out.println(min(7));\n        System.out.println(min(7, 3, 9, -2));\n'),
    sourceChecks: [has('first + varargs', 'min\\s*\\(\\s*int\\s+first\\s*,\\s*int\\s*\\.\\.\\.\\s*rest\\s*\\)', 'static int min(int first, int... rest)')],
    tests: [{name: '7 -2', equals: '7\n-2'}],
  },
  {
    id: 'ej4-bigdecimal',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'Exact money (Item 60)',
    prompt:
      'With $1.00, how many 10¢ candies can you buy, and what is left? Declare `BigDecimal funds = new BigDecimal("1.00");` and subtract `new BigDecimal("0.10")` while funds ≥ price. (With `double` you would end up with 0.0999999…)',
    starter: ``,
    solution: `BigDecimal funds = new BigDecimal("1.00");
BigDecimal price = new BigDecimal("0.10");
int items = 0;
while (funds.compareTo(price) >= 0) {
    funds = funds.subtract(price);
    items++;
}
System.out.println(items + " items, change " + funds);
`,
    wrapPrefix: 'import java.math.BigDecimal;\n\npublic class Main {\n    public static void main(String[] args) {\n',
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [
      has('String constructor', 'new\\s+BigDecimal\\s*\\(\\s*"1\\.00"\\s*\\)', 'new BigDecimal("1.00")'),
      not('No double', '\\bdouble\\b', 'no double'),
    ],
    tests: [{name: 'exact', equals: '10 items, change 0.00'}],
  },
  {
    id: 'ej4-stringbuilder',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'StringBuilder, not += (Item 63)',
    prompt:
      'Declare `StringBuilder sb = new StringBuilder();` and append 0 to 9 separated by commas (no trailing comma). `+=` in a loop copies the whole string every time, which is O(n²).',
    starter: ``,
    solution: `StringBuilder sb = new StringBuilder();
for (int i = 0; i < 10; i++) {
    if (i > 0) sb.append(',');
    sb.append(i);
}
System.out.println(sb);
`,
    ...wrapUtil(''),
    sourceChecks: [
      has('Declares sb', '\\bStringBuilder\\s+sb\\s*=\\s*new\\s+StringBuilder', 'StringBuilder sb = new StringBuilder();'),
      not('No +=', '\\+=', 'append instead of +='),
    ],
    tests: [{name: 'csv', equals: '0,1,2,3,4,5,6,7,8,9'}],
  },
  {
    id: 'ej4-interface-type',
    api: 'ej-methods',
    lesson: 'ej-4',
    title: 'Refer to objects by interfaces (Item 64)',
    prompt:
      'Declare `Set<String> seen = new LinkedHashSet<>();` (interface type on the left, so the implementation can change later). Add every word, then print `seen`, which keeps first-seen order with no duplicates.',
    starter: ``,
    solution: `Set<String> seen = new LinkedHashSet<>();
for (String w : words) seen.add(w);
System.out.println(seen);
`,
    ...wrapUtil('        String[] words = "to be or not to be".split(" ");\n'),
    sourceChecks: [has('Interface type', '\\bSet\\s*<\\s*String\\s*>\\s+seen\\s*=\\s*new\\s+LinkedHashSet', 'Set<String> seen = new LinkedHashSet<>();')],
    tests: [{name: 'order', equals: '[to, be, or, not]'}],
  },
];

// ------------------------------------------------------------------ ej-5 · Items 69–81

const ej5 = [
  {
    id: 'ej5-checked',
    api: 'ej-exceptions',
    lesson: 'ej-5',
    title: 'Checked exception with data (Items 70, 75)',
    prompt:
      'Write `static class InsufficientFundsException extends Exception` holding the `shortfall` (with a getter), and `static void withdraw(int balance, int amount) throws InsufficientFundsException`, which throws when amount > balance. The caller can **recover** using `getShortfall()`.',
    starter: ``,
    solution: `static class InsufficientFundsException extends Exception {
    private final int shortfall;

    InsufficientFundsException(int shortfall) {
        super("short by " + shortfall);
        this.shortfall = shortfall;
    }

    int getShortfall() { return shortfall; }
}

static void withdraw(int balance, int amount) throws InsufficientFundsException {
    if (amount > balance) throw new InsufficientFundsException(amount - balance);
    System.out.println("ok");
}
`,
    ...wrapFns(
      '        withdraw(100, 30);\n        try {\n            withdraw(100, 130);\n        } catch (InsufficientFundsException e) {\n            System.out.println(e.getMessage() + ", top up " + e.getShortfall());\n        }\n',
    ),
    sourceChecks: [
      has('Checked', 'extends\\s+Exception\\b', 'extends Exception'),
      has('throws clause', 'throws\\s+InsufficientFundsException', 'throws InsufficientFundsException'),
    ],
    tests: [{name: 'recover', equals: 'ok\nshort by 30, top up 30'}],
  },
  {
    id: 'ej5-translate',
    api: 'ej-exceptions',
    lesson: 'ej-5',
    title: 'Exception translation (Item 73)',
    prompt:
      'Write `static int port(String raw)` that parses the port. Catch `NumberFormatException` and throw `ConfigException("bad port: " + raw, e)`, a higher-level exception that **keeps the cause**.',
    starter: ``,
    solution: `static int port(String raw) {
    try {
        return Integer.parseInt(raw);
    } catch (NumberFormatException e) {
        throw new ConfigException("bad port: " + raw, e);
    }
}
`,
    wrapPrefix:
      'public class Main {\n    static class ConfigException extends RuntimeException {\n        ConfigException(String msg, Throwable cause) { super(msg, cause); }\n    }\n\n',
    wrapSuffix:
      '\n    public static void main(String[] args) {\n        System.out.println(port("8080"));\n        try {\n            port("80a");\n        } catch (ConfigException e) {\n            System.out.println(e.getMessage() + " / cause " + e.getCause().getClass().getSimpleName());\n        }\n    }\n}\n',
    sourceChecks: [has('Chains cause', 'new\\s+ConfigException\\s*\\([^;]*,\\s*e\\s*\\)', 'throw new ConfigException(msg, e);')],
    tests: [{name: 'translated', equals: '8080\nbad port: 80a / cause NumberFormatException'}],
  },
  {
    id: 'ej5-atomic',
    api: 'ej-exceptions',
    lesson: 'ej-5',
    title: 'Failure atomicity (Item 76)',
    prompt:
      'Finish `pop()` on the array stack: check `size == 0` **before** changing anything, and throw `EmptyStackException`. Also null out the popped slot (Item 7). After the failed pop, `size` must still be 0.',
    starter: ``,
    solution: `Object pop() {
    if (size == 0) throw new EmptyStackException();
    Object result = elements[--size];
    elements[size] = null;
    return result;
}
`,
    wrapPrefix:
      'import java.util.*;\n\npublic class Main {\n    static class ArrayStack {\n        Object[] elements = new Object[8];\n        int size = 0;\n        void push(Object o) { elements[size++] = o; }\n',
    wrapSuffix:
      '    }\n\n    public static void main(String[] args) {\n        ArrayStack s = new ArrayStack();\n        s.push("x");\n        System.out.println(s.pop() + " " + s.elements[0]);\n        try { s.pop(); } catch (EmptyStackException e) { System.out.println("empty, size " + s.size); }\n    }\n}\n',
    sourceChecks: [has('Checks first', 'if\\s*\\(\\s*size\\s*==\\s*0\\s*\\)', 'if (size == 0) throw new EmptyStackException();')],
    tests: [{name: 'atomic', equals: 'x null\nempty, size 0'}],
  },
  {
    id: 'ej5-standard',
    api: 'ej-exceptions',
    lesson: 'ej-5',
    title: 'Standard exceptions (Item 72)',
    prompt:
      'Write `static int at(int[] a, int i)` that throws `IndexOutOfBoundsException("Index: " + i + ", Length: " + a.length)` (a standard exception with [[orange:failure-capture]] detail) when `i` is out of range.',
    starter: ``,
    solution: `static int at(int[] a, int i) {
    if (i < 0 || i >= a.length) {
        throw new IndexOutOfBoundsException("Index: " + i + ", Length: " + a.length);
    }
    return a[i];
}
`,
    ...wrapFns(
      '        int[] a = {4, 5, 6};\n        System.out.println(at(a, 1));\n        try { at(a, 7); } catch (IndexOutOfBoundsException e) { System.out.println(e.getMessage()); }\n',
      '',
    ),
    sourceChecks: [has('IndexOutOfBoundsException', 'new\\s+IndexOutOfBoundsException\\s*\\(', 'throw new IndexOutOfBoundsException(…)')],
    tests: [{name: 'message', equals: '5\nIndex: 7, Length: 3'}],
  },
  {
    id: 'ej5-volatile',
    api: 'ej-exceptions',
    lesson: 'ej-5',
    title: 'Synchronize shared data (Item 78)',
    prompt:
      'A background thread loops `while (!stopRequested)`. Declare `private static volatile boolean stopRequested;` so the main thread\'s write is **visible** to it. Without `volatile`, the loop may never stop.',
    starter: ``,
    solution: `private static volatile boolean stopRequested;
`,
    ...wrapFns(
      '        Thread bg = new Thread(() -> {\n            long i = 0;\n            while (!stopRequested) i++;\n        });\n        bg.start();\n        Thread.sleep(100);\n        stopRequested = true;\n        bg.join(2000);\n        System.out.println(bg.isAlive() ? "still running" : "stopped");\n',
      CONC,
    ),
    sourceChecks: [has('volatile', 'static\\s+volatile\\s+boolean\\s+stopRequested', 'private static volatile boolean stopRequested;')],
    tests: [{name: 'stops', equals: 'stopped'}],
  },
  {
    id: 'ej5-executor',
    api: 'ej-exceptions',
    lesson: 'ej-5',
    title: 'Executors, not raw threads (Item 80)',
    prompt:
      'Declare `ExecutorService pool = Executors.newFixedThreadPool(3);`. Build a `List<Callable<Integer>>` whose tasks return `n * n` for n = 1…4, `invokeAll` them, sum the `Future` results, print the sum, then `shutdown()`.',
    starter: ``,
    solution: `ExecutorService pool = Executors.newFixedThreadPool(3);
List<Callable<Integer>> tasks = new ArrayList<>();
for (int n = 1; n <= 4; n++) {
    int k = n;
    tasks.add(() -> k * k);
}
int sum = 0;
for (Future<Integer> f : pool.invokeAll(tasks)) sum += f.get();
System.out.println(sum);
pool.shutdown();
`,
    wrapPrefix: `${CONC}public class Main {\n    public static void main(String[] args) throws Exception {\n`,
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [
      has('Thread pool', 'Executors\\.newFixedThreadPool', 'Executors.newFixedThreadPool(3)'),
      has('invokeAll', 'invokeAll', 'pool.invokeAll(tasks)'),
      not('No raw Thread', 'new\\s+Thread\\s*\\(', 'use the executor'),
    ],
    tests: [{name: '30', equals: '30'}],
  },
  {
    id: 'ej5-concurrent-map',
    api: 'ej-exceptions',
    lesson: 'ej-5',
    title: 'Concurrency utilities (Item 81)',
    prompt:
      'Declare `ConcurrentMap<String, Integer> hits = new ConcurrentHashMap<>();`. Four threads each record "home" 1000 times with `hits.merge("home", 1, Integer::sum)`, which is **atomic**, with no `synchronized` and no `wait`/`notify`. Print `hits`.',
    starter: ``,
    solution: `ConcurrentMap<String, Integer> hits = new ConcurrentHashMap<>();
List<Thread> ts = new ArrayList<>();
for (int t = 0; t < 4; t++) {
    Thread th = new Thread(() -> {
        for (int i = 0; i < 1000; i++) hits.merge("home", 1, Integer::sum);
    });
    ts.add(th);
    th.start();
}
for (Thread th : ts) th.join();
System.out.println(hits);
`,
    wrapPrefix: `${CONC}public class Main {\n    public static void main(String[] args) throws Exception {\n`,
    wrapSuffix: '\n    }\n}\n',
    sourceChecks: [
      has('ConcurrentHashMap', 'new\\s+ConcurrentHashMap', 'new ConcurrentHashMap<>()'),
      has('merge', '\\.merge\\s*\\(', 'hits.merge("home", 1, Integer::sum)'),
      not('No synchronized', 'synchronized', 'the map handles it'),
    ],
    tests: [{name: '4000', equals: '{home=4000}'}],
  },
];

// ------------------------------------------------------------------ ej-6 · Items 82–90

const ej6 = [
  {
    id: 'ej6-holder',
    api: 'ej-serial',
    lesson: 'ej-6',
    title: 'Holder-class lazy init (Item 83)',
    prompt:
      'Lazily create the expensive static `Heavy` with the **holder class** idiom: `private static class Holder { static final Heavy INSTANCE = new Heavy(); }` and `static Heavy heavy()` returning it. Heavy must be built only on the first call.',
    starter: ``,
    solution: `private static class Holder {
    static final Heavy INSTANCE = new Heavy();
}

static Heavy heavy() {
    return Holder.INSTANCE;
}
`,
    wrapPrefix:
      'public class Main {\n    static class Heavy {\n        Heavy() { System.out.println("built"); }\n        int value() { return 42; }\n    }\n\n',
    wrapSuffix:
      '\n    public static void main(String[] args) {\n        System.out.println("start");\n        System.out.println(heavy().value());\n        System.out.println(heavy() == heavy());\n    }\n}\n',
    sourceChecks: [has('Holder class', 'static\\s+class\\s+Holder', 'private static class Holder { … }')],
    tests: [{name: 'lazy', equals: 'start\nbuilt\n42\ntrue'}],
  },
  {
    id: 'ej6-dcl',
    api: 'ej-serial',
    lesson: 'ej-6',
    title: 'Double-checked locking (Item 83)',
    prompt:
      'Lazily initialize the **instance** field with double-checked locking: `private volatile String field;` and `getField()`, which checks, synchronizes on `this`, checks again, then computes. Eight threads call it, and `compute()` must run once.',
    starter: ``,
    solution: `private volatile String field;

String getField() {
    String result = field;
    if (result == null) {
        synchronized (this) {
            result = field;
            if (result == null) field = result = compute();
        }
    }
    return result;
}
`,
    wrapPrefix: `${CONC}public class Main {\n    final AtomicInteger computed = new AtomicInteger();\n    String compute() { computed.incrementAndGet(); return "value"; }\n\n`,
    wrapSuffix:
      '\n    public static void main(String[] args) throws Exception {\n        Main m = new Main();\n        List<Thread> ts = new ArrayList<>();\n        for (int i = 0; i < 8; i++) { Thread t = new Thread(m::getField); ts.add(t); t.start(); }\n        for (Thread t : ts) t.join();\n        System.out.println(m.getField() + " computed " + m.computed.get());\n    }\n}\n',
    sourceChecks: [
      has('volatile field', 'private\\s+volatile\\s+String\\s+field', 'private volatile String field;'),
      has('synchronized block', 'synchronized\\s*\\(\\s*this\\s*\\)', 'synchronized (this) { … }'),
    ],
    tests: [{name: 'once', equals: 'value computed 1'}],
  },
  {
    id: 'ej6-transient',
    api: 'ej-serial',
    lesson: 'ej-6',
    title: 'transient fields (Items 86–87)',
    prompt:
      'Write `static class User implements Serializable` with `name`, a **transient** `password`, and a `private static final long serialVersionUID = 1L;`. After a round trip, the name survives and the password is `null`.',
    starter: ``,
    solution: `static class User implements Serializable {
    private static final long serialVersionUID = 1L;
    final String name;
    transient String password;

    User(String name, String password) {
        this.name = name;
        this.password = password;
    }
}
`,
    ...wrapSer('        User u = (User) de(ser(new User("ana", "s3cret")));\n        System.out.println(u.name + " " + u.password);\n'),
    sourceChecks: [
      has('transient', '\\btransient\\s+String\\s+password', 'transient String password;'),
      has('serialVersionUID', 'serialVersionUID', 'private static final long serialVersionUID = 1L;'),
    ],
    tests: [{name: 'password dropped', equals: 'ana null'}],
  },
  {
    id: 'ej6-readobject',
    api: 'ej-serial',
    lesson: 'ej-6',
    title: 'Defensive readObject (Item 88)',
    prompt:
      'Deserialization **skips constructors**, so `Range` must re-check its invariant. Write `private void readObject(ObjectInputStream in)` that calls `in.defaultReadObject()` and throws `InvalidObjectException("lo > hi")` when `lo > hi`.',
    starter: ``,
    solution: `private void readObject(ObjectInputStream in) throws IOException, ClassNotFoundException {
    in.defaultReadObject();
    if (lo > hi) throw new InvalidObjectException("lo > hi");
}
`,
    wrapPrefix: `${SER}public class Main {\n${SER_HELPERS}    static class Range implements Serializable {\n        private static final long serialVersionUID = 1L;\n        int lo, hi;\n        Range(int lo, int hi) {\n            if (lo > hi) throw new IllegalArgumentException("lo > hi");\n            this.lo = lo;\n            this.hi = hi;\n        }\n\n`,
    wrapSuffix:
      '    }\n\n    public static void main(String[] args) throws Exception {\n        Range ok = (Range) de(ser(new Range(1, 5)));\n        System.out.println(ok.lo + ".." + ok.hi);\n        Range bad = new Range(1, 5);\n        bad.lo = 9;                      // simulate tampered bytes\n        try {\n            de(ser(bad));\n            System.out.println("accepted broken Range!");\n        } catch (InvalidObjectException e) {\n            System.out.println("rejected: " + e.getMessage());\n        }\n    }\n}\n',
    sourceChecks: [
      has('defaultReadObject', 'defaultReadObject', 'in.defaultReadObject();'),
      has('InvalidObjectException', 'new\\s+InvalidObjectException', 'throw new InvalidObjectException("lo > hi");'),
    ],
    tests: [{name: 'validated', equals: '1..5\nrejected: lo > hi'}],
  },
  {
    id: 'ej6-enum-instance',
    api: 'ej-serial',
    lesson: 'ej-6',
    title: 'Enum for instance control (Item 89)',
    prompt:
      'Write `enum Elvis { INSTANCE; ... }` with `String sing()` returning "♪". Serializing an enum and reading it back gives the **same** constant, so no `readResolve` is needed.',
    starter: ``,
    solution: `enum Elvis {
    INSTANCE;

    String sing() { return "♪"; }
}
`,
    ...wrapSer('        Elvis copy = (Elvis) de(ser(Elvis.INSTANCE));\n        System.out.println((copy == Elvis.INSTANCE) + " " + copy.sing());\n'),
    sourceChecks: [has('enum Elvis', 'enum\\s+Elvis\\s*\\{\\s*INSTANCE', 'enum Elvis { INSTANCE; … }')],
    tests: [{name: 'same instance', equals: 'true ♪'}],
  },
  {
    id: 'ej6-proxy',
    api: 'ej-serial',
    lesson: 'ej-6',
    title: 'Serialization proxy (Item 90)',
    prompt:
      'Give the immutable `Period` a `private static class SerializationProxy implements Serializable` (copying start/end, whose `readResolve()` returns `new Period(start, end)`, going through the **constructor**), plus `private Object writeReplace()` returning a proxy.',
    starter: ``,
    solution: `private Object writeReplace() {
    return new SerializationProxy(this);
}

private static class SerializationProxy implements Serializable {
    private static final long serialVersionUID = 1L;
    private final int start, end;

    SerializationProxy(Period p) {
        start = p.start;
        end = p.end;
    }

    private Object readResolve() {
        return new Period(start, end);
    }
}
`,
    wrapPrefix: `${SER}public class Main {\n${SER_HELPERS}    static final class Period implements Serializable {\n        private final int start, end;\n        Period(int start, int end) {\n            if (start > end) throw new IllegalArgumentException(start + " > " + end);\n            this.start = start;\n            this.end = end;\n            System.out.println("constructor " + start + "-" + end);\n        }\n\n`,
    wrapSuffix:
      '    }\n\n    public static void main(String[] args) throws Exception {\n        Period copy = (Period) de(ser(new Period(3, 8)));\n        System.out.println(copy.start + "-" + copy.end);\n    }\n}\n',
    sourceChecks: [
      has('writeReplace', 'Object\\s+writeReplace\\s*\\(', 'private Object writeReplace()'),
      has('readResolve', 'Object\\s+readResolve\\s*\\(', 'private Object readResolve()'),
    ],
    tests: [{name: 'via constructor', equals: 'constructor 3-8\nconstructor 3-8\n3-8'}],
  },
];

export const CHALLENGES = [...ej1, ...ej2, ...ej3, ...ej4, ...ej5, ...ej6];
