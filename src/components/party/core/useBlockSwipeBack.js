import {useEffect} from 'react';

/**
 * Stop accidental browser / edge-swipe “back” on phones while a seat is held.
 * Pushes a dummy history entry and re-pushes on popstate so the page stays put.
 * Intentional leave still uses the in-app Exit control (not the system gesture).
 */
export default function useBlockSwipeBack(armed) {
  useEffect(() => {
    if (!armed || typeof window === 'undefined') return undefined;

    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overscrollBehaviorX;
    const prevBody = body.style.overscrollBehaviorX;
    html.style.overscrollBehaviorX = 'none';
    body.style.overscrollBehaviorX = 'none';

    const push = () => {
      try {
        window.history.pushState({partyNoBack: 1}, '', window.location.href);
      } catch {
        // private mode / restricted history
      }
    };

    push();
    const onPop = () => push();
    window.addEventListener('popstate', onPop);

    return () => {
      window.removeEventListener('popstate', onPop);
      html.style.overscrollBehaviorX = prevHtml;
      body.style.overscrollBehaviorX = prevBody;
    };
  }, [armed]);
}
