import fs from 'fs';

const idx = fs.readFileSync('src/components/party/games/university/index.js', 'utf8');
const tg = fs.readFileSync('src/components/party/games/university/tgEs.js', 'utf8');
const data = fs.readFileSync('src/components/party/games/university/data.js', 'utf8');

const enBlock = idx.match(/en: \{([\s\S]*?)\},\s*zh:/)[1];
const enKeys = [...enBlock.matchAll(/^\s+(\w+):/gm)].map((m) => m[1]);
const esKeys = [...tg.matchAll(/^\s+(\w+):/gm)].map((m) => m[1]);

const missingEs = enKeys.filter((k) => !esKeys.includes(k));
const extraEs = esKeys.filter((k) => !enKeys.includes(k));

console.log('tu en keys:', enKeys.length);
console.log('tgEs keys:', esKeys.length);
console.log('missing in tgEs:', missingEs.length, missingEs.join(', ') || '—');
console.log('extra in tgEs:', extraEs.length, extraEs.join(', ') || '—');

const voiceBlock = idx.match(/const VOICE = \{([\s\S]*?)\};/)[1];
const voiceKeys = [...voiceBlock.matchAll(/^\s+(\w+): \{/gm)].map((m) => m[1]);
const voiceNoEs = voiceKeys.filter((k) => {
  const chunk = voiceBlock.split(`${k}: {`)[1].split(/^\s+\w+: \{/m)[0];
  return !/\bes:/.test(chunk);
});
console.log('VOICE keys:', voiceKeys.length, 'missing es:', voiceNoEs.length, voiceNoEs.join(', ') || '—');

const rolesBlock = data.match(/export const ROLES = \{([\s\S]*?)\};/)[1];
const roleIds = [...rolesBlock.matchAll(/^  (\w+): \{/gm)].map((m) => m[1]);
const roleGaps = [];
for (const id of roleIds) {
  const chunk = rolesBlock.split(`${id}: {`)[1].split(/^  \w+: \{/m)[0];
  if (!/\n    es:/.test(chunk)) roleGaps.push(`${id}(name)`);
  if (!/ab:\s*\{[\s\S]*?\n      es:/.test(chunk)) roleGaps.push(`${id}(ab)`);
  if (!/tip:\s*\{[\s\S]*?\n      es:/.test(chunk)) roleGaps.push(`${id}(tip)`);
}
console.log('ROLES gaps:', roleGaps.length ? roleGaps.join(', ') : 'none');

const roomIds = ['hall', 'library', 'common', 'dorm', 'lecture', 'chapel'];
const roomGaps = roomIds.filter((id) => {
  const line = data.match(new RegExp(`\\s+${id}: \\{[^\\n]+`))?.[0] ?? '';
  return !line.includes('es:');
});
console.log('ROOMS gaps:', roomGaps.length ? roomGaps.join(', ') : 'none');

const spellIds = [...data.matchAll(/^\s+(\w+): \{\s*\n\s+art:/gm)].map((m) => m[1]);
const spellGaps = spellIds.filter((id) => {
  const start = data.indexOf(`${id}: {`);
  const end = data.indexOf('\n  },', start);
  const chunk = data.slice(start, end);
  return !chunk.includes('es:');
});
console.log('SPELLS count:', spellIds.length, 'gaps:', spellGaps.join(', ') || 'none');

let crimeEntries = 0;
let crimeNoEs = 0;
for (const m of data.matchAll(/\{\s*art: 'crime_scene[^}]+\}/g)) {
  crimeEntries++;
  if (!m[0].includes('es:')) crimeNoEs++;
}
console.log('CRIME_SCENES entries:', crimeEntries, 'missing es:', crimeNoEs);

console.log('RULEBOOK es:', /RULEBOOK = \{[\s\S]*?\bes: \[/.test(idx) ? 'yes' : 'no');