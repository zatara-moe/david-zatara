// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'David Zatara';
export const SITE_DESCRIPTION =
  'Process analysis and improvement across healthcare, e-commerce, nonprofit, recruiting, and industrial operations.';

// Set to '' to hide the CV link in the header and footer. To publish a CV,
// drop the PDF in public/ and set this to '/cv.pdf'.
export const CV_URL = '';

export const CONTACT = {
  organization: 'David Zatara',
  addressLines: [
    'Process Analysis & Improvement',
    'Los Angeles, California',
  ],
  emails: [
    'hello@davidzatara.com',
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
    href: 'mailto:hello@davidzatara.com',
    icon: 'email',
  },
  // TODO: confirm this LinkedIn URL is correct before publishing, or delete
  // this entry — a broken profile link is worse than no link.
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/davidzatara/',
    icon: 'linkedin',
  },
];

export const FOOTER_CREDIT = {
  designerName: 'Astro Scholar',
  designerUrl: 'https://github.com/shravanngoswamii/astro-scholar',
  sourceLabel: 'Built with',
  sourceUrl: 'https://github.com/shravanngoswamii/astro-scholar',
};

// Umami analytics — configured via environment variables so no tracking ID is
// committed. Set PUBLIC_UMAMI_WEBSITE_ID (e.g. in a .env file or a CI variable)
// to enable it; leave it unset to disable analytics entirely.
export const UMAMI_SRC = import.meta.env.PUBLIC_UMAMI_SRC ?? 'https://cloud.umami.is/script.js';
export const UMAMI_WEBSITE_ID = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID ?? '';
