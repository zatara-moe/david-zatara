import { HOME, WEBSITES_URL } from './theme';
import { ALSO, PROJECTS, STORY } from '../data/site';
/* Free projects whose page lives on hopeforamericans.net: no case study here, the card links to the live site.
   Sherwood Digital has its own story on this site since Dec 17. */
const HERE = new Set(['sherwood-digital']);
const ELSEWHERE = new Set(ALSO.map((a) => a[1]).filter((s) => !HERE.has(s)));
export const hasPageElsewhere = (slug: string) => ELSEWHERE.has(slug);
export const hasCase = (slug: string) => !ELSEWHERE.has(slug);
/* A card's one line: what the project gives the people who use it (the first sentence of its result), not a description. */
export const valueLine = (slug: string) => {
  const p = PROJECTS.find((x) => x.slug === slug); const t = STORY[slug]?.result ?? p?.result ?? p?.short ?? '';
  const m = t.match(/^.*?[.!?](\s|$)/); return (m ? m[0] : t).trim();
};
/* The lantern walk's places, shared by the walk, the campus map and the realms.
   `realm` is the realm page once it is built (preview paths now; live permalinks at launch). */
export const WALK = HOME;
export type Place = { id: string; name: string; line: string; art: string; realm?: string };
export const PLACES: Place[] = [
  { id: 'exhibit', name: 'Websites', line: 'Sites that are fast, readable and easy to update', art: 'exhibit', realm: WEBSITES_URL },
  { id: 'arcade', name: 'Apps', line: 'Apps people use today', art: 'arcade' },
  { id: 'lab', name: 'Automation', line: 'Let the repetitive work run on its own', art: 'lab' },
  { id: 'study', name: 'About me', line: 'Who I am and how I work', art: 'studio' },
  { id: 'hall', name: 'Community', line: 'Free work for congregations and neighbors', art: 'hall' },
  { id: 'welcome', name: 'Questions', line: 'Straight answers before you start', art: 'welcome' },
  { id: 'start', name: 'Start a project', line: 'Tell me what you want to make or fix', art: 'lot' },
];
/* Kept on the visitor's device only: which buildings they have lit. */
export const LIT_KEY = 'dz-walk-lit';

/* Every website, for the Websites page (Hope for Americans is not featured anywhere). Featured first. */
export const WEBSITES = ['moex', 'neighbor-radio', 'amallana', 'free-constitution', 'shepherd-flagstaff', 'sherwood-digital', 'free-scripture', 'fable-pixels', 'luthers-world', 'digital-lutheran-church', 'mama-shepherd'];
