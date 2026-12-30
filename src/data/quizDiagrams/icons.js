/**
 * Miniature icons for quiz diagrams. Line art on a 24 x 24 grid, as SVG strings
 * so the site and the Anki export draw the same thing. See ICONS.md.
 */
export const ICONS = {
  // done, refused, unsure
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  deny: '<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1 1-1.1 1.8M12 17v.2"/>',
  warning: '<path d="M12 4l9 16H3zM12 10v4M12 17v.2"/>',

  // access
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/>',
  shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
  login: '<path d="M14 4h5v16h-5M3 12h12M11 8l4 4-4 4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="9" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 6a3.5 3.5 0 0 1 0 7M18 15a6 6 0 0 1 3 5"/>',

  // moving things
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5H6a2 2 0 0 0-2 2v9"/>',
  package: '<path d="M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10"/>',
  unpack: '<path d="M4 11v9h16v-9M4 11l3-4M20 11l-3-4M12 3v11M8 10l4 4 4-4"/>',

  // running
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
  reload: '<path d="M20 12a8 8 0 1 1-2.6-5.9M19 3v5h-5"/>',
  power: '<path d="M12 3v9M7 6.5a8 8 0 1 0 10 0"/>',
  gear: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',

  // typing and files
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.2M10 10h.2M14 10h.2M18 10h.2M7 14h10"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
  folder: '<path d="M3 6h6l2 3h10v11H3z"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>',
  save: '<path d="M4 4h13l3 3v13H4zM8 4v5h7V4M8 20v-6h8v6"/>',
  'new-line': '<path d="M4 5h16M4 10h9M17 13v8M13 17h8"/>',
  bottom: '<path d="M7 4l5 5 5-5M7 10l5 5 5-5M5 20h14"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.2M4 12h.2M4 18h.2"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
  tag: '<path d="M3 4h8l10 10-7 7L4 11zM8 8.5h.2"/>',

  // machines and storage
  computer: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  server: '<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.2M8 16.5h.2"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  disk: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 12h.2M11 12h6"/>',
  partition: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M10 6v12M16 6v12"/>',
  table: '<path d="M4 5h16v14H4zM4 10h16M4 14.5h16M10 10v9"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1.5 3.5 3.5 0 0 1-.5 6.5z"/>',
  network: '<rect x="9" y="3" width="6" height="5"/><rect x="3" y="16" width="6" height="5"/><rect x="15" y="16" width="6" height="5"/><path d="M12 8v4M6 16v-4h12v4"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>',

  // general
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  chart: '<path d="M4 4v16h16M8 16v-5M12 16V8M16 16v-7"/>',
};

export const ICON_NAMES = Object.keys(ICONS);

/**
 * One icon as an SVG group. `name` is a key of ICONS, or your own SVG elements
 * drawn on the same 24 x 24 grid (anything starting with "<").
 */
export function icon(name, x, y, size = 28, color = '#1f2937') {
  const art = String(name).startsWith('<') ? name : ICONS[name];
  if (!art) {
    throw new Error(`Unknown diagram icon "${name}". See src/data/quizDiagrams/ICONS.md`);
  }
  const s = +(size / 24).toFixed(3);
  return `<g transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)}) scale(${s})" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
}
