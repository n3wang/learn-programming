/**
 * Intermediate C++ Check packs, one per check page:
 *
 *   lessons 1–3 → cpp-1   check-1   basics.js
 *   lessons 4–6 → cpp-2   check-2   efficiency.js
 *   lessons 7–8 → cpp-3   check-3   design.js
 *   lessons 9–11  → cpp-4   check-4   modern1.js   (Effective Modern C++ Items 1–17)
 *   lessons 12–14 → cpp-5   check-5   modern2.js   (Items 18–30)
 *   lessons 15–17 → cpp-6   check-6   modern3.js   (Items 31–42)
 *
 * After editing cards run `node scripts/verify-ai-checks.mjs cpp`.
 */
import {API_DOCS} from './docs';
import {CHALLENGES as BASICS} from './basics';
import {CHALLENGES as EFFICIENCY} from './efficiency';
import {CHALLENGES as DESIGN} from './design';
import {CHALLENGES as MODERN1} from './modern1';
import {CHALLENGES as MODERN2} from './modern2';
import {CHALLENGES as MODERN3} from './modern3';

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
  'cpp-4': pack('cpp-4', 'Check 4 — Types, Syntax & Promises', MODERN1),
  'cpp-5': pack('cpp-5', 'Check 5 — Smart Pointers & Forwarding', MODERN2),
  'cpp-6': pack('cpp-6', 'Check 6 — Lambdas, Concurrency & Tweaks', MODERN3),
};

export function getDrillPack(packId = 'cpp-1') {
  return DRILL_PACKS[packId] || DRILL_PACKS['cpp-1'];
}
