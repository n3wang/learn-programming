/**
 * Intermediate C++ Check packs, one per check page:
 *
 *   lessons 1–3 → cpp-1   check-1   basics.js
 *   lessons 4–6 → cpp-2   check-2   efficiency.js
 *   lessons 7–8 → cpp-3   check-3   design.js
 *
 * After editing cards run `node scripts/verify-ai-checks.mjs cpp`.
 */
import {API_DOCS} from './docs';
import {CHALLENGES as BASICS} from './basics';
import {CHALLENGES as EFFICIENCY} from './efficiency';
import {CHALLENGES as DESIGN} from './design';

const pack = (id, title, challenges) => ({
  id,
  title,
  challenges,
  apiDocs: API_DOCS,
  streakGoal: challenges.length,
});

export const DRILL_PACKS = {
  'cpp-1': pack('cpp-1', 'Check 1 — Basics, Operators & Exceptions', BASICS),
  'cpp-2': pack('cpp-2', 'Check 2 — Efficiency & Techniques I', EFFICIENCY),
  'cpp-3': pack('cpp-3', 'Check 3 — Techniques II & Design', DESIGN),
};

export function getDrillPack(packId = 'cpp-1') {
  return DRILL_PACKS[packId] || DRILL_PACKS['cpp-1'];
}
