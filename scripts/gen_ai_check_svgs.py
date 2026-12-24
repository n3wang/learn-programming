"""Diagrams for the AI Engineering Check pages. Original drawings.

Run:  python3 scripts/gen_ai_check_svgs.py
Writes static/img/ai-engineering/*.svg, in the same style and colors as the
Java junior diagrams (Svg helper from gen_junior_svgs.py).
"""

import os
import gen_junior_svgs as base
from gen_junior_svgs import (Svg, MUTED, BLUE, BLUE_S, ORANGE, ORANGE_S, GREEN, GREEN_S,
                             GREY, GREY_S)

base.OUT = os.path.join(os.path.dirname(__file__), '..', 'static', 'img', 'ai-engineering')
PURPLE = '#e5dbff'
PURPLE_S = '#7048e8'


def flow(s, y, h, steps, x0=20, gap=26, size=13):
    """A row of boxes joined by arrows. steps: [(label, width, fill, stroke)]. Returns box x ranges."""
    x, spans = x0, []
    for i, (label, w, fill, stroke) in enumerate(steps):
        if i:
            s.line(x - gap, y + h / 2, x - 2, y + h / 2, arrow=True)
        s.box(x, y, w, h, label, fill, stroke, size=size, mono=False)
        spans.append((x, x + w))
        x += w + gap
    return spans


def sampling():
    s = Svg(660, 270)
    s.text(330, 20, 'Next-token probabilities for "I am driving a …"', 14, weight='bold')
    rows = [('car', 0.50), ('truck', 0.25), ('bus', 0.15), ('bike', 0.07), ('elephant', 0.03)]
    total = 0
    for i, (word, p) in enumerate(rows):
        y = 48 + i * 34
        total += p
        kept = i < 3
        s.text(110, y + 12, word, 13, anchor='end', mono=True)
        s.rect(122, y, p * 560, 24, GREEN if kept else GREY, GREEN_S if kept else GREY_S)
        s.text(122 + p * 560 + 10, y + 12, f'{p:.2f}', 12, anchor='start', mono=True)
        s.text(560, y + 12, f'{total:.2f}', 13, mono=True, color=GREEN_S if kept else MUTED)
    s.text(560, 40, 'running total', 11, color=MUTED)
    s.line(90, 145, 620, 145, color=ORANGE_S, dash='6 4', sw=2)
    s.text(330, 242, 'Dashed line = where the candidate list is cut', 12, color=ORANGE_S)
    s.save('sampling-cut.svg')


def forward_pass():
    s = Svg(660, 215)
    s.text(330, 20, 'One forward pass → one new token', 14, weight='bold')
    spans = flow(s, 60, 50, [
        ('Tokenizer', 90, BLUE, BLUE_S), ('Embeddings', 100, BLUE, BLUE_S),
        ('Transformer blocks', 150, PURPLE, PURPLE_S), ('LM head', 85, ORANGE, ORANGE_S),
        ('Pick a token', 95, GREEN, GREEN_S)], x0=18)
    for (a, b), t in zip(spans, ['text → ids', 'ids → vectors', 'attention + feedforward',
                                 'one score per vocab token', 'greedy or sampled']):
        s.text((a + b) / 2, 128, t, 10.5, color=MUTED)
    a, b = spans[-1], spans[0]
    xe, xs = (a[0] + a[1]) / 2, (b[0] + b[1]) / 2
    s.path(f'M{xe},140 L{xe},180 L{xs},180 L{xs},142', color=ORANGE_S, arrow=True, dash='5 4')
    s.text(330, 194, 'add the new token to the input and repeat', 12, color=ORANGE_S)
    s.save('forward-pass.svg')


def react():
    s = Svg(660, 240)
    s.text(330, 20, 'The ReAct loop', 14, weight='bold')
    flow(s, 60, 52, [('Question', 90, GREY, GREY_S), ('Thought', 100, PURPLE, PURPLE_S),
                     ('Action', 100, ORANGE, ORANGE_S), ('Observation', 120, BLUE, BLUE_S)], x0=30, gap=40)
    # Question 30-120, Thought 160-260, Action 300-400, Observation 440-560
    s.path('M500,112 L500,150 L225,150 L225,114', arrow=True, dash='5 4')
    s.text(362, 164, 'not finished: think again', 12, color=MUTED)
    s.line(190, 112, 190, 186, color=GREEN_S, arrow=True)
    s.box(130, 188, 120, 38, 'Final Answer', GREEN, GREEN_S, size=13, mono=False)
    s.text(350, 48, 'calls a tool', 11, color=MUTED)
    s.text(500, 48, 'what the tool returned', 11, color=MUTED)
    s.save('react-loop.svg')


def rag():
    s = Svg(660, 215)
    s.text(330, 20, 'Retrieve → rerank → generate', 14, weight='bold')
    spans = flow(s, 60, 50, [
        ('Question', 80, GREY, GREY_S), ('Dense retrieval', 125, BLUE, BLUE_S),
        ('Reranker', 95, ORANGE, ORANGE_S), ('LLM', 70, PURPLE, PURPLE_S),
        ('Cited answer', 110, GREEN, GREEN_S)], x0=20, gap=34)
    for (a, b), t in zip(spans, ['', '1,000,000 → 100', '100 → 3', 'reads 3 chunks', '']):
        s.text((a + b) / 2, 128, t, 11, color=MUTED)
    a, b = spans[1]
    s.box((a + b) / 2 - 70, 165, 140, 34, 'chunk embeddings', BLUE, BLUE_S, size=12, mono=False)
    s.line((a + b) / 2, 163, (a + b) / 2, 140, arrow=True)
    s.save('rag-pipeline.svg')


def encoders():
    s = Svg(660, 290)
    s.line(330, 40, 330, 275, color=GREY_S, dash='4 4')
    s.text(165, 20, 'Model 1', 14, weight='bold')
    s.text(495, 20, 'Model 2', 14, weight='bold')
    for x, lab in ((50, 'Sentence A'), (180, 'Sentence B')):
        s.box(x, 45, 100, 34, lab, GREY, GREY_S, size=12, mono=False)
        s.line(x + 50, 79, x + 50, 108, arrow=True)
    s.box(50, 110, 230, 44, 'BERT (both together)', PURPLE, PURPLE_S, size=13, mono=False)
    s.line(165, 154, 165, 218, arrow=True)
    s.box(115, 220, 100, 38, 'score', GREEN, GREEN_S, size=13, mono=False)
    for x, lab in ((380, 'Sentence A'), (510, 'Sentence B')):
        s.box(x, 45, 100, 34, lab, GREY, GREY_S, size=12, mono=False)
        s.line(x + 50, 79, x + 50, 108, arrow=True)
        s.box(x, 110, 100, 44, 'BERT', PURPLE, PURPLE_S, size=13, mono=False)
        s.line(x + 50, 154, x + 50, 171, arrow=True)
        s.box(x, 173, 100, 26, 'vector', BLUE, BLUE_S, size=12, mono=False)
        s.line(x + 50, 199, 495 + (-20 if x < 450 else 20), 220, arrow=True)
    s.box(445, 222, 100, 38, 'cosine', GREEN, GREEN_S, size=13, mono=False)
    s.text(495, 278, 'both BERTs share the same weights', 11, color=MUTED)
    s.save('two-encoders.svg')


if __name__ == '__main__':
    os.makedirs(base.OUT, exist_ok=True)
    for draw in (sampling, forward_pass, react, rag, encoders):
        draw()
    print('\n'.join(sorted(os.listdir(base.OUT))))
