/* Rae the Fox, the guide. One pose and one short line per place on the walk. Rae only guides ("what to do here");
   David speaks in the copy. Art: public/world/art/RAE/v1/ (from David's ChatGPT sheets, cropped and resized only). */
export const RAE = '/world/art/RAE/v1/';
export const RAE_QUIET = 'dz-rae-quiet';
export type RaePose = { pose: string; w: number; h: number; says: string };
export const RAE_AT: Record<string, RaePose> = {
  welcome: { pose: 'sign', w: 373, h: 640, says: 'Tap a question. The answer opens right here.' },
  studio: { pose: 'drafting', w: 632, h: 640, says: 'Every screen starts as a sketch.' },
  exhibit: { pose: 'print', w: 619, h: 640, says: 'Every one of these is live.' },
  arcade: { pose: 'token', w: 532, h: 640, says: 'Every one of these is running today.' },
  lab: { pose: 'valve', w: 618, h: 640, says: 'Pick a chore that sounds like yours.' },
  hall: { pose: 'plantern', w: 598, h: 640, says: 'Every one of these was free.' },
  start: { pose: 'journal', w: 536, h: 640, says: 'Ready when you are.' },
  study: { pose: 'book', w: 552, h: 640, says: "This is David's corner." },
  websites: { pose: 'print', w: 619, h: 640, says: 'Step up to any print to see the real site.' },
};
