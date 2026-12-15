/* =====================================================================
   STORYBOOK HOME: art registry and measured geometry.

   Every chapter stands on one painting (batch 1 and 2 from David's ChatGPT
   sessions). Desktop and phone use different paintings, so each scene has its
   own crop and its own hotspots. Rects are [x, y, w, h] in the source image's
   pixels; at() turns them into % of the cropped scene, so live text, links and
   screenshots sit exactly in the painted frames at every width.

   Permalinks: this page renders the future home page. Every link in it points
   at the live site's real URLs (/work/, /work/<slug>/, /services/#id, /start/,
   /about/, /how-he-works/), so when the theme is switched the preview route
   (/world/storybook/) is simply replaced by / with nothing to rewrite.
   ===================================================================== */

export const ART = '/world/art/STORY/v1/';
/** Where the storybook home lives. Preview now; set to '/' when it replaces the live theme. */
export const STORY_HOME = '/world/storybook/';
type R = [number, number, number, number];
export type Scene = { img: string; w: number; h: number; crop: R; widths: number[] };

export const SCENES = {
  arrivalD: { img: 'arrival-d', w: 1536, h: 1024, crop: [0, 0, 1536, 900], widths: [900, 1536] },
  arrivalM: { img: 'arrival-m', w: 1024, h: 1536, crop: [0, 0, 1024, 1536], widths: [720] },
  welcomeD: { img: 'welcome-d', w: 1536, h: 1024, crop: [0, 250, 1536, 774], widths: [900, 1536] },
  welcomeM: { img: 'welcome-m', w: 1024, h: 1536, crop: [0, 220, 1024, 1316], widths: [720] },
  workshopD: { img: 'workshop-d', w: 1536, h: 1024, crop: [0, 110, 1536, 914], widths: [900, 1536] },
  workshopM: { img: 'workshop-m', w: 1024, h: 1536, crop: [0, 0, 1024, 1180], widths: [720] },
  terraceD: { img: 'terrace-d', w: 1536, h: 1024, crop: [0, 0, 1536, 1024], widths: [900, 1536] },
  terraceM: { img: 'terrace-m', w: 1024, h: 1536, crop: [0, 0, 1024, 1536], widths: [720] },
} satisfies Record<string, Scene>;

/* The joined ("flow") version: interiors are cropped so each one is wall at its top and bottom edges, then faded
   into one continuous plaster wall. The window band shows once (top of the welcome wall) and the floor once (workshop). */
export const SCENES_FLOW = {
  ...SCENES,
  welcomeD: { ...SCENES.welcomeD, crop: [0, 250, 1536, 715] },
  welcomeM: { ...SCENES.welcomeM, crop: [0, 220, 1024, 1300] },
  workshopD: { ...SCENES.workshopD, crop: [0, 0, 1536, 1024] },
  workshopM: { ...SCENES.workshopM, crop: [0, 0, 1024, 1300] },
} satisfies Record<string, Scene>;

/** Aspect ratio of a scene's crop, for CSS. */
export const ratio = (s: Scene) => `${s.crop[2]} / ${s.crop[3]}`;
/** CSS that places the full painting inside the cropped box. */
export function imgBox(s: Scene) {
  const [cx, cy, cw, ch] = s.crop;
  return `left:${(-cx / cw) * 100}%;top:${(-cy / ch) * 100}%;width:${(s.w / cw) * 100}%;height:${(s.h / ch) * 100}%`;
}
/** A rect in source pixels as % of the cropped scene. */
export function at(s: Scene, [x, y, w, h]: R) {
  const [cx, cy, cw, ch] = s.crop;
  const p = (v: number) => +v.toFixed(3);
  return `left:${p(((x - cx) / cw) * 100)}%;top:${p(((y - cy) / ch) * 100)}%;width:${p((w / cw) * 100)}%;height:${p((h / ch) * 100)}%`;
}

/* Welcome wall: the four brass frames (measured from the cream insides). */
export const FRAMES_D: R[] = [[312, 577, 197, 139], [549, 577, 199, 139], [788, 577, 198, 139], [1026, 577, 198, 139]];
export const FRAMES_M: R[] = [[389, 370, 245, 154], [389, 574, 245, 159], [388, 782, 246, 159], [389, 992, 245, 161]];

/* Workshop: the drafting table sprite (1254 x 1254) and the paper pinned to its board. */
export const TABLE = { w: 1254, h: 1254, paper: [[300, 296], [945, 296], [990, 620], [245, 620]] as [number, number][] };
export const TABLE_D: R = [700, 292, 720, 720];   // stands on the workshop floor, desktop
export const TABLE_M: R = [232, 590, 560, 560];   // phone

/** CSS matrix3d that maps a w x h box onto a quad (tl, tr, br, bl), for writing on the tilted paper. */
export function quadMatrix(w: number, h: number, q: [number, number][]) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A: number[][] = []; const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i]; const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  }
  // Gaussian elimination
  for (let c = 0; c < 8; c++) {
    let m = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r;
    [A[c], A[m]] = [A[m], A[c]]; [b[c], b[m]] = [b[m], b[c]];
    for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; }
  }
  const [a, bb, c, d, e, f, g, hh] = b.map((v, i) => v / A[i][i]);
  const n = (v: number) => +v.toFixed(8);
  return `matrix3d(${[a, d, 0, g, bb, e, 0, hh, 0, 0, 1, 0, c, f, 0, 1].map(n).join(',')})`;
}
