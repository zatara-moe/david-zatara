/* Rae the Fox, the guide. One pose and one short line per place on the walk. Rae only guides ("what to do here");
   David speaks in the copy. Art: public/world/art/RAE/v1/ (from David's ChatGPT sheets, cropped and resized only). */
export const RAE = '/world/art/RAE/v1/';
export const RAE_QUIET = 'dz-rae-quiet';
export type RaePose = { pose: string; w: number; h: number; says: string };
export const RAE_AT: Record<string, RaePose> = {
  welcome: { pose: 'sign', w: 373, h: 640, says: "Pick a question. I'll light the way to its answer." },
  studio: { pose: 'drafting', w: 632, h: 640, says: 'Drag the handle on the board.' },
  exhibit: { pose: 'print', w: 619, h: 640, says: 'Pick a site to hang in the window.' },
  arcade: { pose: 'token', w: 532, h: 640, says: 'One token per app. Press start.' },
  lab: { pose: 'valve', w: 618, h: 640, says: 'Pick a chore and watch it run.' },
  hall: { pose: 'plantern', w: 598, h: 640, says: 'Light a lantern to read about one.' },
  start: { pose: 'journal', w: 536, h: 640, says: 'Ready when you are.' },
  websites: { pose: 'print', w: 619, h: 640, says: 'Step up to any print to see the real site.' },
};
