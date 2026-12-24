import {useEffect} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useSyncExternalStore} from 'react';
import {
  getSectionLastPages,
  getServerSectionLastPages,
  rememberSectionPage,
  subscribeSectionLastPages,
  toLocalPath,
} from './sectionLastPage';

/** Current section → last path map. Recording happens once per navigation. */
export function useSectionLastPages() {
  const {siteConfig, i18n} = useDocusaurusContext();
  const {pathname, search} = useLocation();
  const preview = new URLSearchParams(search).has('lpPreview');
  const local = toLocalPath(pathname, {
    baseUrl: siteConfig?.baseUrl,
    locale: i18n?.currentLocale,
    defaultLocale: i18n?.defaultLocale,
  });
  const pages = useSyncExternalStore(
    subscribeSectionLastPages,
    getSectionLastPages,
    getServerSectionLastPages,
  );

  useEffect(() => {
    if (preview) return;
    rememberSectionPage(local);
  }, [local, preview]);

  return pages;
}
