// Tests for the site scan (worker/scan.js). Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSite, summarize, handleScan } from './scan.js';

test('accepts the ways people type a domain', () => {
  assert.equal(normalizeSite('Example.org'), 'example.org');
  assert.equal(normalizeSite(' https://www.example.org/about?x=1 '), 'www.example.org');
  assert.equal(normalizeSite('http://shop.example.co.uk'), 'shop.example.co.uk');
});

test('refuses addresses that are not public websites', () => {
  for (const bad of ['', 'localhost', '127.0.0.1', 'http://10.0.0.1', 'intranet.local', 'a', 'https://user:pw@example.org', 'example.org:8080', 'ftp://example.org', 'not a site']) {
    assert.equal(normalizeSite(bad), null, bad);
  }
});

const report = {
  lighthouseResult: {
    finalDisplayedUrl: 'https://example.org/', fetchTime: '2026-11-28T20:00:00.000Z',
    categories: {
      accessibility: { score: 0.72, auditRefs: [{ id: 'color-contrast', weight: 7 }, { id: 'image-alt', weight: 10 }, { id: 'document-title', weight: 7 }] },
      performance: { score: 0.41, auditRefs: [{ id: 'largest-contentful-paint', weight: 25 }] },
      seo: { score: 0.9, auditRefs: [{ id: 'meta-description', weight: 1 }] },
      'best-practices': { score: 1, auditRefs: [] },
    },
    audits: {
      'color-contrast': { score: 0, scoreDisplayMode: 'binary', title: 'Background and foreground colors do not have a sufficient contrast ratio.', details: { items: [1, 2, 3] } },
      'image-alt': { score: 0, scoreDisplayMode: 'binary', title: 'Image elements do not have [alt] attributes', details: { items: [1] } },
      'document-title': { score: 1, scoreDisplayMode: 'binary', title: 'Has a title' },
      'largest-contentful-paint': { score: 0.2, scoreDisplayMode: 'numeric', title: 'LCP', displayValue: '6.1 s' },
      'meta-description': { score: 0, scoreDisplayMode: 'binary', title: 'Document does not have a meta description' },
      'final-screenshot': { details: { data: 'data:image/jpeg;base64,AAAA' } },
    },
  },
};

test('summarizes a report into scores and plain-language issues', () => {
  const s = summarize('example.org', report);
  assert.deepEqual(s.scores, { accessibility: 72, performance: 41, seo: 90, 'best-practices': 100 });
  assert.equal(s.issues.length, 4);
  assert.equal(s.issues.find((i) => i.id === 'color-contrast').text, 'Some text is hard to read against its background');
  assert.equal(s.issues.find((i) => i.id === 'color-contrast').count, 3);
  assert.ok(!s.issues.some((i) => i.id === 'document-title'), 'passing checks are left out');
  assert.equal(s.metrics.lcp, '6.1 s');
  assert.equal(s.shot, 'data:image/jpeg;base64,AAAA');
});

const req = (site) => new Request(`https://davidzatara.com/api/scan?site=${encodeURIComponent(site)}`);

test('rejects a bad address without calling Google', async () => {
  let called = false;
  const r = await handleScan(req('localhost'), {}, async () => { called = true; }, null);
  assert.equal(r.status, 400); assert.equal(called, false);
});

test('returns the summary and asks for mobile, all four categories and the key', async () => {
  let asked;
  const r = await handleScan(req('example.org'), { PSI_KEY: 'k' }, async (u) => { asked = new URL(u); return new Response(JSON.stringify(report), { status: 200 }); }, null);
  const j = await r.json();
  assert.equal(r.status, 200); assert.equal(j.site, 'example.org');
  assert.equal(asked.searchParams.get('url'), 'https://example.org/');
  assert.equal(asked.searchParams.get('strategy'), 'mobile');
  assert.equal(asked.searchParams.getAll('category').length, 4);
  assert.equal(asked.searchParams.get('key'), 'k');
});

test('without a key, offers to send the address instead of calling Google', async () => {
  let called = false;
  const r = await handleScan(req('example.org'), {}, async () => { called = true; }, null);
  const j = await r.json();
  assert.equal(r.status, 503); assert.equal(j.fallback, true); assert.equal(j.site, 'example.org'); assert.equal(called, false);
});

test('explains when a site cannot be loaded, and when the quota runs out', async () => {
  const down = await handleScan(req('example.org'), { PSI_KEY: 'k' }, async () => new Response(JSON.stringify({ error: { message: 'FAILED_DOCUMENT_REQUEST' } }), { status: 500 }), null);
  assert.equal(down.status, 422); assert.match((await down.json()).error, /couldn't load example\.org/);
  const busy = await handleScan(req('example.org'), { PSI_KEY: 'k' }, async () => new Response(JSON.stringify({ error: { message: 'Quota exceeded' } }), { status: 429 }), null);
  assert.equal(busy.status, 429);
});
