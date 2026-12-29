/** Stable permutation so choice letter A/B/C isn't a content-order tell. */
export function seededPerm(n, seedStr) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const arr = Array.from({length: n}, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    const j = (h >>> 0) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/** Display order of a question's choices. Shared with scripts/export-anki.mjs. */
export function choiceOrderFor(quizId, step, q) {
  return seededPerm((q?.choices || []).length, `${quizId}|${step}|${q?.prompt || ''}`);
}
