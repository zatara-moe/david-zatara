// Global site data.

export const SITE_TITLE = 'David Zatara';
export const SITE_DESCRIPTION =
  'Applied data research and analysis for operations-heavy businesses. Public-data studies, methods, and interactive dashboards.';

export const CV_URL = '/cv.pdf';

export const CONTACT = {
  organization: 'David Zatara',
  addressLines: [
    'Data & Business Analysis',
    'Los Angeles, California',
  ],
  emails: [
    'hello@example.com',
  ],
};

export type SocialIcon = 'website' | 'scholar' | 'email' | 'github' | 'linkedin' | 'twitter';

export const SOCIAL_LINKS: ReadonlyArray<{
  label: string;
  href: string;
  icon: SocialIcon;
}> = [
  {
    label: 'Email',
    href: 'mailto:hello@example.com',
    icon: 'email',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/',
    icon: 'github',
  },
];

export const FOOTER_CREDIT = {
  designerName: 'Astro Scholar',
  designerUrl: 'https://github.com/shravanngoswamii/astro-scholar',
  sourceLabel: 'Theme',
  sourceUrl: 'https://github.com/shravanngoswamii/astro-scholar',
};

export const UMAMI_SRC = import.meta.env.PUBLIC_UMAMI_SRC ?? 'https://cloud.umami.is/script.js';
export const UMAMI_WEBSITE_ID = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID ?? '';
