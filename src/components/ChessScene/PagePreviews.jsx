import React, {useEffect, useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import {useSiteAuth} from '@site/src/components/navbar/useSiteAuth';
import {useSectionLastPages} from '@site/src/client/useSectionLastPage';
import {useFolderLastLeaves} from '@site/src/client/useFolderLastLeaf';
import {
  forgetSectionPath,
  isMiscPath,
  readSectionBookmarkTimes,
} from '@site/src/client/sectionLastPage';
import {
  forgetFolderPath,
  readFolderBookmarkTimes,
} from '@site/src/client/folderLastLeaf';
import lessons from './lessons';
import styles from './styles.module.css';

const MAX_CARDS = 6;
const previewCache = new Map();

const SPOTS = [
  {top: '3%', left: '3%'},
  {top: '5%', right: '3%'},
  {top: '36%', left: '2%'},
  {top: '34%', right: '2%'},
  {bottom: '4%', left: '6%'},
  {bottom: '6%', right: '5%'},
];

function pagePath(to) {
  return String(to || '').split('#')[0].split('?')[0];
}

function shuffle(list) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function bookmarkedCards() {
  const byPath = new Map();
  const consider = (entry) => {
    if (!entry?.path || isMiscPath(entry.path)) return;
    const prev = byPath.get(entry.path);
    if (!prev || entry.at > prev.at) byPath.set(entry.path, entry);
  };
  Object.values(readSectionBookmarkTimes()).forEach(consider);
  Object.values(readFolderBookmarkTimes()).forEach(consider);
  return [...byPath.values()]
    .sort((a, b) => b.at - a.at)
    .slice(0, MAX_CARDS)
    .map((entry) => ({
      to: entry.path,
      title: entry.path.split('/').filter(Boolean).pop() || entry.path,
      subject: 'Bookmark',
      bookmark: true,
    }));
}

function randomCards() {
  return shuffle(lessons)
    .slice(0, 4)
    .map((lesson) => ({...lesson, bookmark: false}));
}

function cleanPreview(article) {
  article.querySelectorAll('script, iframe, object, embed, form, button, input, textarea, select, nav, [contenteditable], [role="tab"], [role="tablist"], [role="textbox"]').forEach((node) => node.remove());
  article.querySelectorAll('a').forEach((link) => {
    const span = article.ownerDocument.createElement('span');
    span.innerHTML = link.innerHTML;
    link.replaceWith(span);
  });
  return article.innerHTML;
}

function previewFromDocument(doc) {
  const heading = doc.querySelector('article h1, main h1')?.textContent?.trim() || '';
  if (!heading || heading === 'Page Not Found') return null;
  const article = doc.querySelector('article') || doc.querySelector('.theme-doc-markdown');
  if (!article) return null;
  return {
    title: heading,
    html: cleanPreview(article.cloneNode(true)),
  };
}

let captureQueue = Promise.resolve();

/** Dev pages are an empty shell until scripts run, so copy the article from one hidden frame. */
function captureWithFrame(path) {
  const run = () =>
    new Promise((resolve) => {
      const frame = document.createElement('iframe');
      frame.src = `${path}${path.includes('?') ? '&' : '?'}lpPreview=1`;
      frame.title = 'Page preview';
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:fixed;left:-12000px;top:0;width:900px;height:640px;border:0;';
      const finish = (preview) => {
        frame.remove();
        resolve(preview || {title: '', html: ''});
      };
      const started = Date.now();
      frame.onload = () => {
        const tick = () => {
          try {
            const preview = previewFromDocument(frame.contentDocument);
            if (preview) {
              finish(preview);
              return;
            }
          } catch {
            finish(null);
            return;
          }
          if (Date.now() - started > 20000) {
            finish(null);
            return;
          }
          window.setTimeout(tick, 200);
        };
        tick();
      };
      frame.onerror = () => finish(null);
      document.body.appendChild(frame);
    });
  const pending = captureQueue.then(run, run);
  captureQueue = pending.then(
    () => {},
    () => {},
  );
  return pending;
}

async function loadPreview(path) {
  const cached = previewCache.get(path);
  if (cached) return cached;
  const pending = fetch(path, {credentials: 'same-origin'})
    .then((res) => {
      if (!res.ok) throw new Error(String(res.status));
      return res.text();
    })
    .then((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return previewFromDocument(doc) || captureWithFrame(path);
    })
    .catch(() => captureWithFrame(path))
    .then((preview) => {
      previewCache.set(path, preview);
      return preview;
    });
  previewCache.set(path, pending);
  return pending;
}

function PreviewCard({card, spot, onRemove}) {
  const path = pagePath(card.to);
  const [preview, setPreview] = useState(() => {
    const cached = previewCache.get(path);
    return cached && !(cached instanceof Promise) ? cached : null;
  });

  useEffect(() => {
    let cancelled = false;
    loadPreview(path).then((next) => {
      if (!cancelled) setPreview(next);
    });
    return () => {
      cancelled = true;
    };
  }, [path]);

  const title = preview?.title || card.title;
  return (
    <div
      className={styles.previewCard}
      style={{top: spot.top, left: spot.left, right: spot.right, bottom: spot.bottom}}
    >
      <button
        type="button"
        className={styles.previewClose}
        aria-label={card.bookmark ? `Remove bookmark ${title}` : `Hide ${title}`}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onRemove(card);
        }}
      >
        ×
      </button>
      <Link to={card.to} className={styles.previewLink}>
        <span className={styles.previewSubject}>{card.subject}</span>
        <span className={styles.previewTitle}>{title}</span>
      </Link>
      <Link to={card.to} className={styles.previewFrame} tabIndex={-1} aria-hidden="true" inert>
        {preview?.html ? (
          <span className={styles.previewPage} dangerouslySetInnerHTML={{__html: preview.html}} />
        ) : null}
      </Link>
    </div>
  );
}

/** Scattered page cards. Signed-in visitors see their last bookmarked pages. */
export default function PagePreviews() {
  const {isLoggedIn} = useSiteAuth();
  const sections = useSectionLastPages();
  const folders = useFolderLastLeaves();
  const [hidden, setHidden] = useState(() => new Set());
  const [random] = useState(randomCards);

  const cards = useMemo(() => {
    const source = isLoggedIn ? bookmarkedCards() : random;
    return source.filter((card) => !hidden.has(pagePath(card.to)));
  }, [isLoggedIn, sections, folders, hidden, random]);

  if (!cards.length) return null;

  return (
    <div className={styles.previewLayer}>
      {cards.map((card, index) => (
        <PreviewCard
          key={pagePath(card.to)}
          card={card}
          spot={SPOTS[index % SPOTS.length]}
          onRemove={(removed) => {
            const path = pagePath(removed.to);
            if (removed.bookmark) {
              forgetSectionPath(path);
              forgetFolderPath(path);
            }
            setHidden((prev) => new Set(prev).add(path));
          }}
        />
      ))}
    </div>
  );
}
