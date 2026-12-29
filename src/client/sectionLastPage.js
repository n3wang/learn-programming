/**
 * Last page visited in each navbar section. The working copy is this browser;
 * a signed-in account also stores the same marks on the server.
 *
 * A section is one menu target: `/fundamentals/math-and-science`, `/classes/math-1`,
 * `/python`, and so on. Deeper lessons share that key, so "Math and Science"
 * can reopen the lesson you left.
 *
 * CS Fundamentals is one menu target whose sidebar also holds Administration,
 * Algorithms, and the other tutorial folders. Those folders share the
 * `/fundamentals/computer-engineering` key. Network CCNA keeps its own key
 * because it has its own navbar link.
 */

const STORAGE_KEY = 'lp.sectionLastPage.v1';

const EMPTY = Object.freeze({});

let pages = EMPTY;
const listeners = new Set();

export function normalizePath(pathname) {
  if (typeof pathname !== 'string' || !pathname) return '/';
  let path = pathname.split('?')[0].split('#')[0];
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path;
}

/** Drop baseUrl and a non-default locale prefix so paths match navbar `to` values. */
export function toLocalPath(pathname, {baseUrl = '/', locale, defaultLocale} = {}) {
  let path = normalizePath(pathname);
  if (baseUrl && baseUrl !== '/') {
    const base = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    if (path === base || path.startsWith(`${base}/`)) {
      path = path.slice(base.length) || '/';
    }
  }
  if (locale && defaultLocale && locale !== defaultLocale) {
    const prefix = `/${locale}`;
    if (path === prefix || path.startsWith(`${prefix}/`)) {
      path = path.slice(prefix.length) || '/';
    }
  }
  return normalizePath(path);
}

/** Folders shown in the CS Fundamentals sidebar that have no navbar link of their own. */
const CS_FUNDAMENTALS_KEY = '/fundamentals/computer-engineering';
const CS_FUNDAMENTALS_FOLDERS = new Set([
  'computer-engineering',
  'artificial-intelligence',
  'administration',
  'algorithms',
  'game-engine-development',
  'graphics',
  'scalable-systems',
]);

/** Section key for a navbar `to` or a lesson path. Null for the site root. */
export function sectionKey(localPath) {
  const path = normalizePath(localPath);
  const parts = path.split('/').filter(Boolean);
  if (!parts.length) return null;
  if (parts[0] === 'fundamentals' || parts[0] === 'classes') {
    if (parts[0] === 'fundamentals' && CS_FUNDAMENTALS_FOLDERS.has(parts[1])) {
      return CS_FUNDAMENTALS_KEY;
    }
    return parts.length >= 2 ? `/${parts[0]}/${parts[1]}` : null;
  }
  return `/${parts[0]}`;
}

/** Misc pages (student reports, etc.) are not bookmark targets. */
export function isMiscPath(localPath) {
  const path = normalizePath(localPath);
  return path === '/misc' || path.startsWith('/misc/');
}

function isSafePath(path) {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && !path.includes('://');
}

function readEntry(value) {
  if (typeof value === 'string' && isSafePath(value)) {
    return {path: normalizePath(value), at: 0};
  }
  if (value && typeof value === 'object' && isSafePath(value.path)) {
    return {path: normalizePath(value.path), at: Number(value.at) || 0};
  }
  return null;
}

/** Timed marks: `{ [section]: {path, at} }`. Older saves stored the path alone. */
export function readSectionBookmarkTimes() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const next = {};
    Object.entries(parsed).forEach(([key, value]) => {
      const entry = readEntry(value);
      if (!isSafePath(key) || !entry) return;
      if (sectionKey(entry.path) !== key) return;
      next[key] = entry;
    });
    return next;
  } catch {
    return {};
  }
}

function pathMap(timed) {
  const next = {};
  Object.entries(timed).forEach(([key, entry]) => {
    next[key] = entry.path;
  });
  return next;
}

function writeTimed(timed) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(timed));
  } catch {
    // Private mode / full storage: the in-memory map still works for this tab.
  }
}

function publish(timed) {
  const next = pathMap(timed);
  if (sameMap(pages, next)) return pages;
  pages = next;
  emit();
  return pages;
}

/** Replace local section marks after an account merge. */
export function applySectionBookmarkTimes(timed) {
  const next = {};
  Object.entries(timed || {}).forEach(([key, value]) => {
    const entry = readEntry(value);
    if (!isSafePath(key) || !entry) return;
    if (sectionKey(entry.path) !== key) return;
    next[key] = entry;
  });
  writeTimed(next);
  return publish(next);
}

function sameMap(a, b) {
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;
  return aKeys.every((key) => a[key] === b[key]);
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeSectionLastPages(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSectionLastPages() {
  return pages;
}

export function getServerSectionLastPages() {
  return EMPTY;
}

/** Load storage and record `localPath` when it belongs to a section. */
export function rememberSectionPage(localPath) {
  const timed = readSectionBookmarkTimes();
  const key = sectionKey(localPath);
  const path = normalizePath(localPath);
  if (isMiscPath(path)) return publish(timed);
  if (key && isSafePath(path) && timed[key]?.path !== path) {
    timed[key] = {path, at: Date.now()};
    writeTimed(timed);
    window.dispatchEvent(new Event('lp-bookmarks-change'));
  }
  return publish(timed);
}

/** Drop every section mark that points at `localPath`. */
export function forgetSectionPath(localPath) {
  const path = normalizePath(localPath);
  const timed = readSectionBookmarkTimes();
  let changed = false;
  Object.keys(timed).forEach((key) => {
    if (timed[key].path === path) {
      delete timed[key];
      changed = true;
    }
  });
  if (!changed) return publish(timed);
  writeTimed(timed);
  window.dispatchEvent(new Event('lp-bookmarks-change'));
  return publish(timed);
}

/** Saved lesson for this navbar target, or null when it is still the default link. */
export function savedSectionTarget(to, map) {
  if (typeof to !== 'string') return null;
  const target = normalizePath(to);
  const key = sectionKey(target);
  if (!key) return null;
  if (key === '/misc') return null;
  const saved = map && map[key];
  if (!saved || saved === target) return null;
  return saved;
}
