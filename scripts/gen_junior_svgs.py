"""Generate the original diagrams for java/junior-lessons.

Run:  python3 scripts/gen_junior_svgs.py
Writes static/img/java-junior/*.svg. Values and layouts are our own; they
illustrate the same ideas the CtCI interview chapters draw (hash-table chaining,
linked-list boxes, tree shapes, heaps, tries, graph search, bits, recursion trees,
sorting) without copying the book's figures.
"""

import os
import html

OUT = os.path.join(os.path.dirname(__file__), '..', 'static', 'img', 'java-junior')

INK = '#1f2937'
MUTED = '#6b7280'
BLUE = '#dbe4ff'
BLUE_S = '#3b5bdb'
ORANGE = '#ffd8a8'
ORANGE_S = '#e8590c'
GREEN = '#d3f9d8'
GREEN_S = '#2b8a3e'
RED = '#ffe3e3'
RED_S = '#c92a2a'
GREY = '#f1f3f5'
GREY_S = '#868e96'


class Svg:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.parts = [
            f'<rect x="0" y="0" width="{w}" height="{h}" fill="#ffffff"/>',
        ]

    def add(self, s):
        self.parts.append(s)

    def text(self, x, y, s, size=14, anchor='middle', color=INK, weight='normal', mono=False):
        fam = 'ui-monospace, Menlo, Consolas, monospace' if mono else 'Inter, Helvetica, Arial, sans-serif'
        self.add(
            f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{size}" text-anchor="{anchor}" '
            f'dominant-baseline="middle" fill="{color}" font-weight="{weight}">{html.escape(str(s))}</text>'
        )

    def rect(self, x, y, w, h, fill=BLUE, stroke=BLUE_S, rx=6, dash=None, sw=1.6):
        d = f' stroke-dasharray="{dash}"' if dash else ''
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def box(self, x, y, w, h, label, fill=BLUE, stroke=BLUE_S, size=14, mono=True, color=INK, dash=None):
        self.rect(x, y, w, h, fill, stroke, dash=dash)
        self.text(x + w / 2, y + h / 2 + 1, label, size=size, mono=mono, color=color)

    def circle(self, cx, cy, r, label, fill=BLUE, stroke=BLUE_S, size=14):
        self.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')
        self.text(cx, cy + 1, label, size=size, mono=True)

    def line(self, x1, y1, x2, y2, color=INK, sw=1.6, arrow=False, dash=None, both=False):
        a = ' marker-end="url(#arr)"' if arrow else ''
        b = ' marker-start="url(#arrs)"' if both else ''
        d = f' stroke-dasharray="{dash}"' if dash else ''
        self.add(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{sw}"{a}{b}{d}/>')

    def path(self, d, color=INK, sw=1.6, arrow=False, dash=None):
        a = ' marker-end="url(#arr)"' if arrow else ''
        da = f' stroke-dasharray="{dash}"' if dash else ''
        self.add(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}"{a}{da}/>')

    def save(self, name):
        defs = (
            '<defs>'
            '<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            f'<path d="M0,0 L10,5 L0,10 z" fill="{INK}"/></marker>'
            '<marker id="arrs" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto">'
            f'<path d="M10,0 L0,5 L10,10 z" fill="{INK}"/></marker>'
            '</defs>'
        )
        body = '\n'.join(self.parts)
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" '
            f'width="{self.w}" height="{self.h}">{defs}\n{body}\n</svg>\n'
        )
        with open(os.path.join(OUT, name), 'w') as f:
            f.write(svg)


def node_arrow(s, x1, y, x2):
    s.line(x1, y, x2 - 2, y, arrow=True)


def tree(s, nodes, edges, r=18, colors=None):
    """nodes: {id: (x, y, label)}; edges: [(a, b)]"""
    colors = colors or {}
    for a, b in edges:
        xa, ya, _ = nodes[a]
        xb, yb, _ = nodes[b]
        s.line(xa, ya, xb, yb, color=GREY_S)
    for k, (x, y, lab) in nodes.items():
        fill, stroke = colors.get(k, (BLUE, BLUE_S))
        s.circle(x, y, r, lab, fill, stroke)


def layout(shape, x0, y0, width, gap=60):
    """shape: dict id -> (label, parent, side) building a binary tree; returns positions."""
    pos = {}
    order = list(shape.keys())
    root = order[0]
    pos[root] = (x0 + width / 2, y0, shape[root][0])
    depth = {root: 0}
    for k in order[1:]:
        lab, par, side = shape[k]
        d = depth[par] + 1
        depth[k] = d
        px, py, _ = pos[par]
        off = width / (2 ** (d + 1))
        pos[k] = (px - off if side == 'L' else px + off, y0 + d * gap, lab)
    return pos


def edges_of(shape):
    return [(v[1], k) for k, v in list(shape.items())[1:]]


# --------------------------------------------------------------------- lesson 1

def hash_table():
    s = Svg(640, 320)
    s.text(320, 22, 'Hash table with chaining: key → hashCode → index → linked list', 15, weight='bold')
    keys = [('"cat"', 'hash 2081', 1), ('"dog"', 'hash 1903', 3), ('"emu"', 'hash 4511', 1), ('"owl"', 'hash 7262', 2)]
    for i, (k, h, idx) in enumerate(keys):
        y = 70 + i * 52
        s.box(20, y - 16, 70, 32, k, GREY, GREY_S)
        s.text(140, y, h, 12, color=MUTED, mono=True)
        s.text(140, y + 14, f'% 5 = {idx}', 12, color=MUTED, mono=True)
        s.line(92, y, 190, y, color=GREY_S, sw=1.2)
        s.line(190, y, 250, 64 + idx * 44 + 18, color=GREY_S, sw=1.2, arrow=True)
    for i in range(5):
        y = 64 + i * 44
        s.box(252, y, 44, 36, str(i), ORANGE, ORANGE_S)
    # chains
    chains = {1: [('cat', '3'), ('emu', '9')], 2: [('owl', '4')], 3: [('dog', '7')]}
    for idx, items in chains.items():
        y = 64 + idx * 44
        x = 330
        s.line(296, y + 18, x - 2, y + 18, arrow=True)
        for j, (k, v) in enumerate(items):
            s.box(x, y + 2, 56, 32, k, BLUE, BLUE_S, 13)
            s.box(x + 56, y + 2, 34, 32, v, GREEN, GREEN_S, 13)
            if j < len(items) - 1:
                s.line(x + 90, y + 18, x + 128, y + 18, arrow=True)
            x += 130
    s.text(320, 300, 'Two keys landed on index 1 → a collision; the bucket keeps both.', 12, color=MUTED)
    s.save('hash-table-chaining.svg')


def arraylist_resize():
    s = Svg(600, 230)
    s.text(300, 22, 'ArrayList grows by copying into a bigger array', 15, weight='bold')
    vals = ['4', '8', '15', '16']
    for i, v in enumerate(vals):
        s.box(40 + i * 46, 60, 46, 36, v)
    s.text(40 + 92, 112, 'capacity 4 — full', 12, color=MUTED)
    s.line(250, 78, 300, 78, arrow=True)
    s.text(275, 62, 'add(23)', 12, color=ORANGE_S, mono=True)
    for i in range(8):
        lab = (vals + ['23'])[i] if i < 5 else ''
        fill = ORANGE if i == 4 else (BLUE if i < 4 else GREY)
        stroke = ORANGE_S if i == 4 else (BLUE_S if i < 4 else GREY_S)
        s.box(310 + i * 34, 60, 34, 36, lab, fill, stroke, 13)
    s.text(310 + 136, 112, 'capacity 8 (doubled)', 12, color=MUTED)
    s.text(300, 160, 'Copying n items costs O(n), but it happens after n, n/2, n/4 … inserts.', 13)
    s.text(300, 184, 'Total copies ≤ n + n/2 + n/4 + … < 2n  →  amortized O(1) per add.', 13, weight='bold')
    s.save('arraylist-resize.svg')


def string_builder():
    s = Svg(620, 250)
    s.text(310, 22, 'Joining words: String + copies every time, StringBuilder appends in place', 14, weight='bold')
    s.text(150, 52, 'result = result + w', 13, mono=True, color=RED_S)
    rows = ['ab', 'abcd', 'abcdef', 'abcdefgh']
    for i, r in enumerate(rows):
        s.box(40, 70 + i * 40, 22 + len(r) * 18, 30, r, RED, RED_S, 13)
        s.text(60 + len(r) * 18 + 50, 85 + i * 40, f'copy {len(r)}', 12, color=MUTED)
    s.text(150, 236, 'chars copied: 2+4+6+8 → O(x·n²)', 12, color=RED_S)
    s.text(470, 52, 'sb.append(w)', 13, mono=True, color=GREEN_S)
    for i in range(4):
        s.box(380 + i * 46, 70, 46, 30, 'abcdefgh'[i * 2:i * 2 + 2], GREEN, GREEN_S, 13)
    for i in range(4, 6):
        s.box(380 + i * 46, 70, 46, 30, '', GREY, GREY_S, dash='4 3')
    s.text(470, 120, 'one growing buffer (spare room at the end)', 12, color=MUTED)
    s.text(470, 145, 'sb.toString() once at the end', 12, color=MUTED, mono=True)
    s.text(470, 236, 'chars copied: about 2 × total → O(total)', 12, color=GREEN_S)
    s.save('string-builder.svg')


def rotate_matrix():
    s = Svg(600, 250)
    s.text(300, 22, 'Rotate an N×N matrix 90° clockwise, one layer at a time', 15, weight='bold')
    n = 4
    val = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]
    rot = [[val[n - 1 - c][r] for c in range(n)] for r in range(n)]
    for (ox, m, title) in ((60, val, 'before'), (360, rot, 'after')):
        s.text(ox + 80, 48, title, 13, color=MUTED)
        for r in range(n):
            for c in range(n):
                outer = r in (0, n - 1) or c in (0, n - 1)
                hi = (r, c) in ((0, 0), (0, 3), (3, 3), (3, 0))
                fill, st = (ORANGE, ORANGE_S) if hi else ((BLUE, BLUE_S) if outer else (GREEN, GREEN_S))
                s.box(ox + c * 40, 62 + r * 40, 40, 40, str(m[r][c]), fill, st, 13)
    s.line(240, 142, 340, 142, arrow=True)
    s.text(290, 128, 'swap 4 at a time', 12, color=MUTED)
    s.text(300, 238, 'Orange corners move together: top→right→bottom→left→top. Blue = outer layer, green = inner layer.', 11, color=MUTED)
    s.save('rotate-matrix.svg')


# --------------------------------------------------------------------- lesson 2

def linked_lists():
    s = Svg(640, 250)
    s.text(320, 20, 'Singly vs doubly linked list', 15, weight='bold')
    s.text(60, 60, 'head', 12, color=ORANGE_S, mono=True)
    s.line(60, 70, 60, 86, arrow=True)
    vals = ['7', '2', '9', '4']
    x = 30
    for i, v in enumerate(vals):
        s.box(x, 88, 44, 34, v)
        s.box(x + 44, 88, 24, 34, '•', GREY, GREY_S)
        if i < len(vals) - 1:
            s.line(x + 62, 105, x + 108, 105, arrow=True)
        x += 110
    s.line(x - 48, 105, x - 10, 105, arrow=True)
    s.text(x + 10, 105, 'null', 12, color=MUTED, mono=True, anchor='start')
    s.text(320, 140, 'Node { int data; Node next; }  — walk forward only', 12, color=MUTED, mono=True)
    x = 30
    for i, v in enumerate(vals):
        s.box(x, 168, 22, 34, '•', GREY, GREY_S)
        s.box(x + 22, 168, 40, 34, v)
        s.box(x + 62, 168, 22, 34, '•', GREY, GREY_S)
        if i < len(vals) - 1:
            s.line(x + 78, 178, x + 128, 178, arrow=True)
            s.line(x + 136, 194, x + 86, 194, arrow=True)
        x += 130
    s.text(320, 228, 'Node { int data; Node next, prev; }  — walk both ways', 12, color=MUTED, mono=True)
    s.save('linked-list-singly-doubly.svg')


def runner():
    s = Svg(640, 240)
    s.text(320, 20, 'Runner technique: slow moves 1, fast moves 2', 15, weight='bold')
    vals = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6']
    for step, (sl, fa) in enumerate([(0, 0), (1, 2), (2, 4)]):
        y = 60 + step * 58
        s.text(30, y + 17, f'step {step}', 12, color=MUTED, anchor='start')
        for i, v in enumerate(vals):
            x = 100 + i * 86
            fill, st = BLUE, BLUE_S
            if i == fa:
                fill, st = ORANGE, ORANGE_S
            if i == sl:
                fill, st = GREEN, GREEN_S
            if i == sl == fa:
                fill, st = GREEN, GREEN_S
            s.box(x, y, 50, 34, v, fill, st, 13)
            if i < len(vals) - 1:
                s.line(x + 50, y + 17, x + 84, y + 17, arrow=True)
    s.text(320, 236, 'Green = slow, orange = fast. When fast reaches the end, slow is at the middle.', 12, color=MUTED)
    s.save('runner-technique.svg')


def delete_middle():
    s = Svg(600, 170)
    s.text(300, 20, 'Delete a node you only have a pointer to: copy next, then skip it', 14, weight='bold')
    vals = ['5', '8', '3', '6']
    for i, v in enumerate(vals):
        x = 40 + i * 140
        fill, st = (ORANGE, ORANGE_S) if i == 1 else (BLUE, BLUE_S)
        s.box(x, 60, 60, 36, v if i != 1 else '8→3', fill, st, 13)
        if i < 3:
            s.line(x + 60, 78, x + 138, 78, arrow=True, color=RED_S if i == 1 else INK, dash='5 4' if i == 2 else None)
    s.path('M 240 96 C 290 150, 470 150, 460 98', color=GREEN_S, arrow=True)
    s.text(350, 150, 'node.data = node.next.data; node.next = node.next.next;', 12, mono=True, color=GREEN_S)
    s.text(320, 110, 'skipped', 11, color=MUTED)
    s.save('delete-middle-node.svg')


def loop_detect():
    s = Svg(600, 260)
    s.text(300, 20, 'A loop: fast and slow pointers will meet inside the cycle', 14, weight='bold')
    pts = [(60, 130), (150, 130), (240, 130)]
    labs = ['A', 'B', 'C']
    for (x, y), l in zip(pts, labs):
        s.circle(x, y, 22, l)
    s.line(82, 130, 126, 130, arrow=True)
    s.line(172, 130, 216, 130, arrow=True)
    cyc = [(330, 130, 'D'), (410, 70, 'E'), (500, 110, 'F'), (480, 200, 'G'), (380, 210, 'H')]
    s.line(262, 130, 306, 130, arrow=True)
    for x, y, l in cyc:
        s.circle(x, y, 22, l, ORANGE if l == 'D' else BLUE, ORANGE_S if l == 'D' else BLUE_S)
    for (x1, y1, _), (x2, y2, _) in zip(cyc, cyc[1:] + cyc[:1]):
        dx, dy = x2 - x1, y2 - y1
        d = (dx * dx + dy * dy) ** 0.5
        s.line(x1 + dx / d * 22, y1 + dy / d * 22, x2 - dx / d * 24, y2 - dy / d * 24, arrow=True)
    s.text(300, 248, 'Loop start D: after they meet, reset one pointer to the head; step both by 1 until they meet again.', 11, color=MUTED)
    s.save('linked-list-loop.svg')


# --------------------------------------------------------------------- lesson 3

def stack_queue():
    s = Svg(620, 275)
    s.text(310, 20, 'Stack (LIFO) vs Queue (FIFO)', 15, weight='bold')
    vals = ['3', '9', '1', '7']
    for i, v in enumerate(vals):
        y = 210 - i * 38
        top = i == len(vals) - 1
        s.box(90, y, 80, 34, v, ORANGE if top else BLUE, ORANGE_S if top else BLUE_S)
    s.text(130, 258, '(bottom)', 11, color=MUTED)
    s.text(230, 102, '← top', 12, color=ORANGE_S, anchor='start')
    s.text(130, 54, 'push / pop / peek at the top', 12, color=MUTED)
    s.path('M 200 70 L 200 96', arrow=True)
    s.path('M 220 96 L 220 70', arrow=True)
    for i, v in enumerate(vals):
        x = 330 + i * 60
        first = i == 0
        last = i == len(vals) - 1
        fill, st = (GREEN, GREEN_S) if first else ((ORANGE, ORANGE_S) if last else (BLUE, BLUE_S))
        s.box(x, 140, 56, 36, v, fill, st)
    s.text(358, 196, 'first', 12, color=GREEN_S)
    s.text(538, 196, 'last', 12, color=ORANGE_S)
    s.line(300, 158, 328, 158, arrow=True)
    s.text(300, 130, 'remove', 12, color=GREEN_S)
    s.line(600, 158, 572, 158, arrow=True)
    s.text(596, 130, 'add', 12, color=ORANGE_S)
    s.text(460, 230, 'add at the back, remove from the front', 12, color=MUTED)
    s.save('stack-vs-queue.svg')


def min_stack():
    s = Svg(560, 330)
    s.text(280, 20, 'Stack with O(1) min: keep a second stack of minimums', 14, weight='bold')
    main = ['5', '6', '3', '7', '2']
    mins = ['5', '3', '2']
    for i, v in enumerate(main):
        s.box(90, 270 - i * 34, 70, 30, v)
    for i, v in enumerate(mins):
        s.box(330, 270 - i * 34, 70, 30, v, GREEN, GREEN_S)
    s.text(125, 316, 'values', 12, color=MUTED)
    s.text(365, 316, 'mins', 12, color=MUTED)
    s.text(420, 216, '← min() = peek', 12, color=GREEN_S, anchor='start')
    s.text(280, 56, 'push x onto mins only if x ≤ mins.peek()', 12, mono=True)
    s.text(280, 76, 'pop: if popped == mins.peek(), pop mins too', 12, mono=True)
    s.save('min-stack.svg')


def queue_two_stacks():
    s = Svg(600, 250)
    s.text(300, 20, 'Queue from two stacks: pour newest → oldest only when oldest is empty', 13, weight='bold')
    newest = ['4', '5']
    oldest = ['3', '2', '1']
    for i, v in enumerate(newest):
        s.box(110, 190 - i * 36, 70, 32, v, ORANGE, ORANGE_S)
    for i, v in enumerate(oldest):
        s.box(390, 190 - i * 36, 70, 32, v, GREEN, GREEN_S)
    s.text(145, 236, 'newest (add here)', 12, color=ORANGE_S)
    s.text(425, 236, 'oldest (remove here)', 12, color=GREEN_S)
    s.path('M 190 150 C 260 80, 320 80, 380 116', arrow=True, dash='5 4')
    s.text(285, 74, 'pop all & push', 12, color=MUTED)
    s.text(425, 102, '1 is on top → removed first', 12, color=MUTED)
    s.save('queue-two-stacks.svg')


# --------------------------------------------------------------------- lesson 4

def tree_shapes():
    s = Svg(720, 250)
    s.text(360, 18, 'Complete · Full · Perfect binary trees', 15, weight='bold')
    complete = {'a': ('30', None, None), 'b': ('12', 'a', 'L'), 'c': ('41', 'a', 'R'),
                'd': ('5', 'b', 'L'), 'e': ('17', 'b', 'R'), 'f': ('36', 'c', 'L')}
    full = {'a': ('30', None, None), 'b': ('12', 'a', 'L'), 'c': ('41', 'a', 'R'),
            'd': ('5', 'b', 'L'), 'e': ('17', 'b', 'R')}
    perfect = {'a': ('30', None, None), 'b': ('12', 'a', 'L'), 'c': ('41', 'a', 'R'),
               'd': ('5', 'b', 'L'), 'e': ('17', 'b', 'R'), 'f': ('36', 'c', 'L'), 'g': ('50', 'c', 'R')}
    for (ox, shape, title, note) in ((0, complete, 'complete', 'every level full, last filled left→right'),
                                     (240, full, 'full', 'every node has 0 or 2 children'),
                                     (480, perfect, 'perfect', 'full AND complete: 2^k − 1 nodes')):
        s.text(ox + 120, 44, title, 14, weight='bold', color=BLUE_S)
        p = layout(shape, ox, 74, 240, 54)
        tree(s, p, edges_of(shape), r=16)
        s.text(ox + 120, 234, note, 11, color=MUTED)
    s.save('tree-shapes.svg')


def bst():
    s = Svg(600, 290)
    s.text(300, 18, 'Binary search tree: left subtree < node < right subtree', 14, weight='bold')
    shape = {'a': ('20', None, None), 'b': ('9', 'a', 'L'), 'c': ('31', 'a', 'R'),
             'd': ('4', 'b', 'L'), 'e': ('14', 'b', 'R'), 'f': ('25', 'c', 'L'), 'g': ('40', 'c', 'R'),
             'h': ('11', 'e', 'L')}
    p = layout(shape, 0, 60, 600, 56)
    tree(s, p, edges_of(shape), colors={'a': (ORANGE, ORANGE_S), 'b': (GREEN, GREEN_S), 'e': (GREEN, GREEN_S), 'h': (GREEN, GREEN_S)})
    s.text(300, 274, 'find(11): 20 → go left → 9 → go right → 14 → go left → 11 ✓  (one path, O(height))', 12, color=MUTED)
    s.save('bst.svg')


def traversals():
    s = Svg(640, 260)
    s.text(320, 18, 'Traversals of the same tree', 15, weight='bold')
    shape = {'a': ('8', None, None), 'b': ('3', 'a', 'L'), 'c': ('10', 'a', 'R'),
             'd': ('1', 'b', 'L'), 'e': ('6', 'b', 'R'), 'g': ('14', 'c', 'R')}
    p = layout(shape, 0, 60, 300, 60)
    tree(s, p, edges_of(shape))
    rows = [('in-order', 'left, node, right', '1 3 6 8 10 14', GREEN_S),
            ('pre-order', 'node, left, right', '8 3 1 6 10 14', ORANGE_S),
            ('post-order', 'left, right, node', '1 6 3 14 10 8', BLUE_S)]
    for i, (name, rule, seq, col) in enumerate(rows):
        y = 70 + i * 56
        s.text(330, y, name, 14, anchor='start', weight='bold', color=col)
        s.text(430, y, rule, 12, anchor='start', color=MUTED)
        s.text(330, y + 22, seq, 14, anchor='start', mono=True)
    s.text(320, 244, 'In-order on a BST prints values in sorted order.', 12, color=MUTED)
    s.save('tree-traversals.svg')


def heap_insert():
    s = Svg(720, 230)
    s.text(360, 18, 'Min-heap insert(2): add at the next free spot, then bubble up', 14, weight='bold')
    base = {'a': ('4', None, None), 'b': ('9', 'a', 'L'), 'c': ('6', 'a', 'R'),
            'd': ('12', 'b', 'L'), 'e': ('15', 'b', 'R'), 'f': ('8', 'c', 'L')}
    steps = [
        ('1. add 2 at the end', {**base, 'g': ('2', 'c', 'R')}, 'g'),
        ('2. swap with parent 6', {**base, 'c': ('2', 'a', 'R'), 'g': ('6', 'c', 'R')}, 'c'),
        ('3. swap with root 4', {**base, 'a': ('2', None, None), 'c': ('4', 'a', 'R'), 'g': ('6', 'c', 'R')}, 'a'),
    ]
    for i, (title, shape, hi) in enumerate(steps):
        ox = i * 240
        s.text(ox + 120, 44, title, 12, weight='bold')
        p = layout(shape, ox, 74, 240, 52)
        tree(s, p, edges_of(shape), r=15, colors={hi: (ORANGE, ORANGE_S)})
    s.text(360, 218, 'Each swap moves up one level → O(log n). extractMin does the mirror: move last to root, sink down.', 11, color=MUTED)
    s.save('min-heap-insert.svg')


def trie():
    s = Svg(560, 290)
    s.text(280, 18, 'Trie holding: car, cat, cart, dog', 14, weight='bold')
    nodes = {
        'r': (280, 50, ''), 'c': (180, 100, 'c'), 'd': (400, 100, 'd'),
        'ca': (180, 150, 'a'), 'do': (400, 150, 'o'),
        'car': (120, 200, 'r'), 'cat': (240, 200, 't'), 'dog': (400, 200, 'g'),
        'cart': (120, 250, 't'),
    }
    edges = [('r', 'c'), ('r', 'd'), ('c', 'ca'), ('d', 'do'), ('ca', 'car'), ('ca', 'cat'), ('do', 'dog'), ('car', 'cart')]
    ends = {'car', 'cat', 'dog', 'cart'}
    tree(s, nodes, edges, r=16, colors={k: (GREEN, GREEN_S) for k in ends})
    s.text(480, 230, 'green = a word ends here', 12, color=GREEN_S)
    s.text(480, 250, '(the * marker)', 12, color=MUTED)
    s.text(70, 60, 'prefix "ca" → 3 words', 12, color=MUTED)
    s.save('trie.svg')


def graph_repr():
    s = Svg(700, 260)
    s.text(350, 18, 'One directed graph, two representations', 15, weight='bold')
    pos = {0: (60, 80), 1: (180, 80), 2: (180, 200), 3: (60, 200)}
    edges = [(0, 1), (1, 2), (2, 0), (2, 3), (3, 2)]
    for a, b in edges:
        (x1, y1), (x2, y2) = pos[a], pos[b]
        dx, dy = x2 - x1, y2 - y1
        d = (dx * dx + dy * dy) ** 0.5
        off = 6 if (b, a) in edges else 0
        nx, ny = -dy / d * off, dx / d * off
        s.line(x1 + dx / d * 22 + nx, y1 + dy / d * 22 + ny, x2 - dx / d * 24 + nx, y2 - dy / d * 24 + ny, arrow=True)
    for k, (x, y) in pos.items():
        s.circle(x, y, 20, str(k))
    s.text(300, 50, 'adjacency list', 13, weight='bold', anchor='start')
    adj = {0: [1], 1: [2], 2: [0, 3], 3: [2]}
    for i, (k, lst) in enumerate(adj.items()):
        y = 80 + i * 40
        s.box(300, y - 14, 30, 28, str(k), ORANGE, ORANGE_S, 13)
        x = 345
        for v in lst:
            s.line(x - 14, y, x + 2, y, arrow=True)
            s.box(x + 4, y - 14, 30, 28, str(v), BLUE, BLUE_S, 13)
            x += 50
    s.text(560, 50, 'adjacency matrix', 13, weight='bold')
    for i in range(4):
        s.text(510 + i * 34, 74, str(i), 12, color=MUTED)
        s.text(482, 98 + i * 34, str(i), 12, color=MUTED)
        for j in range(4):
            on = (i, j) in edges
            s.box(494 + j * 34, 82 + i * 34, 32, 32, '1' if on else '0', GREEN if on else GREY, GREEN_S if on else GREY_S, 13)
    s.text(350, 244, 'List: space O(V + E), loop over neighbors fast.  Matrix: O(V²) space, O(1) “is there an edge?”', 11, color=MUTED)
    s.save('graph-representations.svg')


def bfs_dfs():
    s = Svg(700, 270)
    s.text(350, 18, 'Search from node 0: DFS dives deep, BFS spreads level by level', 14, weight='bold')
    pos = {0: (110, 60), 1: (50, 140), 4: (110, 140), 5: (170, 140), 3: (50, 220), 2: (170, 220)}
    edges = [(0, 1), (0, 4), (0, 5), (1, 3), (5, 2), (3, 2)]
    for a, b in edges:
        (x1, y1), (x2, y2) = pos[a], pos[b]
        s.line(x1, y1, x2, y2, color=GREY_S)
    for k, (x, y) in pos.items():
        s.circle(x, y, 18, str(k))
    s.text(110, 256, 'neighbors visited in numeric order', 11, color=MUTED)
    dfs = ['0', '1', '3', '2', '5', '4']
    bfs = ['0', '1', '4', '5', '3', '2']
    for row, (title, seq, col, note) in enumerate((
            ('DFS (recursion / stack)', dfs, ORANGE, '0 → 1 → 3 → 2 → 5, back up, then 4'),
            ('BFS (queue)', bfs, GREEN, 'distance 0 | distance 1: 1 4 5 | distance 2: 3 2'))):
        y = 80 + row * 100
        s.text(290, y - 26, title, 13, weight='bold', anchor='start')
        for i, v in enumerate(seq):
            s.box(290 + i * 48, y - 12, 40, 32, v, col, ORANGE_S if col == ORANGE else GREEN_S)
        s.text(290, y + 36, note, 11, color=MUTED, anchor='start')
    s.save('bfs-dfs.svg')


# --------------------------------------------------------------------- lesson 5

def bit_masks():
    s = Svg(660, 300)
    s.text(330, 18, 'The three masks: get, set, clear bit i  (here i = 2)', 14, weight='bold')
    num = '10110011'
    rows = [
        ('num', num, None),
        ('1 << 2', '00000100', None),
        ('num & (1<<2)', '00000000', 'get → 0 means bit 2 is 0'),
        ('num | (1<<2)', '10110111', 'set → bit 2 forced to 1'),
        ('~(1<<2)', '11111011', None),
        ('num & ~(1<<2)', '10110011', 'clear → bit 2 forced to 0'),
    ]
    for r, (lab, bits, note) in enumerate(rows):
        y = 48 + r * 40
        s.text(130, y + 15, lab, 13, mono=True, anchor='end')
        for i, b in enumerate(bits):
            hi = i == 5
            fill, st = (ORANGE, ORANGE_S) if hi else ((BLUE, BLUE_S) if b == '1' else (GREY, GREY_S))
            s.box(145 + i * 32, y, 30, 30, b, fill, st, 13)
        if note:
            s.text(415, y + 15, note, 12, color=MUTED, anchor='start')
    s.text(145 + 5 * 32 + 15, 290, '↑ bit 2', 11, color=ORANGE_S)
    s.save('bit-masks.svg')


def bit_ops():
    s = Svg(640, 220)
    s.text(320, 18, 'AND, OR, XOR, shifts on 8-bit values', 14, weight='bold')
    rows = [('a', '01101100'), ('b', '00111010'), ('a & b', '00101000'), ('a | b', '01111110'),
            ('a ^ b', '01010110'), ('a << 1', '11011000')]
    for r, (lab, bits) in enumerate(rows):
        y = 38 + r * 30
        s.text(120, y + 13, lab, 13, mono=True, anchor='end')
        for i, b in enumerate(bits):
            s.box(135 + i * 28, y, 26, 26, b, BLUE if b == '1' else GREY, BLUE_S if b == '1' else GREY_S, 12)
    notes = ['& → 1 only if both are 1', '| → 1 if either is 1', '^ → 1 if they differ', '<< 1 → ×2, bits slide left']
    for i, n in enumerate(notes):
        s.text(380, 104 + i * 30, n, 12, color=MUTED, anchor='start')
    s.save('bit-ops.svg')


def twos_complement():
    s = Svg(620, 200)
    s.text(310, 18, "Two's complement (4 bits shown): −x = ~x + 1", 14, weight='bold')
    rows = [('5', '0101'), ('~5', '1010'), ('+1 → −5', '1011')]
    for r, (lab, bits) in enumerate(rows):
        y = 44 + r * 40
        s.text(140, y + 15, lab, 13, mono=True, anchor='end')
        for i, b in enumerate(bits):
            sign = i == 0
            s.box(155 + i * 34, y, 32, 30, b, ORANGE if sign else (BLUE if b == '1' else GREY),
                  ORANGE_S if sign else (BLUE_S if b == '1' else GREY_S), 13)
    s.text(420, 60, 'leftmost bit = sign', 12, color=ORANGE_S, anchor='start')
    s.text(420, 90, '1011 = −8 + 2 + 1 = −5', 12, mono=True, anchor='start')
    s.text(310, 180, '>> keeps the sign (arithmetic) · >>> fills with 0 (logical)', 12, color=MUTED)
    s.save('twos-complement.svg')


# --------------------------------------------------------------------- lesson 6

def fib_tree(memo=False):
    s = Svg(700, 300)
    title = 'fib(5) with memo: each value computed once' if memo else 'fib(5) without memo: the same calls repeat'
    s.text(350, 18, title, 14, weight='bold')
    shape = {'5': ('f5', None, None), '4': ('f4', '5', 'L'), '3b': ('f3', '5', 'R'),
             '3': ('f3', '4', 'L'), '2c': ('f2', '4', 'R'), '2': ('f2', '3', 'L'), '1a': ('f1', '3', 'R'),
             '2d': ('f2', '3b', 'L'), '1d': ('f1', '3b', 'R'),
             '1': ('f1', '2', 'L'), '0': ('f0', '2', 'R'),
             '1c': ('f1', '2c', 'L'), '0c': ('f0', '2c', 'R'),
             '1e': ('f1', '2d', 'L'), '0e': ('f0', '2d', 'R')}
    if memo:
        keep = {'5', '4', '3b', '3', '2c', '2', '1a', '1', '0'}
        shape = {k: v for k, v in shape.items() if k in keep}
    p = layout(shape, 0, 52, 700, 50)
    cols = {}
    for k in shape:
        if k in ('3b', '2c', '2d', '1c', '0c', '1e', '0e', '1d'):
            cols[k] = (RED, RED_S) if not memo else (GREEN, GREEN_S)
        if memo and k in ('3b', '2c'):
            cols[k] = (GREEN, GREEN_S)
    tree(s, p, edges_of(shape), r=17, colors=cols)
    if memo:
        s.text(350, 288, 'Green calls return memo[n] right away → O(n) calls instead of O(2ⁿ).', 12, color=GREEN_S)
    else:
        s.text(350, 288, 'Red calls repeat work already done on the left. Calls ≈ 2ⁿ.', 12, color=RED_S)
    s.save('fib-memo-tree.svg' if memo else 'fib-recursion-tree.svg')


def triple_step():
    s = Svg(620, 260)
    s.text(310, 18, 'Triple step: ways(n) = ways(n−1) + ways(n−2) + ways(n−3)', 14, weight='bold')
    ways = [1, 1, 2, 4, 7, 13]
    for i, w in enumerate(ways):
        x = 60 + i * 86
        y = 220 - i * 26
        s.rect(x, y, 86, 220 - y + 20, GREY, GREY_S, rx=0)
        s.text(x + 43, y + 14, f'step {i}', 12, color=MUTED)
        s.box(x + 18, y - 34, 50, 26, str(w), GREEN if i >= 3 else BLUE, GREEN_S if i >= 3 else BLUE_S, 13)
    s.path('M 120 150 C 200 90, 300 80, 390 100', color=ORANGE_S, arrow=True, dash='5 4')
    s.text(180, 70, 'ways(4): 7 = 4 + 2 + 1', 13, mono=True, color=ORANGE_S)
    s.save('triple-step.svg')


def robot_grid():
    s = Svg(560, 260)
    s.text(280, 18, 'Robot in a grid: count paths moving only right or down', 14, weight='bold')
    R, C = 4, 5
    blocked = {(1, 1), (2, 3)}
    dp = [[0] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            if (r, c) in blocked:
                continue
            if r == 0 and c == 0:
                dp[r][c] = 1
            else:
                dp[r][c] = (dp[r - 1][c] if r else 0) + (dp[r][c - 1] if c else 0)
    for r in range(R):
        for c in range(C):
            x, y = 100 + c * 56, 40 + r * 48
            if (r, c) in blocked:
                s.box(x, y, 56, 48, '✕', RED, RED_S, 16)
            else:
                end = (r, c) == (R - 1, C - 1)
                s.box(x, y, 56, 48, str(dp[r][c]), ORANGE if end else BLUE, ORANGE_S if end else BLUE_S, 14)
    s.text(280, 246, 'Each cell = cell above + cell to the left (0 if blocked).', 12, color=MUTED)
    s.save('robot-grid.svg')


# --------------------------------------------------------------------- lesson 7

def binary_search():
    s = Svg(660, 230)
    s.text(330, 18, 'Binary search for 23: halve the range each step', 14, weight='bold')
    arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
    steps = [(0, 9, 4), (5, 9, 7), (5, 6, 5)]
    for r, (lo, hi, mid) in enumerate(steps):
        y = 40 + r * 56
        for i, v in enumerate(arr):
            inr = lo <= i <= hi
            fill, st = (ORANGE, ORANGE_S) if i == mid else ((BLUE, BLUE_S) if inr else (GREY, GREY_S))
            s.box(40 + i * 52, y, 50, 32, str(v), fill, st, 13)
        res = '16 < 23 → go right' if r == 0 else ('56 > 23 → go left' if r == 1 else 'found at index 5')
        s.text(40, y + 44, f'low={lo} high={hi} mid={mid}: {res}', 11, color=MUTED, anchor='start', mono=True)
    s.save('binary-search.svg')


def merge_sort():
    s = Svg(680, 320)
    s.text(340, 18, 'Merge sort: split down to single items, merge back in order', 14, weight='bold')
    levels = [
        [[38, 27, 43, 3, 9, 82, 10, 5]],
        [[38, 27, 43, 3], [9, 82, 10, 5]],
        [[38, 27], [43, 3], [9, 82], [10, 5]],
        [[27, 38], [3, 43], [9, 82], [5, 10]],
        [[3, 27, 38, 43], [5, 9, 10, 82]],
        [[3, 5, 9, 10, 27, 38, 43, 82]],
    ]
    for r, groups in enumerate(levels):
        y = 36 + r * 44
        total = sum(len(g) for g in groups) * 34 + (len(groups) - 1) * 22
        x = 340 - total / 2
        merging = r >= 3
        for g in groups:
            for v in g:
                s.box(x, y, 34, 30, str(v), GREEN if merging else BLUE, GREEN_S if merging else BLUE_S, 12)
                x += 34
            x += 22
    s.text(40, 80, 'split', 12, color=BLUE_S, anchor='start')
    s.text(40, 210, 'merge', 12, color=GREEN_S, anchor='start')
    s.text(340, 306, 'log n levels × O(n) merging per level → O(n log n); helper array → O(n) space', 11, color=MUTED)
    s.save('merge-sort.svg')


def quick_partition():
    s = Svg(660, 220)
    s.text(330, 18, 'Quick sort partition around pivot 30', 14, weight='bold')
    before = [12, 45, 7, 30, 61, 18, 33, 4]
    after = [12, 4, 7, 18, 30, 61, 33, 45]
    for r, (arr, lab) in enumerate(((before, 'before'), (after, 'after'))):
        y = 50 + r * 80
        s.text(60, y + 16, lab, 12, color=MUTED, anchor='end')
        for i, v in enumerate(arr):
            if v == 30:
                fill, st = ORANGE, ORANGE_S
            elif r == 1:
                fill, st = (GREEN, GREEN_S) if v < 30 else (BLUE, BLUE_S)
            else:
                fill, st = GREY, GREY_S
            s.box(70 + i * 62, y, 56, 32, str(v), fill, st, 13)
    s.text(70 + 2 * 62, 176, '< 30', 12, color=GREEN_S)
    s.text(70 + 6 * 62, 176, '> 30', 12, color=BLUE_S)
    s.text(330, 204, 'Then quick-sort each side. Average O(n log n), worst O(n²) with bad pivots.', 11, color=MUTED)
    s.save('quick-sort-partition.svg')


def rotated_array():
    s = Svg(640, 170)
    s.text(320, 18, 'Rotated sorted array: one half is always in order', 14, weight='bold')
    arr = [15, 16, 19, 20, 25, 1, 3, 4, 5, 7, 10, 14]
    for i, v in enumerate(arr):
        left = i < 5
        s.box(20 + i * 50, 50, 48, 32, str(v), ORANGE if left else BLUE, ORANGE_S if left else BLUE_S, 13)
    s.text(20 + 2.5 * 50, 100, 'sorted run A', 12, color=ORANGE_S)
    s.text(20 + 8.5 * 50, 100, 'sorted run B', 12, color=BLUE_S)
    s.text(320, 136, 'Compare a[mid] with a[low]: if a[low] ≤ a[mid], the left half is sorted —', 12, color=MUTED)
    s.text(320, 156, 'check whether the target is inside it; otherwise search the other half.', 12, color=MUTED)
    s.save('rotated-array.svg')


def big_o():
    s = Svg(680, 280)
    s.text(310, 18, 'How runtimes grow', 14, weight='bold')
    x0, y0, W, H = 60, 250, 520, 210
    s.line(x0, y0, x0 + W, y0, arrow=True)
    s.line(x0, y0, x0, y0 - H, arrow=True)
    s.text(x0 + W, y0 + 16, 'n', 12, color=MUTED)
    import math
    curves = [
        ('O(1)', lambda n: 1, GREEN_S),
        ('O(log n)', lambda n: math.log2(n + 1), BLUE_S),
        ('O(n)', lambda n: n, INK),
        ('O(n log n)', lambda n: n * math.log2(n + 1), ORANGE_S),
        ('O(n²)', lambda n: n * n, RED_S),
    ]
    N = 12
    top = 60
    for name, f, col in curves:
        pts = []
        for i in range(0, 101):
            n = i / 100 * N
            v = min(f(n), top)
            pts.append((x0 + i / 100 * W, y0 - v / top * H))
        d = 'M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in pts)
        s.path(d, color=col, sw=2)
        lx, ly = pts[-1] if f(N) <= top else next(p for p in pts if p[1] <= y0 - H + 1)
        if name == 'O(1)':
            s.text(x0 + W + 6, ly + 2, name, 12, color=col, anchor='start', weight='bold')
        elif name == 'O(log n)':
            s.text(x0 + W + 6, ly - 12, name, 12, color=col, anchor='start', weight='bold')
        else:
            s.text(lx - 4, ly - 10, name, 12, color=col, anchor='end', weight='bold')
    s.save('big-o-growth.svg')


def main():
    os.makedirs(OUT, exist_ok=True)
    for fn in (big_o, hash_table, arraylist_resize, string_builder, rotate_matrix,
               linked_lists, runner, delete_middle, loop_detect,
               stack_queue, min_stack, queue_two_stacks,
               tree_shapes, bst, traversals, heap_insert, trie, graph_repr, bfs_dfs,
               bit_ops, bit_masks, twos_complement,
               lambda: fib_tree(False), lambda: fib_tree(True), triple_step, robot_grid,
               binary_search, merge_sort, quick_partition, rotated_array):
        fn()
    import sys
    sys.path.insert(0, os.path.dirname(__file__))
    from gen_junior_svgs_part2 import ALL_PART2
    for fn in ALL_PART2:
        fn()
    print('\n'.join(sorted(os.listdir(OUT))))


if __name__ == '__main__':
    main()
