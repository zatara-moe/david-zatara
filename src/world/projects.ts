/* =====================================================================
   PROJECTS for the illustrated world.

   There is one source of truth for project words: PROJECTS, STORY, BRAND and
   EVIDENCE in src/data/site.ts and src/data/evidence.ts, which the live site
   already uses. This file reads them into the shape the world templates need
   (close to the schema in the master brief) and adds only what the world needs
   on top: categories, project kind and status.

   Nothing here is invented. A field the source data doesn't have stays empty,
   and the templates leave that section out.

   ⚠ Category, kind and status assignments below are first guesses for David
   to confirm. They change which pages a project appears on, nothing else.
   ===================================================================== */
import { PROJECTS, STORY, BRAND, PROJECT_KINDS, PROJECT_TOOLS, type Project } from '../data/site';
import { EVIDENCE } from '../data/evidence';

export type Kind = 'Client work' | 'Independent product' | 'Community initiative' | 'Experiment';
export type Status = 'Live' | 'In development' | 'Private';

export type WorldProject = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description?: string;
  type: string[];            // what was built: Web app, Website, Automation
  kind?: Kind;               // whose it is
  categories: string[];
  status?: Status;
  featured: boolean;
  websiteUrl?: string;
  brand: { logo?: string; accentColor?: string; onAccent?: string; tag?: string };
  media: {
    desktopScreenshots: { src: string; alt: string }[];
    mobileScreenshots: { src: string; alt: string }[];
    video?: { src: string; poster: string; title: string; text: string };
  };
  caseStudy: {
    hook?: string;
    overview?: string;
    audience?: string;
    challenge?: string;
    insight?: string;
    approach?: [choice: string, why: string, tradeoff: string][];
    solution?: string[];
    features?: string[];
    technologies?: string[];
    underTheHood?: string[];
    outcomes?: string[];
    role?: string[];
  };
  relatedProjects: string[];
  /** service this project is evidence for, used for the inquiry at the end of the case study */
  service?: string;
  /** the existing case study on the live site, when the world template doesn't render this project yet */
  legacyHref: string;
};

/* What the world adds on top of the source data. Confirm before launch.
   One record and one case study per project. A project can sit in several categories;
   the first one listed is its home, used for its breadcrumb and page transition.
   Proposed from the current site's own content (shelf, need and summary) on 2026-12-14. */
const WORLD: Record<string, { categories: string[]; kind?: Kind; status?: Status; service?: string; featured?: boolean; mobile?: { src: string; alt: string }[] }> = {
  'churpie':                 { categories: ['digital-products', 'design-development'], kind: 'Independent product', status: 'Live', service: 'apps', featured: true },
  'neighbortable':           { categories: ['digital-products', 'faith-community', 'design-development'], kind: 'Community initiative', status: 'Live', service: 'apps' },
  'numbers-world':           { categories: ['digital-products', 'education'], kind: 'Independent product', status: 'Live', service: 'apps' },
  'neighbor-radio':          { categories: ['faith-community', 'design-development'], kind: 'Community initiative', status: 'Live', service: 'sites',
                               mobile: [{ src: '/shots/neighbor-radio-phone.jpg', alt: 'Neighbor Radio on a phone' }] },
  'moex':                    { categories: ['publishing-wellbeing', 'education', 'design-development'], kind: 'Independent product', status: 'Live', service: 'sites' },
  'amallana':                { categories: ['publishing-wellbeing', 'design-development'], kind: 'Client work', status: 'Live', service: 'sites' },
  'mama-lamas-kitchen':      { categories: ['design-development'], kind: 'Client work', status: 'Live', service: 'apps' },
  'integrator':              { categories: ['business-automation'], kind: 'Client work', status: 'Private', service: 'ai' },
  'free-scripture':          { categories: ['faith-community', 'education'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  'fable-pixels':            { categories: ['faith-community', 'education'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  'luthers-world':           { categories: ['education', 'faith-community'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  'digital-lutheran-church': { categories: ['faith-community'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  'mama-shepherd':           { categories: ['publishing-wellbeing', 'education'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  'shepherd-flagstaff':      { categories: ['directories', 'faith-community'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  'free-constitution':       { categories: ['education'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  'sherwood-digital':        { categories: ['faith-community', 'design-development'], kind: 'Community initiative', status: 'Live', service: 'sites' },
  // Not shown: hope-for-americans is becoming an end-of-life resources directory and is not featured (brief §9).
};

const TYPE_LABEL: Record<string, string> = { app: 'Web app', site: 'Website', auto: 'Automation' };

function toWorld(p: Project): WorldProject | null {
  const w = WORLD[p.slug];
  if (!w) return null;
  const st = STORY[p.slug];
  const b = BRAND[p.slug];
  const ev = (EVIDENCE as Record<string, { walkaway?: string } | undefined>)[p.slug];
  const result = ev?.walkaway ?? st?.result ?? p.result;
  return {
    id: p.slug, slug: p.slug, name: p.name,
    shortDescription: p.short,
    description: p.summary,
    type: (PROJECT_KINDS[p.slug] ?? []).map((k) => TYPE_LABEL[k]).filter(Boolean),
    kind: w.kind, categories: w.categories, status: w.status, featured: !!w.featured,
    websiteUrl: p.domain ? `https://${p.domain}/` : undefined,
    brand: { logo: p.icon, accentColor: b?.c, onAccent: b?.t, tag: b?.tag },
    media: {
      desktopScreenshots: p.shots ?? [],
      mobileScreenshots: w.mobile ?? [],
      video: st?.video,
    },
    caseStudy: {
      hook: st?.hook,
      overview: st?.promise ?? p.summary,
      audience: p.who,
      challenge: st?.problem ?? p.challenge ?? p.problem,
      insight: st?.insight,
      approach: st?.decisions,
      solution: st?.built ?? p.did,
      features: b?.did,
      technologies: PROJECT_TOOLS[p.slug],
      underTheHood: st?.hood,
      outcomes: result ? [result] : undefined,
      role: b?.role ?? (p.part ? [p.part] : undefined),
    },
    relatedProjects: [],
    service: w.service,
    legacyHref: `/work/${p.slug}/`,
  };
}

export const WORLD_PROJECTS: WorldProject[] = PROJECTS.map(toWorld).filter((p): p is WorldProject => !!p);

// Related projects: others that share a category, in list order.
for (const p of WORLD_PROJECTS) {
  p.relatedProjects = WORLD_PROJECTS.filter((o) => o.slug !== p.slug && o.categories.some((c) => p.categories.includes(c))).slice(0, 3).map((o) => o.slug);
}

export const projectsIn = (categoryId: string) => WORLD_PROJECTS.filter((p) => p.categories.includes(categoryId));
export const featuredIn = (categoryId: string) => projectsIn(categoryId).find((p) => p.featured) ?? projectsIn(categoryId)[0];
export const worldProject = (slug: string) => WORLD_PROJECTS.find((p) => p.slug === slug);

/** Every project has one canonical case study, whichever categories it appears in. */
export const caseStudyHref = (p: WorldProject, _built?: string[]) => `/world/work/${p.slug}/`;
/** A project's home category: the first one listed. */
export const homeCategory = (p: WorldProject) => p.categories[0];

/** Pick the media for a screen: desktop shots for monitors and tablets, a phone shot or the video poster for phones. */
export function mediaFor(p: WorldProject, want: 'desktop' | 'desktop-2' | 'phone'): { src: string; alt: string; tall?: boolean } | undefined {
  const d = p.media.desktopScreenshots;
  if (want === 'desktop') return d[0];
  if (want === 'desktop-2') return d[1] ?? d[0];
  const m = p.media.mobileScreenshots[0];
  if (m) return { ...m, tall: true };
  if (p.media.video) return { src: p.media.video.poster, alt: `${p.name}: ${p.media.video.title}`, tall: true };
  return undefined;
}
