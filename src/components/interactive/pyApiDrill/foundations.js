/** Check 1 — Foundation Models + Tokens and Embeddings. */
import {card, uses} from './cardHelpers';

const py = String.raw;

export const CHALLENGES = [
  card({
    id: 'aie1-softmax', lesson: 'aie-1', api: 'np-exp', title: 'Softmax with temperature', defines: 'softmax',
    prompt: 'Write `softmax(logits, temperature)`: divide the logits by the **temperature**, exponentiate, then divide by the sum. A low temperature is [[blue:sharper]]; a high one is [[orange:flatter]].',
    given: 'import numpy as np',
    todo: 'softmax(logits, temperature) -> array of probabilities',
    solution: py`
def softmax(logits, temperature):
    exp = np.exp(np.array(logits) / temperature)
    return exp / exp.sum()`,
    main: py`
for t in (0.5, 1.0, 2.0):
    print(t, [f"{p:.3f}" for p in softmax([1.0, 2.0], t)])`,
    out: "0.5 ['0.119', '0.881']\n1.0 ['0.269', '0.731']\n2.0 ['0.378', '0.622']",
    checks: [uses('np\\.exp\\(', 'np.exp(…)')],
  }),
  card({
    id: 'aie1-topk', lesson: 'aie-1', api: 'np-argsort', title: 'Top-k candidates', defines: 'top_k',
    prompt: 'Write `top_k(logits, k)`: return the **token ids** (positions) of the `k` largest logits, highest first, as a list.',
    given: py`
import numpy as np

vocab = ["cat", "dog", "car", "sky", "sea"]`,
    todo: 'top_k(logits, k) -> list of k token ids, highest logit first',
    solution: py`
def top_k(logits, k):
    return np.argsort(logits)[::-1][:k].tolist()`,
    main: py`
ids = top_k([1.2, 5.0, 3.1, 9.4, 2.2], 3)
print(ids)
print([vocab[i] for i in ids])`,
    out: "[3, 1, 2]\n['sky', 'dog', 'car']",
    checks: [uses('argsort', 'np.argsort(…)')],
  }),
  card({
    id: 'aie1-topp', lesson: 'aie-1', api: 'np-cumsum', title: 'Top-p (nucleus) set', defines: 'nucleus',
    prompt: 'Write `nucleus(probs, p)`: sort tokens by probability, highest first, and keep the **smallest** set whose total reaches `p`. Return the token ids in that order. A [[green:confident]] distribution keeps fewer tokens.',
    given: 'import numpy as np',
    todo: 'nucleus(probs, p) -> list of token ids',
    solution: py`
def nucleus(probs, p):
    order = np.argsort(probs)[::-1]
    total = np.cumsum(np.array(probs)[order])
    keep = np.searchsorted(total, p) + 1
    return order[:keep].tolist()`,
    main: py`
print(nucleus([0.05, 0.92, 0.03], 0.9))
print(nucleus([0.30, 0.10, 0.35, 0.25], 0.8))`,
    out: '[1]\n[2, 0, 3]',
  }),
  card({
    id: 'aie1-modelspec', lesson: 'aie-1', api: 'dataclasses', title: 'Size up a model', defines: 'ModelSpec',
    prompt: 'Write a **dataclass** `ModelSpec` with fields `params_b` (billions of parameters) and `bytes_per_param` (default `2`). Add two methods: `memory_gb()` for the weights alone, and `chinchilla_tokens_b()`, which uses the rule of thumb of [[orange:20 tokens per parameter]].',
    given: 'from dataclasses import dataclass',
    todo: 'ModelSpec with params_b, bytes_per_param = 2, and the two methods',
    solution: py`
@dataclass
class ModelSpec:
    params_b: float
    bytes_per_param: float = 2

    def memory_gb(self):
        return self.params_b * self.bytes_per_param

    def chinchilla_tokens_b(self):
        return self.params_b * 20`,
    main: py`
m = ModelSpec(7)
print(m)
print(m.memory_gb(), m.chinchilla_tokens_b())
print(ModelSpec(7, bytes_per_param=0.5).memory_gb())`,
    out: 'ModelSpec(params_b=7, bytes_per_param=2)\n14 140\n3.5',
    checks: [uses('@dataclass', '@dataclass')],
  }),
  card({
    id: 'aie1-bestofn', lesson: 'aie-1', api: 'py-max', title: 'Best of N by average logprob', defines: 'best_of_n',
    prompt: 'Test-time compute: write `best_of_n(candidates)`, where `candidates` maps each text to its token logprobs. Return the text with the highest **average** logprob. Summing would [[red:punish longer answers]].',
    given: py`
from statistics import mean

candidates = {
    "Paris": [-0.9, -0.7],
    "It is Paris.": [-0.4, -0.5, -0.3, -0.6],
    "Lyon": [-1.6],
}`,
    todo: 'best_of_n(candidates) -> the text with the highest average logprob',
    solution: py`
def best_of_n(candidates):
    return max(candidates, key=lambda text: mean(candidates[text]))`,
    main: py`
print(best_of_n(candidates))`,
    out: 'It is Paris.',
    checks: [uses('max\\(|sorted\\(|for ', 'max(…, key=…)')],
  }),
  card({
    id: 'aie1-bpe-pair', lesson: 'aie-2', api: 'counter', title: 'BPE: most frequent pair', defines: 'best_pair',
    prompt: 'One BPE step merges the most frequent **adjacent pair**. Write `best_pair(corpus)`: each key is a word split into symbols by spaces, and each value is how often the word occurs. Return `(pair, count)`.',
    given: py`
from collections import Counter

corpus = {"l o w": 5, "l o w e r": 2, "n e w e s t": 6, "w i d e s t": 4}`,
    todo: 'best_pair(corpus) -> ((left, right), count)',
    solution: py`
def best_pair(corpus):
    counts = Counter()
    for word, freq in corpus.items():
        parts = word.split()
        for pair in zip(parts, parts[1:]):
            counts[pair] += freq
    return counts.most_common(1)[0]`,
    main: py`
print(best_pair(corpus))`,
    out: "(('e', 's'), 10)",
    checks: [uses('Counter\\(', 'Counter()')],
  }),
  card({
    id: 'aie1-wordpiece', lesson: 'aie-2', api: 'hf-tokenizer', title: 'WordPiece-style split', defines: 'tokenize_word',
    prompt: 'Write `tokenize_word(word, vocab)`: at each position take the **longest** piece in the vocabulary. Pieces after the first start with [[purple:##]]. If nothing matches, return `["[UNK]"]`.',
    given: py`
vocab = {"token", "to", "##ization", "##ize", "##r", "##s", "un", "##known"}`,
    todo: 'tokenize_word(word, vocab) -> list of pieces',
    solution: py`
def tokenize_word(word, vocab):
    pieces, start = [], 0
    while start < len(word):
        for end in range(len(word), start, -1):
            piece = ("##" if start else "") + word[start:end]
            if piece in vocab:
                pieces.append(piece)
                start = end
                break
        else:
            return ["[UNK]"]
    return pieces`,
    main: py`
for w in ("tokenization", "tokenizers", "unknown", "xyz"):
    print(tokenize_word(w, vocab))`,
    out: "['token', '##ization']\n['token', '##ize', '##r', '##s']\n['un', '##known']\n['[UNK]']",
  }),
  card({
    id: 'aie1-bytes', lesson: 'aie-2', api: 'str-encode', title: 'Byte tokens', defines: 'byte_tokens',
    prompt: 'A byte tokenizer never meets an [[red:unknown token]], because every text is made of UTF-8 bytes. Write `byte_tokens(text)` to return the **list of byte values**.',
    todo: 'byte_tokens(text) -> list of ints from 0 to 255',
    solution: py`
def byte_tokens(text):
    return list(text.encode("utf-8"))`,
    main: py`
print(byte_tokens("hi"))
print(byte_tokens("é"))
print(len("你好"), len(byte_tokens("你好")))`,
    out: '[104, 105]\n[195, 169]\n2 6',
    checks: [uses('encode\\(|bytes\\(', 'text.encode("utf-8")')],
  }),
  card({
    id: 'aie1-cosine', lesson: 'aie-2', api: 'np-norm', title: 'Cosine similarity', defines: 'cosine',
    prompt: 'Write `cosine(a, b)`: the dot product divided by the product of the two **norms**. It compares [[blue:direction]], so the length of a vector does not matter.',
    given: 'import numpy as np',
    todo: 'cosine(a, b) -> float',
    solution: py`
def cosine(a, b):
    a, b = np.array(a), np.array(b)
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))`,
    main: py`
print(f"{cosine([1, 2], [10, 20]):.2f}")
print(f"{cosine([1, 0], [0, 3]):.2f}")
print(f"{cosine([3, 4], [4, 3]):.2f}")`,
    out: '1.00\n0.00\n0.96',
    checks: [uses('norm\\(|sqrt\\(', 'np.linalg.norm(…)')],
  }),
  card({
    id: 'aie1-meanpool', lesson: 'aie-2', api: 'np-mean', title: 'Token vectors → text embedding', defines: 'embed_text',
    prompt: 'A common way to get **one vector for a whole text** is to average its token vectors. Write `embed_text(token_vectors)` for an array of shape `(tokens, dims)`; the result has shape `(dims,)`.',
    given: py`
import numpy as np

token_vectors = np.array([
    [1.0, 0.0, 3.0],
    [3.0, 2.0, 3.0],
    [2.0, 4.0, 0.0],
    [2.0, 2.0, 2.0],
])`,
    todo: 'embed_text(token_vectors) -> one vector',
    solution: py`
def embed_text(token_vectors):
    return token_vectors.mean(axis=0)`,
    main: py`
v = embed_text(token_vectors)
print(token_vectors.shape, "->", v.shape)
print(v.tolist())`,
    out: '(4, 3) -> (3,)\n[2.0, 2.0, 2.0]',
  }),
  card({
    id: 'aie1-skipgram', lesson: 'aie-2', api: 'gensim-w2v', title: 'Skip-gram pairs', defines: 'skip_gram',
    prompt: 'Write `skip_gram(words, window)`: for each center word, from left to right, list `(center, neighbor)` for every neighbor at most `window` positions away. These are word2vec’s [[green:positive examples]].',
    given: 'words = ["not", "make", "a", "machine"]',
    todo: 'skip_gram(words, window) -> list of (center, neighbor)',
    solution: py`
def skip_gram(words, window):
    pairs = []
    for i, center in enumerate(words):
        for j in range(max(0, i - window), min(len(words), i + window + 1)):
            if j != i:
                pairs.append((center, words[j]))
    return pairs`,
    main: py`
for pair in skip_gram(words, 1):
    print(*pair)
print(len(skip_gram(words, 2)))`,
    out: 'not make\nmake not\nmake a\na make\na machine\nmachine a\n10',
  }),
];
