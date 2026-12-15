/* =====================================================================
   EXHIBITION HALL: measured geometry of David's Exhibition Hall V3 plate.

   Every rect is [x, y, w, h] in plate pixels (plate is 1774 x 887).
   Measured from the white openings in the painting (scripts below), so live
   content sits exactly inside the painted frames. If the plate is repainted at
   a higher resolution with the same composition, scale these by the new width.

   Quads are [tl, tr, br, bl] for openings that are not square to the viewer.
   ===================================================================== */

export const PLATE = { w: 1774, h: 887, art: '/world/art/HALL/v1/hall' };

export type Station = {
  id: 'websites' | 'applications' | 'automation';
  heading: string;            // live text on the teal sign
  crop: [number, number];     // x range of this arch for the phone module
  sign: [number, number, number, number];
  display: [number, number, number, number];
  displayMask?: string;       // alpha mask when a painted object overlaps the display
  device: { kind: 'laptop' | 'tablet' | 'console'; quad: [number, number][] };
  plaque: [number, number, number, number];
  lamps: [number, number, number, number][];
};

export const STATIONS: Station[] = [
  { id: 'websites', heading: 'Websites', crop: [0, 591],
    sign: [168, 213, 326, 62], display: [92, 317, 457, 259],
    device: { kind: 'laptop', quad: [[252, 602], [424, 602], [426, 695], [249, 695]] },
    plaque: [112, 762, 400, 64], lamps: [[33, 372, 18, 178], [594, 372, 18, 178]] },
  { id: 'applications', heading: 'Applications', crop: [591, 1183],
    sign: [712, 202, 352, 64], display: [656, 318, 464, 259],
    device: { kind: 'tablet', quad: [[819, 610], [950, 610], [963, 696], [805, 696]] },
    plaque: [698, 762, 378, 64], lamps: [[594, 372, 18, 178], [1164, 372, 18, 178]] },
  { id: 'automation', heading: 'Automation', crop: [1183, 1774],
    sign: [1283, 215, 326, 62], display: [1230, 318, 454, 259], displayMask: '/world/art/HALL/v1/d3-mask-a.png',
    device: { kind: 'console', quad: [[1350, 631], [1503, 631], [1509, 679], [1340, 679]] },
    plaque: [1268, 762, 396, 64], lamps: [[1164, 372, 18, 178], [1725, 372, 18, 178]] },
];

/** CSS left/top/width/height in % of a frame that starts at x0 and is fw wide. */
export const pct = (r: [number, number, number, number], x0 = 0, fw = PLATE.w) =>
  `left:${((r[0] - x0) / fw) * 100}%;top:${(r[1] / PLATE.h) * 100}%;width:${(r[2] / fw) * 100}%;height:${(r[3] / PLATE.h) * 100}%`;

/** Bounding box of a quad. */
export const bbox = (q: [number, number][]): [number, number, number, number] => {
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
};
