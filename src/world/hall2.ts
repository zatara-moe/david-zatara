/* =====================================================================
   EXHIBITION HALL, MODULAR (batch 1 art, 2026-12-15).

   Built from separate pieces instead of one painted plate:
   - H01 backdrop (windows, conduit, wall, floor), cropped to 1536 x 824
   - three transparent bays (H02a-c), all cropped to the same 1024 x 1474 box
   - a gearbox with two gears for the Automation counter (H04a-c)
   - three stacking phone tiles with the conduit down the centre (H05a-c)

   Bay geometry was measured from the pixels (white screen, teal sign, cream
   plaque, lamp strips) and is the same for all three bays to within 3px, so
   one set of numbers serves every bay. Values are % of the bay box.
   ===================================================================== */

export const ART = '/world/art/HALL2/v1/';
export const BAY = { w: 1024, h: 1474 };

type R = [number, number, number, number]; // x, y, w, h in bay pixels
const r = (x: number, y: number, w: number, h: number): R => [x, y, w, h];

export const PARTS = {
  screen: r(158, 412, 702, 401),
  sign: r(178, 220, 661, 115),
  plaque: r(317, 1155, 384, 92),
  lampL: r(64, 420, 21, 391),
  lampR: r(933, 420, 21, 391),
  phone: r(468, 872, 86, 172),      // stands on the brass stand (Applications bay)
  gearbox: r(392, 868, 240, 196),  // sits on the empty counter (Automation bay)
};

/** CSS for a rect as % of the bay box. */
export function at([x, y, w, h]: R) {
  const p = (v: number, d: number) => `${+((v / d) * 100).toFixed(3)}%`;
  return `left:${p(x, BAY.w)};top:${p(y, BAY.h)};width:${p(w, BAY.w)};height:${p(h, BAY.h)}`;
}

/* Gear openings in the gearbox crop (1127 x 921), as % of that box. */
export const GEARS = {
  big: { cx: 30.97, cy: 65.36, d: 44.6, hole: 42.4 },
  small: { cx: 73.7, cy: 65.96, d: 33.2, hole: 31.6 },
};

export type BayId = 'websites' | 'applications' | 'automation';
export const BAYS: { id: BayId; art: string; heading: string; more: string; name: string; line: string; href: string }[] = [
  { id: 'websites', art: 'bay-web', heading: 'Websites', more: '/services/#sites', name: 'Amal Lana', line: 'Her site, book and The Well', href: '/work/amallana/' },
  { id: 'applications', art: 'bay-app', heading: 'Applications', more: '/services/#apps', name: 'Churpie', line: 'Video cards from everyone', href: '/work/churpie/' },
  { id: 'automation', art: 'bay-auto', heading: 'Automation', more: '/services/#ai', name: 'Back-office automation', line: 'Books and payroll', href: '/work/integrator/' },
];
