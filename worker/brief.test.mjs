// Tests for POST /api/brief. Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { handleBrief, validate, message, messageV2 } from './index.js';

const good = { type: 'sites', stage: 'new', timing: 'month', budget: '1to5', what: 'A booking page for my practice', goal: 'Patients book without calling', org: 'Lee Physical Therapy', source: 'search', link: 'https://example.com', name: 'Pat Lee', email: 'pat@example.com', dz_extra: '', elapsed: 9000, turnstile: 'tok' };
const req = (body, init = {}) => new Request('https://davidzatara.com/api/brief', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), ...init });
const env = { RESEND_API_KEY: 'k', EMAIL_FROM: 'davidzatara.com <briefs@davidzatara.com>', BRIEF_TO: 'hello@davidzatara.com', TURNSTILE_SECRET: 's' };
function fakeFetch({ turnstile = true, resend = true } = {}) {
  const calls = [];
  const f = async (url, init) => { calls.push({ url, init });
    if (url.includes('siteverify')) return new Response(JSON.stringify({ success: turnstile }));
    if (url.includes('resend')) return new Response('{}', { status: resend ? 200 : 500 });
    throw new Error('unexpected ' + url); };
  f.calls = calls; return f;
}

test('a good brief is emailed to David, with the visitor as reply-to', async () => {
  const f = fakeFetch(); const r = await handleBrief(req(good), env, f); const j = await r.json();
  assert.equal(r.status, 200); assert.equal(j.ok, true);
  const sent = JSON.parse(f.calls.find((c) => c.url.includes('resend')).init.body);
  assert.deepEqual(sent.to, ['hello@davidzatara.com']); assert.equal(sent.reply_to, 'pat@example.com');
  assert.match(sent.subject, /A website that brings in customers · \$1,000 to \$5,000 · Lee Physical Therapy/);
  assert.match(sent.text, /A win would be: Patients book without calling/);
  assert.match(sent.text, /Found David through: Search/);
  assert.match(sent.text, /Budget: \$1,000 to \$5,000/);
});
test('honeypot filled: says ok, sends nothing', async () => {
  const f = fakeFetch(); const j = await (await handleBrief(req({ ...good, dz_extra: 'http://spam' }), env, f)).json();
  assert.equal(j.ok, true); assert.equal(f.calls.length, 0);
});
test('too fast: says ok, sends nothing', async () => {
  const f = fakeFetch(); const j = await (await handleBrief(req({ ...good, elapsed: 800 }), env, f)).json();
  assert.equal(j.ok, true); assert.equal(f.calls.length, 0);
});
test('failed robot check: error, no email', async () => {
  const f = fakeFetch({ turnstile: false }); const r = await handleBrief(req(good), env, f);
  assert.equal(r.status, 400); assert.equal(f.calls.some((c) => c.url.includes('resend')), false);
});
test('no Turnstile secret: other checks still apply and it sends', async () => {
  const f = fakeFetch(); const { TURNSTILE_SECRET, ...e } = env; const j = await (await handleBrief(req({ ...good, turnstile: '' }), e, f)).json();
  assert.equal(j.ok, true); assert.equal(f.calls.filter((c) => c.url.includes('siteverify')).length, 0);
});
test('missing budget, bad email, unknown type, bad link, extra links are rejected', () => {
  assert.match(validate({ ...good, budget: '' }).error, /budget/);
  assert.match(validate({ ...good, email: 'nope' }).error, /email/);
  assert.match(validate({ ...good, type: 'crypto' }).error, /what you need/);
  assert.match(validate({ ...good, link: 'javascript:alert(1)' }).error, /link/);
  assert.match(validate({ ...good, what: 'see http://a.com and http://b.com' }).error, /one link/);
  assert.match(validate({ ...good, name: 'www.spam.com' }).error, /name/);
  assert.match(validate({ ...good, what: 'hi' }).error, /sentence/);
  assert.match(validate({ ...good, source: 'tv' }).error, /found/);
  assert.equal(validate({ ...good, org: '', goal: '', source: '' }).error, undefined);
});
test('HTML in the brief is escaped in the email', async () => {
  const f = fakeFetch(); await handleBrief(req({ ...good, what: '<script>x</script>' }), env, f);
  const sent = JSON.parse(f.calls.find((c) => c.url.includes('resend')).init.body);
  assert.ok(!sent.html.includes('<script>')); assert.ok(sent.html.includes('&lt;script&gt;'));
});
test('email not set up: tells the page to fall back to mailto', async () => {
  const f = fakeFetch(); const r = await handleBrief(req(good), { TURNSTILE_SECRET: 's' }, f); const j = await r.json();
  assert.equal(r.status, 503); assert.equal(j.fallback, true); assert.deepEqual(j.missing, ['RESEND_API_KEY', 'EMAIL_FROM', 'BRIEF_TO']);
});
test('Resend failure: fallback', async () => {
  const j = await (await handleBrief(req(good), env, fakeFetch({ resend: false }))).json();
  assert.equal(j.ok, false); assert.equal(j.fallback, true);
});
test('GET is refused; other paths go to static files', async () => {
  assert.equal((await handleBrief(new Request('https://davidzatara.com/api/brief'), env)).status, 405);
  let served = null; const r = await worker.fetch(new Request('https://davidzatara.com/about/'), { ASSETS: { fetch: (q) => { served = new URL(q.url).pathname; return new Response('page'); } } });
  assert.equal(served, '/about/'); assert.equal(await r.text(), 'page');
});
test('oversized body is refused', async () => {
  const r = await handleBrief(req(good, { headers: { 'Content-Type': 'application/json', 'Content-Length': '20000' } }), env, fakeFetch());
  assert.equal(r.status, 413);
});
test('found on Upwork: no email is sent, and the visitor is pointed back to Upwork', async () => {
  assert.match(validate({ ...good, source: 'upwork' }).error, /Upwork/);
  const f = fakeFetch(); const r = await handleBrief(req({ ...good, source: 'upwork' }), env, f);
  assert.equal(f.calls.filter((c) => c.url.includes('resend')).length, 0);
  assert.notEqual(r.status, 200);
});

const v2 = { v: 2, offer: 'launch', outcome: 'donations', what: 'A page for our food pantry with volunteer signup', feats: { donate: 'now', directory: 'later' }, ready: { copy: 'some', photos: 'yes' }, budget: 'u25', first: 'Sign up to volunteer', date: '2027-03-01', deadline: 'fixed', kind: 'nonprofit', name: 'Pat Lee', email: 'pat@example.com', org: 'Westside Pantry', source: 'search', link: '', dz_extra: '', elapsed: 9000, turnstile: 'tok' };
test('v2: a low-budget nonprofit brief validates, keeps launch and later apart, and drafts a proposal without prices', () => {
  const r = validate(v2); assert.ok(r.brief, r.error);
  assert.deepEqual(r.brief.now, ['donate']); assert.deepEqual(r.brief.later, ['directory']); assert.equal(r.brief.type, 'sites');
  const m = message(r.brief);
  assert.match(m.text, /Needed at launch: Donations or volunteer signup/); assert.match(m.text, /Ideas for later: Searchable directory/);
  assert.match(m.text, /Price: \[David\]/); assert.match(m.text, /first phase/); assert.match(m.subject, /Under \$2,500/);
  assert.match(m.text, /triggers no payment/);
});
test('v2: unknown offer, outcome, feature or date is rejected', () => {
  assert.match(validate({ ...v2, offer: 'x' }).error, /start/);
  assert.match(validate({ ...v2, outcome: 'x' }).error, /help you do/);
  assert.match(validate({ ...v2, feats: { hack: 'now' } }).error, /features/);
  assert.match(validate({ ...v2, feats: { donate: 'maybe' } }).error, /features/);
  assert.match(validate({ ...v2, date: 'tomorrow' }).error, /date/);
});
test('v2: help me choose maps to unsure', () => { assert.equal(validate({ ...v2, offer: 'help' }).brief.type, 'unsure'); });
test('v2: timing chips and a "for later" note reach the email; unknown timing is rejected', () => {
  const r = validate({ ...v2, when: 'soon', laterNote: 'A member login one day', date: '' }); assert.ok(r.brief, r.error);
  const m = messageV2(r.brief);
  assert.match(m.text, /Timing: In 1 to 3 months/); assert.match(m.text, /Ideas for later: Searchable directory\. A member login one day/);
  assert.match(validate({ ...v2, when: 'never' }).error, /timing/);
});
