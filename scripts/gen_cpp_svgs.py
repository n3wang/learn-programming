#!/usr/bin/env python3
"""Diagrams for cpp/intermediate-lessons (inspired by More Effective C++). Our own drawings.

    python3 scripts/gen_cpp_svgs.py   →   static/img/cpp-intermediate/*.svg
"""
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import gen_junior_svgs as g
from gen_junior_svgs import Svg, INK, MUTED, BLUE, BLUE_S, ORANGE, ORANGE_S, GREEN, GREEN_S, RED, RED_S, GREY, GREY_S
from gen_junior_svgs_part2 import PURPLE, PURPLE_S

g.OUT = os.path.join(os.path.dirname(__file__), '..', 'static', 'img', 'cpp-intermediate')


def array_stride():
    s = Svg(720, 250)
    s.text(360, 20, 'Arrays are not polymorphic: base-sized steps over derived-sized objects', 14, weight='bold')
    s.text(20, 62, 'Derived[3] in memory (each object 12 bytes):', 12, anchor='start', color=MUTED)
    for i in range(3):
        x = 40 + i * 210
        s.rect(x, 74, 140, 40, BLUE, BLUE_S)
        s.text(x + 70, 99, f'Base part {i}', 12)
        s.rect(x + 140, 74, 70, 40, ORANGE, ORANGE_S)
        s.text(x + 175, 99, 'extra', 12)
    s.text(380, 150, 'b[i] on a Base* steps by sizeof(Base) = 8 bytes:', 12, anchor='start', color=MUTED)
    for i, x in enumerate([40, 180, 320]):
        ok = i == 0
        s.line(x, 190, x, 118, color=GREEN_S if ok else RED_S, arrow=True)
        s.text(x, 208, f'b[{i}]', 12, color=GREEN_S if ok else RED_S, weight='bold')
    s.text(380, 172, 'b[1], b[2] land in the middle of objects', 12, anchor='start', color=RED_S)
    s.text(380, 190, '→ garbage reads, undefined behavior', 12, anchor='start', color=RED_S)
    s.text(360, 238, 'Fix: store pointers (vector<unique_ptr<Base>>), never Base* to a Derived[] array.', 12, color=MUTED)
    s.save('array-stride.svg')


def stack_unwinding():
    s = Svg(700, 260)
    s.text(350, 20, 'Stack unwinding: destructors of finished local objects run as the exception flies', 14, weight='bold')
    frames = [('main()', 'catch (const exception&)', GREEN, GREEN_S),
              ('process()', 'File f;   unique_ptr<Buf> b;', BLUE, BLUE_S),
              ('parse()', 'Lock lk(m);   throw runtime_error', RED, RED_S)]
    for i, (name, body, fill, st) in enumerate(frames):
        y = 50 + i * 62
        s.rect(40, y, 360, 50, fill, st)
        s.text(56, y + 20, name, 13, anchor='start', weight='bold')
        s.text(56, y + 39, body, 12, anchor='start', mono=True)
    s.line(430, 210, 430, 70, color=RED_S, arrow=True, sw=2.2)
    s.text(442, 200, 'exception travels up', 12, anchor='start', color=RED_S)
    s.text(442, 160, '1. ~Lock() unlocks m', 12, anchor='start', color=GREEN_S)
    s.text(442, 132, '2. ~unique_ptr frees b', 12, anchor='start', color=GREEN_S)
    s.text(442, 112, '3. ~File() closes f', 12, anchor='start', color=GREEN_S)
    s.text(442, 80, '4. handler runs', 12, anchor='start', color=INK)
    s.text(350, 246, 'Raw pointers have no destructor, so a plain new … delete pair leaks when something in between throws.', 12, color=MUTED)
    s.save('stack-unwinding.svg')


def refcount_cow():
    s = Svg(720, 270)
    s.text(360, 20, 'Reference counting with copy-on-write', 14, weight='bold')
    # before
    s.text(180, 50, 'String b = a;   (share)', 13, mono=True, color=BLUE_S, weight='bold')
    s.box(40, 70, 70, 34, 'a', BLUE, BLUE_S, 13)
    s.box(40, 130, 70, 34, 'b', BLUE, BLUE_S, 13)
    s.rect(180, 92, 150, 50, ORANGE, ORANGE_S)
    s.text(255, 112, '"hello"', 13, mono=True)
    s.text(255, 132, 'refCount = 2', 12, mono=True, color=ORANGE_S)
    s.line(110, 87, 178, 110, arrow=True)
    s.line(110, 147, 178, 126, arrow=True)
    # after
    s.text(540, 50, 'b[0] = \'j\';   (copy, then write)', 13, mono=True, color=PURPLE_S, weight='bold')
    s.box(400, 70, 70, 34, 'a', BLUE, BLUE_S, 13)
    s.box(400, 170, 70, 34, 'b', BLUE, BLUE_S, 13)
    s.rect(540, 66, 150, 50, ORANGE, ORANGE_S)
    s.text(615, 86, '"hello"', 13, mono=True)
    s.text(615, 106, 'refCount = 1', 12, mono=True, color=ORANGE_S)
    s.rect(540, 164, 150, 50, GREEN, GREEN_S)
    s.text(615, 184, '"jello"', 13, mono=True)
    s.text(615, 204, 'refCount = 1', 12, mono=True, color=GREEN_S)
    s.line(470, 87, 538, 90, arrow=True)
    s.line(470, 187, 538, 189, arrow=True)
    s.text(360, 252, 'Copies are O(1) until someone writes; only the writer pays for a private copy.', 12, color=MUTED)
    s.save('refcount-cow.svg')


def proxy_class():
    s = Svg(700, 230)
    s.text(350, 20, 'A proxy makes data[r][c] work on a class: operator[] returns a stand-in', 14, weight='bold')
    s.box(30, 80, 120, 40, 'data', BLUE, BLUE_S, 13)
    s.box(250, 80, 150, 40, 'RowProxy', PURPLE, PURPLE_S, 13)
    s.box(500, 80, 150, 40, 'int& cell', GREEN, GREEN_S, 13)
    s.line(150, 100, 248, 100, arrow=True)
    s.text(199, 90, '[r]', 13, mono=True, color=ORANGE_S)
    s.line(400, 100, 498, 100, arrow=True)
    s.text(449, 90, '[c]', 13, mono=True, color=ORANGE_S)
    s.text(325, 145, 'remembers (array, r)', 12, color=MUTED)
    s.text(350, 185, 'The same idea separates reads from writes: a proxy can convert to the value (read)', 12, color=MUTED)
    s.text(350, 203, 'or accept operator= (write), so copy-on-write only copies on an actual write.', 12, color=MUTED)
    s.save('proxy-class.svg')


def double_dispatch():
    s = Svg(660, 270)
    s.text(330, 20, 'Double dispatch: the result depends on BOTH dynamic types', 14, weight='bold')
    kinds = ['Ship', 'Station', 'Asteroid']
    cell = {('Ship', 'Ship'): 'bounce', ('Ship', 'Station'): 'dock', ('Ship', 'Asteroid'): 'damage',
            ('Station', 'Ship'): 'dock', ('Station', 'Station'): '—', ('Station', 'Asteroid'): 'shield',
            ('Asteroid', 'Ship'): 'damage', ('Asteroid', 'Station'): 'shield', ('Asteroid', 'Asteroid'): 'split'}
    x0, y0, w, h = 180, 60, 140, 46
    for j, k in enumerate(kinds):
        s.box(x0 + j * w, y0, w - 6, 34, k, ORANGE, ORANGE_S, 12, mono=False)
    for i, a in enumerate(kinds):
        s.box(40, y0 + 44 + i * h, 130, 38, a, BLUE, BLUE_S, 12, mono=False)
        for j, b in enumerate(kinds):
            s.box(x0 + j * w, y0 + 44 + i * h, w - 6, 38, cell[(a, b)], GREEN if cell[(a, b)] != '—' else GREY,
                  GREEN_S if cell[(a, b)] != '—' else GREY_S, 12, mono=False)
    s.text(105, 92, 'a  \\  b', 12, color=MUTED)
    s.text(330, 256, 'One virtual call picks the row (a); a second virtual call picks the column (b).', 12, color=MUTED)
    s.save('double-dispatch.svg')


def object_layout():
    s = Svg(700, 230)
    s.text(350, 20, 'What virtual functions cost: a vptr per object, a vtable per class', 14, weight='bold')
    s.rect(40, 60, 170, 110, BLUE, BLUE_S)
    s.text(125, 80, 'Widget object', 13, weight='bold')
    s.box(55, 92, 140, 30, 'vptr', ORANGE, ORANGE_S, 12)
    s.box(55, 128, 140, 30, 'int id', BLUE, BLUE_S, 12)
    s.rect(330, 60, 190, 110, GREY, GREY_S)
    s.text(425, 80, 'Widget vtable (one per class)', 12, weight='bold')
    s.box(345, 92, 160, 30, '&Widget::draw', GREY, GREY_S, 12)
    s.box(345, 128, 160, 30, '&Widget::~Widget', GREY, GREY_S, 12)
    s.line(195, 107, 343, 107, arrow=True, color=ORANGE_S)
    s.text(590, 95, 'call = load vptr,', 12, color=MUTED)
    s.text(590, 113, 'load slot, jump', 12, color=MUTED)
    s.text(590, 131, '(rarely inlinable)', 12, color=RED_S)
    s.text(350, 205, 'sizeof grows by one pointer; virtual base classes and RTTI add more.', 12, color=MUTED)
    s.save('object-layout.svg')


def main():
    os.makedirs(g.OUT, exist_ok=True)
    for fn in (array_stride, stack_unwinding, refcount_cow, proxy_class, double_dispatch, object_layout):
        fn()
    print('\n'.join(sorted(os.listdir(g.OUT))))


if __name__ == '__main__':
    main()
