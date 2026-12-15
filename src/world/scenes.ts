/* =====================================================================
   SCENES: one entry per chapter of the homepage journey.

   A scene is configuration, not code. The IllustratedScene component reads
   this and stacks the layers it finds: artwork, pathway, device screens,
   hotspots and live HTML content. A scene with only `art` and `content`
   still works, so new chapters can start from a flattened illustration.

   All coordinates are in the artwork's own pixels (see src/world/art.ts),
   so overlays stay locked to the picture at every size.
   ===================================================================== */

export type Point = [x: number, y: number];

export type SceneLayout = {
  art: string;                       // artwork id in ART
  /** the quiet area where live text sits, in fractions of the artwork */
  quiet: { x: number; y: number; w: number; h: number };
  align?: 'start' | 'center' | 'end';
  /** where the golden pathway leaves this scene, as a point in artwork pixels */
  pathExit?: Point;
  /** a centreline traced along the painted pathway, used for the light that travels along it */
  pathLine?: string;
  /** small warm lights that glow gently (lanterns, windows), in artwork pixels */
  glows?: Point[];
  /** device screens to fill: screen id in the artwork → which media to show */
  screens?: Record<string, 'desktop' | 'desktop-2' | 'phone'>;
  /** background behind the art when the layout is wider or taller than the artwork */
  bg: string;
  /** portrait only: the band behind the text above the art */
  band?: string;
  /** how far each edge of the artwork fades into the page paper, in % of the artwork (top, right, bottom, left).
      Wider on the quiet side, where the painted paper meets the page paper. */
  feather?: [t: number, r: number, b: number, l: number];
};

export type Scene = {
  id: string;
  chapter: number;
  /** short label for the chapter index; never painted into the art */
  label: string;
  mood: string;
  heading: string;
  /** use <h1> for the first scene, <h2> after */
  lede: string;
  actions: { label: string; href: string; kind?: 'primary' | 'secondary' }[];
  /** category this scene leads to, if any */
  category?: string;
  /** project whose media fills the screens; empty = first featured project in the category */
  screenProject?: string;
  desktop: SceneLayout;
  mobile: SceneLayout;
  motion?: 'path-light' | 'sketch-to-screen' | 'none';
};

export const SCENES: Scene[] = [
  {
    id: 'arrival', chapter: 1, label: 'Arrival', mood: 'Possibility, optimism and welcome',
    heading: 'Websites, apps and automation that make work easier.',
    lede: 'I design and build thoughtful digital experiences for businesses, organizations and communities, from the first sketch to a site your team can run.',
    actions: [
      { label: 'Explore what I build', href: '#design-development', kind: 'primary' },
      { label: 'Start a project', href: '/start/', kind: 'secondary' },
    ],
    desktop: {
      art: 'B01', bg: '#F7F1E6', feather: [7, 4, 9, 14],
      quiet: { x: 0.045, y: 0.16, w: 0.285, h: 0.62 }, align: 'start',
      pathExit: [1090, 887],
      // traced from B01 v2: the walkway from the bottom edge up to the dome steps
      pathLine: 'M1090 887 C1060 800 985 720 972 650 C962 590 1000 560 1060 545 C1110 534 1150 530 1180 527',
      glows: [[742, 682], [961, 590], [1121, 650]],
    },
    mobile: {
      art: 'C01', bg: '#F7F1E6', feather: [10, 4, 8, 4], band: '#F7F1E6',
      quiet: { x: 0, y: 0, w: 1, h: 0.04 },
      pathExit: [500, 1448],
    },
    motion: 'path-light',
  },
  {
    id: 'design-development', chapter: 2, label: 'Design & Development', mood: 'Creativity, craftsmanship and problem-solving',
    heading: 'Design & Development',
    lede: 'Websites, web apps and digital products, designed around the people who use them and built to last: user experience, interface design and custom development.',
    actions: [{ label: 'Explore design and development', href: '/world/design-development/', kind: 'primary' }],
    category: 'design-development',
    desktop: {
      art: 'B02', bg: '#F7F1E6', feather: [7, 16, 9, 4],
      quiet: { x: 0.705, y: 0.2, w: 0.255, h: 0.6 }, align: 'start',
      pathExit: [930, 887],
      screens: { monitor: 'desktop', tablet: 'desktop-2', phone: 'phone' },
    },
    mobile: {
      art: 'C02', bg: '#F7F1E6', feather: [12, 4, 8, 4], band: '#F7F1E6',
      quiet: { x: 0, y: 0, w: 1, h: 0.14 },
      pathExit: [560, 1448],
      screens: { monitor: 'desktop', phone: 'phone' },
    },
    motion: 'sketch-to-screen',
  },
];
