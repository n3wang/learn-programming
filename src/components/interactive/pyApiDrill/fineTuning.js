/** Check 5 — Creating Embedding Models + Fine-Tuning Representation Models. */
import {card, uses} from './cardHelpers';

const py = String.raw;

export const CHALLENGES = [
  card({
    id: 'aie5-cosine-loss', lesson: 'aie-10', api: 'sbert-losses', title: 'Cosine similarity loss', defines: 'cosine_loss',
    prompt: 'Write `cosine_loss(A, B, labels)`: compute the cosine similarity of each **row pair**, then return the mean squared difference from the labels ([[green:1]] = similar, [[red:0]] = different).',
    given: 'import numpy as np',
    todo: 'cosine_loss(A, B, labels) -> float',
    solution: py`
def cosine_loss(A, B, labels):
    dots = (A * B).sum(axis=1)
    cos = dots / (np.linalg.norm(A, axis=1) * np.linalg.norm(B, axis=1))
    return np.mean((cos - labels) ** 2)`,
    main: py`
A = np.array([[1.0, 0.0], [3.0, 4.0]])
B = np.array([[2.0, 0.0], [4.0, 3.0]])
print(f"{cosine_loss(A, B, np.array([1, 1])):.4f}")
print(f"{cosine_loss(A, B, np.array([1, 0])):.4f}")`,
    out: '0.0008\n0.4608',
  }),
  card({
    id: 'aie5-mnr', lesson: 'aie-10', api: 'logsumexp', title: 'MNR loss', defines: 'mnr_loss',
    prompt: 'In a batch, anchor `i` belongs with positive `i`; every other positive is an [[red:in-batch negative]]. Write `mnr_loss(sims, scale)`: multiply by `scale`, take the **log-softmax of each row**, and return minus the mean of the diagonal.',
    given: py`
import numpy as np
from scipy.special import logsumexp

good = np.array([[0.9, 0.1], [0.2, 0.8]])  # sims[i][j] = cos(anchor i, positive j)
bad = good[::-1]`,
    todo: 'mnr_loss(sims, scale) -> float',
    solution: py`
def mnr_loss(sims, scale):
    scores = sims * scale
    log_probs = scores - logsumexp(scores, axis=1, keepdims=True)
    return -np.diag(log_probs).mean()`,
    main: py`
print(f"{mnr_loss(good, 1):.3f} {mnr_loss(good, 10):.3f}")
print(f"{mnr_loss(bad, 1):.3f} {mnr_loss(bad, 10):.3f}")
print(f"{mnr_loss(np.zeros((4, 4)), 20):.3f}")`,
    out: '0.404 0.001\n1.104 7.001\n1.386',
  }),
  card({
    id: 'aie5-hard-negative', lesson: 'aie-10', api: 'sbert-mining', title: 'Pick the hard negative', defines: 'hardest_negative',
    prompt: 'Hard negatives look right but are wrong. Write `hardest_negative(sims, positive)`: return the index with the **highest similarity** that is [[red:not]] the positive. Do not change `sims`.',
    given: py`
import numpy as np

docs = ["Kyoto has 1.4M people", "Eiffel Tower, 1889", "Osaka has 2.7M people", "Kyoto temples"]
sims = np.array([0.91, 0.05, 0.84, 0.62])`,
    todo: 'hardest_negative(sims, positive) -> index',
    solution: py`
def hardest_negative(sims, positive):
    masked = sims.copy()
    masked[positive] = -np.inf
    return int(masked.argmax())`,
    main: py`
print(docs[hardest_negative(sims, 0)])
print(sims.tolist())`,
    out: 'Osaka has 2.7M people\n[0.91, 0.05, 0.84, 0.62]',
  }),
  card({
    id: 'aie5-evaluator', lesson: 'aie-10', api: 'scipy-spearman', title: 'Evaluate on STS pairs',
    prompt: 'An STS evaluator asks whether the model ranks pairs in the **same order** as people do. Use `spearmanr` to compare `model_sims` with `human_scores`, and store the correlation in `rho`.',
    given: py`
from scipy.stats import spearmanr

human_scores = [5.0, 4.0, 2.5, 1.0, 0.0]
model_sims = [0.95, 0.70, 0.75, 0.30, 0.10]`,
    todo: 'rho = …',
    solution: 'rho = spearmanr(human_scores, model_sims).statistic',
    main: py`
print(f"{rho:.2f}")`,
    out: '0.90',
    checks: [uses('spearmanr\\(', 'spearmanr(…)')],
  }),
  card({
    id: 'aie5-augmented', lesson: 'aie-10', api: 'pd-concat', title: 'Gold + silver data', defines: 'combine',
    prompt: 'Augmented SBERT: write `combine(gold, silver)`. Stack both tables with a fresh index and drop repeated `(s1, s2)` pairs. When a pair is in both, keep the **gold** row, since a person labeled it.',
    given: py`
import pandas as pd

gold = pd.DataFrame({"s1": ["a", "b"], "s2": ["x", "y"], "label": [1, 0]})
silver = pd.DataFrame({"s1": ["b", "c"], "s2": ["y", "z"], "label": [1, 1]})`,
    todo: 'combine(gold, silver) -> DataFrame',
    solution: py`
def combine(gold, silver):
    both = pd.concat([gold, silver], ignore_index=True)
    return both.drop_duplicates(subset=["s1", "s2"], keep="first")`,
    main: py`
print(combine(gold, silver).to_csv(index=False))`,
    out: 's1,s2,label\na,x,1\nb,y,0\nc,z,1',
    checks: [uses('drop_duplicates\\(', 'drop_duplicates(…)')],
  }),
  card({
    id: 'aie5-tsdae', lesson: 'aie-10', api: 'random', title: 'TSDAE noise', defines: 'delete_noise',
    prompt: 'TSDAE needs **no labels**: damage a sentence, then learn to rebuild it. Write `delete_noise(words, ratio, rng)`: keep each word when `rng.random() > ratio`. Call `rng.random()` once per word, in order.',
    given: py`
import random

words = "the quick brown fox jumps over the lazy dog".split()`,
    todo: 'delete_noise(words, ratio, rng) -> list of kept words',
    solution: py`
def delete_noise(words, ratio, rng):
    return [w for w in words if rng.random() > ratio]`,
    main: py`
noisy = delete_noise(words, 0.6, random.Random(8))
print("input: ", " ".join(noisy))
print("target:", " ".join(words))
print(delete_noise(words, 0.0, random.Random(8)) == words)`,
    out: 'input:  quick fox the dog\ntarget: the quick brown fox jumps over the lazy dog\nTrue',
    checks: [uses('\\.random\\(\\)\\s*[<>]|[<>]=?\\s*rng\\.random', 'rng.random() > ratio')],
  }),
  card({
    id: 'aie5-freeze', lesson: 'aie-11', api: 'torch-freeze', title: 'Freeze layers', defines: 'freeze_except',
    prompt: 'Write `freeze_except(params, prefixes)`: set `requires_grad` to `True` only when the parameter **name starts with** one of the prefixes, and to `False` for the rest. A frozen layer [[blue:keeps its pretrained weights]].',
    given: py`
from types import SimpleNamespace

names = ["bert.embeddings.weight", "bert.encoder.layer.0.weight",
         "bert.encoder.layer.11.weight", "classifier.weight", "classifier.bias"]
params = {n: SimpleNamespace(requires_grad=True) for n in names}  # like named_parameters()`,
    todo: 'freeze_except(params, prefixes)',
    solution: py`
def freeze_except(params, prefixes):
    for name, param in params.items():
        param.requires_grad = name.startswith(tuple(prefixes))`,
    main: py`
freeze_except(params, ["classifier"])
print([n for n, p in params.items() if p.requires_grad])
freeze_except(params, ["classifier", "bert.encoder.layer.11"])
print(sum(p.requires_grad for p in params.values()), "of", len(params), "trainable")`,
    out: "['classifier.weight', 'classifier.bias']\n3 of 5 trainable",
    checks: [uses('\\.requires_grad\\s*=[^=]', 'param.requires_grad = …')],
  }),
  card({
    id: 'aie5-metrics', lesson: 'aie-11', api: 'hf-trainer', title: 'compute_metrics for a Trainer', defines: 'compute_metrics',
    prompt: 'A `Trainer` calls your function with `(logits, labels)`. Write `compute_metrics(eval_pred)`: turn the logits into class ids with **argmax over the last axis**, then return `{"accuracy": …}` as a plain float.',
    given: 'import numpy as np',
    todo: 'compute_metrics(eval_pred) -> dict',
    solution: py`
def compute_metrics(eval_pred):
    logits, labels = eval_pred
    predictions = np.argmax(logits, axis=-1)
    return {"accuracy": float((predictions == labels).mean())}`,
    main: py`
logits = np.array([[2.0, 1.0], [0.1, 3.0], [1.5, 0.2], [0.3, 0.9]])
print(compute_metrics((logits, np.array([0, 1, 1, 1]))))`,
    out: "{'accuracy': 0.75}",
  }),
  card({
    id: 'aie5-setfit', lesson: 'aie-11', api: 'itertools', title: 'SetFit training pairs', defines: 'make_pairs',
    prompt: 'SetFit turns a few labeled texts into many pairs. Write `make_pairs(data)`: for every pair of texts, in order, return `(a, b, 1)` if the **labels match** and `(a, b, 0)` if not.',
    given: py`
from itertools import combinations

data = [("great", "pos"), ("superb", "pos"), ("awful", "neg")]`,
    todo: 'make_pairs(data) -> list of (text, text, 1 or 0)',
    solution: py`
def make_pairs(data):
    return [(a, b, int(la == lb)) for (a, la), (b, lb) in combinations(data, 2)]`,
    main: py`
print(*make_pairs(data), sep="\n")
same_class = [(f"text {i}", "pos") for i in range(16)]
print(len(make_pairs(same_class)))`,
    out: "('great', 'superb', 1)\n('great', 'awful', 0)\n('superb', 'awful', 0)\n120",
  }),
  card({
    id: 'aie5-mlm', lesson: 'aie-11', api: 'hf-mlm', title: 'Masked language modeling', defines: 'mask_tokens',
    prompt: 'Write `mask_tokens(ids, mask)`: return `(inputs, labels)`. Where `mask` is `True`, the input becomes `MASK` and the label keeps the **original id**. Everywhere else the label is [[orange:-100]], so the loss ignores it.',
    given: py`
import numpy as np

MASK = 103
ids = np.array([101, 2023, 2003, 2307, 102])
mask = np.array([False, False, True, True, False])`,
    todo: 'mask_tokens(ids, mask) -> (inputs, labels)',
    solution: py`
def mask_tokens(ids, mask):
    return np.where(mask, MASK, ids), np.where(mask, ids, -100)`,
    main: py`
inputs, labels = mask_tokens(ids, mask)
print(inputs.tolist())
print(labels.tolist())`,
    out: '[101, 2023, 103, 103, 102]\n[-100, -100, 2003, 2307, -100]',
  }),
  card({
    id: 'aie5-align', lesson: 'aie-11', api: 'hf-token-cls', title: 'Align NER labels', defines: 'align_labels',
    prompt: 'Write `align_labels(word_ids, tags)`: special tokens (`None`) get `-100`, and the first piece of a word gets the word’s tag. A **later piece** of the same word turns a `B-` tag (odd id) into its `I-` tag (`id + 1`); other tags stay the same.',
    given: py`
# O=0, B-PER=1, I-PER=2, B-ORG=3, I-ORG=4
pieces   = ["[CLS]", "Ma", "##arte", "##n", "visits", "Goo", "##gle", "[SEP]"]
word_ids = [None, 0, 0, 0, 1, 2, 2, None]
tags     = [1, 0, 3]  # one tag per word`,
    todo: 'align_labels(word_ids, tags) -> one label per piece',
    solution: py`
def align_labels(word_ids, tags):
    labels, previous = [], None
    for word in word_ids:
        if word is None:
            labels.append(-100)
        elif word != previous:
            labels.append(tags[word])
        else:
            tag = tags[word]
            labels.append(tag + 1 if tag % 2 == 1 else tag)
        previous = word
    return labels`,
    main: py`
print(align_labels(word_ids, tags))`,
    out: '[-100, 1, 2, 2, 0, 3, 4, -100]',
  }),
  card({
    id: 'aie5-entities', lesson: 'aie-11', api: 'hf-token-cls', title: 'Tags → entities', defines: 'entities',
    prompt: 'Write `entities(words, tags)`: [[green:B-]] starts an entity, [[blue:I-]] continues the current one, and `O` ends it. Return a list of `(text, type)`. Two `B-` tags in a row are **two** entities.',
    given: py`
words = ["Dean", "Palmer", "hit", "for", "the", "Rangers", "in", "Texas", "Ohio"]
tags = ["B-PER", "I-PER", "O", "O", "O", "B-ORG", "O", "B-LOC", "B-LOC"]`,
    todo: 'entities(words, tags) -> list of (text, type)',
    solution: py`
def entities(words, tags):
    found = []
    for word, tag in zip(words, tags):
        if tag.startswith("B-"):
            found.append(([word], tag[2:]))
        elif tag.startswith("I-") and found:
            found[-1][0].append(word)
    return [(" ".join(parts), kind) for parts, kind in found]`,
    main: py`
for text, kind in entities(words, tags):
    print(kind, text)`,
    out: 'PER Dean Palmer\nORG Rangers\nLOC Texas\nLOC Ohio',
  }),
];
