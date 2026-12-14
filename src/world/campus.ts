/* =====================================================================
   THE CAMPUS DIRECTORY (second experience concept, /world/v2/).

   One illustrated campus with a recognizable building for each kind of work.
   Everything a visitor reads or presses is code: the building art only
   shows where things are.

   Coordinates:
   - `poly` and `pin` are in the pixels of the artwork the map currently uses
     (MAP.art). Today that is the A01 reference board (1774×887) as a
     stand-in. When the production base plate arrives, only these numbers and
     MAP.art change.
   - `slot` is the agreed placement for the production building layers, in the
     production base plate's pixels (3840×1920). The artwork team paints each
     building to fit its slot; see the concept doc for the full spec.
   ===================================================================== */

export type Destination = {
  id: string;
  /** category id from categories.ts, or a homepage feature */
  category?: string;
  feature?: 'finder' | 'terrace';
  /** the building's name on the campus, shown on its label */
  building: string;
  /** what happens there, for the label tooltip and the panel */
  line: string;
  /** hit area outline in map-art pixels (clockwise) */
  poly: [number, number][];
  /** where the code-rendered label pin sits, in map-art pixels */
  pin: [number, number];
  /** production layer slot in base-plate pixels: x, y, w, h (top-left origin); ground contact point is bottom centre */
  slot: [number, number, number, number];
  /** portrait (mobile) base plate slot, 1600×2800 */
  slotMobile: [number, number, number, number];
  /** order along the path from the entrance; also the keyboard order */
  order: number;
};

export const MAP = {
  art: 'A01',
  w: 1774,
  h: 887,
  /** production base plate sizes */
  plate: { w: 3840, h: 1920 },
  plateMobile: { w: 1600, h: 2800 },
  /** the painted main path, in map-art pixels, for the soft path light */
  path: 'M520 887 C470 800 430 720 470 662 C520 610 760 604 905 574 C1000 552 1024 505 1000 452 C985 418 1050 404 1150 402 C1215 400 1250 392 1250 372',
};

export const DESTINATIONS: Destination[] = [
  { id: 'welcome', feature: 'finder', building: 'Welcome Pavilion', order: 0,
    line: 'Answer one question and get a recommendation for the right service.',
    poly: [[0, 330], [150, 292], [300, 300], [458, 356], [440, 420], [330, 470], [330, 610], [0, 625]], pin: [190, 318],
    slot: [160, 1180, 760, 520], slotMobile: [560, 2480, 480, 300] },
  { id: 'design-development', category: 'design-development', building: 'Design Studio', order: 1,
    line: 'Websites, web apps and digital products, designed and built end to end.',
    poly: [[402, 492], [470, 392], [620, 346], [780, 330], [860, 352], [958, 398], [950, 528], [408, 528]], pin: [690, 352],
    slot: [1000, 1100, 820, 500], slotMobile: [80, 1940, 640, 440] },
  { id: 'digital-products', category: 'digital-products', building: 'Exhibition Pavilion', order: 2,
    line: 'Independent apps and tools that people can use today.',
    poly: [[335, 252], [420, 200], [560, 186], [700, 200], [760, 252], [745, 330], [340, 330]], pin: [552, 192],
    slot: [560, 560, 800, 440], slotMobile: [900, 1940, 620, 440] },
  { id: 'directories', category: 'directories', building: 'Marketplace', order: 3,
    line: 'Help people find businesses, organizations and resources.',
    poly: [[872, 300], [1000, 290], [1110, 300], [1200, 306], [1282, 332], [1290, 420], [1070, 422], [872, 382]], pin: [1050, 296],
    slot: [1500, 640, 760, 400], slotMobile: [900, 1360, 620, 460] },
  { id: 'education', category: 'education', building: 'Library & Observatory', order: 4,
    line: 'Learning tools, digital libraries and educational experiences.',
    poly: [[815, 202], [940, 146], [1080, 168], [1132, 92], [1200, 60], [1300, 88], [1332, 150], [1292, 252], [820, 256]], pin: [1215, 70],
    slot: [1900, 200, 820, 400], slotMobile: [80, 1380, 640, 440] },
  { id: 'faith-community', category: 'faith-community', building: 'Gathering Hall & Chapel', order: 5,
    line: 'Digital spaces that help people connect and support one another.',
    poly: [[1420, 222], [1530, 140], [1582, 100], [1640, 150], [1760, 215], [1760, 272], [1560, 312], [1370, 302], [1380, 265]], pin: [1590, 112],
    slot: [2980, 160, 700, 420], slotMobile: [100, 800, 620, 460] },
  { id: 'publishing-wellbeing', category: 'publishing-wellbeing', building: 'Reading Pavilion', order: 6,
    line: 'Room for stories, reflection and personal growth.',
    poly: [[1090, 622], [1180, 542], [1290, 522], [1400, 560], [1500, 586], [1660, 576], [1660, 722], [1090, 722]], pin: [1300, 532],
    slot: [2300, 1200, 900, 460], slotMobile: [900, 820, 620, 400] },
  { id: 'business-automation', category: 'business-automation', building: 'Engineering Lab', order: 7,
    line: 'Connect your tools and take the repetitive work off your plate.',
    poly: [[1290, 410], [1440, 400], [1520, 362], [1700, 340], [1774, 346], [1774, 542], [1290, 542]], pin: [1610, 352],
    slot: [2600, 640, 820, 440], slotMobile: [100, 300, 640, 380] },
];

export const destination = (id: string) => DESTINATIONS.find((d) => d.id === id);
/** points attribute for an SVG polygon */
export const points = (d: Destination) => d.poly.map(([x, y]) => `${x},${y}`).join(' ');
/** pin position as percentages of the map */
export const pinStyle = (d: Destination) => `left:${((d.pin[0] / MAP.w) * 100).toFixed(3)}%;top:${((d.pin[1] / MAP.h) * 100).toFixed(3)}%`;
