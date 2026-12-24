/**
 * Last leaf page visited in each sidebar folder. The working copy is this browser;
 * a signed-in account also stores the same marks on the server.
 *
 * A folder is the directory that contains the page, for example
 * `/fundamentals/administration/redhat`. Visiting a lesson records it as that
 * folder's last leaf, and as the last leaf of each parent folder.
 */

import {isMiscPath, normalizePath} from './sectionLastPage';

const STORAGE_KEY = 'lp.folderLastLeaf.v1';

const EMPTY = Object.freeze({});

let leaves = EMPTY;
const listeners = new Set();

function isSafePath(path) {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && !path.includes('://');
}

/** Folder that directly contains this page, or null when the page is not inside a folder. */
export function folderOf(localPath) {
  const path = normalizePath(localPath);
  const parts = path.split('/').filter(Boolean);
  if (parts.length < 2) return null;
  return `/${parts.slice(0, -1).join('/')}`;
}

/** This folder and every parent folder, nearest first. */
export function ancestorFolders(localPath) {
  const folders = [];
  let folder = folderOf(localPath);
  while (folder) {
    folders.push(folder);
    const parts = folder.split('/').filter(Boolean);
    folder = parts.length > 1 ? `/${parts.slice(0, -1).join('/')}` : null;
  }
  return folders;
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

function validFolderLeaf(folder, path) {
  return ancestorFolders(path).includes(normalizePath(folder));
}

/** Timed marks: `{ [folder]: {path, at} }`. Older saves stored the path alone. */
export function readFolderBookmarkTimes() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const next = {};
    Object.entries(parsed).forEach(([folder, value]) => {
      const entry = readEntry(value);
      if (!isSafePath(folder) || !entry) return;
      if (!validFolderLeaf(folder, entry.path)) return;
      next[normalizePath(folder)] = entry;
    });
    return next;
  } catch {
    return {};
  }
}

function pathMap(timed) {
  const next = {};
  Object.entries(timed).forEach(([folder, entry]) => {
    next[folder] = entry.path;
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
  if (sameMap(leaves, next)) return leaves;
  leaves = next;
  emit();
  return leaves;
}

/** Replace local folder marks after an account merge. */
export function applyFolderBookmarkTimes(timed) {
  const next = {};
  Object.entries(timed || {}).forEach(([folder, value]) => {
    const entry = readEntry(value);
    if (!isSafePath(folder) || !entry) return;
    if (!validFolderLeaf(folder, entry.path)) return;
    next[normalizePath(folder)] = entry;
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

export function subscribeFolderLastLeaves(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getFolderLastLeaves() {
  return leaves;
}

export function getServerFolderLastLeaves() {
  return EMPTY;
}

/** Record `localPath` as the last leaf of its folder and of each parent folder. */
export function rememberFolderLeaf(localPath) {
  const timed = readFolderBookmarkTimes();
  const path = normalizePath(localPath);
  if (isMiscPath(path)) return publish(timed);
  const folders = ancestorFolders(path);
  let changed = false;
  folders.forEach((folder) => {
    if (timed[folder]?.path !== path) {
      timed[folder] = {path, at: Date.now()};
      changed = true;
    }
  });
  if (changed) {
    writeTimed(timed);
    window.dispatchEvent(new Event('lp-bookmarks-change'));
  }
  return publish(timed);
}

/** Drop every folder mark that points at `localPath`. */
export function forgetFolderPath(localPath) {
  const path = normalizePath(localPath);
  const timed = readFolderBookmarkTimes();
  let changed = false;
  Object.keys(timed).forEach((folder) => {
    if (timed[folder].path === path) {
      delete timed[folder];
      changed = true;
    }
  });
  if (!changed) return publish(timed);
  writeTimed(timed);
  window.dispatchEvent(new Event('lp-bookmarks-change'));
  return publish(timed);
}

/** True when this sidebar page is the last leaf saved for its own folder. */
export function isLastLeaf(localHref, map) {
  const href = normalizePath(localHref);
  const folder = folderOf(href);
  if (!folder || !map) return false;
  return map[folder] === href;
}
