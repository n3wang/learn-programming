/**
 * Account copy of navbar and sidebar bookmarks (`lesson_bookmarks` on the Store).
 *
 * Local marks stay the working copy. On login, the newer visit wins for each
 * section and folder. Later visits on this device are written back to the account.
 */
import {createDocument, listDocuments, replaceDocument} from '@site/src/api/storeClient';
import {sanitizeStudent} from '@site/src/data/lessonFlags/store';
import {
  applySectionBookmarkTimes,
  readSectionBookmarkTimes,
} from './sectionLastPage';
import {
  applyFolderBookmarkTimes,
  readFolderBookmarkTimes,
} from './folderLastLeaf';

export const BOOKMARKS_COLLECTION = 'lesson_bookmarks';

const PUSH_MS = 800;

let pushTimer = null;
let activeAccount = null;
let readyId = null;

function isSafePath(path) {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && !path.includes('://');
}

/** Store id for a signed-in account. Students include the class so names can repeat. */
export function bookmarkAccountId(auth) {
  if (auth?.role === 'admin') return 'admin';
  if (auth?.role === 'student' && auth.name) {
    const roster = sanitizeStudent(auth.rosterId || 'class') || 'class';
    const name = sanitizeStudent(auth.name);
    return name ? `${roster}__${name}` : null;
  }
  return null;
}

function cleanTimes(raw) {
  const next = {};
  if (!raw || typeof raw !== 'object') return next;
  Object.entries(raw).forEach(([key, value]) => {
    if (!isSafePath(key)) return;
    if (typeof value === 'string' && isSafePath(value)) {
      next[key] = {path: value, at: 0};
      return;
    }
    if (value && typeof value === 'object' && isSafePath(value.path)) {
      next[key] = {path: value.path, at: Number(value.at) || 0};
    }
  });
  return next;
}

/** Newer `at` wins. Equal times keep the local mark. */
export function mergeBookmarkTimes(local, remote) {
  const next = {...cleanTimes(local)};
  Object.entries(cleanTimes(remote)).forEach(([key, entry]) => {
    const current = next[key];
    if (!current || entry.at > current.at) next[key] = entry;
  });
  return next;
}

function sameTimes(a, b) {
  const left = cleanTimes(a);
  const right = cleanTimes(b);
  const keys = new Set([...Object.keys(left), ...Object.keys(right)]);
  for (const key of keys) {
    if (left[key]?.path !== right[key]?.path || left[key]?.at !== right[key]?.at) return false;
  }
  return true;
}

function localSnapshot() {
  return {
    sections: readSectionBookmarkTimes(),
    folders: readFolderBookmarkTimes(),
  };
}

function accountBody(account, snapshot) {
  return {
    account: account.id,
    role: account.role,
    ...(account.student ? {student: account.student} : {}),
    ...(account.roster ? {roster: account.roster} : {}),
    sections: snapshot.sections,
    folders: snapshot.folders,
    updatedAt: new Date().toISOString(),
  };
}

/** The Store assigns UUID ids, so the account key lives in the document body. */
async function findRemote(accountId) {
  const docs = await listDocuments(BOOKMARKS_COLLECTION);
  const mine = docs.filter((doc) => doc && doc.account === accountId && doc._id);
  mine.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  return mine[0] || null;
}

async function saveRemote(account, snapshot) {
  const body = accountBody(account, snapshot);
  if (account.docId) {
    return replaceDocument(BOOKMARKS_COLLECTION, account.docId, body);
  }
  const created = await createDocument(BOOKMARKS_COLLECTION, body);
  if (created?._id) account.docId = created._id;
  return created;
}

/** Pull the account marks, merge with this browser, and save the result back. */
export async function syncBookmarkAccount(auth) {
  const id = bookmarkAccountId(auth);
  if (!id) {
    activeAccount = null;
    readyId = null;
    return;
  }
  readyId = null;
  const account = {
    id,
    role: auth.role,
    student: auth.role === 'student' ? auth.name : null,
    roster: auth.role === 'student' ? auth.rosterId : null,
  };
  activeAccount = account;
  const remote = await findRemote(id);
  if (remote?._id) account.docId = remote._id;
  const local = localSnapshot();
  const sections = mergeBookmarkTimes(local.sections, remote?.sections);
  const folders = mergeBookmarkTimes(local.folders, remote?.folders);
  applySectionBookmarkTimes(sections);
  applyFolderBookmarkTimes(folders);
  const merged = {sections, folders};
  if (!remote || !sameTimes(remote.sections, sections) || !sameTimes(remote.folders, folders)) {
    await saveRemote(account, merged);
  }
  if (activeAccount?.id === id) {
    activeAccount.docId = account.docId;
    readyId = id;
  }
}

async function pushActiveAccount() {
  if (!activeAccount) return;
  await saveRemote(activeAccount, localSnapshot());
}

/** While signed in, copy new local marks to the account after a short pause. */
export function watchBookmarkAccount(auth) {
  const id = bookmarkAccountId(auth);
  if (!id) {
    activeAccount = null;
    readyId = null;
    return () => {};
  }
  const onChange = () => {
    if (!activeAccount || activeAccount.id !== id || readyId !== id) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushActiveAccount().catch(() => {});
    }, PUSH_MS);
  };
  window.addEventListener('lp-bookmarks-change', onChange);
  return () => {
    window.removeEventListener('lp-bookmarks-change', onChange);
    clearTimeout(pushTimer);
  };
}
