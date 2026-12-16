import React from 'react';
import DefaultNavbarItem from '@theme-original/NavbarItem/DefaultNavbarItem';
import {savedSectionTarget} from '@site/src/client/sectionLastPage';
import {useSectionLastPages} from '@site/src/client/useSectionLastPage';

/**
 * Navbar links reopen the last page visited in that section.
 * A bookmark marks items that no longer point at their default page.
 */
export default function DefaultNavbarItemWithSectionResume(props) {
  const pages = useSectionLastPages();
  const saved = savedSectionTarget(props.to, pages);
  if (!saved) return <DefaultNavbarItem {...props} />;
  const className = [props.className, 'nav-section-resume'].filter(Boolean).join(' ');
  return (
    <DefaultNavbarItem
      {...props}
      to={saved}
      className={className}
      title={props.title || `Last page: ${saved}`}
    />
  );
}
