import { PRICES_URL, START_URL } from './theme';
/* Preview pricing and project-brief data (2026-12-15), from David's brief. NOT live yet: the live site still says
   prices live on Upwork only. Prices are David's to confirm before launch. Upwork packages are a tighter
   scope and are not referenced here (David, 2026-12-15).
   offer.type = the worker's service id (TYPES in worker/index.js). proof = real project slugs with what it shows.
   The ids here are mirrored in worker/index.js (OFFERS, FEATURES, OUTCOMES): keep them in step. */
export type Offer = { id: string; group: 'sites' | 'build'; title: string; price: string; range?: string; msg: string; scope: string; type: string; proof?: [string, string]; pay: string; includes?: string[]; expands?: string[]; feats: string[] };
export const OFFERS: Offer[] = [
  { id: 'fix', group: 'sites', title: 'Fix the site you have', price: 'Quoted after a free check', msg: "Find out what's slowing people down or getting in their way, then fix it.", scope: 'Start with the free site check. Speed, phone layouts, broken forms and accessibility fixes are quoted as one fixed price.', type: 'speed', pay: 'Paid in full once you approve the scope.', feats: ['migrate', 'support'] },
  { id: 'launch', group: 'sites', title: 'Launch a one-page site', price: '$2,500 fixed scope', msg: 'Give people one place to learn what you do and take a clear next step.', scope: 'One phone-friendly page on a proven layout, your words and photos, one form or a link to a tool you already use, one round of changes, and launch.', type: 'sites', pay: 'Half to book, half when you approve the finished page, before launch.', feats: ['content', 'booking', 'donate', 'intake', 'news', 'directory', 'migrate', 'support'], expands: ['news', 'directory', 'migrate'] },
  { id: 'custom', group: 'sites', title: 'Build a custom website', price: 'From $5,000', range: 'Most land between $5,000 and $9,000', msg: 'Explain your services, programs or products, and give your team a site it can update.', scope: 'Usually 4 to 6 pages, content planning, custom design and build, an editing setup, phone and accessibility checks, search basics, launch and a recorded walkthrough.', type: 'sites', proof: ['neighbor-radio', 'Shows a site a small team keeps up to date on its own.'], pay: '40% to book, 30% when you approve the design, 30% when you approve the finished site, before launch.', includes: ['content'], feats: ['content', 'booking', 'donate', 'news', 'directory', 'migrate', 'intake', 'support'], expands: ['directory'] },
  { id: 'complex', group: 'sites', title: 'Build a website with more features', price: 'From $10,000', msg: 'Help visitors search a directory, browse resources, book services, or use a site with more content and connected tools.', scope: 'Quoted from your requirements, once they are written down together.', type: 'sites', proof: ['amallana', "Shows one site bringing a person's story, community and invitations together."], pay: 'Payments tied to milestones you can review, written into the proposal.', includes: ['content', 'news'], feats: ['content', 'booking', 'donate', 'news', 'directory', 'migrate', 'intake', 'support'] },
  { id: 'automate', group: 'build', title: 'Automate a workflow', price: 'Custom builds from $1,500', msg: 'Connect the tools you already use, so a task that repeats every week runs with fewer manual steps. A person still reviews the exceptions.', scope: 'One clearly defined workflow, tested with real examples, with error alerts.', type: 'ai', proof: ['integrator', 'Shows recurring work moving out of spreadsheets and inboxes.'], pay: 'A paid plan first when needed, then a build proposal with payments tied to milestones.', feats: ['intake', 'support'] },
  { id: 'app', group: 'build', title: 'Build a web app', price: 'Custom builds from $8,000', msg: 'Launch a working first version built around one core task.', scope: 'The accounts, data and connections that task needs, and nothing it does not.', type: 'apps', proof: ['churpie', 'Shows what a web app does behind the scenes: guests record on any phone, and the video card edits itself.'], pay: 'A paid plan first when needed, then a build proposal with payments tied to milestones.', feats: ['content', 'intake', 'support'] },
];
export const FEATURES: [string, string, string][] = [
  ['content', 'Content and copy support', 'Turn rough notes into pages people can understand and act on.'],
  ['booking', 'Online booking', 'Let people book a session or appointment without emailing back and forth.'],
  ['donate', 'Donations or volunteer signup', 'Give supporters a clear way to donate or get involved, using the tools you already use.'],
  ['news', 'News, events or resources', 'Publish updates yourself after launch.'],
  ['directory', 'Searchable directory', 'Help people find the right service, location or resource.'],
  ['migrate', 'Move an existing site', 'Bring agreed content over and point important old links to the new pages.'],
  ['intake', 'Intake and follow-up automation', 'Send new inquiries to the right place and cut down manual follow-up.'],
  ['support', 'Ongoing support', 'Ask about help with updates, monitoring or improvements after launch.'],
];
export const OUTCOMES: [string, string][] = [
  ['inquiries', 'Get more inquiries'], ['bookings', 'Take bookings'], ['donations', 'Collect donations or volunteers'], ['resources', 'Share resources'],
  ['app', 'Test an app idea'], ['manual', 'Reduce manual work'], ['other', 'Something else'],
];
export const BUDGETS: [string, string][] = [['u25', 'Under $2,500'], ['25to5', '$2,500 to $4,999'], ['5to10', '$5,000 to $9,999'], ['10plus', '$10,000 or more'], ['unsure', 'Help me scope it']];
export const PROCESS: [string, string][] = [
  ['Send a short brief.', 'Your goal, your budget, what you already have, and whether a launch, fundraiser or event sets the date.'],
  ['Get a written scope and one fixed price.', 'The pages or workflows, who supplies the words and photos, how many rounds of changes, payment milestones and any monthly costs.'],
  ['Review the design, then test the build.', 'You approve the direction before building starts. Before launch we test it on a phone, including the one action that matters most.'],
  ['Launch and take ownership.', 'Your accounts, a recorded walkthrough and 30 days of fixes for the agreed work. Hosting, software and ongoing help are listed separately in the proposal.'],
];
export const PAY_COPY = "You'll know the scope, price and payment schedule before work starts. Send a short project brief and I'll review it with you. Once you approve the proposal, the first payment books the work. Larger projects are billed at agreed milestones, such as design approval and approval of the finished site before launch. Invoices are sent by email and paid through Stripe.";
export const PRICES_PAGE = PRICES_URL;
export const START_PAGE = START_URL;

/* Services page (scannable): a short name, the price in one consistent format, who it suits, three things you get,
   and the visitor's own situation for the "Which fits you?" index. Built from the OFFERS scope text above. */
export const OFFER_CARD: Record<string, { name: string; amount: string; note?: string; fit: string; gets: string[] }> = {
  fix: { name: 'Fix your current site', amount: 'Free check', note: 'then one fixed quote for the fixes', fit: 'My site is slow, broken or hard to use', gets: ['The free site check shows what to fix first', 'Speed, phone layouts, broken forms and accessibility', 'One fixed price for the fixes'] },
  launch: { name: 'One-page site', amount: '$2,500', note: 'fixed scope', fit: 'I need a simple site, quickly', gets: ['One phone-friendly page with your words and photos', 'One form, or a link to a tool you already use', 'One round of changes, then launch'] },
  custom: { name: 'Custom website', amount: 'From $5,000', note: 'most land between $5,000 and $9,000', fit: 'I need a full website for my organization', gets: ['Usually 4 to 6 pages, with content planning', 'Custom design, and an editing setup your team can use', 'Phone, accessibility and search checks, launch and a recorded walkthrough'] },
  complex: { name: 'Website with more features', amount: 'From $10,000', note: 'quoted from your written requirements', fit: 'My site needs search, booking or a directory', gets: ['Directories, resources, booking or connected tools', 'Content and news set up with you', 'Requirements written down together, then one fixed price'] },
  automate: { name: 'Workflow automation', amount: 'From $1,500', note: 'one workflow at a time', fit: 'My team repeats the same task every week', gets: ['One clearly defined workflow, using the tools you already have', 'Tested with real examples, with error alerts', 'A person still reviews the exceptions'] },
  app: { name: 'Web app', amount: 'From $8,000', note: 'a working first version', fit: 'I have an idea for an app', gets: ['A first version built around one core task', 'The accounts, data and connections that task needs, and nothing more', 'Payments tied to milestones you can review'] },
};
