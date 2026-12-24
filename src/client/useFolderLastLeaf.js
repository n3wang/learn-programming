import {useEffect} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useSyncExternalStore} from 'react';
import {toLocalPath} from './sectionLastPage';
import {
  getFolderLastLeaves,
  getServerFolderLastLeaves,
  rememberFolderLeaf,
  subscribeFolderLastLeaves,
} from './folderLastLeaf';

/** Folder → last leaf map. Recording happens once per navigation. */
export function useFolderLastLeaves() {
  const {siteConfig, i18n} = useDocusaurusContext();
  const {pathname, search} = useLocation();
  const preview = new URLSearchParams(search).has('lpPreview');
  const local = toLocalPath(pathname, {
    baseUrl: siteConfig?.baseUrl,
    locale: i18n?.currentLocale,
    defaultLocale: i18n?.defaultLocale,
  });
  const leaves = useSyncExternalStore(
    subscribeFolderLastLeaves,
    getFolderLastLeaves,
    getServerFolderLastLeaves,
  );

  useEffect(() => {
    if (preview) return;
    rememberFolderLeaf(local);
  }, [local, preview]);

  return leaves;
}
