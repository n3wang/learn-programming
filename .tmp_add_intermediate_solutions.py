from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
LESSONS = ROOT / 'java' / 'intermediate-lessons'

SOLUTIONS = {
    'lesson-1a-static-factories-builders.mdx': {
        'valueOf factory': [
            ('return null; // TODO', 'return ok ? Status.OK : Status.ERR;'),
        ],
        'tiny NutritionFacts builder': [
            ('return this; // TODO store val and return this', 'calories = val;\n                return this;'),
            ('return null; // TODO', 'return new NutritionFacts(this);'),
        ],
        'Elvis singleton': [
            ('public static final Elvis INSTANCE = null; // TODO new Elvis()', 'public static final Elvis INSTANCE = new Elvis();'),
            ('// TODO count constructions', 'constructions++;'),
        ],
        'noninstantiable Mathish': [
            ('// TODO private constructor', 'private Mathish() {\n            throw new AssertionError();\n        }'),
            ('return 0; // TODO', 'return n < 0 ? -n : n;'),
        ],
    },
    'lesson-2-objects-leaks-try-with-resources.mdx': {
        'cached Pattern': [
            ('// TODO static Pattern DIGITS', r'private static final Pattern DIGITS = Pattern.compile("^\\d+$");'),
            ('return false; // TODO', 'return DIGITS.matcher(s).matches();'),
        ],
        'Stack pop nulls the slot': [
            ('return elements[--size]; // TODO also null the slot', 'Object result = elements[--size];\n            elements[size] = null;\n            return result;'),
        ],
        'try-with-resources AutoCloseable': [
            ('public void work() {\n            // TODO\n        }', 'public void work() {\n            if (closed) throw new IllegalStateException();\n            log.append("w");\n        }'),
            ('public void close() {\n            // TODO\n        }', 'public void close() {\n            closed = true;\n            log.append("c");\n        }'),
        ],
        'sum with long': [
            ('Long sum = 0L; // TODO fix the type and loop\n        return sum;', 'long sum = 0L;\n        for (int i = 1; i <= n; i++) sum += i;\n        return sum;'),
        ],
    },
    'lesson-4a-classes-and-interfaces.mdx': {
        'immutable Complex plus': [
            ('return null; // TODO new Complex(...)', 'return new Complex(re + c.re, im + c.im);'),
        ],
        'interface default method': [
            ('return false; // TODO size() == 0', 'return size() == 0;'),
        ],
        'forwarding size': [
            ('return false; // TODO count then forward', 'adds++;\n            return list.add(e);'),
            ('return 0; // TODO forward', 'return list.size();'),
        ],
        'values() clones': [
            ('return PRIVATE; // TODO return a clone', 'return PRIVATE.clone();'),
        ],
    },
    'lesson-4b-interfaces-and-nested-classes.mdx': {
        'constant utility class': [
            ('public static final double AVOGADROS_NUMBER = 6.022e23;', 'public static final double AVOGADROS_NUMBER = 6.022e23;\n\n        private PhysicalConstants() {\n            throw new AssertionError();\n        }'),
            ('return 0; // TODO', 'return AVOGADROS_NUMBER * mols;'),
        ],
        'figure hierarchy area': [
            ('return 0; // TODO', 'return Math.PI * radius * radius;'),
            ('return 0; // TODO', 'return length * width;'),
        ],
        'static nested pair': [
            ('return 0; // TODO', 'return a + b;'),
        ],
        'square is-a rectangle': [
            ('return 0; // TODO', 'return length * width;'),
            ('super(0, 0); // TODO pass side to super correctly', 'super(side, side);'),
        ],
    },
}

for filename, exercises in SOLUTIONS.items():
    path = LESSONS / filename
    text = path.read_text(encoding='utf-8')
    used = set()

    def add_solution(match):
        block = match.group(0)
        title_match = re.search(r'\btitle="([^"]+)"', block)
        if not title_match:
            return block
        title = title_match.group(1)
        if title not in exercises:
            return block
        starter = re.search(r'(?m)^([ \t]*)starter=\{`([\s\S]*?)`\}', block)
        if not starter:
            raise RuntimeError(f'{filename}: no starter for {title}')
        solution = starter.group(2)
        for old, new in exercises[title]:
            if old not in solution:
                raise RuntimeError(f'{filename}: replacement not found for {title}: {old}')
            solution = solution.replace(old, new, 1)
        indent = starter.group(1)
        insertion = f'\n{indent}solution={{`{solution}`}}'
        block = block[:starter.end()] + insertion + block[starter.end():]
        used.add(title)
        return block

    text = re.sub(r'<CodeExercise\b[\s\S]*?^\s*/>', add_solution, text, flags=re.MULTILINE)
    missing = set(exercises) - used
    if missing:
        raise RuntimeError(f'{filename}: exercises not found: {sorted(missing)}')
    path.write_text(text, encoding='utf-8')
    print(f'{filename}: added {len(used)} solutions')
