"""Diagrams for the theory chapters (CtCI ch. 6, 7, 9, 11–17). Original drawings.

Run via scripts/gen_junior_svgs.py (it imports ALL_PART2 from here).
"""

from gen_junior_svgs import (Svg, INK, MUTED, BLUE, BLUE_S, ORANGE, ORANGE_S, GREEN, GREEN_S,
                             RED, RED_S, GREY, GREY_S, tree)

PURPLE = '#e5dbff'
PURPLE_S = '#7048e8'


def arrow_between(s, x1, y1, x2, y2, r1=0, r2=0, color=INK, dash=None, label=None, lab_dy=-8):
    dx, dy = x2 - x1, y2 - y1
    d = (dx * dx + dy * dy) ** 0.5 or 1
    s.line(x1 + dx / d * r1, y1 + dy / d * r1, x2 - dx / d * (r2 + 2), y2 - dy / d * (r2 + 2),
           color=color, arrow=True, dash=dash)
    if label:
        s.text((x1 + x2) / 2, (y1 + y2) / 2 + lab_dy, label, 11, color=MUTED)


# ------------------------------------------------------------------ ch 6 math

def sieve():
    s = Svg(640, 330)
    s.text(320, 18, 'Sieve of Eratosthenes up to 50: cross out multiples of each prime', 14, weight='bold')
    def first_factor(n):
        for p in (2, 3, 5, 7):
            if n % p == 0 and n != p:
                return p
        return None
    cols = {2: (RED, RED_S), 3: (ORANGE, ORANGE_S), 5: (PURPLE, PURPLE_S), 7: (GREY, GREY_S)}
    for n in range(1, 51):
        r, c = (n - 1) // 10, (n - 1) % 10
        x, y = 40 + c * 56, 40 + r * 48
        f = first_factor(n)
        if n == 1:
            s.box(x, y, 50, 40, '1', GREY, GREY_S, 13, color=MUTED)
        elif f:
            fill, st = cols[f]
            s.box(x, y, 50, 40, str(n), fill, st, 13, color=MUTED)
            s.line(x + 8, y + 32, x + 42, y + 8, color=st, sw=1.2)
        else:
            s.box(x, y, 50, 40, str(n), GREEN, GREEN_S, 14)
    s.text(320, 296, 'green = prime · red = crossed by 2 · orange = by 3 · purple = by 5 · grey = by 7', 12, color=MUTED)
    s.text(320, 316, 'Only primes up to √50 ≈ 7 need to cross anything out.', 12, color=MUTED)
    s.save('sieve.svg')


def probability():
    s = Svg(660, 250)
    s.text(330, 18, 'Independent vs mutually exclusive events', 14, weight='bold')
    s.add(f'<circle cx="130" cy="125" r="70" fill="{BLUE}" fill-opacity="0.75" stroke="{BLUE_S}" stroke-width="1.6"/>')
    s.add(f'<circle cx="210" cy="125" r="70" fill="{ORANGE}" fill-opacity="0.65" stroke="{ORANGE_S}" stroke-width="1.6"/>')
    s.text(95, 125, 'A', 16, weight='bold')
    s.text(245, 125, 'B', 16, weight='bold')
    s.text(170, 125, 'A∩B', 12, weight='bold')
    s.text(170, 216, 'P(A and B) = P(A)·P(B) if independent', 12, mono=True)
    s.text(170, 236, 'P(A or B) = P(A) + P(B) − P(A and B)', 12, mono=True)
    s.add(f'<circle cx="430" cy="125" r="60" fill="{BLUE}" fill-opacity="0.75" stroke="{BLUE_S}" stroke-width="1.6"/>')
    s.add(f'<circle cx="575" cy="125" r="60" fill="{ORANGE}" fill-opacity="0.65" stroke="{ORANGE_S}" stroke-width="1.6"/>')
    s.text(430, 125, 'A', 16, weight='bold')
    s.text(575, 125, 'B', 16, weight='bold')
    s.text(502, 216, 'mutually exclusive: no overlap', 12, mono=True)
    s.text(502, 236, 'P(A or B) = P(A) + P(B)', 12, mono=True)
    s.save('probability.svg')


def egg_drop():
    s = Svg(620, 300)
    s.text(310, 18, 'Egg drop (100 floors, 2 eggs): shrink each jump by one', 14, weight='bold')
    x0, y0 = 60, 270
    s.line(x0, y0, x0 + 520, y0)
    jumps = [14, 27, 39, 50, 60, 69, 77, 84, 90, 95, 99, 100]
    for i, f in enumerate(jumps):
        x = x0 + f * 5.1
        h = 20 + i * 11
        s.line(x, y0, x, y0 - h, color=ORANGE_S, sw=2)
        s.circle(x, y0 - h - 10, 10, '', ORANGE, ORANGE_S)
        if f != 99:
            s.text(x, y0 + 14, str(f), 10, color=MUTED)
    s.text(310, 48, 'Egg 1 jumps 14, 13, 12, … floors. When it breaks, egg 2 walks up one floor at a time.', 11, color=MUTED)
    s.text(310, 66, 'Every path costs at most 14 drops, because each extra jump leaves one fewer step for egg 2.', 11, color=MUTED)
    s.save('egg-drop.svg')


# ------------------------------------------------------------------ ch 7 OOD

def uml_class(s, x, y, w, name, fields, methods, fill=BLUE, stroke=BLUE_S, abstract=False):
    h = 28 + 18 * len(fields) + 18 * len(methods) + 10
    s.rect(x, y, w, h, '#ffffff', stroke)
    s.rect(x, y, w, 28, fill, stroke)
    s.text(x + w / 2, y + 15, ('«abstract» ' if abstract else '') + name, 13, weight='bold')
    yy = y + 44
    for f in fields:
        s.text(x + 8, yy, f, 11, anchor='start', mono=True)
        yy += 18
    s.line(x, yy - 9, x + w, yy - 9, color=stroke, sw=1)
    yy += 4
    for m in methods:
        s.text(x + 8, yy, m, 11, anchor='start', mono=True)
        yy += 18
    return h


def ood_classes():
    s = Svg(720, 330)
    s.text(360, 18, 'Object-oriented design: core objects and how they relate', 14, weight='bold')
    uml_class(s, 20, 50, 200, 'Deck', ['- cards: List<Card>', '- dealt: int'], ['+ shuffle()', '+ deal(n): Hand'])
    uml_class(s, 280, 50, 190, 'Card', ['- suit: Suit', '- value: int'], ['+ isAvailable()'], abstract=True)
    uml_class(s, 520, 50, 180, 'Hand', ['- cards: List<Card>'], ['+ score(): int', '+ add(Card)'])
    uml_class(s, 200, 220, 190, 'BlackJackCard', [], ['+ isAce()', '+ value(): int'], GREEN, GREEN_S)
    uml_class(s, 430, 220, 190, 'enum Suit', ['CLUB, DIAMOND,', 'HEART, SPADE'], [], PURPLE, PURPLE_S)
    s.path('M 220 95 L 278 95', arrow=True)
    s.text(249, 85, '1 → *', 11, color=MUTED)
    s.path('M 518 95 L 472 95', arrow=True)
    s.text(495, 85, 'has', 11, color=MUTED)
    s.line(295, 218, 350, 150, color=GREEN_S, arrow=True)
    s.text(300, 186, 'extends', 11, color=GREEN_S)
    s.line(525, 218, 420, 150, color=PURPLE_S, dash='5 4', arrow=True)
    s.text(500, 186, 'uses', 11, color=PURPLE_S)
    s.save('ood-classes.svg')


def design_patterns():
    s = Svg(680, 250)
    s.text(340, 18, 'Two patterns interviewers expect: Singleton and Factory Method', 14, weight='bold')
    uml_class(s, 30, 50, 260, 'Restaurant (Singleton)', ['- static instance: Restaurant', ], ['- Restaurant()   // private!', '+ static getInstance()'], ORANGE, ORANGE_S)
    s.text(160, 190, 'exactly one object, created on first use', 12, color=MUTED)
    uml_class(s, 380, 50, 270, 'CardGame (Factory Method)', [], ['+ static create(GameType t)', '   POKER → new PokerGame()', '   BLACKJACK → new BlackJackGame()'], PURPLE, PURPLE_S)
    s.text(515, 190, 'callers ask for a type, not a class', 12, color=MUTED)
    s.save('design-patterns.svg')


# ------------------------------------------------------------------ ch 9 system design

def architecture():
    s = Svg(720, 380)
    s.text(360, 18, 'A typical scalable web system', 15, weight='bold')
    for i in range(3):
        s.box(20, 70 + i * 70, 90, 40, f'client {i + 1}', GREY, GREY_S, 12, mono=False)
        arrow_between(s, 110, 90 + i * 70, 170, 160)
    s.box(170, 135, 100, 50, 'load balancer', ORANGE, ORANGE_S, 12, mono=False)
    for i in range(3):
        s.box(320, 60 + i * 80, 110, 44, f'app server {i + 1}', BLUE, BLUE_S, 12, mono=False)
        arrow_between(s, 270, 160, 320, 82 + i * 80)
        arrow_between(s, 430, 82 + i * 80, 490, 80, color=GREEN_S)
        arrow_between(s, 430, 82 + i * 80, 490, 190)
    s.box(490, 60, 100, 40, 'cache', GREEN, GREEN_S, 12, mono=False)
    s.box(490, 170, 100, 44, 'DB primary', PURPLE, PURPLE_S, 12, mono=False)
    s.box(620, 130, 90, 34, 'replica', PURPLE, PURPLE_S, 11, mono=False)
    s.box(620, 220, 90, 34, 'replica', PURPLE, PURPLE_S, 11, mono=False)
    arrow_between(s, 590, 190, 620, 147, dash='4 3')
    arrow_between(s, 590, 195, 620, 237, dash='4 3')
    s.box(320, 290, 110, 34, 'queue → workers', RED, RED_S, 11, mono=False)
    arrow_between(s, 375, 264, 375, 290, color=RED_S, dash='4 3')
    s.text(360, 350, 'Scale out: add servers behind the load balancer · read from replicas', 11, color=MUTED)
    s.text(360, 368, 'Cache hot reads · push slow jobs onto a queue', 11, color=MUTED)
    s.save('system-architecture.svg')


def sharding():
    s = Svg(720, 260)
    s.text(360, 18, 'Three ways to partition (shard) data', 14, weight='bold')
    s.text(120, 48, 'vertical (by feature)', 13, weight='bold', color=BLUE_S)
    for i, n in enumerate(['profiles', 'messages', 'photos']):
        s.box(40, 66 + i * 50, 160, 38, n + ' DB', BLUE, BLUE_S, 12, mono=False)
    s.text(360, 48, 'key / hash based', 13, weight='bold', color=ORANGE_S)
    s.box(290, 66, 140, 34, 'hash(userId) % 3', ORANGE, ORANGE_S, 12)
    for i in range(3):
        s.box(270 + i * 64, 150, 56, 38, f'S{i}', ORANGE, ORANGE_S, 12)
        arrow_between(s, 360, 100, 298 + i * 64, 150)
    s.text(360, 210, 'adding a shard reshuffles keys', 11, color=RED_S)
    s.text(600, 48, 'directory based', 13, weight='bold', color=PURPLE_S)
    s.box(530, 66, 140, 60, '', PURPLE, PURPLE_S)
    s.text(600, 82, 'lookup table', 12, weight='bold')
    s.text(600, 100, 'user 17 → S2', 11, mono=True)
    s.text(600, 116, 'user 42 → S0', 11, mono=True)
    for i in range(3):
        s.box(530 + i * 50, 150, 42, 38, f'S{i}', PURPLE, PURPLE_S, 12)
    arrow_between(s, 600, 126, 600, 150)
    s.text(600, 210, 'flexible, but the table is a', 11, color=MUTED)
    s.text(600, 226, 'bottleneck / single point of failure', 11, color=RED_S)
    s.save('sharding.svg')


def mapreduce():
    s = Svg(720, 250)
    s.text(360, 18, 'MapReduce word count', 14, weight='bold')
    docs = ['"a b a"', '"b c"', '"a c c"']
    for i, d in enumerate(docs):
        s.box(20, 50 + i * 60, 90, 38, d, GREY, GREY_S, 12)
        s.box(150, 50 + i * 60, 90, 38, 'Map', BLUE, BLUE_S, 12, mono=False)
        arrow_between(s, 110, 69 + i * 60, 150, 69 + i * 60)
    pairs = ['(a,1)(b,1)(a,1)', '(b,1)(c,1)', '(a,1)(c,1)(c,1)']
    for i, p in enumerate(pairs):
        s.text(320, 69 + i * 60, p, 11, mono=True)
    s.box(420, 75, 90, 120, '', ORANGE, ORANGE_S)
    s.text(465, 110, 'shuffle', 12, weight='bold')
    s.text(465, 130, 'group', 12, weight='bold')
    s.text(465, 150, 'by key', 12, weight='bold')
    for i in range(3):
        arrow_between(s, 395, 69 + i * 60, 420, 135)
    outs = [('a: [1,1,1]', 'a 3'), ('b: [1,1]', 'b 2'), ('c: [1,1,1]', 'c 3')]
    for i, (g, r) in enumerate(outs):
        s.text(560, 69 + i * 60, g, 11, mono=True)
        s.box(620, 50 + i * 60, 80, 38, r, GREEN, GREEN_S, 12)
        arrow_between(s, 510, 135, 525, 69 + i * 60)
    s.text(360, 236, 'Map: emit (key, value) pairs in parallel · Reduce: combine all values for one key', 11, color=MUTED)
    s.save('mapreduce.svg')


def latency():
    s = Svg(720, 200)
    s.text(330, 18, 'Bandwidth, throughput and latency (a conveyor belt)', 14, weight='bold')
    s.rect(40, 80, 560, 50, GREY, GREY_S, rx=25)
    for i in range(6):
        s.box(70 + i * 90, 88, 40, 34, '▣', ORANGE, ORANGE_S, 14)
    s.line(40, 150, 600, 150, color=BLUE_S, arrow=True, both=True)
    s.text(320, 166, 'latency = time for ONE item to travel end to end', 12, color=BLUE_S)
    s.line(615, 80, 615, 130, color=GREEN_S, both=True, arrow=True)
    s.text(625, 105, 'bandwidth', 11, color=GREEN_S, anchor='start')
    s.text(320, 60, 'throughput = items that actually arrive per second (≤ bandwidth)', 12, color=PURPLE_S)
    s.text(320, 190, 'A faster belt lowers latency; a wider belt raises bandwidth.', 11, color=MUTED)
    s.save('latency-throughput.svg')


# ------------------------------------------------------------------ ch 11 testing

def testing_kinds():
    s = Svg(700, 280)
    s.text(350, 18, 'What kind of test? Two axes interviewers ask about', 14, weight='bold')
    s.text(170, 50, 'box', 13, weight='bold')
    s.box(30, 66, 130, 90, '', GREY, GREY_S)
    s.text(95, 90, 'black box', 13, weight='bold')
    s.text(95, 112, 'inputs → outputs', 11, color=MUTED)
    s.text(95, 130, 'no code access', 11, color=MUTED)
    s.box(180, 66, 130, 90, '', '#ffffff', BLUE_S)
    s.text(245, 90, 'white box', 13, weight='bold', color=BLUE_S)
    s.text(245, 112, 'sees the code', 11, color=MUTED)
    s.text(245, 130, 'tests each branch', 11, color=MUTED)
    s.text(520, 50, 'scope (test pyramid)', 13, weight='bold')
    s.add(f'<polygon points="520,66 650,236 390,236" fill="{BLUE}" stroke="{BLUE_S}" stroke-width="1.6"/>')
    s.line(454, 150, 586, 150, color=BLUE_S)
    s.line(422, 194, 618, 194, color=BLUE_S)
    s.text(520, 118, 'end-to-end', 12, weight='bold')
    s.text(520, 175, 'integration', 12, weight='bold')
    s.text(520, 218, 'unit (many, fast)', 12, weight='bold')
    s.text(170, 190, 'manual vs automated:', 12, weight='bold')
    s.text(170, 210, 'automate repeatable checks;', 11, color=MUTED)
    s.text(170, 228, 'humans explore usability & surprises', 11, color=MUTED)
    s.text(350, 266, 'Few slow end-to-end tests at the top, lots of fast unit tests at the bottom.', 11, color=MUTED)
    s.save('testing-kinds.svg')


def test_cases():
    s = Svg(700, 262)
    s.text(350, 18, 'Test cases for sort(int[] a): cover each category', 14, weight='bold')
    cats = [
        ('normal', '[5, 1, 4]', GREEN, GREEN_S),
        ('extremes', '[] · [7] · huge array', ORANGE, ORANGE_S),
        ('null / illegal', 'null → exception?', RED, RED_S),
        ('strange', 'all equal · negatives · already sorted · reversed', PURPLE, PURPLE_S),
    ]
    for i, (name, ex, fill, st) in enumerate(cats):
        y = 44 + i * 44
        s.box(30, y, 150, 36, name, fill, st, 13, mono=False)
        s.text(200, y + 18, ex, 12, anchor='start', mono=True)
    s.text(350, 248, 'Then define the expected result for each — "sorted" means ascending order AND the same elements.', 11, color=MUTED)
    s.save('test-cases.svg')


# ------------------------------------------------------------------ ch 12 C / C++

def cpp_memory():
    s = Svg(700, 270)
    s.text(350, 18, 'C++ memory: values on the stack, objects you new on the heap', 14, weight='bold')
    s.text(140, 48, 'stack (automatic)', 13, weight='bold', color=BLUE_S)
    frames = [('int x', '5'), ('int* p', '•'), ('int& r', '→ x'), ('Point pt', '{1, 2}')]
    for i, (n, v) in enumerate(frames):
        s.box(50, 62 + i * 44, 110, 36, n, BLUE, BLUE_S, 12)
        s.box(160, 62 + i * 44, 80, 36, v, '#ffffff', BLUE_S, 12)
    s.text(460, 48, 'heap (new / delete)', 13, weight='bold', color=ORANGE_S)
    s.box(420, 96, 140, 40, '42', ORANGE, ORANGE_S, 13)
    s.text(490, 150, 'int* p = new int(42);', 11, mono=True)
    s.path('M 230 124 C 320 124, 340 116, 418 116', arrow=True)
    s.path('M 205 150 C 120 150, 100 96, 160 82', arrow=True, color=GREEN_S)
    s.text(60, 252, 'r is just another name for x', 11, color=GREEN_S, anchor='start')
    s.text(460, 200, 'forgetting delete → memory leak', 12, color=RED_S)
    s.text(460, 220, 'deleting twice → undefined behavior', 12, color=RED_S)
    s.text(460, 246, 'prefer std::unique_ptr / shared_ptr', 12, color=GREEN_S)
    s.save('cpp-memory.svg')


def vtable():
    s = Svg(700, 250)
    s.text(350, 18, 'Virtual functions: each object points at its class vtable', 14, weight='bold')
    s.box(30, 80, 140, 40, 'Shape* s', BLUE, BLUE_S, 13)
    s.box(220, 60, 150, 80, '', ORANGE, ORANGE_S)
    s.text(295, 78, 'Circle object', 12, weight='bold')
    s.text(295, 100, 'vptr •', 12, mono=True)
    s.text(295, 120, 'radius = 2', 12, mono=True)
    arrow_between(s, 170, 100, 220, 100)
    s.box(440, 50, 210, 100, '', PURPLE, PURPLE_S)
    s.text(545, 68, 'Circle vtable', 12, weight='bold')
    s.text(545, 92, 'area() → Circle::area', 12, mono=True)
    s.text(545, 114, 'name() → Shape::name', 12, mono=True)
    s.text(545, 136, '~Circle()', 12, mono=True)
    arrow_between(s, 330, 100, 440, 100)
    s.text(350, 186, 's->area() looks up area in the vtable at runtime → Circle::area (dynamic dispatch).', 12)
    s.text(350, 210, 'Without virtual, the call is bound by the POINTER type at compile time → Shape::area.', 12, color=RED_S)
    s.text(350, 234, 'Base classes with virtual functions need a virtual destructor.', 12, color=MUTED)
    s.save('cpp-vtable.svg')


def shallow_deep():
    s = Svg(700, 240)
    s.text(350, 18, 'Shallow copy shares the pointed-to data; deep copy duplicates it', 14, weight='bold')
    for ox, title, deep in ((30, 'shallow copy', False), (370, 'deep copy', True)):
        s.text(ox + 150, 48, title, 13, weight='bold', color=GREEN_S if deep else RED_S)
        s.box(ox, 70, 110, 36, 'a.data •', BLUE, BLUE_S, 12)
        s.box(ox, 150, 110, 36, 'b.data •', BLUE, BLUE_S, 12)
        s.box(ox + 180, 70, 110, 36, '[1, 2, 3]', ORANGE, ORANGE_S, 12)
        arrow_between(s, ox + 100, 88, ox + 180, 88)
        if deep:
            s.box(ox + 180, 150, 110, 36, '[1, 2, 3]', GREEN, GREEN_S, 12)
            arrow_between(s, ox + 100, 168, ox + 180, 168)
            s.text(ox + 150, 214, 'each object owns its own buffer', 11, color=GREEN_S)
        else:
            arrow_between(s, ox + 100, 168, ox + 200, 106, color=RED_S)
            s.text(ox + 150, 214, 'both free the same buffer → crash', 11, color=RED_S)
    s.save('shallow-deep-copy.svg')


# ------------------------------------------------------------------ ch 13 Java

def java_maps():
    s = Svg(700, 240)
    s.text(350, 18, 'Same puts, three iteration orders', 14, weight='bold')
    s.text(350, 44, 'put("pear") · put("apple") · put("fig")', 12, mono=True, color=MUTED)
    rows = [
        ('HashMap', ['fig', 'apple', 'pear'], 'any order · O(1)', BLUE, BLUE_S),
        ('TreeMap', ['apple', 'fig', 'pear'], 'sorted keys · O(log n)', GREEN, GREEN_S),
        ('LinkedHashMap', ['pear', 'apple', 'fig'], 'insertion order · O(1)', ORANGE, ORANGE_S),
    ]
    for i, (name, keys, note, f, st) in enumerate(rows):
        y = 66 + i * 54
        s.box(30, y, 150, 40, name, f, st, 13)
        for j, k in enumerate(keys):
            s.box(210 + j * 100, y, 90, 40, k, '#ffffff', st, 12)
        s.text(530, y + 20, note, 12, anchor='start', color=st)
    s.text(350, 236, 'HashMap order depends on hash codes, so never rely on it.', 11, color=MUTED)
    s.save('java-maps.svg')


def overload_override():
    s = Svg(700, 240)
    s.text(350, 18, 'Overloading (same name, new parameters) vs overriding (same signature, subclass)', 13, weight='bold')
    uml_class(s, 30, 50, 300, 'Circle (overloading)', [], ['+ area(double r)', '+ area(int r)       // same class', '+ area(double r, int n)'], BLUE, BLUE_S)
    s.text(180, 180, 'picked at COMPILE time by argument types', 12, color=BLUE_S)
    uml_class(s, 380, 50, 140, 'Shape', [], ['+ name()'], GREY, GREY_S)
    uml_class(s, 540, 50, 140, 'Circle', [], ['@Override', '+ name()'], ORANGE, ORANGE_S)
    s.line(540, 80, 522, 80, color=ORANGE_S, arrow=True)
    s.text(530, 180, 'picked at RUN time by the object type', 12, color=ORANGE_S)
    s.save('overload-override.svg')


# ------------------------------------------------------------------ ch 14 databases

def er_diagram():
    s = Svg(720, 300)
    s.text(360, 18, 'The rental schema used in the exercises', 14, weight='bold')
    uml_class(s, 20, 50, 160, 'tenants', ['tenant_id PK', 'name'], [], BLUE, BLUE_S)
    uml_class(s, 210, 50, 180, 'leases', ['tenant_id FK', 'unit_id FK'], [], ORANGE, ORANGE_S)
    uml_class(s, 420, 50, 150, 'units', ['unit_id PK', 'building_id FK', 'rent'], [], BLUE, BLUE_S)
    uml_class(s, 590, 50, 120, 'buildings', ['building_id PK', 'name', 'city'], [], BLUE, BLUE_S)
    uml_class(s, 420, 160, 200, 'repairs', ['repair_id PK', 'unit_id FK', 'status', 'issue'], [], PURPLE, PURPLE_S)
    s.line(180, 80, 208, 80, arrow=True)
    s.line(390, 80, 418, 80, arrow=True)
    s.line(570, 100, 588, 100, arrow=True)
    s.line(495, 158, 495, 140, arrow=True)
    s.text(290, 150, 'many-to-many:', 12, weight='bold')
    s.text(290, 168, 'a tenant can lease many units,', 11, color=MUTED)
    s.text(290, 184, 'a unit can have many tenants', 11, color=MUTED)
    s.text(290, 206, '→ a join table (leases)', 11, color=ORANGE_S)
    s.save('db-schema.svg')


def joins():
    s = Svg(720, 210)
    s.text(360, 18, 'Which rows does each JOIN keep?', 14, weight='bold')
    kinds = [('INNER', (False, True, False)), ('LEFT', (True, True, False)),
             ('RIGHT', (False, True, True)), ('FULL OUTER', (True, True, True))]
    for i, (name, (l, m, r)) in enumerate(kinds):
        cx = 95 + i * 175
        s.add(f'<circle cx="{cx - 22}" cy="100" r="44" fill="{BLUE if l else "#ffffff"}" stroke="{BLUE_S}" stroke-width="1.6"/>')
        s.add(f'<circle cx="{cx + 22}" cy="100" r="44" fill="{BLUE if r else "#ffffff"}" fill-opacity="{0.9 if r else 0.2}" stroke="{BLUE_S}" stroke-width="1.6"/>')
        clip = f'jc{i}'
        s.add(f'<clipPath id="{clip}"><circle cx="{cx - 22}" cy="100" r="44"/></clipPath>')
        s.add(f'<circle cx="{cx + 22}" cy="100" r="44" fill="{ORANGE if m else "#ffffff"}" clip-path="url(#{clip})" stroke="{ORANGE_S}" stroke-width="1.6"/>')
        s.text(cx - 40, 100, 'A', 12, weight='bold')
        s.text(cx + 40, 100, 'B', 12, weight='bold')
        s.text(cx, 166, name + ' JOIN', 13, weight='bold')
    s.text(360, 196, 'Missing matches are filled with NULL. INNER keeps only rows with a match on both sides.', 11, color=MUTED)
    s.save('sql-joins.svg')


def normalization():
    s = Svg(720, 250)
    s.text(360, 18, 'Normalized vs denormalized', 14, weight='bold')
    s.text(180, 48, 'normalized: each fact stored once', 12, weight='bold', color=GREEN_S)
    s.box(30, 62, 150, 30, 'units', BLUE, BLUE_S, 12)
    s.text(105, 108, '7 | bldg 1 | 900', 11, mono=True)
    s.text(105, 126, '8 | bldg 1 | 950', 11, mono=True)
    s.box(200, 62, 150, 30, 'buildings', BLUE, BLUE_S, 12)
    s.text(275, 108, '1 | Elm Tower', 11, mono=True)
    s.text(180, 160, 'rename a building: update 1 row', 11, color=GREEN_S)
    s.text(180, 178, 'reading needs a JOIN', 11, color=RED_S)
    s.text(540, 48, 'denormalized: copy data for faster reads', 12, weight='bold', color=ORANGE_S)
    s.box(400, 62, 280, 30, 'units (with building name)', ORANGE, ORANGE_S, 12)
    s.text(540, 108, '7 | bldg 1 | Elm Tower | 900', 11, mono=True)
    s.text(540, 126, '8 | bldg 1 | Elm Tower | 950', 11, mono=True)
    s.text(540, 160, 'reads skip the JOIN', 11, color=GREEN_S)
    s.text(540, 178, 'rename: update many rows (risk of mismatch)', 11, color=RED_S)
    s.text(360, 226, 'Normalize by default; denormalize hot read paths when JOINs become the bottleneck.', 11, color=MUTED)
    s.save('normalization.svg')


# ------------------------------------------------------------------ ch 15 threads

def process_thread():
    s = Svg(700, 250)
    s.text(350, 18, 'Processes vs threads', 14, weight='bold')
    for ox, title, n in ((30, 'process A', 1), (370, 'process B', 3)):
        s.rect(ox, 40, 300, 180, GREY, GREY_S)
        s.text(ox + 150, 58, title, 13, weight='bold')
        s.box(ox + 20, 72, 260, 34, 'shared heap · globals · open files', BLUE, BLUE_S, 11, mono=False)
        for i in range(n):
            s.box(ox + 20 + i * 90, 124, 80, 80, '', ORANGE, ORANGE_S)
            s.text(ox + 60 + i * 90, 144, f'thread {i + 1}', 11, weight='bold')
            s.text(ox + 60 + i * 90, 166, 'own stack', 10, color=MUTED)
            s.text(ox + 60 + i * 90, 184, 'own PC/regs', 10, color=MUTED)
    s.text(350, 240, 'Processes do not share memory (talk via pipes/sockets). Threads of one process share the heap — fast, but racy.', 11, color=MUTED)
    s.save('process-vs-thread.svg')


def race():
    s = Svg(700, 240)
    s.text(350, 18, 'A race: count++ is read → add → write, and threads interleave', 14, weight='bold')
    steps = [('T1', 'read count = 5', 0), ('T2', 'read count = 5', 1), ('T1', 'write 6', 0), ('T2', 'write 6', 1)]
    s.text(160, 50, 'thread 1', 13, weight='bold', color=BLUE_S)
    s.text(470, 50, 'thread 2', 13, weight='bold', color=ORANGE_S)
    for i, (t, txt, col) in enumerate(steps):
        x = 80 if col == 0 else 390
        fill, st = (BLUE, BLUE_S) if col == 0 else (ORANGE, ORANGE_S)
        s.box(x, 64 + i * 36, 170, 30, txt, fill, st, 12)
        s.text(30, 79 + i * 36, f't{i + 1}', 11, color=MUTED)
    s.text(350, 222, 'Two increments, but count ends at 6, not 7 — fix with synchronized, a Lock, or AtomicInteger.', 12, color=RED_S)
    s.save('race-condition.svg')


def deadlock():
    s = Svg(620, 260)
    s.text(310, 18, 'Deadlock: each thread holds one lock and waits for the other', 14, weight='bold')
    s.circle(140, 90, 34, 'T1', BLUE, BLUE_S)
    s.circle(480, 90, 34, 'T2', ORANGE, ORANGE_S)
    s.box(250, 60, 120, 40, 'lock A', PURPLE, PURPLE_S, 13)
    s.box(250, 170, 120, 40, 'lock B', PURPLE, PURPLE_S, 13)
    arrow_between(s, 250, 80, 140, 90, r2=34, color=GREEN_S, label='holds')
    arrow_between(s, 174, 100, 250, 185, color=RED_S, dash='5 4', label='waits for', lab_dy=14)
    arrow_between(s, 370, 190, 480, 90, r2=34, color=GREEN_S, label='holds')
    arrow_between(s, 446, 96, 370, 85, color=RED_S, dash='5 4', label='waits for', lab_dy=-10)
    s.text(310, 236, 'Needs all four: mutual exclusion · hold and wait · no preemption · circular wait.', 11, color=MUTED)
    s.text(310, 252, 'Break one (e.g. always lock A before B) and deadlock is impossible.', 11, color=GREEN_S)
    s.save('deadlock.svg')


# ------------------------------------------------------------------ ch 16 / 17

def lru_cache():
    s = Svg(700, 250)
    s.text(350, 18, 'LRU cache = HashMap (find) + doubly linked list (order)', 14, weight='bold')
    keys = ['k7', 'k2', 'k9', 'k4']
    s.text(60, 66, 'HashMap', 12, color=BLUE_S, weight='bold')
    s.text(60, 146, 'list', 12, color=MUTED, weight='bold')
    for i, k in enumerate(keys):
        x = 130 + i * 140
        s.box(x + 10, 50, 60, 32, k, BLUE, BLUE_S, 12)
        s.line(x + 40, 82, x + 40, 126, color=GREY_S, arrow=True, dash='3 3')
        fill, st = (GREEN, GREEN_S) if i == 0 else ((RED, RED_S) if i == 3 else (ORANGE, ORANGE_S))
        s.box(x, 128, 80, 40, k + ':v', fill, st, 12)
        if i < 3:
            s.line(x + 80, 141, x + 138, 141, arrow=True)
            s.line(x + 140, 156, x + 82, 156, arrow=True)
    s.text(170, 190, 'most recent (head)', 12, color=GREEN_S)
    s.text(590, 190, 'least recent → evict', 12, color=RED_S)
    s.text(350, 228, 'get/put: find the node in O(1) through the map, move it to the head; when full, drop the tail.', 11, color=MUTED)
    s.save('lru-cache.svg')


def histogram_water():
    s = Svg(660, 250)
    s.text(330, 18, 'Volume of a histogram: water at i = min(tallest left, tallest right) − height[i]', 13, weight='bold')
    h = [0, 3, 0, 1, 0, 4, 0, 2, 0, 3, 1, 0]
    ml = []
    m = 0
    for v in h:
        m = max(m, v)
        ml.append(m)
    mr = [0] * len(h)
    m = 0
    for i in range(len(h) - 1, -1, -1):
        m = max(m, h[i])
        mr[i] = m
    W, base = 46, 220
    for i, v in enumerate(h):
        x = 50 + i * W
        water = min(ml[i], mr[i]) - v
        if water > 0:
            s.rect(x, base - (v + water) * 40, W, water * 40, BLUE, BLUE_S, rx=0)
        if v:
            s.rect(x, base - v * 40, W, v * 40, GREY, GREY_S, rx=0)
        s.text(x + W / 2, base + 14, str(v), 11, color=MUTED, mono=True)
    total = sum(min(ml[i], mr[i]) - h[i] for i in range(len(h)))
    s.text(330, 46, f'heights 0 3 0 1 0 4 0 2 0 3 1 0 → water = {total}', 12, mono=True, color=BLUE_S)
    s.save('histogram-water.svg')


def tic_tac_toe():
    s = Svg(560, 230)
    s.text(280, 18, 'Tic-tac-toe winner: check rows, columns and both diagonals', 13, weight='bold')
    board = ['XOX', 'OXO', 'OOX']
    for r in range(3):
        for c in range(3):
            diag = r == c
            s.box(60 + c * 50, 40 + r * 50, 50, 50, board[r][c], ORANGE if diag else BLUE, ORANGE_S if diag else BLUE_S, 18)
    s.text(135, 210, 'X wins on the main diagonal', 12, color=ORANGE_S)
    s.text(400, 70, 'lines to check on N×N:', 12, weight='bold')
    s.text(400, 94, 'N rows + N columns + 2 diagonals', 12, mono=True)
    s.text(400, 124, 'each line: all cells equal', 12, color=MUTED)
    s.text(400, 142, 'and not empty', 12, color=MUTED)
    s.save('tic-tac-toe.svg')


ALL_PART2 = (sieve, probability, egg_drop, ood_classes, design_patterns, architecture, sharding,
             mapreduce, latency, testing_kinds, test_cases, cpp_memory, vtable, shallow_deep,
             java_maps, overload_override, er_diagram, joins, normalization, process_thread,
             race, deadlock, lru_cache, histogram_water, tic_tac_toe)
