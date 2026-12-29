/** Check 2 — Looking Inside LLMs + Text Classification. */
import {card, uses} from './cardHelpers';

const py = String.raw;

export const CHALLENGES = [
  card({
    id: 'aie2-attention', lesson: 'aie-3', api: 'attention', title: 'Scaled dot-product attention', defines: 'attention',
    prompt: 'Write `attention(q, K, V)`: score each key with `K @ q`, divide by `sqrt(d)` (`d` = length of `q`), apply **softmax**, then return the weighted sum of the [[green:values]].',
    given: py`
import numpy as np

K = np.array([[4.0, 0.0], [0.0, 4.0]])
V = np.array([[10.0, 0.0], [0.0, 10.0]])`,
    todo: 'attention(q, K, V) -> output vector',
    solution: py`
def attention(q, K, V):
    scores = K @ q / np.sqrt(len(q))
    weights = np.exp(scores) / np.exp(scores).sum()
    return weights @ V`,
    main: py`
print(attention(np.array([1.0, 1.0]), K, V).round(2).tolist())
print(attention(np.array([1.0, 0.0]), K, V).round(2).tolist())`,
    out: '[5.0, 5.0]\n[9.44, 0.56]',
  }),
  card({
    id: 'aie2-mask', lesson: 'aie-3', api: 'np-tril', title: 'Hide the future', defines: 'mask_future',
    prompt: 'While generating, a token may only attend to itself and **earlier** tokens. Write `mask_future(scores)`: return a copy of the square score matrix with every position above the diagonal set to [[red:-inf]], so softmax gives it 0.',
    given: 'import numpy as np',
    todo: 'mask_future(scores) -> masked copy (row = current token)',
    solution: py`
def mask_future(scores):
    allowed = np.tril(np.ones_like(scores)) == 1
    return np.where(allowed, scores, -np.inf)`,
    main: py`
print(mask_future(np.array([[1.0, 2.0, 3.0], [4.0, 5.0, 6.0], [7.0, 8.0, 9.0]])))`,
    out: '[[  1. -inf -inf]\n [  4.   5. -inf]\n [  7.   8.   9.]]',
  }),
  card({
    id: 'aie2-generate', lesson: 'aie-3', api: 'hf-generate', title: 'The generation loop', defines: 'generate',
    prompt: 'Write `generate(tokens, max_new_tokens)`: call `next_token(tokens)`, append the result, and repeat. Stop at `"<eos>"` (do **not** add it) or after `max_new_tokens`. Return a new list.',
    given: py`
REPLIES = {"The": "capital", "capital": "is", "is": "Paris", "Paris": "<eos>"}

def next_token(tokens):  # stands in for the model's forward pass
    return REPLIES[tokens[-1]]`,
    todo: 'generate(tokens, max_new_tokens) -> list of tokens',
    solution: py`
def generate(tokens, max_new_tokens):
    tokens = list(tokens)
    for _ in range(max_new_tokens):
        token = next_token(tokens)
        if token == "<eos>":
            break
        tokens.append(token)
    return tokens`,
    main: py`
print(generate(["The"], 10))
print(generate(["The"], 2))`,
    out: "['The', 'capital', 'is', 'Paris']\n['The', 'capital', 'is']",
    checks: [uses('next_token\\(tokens\\)[\\s\\S]*next_token\\(', 'next_token(…) inside generate')],
  }),
  card({
    id: 'aie2-greedy', lesson: 'aie-3', api: 'np-argmax', title: 'Greedy decoding from logits', defines: 'greedy_next',
    prompt: 'The LM head returns shape `(batch, tokens, vocab)`. Write `greedy_next(logits)`: use the **last** position of the first batch item and return the id of its highest score as an `int`.',
    given: py`
import numpy as np

vocab = ["London", "Paris", "Rome"]
logits = np.array([[[9.0, 1.0, 2.0], [3.0, 2.0, 8.0], [1.0, 7.0, 4.0]]])`,
    todo: 'greedy_next(logits) -> token id',
    solution: py`
def greedy_next(logits):
    return int(logits[0, -1].argmax())`,
    main: py`
print(logits.shape)
print(vocab[greedy_next(logits)])`,
    out: '(1, 3, 3)\nParis',
  }),
  card({
    id: 'aie2-gqa', lesson: 'aie-3', api: 'np-repeat', title: 'Grouped-query attention', defines: 'share_heads',
    prompt: 'In GQA, several query heads [[blue:share]] one key/value head. Write `share_heads(kv, n_query_heads)`: repeat each row of `kv` so there is **one row per query head**, with neighbors sharing the same row.',
    given: 'import numpy as np',
    todo: 'share_heads(kv, n_query_heads) -> array with n_query_heads rows',
    solution: py`
def share_heads(kv, n_query_heads):
    return np.repeat(kv, n_query_heads // len(kv), axis=0)`,
    main: py`
kv = np.array([[1, 2], [3, 4]])
print(share_heads(kv, 4).tolist())
print(share_heads(kv, 6)[:, 0].tolist())`,
    out: '[[1, 2], [1, 2], [3, 4], [3, 4]]\n[1, 1, 1, 3, 3, 3]',
  }),
  card({
    id: 'aie2-rmsnorm', lesson: 'aie-3', api: 'torch-rmsnorm', title: 'RMSNorm', defines: 'rms_norm',
    prompt: 'Modern blocks use RMSNorm. Write `rms_norm(x)`: divide `x` by the **root of the mean of its squares**. Unlike LayerNorm, it does not subtract the mean.',
    given: 'import numpy as np',
    todo: 'rms_norm(x) -> normalized vector',
    solution: py`
def rms_norm(x):
    return x / np.sqrt(np.mean(x ** 2))`,
    main: py`
out = rms_norm(np.array([1.0, 7.0]))
print(out.tolist())
print(f"{np.mean(out ** 2):.1f}")`,
    out: '[0.2, 1.4]\n1.0',
  }),
  card({
    id: 'aie2-prf', lesson: 'aie-4', api: 'sk-prf', title: 'Precision, recall, F1', defines: 'prf',
    prompt: 'Write `prf(y_true, y_pred)` for the positive class `1`. Count TP, FP and FN, then return `(precision, recall, f1)`. F1 is the **harmonic mean**: `2PR / (P + R)`.',
    given: py`
y_true = [1, 1, 1, 1, 0, 0, 0, 0]
y_pred = [1, 1, 0, 0, 1, 0, 0, 0]`,
    todo: 'prf(y_true, y_pred) -> (precision, recall, f1)',
    solution: py`
def prf(y_true, y_pred):
    pairs = list(zip(y_true, y_pred))
    tp = pairs.count((1, 1))
    fp = pairs.count((0, 1))
    fn = pairs.count((1, 0))
    precision = tp / (tp + fp)
    recall = tp / (tp + fn)
    return precision, recall, 2 * precision * recall / (precision + recall)`,
    main: py`
p, r, f1 = prf(y_true, y_pred)
print(f"P={p:.2f} R={r:.2f} F1={f1:.2f}")`,
    out: 'P=0.67 R=0.50 F1=0.57',
  }),
  card({
    id: 'aie2-crosstab', lesson: 'aie-4', api: 'pd-crosstab', title: 'Confusion matrix',
    prompt: 'Create `table` with `pd.crosstab`: **rows** are the true labels and **columns** are the predictions.',
    given: py`
import pandas as pd

true = pd.Series(["pos", "pos", "pos", "neg", "neg"], name="true")
pred = pd.Series(["pos", "pos", "neg", "neg", "pos"], name="pred")`,
    todo: 'table = …',
    solution: 'table = pd.crosstab(true, pred)',
    main: py`
print(table)
print("missed positives:", table.loc["pos", "neg"])`,
    out: 'pred  neg  pos\ntrue          \nneg     1    1\npos     1    2\nmissed positives: 1',
    checks: [uses('pd\\.crosstab\\(', 'pd.crosstab(true, pred)')],
  }),
  card({
    id: 'aie2-zeroshot', lesson: 'aie-4', api: 'sk-cosine', title: 'Zero-shot classification', defines: 'zero_shot',
    prompt: 'No training labels: embed the [[purple:label descriptions]] and pick the nearest one. Write `zero_shot(docs, labels)`: scale every row to length 1, multiply to get **cosine similarities**, and return the best label index for each document.',
    given: py`
import numpy as np

labels = np.array([[1.0, 0.0], [0.0, 1.0]])  # 0 = negative, 1 = positive
docs = np.array([[9.0, 2.0], [0.1, 0.4], [3.0, 5.0]])`,
    todo: 'zero_shot(docs, labels) -> list of label indexes',
    solution: py`
def zero_shot(docs, labels):
    docs = docs / np.linalg.norm(docs, axis=1, keepdims=True)
    labels = labels / np.linalg.norm(labels, axis=1, keepdims=True)
    return (docs @ labels.T).argmax(axis=1).tolist()`,
    main: py`
print(zero_shot(docs, labels))
print(zero_shot(docs, labels * [[100.0], [1.0]]))`,
    out: '[0, 1, 1]\n[0, 1, 1]',
  }),
  card({
    id: 'aie2-centroid', lesson: 'aie-4', api: 'sk-logreg', title: 'Classify on frozen embeddings', defines: 'NearestCentroid',
    prompt: 'The embedding model stays frozen; only a light classifier learns. Write a class `NearestCentroid`: `fit(X, y)` stores the **mean vector** of each class and returns `self`, and `predict(X)` returns the class with the closest mean for each row.',
    given: py`
import numpy as np

X = np.array([[0.0, 1.0], [0.0, 3.0], [4.0, 0.0], [6.0, 0.0]])
y = np.array([0, 0, 1, 1])`,
    todo: 'NearestCentroid with fit(X, y) and predict(X)',
    solution: py`
class NearestCentroid:
    def fit(self, X, y):
        self.classes = np.unique(y)
        self.means = np.array([X[y == c].mean(axis=0) for c in self.classes])
        return self

    def predict(self, X):
        distances = [np.linalg.norm(self.means - row, axis=1).argmin() for row in X]
        return self.classes[distances].tolist()`,
    main: py`
model = NearestCentroid().fit(X, y)
print(model.predict(np.array([[1.0, 2.0], [5.0, 1.0]])))`,
    out: '[0, 1]',
  }),
  card({
    id: 'aie2-parse-label', lesson: 'aie-4', api: 'str-methods', title: 'Text answer → label', defines: 'to_label',
    prompt: 'A generative model answers with **text**, not a class id. Write `to_label(answer)`: ignore case and surrounding spaces; return `1` if it starts with `positive`, `0` if it starts with `negative`, and `None` for [[red:anything else]].',
    todo: 'to_label(answer) -> 1, 0 or None',
    solution: py`
def to_label(answer):
    answer = answer.strip().lower()
    if answer.startswith("positive"):
        return 1
    if answer.startswith("negative"):
        return 0
    return None`,
    main: py`
print([to_label(a) for a in (" Positive.", "negative\n", "I am not sure")])`,
    out: '[1, 0, None]',
  }),
];
