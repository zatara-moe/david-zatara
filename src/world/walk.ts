/* The lantern walk's places, shared by the walk, the campus map and the realms.
   `realm` is the realm page once it is built (preview paths now; live permalinks at launch). */
export const WALK = '/world/walk/';
export type Place = { id: string; name: string; line: string; art: string; realm?: string };
export const PLACES: Place[] = [
  { id: 'welcome', name: 'Your question', line: 'Real questions, and where each is answered', art: 'welcome' },
  { id: 'studio', name: 'Design', line: 'The decisions behind each project', art: 'studio' },
  { id: 'exhibit', name: 'Websites', line: 'Sites that are fast, readable and easy to update', art: 'exhibit', realm: '/world/walk/websites/' },
  { id: 'arcade', name: 'Apps', line: 'Real products you can play with', art: 'arcade' },
  { id: 'lab', name: 'Automation', line: 'Time, money and work, given back', art: 'lab' },
  { id: 'hall', name: 'Community', line: 'Free work for congregations and neighbors', art: 'hall' },
  { id: 'start', name: 'Start a project', line: 'Tell me what you want to make or fix', art: 'lot' },
];
/* Kept on the visitor's device only: which buildings they have lit. */
export const LIT_KEY = 'dz-walk-lit';
