/* =====================================================================
   CATEGORIES: the subject areas the homepage introduces.

   A category is permanent (it has artwork). The projects shown in it are not:
   they come from src/world/projects.ts by matching `categories`.
   `built: false` means the category page is not part of this build yet.
   ===================================================================== */

export type Category = {
  id: string;
  name: string;
  /** what the category is for, in one line, for cards and related links */
  line: string;
  /** the page introduction */
  intro: string;
  /** services from SERVICES in src/data/site.ts that belong here, by id */
  services: string[];
  /** artwork for the homepage chapter and, later, the closer category view (group D) */
  art: { desktop: string; mobile: string; category?: string };
  accent: string;
  built: boolean;
  cta: { heading: string; text: string; label: string; href: string };
};

export const CATEGORIES: Category[] = [
  { id: 'design-development', name: 'Design & Development', built: true, accent: '#B65D40',
    line: 'Websites, web apps and digital products, designed and built end to end.',
    intro: 'Websites, web applications and digital products, designed around the people who use them. Each one is planned, designed, built and launched by one person, so nothing gets lost between the design and the code.',
    services: ['sites', 'apps', 'design', 'speed'],
    art: { desktop: 'B02', mobile: 'C02' },
    cta: { heading: 'Have something to design or build?', text: 'Tell me what you want to make or improve. You get a short written plan and one fixed price before any work starts.', label: 'Start a project', href: '/start/' } },
  { id: 'digital-products', name: 'Digital Products', built: false, accent: '#416B70',
    line: 'Independent apps and tools that people can use today.', intro: '', services: ['apps'],
    art: { desktop: 'B03', mobile: 'C03' }, cta: { heading: '', text: '', label: 'Start a project', href: '/start/' } },
  { id: 'directories', name: 'Directories & Discovery', built: false, accent: '#D5A34B',
    line: 'Help people find businesses, organizations and resources.', intro: '', services: ['sites'],
    art: { desktop: 'B04', mobile: 'C04' }, cta: { heading: '', text: '', label: 'Start a project', href: '/start/' } },
  { id: 'education', name: 'Education & Learning', built: false, accent: '#203052',
    line: 'Learning tools, digital libraries and educational experiences.', intro: '', services: ['sites', 'apps'],
    art: { desktop: 'B05', mobile: 'C05' }, cta: { heading: '', text: '', label: 'Start a project', href: '/start/' } },
  { id: 'faith-community', name: 'Faith & Community', built: false, accent: '#526C50',
    line: 'Digital spaces that help people connect and support one another.', intro: '', services: ['sites'],
    art: { desktop: 'B06', mobile: 'C06' }, cta: { heading: '', text: '', label: 'Start a project', href: '/start/' } },
  { id: 'publishing-wellbeing', name: 'Publishing & Wellbeing', built: false, accent: '#416B70',
    line: 'Room for stories, reflection and personal growth.', intro: '', services: ['sites'],
    art: { desktop: 'B07', mobile: 'C07' }, cta: { heading: '', text: '', label: 'Start a project', href: '/start/' } },
  { id: 'business-automation', name: 'Business Solutions & Automation', built: false, accent: '#203052',
    line: 'Connect your tools and take the repetitive work off your plate.', intro: '', services: ['ai'],
    art: { desktop: 'B08', mobile: 'C08' }, cta: { heading: '', text: '', label: 'Start a project', href: '/start/' } },
];

export const category = (id: string) => CATEGORIES.find((c) => c.id === id);
export const categoryHref = (c: Category) => (c.built ? `/world/${c.id}/` : undefined);
