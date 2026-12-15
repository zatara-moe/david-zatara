/* Preview pricing (2026-12-15), from David's brief. NOT live: the live site still says prices live on Upwork only.
   Numbers are David's to confirm before launch. `type` = the /start/ planner service; `proof` = a real project slug. */
export type Offer = { id: string; group: 'sites' | 'build'; title: string; price: string; range?: string; scope: string; type: string; proof?: string; upwork?: [string, string] };
export const OFFERS: Offer[] = [
  { id: 'fix', group: 'sites', title: 'Fix the site you have', price: 'From $245', scope: 'A homepage speed and accessibility check with up to three quick fixes.', type: 'speed', upwork: ['Speed and accessibility checkup on Upwork', 'https://www.upwork.com/services/product/development-it-a-website-speed-and-accessibility-checkup-with-before-and-after-fixes-2127460115693898445'] },
  { id: 'launch', group: 'sites', title: 'Launch a one-page site', price: '$2,500 fixed', scope: 'One phone-friendly page on a proven layout, your words and photos, one contact form or a link to the booking, donation or sign-up tool you already use, one round of changes, and launch.', type: 'sites' },
  { id: 'custom', group: 'sites', title: 'Build a custom website', price: 'From $5,000', range: 'Most land between $5,000 and $9,000', scope: 'Usually 4 to 6 pages: content planning, custom design and build, an editing setup, phone and accessibility checks, search basics, launch and a recorded walkthrough.', type: 'sites', proof: 'neighbor-radio' },
  { id: 'complex', group: 'sites', title: 'A site with bigger needs', price: 'From $10,000', scope: 'Directories, a large content move, custom publishing or several connected tools. You get a fixed quote once it is scoped.', type: 'sites', proof: 'shepherd-flagstaff' },
  { id: 'automate', group: 'build', title: 'Automate a workflow', price: 'From $1,500', scope: 'One clearly defined workflow, tested with real examples, with error alerts and a person approving where it matters.', type: 'ai', proof: 'integrator', upwork: ['Workflow map and plan on Upwork', 'https://www.upwork.com/services/product/development-it-one-business-workflow-automated-with-ai-with-human-review-built-in-2127460540125479074'] },
  { id: 'app', group: 'build', title: 'Build a web app', price: 'From $8,000', scope: 'One core workflow with the accounts, data and connections it needs.', type: 'apps', proof: 'churpie', upwork: ['Plan and clickable prototype on Upwork', 'https://www.upwork.com/services/product/development-it-a-working-web-app-mvp-designed-and-built-by-one-senior-developer-2127466094896974977'] },
];
export const PROCESS: [string, string][] = [
  ['Send a short brief.', 'Your goal, your budget, what you already have, and whether a launch, fundraiser or event sets the date.'],
  ['Get a written scope and one fixed quote.', 'The pages or workflows, who supplies the words and photos, how many rounds of changes, payment milestones and any monthly costs.'],
  ['Review the design, then test the build.', 'You approve the direction before building starts. Before launch we test it on a phone, including the one action that matters most.'],
  ['Launch and take ownership.', 'Your accounts, a recorded walkthrough and 30 days of fixes for the agreed work. Hosting, software and ongoing help are listed separately in the quote.'],
];
export const PRICES_PAGE = '/world/walk/services/';
