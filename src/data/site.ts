/* Everything the site says lives here. Edit text in this one file. */

export const SITE = {
  url: 'https://davidzatara.com',
  name: 'David Zatara',
  roles: ['Product designer', 'Developer'],
  email: 'hello@davidzatara.com',
  /* Cloudflare Turnstile site key for the planner's robot check (public, safe to commit). Leave empty until the widget exists; the form still works without it. */
  turnstileSiteKey: '0x4AAAAAAGaUhQsZacxVdMyB',
  tagline: 'He designs and builds web apps, AI tools and websites people actually use.',
  summary: 'David Zatara is a product designer and developer in Flagstaff, Arizona. He spent fifteen years in engineering, data and business, including eleven years running a marketing agency that built websites for physicians across Southern California, which he handed to its team in 2025. Now he designs and builds web apps, AI tools and websites, and creates free websites for his neighbors, including Neighbor Radio.',
  place: 'Flagstaff, Arizona',
  /* Pages on other websites that are about David (for example, his profile on hopeforamericans.net).
     Add each full address here once it is live, like: ['https://hopeforamericans.net/...']. Search engines and AI tools use these to confirm who he is. */
  sameAs: ['https://www.upwork.com/freelancers/~0103ca0efca173def8', 'https://github.com/zatara-moe'] as string[],
  };

/* Where clients can hire David on Upwork. Change this one line if the profile address changes. */
export const UPWORK = 'https://www.upwork.com/freelancers/~0103ca0efca173def8';
/* David's review page on Sherwood Reviews (Dec 18, 2026). Clients leave reviews there; once there are three,
   they show in the Reviews section on the home page by themselves. Until then it shows a "Leave a review" button. */
export const SHERWOOD_REVIEWS = 'https://sherwooddigital.org/reviews/david-zatara';
export const REVIEW_PROJECT: Record<string, string> = { site: 'Website', app: 'App', auto: 'Automation' };
export const GITHUB = 'https://github.com/zatara-moe';
/* Upwork's referral offer for clients who are new to Upwork (offer page says it expires Nov 30, 2027).
   It is a gift card earned after payments on the first contract, tiered up to $200, and David earns the same reward.
   Keep the wording that way; it is not a discount. Remove this when the offer ends. */
export const UPWORK_REFER = { url: 'https://refer.upwork.com/x/lKsLvD', until: '2027-11-30' };

/* The proof strip under the home page hero. Every number here is documented; keep it that way. */
export const PROOF: [string, string, string][] = [
 ['15 years', 'in engineering, data and business', '/about/#timeline'],
 ['100+', 'agency clients, mostly physicians across Southern California', '/about/#part-build'],
 ['15', 'live products and websites you can open today', '/work/'],
 ['WCAG 2.2 AA', 'accessibility audits with a fix for every issue. See a sample', '/files/sample-wcag-audit.pdf'],
];

/* Availability shown beside David's name in the hero. Edit this one line when it changes; the date keeps it honest. */
export const AVAILABILITY = { open: true, text: 'Taking new projects', updated: 'November 2026' };

/* Upwork proof strip. Numbers and quotes copied from the Upwork profile (November 2026). Keep quotes word for word; [He] replaces the first name. */
export const UPWORK_PROOF = { show: true, rating: '5.0', ratings: '12', jobs: '16', jss: '', earned: '$200K+', hours: '4,000+', reviews: [
  { quote: '[He] has truly exceeded expectations as an integrator for our medical e-commerce company.', who: 'Medical e-commerce company, 18-month contract' },
  { quote: '[He] did an awesome job understanding our processes and has worked really well with all our team members.', who: 'Operations consulting client' },
  { quote: 'Great skills in many areas of business and managements. A true pleasure to work with.', who: 'Operations client' },
] as { quote: string; who: string }[] };

/* Testimonials from agency clients, quoted from their public Google reviews (2021–2023).
   Keep the words exactly as written. Anything in [brackets] was added for clarity.
   No agency name and no first name in the quotes, on purpose. */
export type Testimonial = { quote: string; who: string; role: string };
export const TESTIMONIALS: Testimonial[] = [
  { quote: 'He kept us on track and aware of the next step in advance.', who: 'Jim K.', role: 'Business owner' },
  { quote: '[He] helped us build a brand new website for our medical practice and we are super happy with how it came out. He is knowledgeable, responsive, and was able to contribute lots of creative ideas to help our website stand out.', who: 'Ilana L.', role: 'Medical practice' },
  { quote: 'He’s consistent and conscientious every single time. It’s why I am incredibly grateful to have him in my corner. Hire him and you will be, too.', who: 'Anna G.', role: 'Agency client' },
  { quote: '[They] are really like a marketing department for us. With their help, we can focus on our services offerings without stressing over our marketing.', who: 'Zoya L.', role: 'Business owner' },
  { quote: 'They helped with the launch of the CORRO website and page on Amazon… they took care of all the hurdles that came up along the way which allowed us to focus on other things.', who: 'Hussein B.', role: 'CORRO' },
  { quote: 'Our web presence has been so strong and where we get a lot of our patients… 12/10 recommend!', who: 'Alexa A.', role: 'Medical practice' },
];
/* Questions first-time clients ask before they send a brief. Shown on /start.
   Every answer here is already true of how David works. Upwork comes first for now; direct payment terms go in each quote. */
export const START_FAQ: [string, string][] = [
  ['What happens after I send the brief?', "I read it myself and reply by email with a proposal, a smaller first phase, or a question. If it's a good fit, you get a written scope and one fixed price before any work starts."],
  ['How much will it cost?', 'Starting prices are on the services page. Tell me your range, even "help me scope it," and I shape the plan to fit it. You see one fixed price before you agree to anything.'],
  ['How long does it take?', 'Typical timelines: a website 2 to 4 weeks, a web app 2 to 6 weeks, an automation 1 to 3 weeks, an accessibility audit 3 to 10 days, and a speed fix or repair 2 to 7 days. Your proposal gives your dates.'],
  ['Do we need a call first?', "No. The brief gives me what I need to reply with a plan. If a call would help after that, I'll suggest one."],
  ['How does payment work?', 'Once you approve the proposal, the first payment books the work. Larger projects are billed at agreed milestones, such as design approval and approval of the finished site before launch. Invoices come by email and are paid through Stripe.'],
  ['I found you on Upwork. Can I hire you here?', "Please hire me on Upwork, so your contract and payments keep Upwork's protection. If you found me another way, we can work together directly."],
  ['What happens after launch?', "30 days of fixes are included: if something I built doesn't work as agreed, I fix it at no cost. You also get a recorded walkthrough and a one-page guide, and every account stays in your name."],
  ['Who owns the finished work?', 'You do: the code, the hosting and the accounts are all yours. At handoff you also get a one-page guide so your team can make simple updates.'],
  ["I'm not technical. Is that a problem?", 'Not at all. You get updates in everyday words and preview links as the work comes together, so you can react early instead of at the end.'],
  ['Can you fix a site someone else built?', 'Yes. I repair and speed up sites on WordPress, Wix, Shopify and custom code. A link to the site in your brief helps me look first.'],
  ['Do you use AI?', 'Yes. AI coding tools help me work faster, which keeps the cost down. I review, test and stand behind every line.'],
  ['Is my information private?', 'Your brief goes only to me, by email. It is not stored on this site and is never shared.'],
  ["We're a church. Is there free help?", 'Yes. Free help for churches and congregations goes through <a href="https://sherwooddigital.org/">Sherwood Digital</a>.'],
];
export const TESTIMONIALS_NOTE = 'From clients of my agency (2014–2025), quoted from their public reviews. Words in [brackets] were added for clarity.';

/* Free tools David built for Sherwood Digital. Live tools are embedded on /tools/; the rest are marked "In progress" until they work. */
export type Tool = { id: string; icon: string; name: string; line: string; status: 'live' | 'building'; url?: string; embed?: string; built?: string };
export const TOOLS: Tool[] = [
 { id: 'contrast', icon: 'eye', name: 'Color contrast checker', line: 'Check whether text and background colors are easy to read, and get the closest color that passes WCAG 2.2.', status: 'live', url: 'https://sherwooddigital.org/tools/contrast', embed: 'https://sherwooddigital.org/tools/contrast/embed/', built: 'Runs entirely in the browser. It uses the WCAG 2.2 contrast formula, then nudges one color lighter or darker in small steps, keeping its hue, until the pair passes. The same logic writes the color fixes in my paid accessibility audits.' },
 { id: 'access', icon: 'check', name: 'Accessibility check', line: 'Enter a web address and get WCAG 2.2 AA findings in plain words, with an annotated screenshot and a fix for every failing color.', status: 'building' },
 { id: 'speed', icon: 'chart', name: 'Speed check', line: 'Phone and desktop scores, Core Web Vitals, page weight and the three biggest fixes, in plain words.', status: 'building' },
 { id: 'report', icon: 'book', name: 'Full site report', line: 'Accessibility, speed and the basics in one report, with a link to share and a PDF to print.', status: 'building' },
];

/* What David builds. The five services on his Upwork profile, plus design-only work for development teams. */
export type Service = { id: string; icon: string; title: string; line: string; short?: string; who: string; gets: string[]; time: string; proof: [string, string][]; upwork?: string };
/* short: an optional shorter line for the homepage tile, when `line` is too long. */
/* upwork: the matching fixed-price package in his Upwork Project Catalog. Prices live on Upwork only, not on this site. */
export const SERVICES: Service[] = [
 { id: 'apps', upwork: 'https://www.upwork.com/services/product/development-it-a-working-web-app-mvp-designed-and-built-by-one-senior-developer-2127466094896974977', icon: 'layers', title: 'Turn your idea into a working app', line: 'Web apps and MVPs, from idea to launch: planning, design, the app itself, payments and hosting.', who: 'Founders and organizations with a product idea', gets: ['A short product plan and a fixed quote', 'Designs you can click through before any code', 'A working app on hosting you own', 'A handoff guide your team can follow'], time: '2 to 6 weeks', proof: [['churpie', '/work/churpie/'], ['NeighborTable', '/work/neighbortable/']] },
 { id: 'ai', upwork: 'https://www.upwork.com/services/product/development-it-one-business-workflow-automated-with-ai-with-human-review-built-in-2127460540125479074', icon: 'bulb', title: 'Let AI handle the repetitive work', line: 'AI assistants and automations connected to your tools, with checks so you can trust what they produce.', who: 'Teams with repetitive work, content or data', gets: ['A map of where AI saves time and where it does not', 'The assistant or workflow, connected to your tools', 'Automated checks and a human review step', 'Costs and limits explained up front'], time: '1 to 3 weeks', proof: [['Back-office automation', '/work/integrator/']] },
 { id: 'sites', icon: 'globe', title: 'A website that brings in customers', line: 'Fast, easy-to-read websites your team can update without calling a developer.', who: 'Practices, nonprofits, churches and small businesses', gets: ['Design and build, phone first', 'An editing panel, or the platform you already know', 'Search basics: titles, structured data and a sitemap', 'Hosting in your own account'], time: '2 to 4 weeks', proof: [['Neighbor Radio', '/work/neighbor-radio/'], ['Hope for Americans', '/work/hope-for-americans/'], ['MOEx', '/work/moex/']] },
 { id: 'access', upwork: 'https://www.upwork.com/services/product/development-it-an-ada-wcag-2-2-aa-website-audit-with-a-passing-fix-for-every-issue-2127459522852856381', icon: 'check', title: 'Make your site usable for everyone (ADA)', short: 'An accessibility audit (WCAG 2.2 AA), then the fixes.', line: 'An accessibility audit to WCAG 2.2 AA, which covers 2.1 AA (the level courts and the DOJ point to), then the fixes.', who: 'Any public website, especially in healthcare, education and retail', gets: ['Desktop and phone testing of your key pages', 'What passes, what to fix first, and how long each fix takes', 'A passing replacement for every failing color that still fits your brand', 'Fixes made by me, or a list for your developer'], time: '3 to 10 days', proof: [['Sample audit report (PDF)', '/files/sample-wcag-audit.pdf'], ['Free site check', '/tools/']] },
 { id: 'design', icon: 'puzzle', title: 'Product design for your team', line: 'Flows, screens and a small design system for developers who would rather write the code, with a handoff that matches your stack.', who: 'Developers and small teams who need a product designer', gets: ['User flows and the key screens, clickable before anyone writes code', 'A small design system: colors, type, spacing and components', 'Design tokens ready for React and Tailwind CSS', 'A handoff your developers can build from without guessing'], time: '1 to 3 weeks', proof: [['churpie', '/work/churpie/'], ['NeighborTable', '/work/neighbortable/']] },
 { id: 'speed', upwork: 'https://www.upwork.com/services/product/development-it-a-website-speed-and-accessibility-checkup-with-before-and-after-fixes-2127460115693898445', icon: 'chart', title: 'Fix a slow or broken website', line: 'Slow pages, broken phone layouts and forms that stop sending, on WordPress, Wix, Shopify or custom sites.', who: 'Sites that are slow, broken or hard to change', gets: ['A diagnosis with before numbers', 'The fixes, and what each one changed', 'After numbers you can compare', 'A short list of what to watch next'], time: '2 to 7 days', proof: [] },
];

/* Common automations David builds: the multi-tool work that email and CRM tools don't do on their own.
   These describe the kind of work I do, not past client stories. "done" links to a case study where I built
   that kind of automation for a client, and its steps say what I did ("How it went"). The others say how it
   usually goes. Tool names are examples only. */
export type Automation = { id: string; time: string; icon: string; title: string; pain: string; connect: string; changes: string; check: string; steps: string[]; done?: string };
export const AUTOMATIONS: Automation[] = [
 {
  "id": "money",
  "time": "1 to 2 weeks",
  "icon": "chart",
  "title": "Payments straight into the books",
  "pain": "Sales, payouts and expenses are exported and retyped into the accounting software every month.",
  "connect": "Stripe, Square, PayPal or your store, and QuickBooks, Xero or a spreadsheet.",
  "changes": "Transactions are recorded as they happen, so the profit and loss report is ready at month end.",
  "check": "Totals are matched against the bank, and anything that doesn't match is flagged for review.",
  "done": "/work/integrator/",
  "steps": [
   "I walked through how the books came together each month, from the transaction history to the final report.",
   "I connected the transaction history to the profit and loss report, so it no longer had to be copied over.",
   "Month-end reports now start from data that is already in place."
  ]
 },
 {
  "id": "payroll",
  "time": "1 to 2 weeks",
  "icon": "brief",
  "title": "Hours to payroll and invoices",
  "pain": "Timesheets are collected by message, added up by hand and retyped into payroll or client invoices.",
  "connect": "Time tracking such as Everhour, Harvest or Toggl, and payroll or invoicing such as Gusto or QuickBooks.",
  "changes": "Tracked hours flow into payroll and invoices without retyping.",
  "check": "Hours are approved before each pay run, and missing timesheets trigger a reminder.",
  "done": "/work/integrator/",
  "steps": [
   "I looked at how hours were collected and paid, and where the process got stuck.",
   "I moved time tracking to Everhour and payroll to Gusto, two tools that connect to each other.",
   "The team switched over, and tracked hours now flow into payroll."
  ]
 },
 {
  "id": "reports",
  "time": "3 to 7 days",
  "icon": "check",
  "title": "Team updates without the chasing",
  "pain": "Managers chase people for status updates, and weekly numbers are pulled from several tools by hand.",
  "connect": "Slack or Teams, your project tool, and the places your numbers live.",
  "changes": "Check-ins run on a schedule and a weekly summary arrives on its own, with the numbers already in it.",
  "check": "Nobody is skipped silently: missing check-ins and broken data sources are flagged.",
  "done": "/work/integrator/",
  "steps": [
   "I mapped which updates the teams were chasing by hand.",
   "I set up Slack automations for regular check-ins and updates.",
   "I wrote step-by-step guides (SOPs) so the marketing and technical teams knew how work gets done."
  ]
 },
 {
  "id": "onboarding",
  "time": "1 to 2 weeks",
  "icon": "route",
  "title": "New clients, onboarded start to finish",
  "pain": "After a client says yes, someone sends the contract, creates the invoice, sets up the project and writes the welcome email by hand.",
  "connect": "Your CRM or proposal tool, e-signature such as DocuSign or PandaDoc, invoicing such as QuickBooks or Stripe, your project tool and email.",
  "changes": "One signed agreement starts everything: the invoice, the project, the welcome email and a link to book the kickoff call.",
  "check": "Each step is logged, and nothing goes to the client until the agreement is signed.",
  "steps": [
   "List every step from the client's yes to the kickoff call, and who does each one today.",
   "Connect the steps so the signed agreement sets off the rest.",
   "Try it with a real new client, then hand over a one-page guide."
  ]
 },
 {
  "id": "orders",
  "time": "1 to 2 weeks",
  "icon": "layers",
  "title": "Orders, stock and shipping in sync",
  "pain": "Orders, stock levels and shipping are checked across several screens, and items oversell.",
  "connect": "Shopify, WooCommerce or Amazon, your inventory sheet or system, and your shipping tool.",
  "changes": "Stock updates everywhere when something sells, and orders move to shipping without retyping.",
  "check": "Low stock and stuck orders send an alert before a customer notices.",
  "steps": [
   "Find where orders, stock and shipping are retyped or checked by hand.",
   "Connect the store, inventory and shipping so a change in one updates the others.",
   "Add the alerts, then watch a week of real orders together."
  ]
 },
 {
  "id": "sync",
  "time": "1 to 2 weeks",
  "icon": "puzzle",
  "title": "Every tool agrees on your customers",
  "pain": "The same customer shows up in your CRM, email list and accounting with different details.",
  "connect": "Your CRM, email marketing such as Mailchimp or Klaviyo, accounting and spreadsheets.",
  "changes": "Update a record once, and every tool agrees.",
  "check": "Conflicts are flagged for a person instead of being overwritten.",
  "steps": [
   "Decide which tool keeps the master copy of each kind of record (the source of truth).",
   "Sync the other tools to it, and clean up the duplicates once.",
   "Add a weekly check that flags records that drift apart."
  ]
 },
 {
  "id": "docs",
  "time": "1 to 2 weeks",
  "icon": "book",
  "title": "Paperwork read for you",
  "pain": "Invoices, intake forms or applications arrive as PDFs, and someone types the details into a system.",
  "connect": "Email or a shared folder, an AI model that pulls out the details, and your spreadsheet or database.",
  "changes": "Each document becomes a clean row of data in minutes instead of a typing job.",
  "check": "Anything the AI isn't sure about goes to a person, with the original document beside it.",
  "steps": [
   "Collect real examples of the documents, including the messy ones.",
   "Set up the AI to pull out the details you need and put them where they belong.",
   "Run it alongside the current process, with a person reviewing, until it's reliable."
  ]
 },
 {
  "id": "answers",
  "time": "1 to 2 weeks",
  "icon": "bulb",
  "title": "Answers from your own documents",
  "pain": "The same questions about policies, pricing or how-tos get asked again and again, and the answers are scattered across documents.",
  "connect": "Your SOPs and documents in Google Drive, Notion or SharePoint, and an AI model such as Claude or OpenAI.",
  "changes": "Your team asks a question in plain words and gets an answer from your own documents, with a link to the source.",
  "check": "Every answer names the document it came from, and the assistant says so when it doesn't know.",
  "steps": [
   "Gather the documents the team actually uses, and retire the outdated ones.",
   "Connect them to an AI assistant that answers only from those documents.",
   "Test it with real questions from the team before everyone starts using it."
  ]
 }
];
export const AUTOMATION_RULES: [string, string][] = [["Process first", "I map how the work actually happens before choosing any tool."], ["The simplest tool that works", "Zapier, Make or n8n when that's enough, and custom code when it isn't. Your tools stay, unless a switch removes real work."], ["A person checks what matters", "Anything involving money, customers or AI gets a review step. AI never sends anything on its own."], ["It tells you when it breaks", "Failed steps send an alert right away, and fixes are included for 30 days after launch."], ["Your data, your accounts", "I use the least access needed, nothing is kept on my side, and running costs are known before you start."]];
/* What happens after launch. Shown on Services and in the Start page questions. */
export const AFTER_LAUNCH = "30 days of fixes are included. If something I built doesn't work as agreed, I fix it at no cost. You also get a recorded walkthrough and a one-page guide, and every account stays in your name. After that, changes are quoted as a small project.";

export type Project = { client?: string; shots?: { src: string; alt: string }[]; slug: string; question: string; need: string; seo: string; short: string; name: string; domain: string; shelf: string; icon: string; summary: string; problem: string; fix: string; who: string; part: string; featured: boolean; stats?: string[][]; challenge?: string; did?: string[]; result?: string };
export const SHELVES = [
 {
  "id": "faith",
  "title": "Faith",
  "sub": "Scripture, prayer and Bible stories",
  "icon": "church"
 },
 {
  "id": "family",
  "title": "Family and community",
  "sub": "Help for parents and for neighbors nearby",
  "icon": "heart"
 },
 {
  "id": "learn",
  "title": "Learning and publishing",
  "sub": "Founding documents and help sharing what you know",
  "icon": "book"
 }
];
export const FEATURED = ["churpie", "neighbortable", "integrator", "neighbor-radio", "amallana", "mama-lamas-kitchen", "hope-for-americans", "moex", "free-constitution", "numbers-world"];
// Studio bright: each project keeps its own brand colour on its card. c = colour, t = text on it (checked for 4.5:1).
/* role = what David did on it. hard = the hardest problem it solves, in one line. Both show on the work cards. */
export const ROLE_ALL = ['Strategy', 'UX', 'UI', 'Build', 'Launch'];
export const BRAND: Record<string, { c: string; t: string; tag: string; did: string[]; role?: string[]; hard: string; private?: boolean }> = {
  "integrator": { c: "#0F6E56", t: "#ffffff", tag: "Back-office automation", did: ["Slack check-ins", "Payroll", "Reports", "SOPs"], role: ["Process design", "Tool selection", "Automation", "Documentation"], hard: "Payroll, profit and loss reports and team check-ins that ran by hand, connected so they run on schedule.", private: true },
  "sherwood-digital": { c: "#23306B", t: "#ffffff", tag: "Local directory", did: ["Directory and search", "The Board", "Sherwood Reviews"], hard: "A directory, a weekly Board and a one-link reviews tool, where nobody can pay to be seen first." },
  "churpie": { c: "#D4266A", t: "#ffffff", tag: "Group video cards", did: ["Product design", "Video recording", "Auto-edited reels"], hard: "Turns everyone's phone clips into one group video card that plays as an edited reel, with no editing by the host." },
  "neighbortable": { c: "#2F5D8C", t: "#ffffff", tag: "Direct giving", did: ["Product design", "Giving board", "Direct gifts"], hard: "Tracks every gift through PayPal and Ko-fi, without the site ever holding the money." },
  "neighbor-radio": { c: "#FF6F4F", t: "#16193A", tag: "Know your neighbors", did: ["Audio stories", "Plain answers", "Sourced"], hard: "Editors change any page through a simple form, with checks so a slip can't break the site." },
  "hope-for-americans": { c: "#1D3A5F", t: "#ffffff", tag: "Help finder", did: ["A network of free sites", "One first step", "No trackers"], hard: "One front door to ten free websites that starts from the visitor's situation, not a list of names." },
  "mama-lamas-kitchen": { c: "#4A2E21", t: "#ffffff", tag: "Homemade fudge", did: ["Pan designer", "Cart and gifts", "Food labels"], hard: "A pan designer with a live preview, a cart and gift boxes, with the food label shown before anyone pays." },
  "amallana": { c: "#2B2A63", t: "#ffffff", tag: "Personal site", did: ["Her story", "Photo wall", "Invite forms"], hard: "Brings her sessions, her book, her community and her invitations into one clear path." },
  "moex": { c: "#FF4757", t: "#1B1B2F", tag: "Autism guides", did: ["Plain-language guides", "Private by design"], hard: "English and Spanish editions kept in step, with nothing tracked and nothing to sign up for." },
  "numbers-world": { c: "#6B4FBB", t: "#ffffff", tag: "Numerology, shown step by step", did: ["Calculator", "Shows every step"], hard: "Shows every step of the math exactly, so readers can check it for themselves." },
  "free-constitution": { c: "#B85436", t: "#ffffff", tag: "Know your rights", did: ["Full text", "Search", "Plain English"], hard: "Plain English beside every article and amendment, with the original always in view." },
};
/* What kind of build each featured project is, for the filter on /work. A project can be more than one. */
export const KINDS: [string, string][] = [['app', 'Web apps'], ['site', 'Websites'], ['auto', 'Automation']];
export const PROJECT_KINDS: Record<string, string[]> = {
  'churpie': ['app', 'auto'], 'neighbortable': ['app'], 'numbers-world': ['app'],
  'neighbor-radio': ['site', 'auto'], 'amallana': ['site'], 'mama-lamas-kitchen': ['app'], 'integrator': ['auto'], 'hope-for-americans': ['site'], 'moex': ['site'], 'free-constitution': ['site', 'auto'],
};
export const HOME_FEATURED = ["churpie", "neighbortable", "amallana", "neighbor-radio"];
export const PROJECTS: Project[] = [
{
 "slug": "churpie",
 "question": "How do I get everyone into one video card without editing it myself?",
 "need": "product",
 "seo": "Case study",
 "short": "A group video card that edits itself and plays like a reel.",
 "name": "churpie",
 "domain": "churpie.me",
 "shelf": "family",
 "icon": "/icons/churpie.svg",
 "shots": [
  {
   "src": "/shots/churpie.jpg",
   "alt": "churpie home page: who needs to hear from everyone, with occasion buttons and a sample card"
  },
  {
   "src": "/shots/churpie-occasion.jpg",
   "alt": "A birthday card page: one link, everyone records 15 seconds, one reel"
  },
  {
   "src": "/shots/churpie-start.jpg",
   "alt": "Starting a card: who it is for and what the occasion is"
  }
 ],
 "summary": "One link to share. Guests record 15 seconds on any phone with no sign-in, the host previews and taps send, and the app stitches every clip into one finished reel.",
 "problem": "Group video gifts mean chasing people for clips, then editing them by hand.",
 "fix": "One link collects the clips, and a video service edits them into one reel.",
 "who": "Anyone gathering friends, family or coworkers for a birthday, a send-off, a get-well wish or a memorial.",
 "part": "Product design, front end, back end, database and the video service.",
 "featured": true
},
{
 "slug": "neighbortable",
 "question": "How do I help a neighbor directly, without a middleman holding the money?",
 "need": "product",
 "seo": "Case study",
 "short": "A giving board where gifts go straight to the neighbor or charity, and the app never holds the money.",
 "name": "NeighborTable",
 "domain": "neighbortable.org",
 "shelf": "family",
 "icon": "/icons/neighbortable.svg",
 "shots": [
  {
   "src": "/shots/neighbortable.jpg",
   "alt": "NeighborTable home page: neighbors helping neighbors directly, with a sample need and progress bar"
  },
  {
   "src": "/shots/neighbortable-how.jpg",
   "alt": "How it works: one need, from asking to covered"
  },
  {
   "src": "/shots/neighbortable-post.jpg",
   "alt": "Sharing a need: for me or my household, my work, or our charity"
  }
 ],
 "summary": "Neighbors and local charities post specific needs, givers send money straight to the recipient's PayPal or Ko-fi, and the board keeps an honest scoreboard.",
 "problem": "Online giving usually asks people to trust a middleman with the money.",
 "fix": "Gifts go straight to the recipient, and webhooks keep every progress bar accurate.",
 "who": "Neighbors with a specific need, local charities, and anyone who wants to help someone nearby.",
 "part": "Product design, front end, back end, payments integration and trust rules.",
 "featured": true
},
{
 "slug": "numbers-world",
 "question": "What does that number mean?",
 "need": "data",
 "seo": "Case study",
 "short": "Free numerology that shows every step of the math, so you can read your own chart.",
 "name": "Numbers World",
 "domain": "numbersworld.org",
 "shelf": "learn",
 "icon": "/icons/numbers-world.png",
 "shots": [
  {
   "src": "/shots/numbers-world.jpg",
   "alt": "Numbers World home page: your birth date holds a story, with a sample Life Path reading"
  },
  {
   "src": "/shots/numbers-world-calculator.jpg",
   "alt": "The calculator, with every step of the reduction shown"
  },
  {
   "src": "/shots/numbers-world-blueprint.jpg",
   "alt": "Your blueprint: where your Life Path meets the year you are in"
  }
 ],
 "summary": "Build your birth chart, explore the nine numbers and decode any date. The site teaches the whole Pythagorean system and explains every step.",
 "problem": "Most numerology sites are built to sell readings.",
 "fix": "It teaches the system so you can read it yourself, with every step of the math on screen.",
 "who": "Anyone curious about numerology who wants to see the method, not buy a fortune.",
 "part": "",
 "featured": true
},
{
 "slug": "neighbor-radio",
 "shots": [{"src": "/shots/neighbor-radio.jpg", "alt": "Neighbor Radio home page: Get to know the people next door, with Listen and Read"}, {"src": "/shots/neighbor-radio-ask.jpg", "alt": "The library of plain answers"}, {"src": "/shots/neighbor-radio-neighbors.jpg", "alt": "A page for each community"}, {"src": "/shots/neighbor-radio-holidays.jpg", "alt": "The holiday calendar"}],
 "question": "What do my neighbors believe, and what do they wish I'd just ask?",
 "need": "radio",
 "seo": "Case study",
 "short": "Neighbor Radio gives plain, sourced answers about the faiths, cultures and holidays of the people next door.",
 "name": "Neighbor Radio",
 "domain": "neighborradio.com",
 "shelf": "family",
 "icon": "/icons/neighbor-radio.svg",
 "summary": "Neighbor Radio shares plain, sourced answers about the faiths, cultures and holidays of the people next door, along with recorded conversations.",
 "problem": "Most people never hear their neighbors' stories, so headlines and guesses fill the gap.",
 "fix": "It offers plain answers, recorded conversations and a holiday calendar, and every answer names its sources.",
 "who": "Anyone curious about the people next door, plus reporters, teachers and congregations who need a plain answer they can check.",
 "part": "",
 "featured": true,
 "stats": [
  [
   "150",
   "questions answered in plain words"
  ],
  [
   "10",
   "communities, each with its own page"
  ],
  [
   "27",
   "holidays, with dates for the next few years"
  ],
  [
   "70",
   "plain-word meanings"
  ]
 ],
 "challenge": "Questions about a neighbor's faith or culture usually get answered by a headline, a rumor or no one at all. People don't ask because they're afraid of saying the wrong thing, and the numbers they do hear rarely come with a source.",
 "did": [
  "Every answer follows one shape: a short answer, what people believe and how they know it, what it feels like, and how to be a good neighbor.",
  "Every answer names its sources, such as the U.S. Constitution, the Census Bureau and Pew Research Center, so any number in it can be checked.",
  "Each community has its own page, with a timeline of the moments that shaped it.",
  "A holiday calendar shows dates for the next few years, and hard words are explained right inside each answer.",
  "Neighbors share recorded conversations in their own words. Audio plays only when you press play, and every voice belongs to a real person."
 ],
 "result": "A neighbor gets a plain, sourced answer to the question they were afraid to ask out loud."
},
 {
  "slug": "hope-for-americans",
  "shots": [{"src": "/shots/hope-for-americans.jpg", "alt": "Hope for Americans home page: For every neighbor. Faith, family, and the life in between."}, {"src": "/shots/hope-for-americans-choose.jpg", "alt": "Help me choose: pick the sentence that is true for you right now"}, {"src": "/shots/hope-for-americans-tools.jpg", "alt": "Every free website sorted by need, each with one first step"}, {"src": "/shots/hope-for-americans-how.jpg", "alt": "How we work: some things should belong to the town, not be sold to it"}],

  "question": "Which of these free websites is for me?",
  "need": "front",
  "seo": "Case study",
  "short": "Hope for Americans is one front door that points each visitor to the right free website.",
  "name": "Hope for Americans",
  "domain": "hopeforamericans.net",
  "shelf": "family",
  "icon": "/icons/hope-for-americans.svg",
  "summary": "It is one home page that points to free websites for faith, family and neighbors.",
  "problem": "Visitors couldn't tell which free site was theirs.",
  "fix": "Pick the sentence that fits you, and get one site and a first step.",
  "who": "Anyone looking for a free website for faith, family or local help.",
  "part": "Site layout, the \"help me choose\" guide and the shared design system.",
  "featured": true,
  "stats": [
   ["1", "front door for every free site"],
   [
    "5",
    "groups, sorted by need"
   ],
   [
    "2",
    "languages, English and Spanish"
   ],
   [
    "0",
    "accounts needed"
   ]
  ],
  "challenge": "Each free website was built for a different need: family, mental health, local help, learning and faith. As the list grew, visitors arrived with no idea which one was theirs, and a page of logos did not help them choose.",
  "did": [
   "Sorted every website into groups by need, so people look for what they need, not for a name they have never heard.",
   "Built a \"help me choose\" guide. A visitor picks the sentence that fits them and gets one website and one first step.",
   "Gave every website the same row layout: what it does, a first step, and one button to open it.",
   "Made one shared set of colors, type and page parts that every site in the group can reuse."
  ],
  "result": "Now there is one clear front door. Each visitor sees one website and one first step instead of a long list of choices."
 },
 {
  "slug": "moex",
  "shots": [{"src": "/shots/moex.jpg", "alt": "MOEx home page: pick the sentence that fits, for my child or for me"}, {"src": "/shots/moex-kids.jpg", "alt": "The parents' guide"}, {"src": "/shots/moex-diagnosis.jpg", "alt": "We just got a diagnosis: the next steps"}],

  "question": "I think my child might be autistic. Where do I start?",
  "need": "mental",
  "seo": "Case study",
  "short": "MOEx offers free, private guides for neurodivergent kids, their parents and adults.",
  "name": "MOEx",
  "domain": "ilovemoe.com",
  "shelf": "family",
  "icon": "/icons/moex.svg",
  "summary": "It has guides for parents of neurodivergent kids and for adults diagnosed later in life.",
  "problem": "Families face a flood of confusing advice.",
  "fix": "It offers short guides for each step in English and Spanish, plus calm tools.",
  "who": "Parents of neurodivergent kids, and adults diagnosed later in life.",
  "part": "",
  "featured": true,
  "stats": [
   [
    "60+",
    "guides and tools"
   ],
   [
    "11",
    "calm games"
   ],
   [
    "2",
    "languages, English and Spanish"
   ],
   [
    "100%",
    "private: nothing leaves your device"
   ]
  ],
  "challenge": "Parents of autistic and ADHD kids, and adults who find out later in life, often face a flood of advice at their hardest moment. Most of it is long, confusing, or behind a sign-up.",
  "did": [
   "Every visitor starts with one sentence, like \"I'm starting to wonder,\" \"We just got a diagnosis,\" or \"We're in a hard moment.\"",
   "Parents, adults, teens and loved ones each get their own path, so every person sees only what fits them.",
   "Short guides walk through each step, and a toolkit helps with routines, appointments and hard days.",
   "Calm games work for any age, and the whole site comes in Spanish too.",
   "It is private by design. Visitors never sign up, and everything they do stays on their own device. Sources and corrections are published on the site."
  ],
  "result": "Families and adults get one plain next step instead of a flood of advice."
 },
{
 "slug": "amallana",
 "client": "Amal Lana, an aquatic healer and author in Flagstaff, and the people who swim, read and gather with her",
 "shots": [
  {
   "src": "/shots/amallana.jpg",
   "alt": "amallana.com home page: Amal Lana, aquatic healer, author and dreamer, pouring water from a clay jar at a spring"
  },
  {
   "src": "/shots/amallana-waves.jpg",
   "alt": "Waves of Hope: the dream is still becoming, from a drawing to a pool to a vision"
  },
  {
   "src": "/shots/amallana-drops.jpg",
   "alt": "Drops of Hope: a wall of nature photographs shared by people who love the water"
  }
 ],
 "question": "How do I share decades of water work, a book and a dream in one place?",
 "need": "community",
 "seo": "Case study",
 "short": "A personal site for an aquatic healer and author: her story, her dream, her community and how to invite her.",
 "name": "Amal Lana",
 "domain": "amallana.com",
 "shelf": "family",
 "icon": "/icons/amallana.png",
 "summary": "Amal Lana's own home on the web, separate from her book's site: who she is, her warm-water sessions, the Waves of Hope retreat she dreams of, a photo wall from her community, and simple ways to invite her.",
 "problem": "Her book had a site, but she did not: her sessions, her community and her dream had no single home.",
 "fix": "One calm site about the person, linked to the book's own site, with forms that go straight to her inbox.",
 "who": "Amal Lana, an aquatic healer and author in Flagstaff, and the people who swim, read and gather with her.",
 "part": "Design, page structure, build and launch: pages, forms, the photo wall and the shop setup.",
 "featured": true,
 "challenge": "Amal Lana has spent four decades in the water as a healer, wrote a memoir, and has dreamed for years of a warm-water retreat. Her book had its own site, but she, the person, did not.",
 "did": [
  "Drew one clear line between two sites: amallana.com is the person, and the book keeps its own site. Each links to the other.",
  "Gave her story, her sessions, her dream and her community each their own page, with a gentle path from one to the next.",
  "Built Drops of Hope, a photo wall where people who love the water share nature photographs, with an upload form and permission built in.",
  "Made invitations simple: readings, conversations and time in warm water, through one form that lands in her inbox.",
  "Kept her voice and look: watercolor, script lettering and her name in Arabic, أمل لنا, which means hope for us."
 ],
 "result": "Amal Lana has one home on the web that looks and sounds like her, and anyone who finds her can book a session, read the book, share a photo or invite her in a few taps."
},
 {
  "slug": "integrator",
  "client": "A growing medical e-commerce company and its marketing and technical teams",
  "shots": [
   {
    "src": "/shots/integrator.svg",
    "alt": "Before and after: payroll, accounting, budgets and team updates done by hand, then Slack check-ins, Everhour to Gusto payroll, transactions to profit and loss reports, and written SOPs"
   }
  ],
  "question": "How do we stop running payroll, reports and team updates by hand?",
  "need": "community",
  "seo": "Case study",
  "short": "Back-office automation for a growing e-commerce company: payroll, reports, team check-ins and SOPs.",
  "name": "Back-office automation",
  "domain": "",
  "shelf": "family",
  "icon": "/icons/integrator.svg",
  "summary": "For 18 months I was the Integrator for a growing medical e-commerce company, connecting its tools and automating the routine work behind payroll, reports and team communication.",
  "problem": "Budgeting, payroll, accounting and team communication all ran by hand.",
  "fix": "Connected tools and scheduled automations for check-ins, payroll and reports, plus written SOPs for each team.",
  "who": "A growing medical e-commerce company and its marketing and technical teams.",
  "part": "Process design, tool selection, automation and documentation, as the company's Integrator for 18 months.",
  "featured": true,
  "challenge": "The company was growing, but budgeting, payroll, accounting and team communication were still manual.",
  "result": "Routine back-office work runs on a schedule instead of by hand, and each team has written steps to follow."
 },
 {
  "slug": "mama-lamas-kitchen",
  "shots": [{"src": "/shots/mama-lamas-kitchen.jpg", "alt": "Mama Lama's Kitchen home page: Your fudge, made your way, with fresh fudge squares in a snowy cabin kitchen"}, {"src": "/shots/mama-lamas-kitchen-designer.jpg", "alt": "The pan designer: choose your cut and your fudge, with a live preview of the pan and the price"}, {"src": "/shots/mama-lamas-kitchen-menu.jpg", "alt": "Mama Lama's menu: chef's recipes with allergen filters, prices and pan sizes"}],
  "client": "Mama Lama, a home cook in Flagstaff, and the neighbors who order her fudge",
  "question": "How do I let neighbors design and order homemade fudge without a dozen texts back and forth?",
  "need": "community",
  "seo": "Case study",
  "short": "A custom-order shop for homemade fudge: design your pan, reserve it, and pick it up fresh.",
  "name": "Mama Lama's Kitchen",
  "domain": "amallana.com/kitchen",
  "shelf": "family",
  "icon": "/icons/mama-lamas-kitchen.webp",
  "summary": "An ordering page for Mama Lama's homemade fudge: customers design a pan or pick a favorite, pay to reserve it, and pick it up fresh in Flagstaff.",
  "problem": "Custom orders for homemade food usually mean a long string of texts about flavors, sizes, allergies and pickup times.",
  "fix": "A pan designer, a menu, a cart and gift options on one page, with every food label shown before anyone pays.",
  "who": "Neighbors in Flagstaff who want homemade fudge for themselves, a gift or an event.",
  "part": "Brand, product design, build and launch: the pan designer, menu, cart, gifts, share cards and food-safety details.",
  "featured": true,
  "challenge": "Mama Lama makes fudge for neighbors and holidays. Taking custom orders by text meant questions about flavors, sizes and allergies, and no clear way to hold a pan or plan a pickup.",
  "result": "Neighbors design exactly the pan they want, see the food label, reserve it in one go and know when to pick it up."
 },
 {
  "slug": "free-scripture",
  "shots": [{"src": "/shots/free-scripture.jpg", "alt": "Free Scripture home page: Bible stories, one scene at a time"}, {"src": "/shots/free-scripture-read.jpg", "alt": "John 3 in the World English Bible, with the story told scene by scene beside it"}],

  "question": "Where do I even start with the Bible?",
  "need": "faith",
  "seo": "Bible in readable scenes",
  "short": "Read the Bible in short scenes, with the verse right beside each one.",
  "name": "Free Scripture",
  "domain": "freescripture.org",
  "shelf": "faith",
  "icon": "/icons/free-scripture.svg",
  "summary": "It tells the Bible in plain, readable scenes, with a timeline of the whole story.",
  "problem": "The full Bible feels like a wall of text.",
  "fix": "Each story is split into short scenes, with the verse right beside each one.",
  "who": "Adults who want to read the Bible but find it hard to know where to start.",
  "part": "Product direction, story structure and the reading design.",
  "featured": false
 },
 {
  "slug": "fable-pixels",
  "shots": [{"src": "/shots/fable-pixels.jpg", "alt": "Fable Pixels home page: pick a story and step inside"}, {"src": "/shots/fable-pixels-story.jpg", "alt": "Daniel and the Lions: four choices, read aloud, calm mode"}, {"src": "/shots/fable-pixels-stories.jpg", "alt": "Every story, in English and Spanish"}],

  "question": "How do I help my kids remember Bible stories?",
  "need": "faith",
  "seo": "Bible stories for kids",
  "short": "Kids step inside Bible stories, then hear the real ending read aloud.",
  "name": "Fable Pixels",
  "domain": "fablepixels.com",
  "shelf": "faith",
  "icon": "/icons/fable-pixels.svg",
  "summary": "Kids step inside Bible stories and hear them read aloud.",
  "problem": "Kids hear Bible stories but forget them fast.",
  "fix": "Kids make a choice inside the story, then hear what really happened.",
  "who": "Children, and the parents and teachers who read with them.",
  "part": "Interaction design, story flow and the read-aloud experience.",
  "featured": false
 },
 {
  "slug": "luthers-world",
  "shots": [{"src": "/shots/luthers-world.jpg", "alt": "Luther's World home page: learn the faith, one short step at a time"}, {"src": "/shots/luthers-world-lessons.jpg", "alt": "Lessons for confirmation and beyond"}],

  "question": "How do I teach my kids the basics of our faith?",
  "need": "faith",
  "seo": "Faith lessons for kids",
  "short": "Kids learn the basics of the faith in everyday words, with puzzles and stamps.",
  "name": "Luther's World",
  "domain": "luthersworld.com",
  "shelf": "faith",
  "icon": "/icons/luthers-world.png",
  "summary": "It teaches the catechism (the basics of the Christian faith) in everyday words, with puzzles and stamps to collect.",
  "problem": "The catechism can feel like a long list to memorize, especially for kids.",
  "fix": "It breaks the catechism into short lessons in everyday words, with puzzles along the way.",
  "who": "Kids and families learning the basics of the Christian faith.",
  "part": "",
  "featured": false
 },
 {
  "slug": "digital-lutheran-church",
  "shots": [{"src": "/shots/digital-lutheran-church.jpg", "alt": "Digital Lutheran Church home page: this hour's prayer and this Sunday's Gospel"}, {"src": "/shots/digital-lutheran-church-pray.jpg", "alt": "Daily prayer: Matins, Vespers, Compline and Four Minutes"}, {"src": "/shots/digital-lutheran-church-learn.jpg", "alt": "Learn: plain answers about the faith"}],

  "question": "I can't get to church today. Where can I pray?",
  "need": "faith",
  "seo": "Daily prayer online",
  "short": "Pray a short daily prayer and read the day's readings on any phone.",
  "name": "Digital Lutheran Church",
  "domain": "digitallutheranchurch.com",
  "shelf": "faith",
  "icon": "/icons/digital-lutheran-church.png",
  "summary": "It offers a short daily prayer with the day's readings, plus an open library.",
  "problem": "Not everyone can get to a church on any given day.",
  "fix": "The daily prayer and readings open on any phone.",
  "who": "Anyone who wants a short daily prayer, wherever they are.",
  "part": "",
  "featured": false
 },
 {
  "slug": "mama-shepherd",
  "shots": [{"src": "/shots/mama-shepherd.jpg", "alt": "Mama Shepherd home page: Good morning, mama. Free, plain help for mothers, sorted by your baby's age"}, {"src": "/shots/mama-shepherd-school.jpg", "alt": "The school years"}],

  "question": "It's 3 a.m. and I have a question about my baby.",
  "need": "community",
  "seo": "Plain answers for moms",
  "short": "Moms get plain answers from pregnancy through the school years.",
  "name": "Mama Shepherd",
  "domain": "mamashepherd.com",
  "shelf": "family",
  "icon": "/icons/mama-shepherd.svg",
  "summary": "It gives mothers plain answers from pregnancy through the school years.",
  "problem": "Moms get mixed advice, often at 3 a.m.",
  "fix": "It answers one topic at a time, on pages that are easy to read with one hand.",
  "who": "Mothers, from pregnancy through the school years.",
  "part": "",
  "featured": false
 },
 {
  "slug": "shepherd-flagstaff",
  "shots": [{"src": "/shots/shepherd-flagstaff.jpg", "alt": "Shepherd Flagstaff home page: pick one need and get a real place, its hours and a number to call"}, {"src": "/shots/shepherd-flagstaff-food.jpg", "alt": "Food: pantries and meals in Flagstaff, with hours"}],

  "question": "Where can I get help near Flagstaff?",
  "need": "community",
  "seo": "Help in Flagstaff",
  "short": "Find food, shelter, money and health help around Flagstaff in one list.",
  "name": "Shepherd Flagstaff",
  "domain": "shepherdflagstaff.com",
  "shelf": "family",
  "icon": "/icons/shepherd-flagstaff.png",
  "summary": "It lists food, shelter, money help and health care around Flagstaff, Arizona.",
  "problem": "Local help was spread across dozens of offices and pages.",
  "fix": "It puts every kind of help nearby into one plain list.",
  "who": "People in and around Flagstaff, Arizona, who need help with food, shelter, money or health care.",
  "part": "",
  "featured": false
 },
 {
  "slug": "free-constitution",
  "shots": [{"src": "/shots/free-constitution.jpg", "alt": "Free Constitution home page: know your rights, the Constitution in plain English"}, {"src": "/shots/free-constitution-amendments.jpg", "alt": "The First Amendment in one line, then in plain English"}],

  "question": "What does the Constitution actually say?",
  "need": "learning",
  "seo": "Founding documents",
  "short": "Read the founding documents in full, and search them in seconds.",
  "name": "Free Constitution",
  "domain": "freeconstitution.org",
  "shelf": "learn",
  "icon": "/icons/free-constitution.svg",
  "summary": "It has the founding documents in full, searchable, in the order they were written.",
  "problem": "The founding documents are easy to quote and hard to read in full.",
  "fix": "It shows the complete texts, searchable, in the order they were written.",
  "who": "Students, teachers and anyone who wants to read the founding documents for themselves.",
  "part": "",
  "featured": false
 },
 {
  "slug": "sherwood-digital",
  "shots": [{"src": "/shots/sherwood-digital.jpg", "alt": "Sherwood Digital home page: What your neighbors are offering, with a search box and a painted Flagstaff main street"}, {"src": "/shots/sherwood-digital-browse.jpg", "alt": "Browse everything: categories on the left and local listings with pictures on the right"}, {"src": "/shots/sherwood-digital-reviews.jpg", "alt": "Sherwood Reviews: Collect reviews for anything you make or do, with five stars hanging from a string"}, {"src": "/shots/sherwood-digital-phone.jpg", "alt": "Sherwood Digital on a phone: the home page, Sherwood Reviews and the listings"}],

  "question": "Where do I find what my neighbors make and offer?",
  "need": "learning",
  "seo": "Free local directory for Flagstaff",
  "short": "Sherwood Digital is a free local directory for Flagstaff, where neighbors list what they make, grow and offer.",
  "name": "Sherwood Digital",
  "domain": "sherwooddigital.org",
  "shelf": "learn",
  "icon": "/icons/sherwood-digital.png",
  "summary": "The tech corner of Digital Lutheran Church. A free directory of local makers, services and events, with a weekly Board and a free tool for collecting reviews.",
  "problem": "Big directories sell attention to whoever pays, so small local makers get buried under ads and sponsored spots.",
  "fix": "One free directory where nobody can pay for placement. Neighbors list for free, post to the Board and collect reviews with one link.",
  "who": "Makers, small businesses and congregations in Flagstaff, and anyone looking for something local.",
  "part": "",
  "featured": false
 }
];
export const DATA_TOPICS = [
 {
  "slug": "how-big-we-think-groups-are",
  "shelf": "What people get wrong",
  "title": "How big we think groups are",
  "icon": "eye",
  "lead": "People guess that small groups are much bigger than they are, and that big groups are smaller.",
  "big": "1 in 100",
  "caption": "U.S. adults are Muslim. Most people guess 27.",
  "value": 1,
  "guess": 27,
  "bullets": [
   "The typical guess is that 27 in 100 U.S. adults are Muslim. The real number is about 1.",
   "People guessed too high for every small group in the survey, even left-handed people.",
   "The biggest groups, like Christians, were guessed too low."
  ],
  "chartTitle": "What people guessed, next to the real number",
  "chartNote": "The smaller the group, the further the guess runs high. Because left-handed people were guessed too high too, the pattern is about how people estimate, not how they feel about one group.",
  "pairs": [
   [
    "Black Americans",
    41,
    12
   ],
   [
    "Jewish Americans",
    30,
    2
   ],
   [
    "Muslim Americans",
    27,
    1
   ],
   [
    "Native Americans",
    27,
    1
   ],
   [
    "Asian Americans",
    29,
    6
   ],
   [
    "Left-handed adults",
    34,
    11
   ],
   [
    "Married adults",
    55,
    51
   ],
   [
    "Parents",
    58,
    57
   ],
   [
    "Christians",
    58,
    70
   ],
   [
    "High school graduates",
    65,
    89
   ]
  ],
  "source": "YouGov for U.S. News, January 14\u201320, 2022",
  "method": "Two online samples of 1,000 U.S. adult citizens each. Guesses are medians (the middle answer). The real figures are the reference numbers YouGov published with the survey. Left-handed adults are 10 to 12 in 100; the chart shows 11."
 },
 {
  "slug": "immigrants",
  "shelf": "Heritage",
  "title": "Immigrants in the U.S.",
  "icon": "globe",
  "lead": "People living in the U.S. who were born in another country. More than half are U.S. citizens.",
  "big": "14 in 100",
  "caption": "U.S. residents (all ages) were born in another country.",
  "value": 14,
  "bullets": [
   "About 14 in 100 U.S. residents were born in another country. That's about 47.8 million people.",
   "That's about the same share as in 1890 and 1910.",
   "More than half of immigrants are U.S. citizens."
  ],
  "chartTitle": "Immigrants are a bigger share of some states than others",
  "chartNote": "More than half of all immigrants live in California, Texas, Florida and New York.",
  "bars": [
   [
    "California",
    27
   ],
   [
    "New Jersey",
    24
   ],
   [
    "New York",
    23
   ],
   [
    "Florida",
    22
   ],
   [
    "Nevada",
    19
   ],
   [
    "U.S. overall",
    14
   ],
   [
    "Arizona",
    13
   ]
  ],
  "source": "U.S. Census Bureau, American Community Survey, 2023",
  "method": "American Community Survey 1-year estimate. Exact share: 14.3%. \"Born in another country\" includes citizens, green-card holders, people on visas and people without legal status."
 },
 {
  "slug": "christians",
  "shelf": "Faith",
  "title": "Christians",
  "icon": "church",
  "lead": "Catholic, evangelical, mainline and more. Still most of the country.",
  "big": "62 in 100",
  "caption": "U.S. adults are Christian.",
  "value": 62,
  "bullets": [
   "About 62 in 100 U.S. adults are Christian.",
   "That's down from 78 in 100 in 2007, but it has held steady since about 2019.",
   "Younger adults are less likely to be Christian: about 46 in 100 adults aged 18 to 24, compared with 80 in 100 aged 74 and older."
  ],
  "chartTitle": "Evangelicals and Catholics are the two largest groups",
  "chartNote": "Mainline Protestant churches have seen the biggest drop since 2007.",
  "bars": [
   [
    "Evangelical Protestant",
    23
   ],
   [
    "Catholic",
    19
   ],
   [
    "Mainline Protestant",
    11
   ],
   [
    "Historically Black Protestant",
    5
   ],
   [
    "Latter-day Saint",
    2
   ],
   [
    "Other Christian",
    2
   ]
  ],
  "source": "Pew Research Center, Religious Landscape Study, 2023\u201324",
  "method": "Survey of 36,908 U.S. adults, July 17, 2023 to March 4, 2024, online, by mail and by phone. Margin of error for the full sample: plus or minus 0.8 points."
 },
 {
  "slug": "no-religion",
  "shelf": "Faith",
  "title": "No religion",
  "icon": "circle",
  "lead": "Americans who don't belong to any religion. Most say \"nothing in particular.\"",
  "big": "29 in 100",
  "caption": "U.S. adults have no religion.",
  "value": 29,
  "bullets": [
   "About 29 in 100 U.S. adults have no religion.",
   "That's up from 16 in 100 in 2007.",
   "Younger adults are far more likely to have no religion: 43 in 100 aged 18 to 24, compared with 13 in 100 aged 74 and older."
  ],
  "chartTitle": "Most people with no religion aren't atheists",
  "chartNote": "These are rounded, so they add up to 30, not 29.",
  "bars": [
   [
    "Nothing in particular",
    19
   ],
   [
    "Agnostic",
    6
   ],
   [
    "Atheist",
    5
   ]
  ],
  "source": "Pew Research Center, Religious Landscape Study, 2023\u201324",
  "method": "Survey of 36,908 U.S. adults, July 17, 2023 to March 4, 2024, online, by mail and by phone. Margin of error for the full sample: plus or minus 0.8 points."
 }
];
export const PARTS = [
 {
  "n": 1,
  "id": "ground",
  "name": "Reading the ground",
  "years": "2011\u20132016",
  "from": 2011,
  "to": 2014,
  "color": "--era1",
  "idea": "A few samples stand in for ground you never see. Learn how far to trust them.",
  "rows": [
   {
    "date": "2011\u20132016",
    "title": "Engineer on drill sites",
    "line": "I logged soil, rock and water as it came out of the ground.",
    "story": "On a drill site, the ground comes up a few feet at a time: clay, then sand, then rock, then water. I wrote down every layer. Builders used those notes to decide how deep and how strong a foundation needed to be.",
    "note": "I worked on hundreds of these site checks for AESCO.",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "2011\u20132016",
    "title": "Engineer in the office",
    "line": "I wrote the plans that catch problems before concrete is poured.",
    "story": "Back in the office, I wrote quality plans for foundations, ground leveling, concrete and paving. A good plan says what to check, when to check it, and what to do if something looks wrong.",
    "note": "Some early plans missed things. Fixing them taught me more than getting them right the first time.",
    "mark": false,
    "link": "",
    "label": ""
   }
  ]
 },
 {
  "n": 2,
  "id": "build",
  "name": "Building a business",
  "years": "2014\u20132025",
  "from": 2014,
  "to": 2019,
  "color": "--era2",
  "idea": "You can't write good steps for a job you've never done.",
  "rows": [
   {
    "date": "2014\u20132025",
    "title": "Started my own agency",
    "line": "I did every job myself before hiring anyone.",
    "story": "I started a marketing agency for physicians in Orange County, California. I did each job myself first: branding, ads and data reports. Once a job worked, I wrote down the steps so the next person could follow them.",
    "note": "Over eleven years, those written steps helped the agency consult for more than 100 clients.",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "2014\u20132018",
    "title": "WASH Marketing Consultant, UNICEF",
    "line": "I worked on UNICEF's global marketing campaigns.",
    "story": "As WASH Marketing Consultant, I worked on UNICEF's global marketing campaigns for World Water Week, climate change and WASH. WASH stands for water, sanitation and hygiene.",
    "note": "In 2016, Emily Bamford, a Water and Climate Specialist at UNICEF, wrote: \u201c[He's] extremely talented when it comes to innovation and problem solving, particularly in regards to our communication and advocacy efforts.\u201d",
    "mark": false,
    "link": "",
    "label": ""
   }
  ]
 },
 {
  "n": 3,
  "id": "flow",
  "name": "Fixing how work flows",
  "years": "2016\u20132024",
  "from": 2019,
  "to": 2024,
  "color": "--era3",
  "idea": "Measure what happens between teams, not only inside them.",
  "rows": [
   {
    "date": "2016\u20132019",
    "title": "Process Improvement Director, CIK Power Telecom",
    "line": "I found where work slipped between teams.",
    "story": "Each team at the phone company did its part, but jobs still stalled when they passed from one team to the next. I mapped those handoffs and fixed the slow spots.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   },
   {
    "date": "2019\u20132022",
    "title": "Web developer and marketing consultant",
    "line": "I built and fixed online stores, and found where orders got stuck.",
    "story": "As a web developer and marketing consultant for online stores, I built and repaired their sites. Online stores lose sales in small, hidden places: a slow step, a missed email, a confusing page. I tracked orders from start to finish to find those spots.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   },
   {
    "date": "2021",
    "title": "Data science training",
    "line": "I earned the IBM Data Science certificate.",
    "story": "The training gave me a step-by-step method for something I already did: take a process apart, find where it breaks, and build a tool that holds it together.",
    "note": "",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "2022\u20132024",
    "title": "Integrator (Head of Operations), Pediatrics Board Review",
    "line": "I ran operations for a medical exam prep company.",
    "story": "At a company that helps doctors prepare for their pediatrics board exam, I improved the steps behind the scenes so work moved smoothly from team to team.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   }
  ]
 },
 {
  "n": 4,
  "id": "neighbors",
  "name": "Building products",
  "years": "2024\u2013now",
  "from": 2024,
  "to": 2027,
  "color": "--era4",
  "idea": "Build it well. Then share the same craft with the people who need it most.",
  "rows": [
   {
    "date": "2024\u2013now",
    "title": "Product designer and developer",
    "line": "I design and build web apps, AI tools and websites end to end.",
    "story": "I went back to hands-on building. I take products from idea to launch: churpie, a group video card that edits itself into one reel, and NeighborTable, a giving board that tracks PayPal and Ko-fi gifts without ever holding the money. I also build AI workflows with checks and a human review step, run accessibility audits, and repair live sites for clients.",
    "mark": true,
    "link": "/work/",
    "label": "See the work"
   },
   {
    "date": "2024\u20132026",
    "title": "Working paper on nursing home staffing",
    "line": "10.8 million days of federal staffing data, and what the averages hide.",
    "story": "I analyzed 10.8 million facility-days of CMS payroll data from 15,829 nursing homes. Staffing drops 18% from Wednesday to Sunday, and 43% of facilities that meet the federal standard on average fall below it every weekend. The code and processed data are public so anyone can check the work.",
    "note": "Working Paper No. 01, October 2024. Python and pandas.",
    "mark": false,
    "link": "",
    "label": ""
   },
   {
    "date": "2025\u2013now",
    "title": "Free websites for neighbors",
    "line": "Each one answers a question a neighbor asked.",
    "story": "Each website started with a question a neighbor asked: a mom awake at 3 a.m., a parent wondering about their child, a family looking for help nearby. I build the answer, then offer it free.",
    "note": "",
    "mark": false,
    "link": "/work/",
    "label": "See the websites"
   },
   {
    "date": "Now",
    "title": "Free help for congregations",
    "line": "I offer the same skills for free to congregations and community groups that can't afford them.",
    "story": "Over eleven years, the agency served more than 100 clients. In 2025 I handed it to its team, and I'm no longer involved in it or the sites it manages. I carried the skills into something new: Sherwood Digital at sherwooddigital.org, the free tech corner of Digital Lutheran Church. It builds, designs and publishes for congregations and community groups that have something worth sharing and no budget for a website, a book, a podcast or a course. It is meant for them on purpose. A small team can serve its own neighbors well, but it can't serve the whole internet.",
    "note": "",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "Now",
    "title": "Neighbor Radio",
    "line": "It gives plain, sourced answers about the people next door.",
    "story": "Neighbor Radio answers questions about the faiths, cultures and holidays of the people next door, in plain words and recorded conversations. Every answer names its sources, so anyone can check the numbers in it.",
    "note": "",
    "mark": false,
    "link": "/work/neighbor-radio/",
    "label": "Read the case study"
   }
  ]
 }
];
export const IDEAS = [
 {
  "from": "From the drill site",
  "title": "A small sample speaks for a big place",
  "text": "An engineer pulls up one thin tube of soil and uses it to judge a whole hillside. A news number works the same way. A small count speaks for millions of people.",
  "takeaway": "Before you trust a number, ask who got counted and who got missed.",
  "svg": "<svg viewBox=\"0 0 400 170\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\">\n      <path d=\"M0 52 Q100 30 200 46 T400 40 V170 H0z\" fill=\"var(--p1)\"/><path d=\"M0 86 Q120 70 220 84 T400 78 V170 H0z\" fill=\"var(--p2)\"/><path d=\"M0 118 Q140 104 240 116 T400 112 V170 H0z\" fill=\"var(--p3)\"/><path d=\"M0 146 Q150 136 260 146 T400 142 V170 H0z\" fill=\"var(--p4)\"/>\n      <rect x=\"186\" y=\"10\" width=\"28\" height=\"150\" rx=\"6\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/>\n      <g transform=\"translate(300 18)\"><rect width=\"26\" height=\"132\" rx=\"5\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"3\" y=\"3\" width=\"20\" height=\"30\" fill=\"var(--p1)\"/><rect x=\"3\" y=\"33\" width=\"20\" height=\"34\" fill=\"var(--p2)\"/><rect x=\"3\" y=\"67\" width=\"20\" height=\"32\" fill=\"var(--p3)\"/><rect x=\"3\" y=\"99\" width=\"20\" height=\"30\" fill=\"var(--p4)\"/></g>\n      <path d=\"M220 60 C250 40 270 40 292 52\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\" marker-end=\"url(#ah)\"/>\n      <defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink)\"/></marker></defs>\n      <text x=\"20\" y=\"26\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"var(--ink)\">The whole hill</text>\n      <text x=\"398\" y=\"15\" text-anchor=\"end\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"var(--ink)\">One sample</text></svg>"
 },
 {
  "from": "From the phone company",
  "title": "Most mistakes happen in the handoff",
  "text": "At a phone company, every team did its job, yet work still went missing. The problem was never inside a team. It was in the space where one team passed work to the next.",
  "takeaway": "To fix a slow process, watch the handoffs, not the people.",
  "svg": "<svg viewBox=\"0 0 400 170\" aria-hidden=\"true\">\n      <rect x=\"30\" y=\"50\" width=\"130\" height=\"74\" rx=\"14\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"240\" y=\"50\" width=\"130\" height=\"74\" rx=\"14\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/>\n      <text x=\"95\" y=\"93\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"var(--ink)\">Team A</text><text x=\"305\" y=\"93\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"var(--ink)\">Team B</text>\n      <path d=\"M164 74 H232\" stroke=\"var(--ink)\" stroke-width=\"2\" marker-end=\"url(#ah2)\"/>\n      <defs><marker id=\"ah2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink)\"/></marker></defs>\n      <rect x=\"186\" y=\"96\" width=\"22\" height=\"16\" rx=\"3\" fill=\"var(--hi)\" transform=\"rotate(18 197 104)\"/><path d=\"M197 120 v18\" stroke=\"var(--hi)\" stroke-width=\"2\" stroke-dasharray=\"3 4\"/>\n      <text x=\"200\" y=\"158\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"var(--ink)\">Work gets lost here</text></svg>"
 },
 {
  "from": "From my first company",
  "title": "Do the job before you teach it",
  "text": "I never hired someone for a job I hadn't done myself. I did it, wrote the steps down, then handed them off. Over eleven years, that habit helped the agency consult for more than 100 clients.",
  "takeaway": "Good instructions come from doing the work, not guessing at it.",
  "svg": "<svg viewBox=\"0 0 400 170\" aria-hidden=\"true\">\n      <rect x=\"110\" y=\"22\" width=\"190\" height=\"128\" rx=\"12\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/>\n      <g font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"16.5\" font-weight=\"700\" fill=\"var(--ink)\"><text x=\"156\" y=\"62\">Do the job</text><text x=\"156\" y=\"96\">Write the steps</text><text x=\"156\" y=\"130\">Teach someone</text></g>\n      <g fill=\"none\" stroke=\"var(--cobalt)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M128 56l6 6 12-13\"/><path d=\"M128 90l6 6 12-13\"/><path d=\"M128 124l6 6 12-13\"/></g>\n      </svg>"
 },
 {
  "from": "From where I am now",
  "title": "Help you need right now shouldn't come with a bill",
  "text": "Somewhere along the way, nearly everything online became a subscription, even the sites people reach for in a hard moment: a prayer, a parenting answer, help after a diagnosis. Those are the moments when nobody should need a credit card or good credit to get in.",
  "takeaway": "If someone needs help today, they should be able to get it today, for free.",
  "svg": "<svg viewBox=\"0 0 400 170\" aria-hidden=\"true\">\n      <g fill=\"var(--hi)\" stroke=\"var(--ink)\" stroke-width=\"2\"><ellipse cx=\"80\" cy=\"128\" rx=\"34\" ry=\"9\"/><ellipse cx=\"80\" cy=\"114\" rx=\"34\" ry=\"9\"/><ellipse cx=\"80\" cy=\"100\" rx=\"34\" ry=\"9\"/><ellipse cx=\"80\" cy=\"86\" rx=\"34\" ry=\"9\"/></g>\n      <text x=\"80\" y=\"160\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink-2)\">Earlier work</text>\n      <path d=\"M134 100 H246\" stroke=\"var(--ink)\" stroke-width=\"2\" marker-end=\"url(#ah3)\"/>\n      <defs><marker id=\"ah3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink)\"/></marker></defs>\n      <text x=\"190\" y=\"90\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink-2)\">already paid</text>\n      <path d=\"M268 84 L320 44 L372 84 V140 H268z\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"306\" y=\"100\" width=\"28\" height=\"40\" rx=\"3\" fill=\"var(--p4)\" stroke=\"var(--ink)\" stroke-width=\"2\"/>\n      <text x=\"320\" y=\"160\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink-2)\">Open to neighbors</text></svg>"
 }
];
export const FAQ = [
 {
  "q": "Who is David Zatara?",
  "a": "David is a product designer and developer in Flagstaff, Arizona. He started as an engineer in Southern California and spent fifteen years in engineering, data and business, including eleven years running a marketing agency that built websites for physicians across Southern California."
 },
 {
  "q": "What does he build?",
  "a": "Web apps, AI tools and websites, from idea to launch, plus accessibility audits and speed fixes for sites that are already live. He also builds free websites with the Hope for Americans volunteers, including Neighbor Radio and MOEx."
 },
 {
  "q": "Is he still part of the agency?",
  "a": "No. David ran the agency from 2014 to 2025, then handed it to its team to focus on product development. He is no longer involved in the agency or the websites it manages. Today he gives the same skills away through Sherwood Digital at sherwooddigital.org, the free tech corner of Digital Lutheran Church."
 },
 {
  "q": "Why are some of his websites free?",
  "a": "Because some help shouldn't come with a bill. He builds free websites for the moments when people need help most: scripture and prayer, family and mental health, local help, and the founding documents. They carry no ads, no trackers and no sign-ups, because they aren't businesses."
 },
 {
  "q": "Where do the facts on Neighbor Radio come from?",
  "a": "They come from public sources such as the U.S. Census Bureau, Pew Research Center and the founding documents, and from the communities themselves. Every answer lists its sources at the bottom."
 },
 {
  "q": "How do I reach him?",
  "a": "Use the Start a project page, email hello@davidzatara.com, or hire him on Upwork. He works on Mountain Time (Arizona) and answers every message himself. If you found him on Upwork, please hire him there."
 }
];
export const ICONS: Record<string, string> = {"down": "<path d=\"M12 4v11M7 11l5 5 5-5M5 20h14\"/>", "arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "out": "<path d=\"M7 17L17 7M9 7h8v8\"/>", "book": "<path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"/><path d=\"M4 19V5M9 7h6\"/>", "puzzle": "<path d=\"M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z\"/>", "route": "<circle cx=\"6\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/><path d=\"M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7\"/>", "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "church": "<path d=\"M12 2v4M10 4h4M6 21V11l6-4 6 4v10M10 21v-5h4v5\"/>", "heart": "<path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"/>", "radio": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 8l10-5\"/><circle cx=\"15\" cy=\"14\" r=\"2.5\"/><path d=\"M6 13h4M6 16h4\"/>", "pin": "<path d=\"M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>", "home": "<path d=\"M3 11l9-7 9 7v9H3z\"/><path d=\"M9 20v-6h6v6\"/>", "brief": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18\"/>", "hat": "<path d=\"M4 17h16M6 17v-3a6 6 0 0 1 12 0v3M10 8.5V6h4v2.5\"/><path d=\"M3 17v2h18v-2\"/>", "layers": "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/><path d=\"M3 17.5l9 4.5 9-4.5\" opacity=\".6\"/>", "check": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12l3 3 5-6\"/>", "alert": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v6M12 16.5v.5\"/>", "bulb": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18\"/>", "eye": "<path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "star": "<path d=\"M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.5l1.1-6L3.4 9.3l6-.8z\"/>", "circle": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12h8\"/>"};
/* Lucide icons (lucide.dev, ISC license) used by the automation demo. Same 24px grid and round strokes as the icons above. */
Object.assign(ICONS, {"lu-card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/>", "lu-link": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/><path d=\"m9 15 6-6\"/>", "lu-tags": "<path d=\"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z\"/><path d=\"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193\"/><circle cx=\"10.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/>", "lu-book": "<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z\"/>", "lu-calclock": "<path d=\"M16 2v3\"/><path d=\"M17 15.5v1.7l1 .625\"/><path d=\"M21 8.936V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h3.935\"/><path d=\"M3 9h9.873\"/><path d=\"M8 2v3\"/><circle cx=\"17\" cy=\"17\" r=\"5\"/>", "lu-clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "lu-bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>", "lu-wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>", "lu-message": "<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\"/>", "lu-listchecks": "<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>", "lu-signature": "<path d=\"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z\"/><path d=\"M14.487 7.858A1 1 0 0 1 14 7V2\"/><path d=\"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516\"/><path d=\"M8 18h1\"/>", "lu-folderplus": "<path d=\"M12 10v6\"/><path d=\"M9 13h6\"/><path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>", "lu-mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>", "lu-usercheck": "<path d=\"m16 11 2 2 4-4\"/><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>"});

export const GROUPS = [
 {
  "id": "community",
  "title": "Family and community",
  "sub": "For parents, and for neighbors who need help nearby",
  "icon": "heart"
 },
 {
  "id": "learning",
  "title": "Learning and publishing",
  "sub": "For reading the founding documents and sharing what you know",
  "icon": "book"
 },
 {
  "id": "faith",
  "title": "Faith",
  "sub": "For neighbors who want to read, pray and pass faith on to their kids",
  "icon": "church"
 }
];
export const LESSONS = [
 {
  "years": "2011\u20132016",
  "era": "Under the ground",
  "idea": 0,
  "part": "ground"
 },
 {
  "years": "2014\u20132025",
  "era": "My own agency",
  "idea": 2,
  "part": "build"
 },
 {
  "years": "2016\u20132024",
  "era": "Operations work",
  "idea": 1,
  "part": "flow"
 }
];
export const SOON = [
 [
  "Native Americans",
  "About 3 in 100",
  "U.S. Census Bureau, 2020 Census"
 ],
 [
  "Jewish Americans",
  "About 2 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Latter-day Saints",
  "About 2 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Muslim Americans",
  "About 1 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Hindu Americans",
  "About 1 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Buddhist Americans",
  "About 1 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Sikh Americans",
  "Too few to measure well",
  "Pew Research Center, 2012"
 ]
];
export const CHECKS = [
 [
  "Who counted?",
  "A census, a survey, or police records?"
 ],
 [
  "Out of how many?",
  "\"Up 40%\" means little until you know the starting number."
 ],
 [
  "Compared to what?",
  "One group's number only means something next to everyone else's, measured the same way."
 ],
 [
  "What's left out?",
  "Every count misses someone. Ask who."
 ]
];

/* Brand story for featured projects: what moment each one is for, and what a visitor walks away with.
   Cards and case studies lead with these instead of content counts. */
export type Moment = [icon: string, moment: string, gets: string];
export type Story = {
  note?: string;
  hood?: string[];
  hook: string; promise: string; moments: Moment[]; momentsTitle: string;
  insight?: string; problem?: string; built?: string[]; result?: string;
  decisions?: [choice: string, why: string, tradeoff: string][]; // design decisions shown on the case study
  reviews?: { quote: string; who: string }[]; // client reviews shown on the case study, word for word
  video?: { src: string; poster: string; title: string; text: string }; // a short muted loop of the product working
  art?: { moments?: string; built?: string; size?: [number, number] }; // painted objects (WALK/v3 sprite ids) shown beside these sections
  dial?: [string, string][];
  answer?: { q: string; steps: [string, string, string][]; checked: string };
  proof?: { title: string; rows: [string, number][]; note: string; source: string; url: string };
};
export const STORY: Record<string, Story> = {
 "integrator": {
  art: { moments: "p-clock", size: [640, 395] },
  hook: "Run the back office on schedules, not memory.",
  promise: "For 18 months I was the Integrator for a growing medical e-commerce company. Budgeting, payroll, accounting and team communication were all done by hand, so I connected the tools, automated the routine work and wrote down how each team gets things done.",
  momentsTitle: "What runs on its own now",
  moments: [["brief", "Team check-ins", "Slack automations run the regular check-ins and updates."], ["chart", "Payday", "Hours tracked in Everhour feed payroll in Gusto."], ["book", "Month end", "Transaction history feeds the profit and loss report automatically."], ["check", "Someone new joins", "Written SOPs show the marketing and technical teams how work gets done."]],
  problem: "The business was growing, but budgeting, payroll, accounting and team communication still ran by hand.",
  insight: "Most of the work wasn't hard, just repeated. Anything that happens on a schedule can run on a schedule.",
  built: ["Slack automations for team communication and regular check-ins.", "Payroll moved to Everhour for time tracking and Gusto for pay, so hours flow into payroll.", "Automations that turn transaction history into profit and loss reports.", "Written SOPs for the marketing and technical teams."],
  decisions: [["Upgrade the tools before automating.", "Moving time tracking to Everhour and payroll to Gusto put the work on tools that connect to each other.", "The team had to switch tools first, in exchange for payroll without retyping hours."], ["Write the process down.", "SOPs for the marketing and technical teams record how the work is done, not just what gets automated.", "More time up front, so the automations follow steps the team already uses."]],
  reviews: [{"quote": "[He] has truly exceeded expectations as an integrator for our medical e-commerce company.", "who": "Medical e-commerce company, 18-month contract on Upwork"}, {"quote": "Thanks so much for the support. Great skills in many areas of business and managements. A true pleasure to work with. Will definitely work with you again!", "who": "Same company, earlier Integrator contract on Upwork"}],
  result: "Routine back-office work runs on a schedule instead of by hand, and each team has written steps to follow.",
 },
 "mama-lamas-kitchen": {
  art: { moments: "p-fudge", size: [640, 555] },
  hook: "Your fudge, made your way.",
  promise: "Mama Lama's Kitchen lets neighbors design a pan of homemade fudge or order a favorite, pay to reserve it, and pick it up fresh in Flagstaff.",
  momentsTitle: "Made for these moments",
  moments: [["heart", "A holiday platter for the neighbors", "Several pans, each its own flavor, and each extra pan costs less."], ["star", "A gift for someone who loves sweets", "Mark it as a gift, write the tag, and split the order into boxes."], ["check", "Someone has a food allergy", "Filter the menu by allergen and read the full label before paying."], ["home", "You found a pan you love", "Share the recipe card so friends can order it or make it their own."]],
  problem: "Custom orders for homemade food usually mean a long string of texts about flavors, sizes, allergies and pickup, with no simple way to hold a pan or take payment.",
  insight: "People enjoy designing their own treat. If the page shows exactly what they're getting, label included, the questions mostly answer themselves.",
  decisions: [["Paying reserves the pan.", "Payment holds the pan and covers the ingredients, so Mama Lama never buys supplies for an order that doesn't show up.", "Customers pay before pickup, so the page spells out clearly when changes and cancellations are still allowed."], ["Design your own, or start from a favorite.", "Some people want to build a pan from scratch; others want a proven recipe. \"Make it my way\" opens any menu recipe in the designer.", "Two ways in means more to explain, so the page opens with a short four-step overview."], ["The food label comes before payment.", "Cottage food rules require labels, and allergies matter. Showing each pan's label in the cart lets people check before they pay.", "Longer checkout screens, which is worth it when allergies are at stake."], ["Recipes are shareable.", "A recipe card link opens the exact pan, so a favorite can spread from one neighbor to the next.", "Shared pans still go through the same checkout, so no order skips the label or the pickup details."]],
  built: ["Design a pan in five steps: the cut, the fudge, up to two mix-ins, up to three toppings and a name, with a live preview as you build.", "Order from Mama Lama's menu, filtered by allergen, or open any recipe in the designer with \"Make it my way.\"", "Order for events with several pans, each its own flavor, and gifts with a tag, split into separate boxes.", "Pay to reserve each pan, see every food label in the cart, and arrange pickup by text once she confirms."],
  hood: ["The whole shop is one HTML page with plain JavaScript and no framework, so it loads fast and there is nothing to break between updates.", "Your pan design and cart are saved in your own browser, so a half-built order is still there when you come back.", "It has its own brand, colors and fonts, and is published by Cloudflare Pages.", "Ordering opens once her Arizona cottage food registration and online payments are set up. Until then, nothing is sent or charged."],
  result: "Neighbors design exactly the pan they want, check the label, reserve it in one go and know when to pick it up, without a string of texts.",
 },
 "amallana": {
  art: { moments: "p-pitcher", size: [606, 640] },
  hook: "One home for the healer, the author and the dreamer.",
  promise: "amallana.com tells Amal Lana's story and gives everyone who finds her a clear next step: book a session, read the book, share a photo or invite her.",
  momentsTitle: "Made for the people who find her",
  moments: [
   ["heart", "Someone wants time in warm water", "Sessions link straight to her booking site."],
   ["book", "A reader finishes her book", "They meet the author and the rest of her work."],
   ["home", "A friend wants to help her dream", "Waves of Hope tells the story and three ways to help."],
   ["star", "A host wants her to speak", "One invite form for readings, talks and sessions."]
  ],
  problem: "Her book had its own site, but Amal Lana herself had no home on the web. Her sessions, her community and her dream were scattered or missing.",
  insight: "Readers, swimmers and hosts all want the same thing first: to know the person. Give her a site about her, and let the book keep its own.",
  built: [
   "amallana.com is the person and the book keeps its own site, and each links to the other.",
   "Her story, her sessions, her dream and her community each have their own page, with a gentle path from one to the next.",
   "Drops of Hope is a photo wall where people who love the water share nature photographs, with an upload form and permission built in.",
   "One invite form covers readings, conversations and time in warm water, and lands in her inbox."
  ],
  hood: ["Plain HTML, CSS and a little JavaScript, with no build step to break. Cloudflare Pages publishes every push from GitHub Desktop.", "One small Python script writes the menu and footer into every page, so a change happens in one place.", "One settings file holds her email, links, photo wall and shop items. Add a product and Shop appears in the menu on its own.", "Forms go straight to her inbox, and a short privacy page says exactly what is collected."],
  result: "Amal Lana has one home on the web that looks and sounds like her."
 },
 "churpie": {
  art: { moments: "p-churpie", size: [640, 616] },
  video: { src: "/media/churpie-reel.mp4", poster: "/media/churpie-reel-poster.jpg", title: "A finished reel", text: "This is what the recipient gets: every clip framed, leveled and labeled with a name, stitched into one reel. The host didn't edit a thing. (Demo clips, shown without sound.)" },
  hook: "One link. Everyone records. The group video card edits itself.",
  promise: "churpie is a group video card: friends open one link on any phone, record 15 seconds, and get back one finished reel to send.",
  momentsTitle: "Made for these moments",
  moments: [
   ["star", "A birthday is coming up", "Gather everyone who loves them into one reel."],
   ["brief", "A coworker is leaving", "A team send-off that plays like a short film."],
   ["heart", "Someone is sick or grieving", "Get-well and memorial cards with a gentler design."],
   ["home", "Someone moved away", "Friends from every city in one video."]
  ],
  problem: "Group video gifts sound simple, but someone ends up chasing people for clips, collecting files in five formats and editing them late at night.",
  insight: "I bet that guests would give 15 seconds if there was nothing to sign up for or download, and that the host should never have to do the editing.",
  decisions: [["Guests record 15 seconds, not two minutes.", "A short clip feels easy to say yes to, even for someone who doesn't like being on camera.", "Longer messages don't fit, so guests who want to say more can add a written note."], ["No sign-in for guests.", "I wanted guests to be able to record as soon as they opened the link, so nobody has to make a password to say happy birthday.", "Guests don't get accounts or reminders, so the host shares the link again if needed."], ["The video card edits itself.", "The host should never open a video editor. Framing, sound levels, names and titles are done automatically.", "Less creative control, so the host can still preview every clip and hide any of them before sending."], ["A gentler design for get-well and memorial cards.", "A birthday look feels wrong when someone is sick or grieving, so the colors, music and words soften.", "One more design to keep up, which is worth it for the moments that matter most."]],
  built: [
   "The host answers two questions and gets one link to share. Guests open it on any phone, record or upload, or just write, with no sign-in.",
   "The host previews every clip, hides anything, and taps send.",
   "A video service stitches the reel: blurred-fill framing with no black bars, leveled sound, music lowered under the voices, name stickers, a title card and an end card.",
   "The recipient opens an envelope, watches, and saves the reel to their phone. Everything is deleted 14 days later."
  ],
  hood: ["The whole app is one Cloudflare Worker that serves the pages, the API and a nightly cleanup, with a D1 database behind it.", "The video service is one Node file running FFmpeg in a container, so it can run anywhere.", "The pages are plain HTML and JavaScript with no build step, so they load fast on any phone.", "Raw clips are deleted once the reel is sent, and everything is gone 14 days after the reel is made. Hosting runs about $5 a month on Cloudflare."],
  result: "The host sends one heartfelt reel from everyone who loves them, without editing a single clip."
 },
 "neighbortable": {
  art: { moments: "p-table", size: [640, 626] },
  hook: "Real needs. No pleas. Gifts go straight to the neighbor.",
  promise: "NeighborTable is a board where neighbors and local charities post specific needs, and givers send money directly to them. The board never holds the money.",
  momentsTitle: "Made for these needs",
  moments: [
   ["home", "Winter coats for three kids", "A specific need with a goal and a progress bar."],
   ["heart", "A local charity's next delivery", "Charities get paid through their own PayPal or Ko-fi."],
   ["book", "A neighbor's small shop or book", "Work needs get their own section, backed by a vouch."],
   ["check", "Covered", "Every need closes itself after 30 days."]
  ],
  problem: "Giving online usually means trusting a platform with the money and paying its fees. Neighbors who need help do not want to write a plea, and givers want to know the need is real.",
  insight: "The board does not need to touch the money. It only needs to keep an honest scoreboard.",
  decisions: [["The board never holds the money.", "Gifts go straight to each recipient's own PayPal or Ko-fi, so there are no fees and no trust problem.", "The board can't refund gifts or take a cut, so it has to stay small and simple to run."], ["Needs, not pleas.", "Neighbors post a specific need and its amount, so nobody has to write a sad story to get help.", "Less emotional pull, so the progress bar and the trust rules do the persuading."], ["Trust is earned before a need goes public.", "A need starts shared by link and reaches the public board after a vouch, three different givers or a past covered need.", "New neighbors take a little longer to appear, and the board stays honest without a moderator."], ["Every need closes after 30 days.", "An old, half-funded need makes the whole board look stale.", "Neighbors repost a need that's still open, which also confirms it's still real."]],
  built: [
   "Gifts go to each recipient's own PayPal or Ko-fi. PayPal and Ko-fi report every gift automatically, so the progress bar stays accurate.",
   "A neighbor's need starts shared by link and reaches the public board after a vouch, three different givers, or a past covered need.",
   "Charities and neighbors each get their own section, and the team's own needs are clearly labeled.",
   "Every need closes itself after 30 days."
  ],
  hood: ["One Cloudflare Worker serves the pages and the API, with a D1 database.", "PayPal IPN and Ko-fi webhooks report gifts, and a need only goes live once its gifts can be tracked.", "Trust rules decide what reaches the public board, so the board stays honest without a moderator approving every post.", "It runs on the free plans of Cloudflare and Resend, and it never holds or takes a cut of any gift."],
  result: "Givers know their whole gift reaches the neighbor, and everyone can see the moment a need is covered."
 },
 "neighbor-radio": {
  art: { moments: "p-radio", size: [640, 425] },
  hood: ["Every answer, holiday, word and timeline lives in a plain text file. Each build checks every file against one schema, a single set of rules for what a page must contain.", "Editors can change any word through a simple form that saves to GitHub. The same schema check runs before anything saves, so a slip in the form can't break the site.", "Audio of any length uploads straight from the browser to Vercel Blob. Recordings play only when a listener presses play, and every voice belongs to a real person.", "The library holds 150 answered questions, 27 holidays, 70 words and 106 audio clips across 10 communities."],
  hook: "Know what to say to the people next door.",
  promise: "Neighbor Radio gives plain answers about the faiths, cultures and holidays of the people next door, so you know what to say, what to bring and how to show up.",
  momentsTitle: "Made for these moments",
  moments: [
   ["home", "Someone new moved in next door", "“Is it rude to ask ‘Where are you from?’”"],
   ["star", "Their holiday is coming up", "“What is Ramadan, and how do I wish a Muslim neighbor well?”"],
   ["church", "You're invited to a service", "Learn what to expect at a church, mosque, synagogue, gurdwara or powwow."],
   ["heart", "Someone just lost someone", "“What is shiva, and should I visit?”"]
  ],
  problem: "Most people want to be good neighbors. They just don't want to say the wrong thing. So they don't ask, and headlines and guesses fill the gap.",
  insight: "People don't need a course on world religions. They need the one right thing to say at the door.",
  built: [
   "Start from your situation. Pick the sentence that fits, like “My neighbor's holiday is coming up,” and get the few answers that matter right now.",
   "First-visit guides cover places from a church to a powwow, with what to wear, what to bring and what to avoid.",
   "A holiday calendar shows dates for the next few years, along with a simple way to wish anyone well.",
   "Recorded conversations in neighbors' own words are sorted by topic, like stations on a radio dial."
  ],
  result: "You walk in knowing what to wear, what to bring and what to say.",
  dial: [["88.5","Understanding each other"],["91.7","Family"],["95.1","Heritage and identity"],["98.7","Faith and beliefs"],["100.7","Minds next door"],["102.9","Why we're here"],["105.3","Holidays and customs"],["107.3","Doubt and hard days"]],
  answer: {
   q: "Am I American enough?",
   steps: [
    ["Mind", "What's true", "The 14th Amendment says all persons born or naturalized here are citizens. Nothing in it mentions skin, last names or religion."],
    ["Heart", "What it feels like", "It's tiring to be asked where you're really from when the answer is Fresno."],
    ["Hands", "What to do", "If you're the neighbor, say it out loud sometime: “You belong here.”"]
   ],
   checked: "The last time you decided someone wasn't quite from here, what were you looking at?"
  },
  proof: {
   title: "Hispanic adults who most often call themselves simply “American”",
   rows: [["Immigrants", 4], ["Second generation", 22], ["Third generation", 33]],
   note: "From the answer to “Am I American enough?” Every answer lists the sources it was checked against.",
   source: "Pew Research Center, 2020",
   url: "https://www.pewresearch.org/short-reads/2020/09/24/the-ways-hispanics-describe-their-identity-vary-across-immigrant-generations/"
  }
 },
 "moex": {
  art: { moments: "p-moex", size: [640, 516] },
  note: "Your child may think more deeply than most, ask one more question than most, and notice the thing everyone else scrolled past. In the wrong room, those traits get called problems. In the right room, they become the very things people admire. Change the room, and the same mind shines.",
  hood: ["It runs on plain HTML, CSS and a little JavaScript. That keeps it fast, simple to maintain and hard to break.", "Visitors never sign up, and everything they do stays on their own device. Sources and corrections are published on the site.", "A full Spanish edition (101 of the 202 pages) stays in step with the English one. The home page is 13 KB of HTML.", "Five key pages were audited against WCAG 2.2 AA. The audit found 105 text elements below the contrast minimum and gave each one a passing color that keeps the brand."],
  hook: "Start here on the day you begin to wonder.",
  promise: "Every visitor starts with one sentence and gets one plain next step, not a flood of advice.",
  momentsTitle: "Start with the sentence that fits",
  moments: [
   ["eye", "“I'm starting to wonder.”", "Read short guides for each step, in plain words."],
   ["check", "“We just got a diagnosis.”", "Choose a path for parents, teens, adults or loved ones."],
   ["heart", "“We're in a hard moment.”", "Use calm games and a toolkit made for hard days."],
   ["bulb", "“I found out as an adult.”", "Follow a path made for adults diagnosed later in life."]
  ],
  built: [
   "Parents, adults, teens and loved ones each get their own path, so every person sees only what fits them.",
   "Short guides walk through each step, and a toolkit helps with routines, appointments and hard days.",
   "Calm games work for any age, and the whole site comes in Spanish too.",
   "It is private by design. Visitors never sign up, and everything they do stays on their own device."
  ]
 },
 "hope-for-americans": {
  hood: ["Everything that changes lives in one file. Add one entry, and the tile, its page, the sitemap, the structured data and the FAQ schema all update on their own.", "It is built with Next.js 15 and strict TypeScript. Pages are static, and the only code that runs in the browser is the text-size control and the shelf index.", "The build stops if an internal link or a page's meta tags break, so a renamed page never goes live half-connected.", "It is the front door to 10 free websites today, with 4 more on the way."],
  hook: "Say what's going on. Get one website and one first step.",
  promise: "Free websites for faith, family and local help all sit behind one front door.",
  momentsTitle: "Pick the sentence that fits",
  moments: [
   ["heart", "“I have a new baby.”", "Mama Shepherd answers your questions from pregnancy on."],
   ["eye", "“My child thinks or learns differently.”", "MOEx guides parents of neurodivergent kids."],
   ["home", "“I need food, housing or bill help.”", "Shepherd Flagstaff lists local help in one place."],
   ["book", "“I want to read the Bible.”", "Free Scripture tells the Bible in short scenes."]
  ],
  problem: "Each free website was built for a different need: family, mental health, local help, learning and faith. As the list grew, visitors arrived with no idea which one was theirs, and a page of logos did not help them choose.",
  insight: "Nobody is looking for a website by name. They're looking for the sentence that sounds like their day.",
  result: "Now there is one clear front door. Each visitor sees one website and one first step instead of a long list of choices."
 }, "fable-pixels": {
  hook: "Let your child choose what happens next.",
  promise: "Kids step inside Bible stories. Your child picks what they would do, then hears what really happened. Every word can be read aloud, and puzzles follow each story.",
  momentsTitle: "What do you want to explore?",
  moments: [
   ["star", "Being brave", "Daniel and the Lions: would you keep praying if it were against the rules?"],
   ["heart", "Big feelings", "Jonah and the Big Fish is for the days when running away sounds easier."],
   ["home", "Coming home", "The Lost Sheep: why go looking for just one?"],
   ["globe", "In English and Spanish", "Switch the language of every story with one tap."]
  ],
  problem: "Kids' apps are built to keep a child tapping and a parent paying.",
  insight: "A child can finish a story, feel good, and put the tablet down.",
  built: ["Every story offers four choices, then reads the real ending aloud.","Calm mode makes the scary parts gentler, and every word can be read aloud.","Puzzles follow each story, and paths sort the stories by what a child is feeling.","Every story comes in English and Spanish."],
  result: "A child chooses, listens, and learns what really happened, without being kept on the screen."
 },
 "digital-lutheran-church": {
  hook: "Pray at any hour, even when there's no church nearby.",
  promise: "It is a quiet place to pray each day, with this hour's prayer, this Sunday's Gospel and plain answers about the faith. Anyone can open it and begin.",
  momentsTitle: "Pray at any hour",
  moments: [
   ["star", "Morning", "Morning Prayer (Matins) brings psalms, a reading and the Song of Zechariah in about 15 minutes."],
   ["heart", "Evening", "Evening Prayer (Vespers) welcomes the evening light, gives thanks for the day and sings the Song of Mary."],
   ["home", "Bedtime", "Night Prayer (Compline) closes the day with confession, a psalm and a blessing."],
   ["check", "Four minutes", "One psalm, one reading and one prayer fit the days when four minutes is all you have."]
  ],
  problem: "A congregation's website has to serve its own building. Someone far from one, or between Sundays, has nowhere to go.",
  insight: "The church has prayed at these hours for over a thousand years. Put them on any phone.",
  built: ["The home page shows the day's prayer and readings, matched to the church year.","Four set prayers can each be read on screen or heard aloud.","Short studies from the Gospels show what Jesus said about everyday things.","A church finder helps on the day you want to walk into a service in person."],
  result: "Anyone can walk with Jesus between Sundays, one short step at a time."
 },
 "free-constitution": {
  art: { moments: "p-quill", size: [640, 615] },
  hood: ["A short Python script turns Markdown files into the site. The result is a plain folder of pages that can be hosted anywhere.", "Every jump link on the home page is checked against the real section headings. If someone renames a heading, the build stops and says so.", "Every article and amendment has plain-English text beside it, and the original stays in view.", "The site has 91 pages, and the home page is 25 KB of HTML."],
  hook: "Know your rights by reading them yourself.",
  promise: "Read every word of the Constitution, with a plain-English version beside it, and decide for yourself what it means.",
  momentsTitle: "Questions people are asking right now",
  moments: [
   ["eye", "“Can police search my phone?”", "Read the Fourth Amendment in the original and in plain English."],
   ["book", "“Do I have to answer police questions?”", "A situation card points you to the amendment behind the answer."],
   ["globe", "“What are my rights at a protest?”", "See what the First Amendment covers, and where it stops."],
   ["check", "Start with the Preamble", "Read the documents in full, in order, and search any word."]
  ],
  problem: "Most sites about the Constitution want to tell you what it means. Few just let you read it.",
  insight: "The text stands on its own. Read the documents and decide what they say.",
  built: ["Every article and amendment sits beside a plain-English version.","Situation cards start from a real moment and point to the right amendment.","Search covers the full Constitution, the Declaration of Independence and the Bill of Rights."],
  result: "A citizen can read the document itself in a few minutes and form their own view."
 },
 "sherwood-digital": {
  hook: "Find what your neighbors make, grow and offer.",
  promise: "Sherwood Digital is free to browse and free to list. No ads, no sponsored spots and no lead fees, so what you see is what's near you.",
  momentsTitle: "What you can do there",
  art: { moments: "s-crate", built: "s-stars" },
  moments: [
   ["eye", "Find something local", "Holiday fudge, a pottery class, a haircut or a free event."],
   ["pin", "See this week's Board", "Shows, classes and new things, kept up until the day they end."],
   ["home", "List your business free", "A listing that helps neighbors find you on Google."],
   ["star", "Collect reviews with one link", "Share it by text, email or QR code. People tap a star, with no app or account."]
  ],
  problem: "Big directories sell attention to whoever pays, so small local makers get buried under ads and sponsored spots.",
  insight: "If paying can't change what neighbors see, the directory stays about the neighbors.",
  built: ["A directory and search for what neighbors make, grow and offer.","The Board, where posts come down when the event ends.","Sherwood Reviews: one shareable link or QR code, one-tap stars, and reviews that show on your own site and listing.","A free website check that scores access, speed and search, plus reading settings for every visitor."],
  result: "Neighbors find what Flagstaff locals make, grow and offer, with no ads deciding what they see."
 },
 "mama-shepherd": {
  hook: "Get plain answers in the hard hours, from pregnancy through the school years.",
  promise: "Mama Shepherd sorts plain answers by your child's age, with a Bible verse when you need one and help near you.",
  momentsTitle: "Choose your child's age, then your question",
  moments: [
   ["heart", "Expecting", "Learn what's normal, what isn't and when to call the doctor."],
   ["home", "Newborn", "Get the 3 a.m. questions answered in plain words."],
   ["star", "Toddler and preschool", "Find help with sleep, food, tantrums and more."],
   ["book", "School years", "Work through friends, screens, worries and growing up."]
  ],
  problem: "A parenting app makes its money off knowing you are awake.",
  insight: "With nothing to sell, a site can simply answer the question and point you to real help.",
  result: "A tired parent gets one plain answer and a next step."
 },
 "shepherd-flagstaff": {
  hook: "Find help near Flagstaff today.",
  promise: "Find food, shelter, money help and health care in Flagstaff. Each listing has its hours and a number you can call.",
  momentsTitle: "Pick what you need",
  moments: [
   ["home", "Food", "Find pantries and free meals, with their hours."],
   ["star", "Shelter", "Find a safe place to sleep tonight."],
   ["check", "Money help", "Get help with rent, bills and emergencies."],
   ["heart", "Health care", "Find clinics that will see you without insurance."]
  ],
  problem: "A search engine sells the top spot to whoever pays.",
  insight: "This list answers to the town, not to advertisers.",
  result: "People find the help they need in one list and can call right away."
 },
 "free-scripture": {
  hook: "Read the Bible without anyone selling you something.",
  promise: "Free Scripture is a calm Bible reader with three translations and full search, and it keeps the focus on the words.",
  momentsTitle: "Start anywhere",
  moments: [
   ["book", "Pick a book", "Read short scenes with the verse beside each one."],
   ["eye", "Search any word", "See every verse that uses it in three translations."],
   ["star", "Read a scene", "Read the story in plain words, then the text itself."],
   ["check", "Keep your place", "Come back to where you left off, on any device."]
  ],
  problem: "Most Bible apps make money from your attention, so they are built to keep you tapping, not reading.",
  insight: "Reading the Bible should feel calm, with only the words on the page.",
  result: "Someone opens the Bible and reads, with nothing pulling at them."
 },
 "numbers-world": {
  art: { moments: "p-abacus", size: [640, 627] },
  note: "Numerology goes back to ancient Greece. Most sites that teach it keep the method hidden so you keep coming back. This one hands you the whole system, step by step, so you can read any chart yourself.",
  hook: "Look up the number you keep seeing on the clock.",
  promise: "Numbers World is free numerology, done honestly. Type in a number you saw, and the site shows what the tradition says it reflects, with every step of the math. It explains the number and leaves the future to you.",
  momentsTitle: "Start with what you noticed",
  moments: [
   ["eye", "A repeating number", "See what the tradition says about 11:11, 333 or 444."],
   ["star", "Your birth date", "Get your Life Path, planes and grid, with every step of the math on screen."],
   ["check", "Your blueprint", "See where your Life Path meets the year you're in."],
   ["book", "The method itself", "Compare the Chaldean and Pythagorean methods, with a glossary and a reading list."]
  ],
  problem: "Most numerology sites are built to sell readings. The method stays hidden so the reading stays for sale.",
  insight: "Show every step of the math, and readers can do it themselves. They leave with a skill instead of a fortune.",
  result: "A reader sees the whole system, step by step, and decides for themselves what to make of it.",
  hood: [
   "The calculation engine is ported to TypeScript and reproduces the acceptance cases exactly, including hidden master numbers and the full reduction ladder.",
   "Pages send no JavaScript to the browser by default. The one animated reveal is a small custom element that loads only when it scrolls into view.",
   "The site is static, with light and dark themes. The plane colors stay the same in both themes because each color carries meaning.",
   "There are 47 page templates. Eight scripts check the content, and two run on every build and stop it if a rule is broken."
  ]
 },
 "luthers-world": {
  hook: "Learn the basics of the faith at your own pace, at any age.",
  promise: "Luther's World offers gentle, plain lessons on the Lord's Prayer, the Creeds and the Small Catechism. Tap any church word, and it explains itself.",
  momentsTitle: "Pick a lesson",
  moments: [
   ["book", "The Lord's Prayer", "Learn it one line at a time, in everyday words."],
   ["star", "The Creeds", "See what the church believes, and why it says it out loud."],
   ["check", "The Small Catechism", "Read Luther's short answers, with puzzles and stamps."],
   ["bulb", "Any church word", "Tap any church word, and it explains itself."]
  ],
  problem: "Confirmation classes are designed for a room full of teenagers with a pastor and a schedule.",
  insight: "Here, anyone can start on any day, at any age, and the lessons wait until they're ready.",
  result: "A kid, or a grown-up, learns the basics in everyday words."
 }
};



/* Audience doors on the home page: one path per kind of visitor. */
export const DOORS = [
 { id: "hire", icon: "brief", title: "I have a project in mind", line: "See what I build and what it costs, then start a project.", href: "/services/", cta: "Services" },
 { id: "press", icon: "book", title: "I'm writing about David or his work", line: "Get my bio, headshot, logos and how to cite my work.", href: "/about/#press", cta: "Press and partners" },
 { id: "need", icon: "home", title: "Our church can't afford a website", line: "Sherwood Digital builds it with you, free, in your name.", href: "https://sherwooddigital.org/", cta: "Sherwood Digital", out: true },
 { id: "curious", icon: "radio", title: "I came from Neighbor Radio", line: "Meet me in three lines, then read the full story.", href: "#who", cta: "Who I am" }
];

/* How he works: four habits, each tied to the work that shows it. */
export const HABITS = [
 { title: "Read what's underneath", from: "Drill sites, 2011–2016", text: "One thin tube of soil speaks for a whole hillside. So before trusting a number, I ask who got counted and who got missed.", shows: [["neighbor-radio", "Every answer on Neighbor Radio lists the sources it was checked against."]] },
 { title: "Do the job before you teach it", from: "My agency, 2014–2025", text: "I never hired someone for a job I hadn't done myself. I did it, wrote the steps down, then handed them off.", shows: [["neighbor-radio", "Anyone can change any word from a form, and the same check I wrote runs before it saves."]] },
 { title: "Watch the handoff, not the people", from: "CIK Power Telecom, 2016–2019", text: "Every team did its job and work still went missing. The problem lives in the space between teams.", shows: [["hope-for-americans", "One front door hands each visitor to the right site with one first step."]] },
 { title: "Start from the person, not the product", from: "Hope for Americans, 2024–now", text: "Every site opens with a sentence a real person would say, like \"We just got a diagnosis,\" and gives one next step.", shows: [["moex", "Visitors pick one of four starting sentences, and each one opens its own path."], ["neighbor-radio", "Pick your moment: a new neighbor, a holiday, an invitation, a loss."]] }
];
export const SKILLS = [
 ["Data and sources", ["neighbor-radio", "numbers-world"]],
 ["Content systems with schema checks", ["neighbor-radio", "hope-for-americans"]],
 ["Build pipelines that fail loudly", ["free-constitution", "hope-for-americans"]],
 ["Static sites, no database", ["neighbor-radio", "free-constitution", "numbers-world"]],
 ["Product design", ["hope-for-americans", "moex", "neighbor-radio"]],
 ["Plain-language writing", ["neighbor-radio", "free-constitution", "moex"]],
 ["Accessibility and reading comfort", ["moex", "neighbor-radio", "numbers-world"]],
 ["Bilingual, English and Spanish", ["moex", "hope-for-americans"]],
 ["Privacy by design", ["moex", "neighbor-radio"]]
] as [string, string[]][];

/* Press kit */
export const BIO = {
 short: "David Zatara is a product designer and developer in Flagstaff, Arizona. He builds web apps, AI tools and websites for clients, and free websites for the questions his neighbors ask.",
 medium: "David Zatara is a product designer and developer in Flagstaff, Arizona. He started as an engineer in Southern California and spent fifteen years in engineering, data and business, including eleven years running a marketing agency that built websites for physicians. In 2025 he handed the agency to its team. Today he builds web apps, AI tools and websites for clients, and he builds free websites with the volunteers behind Hope for Americans, including Neighbor Radio, MOEx and Free Scripture.",
 long: "David Zatara is a product designer and developer in Flagstaff, Arizona. He began on drill sites in Southern California as a geotechnical engineer, where one thin tube of soil had to speak for a whole hillside. He still applies that lesson to every number he publishes. In 2014 he founded Sherwood Digital, a marketing agency for physicians. Over eleven years it served more than 100 clients. In 2025 he handed the agency to its team, and its name lives on separately in a free tech ministry that helps congregations publish. Along the way he worked on UNICEF's global marketing campaigns for World Water Week, climate change and clean water, and he improved how work moved between teams at a telecom company. Today he builds web apps, AI tools and websites for clients, and since 2024 he has also built free websites with the volunteers behind Hope for Americans. One of them is Neighbor Radio, which gives plain, sourced answers about the faiths, cultures and holidays of the people next door. Every site starts with a question a neighbor asked. He keeps them free because he watched the web turn into subscriptions, even the sites people reach for in a hard moment. He thinks anyone who needs help should be able to get it right away, without a bill."
};

/* The three disciplines the site is about, and the projects that prove each one. */
export const DISCIPLINES = [
 { id: "data", title: "Data", line: "Every number I publish names who counted it, so you can check it.", proofs: [["neighbor-radio", "Every answer lists the sources it was checked against."], ["numbers-world", "Every step of the math is on screen."]] },
 { id: "engineering", title: "Engineering", line: "My systems stop and warn you when something breaks, and a form can't break them.", proofs: [["neighbor-radio", "One schema checks every file on each build and before every save."], ["free-constitution", "The build stops if a single link breaks."], ["hope-for-americans", "One data file drives every page, the sitemap and the schema."]] },
 { id: "web", title: "Web development", line: "My sites are free, fast and easy to use at 3 a.m. on a phone.", proofs: [["hope-for-americans", "It is built with Next.js 15 and designed for phones first."], ["moex", "It runs on plain code, and everything stays on the visitor's device."], ["numbers-world", "Pages send no JavaScript to the browser by default."]] }
];
/* Built with the Hope for Americans volunteers; full catalog on hopeforamericans.net */
export const ALSO = [
 ["Fable Pixels", "fable-pixels", "/icons/fable-pixels.svg"], ["Digital Lutheran Church", "digital-lutheran-church", "/icons/digital-lutheran-church.png"], ["Free Scripture", "free-scripture", "/icons/free-scripture.svg"],
 ["Luther's World", "luthers-world", "/icons/luthers-world.png"], ["Mama Shepherd", "mama-shepherd", "/icons/mama-shepherd.svg"], ["Shepherd Flagstaff", "shepherd-flagstaff", "/icons/shepherd-flagstaff.png"], ["Sherwood Digital", "sherwood-digital", "/icons/sherwood-digital.png"]
] as [string, string, string][];

/* Institutions Neighbor Radio's answers are checked against. Names only: counts change, names don't. */
export const SOURCES = [
 "Pew Research Center", "U.S. Census Bureau", "Congress.gov", "National Archives", "Library of Congress", "Smithsonian",
 "CDC", "National Institute of Mental Health", "988 Suicide & Crisis Lifeline", "Encyclopaedia Britannica", "Stanford Encyclopedia of Philosophy", "Harvard Pluralism Project",
 "Sefaria", "My Jewish Learning", "Quran.com", "Hindu American Foundation", "Sikh Coalition", "National Congress of American Indians"
];
export const CREDENTIALS = [
 ["Geotechnical and civil engineering", "AESCO, Southern California, 2011–2016. I worked on drill sites and wrote quality plans."],
 ["IBM Data Science Professional Certificate", "I earned it in 2021."],
 ["Founder, healthcare marketing agency", "2014–2025. I ran a marketing agency for healthcare professionals and consulted for more than 100 clients over eleven years."],
 ["WASH Marketing Consultant, UNICEF", "2014–2018. I worked on campaigns for World Water Week, climate change and WASH (water, sanitation and hygiene)."],
 ["Head of operations and process improvement", "Process Improvement Director at CIK Power Telecom (2016–2019) and Integrator, Head of Operations, at Pediatrics Board Review (2022–2024)."]
] as [string, string][];

/* What David says yes to. The kind of work, and the values behind it. */
export const YES = [
 ["Products people actually use", "A web app, an AI tool or a website, built with a written plan and a fixed quote before work starts."],
 ["Sites that need fixing", "Slow pages, broken phone layouts, colors people can't read. I find the cause, fix it, and show you the before and after."],
 ["Free websites for hard moments", "Help for families, mental health, local needs and faith, with no ads, trackers or sign-ups."]
] as [string, string][];

/* ---------------------------------------------------------------
   Career timeline: every row comes from the Story parts above.
   from/to are years; to: 2026 means "now". tools are Simple Icons slugs (public/logos).
   Only tools that are documented for that job are listed.
   --------------------------------------------------------------- */
export type TimelineRow = { from: number; to: number; org: string; title: string; line: string; tools: string[]; lane: 'work' | 'own' | 'learn' | 'give'; link?: string };
export const NOW_YEAR = 2026;
export const TIMELINE: TimelineRow[] = [
  { from: 2011, to: 2016, org: 'AESCO', title: 'Geotechnical and civil engineer', line: 'Logged soil, rock and water on drill sites, then wrote the quality plans that catch problems before concrete is poured.', tools: [], lane: 'work' },
  { from: 2014, to: 2025, org: 'Own agency', title: 'Founder, healthcare marketing agency', line: 'Built and ran a marketing agency for physician practices across Orange County, Los Angeles and Riverside: websites, branding, ads and reporting. Handed to its team in 2025.', tools: ['wordpress'], lane: 'own' },
  { from: 2014, to: 2018, org: 'UNICEF', title: 'WASH Marketing Consultant', line: 'Worked on campaigns for World Water Week, climate change and WASH (water, sanitation and hygiene).', tools: [], lane: 'work' },
  { from: 2016, to: 2019, org: 'CIK Power Telecom', title: 'Process Improvement Director', line: 'Mapped the handoffs where jobs stalled between teams, and fixed the slow spots.', tools: [], lane: 'work' },
  { from: 2019, to: 2022, org: 'Online stores', title: 'Web developer and marketing consultant', line: 'Built and repaired online stores, and found where orders and sales got stuck.', tools: [], lane: 'work' },
  { from: 2021, to: 2021, org: 'IBM', title: 'Data Science Professional Certificate', line: 'Trained in data analysis and machine learning with Python.', tools: ['python', 'jupyter'], lane: 'learn' },
  { from: 2022, to: 2024, org: 'Pediatrics Board Review', title: 'Integrator (Head of Operations)', line: 'Ran day-to-day operations for a company that prepares physicians for the pediatrics board exam.', tools: [], lane: 'work' },
  { from: 2024, to: 2024, org: 'Staffing paper', title: 'Working paper: nursing home staffing', line: '10.8 million days of CMS staffing data: weekend staffing drops 18%, hidden by quarterly averages.', tools: ['python', 'pandas', 'jupyter'], lane: 'learn', link: 'https://github.com/zatara-moe/zatara-research-data' },
  { from: 2024, to: 2026, org: 'Product work', title: 'Product designer and developer', line: 'Web apps, AI workflows and websites, designed and built end to end: churpie, NeighborTable and more.', tools: ['figma', 'claude', 'typescript', 'react', 'nextdotjs', 'astro', 'tailwindcss', 'cloudflare', 'supabase', 'ffmpeg'], lane: 'own' },
  { from: 2025, to: 2026, org: 'Free websites', title: 'Websites for neighbors and congregations', line: 'Neighbor Radio, MOEx, Free Constitution and more, built with volunteers and given away.', tools: ['astro', 'nextdotjs', 'cloudflare'], lane: 'give' },
];

/* Tools he works with, grouped. Slugs match public/logos/*.svg (Simple Icons). Add a tool here and drop its SVG in public/logos. */
export const TOOL_GROUPS: { title: string; tools: string[] }[] = [
  { title: 'Design and planning', tools: ['figma', 'canva', 'adobephotoshop', 'adobeillustrator', 'notion'] },
  { title: 'Build', tools: ['typescript', 'javascript', 'react', 'nextdotjs', 'astro', 'tailwindcss', 'nodedotjs', 'hono', 'vite', 'html5', 'css', 'pwa', 'markdown'] },
  { title: 'AI and automation', tools: ['claude', 'openai', 'workersai', 'zapier'] },
  { title: 'Data', tools: ['python', 'pandas', 'jupyter', 'sqlite', 'supabase'] },
  { title: 'Hosting and deploys', tools: ['cloudflare', 'cloudflareworkers', 'd1', 'r2', 'turnstile', 'vercel', 'docker', 'github', 'githubactions'] },
  { title: 'Payments, email and media', tools: ['stripe', 'paypal', 'kofi', 'resend', 'mailchimp', 'ffmpeg'] },
  { title: 'Website platforms I build on and repair', tools: ['wordpress', 'woocommerce', 'elementor', 'wix', 'squarespace', 'webflow', 'shopify'] },
  { title: 'Search, analytics and testing', tools: ['googlesearchconsole', 'googleanalytics', 'googlebusinessprofile', 'googlechrome', 'lighthouse', 'playwright'] },
];
/* Which tools each case study used (from the portfolio notes). Drives the tool filter on Work. */
export const PROJECT_TOOLS: Record<string, string[]> = {
  'churpie': ['cloudflare', 'cloudflareworkers', 'd1', 'r2', 'turnstile', 'hono', 'nodedotjs', 'ffmpeg', 'docker', 'resend', 'playwright'],
  'neighbortable': ['cloudflare', 'cloudflareworkers', 'd1', 'turnstile', 'hono', 'paypal', 'kofi', 'resend'],
  'neighbor-radio': ['astro', 'typescript', 'vercel', 'github'],
  'hope-for-americans': ['nextdotjs', 'react', 'typescript', 'tailwindcss', 'cloudflare'],
  'moex': ['html5', 'css', 'javascript', 'pwa'],
  'amallana': ['html5', 'css', 'javascript', 'python', 'cloudflarepages', 'github'],
  'mama-lamas-kitchen': ['html5', 'css', 'javascript', 'cloudflarepages', 'github'],
  'numbers-world': ['astro', 'typescript', 'cloudflare'],
  'free-constitution': ['html5', 'css', 'javascript'],
};
/* What to say when a tool has no public case study yet. */
export const TOOL_NOTES: Record<string, string> = {
  'wordpress': 'Eleven years of WordPress sites at my agency. Those sites now belong to their practices, so they are not shown here.',
  'wix': 'I repair and speed up Wix sites for clients. No public case study yet.',
  'shopify': 'I repair and speed up Shopify stores for clients. No public case study yet.',
  'claude': 'I build multi-step AI workflows with Claude, with checks and a human review step. Client work, not public yet.',
  'python': 'Data science with Python: the IBM certificate and a working paper on 10.8 million days of nursing home staffing data.',
};
