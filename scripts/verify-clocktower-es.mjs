import fs from 'fs';
import path from 'path';
import {pathToFileURL} from 'url';

const dir = path.join('src/components/party/games/clocktower');
const idx = fs.readFileSync(path.join(dir, 'index.js'), 'utf8');
const enStart = idx.indexOf('en: {', idx.indexOf('const tg = makeT({')) + 5;
const enEnd = idx.indexOf('},\r\n  zh:', enStart);
const enKeys = [...idx.slice(enStart, enEnd).matchAll(/^\s{4}(\w+):/gm)].map((m) => m[1]);
const {CLOCKTOWER_TG_ES} = await import(pathToFileURL(path.join(process.cwd(), dir, 'tgEs.js')).href);
const missingTg = enKeys.filter((k) => !CLOCKTOWER_TG_ES[k]);
console.log('tg en:', enKeys.length, 'es:', Object.keys(CLOCKTOWER_TG_ES).length, 'missing:', missingTg.length);

const {ROLES_ES} = await import(pathToFileURL(path.join(process.cwd(), dir, 'rolesEs.js')).href);
const rolesSrc = fs.readFileSync(path.join(dir, 'roles.js'), 'utf8');
const roleKeys = [...rolesSrc.matchAll(/^\s+(\w+): R\(/gm)].map((m) => m[1]);
const missingRoles = roleKeys.filter((k) => !ROLES_ES[k]?.es || !ROLES_ES[k]?.ab || !ROLES_ES[k]?.tip);
console.log('roles:', roleKeys.length, 'missing es:', missingRoles.length);
console.log('samples:', ['washerwoman', 'imp', 'leviathan'].map((k) => (ROLES_ES[k] ? k : `${k}!`)).join(', '));