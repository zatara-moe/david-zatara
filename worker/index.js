// davidzatara.com Worker.
// Every page is a static file in dist/, served by the assets binding. The only server code
// is POST /api/brief: the project planner on /start sends its brief here, and it reaches David
// by email (Resend). Spam is filtered before anything is sent:
//   1. a hidden field that people never see (bots fill it in). Named so password managers skip it.
//   2. a minimum time on the page (no one fills the planner in under 4 seconds)
//   3. Cloudflare Turnstile, when TURNSTILE_SECRET is set
//   4. strict checks on every field: known choices only, a real email, short text, at most one link
// Nothing is stored. No email is ever sent to the visitor, so the form can't be used to spam other people.
// GET /api/scan runs the free site check on /tools (see worker/scan.js).
import { handleScan } from './scan.js';

export const TYPES = {
  apps: 'Turn your idea into a working app',
  ai: 'Let AI handle the repetitive work',
  sites: 'A website that brings in customers',
  access: 'Make your site usable for everyone (ADA)',
  design: 'Product design for your team',
  speed: 'Fix a slow or broken website',
  unsure: 'Not sure yet',
};
export const STAGES = { new: 'Starting from scratch', improve: 'Improving something that exists', unsure: 'Not sure yet' };
export const TIMING = { asap: 'As soon as possible', month: 'Within a month', norush: 'No rush' };
export const BUDGETS = { u25: 'Under $2,500', '25to5': '$2,500 to $4,999', '5to10': '$5,000 to $9,999', '10plus': '$10,000 or more', unsure: 'Help me scope it', u1k: 'Under $1,000', '1to5': '$1,000 to $5,000', '5plus': 'Over $5,000' };
export const SOURCES = { upwork: 'Upwork', search: 'Search (Google or other)', referral: 'Someone referred me', other: 'Somewhere else' };
// Version 2 briefs (the four-step brief): offer, outcome, launch vs later features, readiness, deadline, organization.
// Ids mirror src/world/pricing.ts. Billing defaults are what David proposes; nothing here quotes or charges.
export const OFFERS = {
  fix: ['Fix the site you have', 'Quoted after a free check', '100% upfront after scope approval'],
  launch: ['Launch a one-page site', '$2,500 fixed scope', '50% to book, 50% at staging approval before launch'],
  custom: ['Build a custom website', 'From $5,000 (typical $5,000 to $9,000)', '40% to book, 30% at design approval, 30% at staging approval before launch'],
  complex: ['Build a website with more features', 'From $10,000, quoted from requirements', 'Milestones written into the proposal'],
  automate: ['Automate a workflow', 'Custom builds from $1,500', 'Paid discovery if needed, then milestone payments'],
  app: ['Build a web app', 'Custom builds from $8,000', 'Paid discovery if needed, then milestone payments'],
  help: ['Help me choose', 'To be recommended', 'Depends on the recommended offer'],
};
export const OUTCOMES = { inquiries: 'Get more inquiries', bookings: 'Take bookings', donations: 'Collect donations or volunteers', resources: 'Share resources', app: 'Test an app idea', manual: 'Reduce manual work', other: 'Something else' };
export const FEATURES = { content: 'Content and copy support', booking: 'Online booking', donate: 'Donations or volunteer signup', news: 'News, events or resources', directory: 'Searchable directory', migrate: 'Move an existing site', intake: 'Intake and follow-up automation', support: 'Ongoing support' };
export const READY = { yes: 'Ready', some: 'Partly', no: 'Not yet' };
export const DEADLINES = { fixed: 'Tied to a launch, fundraiser or event', flex: 'Flexible' };
export const KINDS = { nonprofit: 'Nonprofit', community: 'Community project or church', prerevenue: 'Just starting out', business: 'Business' };
export const WHEN = { asap: 'As soon as possible', soon: 'In 1 to 3 months', later: 'Later this year', nodate: 'No date yet' };
const MIN_MS = 4000;

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

// Checks the brief and returns { brief } or { error }. Exported for tests.
export function validate(b) {
  if (!b || typeof b !== 'object') return { error: 'Something went wrong. Please try again.' };
  const brief = {
    type: clean(b.type, 20), stage: clean(b.stage, 20), timing: clean(b.timing, 20), budget: clean(b.budget, 20),
    what: clean(b.what, 240), goal: clean(b.goal, 240), link: clean(b.link, 300), name: clean(b.name, 80), email: clean(b.email, 120).toLowerCase(),
    org: clean(b.org, 120), source: clean(b.source, 20),
  };
  if (b.v === 2) {
    brief.v = 2; brief.offer = clean(b.offer, 20); brief.outcome = clean(b.outcome, 20); brief.first = clean(b.first, 200);
    brief.date = clean(b.date, 10); brief.deadline = clean(b.deadline, 10); brief.kind = clean(b.kind, 20); brief.when = clean(b.when, 10); brief.laterNote = clean(b.laterNote, 240);
    if (!OFFERS[brief.offer]) return { error: 'Please pick where you\'d like to start.' };
    brief.type = { fix: 'speed', launch: 'sites', custom: 'sites', complex: 'sites', automate: 'ai', app: 'apps', help: 'unsure' }[brief.offer];
    if (!OUTCOMES[brief.outcome]) return { error: 'Please pick what it should help you do most.' };
    const f = b.feats && typeof b.feats === 'object' ? b.feats : {};
    brief.now = []; brief.later = [];
    for (const [k, v] of Object.entries(f).slice(0, 12)) { if (!FEATURES[k] || (v !== 'now' && v !== 'later')) return { error: 'Please check the features you picked.' }; brief[v].push(k); }
    const r = b.ready && typeof b.ready === 'object' ? b.ready : {};
    brief.ready = {}; for (const k of ['copy', 'brand', 'photos']) { const v = clean(r[k], 6); if (v && !READY[v]) return { error: 'Please check what is ready.' }; if (v) brief.ready[k] = v; }
    if (brief.date && !/^\d{4}-\d{2}-\d{2}$/.test(brief.date)) return { error: 'Please check the target date.' };
    if (brief.deadline && !DEADLINES[brief.deadline]) return { error: 'Please check the deadline answer.' };
    if (brief.kind && !KINDS[brief.kind]) return { error: 'Please check the organization type.' };
    if (brief.when && !WHEN[brief.when]) return { error: 'Please check the timing answer.' };
    if (/https?:\/\/|www\./i.test(brief.first)) return { error: 'Please keep it to one link, in the link box.' };
  }
  if (!TYPES[brief.type]) return { error: 'Please pick what you need.' };
  if (!BUDGETS[brief.budget]) return { error: 'Please pick a budget range. "Help me scope it" is fine.' };
  if (brief.stage && !STAGES[brief.stage]) return { error: 'Please pick where you are starting.' };
  if (brief.timing && !TIMING[brief.timing]) return { error: 'Please pick when you need it.' };
  if (brief.what.length < 15) return { error: 'Please describe it in a sentence, so David can reply with a real plan.' };
  if (brief.source && !SOURCES[brief.source]) return { error: 'Please pick how you found David.' };
  // Upwork's rules keep projects that start on Upwork on Upwork, so those briefs go through Upwork messages instead.
  if (brief.source === 'upwork') return { error: 'Since you found David on Upwork, please message him there. Upwork keeps your contract and payments protected.' };
  if (brief.name.length < 2) return { error: 'Please add your name.' };
  if (!EMAIL.test(brief.email)) return { error: 'Please check your email address.' };
  if (brief.link) { try { const u = new URL(brief.link); if (!/^https?:$/.test(u.protocol)) throw 0; } catch { return { error: 'Please check the link. It should start with https://' }; } }
  if ((brief.what.match(/https?:\/\/|www\./gi) || []).length + (brief.goal.match(/https?:\/\/|www\./gi) || []).length > 1) return { error: 'Please keep it to one link, in the link box.' };
  if (/https?:\/\/|www\./i.test(brief.name)) return { error: 'Please add your name.' };
  return { brief };
}

// Version 2: the client's request, then a proposal draft David copies into his template and edits.
// The draft keeps what the client asked for apart from what David quotes: every price, scope and date is left for him.
export function messageV2(b) {
  const o = OFFERS[b.offer], list = (ids) => ids.map((k) => FEATURES[k]).join(', ');
  const later = [list(b.later || []), b.laterNote].filter(Boolean).join('. ');
  const ready = Object.entries(b.ready).map(([k, v]) => `${{ copy: 'Words', brand: 'Logo and colors', photos: 'Photos' }[k]}: ${READY[v]}`).join(' · ');
  const req = [
    ['Starting point', `${o[0]} (${o[1]})`], ['Main goal', OUTCOMES[b.outcome]], ['What it is', b.what],
    ['Needed at launch', list(b.now)], ['Ideas for later', later], ['Current site', b.link], ['Ready already', ready],
    ['Budget', BUDGETS[b.budget]], ['First thing visitors need', b.first], ['Timing', WHEN[b.when]], ['Target date', b.date], ['Deadline', DEADLINES[b.deadline]], ['Organization', KINDS[b.kind]],
    ['From', `${b.name} <${b.email}>`], ['Organization name', b.org], ['Found David through', SOURCES[b.source]],
  ].filter(([, v]) => v);
  const tight = b.budget === 'u25' || (b.budget === '25to5' && ['custom', 'complex', 'app'].includes(b.offer));
  const draft = [
    `PROPOSAL DRAFT for ${b.org || b.name} (edit before sending; nothing below is quoted yet)`, '',
    '1. Goal and recommended approach',
    `   Goal: ${OUTCOMES[b.outcome]}. ${b.what}`, b.first ? `   First thing visitors need: ${b.first}` : '', `   Starting point they chose: ${o[0]}. Recommended approach: [David]`,
    tight ? '   Note: the request may exceed the budget. Consider a first phase now and optional later work.' : '', '',
    '2. Scope and acceptance',
    `   Requested at launch: ${list(b.now) || 'none picked'}`, '   Pages / features in scope: [David]', '   Revision rounds: [David]',
    `   Client supplies: ${ready || 'not stated'} [confirm]`, '   Client reviews before approval: [David]', '',
    '3. Fixed price and milestones',
    `   Price: [David]   (published starting price: ${o[1]}; client budget: ${BUDGETS[b.budget]})`, `   Milestones: [David] (default: ${o[2]})`, '   Separate costs (hosting, software, support): [David]', '',
    '4. Timeline, launch and handoff',
    `   Timing: ${WHEN[b.when] || 'not given'}${b.date ? `, target date ${b.date}` : ''}${b.deadline ? ` (${DEADLINES[b.deadline]})` : ''}`, '   Needed before work starts: [David]', '   Progress reviews: [David]', '   Handoff: accounts, recorded walkthrough, 30 days of fixes for the agreed work.', '',
    '5. Optional later work',
    `   Client ideas for later: ${later || 'none'}`, '   Separate price once scoped: [David]',
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
  const subject = `Project brief: ${o[0]} · ${BUDGETS[b.budget]} · ${b.org || b.name}`;
  const text = 'CLIENT REQUEST\n' + req.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\n' + draft + '\n\nReply to this email to answer them directly. Sending a brief accepts no quote and triggers no payment.';
  const td = (k, v) => `<tr><td style="padding:6px 16px 6px 0;color:#5b626b;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`;
  const html = `<div style="font-family:-apple-system,system-ui,sans-serif;font-size:16px;line-height:1.55;color:#111418;max-width:640px"><h2 style="font-size:18px;margin:0 0 12px">New project brief</h2><p style="margin:0 0 6px;color:#5b626b;font-size:13px;text-transform:uppercase;letter-spacing:.06em">What the client asked for</p><table style="border-collapse:collapse">${req.map(([k, v]) => td(k, v)).join('')}</table><p style="margin:22px 0 6px;color:#5b626b;font-size:13px;text-transform:uppercase;letter-spacing:.06em">Proposal draft (copy, then edit)</p><pre style="white-space:pre-wrap;font:14px/1.5 ui-monospace,Menlo,monospace;background:#f6f4ef;padding:12px 14px;border-radius:8px">${esc(draft)}</pre><p style="color:#5b626b;font-size:13px;margin-top:16px">Sent from the project brief on davidzatara.com. Reply to this email to answer them directly. Sending a brief accepts no quote and triggers no payment.</p></div>`;
  return { subject, text, html };
}

export function message(brief) {
  if (brief.v === 2) return messageV2(brief);
  const rows = [
    ['Need', TYPES[brief.type]], ['Starting point', STAGES[brief.stage]], ['Timing', TIMING[brief.timing]], ['Budget', BUDGETS[brief.budget]],
    ['What it is', brief.what], ['A win would be', brief.goal], ['Link', brief.link], ['From', `${brief.name} <${brief.email}>`],
    ['Business or organization', brief.org], ['Found David through', SOURCES[brief.source]],
  ].filter(([, v]) => v);
  const subject = `Project brief: ${TYPES[brief.type]} · ${BUDGETS[brief.budget]} · ${brief.org || brief.name}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\nReply to this email to answer them directly.';
  const html = `<div style="font-family:-apple-system,system-ui,sans-serif;font-size:16px;line-height:1.55;color:#111418;max-width:560px"><h2 style="font-size:18px;margin:0 0 12px">New project brief</h2><table style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#5b626b;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`).join('')}</table><p style="color:#5b626b;font-size:13px;margin-top:16px">Sent from the planner on davidzatara.com/start. Reply to this email to answer them directly.</p></div>`;
  return { subject, text, html };
}

async function turnstileOk(env, token, ip, fetcher = fetch) {
  if (!env.TURNSTILE_SECRET) return true; // not set up yet: rely on the other checks
  if (!token) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET); form.append('response', String(token).slice(0, 2048));
  if (ip) form.append('remoteip', ip);
  const r = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  const j = await r.json().catch(() => ({}));
  return Boolean(j.success);
}

export async function handleBrief(request, env, fetcher = fetch) {
  if (request.method !== 'POST') return json({ ok: false, error: 'Use the form on /start.' }, 405);
  if (Number(request.headers.get('Content-Length') || 0) > 10000) return json({ ok: false, error: 'That brief is too long.' }, 413);
  let b; try { b = await request.json(); } catch { return json({ ok: false, error: 'Something went wrong. Please try again.' }, 400); }
  // Bots: answer "ok" so they move on, but send nothing.
  if (clean(b && (b.dz_extra || b.website), 200)) return json({ ok: true });
  if (!(Number(b && b.elapsed) >= MIN_MS)) return json({ ok: true });
  const v = validate(b); if (v.error) return json({ ok: false, error: v.error }, 400);
  if (!(await turnstileOk(env, b.turnstile, request.headers.get('CF-Connecting-IP'), fetcher))) return json({ ok: false, error: 'Please finish the quick robot check, then send again.' }, 400);
  // Names only, never values, so the owner can see which setting the live Worker is missing.
  const missing = ['RESEND_API_KEY', 'EMAIL_FROM', 'BRIEF_TO'].filter((k) => !env[k]);
  if (missing.length) return json({ ok: false, fallback: true, missing, error: 'Sending is not set up yet. Please email the brief instead.' }, 503);
  const m = message(v.brief);
  const r = await fetcher('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.EMAIL_FROM, to: [env.BRIEF_TO], reply_to: v.brief.email, subject: m.subject, text: m.text, html: m.html }),
  });
  if (!r.ok) return json({ ok: false, fallback: true, error: 'The brief could not be sent just now. Please email it instead.' }, 502);
  return json({ ok: true });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/brief' || url.pathname === '/api/brief/') return handleBrief(request, env);
    if (url.pathname === '/api/scan' || url.pathname === '/api/scan/') return handleScan(request, env, fetch, caches.default, ctx);
    return env.ASSETS.fetch(request);
  },
};
