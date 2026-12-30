#!/usr/bin/env node
/**
 * Redraw src/data/quizDiagrams/icons-catalog.svg, the picture shown in ICONS.md.
 *
 *   node scripts/icon-catalog.mjs
 */
import fs from 'node:fs';
import {icon, ICON_NAMES} from '../src/data/quizDiagrams/icons.js';

const COLS = 6;
const CELL_W = 110;
const CELL_H = 72;
const height = Math.ceil(ICON_NAMES.length / COLS) * CELL_H;

const cells = ICON_NAMES.map((name, i) => {
  const x = (i % COLS) * CELL_W;
  const y = Math.floor(i / COLS) * CELL_H;
  return (
    icon(name, x + CELL_W / 2 - 16, y + 10, 32) +
    `<text x="${x + CELL_W / 2}" y="${y + 62}" font-size="13" font-family="Menlo,Consolas,monospace" text-anchor="middle" fill="#1f2937">${name}</text>`
  );
}).join('\n');

const out = new URL('../src/data/quizDiagrams/icons-catalog.svg', import.meta.url);
fs.writeFileSync(
  out,
  `<svg xmlns="http://www.w3.org/2000/svg" width="${COLS * CELL_W}" height="${height}" viewBox="0 0 ${COLS * CELL_W} ${height}">\n<rect width="100%" height="100%" rx="12" fill="#fff"/>\n${cells}\n</svg>\n`,
);
console.log(`Wrote ${ICON_NAMES.length} icons to src/data/quizDiagrams/icons-catalog.svg`);
