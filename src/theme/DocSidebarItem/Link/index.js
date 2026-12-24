import React, {useMemo} from 'react';
import Link from '@theme-original/DocSidebarItem/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {normalizePath} from '@site/src/data/lessonFlags/catalog';
import {capturedPaths} from '@site/src/data/lessonFlags/store';
import useLessonFlags from '@site/src/components/LessonFlags/useLessonFlags';
import {useFolderLastLeaves} from '@site/src/client/useFolderLastLeaf';
import {isLastLeaf} from '@site/src/client/folderLastLeaf';
import {toLocalPath} from '@site/src/client/sectionLastPage';

/**
 * Marks the sidebar item of a lesson whose flag is captured, and the last leaf
 * visited in its folder. The class goes on the `<li>` (via `item.className`) —
 * the original spreads extra props after its own `menu__link` className, so a
 * className prop would replace it.
 */
export default function DocSidebarItemLinkWrapper(props) {
  const {item} = props;
  const {siteConfig, i18n} = useDocusaurusContext();
  const state = useLessonFlags();
  const leaves = useFolderLastLeaves();
  const paths = useMemo(() => capturedPaths(state), [state]);
  const href = item?.href
    ? toLocalPath(item.href, {
        baseUrl: siteConfig?.baseUrl,
        locale: i18n?.currentLocale,
        defaultLocale: i18n?.defaultLocale,
      })
    : '';
  const captured = Boolean(href) && paths.size > 0 && paths.has(normalizePath(href));
  const lastLeaf = Boolean(href) && isLastLeaf(href, leaves);
  if (!captured && !lastLeaf) {
    return <Link {...props} />;
  }
  const className = [
    captured ? 'menu__list-item--flag-captured' : '',
    lastLeaf ? 'menu__list-item--last-leaf' : '',
    item.className,
  ]
    .filter(Boolean)
    .join(' ');
  const title = [captured ? 'Flag captured' : '', lastLeaf ? 'Last page in this folder' : '']
    .filter(Boolean)
    .join(' · ');
  return <Link {...props} item={{...item, className}} title={title} />;
}
