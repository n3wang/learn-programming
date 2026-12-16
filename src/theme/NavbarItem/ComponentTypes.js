import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import SiteSettingsNavbarItem from '@site/src/components/navbar/SiteSettingsNavbarItem';
import SectionResumeNavbarItem from '@site/src/theme/NavbarItem/DefaultNavbarItem';

export default {
  ...ComponentTypes,
  // Override even when the theme alias for this file was fixed at server start.
  default: SectionResumeNavbarItem,
  'custom-siteSettings': SiteSettingsNavbarItem,
};
