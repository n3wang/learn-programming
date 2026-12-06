import {useEffect} from 'react';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';

/**
 * Background image warm-up for the party games. Phones on weak school Wi-Fi
 * should never wait on card art mid-turn, so a game lists its art
 * (`mod.preload`, paths under static/img/party/) and the shells fetch it in
 * the lobby, a couple of files at a time, at low priority, while the page is
 * idle. Files already fetched this page load are skipped; failures are
 * retried later (and again when the network comes back).
 */

const loaded = new Set();
const CONCURRENCY = 2;
const MAX_TRIES = 4;
const RETRY_MS = 4000;

function whenIdle(fn) {
  if (typeof window.requestIdleCallback === 'function') return window.requestIdleCallback(fn, {timeout: 1500});
  return window.setTimeout(fn, 60);
}

/** Start warming `urls` (absolute or site-relative); returns a stop function. */
export function preloadImages(urls) {
  if (typeof window === 'undefined' || typeof Image === 'undefined') return () => {};
  const queue = [...new Set(urls)].filter((u) => u && !loaded.has(u)).map((url) => ({url, tries: 0}));
  let stopped = false;
  let active = 0;
  const keep = []; // hold the Image objects until they finish so they are not collected mid-flight

  const onOnline = () => whenIdle(pump);

  function pump() {
    if (stopped) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return; // resumes on 'online'
    while (active < CONCURRENCY && queue.length) {
      const job = queue.shift();
      if (loaded.has(job.url)) continue;
      active += 1;
      job.tries += 1;
      const img = new Image();
      keep.push(img);
      img.decoding = 'async';
      try {
        img.fetchPriority = 'low';
      } catch {
        // older browsers
      }
      const finish = (ok) => {
        active -= 1;
        keep.splice(keep.indexOf(img), 1);
        if (ok) loaded.add(job.url);
        else if (job.tries < MAX_TRIES) window.setTimeout(() => {
          queue.push(job);
          whenIdle(pump);
        }, RETRY_MS * job.tries);
        whenIdle(pump);
      };
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      img.src = job.url;
    }
  }

  window.addEventListener('online', onOnline);
  whenIdle(pump);
  return () => {
    stopped = true;
    window.removeEventListener('online', onOnline);
  };
}

/** Warm a game's art (paths under /img/party/) once the page is up. */
export function usePreloadImages(paths) {
  const {withBaseUrl} = useBaseUrlUtils();
  const key = (paths || []).join('|');
  useEffect(() => {
    if (!paths || !paths.length) return undefined;
    return preloadImages(paths.map((p) => withBaseUrl(`/img/party/${p}`)));
  }, [key]);
}

/**
 * Offline shell (static/party-sw.js, scope /party/ only): game pages, their
 * bundles and the card art stay on the phone, so a reload on dead Wi-Fi
 * still opens the game. Production builds only — a dev server's bundles
 * change on every save and must not be cached.
 */
export function usePartyOfflineShell() {
  const {withBaseUrl} = useBaseUrlUtils();
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    const register = () => navigator.serviceWorker.register(withBaseUrl('/party-sw.js'), {scope: withBaseUrl('/party/')}).catch(() => {});
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, {once: true});
  }, []);
}
