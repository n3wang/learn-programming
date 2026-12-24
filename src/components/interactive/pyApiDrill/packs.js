/**
 * AI Engineering Check packs: one Check page after every 2 lectures.
 *
 *   01 + 02 → aie-1   02-check-foundations
 *   03 + 04 → aie-2   04-check-inside-llms
 *   06 + 07 → aie-3   07-check-prompting
 *   08 + 09 → aie-4   09-check-search-vision
 *   10 + 11 → aie-5   11-check-fine-tuning
 *
 * (There is no lecture 05.) To add a block: write a cards file (`lesson` is the
 * lecture number), give each `api` an entry in docs.js, add the block
 * here and the .mdx page, then run `node scripts/verify-ai-checks.mjs aie-`.
 */
import {API_DOCS} from './docs';
import {CHALLENGES as FOUNDATIONS} from './foundations';
import {CHALLENGES as INSIDE_LLMS} from './insideLlms';
import {CHALLENGES as PROMPTING} from './prompting';
import {CHALLENGES as SEARCH_VISION} from './searchVision';
import {CHALLENGES as FINE_TUNING} from './fineTuning';

const STREAK_GOAL = 10;

const pack = (id, title, challenges) => ({
  id,
  title,
  challenges,
  apiDocs: API_DOCS,
  streakGoal: Math.min(STREAK_GOAL, challenges.length),
});

export const DRILL_PACKS = {
  'aie-1': pack('aie-1', 'Check 1 — Foundation Models & Embeddings', FOUNDATIONS),
  'aie-2': pack('aie-2', 'Check 2 — Inside LLMs & Text Classification', INSIDE_LLMS),
  'aie-3': pack('aie-3', 'Check 3 — Prompting, Chains & Agents', PROMPTING),
  'aie-4': pack('aie-4', 'Check 4 — Semantic Search, RAG & Multimodal', SEARCH_VISION),
  'aie-5': pack('aie-5', 'Check 5 — Embedding Models & Fine-Tuning', FINE_TUNING),
};

export function getDrillPack(packId = 'aie-1') {
  return DRILL_PACKS[packId] || DRILL_PACKS['aie-1'];
}
