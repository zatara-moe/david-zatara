/* The lantern walk's places, shared by the walk, the campus map and the realms.
   `realm` is the realm page once it is built (preview paths now; live permalinks at launch). */
export const WALK = '/world/walk/';
export type Place = { id: string; name: string; line: string; art: string; realm?: string };
export const PLACES: Place[] = [
  { id: 'welcome', name: 'Questions', line: 'Real questions, answered with real projects', art: 'welcome' },
  { id: 'exhibit', name: 'Websites', line: 'Sites that are fast, readable and easy to update', art: 'exhibit', realm: '/world/walk/websites/' },
  { id: 'arcade', name: 'Apps', line: 'Real products you can play with', art: 'arcade' },
  { id: 'lab', name: 'Automation', line: 'Time, money and work, given back', art: 'lab' },
  { id: 'studio', name: 'Design', line: 'The decisions behind each project', art: 'studio' },
  { id: 'hall', name: 'Community', line: 'Free work for congregations and neighbors', art: 'hall' },
  { id: 'start', name: 'Start a project', line: 'Tell me what you want to make or fix', art: 'lot' },
];
/* Kept on the visitor's device only: which buildings they have lit. */
export const LIT_KEY = 'dz-walk-lit';

/* Every website, for the Websites page (Hope for Americans is not featured anywhere). Featured first. */
export const WEBSITES = ['moex', 'neighbor-radio', 'amallana', 'free-constitution', 'shepherd-flagstaff', 'sherwood-digital', 'free-scripture', 'fable-pixels', 'luthers-world', 'digital-lutheran-church', 'mama-shepherd'];
