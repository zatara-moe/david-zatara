// Global site data.

export const SITE_TITLE = 'David Zatara';
export const SITE_DESCRIPTION =
  'Process analysis and improvement across five sectors. Teardowns of processes that are public by law, using public data, with methods and limitations stated.';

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
];

// Attribution for the upstream theme. Kept for license compliance, but worded
// as a build credit rather than "designed by" so the site reads as your own.
export const FOOTER_CREDIT = {
  designerName: 'Astro Scholar',
  designerUrl: 'https://github.com/shravanngoswamii/astro-scholar',
  sourceLabel: 'Built with',
  sourceUrl: 'https://github.com/shravanngoswamii/astro-scholar',
};

export const UMAMI_SRC = import.meta.env.PUBLIC_UMAMI_SRC ?? 'https://cloud.umami.is/script.js';
export const UMAMI_WEBSITE_ID = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID ?? '';
