/* =====================================================================
   ARTWORK REGISTRY for the illustrated world.

   Every illustration the site shows is listed here once, with its version,
   its approval stage and the exact screen rectangles painted into it.
   Pages never point at an image file directly; they ask for an asset id.

   To swap in corrected artwork:
     1. add the new PNG to scripts/world-art.mjs with a new version name and run it
     2. change `version` (and `screens`, if they moved) below
   Nothing else in the site needs to change.

   Stages follow the brief: draft → artistic → technical → final.
   Anything short of `final` shows a small "provisional artwork" note in
   development builds and is listed on the artwork status page.
   ===================================================================== */

export type Stage = 'draft' | 'artistic' | 'technical' | 'final';
export type DeviceKind = 'monitor' | 'tablet' | 'phone' | 'kiosk' | 'display';

/** A dynamic display surface painted into an illustration, in the illustration's own pixels. */
export type Screen = {
  id: string;
  device: DeviceKind;
  x: number; y: number; w: number; h: number;
  /** corner rounding in source pixels (0 = square) */
  radius?: number;
  /** true when the rectangle matches the standard ratio for its device (16:9, 4:3, 9:19.5) */
  ratioOk: boolean;
};

export type Art = {
  id: string;
  title: string;
  version: string;
  stage: Stage;
  /** width and height of the original PNG; overlays use this as their coordinate system */
  w: number; h: number;
  widths: number[];
  /** the paper colour at the artwork's quiet edges, so the page around it can match */
  paper: string;
  screens?: Screen[];
  /** for device components: transparent screen and the frame goes above the content */
  layer?: 'frame-above-content';
  notes?: string;
};

export const ART: Record<string, Art> = {
  B01: { id: 'B01', title: 'Arrival, desktop', version: 'v04', stage: 'artistic', w: 1774, h: 887, widths: [960, 1400, 1774], paper: '#fbebd5',
    notes: 'B01 v2, selected for prototype. Quiet area on the left.' },
  C01: { id: 'C01', title: 'Arrival, mobile', version: 'v04', stage: 'draft', w: 1086, h: 1448, widths: [540, 820, 1086], paper: '#a8bfdc',
    notes: 'Pending colour match to B01. No quiet paper area at the top; the headline sits on a matching sky band above the art.' },
  B02: { id: 'B02', title: 'Design & Development, desktop', version: 'b02-r1', stage: 'technical', w: 1774, h: 887, widths: [960, 1400, 1774], paper: '#fcebd5',
    notes: 'B02 correction kit: exact 16:9, 4:3 and 9:19.5 white openings. Supersedes v0.4 B02. Colour match to B01 still pending.',
    screens: [
      { id: 'monitor', device: 'monitor', x: 427, y: 332, w: 272, h: 153, ratioOk: true },
      { id: 'tablet', device: 'tablet', x: 751, y: 460, w: 108, h: 81, ratioOk: true },
      { id: 'phone', device: 'phone', x: 899, y: 470, w: 36, h: 78, ratioOk: true },
    ] },
  C02: { id: 'C02', title: 'Design & Development, mobile', version: 'v04', stage: 'draft', w: 1086, h: 1448, widths: [540, 820, 1086], paper: '#fcecd9',
    notes: 'v0.4 screen pass. Monitor opening is 2.16:1 and the phone 0.61:1, not 16:9 and 9:19.5. Needs the same correction as B02.',
    screens: [
      { id: 'monitor', device: 'monitor', x: 378, y: 709, w: 416, h: 193, ratioOk: false },
      { id: 'phone', device: 'phone', x: 836, y: 847, w: 67, h: 109, ratioOk: false },
    ] },
  E01: { id: 'E01', title: 'Monitor component', version: 'v1', stage: 'technical', w: 1779, h: 1403, widths: [600, 1100], paper: 'transparent', layer: 'frame-above-content',
    screens: [{ id: 'screen', device: 'monitor', x: 90, y: 106, w: 1600, h: 900, radius: 18, ratioOk: true }] },
  E02: { id: 'E02', title: 'Tablet component', version: 'v1', stage: 'technical', w: 1417, h: 1133, widths: [480, 900], paper: 'transparent', layer: 'frame-above-content',
    screens: [{ id: 'screen', device: 'tablet', x: 109, y: 112, w: 1200, h: 900, radius: 22, ratioOk: true }] },
  E03: { id: 'E03', title: 'Phone component', version: 'v1', stage: 'technical', w: 1178, h: 2328, widths: [260, 520], paper: 'transparent', layer: 'frame-above-content',
    screens: [{ id: 'screen', device: 'phone', x: 139, y: 244, w: 900, h: 1950, radius: 84, ratioOk: true }] },
};

export const artSrc = (a: Art, w: number, ext: 'avif' | 'webp') => `/world/art/${a.id}/${a.version}/${a.id}-${w}.${ext}`;
export const srcset = (a: Art, ext: 'avif' | 'webp') => a.widths.map((w) => `${artSrc(a, w, ext)} ${w}w`).join(', ');

/** A screen rectangle as percentages of its artwork, ready for absolute positioning. */
export const screenBox = (a: Art, s: Screen) => {
  const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(4)}%`;
  const r = s.radius ? `${((s.radius / s.w) * 100).toFixed(3)}% / ${((s.radius / s.h) * 100).toFixed(3)}%` : '0';
  return `left:${pct(s.x, a.w)};top:${pct(s.y, a.h)};width:${pct(s.w, a.w)};height:${pct(s.h, a.h)};border-radius:${r}`;
};
