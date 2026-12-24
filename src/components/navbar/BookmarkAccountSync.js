import {useEffect} from 'react';
import {useSiteAuth} from '@site/src/components/navbar/useSiteAuth';
import {syncBookmarkAccount, watchBookmarkAccount} from '@site/src/client/bookmarkAccountSync';

/** When someone logs in, merge this browser's bookmarks with the account copy. */
export default function BookmarkAccountSync() {
  const {auth, isLoggedIn} = useSiteAuth();
  const role = isLoggedIn ? auth?.role : null;
  const name = isLoggedIn ? auth?.name : null;
  const roster = isLoggedIn ? auth?.rosterId : null;

  useEffect(() => {
    if (!role) return undefined;
    const stop = watchBookmarkAccount(auth);
    // A down backend must never disturb the site.
    syncBookmarkAccount(auth).catch(() => {});
    return stop;
  }, [role, name, roster, auth]);

  return null;
}
