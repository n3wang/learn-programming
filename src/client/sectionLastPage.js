/**
 * Last page visited in each navbar section, stored in this browser only.
 *
 * A section is one menu target: `/fundamentals/math-and-science`, `/classes/math-1`,
 * `/python`, and so on. Deeper lessons share that key, so "Math and Science"
 * can reopen the lesson you left.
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

/** Section key for a navbar `to` or a lesson path. Null for the site root. */
export function sectionKey(localPath) {
  const path = normalizePath(localPath);
  const parts = path.split('/').filter(Boolean);
  if (!parts.length) return null;
  if (parts[0] === 'fundamentals' || parts[0] === 'classes') {
    return parts.length >= 2 ? `/${parts[0]}/${parts[1]}` : null;
  }
  return `/${parts[0]}`;
}

function isSafePath(path) {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && !path.includes('://');
}

function readStorage() {
  if (typeof window === 'undefined') return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return EMPTY;
    const next = {};
    Object.entries(parsed).forEach(([key, value]) => {
      if (!isSafePath(key) || !isSafePath(value)) return;
      if (sectionKey(value) !== key) return;
      next[key] = normalizePath(value);
    });
    return next;
  } catch {
    return EMPTY;
  }
}

function writeStorage(next) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode / full storage: the in-memory map still works for this tab.
  }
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
  const stored = readStorage();
  const key = sectionKey(localPath);
  const path = normalizePath(localPath);
  const next = key && isSafePath(path) && stored[key] !== path ? {...stored, [key]: path} : stored;
  if (key && stored[key] !== path && isSafePath(path)) writeStorage(next);
  if (sameMap(pages, next)) return pages;
  pages = next;
  emit();
  return pages;
}

/** Saved lesson for this navbar target, or null when it is still the default link. */
export function savedSectionTarget(to, map) {
  if (typeof to !== 'string') return null;
  const target = normalizePath(to);
  const key = sectionKey(target);
  if (!key) return null;
  const saved = map && map[key];
  if (!saved || saved === target) return null;
  return saved;
}
