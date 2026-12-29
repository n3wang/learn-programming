/** Check 4 — Semantic Search and RAG + Multimodal LLMs. */
import {card, uses} from './cardHelpers';

const py = String.raw;

export const CHALLENGES = [
  card({
    id: 'aie4-search', lesson: 'aie-8', api: 'faiss', title: 'Nearest neighbor search', defines: 'search',
    prompt: 'Write `search(index, query, k)`: compute the **L2 distance** from the query to every row and return `(ids, distances)` for the `k` nearest, closest first. This is what a flat FAISS index does (FAISS reports squared distances).',
    given: py`
import numpy as np

index = np.array([[0.0, 0.0], [3.0, 4.0], [1.0, 0.0], [6.0, 8.0]])`,
    todo: 'search(index, query, k) -> (list of ids, list of distances)',
    solution: py`
def search(index, query, k):
    distances = np.linalg.norm(index - query, axis=1)
    ids = np.argsort(distances)[:k]
    return ids.tolist(), distances[ids].tolist()`,
    main: py`
print(search(index, np.array([0.0, 0.0]), 3))`,
    out: '([0, 2, 1], [0.0, 1.0, 5.0])',
  }),
  card({
    id: 'aie4-chunk', lesson: 'aie-8', api: 'lc-splitters', title: 'Overlapping chunks', defines: 'chunk',
    prompt: 'Write `chunk(words, size, overlap)`: return chunks of up to `size` words where each chunk **repeats the last** `overlap` words of the one before it. Stop once a chunk reaches the end of the text.',
    given: 'words = "a b c d e f g h".split()',
    todo: 'chunk(words, size, overlap) -> list of strings',
    solution: py`
def chunk(words, size, overlap):
    chunks, start = [], 0
    while True:
        chunks.append(" ".join(words[start:start + size]))
        if start + size >= len(words):
            return chunks
        start += size - overlap`,
    main: py`
print(chunk(words, 4, 1))
print(chunk(words, 4, 0))`,
    out: "['a b c d', 'd e f g', 'g h']\n['a b c d', 'e f g h']",
  }),
  card({
    id: 'aie4-rerank', lesson: 'aie-8', api: 'sbert-cross', title: 'Retrieve, then rerank', defines: 'rerank',
    prompt: 'Write `rerank(query, docs, top_n)`: score each document with `relevance(query, doc)` and return the `top_n` best as `(score, doc)`, **highest first**. The reranker is [[red:slow]], so it only sees a shortlist.',
    given: py`
def relevance(query, doc):  # stands in for a cross-encoder
    return len(set(query.lower().split()) & set(doc.lower().split()))

shortlist = ["the budget of the film", "film budget and box office gross", "cast of the film"]`,
    todo: 'rerank(query, docs, top_n) -> list of (score, doc)',
    solution: py`
def rerank(query, docs, top_n):
    scored = [(relevance(query, d), d) for d in docs]
    return sorted(scored, key=lambda pair: pair[0], reverse=True)[:top_n]`,
    main: py`
for score, doc in rerank("film box office gross", shortlist, 2):
    print(score, doc)`,
    out: '4 film budget and box office gross\n1 the budget of the film',
  }),
  card({
    id: 'aie4-map', lesson: 'aie-8', api: 'sk-ap', title: 'Mean average precision', defines: 'average_precision',
    prompt: 'Write `average_precision(labels)`: `labels` is 1/0 for relevant or not, in ranked order. At **every relevant position** compute (relevant so far) / position, then average those values. MAP is the mean over [[blue:all queries]].',
    given: 'from statistics import mean',
    todo: 'average_precision(labels) -> float',
    solution: py`
def average_precision(labels):
    precisions, seen = [], 0
    for position, relevant in enumerate(labels, start=1):
        if relevant:
            seen += 1
            precisions.append(seen / position)
    return mean(precisions)`,
    main: py`
queries = [[1, 0, 0], [0, 1, 0], [1, 0, 0, 1]]
print([average_precision(q) for q in queries])
print(f"MAP = {mean(average_precision(q) for q in queries):.2f}")`,
    out: '[1.0, 0.5, 0.75]\nMAP = 0.75',
  }),
  card({
    id: 'aie4-ndcg', lesson: 'aie-8', api: 'sk-ndcg', title: 'nDCG', defines: 'ndcg',
    prompt: 'nDCG handles **graded** relevance. Write `ndcg(gains)`: DCG is the sum of `gain / log2(position + 1)` with positions starting at 1. Divide by the DCG of the [[green:ideal order]] (gains sorted from high to low).',
    given: 'import numpy as np',
    todo: 'ndcg(gains) -> float from 0 to 1',
    solution: py`
def ndcg(gains):
    discounts = np.log2(np.arange(len(gains)) + 2)
    ideal = np.sort(gains)[::-1]
    return np.sum(gains / discounts) / np.sum(ideal / discounts)`,
    main: py`
print(f"{ndcg(np.array([3, 2, 0])):.3f}")
print(f"{ndcg(np.array([0, 2, 3])):.3f}")`,
    out: '1.000\n0.648',
    checks: [uses('log2?\\(', 'np.log2(…)')],
  }),
  card({
    id: 'aie4-grounded', lesson: 'aie-8', api: 'grounded', title: 'Grounded prompt', defines: 'grounded_prompt',
    prompt: 'Write `grounded_prompt(question, docs)`: number the documents from `[1]`, one per line after a `Context:` line. Then add the line `Question: …` and the line `Answer using only the context. Cite sources like [1].` **Numbers** are what make [[green:citations]] possible.',
    given: 'docs = ["The film cost $2M.", "It earned $12M."]',
    todo: 'grounded_prompt(question, docs) -> string',
    solution: py`
def grounded_prompt(question, docs):
    context = "\n".join(f"[{i}] {d}" for i, d in enumerate(docs, start=1))
    return (
        f"Context:\n{context}\n"
        f"Question: {question}\n"
        "Answer using only the context. Cite sources like [1]."
    )`,
    main: py`
print(grounded_prompt("What did it earn?", docs))`,
    out: 'Context:\n[1] The film cost $2M.\n[2] It earned $12M.\nQuestion: What did it earn?\nAnswer using only the context. Cite sources like [1].',
  }),
  card({
    id: 'aie4-patches', lesson: 'aie-9', api: 'np-reshape', title: 'Image → patches', defines: 'to_patches',
    prompt: 'A ViT turns an image into “words”. Write `to_patches(image, size)`: cut a square 2-D image into `size × size` patches, **row by row**, and flatten each one. The result has one row per patch.',
    given: py`
import numpy as np

image = np.arange(16).reshape(4, 4)`,
    todo: 'to_patches(image, size) -> array (patches, size * size)',
    solution: py`
def to_patches(image, size):
    n = len(image) // size
    grid = image.reshape(n, size, n, size).swapaxes(1, 2)
    return grid.reshape(n * n, size * size)`,
    main: py`
print(image)
print(to_patches(image, 2).tolist())
print(to_patches(np.zeros((224, 224)), 16).shape)`,
    out: '[[ 0  1  2  3]\n [ 4  5  6  7]\n [ 8  9 10 11]\n [12 13 14 15]]\n[[0, 1, 4, 5], [2, 3, 6, 7], [8, 9, 12, 13], [10, 11, 14, 15]]\n(196, 256)',
  }),
  card({
    id: 'aie4-preprocess', lesson: 'aie-9', api: 'pillow', title: 'Preprocess an image', defines: 'preprocess',
    prompt: 'Write `preprocess(img)`: resize a Pillow image to `224 × 224`, scale the pixels to **0–1**, and return an array of shape `(1, 3, 224, 224)`: batch, channels, height, width.',
    given: py`
import numpy as np
from PIL import Image

photo = Image.new("RGB", (520, 492), color=(255, 0, 51))`,
    todo: 'preprocess(img) -> array (1, 3, 224, 224)',
    solution: py`
def preprocess(img):
    pixels = np.asarray(img.resize((224, 224))) / 255
    return pixels.transpose(2, 0, 1)[None]`,
    main: py`
x = preprocess(photo)
print(photo.size, "->", x.shape)
print(x[0, :, 0, 0].tolist())`,
    out: '(520, 492) -> (1, 3, 224, 224)\n[1.0, 0.0, 0.2]',
    checks: [uses('\\.resize\\(', 'img.resize((224, 224))')],
  }),
  card({
    id: 'aie4-clip', lesson: 'aie-9', api: 'clip', title: 'Match captions to images', defines: 'best_caption',
    prompt: 'CLIP puts text and images in [[blue:one shared space]]. Write `best_caption(image_emb, text_emb)`: scale every row to length 1, take **dot products**, and return the best caption index for each image.',
    given: py`
import numpy as np

captions = ["a puppy in snow", "a red car", "a pizza"]
text_emb = np.array([[1.0, 0.0, 0.1], [0.0, 1.0, 0.0], [0.0, 0.1, 9.0]])
image_emb = np.array([[0.1, 0.2, 2.0], [5.0, 0.3, 1.0]])`,
    todo: 'best_caption(image_emb, text_emb) -> list of caption indexes',
    solution: py`
def best_caption(image_emb, text_emb):
    image_emb = image_emb / np.linalg.norm(image_emb, axis=1, keepdims=True)
    text_emb = text_emb / np.linalg.norm(text_emb, axis=1, keepdims=True)
    return (image_emb @ text_emb.T).argmax(axis=1).tolist()`,
    main: py`
for i in best_caption(image_emb, text_emb):
    print(captions[i])`,
    out: 'a pizza\na puppy in snow',
  }),
  card({
    id: 'aie4-vqa', lesson: 'aie-9', api: 'blip2', title: 'Multimodal chat prompt', defines: 'vqa_prompt',
    prompt: 'BLIP-2 has no chat memory, so the history goes **into the prompt**. Write `vqa_prompt(history, question)`: for each `(q, a)` write `Question: q Answer: a.`, then end with `Question: … Answer:`. Join everything with spaces.',
    given: 'history = [("What is in the picture?", "a sports car"), ("What color is it?", "orange")]',
    todo: 'vqa_prompt(history, question) -> string',
    solution: py`
def vqa_prompt(history, question):
    turns = [f"Question: {q} Answer: {a}." for q, a in history]
    return " ".join(turns + [f"Question: {question} Answer:"])`,
    main: py`
print(vqa_prompt([], "What is it?"))
print(vqa_prompt(history, "Is it fast?"))`,
    out: 'Question: What is it? Answer:\nQuestion: What is in the picture? Answer: a sports car. Question: What color is it? Answer: orange. Question: Is it fast? Answer:',
  }),
];
