#!/usr/bin/env node
/**
 * Slice party-game sprite sheets into the single images the games load.
 *
 * Reads assets/party/sprites.json: each sprite names a source sheet, a crop
 * rectangle [x, y, width, height] and an output path. Each "set" instead names
 * a folder of single images (one per character, say): every file in it is
 * resized to `size` px and written to `out` with {name} = the file's name. Each
 * "strip" names one wide image of equal square frames (an Aseprite export) and
 * a CSV that maps frames to names (frame_start,name,frame_end,…): every row
 * with a frame becomes <name>.webp, trimmed and fitted to `size` px (a row with
 * frame_end becomes a looping animated WebP of those frames). Each crop is written to
 * static/img/party/<out>, the folder src/components/party/core/Sprite.js reads
 * from — so a game that already asks for that path (with an emoji placeholder
 * until the file exists) shows the real art after one run, with no code change.
 *
 * Usage:
 *   npm run party-sprites                 # slice everything
 *   npm run party-sprites -- --sheet coup-roles
 *   npm run party-sprites -- --check      # list missing or stale exports only
 *
 * Needs ImageMagick 7 (`magick` on PATH).
 */

import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readdirSync, readFileSync, statSync} from 'node:fs';
import {basename, dirname, extname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = join(ROOT, 'assets', 'party');
const OUT_ROOT = join(ROOT, 'static', 'img', 'party');

function parseArgs(argv) {
  const out = {sheet: null, check: false};
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--sheet') out.sheet = argv[++i];
    else if (argv[i] === '--check') out.check = true;
    else if (argv[i] === '--help' || argv[i] === '-h') {
      console.log('Usage: node scripts/party-sprites.mjs [--sheet <id>] [--check]');
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${argv[i]}`);
      process.exit(1);
    }
  }
  return out;
}

function validRect(rect) {
  return Array.isArray(rect) && rect.length === 4 && rect.every((n) => Number.isInteger(n) && n >= 0) && rect[2] > 0 && rect[3] > 0;
}

/** Rows of a frame map: frame_start,name,frame_end,… (the trailing columns are notes and may hold commas). */
function readFrameMap(file) {
  return readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(','))
    .filter((cells) => /^\d+$/.test((cells[0] || '').trim()) && (cells[1] || '').trim())
    .map((cells) => ({start: Number(cells[0]), name: cells[1].trim(), end: /^\d+$/.test((cells[2] || '').trim()) ? Number(cells[2]) : null}));
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(readFileSync(join(ASSETS, 'sprites.json'), 'utf8'));
  // Expand each set into one whole-image sprite per file.
  const fromSets = Object.entries(manifest.sets || {}).flatMap(([id, set]) =>
    readdirSync(join(ASSETS, set.dir))
      .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
      .sort()
      .map((f) => ({sheet: id, file: join(set.dir, f), size: set.size, name: basename(f, extname(f)), out: set.out.replace('{name}', basename(f, extname(f)))})),
  );
  // Expand each strip into one sprite per mapped CSV row.
  const fromStrips = Object.entries(manifest.strips || {}).flatMap(([id, strip]) =>
    readFrameMap(join(ASSETS, strip.csv)).map((row) => ({sheet: id, strip, row, name: row.name, out: `${row.name}.webp`})),
  );
  const sprites = [...manifest.sprites, ...fromSets, ...fromStrips].filter((s) => !args.sheet || s.sheet === args.sheet);
  if (!sprites.length) {
    console.error(args.sheet ? `No sprites for sheet "${args.sheet}".` : 'No sprites in the manifest.');
    process.exit(1);
  }

  let made = 0;
  let stale = 0;
  for (const sprite of sprites) {
    const sheet = sprite.strip ? {file: join('..', '..', sprite.strip.file)} : sprite.file ? {file: sprite.file} : manifest.sheets[sprite.sheet];
    if (!sheet) throw new Error(`${sprite.out}: unknown sheet "${sprite.sheet}"`);
    if (!sprite.file && !sprite.strip && !validRect(sprite.rect)) throw new Error(`${sprite.out}: rect must be [x, y, width, height] in whole pixels`);
    const src = join(ASSETS, sheet.file);
    const out = join(OUT_ROOT, sprite.out);
    if (!existsSync(src)) throw new Error(`${sprite.out}: sheet file missing: ${sheet.file}`);

    // Up to date when the export is newer than both its sheet and the manifest.
    const upToDate =
      existsSync(out) &&
      statSync(out).mtimeMs >= statSync(src).mtimeMs &&
      statSync(out).mtimeMs >= statSync(join(ASSETS, 'sprites.json')).mtimeMs &&
      (!sprite.strip || statSync(out).mtimeMs >= statSync(join(ASSETS, sprite.strip.csv)).mtimeMs);
    if (args.check) {
      if (!upToDate) {
        stale += 1;
        console.log(`${existsSync(out) ? 'stale  ' : 'missing'} ${sprite.out}`);
      }
      continue;
    }

    mkdirSync(dirname(out), {recursive: true});
    if (sprite.strip) {
      const {frame, size = 320, delay = 16} = sprite.strip;
      const {start, end} = sprite.row;
      const frames = Array.from({length: Math.max(1, (end || start) - start + 1)}, (_, i) => start + i);
      const full = frames.map((f) => ['(', src, '-crop', `${frame}x${frame}+${(f - 1) * frame}+0`, '+repage', ')']);
      let anim;
      if (frames.length === 1) {
        anim = [...full[0], '-trim', '+repage', '-resize', `${size}x${size}`];
      } else {
        // One trim box for the whole loop, so the building stays put while the smoke moves.
        const box = execFileSync('magick', [...full.flat(), '-background', 'none', '-flatten', '-trim', '-format', '%wx%h%X%Y', 'info:'], {encoding: 'utf8'}).trim();
        const framesSame = frames.flatMap((f) => ['(', src, '-crop', `${frame}x${frame}+${(f - 1) * frame}+0`, '+repage', '-crop', box, '+repage', ')']);
        anim = ['-delay', String(delay), '-dispose', 'None', '-loop', '0', ...framesSame, '-resize', `${size}x${size}`, '-background', 'none', '-gravity', 'center', '-extent', `${size}x${size}`];
      }
      execFileSync('magick', [...anim, '-strip', '-quality', '90', out]);
      made += 1;
      console.log(`✓ ${sprite.out}  (frame ${start}${end ? `–${end}` : ''})`);
      continue;
    }
    if (sprite.file) {
      const size = sprite.size || 256;
      execFileSync('magick', [src, '-resize', `${size}x${size}`, '-strip', '-quality', '88', out]);
      made += 1;
      console.log(`✓ ${sprite.out}  (${sprite.name}, ${size}px)`);
      continue;
    }
    const [x, y, w, h] = sprite.rect;
    execFileSync('magick', [src, '-crop', `${w}x${h}+${x}+${y}`, '+repage', '-strip', '-quality', '88', out]);
    made += 1;
    console.log(`✓ ${sprite.out}  (${sprite.name || sprite.sheet}, ${w}×${h})`);
  }

  if (args.check) {
    console.log(stale ? `${stale} sprite(s) need \`npm run party-sprites\`.` : 'All sprites are up to date.');
    process.exit(stale ? 1 : 0);
  }
  console.log(`Exported ${made} sprite(s) to static/img/party/.`);
}

main();
