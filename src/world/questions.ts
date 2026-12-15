/* Common client questions on the home page. Each answer says what I'd do for the visitor, not what I built for
   someone else, and ends with one next step. Facts come from pricing.ts, AUTOMATIONS, AUTOMATION_RULES and AFTER_LAUNCH. */
import { OFFER_CARD, PRICES_PAGE, START_PAGE } from './pricing';
import { AUTOMATION_URL } from './theme';
const C = OFFER_CARD;
export type Q = { q: string; a: string; go: [string, string] };
export const QUESTION_GROUPS: [string, Q[]][] = [
  ['Websites', [
    { q: 'How much does a website cost?', a: `A one-page site is ${C.launch.amount}. A custom website starts at $5,000, and most land between $5,000 and $9,000. Sites with search, booking or a directory start at $10,000. You get one fixed price in writing before any work starts.`, go: ['See every price', PRICES_PAGE] },
    { q: 'My website is slow or broken. Do I need a new one?', a: 'Often not. The free site check shows what is slowing people down or getting in their way. Then I quote the fixes as one fixed price, so you only rebuild if it is really worth it.', go: ['Run the free site check', '/tools/'] },
    { q: 'Can my team update the website after launch?', a: 'Yes. A custom website comes with an editing setup your team can use, a recorded walkthrough and a one-page guide. Your team can change words and photos without waiting on me.', go: ['See what a custom site includes', `${PRICES_PAGE}#custom`] },
    { q: 'Will it work on phones and for people with disabilities?', a: 'Every site is built phone first and checked for accessibility before launch, along with the basics search engines need. I build to the WCAG 2.2 AA standard.', go: ['Check your current site', '/tools/'] },
    { q: 'Do I own the website when it\'s done?', a: 'Yes. Every account stays in your name, and you own the code and the content. 30 days of fixes are included after launch. After that, changes are quoted as a small project.', go: ['How a project runs', `${PRICES_PAGE}#steps`] },
  ]],
  ['Automation', [
    { q: 'Which parts of my business could run on their own?', a: 'Anything your team retypes, copies or chases on a schedule: payments into the books, hours into payroll, new-client onboarding, orders and stock, paperwork and weekly reports. Most single workflows take one to two weeks to build.', go: ['See what I automate', AUTOMATION_URL] },
    { q: 'Will it work with the tools we already use?', a: 'Usually, yes. I connect tools like QuickBooks, Xero, Gusto, Stripe, Shopify and Slack, using Zapier, Make or n8n when that\'s enough and custom code when it isn\'t. Your tools stay unless a switch removes real work.', go: ['See what I automate', AUTOMATION_URL] },
    { q: 'Is it safe to let software or AI handle this?', a: 'Anything involving money, customers or AI gets a review step, and AI never sends anything on its own. If a step fails, you get an alert right away.', go: ['How I build automations', `${AUTOMATION_URL}#how`] },
    { q: 'What does an automation cost?', a: `Custom builds start at $1,500, one workflow at a time, tested on your real examples. Running costs for any tools are listed before you start.`, go: ['Plan an automation', `${START_PAGE}?offer=automate`] },
  ]],
  ['Apps and budgets', [
    { q: 'I have an idea for an app. Where do I start?', a: `With the one task people need it for most. I build a working first version around that task, starting at $8,000. When the idea needs it, a short paid plan comes first.`, go: ['Plan an app', `${START_PAGE}?offer=app`] },
    { q: 'My budget is tight. Can you still help?', a: 'Tell me the one thing visitors need to do first. I\'ll suggest a smaller first phase, or say so if a repair or a do-it-yourself page makes more sense. Churches and community groups can ask Sherwood Digital, which builds sites for free.', go: ['Help me choose', `${START_PAGE}?offer=help`] },
  ]],
];
