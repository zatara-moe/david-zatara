/* The storybook theme switch. true = every Base.astro page (work, case studies, about, tools, numbers, 404, the live
   start and services pages) wears the storybook header, footer and colours. Branch world/vertical-slice only:
   David approves the whole redesign before this reaches the live site. */
export const STORYBOOK = true;

/* Launch addresses. With STORYBOOK on, the walk is the home page and the new services and brief pages live at the
   real permalinks; the /world/walk/ previews redirect there (public/_redirects). Off = the preview paths. */
export const HOME = STORYBOOK ? '/' : '/world/walk/';
export const PRICES_URL = STORYBOOK ? '/services/' : '/world/walk/services/';
export const START_URL = STORYBOOK ? '/start/' : '/world/walk/start/';
export const WEBSITES_URL = STORYBOOK ? '/work/' : '/world/walk/websites/';
export const AUTOMATION_URL = '/automation/';
