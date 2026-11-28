// Site scan: GET /api/scan?site=example.com
// Runs Google's PageSpeed Insights (Lighthouse) on the visitor's homepage, as a phone would load it,
// and returns a short, plain-language summary: four scores, the top things to fix and a screenshot.
// No AI and no headless browser of our own: Google runs the test. Nothing is stored except a 24-hour
// cache of each site's result, so repeat scans are instant and don't use up the daily quota.
//
// Setup (required): create a free API key in Google Cloud for the "PageSpeed Insights API", then add it
// as a secret named PSI_KEY (Cloudflare dashboard > Worker > Settings > Variables and secrets).
// Google allows no keyless scans any more (Nov 2026), so until the key is set the page offers to send
// the address to David instead of showing an error.

const PSI = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const CATS = { accessibility: 'Accessibility', performance: 'Speed', seo: 'Search basics', 'best-practices': 'Best practices' };
const DAY = 86400;

// Plain words for the issues people hit most. Anything not listed falls back to Lighthouse's own title.
export const PLAIN = {
  'color-contrast': 'Some text is hard to read against its background',
  'image-alt': 'Images are missing descriptions for people using screen readers',
  'link-name': "Some links don't say where they go",
  'button-name': "Some buttons don't say what they do",
  'label': 'Form fields are missing labels',
  'html-has-lang': "The page doesn't say what language it's in",
  'document-title': 'The page is missing a title',
  'heading-order': 'Headings skip levels, which confuses screen readers',
  'target-size': 'Buttons and links are too small or too close together to tap',
  'tap-targets': 'Buttons and links are too small or too close together to tap',
  'meta-viewport': "The page blocks zooming on phones",
  'aria-allowed-attr': 'Some accessibility labels are set up incorrectly',
  'aria-prohibited-attr': 'Some accessibility labels are set up incorrectly',
  'aria-required-attr': 'Some accessibility labels are missing required details',
  'aria-valid-attr-value': 'Some accessibility labels have invalid values',
  'aria-hidden-focus': 'Hidden parts of the page can still be reached with the keyboard',
  'link-in-text-block': 'Links in text are only shown by color, so some visitors miss them',
  'duplicate-id-aria': 'Some page elements share the same ID, which confuses screen readers',
  'landmark-one-main': 'The page has no main area marked for screen readers',
  'skip-link': "The skip-to-content link doesn't work",
  'tabindex': 'The keyboard order through the page is out of sequence',
  'select-name': 'Drop-down menus are missing labels',
  'input-image-alt': 'Image buttons are missing descriptions',
  'mainthread-work-breakdown': 'The browser has too much work to do while loading',
  'bootup-time': 'Scripts take too long to start up',
  'dom-size': 'The page is built from too many elements',
  'font-display': 'Text stays invisible while fonts load',
  'third-party-summary': 'Outside scripts slow the page down',
  'uses-text-compression': 'Files are sent without compression',
  'uses-long-cache-ttl': 'Returning visitors download the same files again',
  'list': 'Some lists are built in a way screen readers misread',
  'frame-title': 'Embedded frames are missing titles',
  'video-caption': 'Videos are missing captions',
  'largest-contentful-paint': 'The main content takes too long to appear on phones',
  'first-contentful-paint': 'The page stays blank too long on phones',
  'total-blocking-time': 'The page freezes while it loads',
  'cumulative-layout-shift': 'The page jumps around while it loads',
  'speed-index': 'The page fills in slowly on phones',
  'render-blocking-resources': 'Files are holding up the first paint of the page',
  'uses-optimized-images': 'Images are larger than they need to be',
  'modern-image-formats': 'Images could use smaller, modern formats',
  'uses-responsive-images': 'Phones download desktop-sized images',
  'offscreen-images': 'Images below the fold load before they are needed',
  'unused-javascript': 'The page loads code it never uses',
  'unused-css-rules': 'The page loads styles it never uses',
  'server-response-time': 'The server is slow to respond',
  'meta-description': 'The page is missing a search description',
  'link-text': 'Some links say "click here" instead of where they go',
  'is-crawlable': 'Search engines are told not to index the page',
  'robots-txt': 'The robots.txt file has problems',
  'hreflang': 'Language versions of the page are set up incorrectly',
  'is-on-https': 'Parts of the page load without a secure connection',
  'errors-in-console': 'The page shows errors in the browser',
  'image-aspect-ratio': 'Some images are stretched or squashed',
  'deprecations': 'The page uses outdated browser features',
};

const json = (body, status = 200, maxAge = 0) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': maxAge ? `public, max-age=${maxAge}` : 'no-store' },
});

// Turns whatever the visitor typed into a bare hostname, or null if it isn't a public website address.
export function normalizeSite(input) {
  let s = String(input || '').trim().toLowerCase();
  if (!s || s.length > 300) return null;
  if (!/^[a-z]+:\/\//.test(s)) s = 'https://' + s;
  let host;
  try { const u = new URL(s); if (!/^https?:$/.test(u.protocol) || u.username || u.password || u.port) return null; host = u.hostname; } catch { return null; }
  host = host.replace(/\.$/, '');
  if (!/^(?=.{4,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host)) return null; // also rules out IP addresses
  if (/(^|\.)(localhost|local|internal|lan|home|test|example|invalid)$/.test(host)) return null;
  return host;
}

const strip = (t) => String(t || '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/`/g, '').trim().replace(/\.$/, '');
const pct = (x) => (typeof x === 'number' ? Math.round(x * 100) : null);

// Reduces Google's large Lighthouse report to what the page shows. Exported for tests.
export function summarize(host, data) {
  const lr = data && data.lighthouseResult;
  if (!lr || !lr.categories) return null;
  const audits = lr.audits || {};
  const scores = {};
  for (const k of Object.keys(CATS)) scores[k] = pct(lr.categories[k] && lr.categories[k].score);
  const seen = new Set(); const issues = [];
  for (const k of ['accessibility', 'performance', 'seo', 'best-practices']) {
    const refs = ((lr.categories[k] || {}).auditRefs || []).filter((r) => r.weight > 0);
    for (const r of refs) {
      const a = audits[r.id];
      if (!a || seen.has(r.id) || a.score === null || a.score >= 0.9) continue;
      if (['notApplicable', 'manual', 'informative'].includes(a.scoreDisplayMode)) continue;
      seen.add(r.id);
      const count = a.details && Array.isArray(a.details.items) ? a.details.items.length : 0;
      issues.push({ id: r.id, cat: CATS[k], text: PLAIN[r.id] || strip(a.title), count, weight: r.weight * (1 - a.score) * (k === 'accessibility' ? 1.5 : 1) });
    }
  }
  issues.sort((a, b) => b.weight - a.weight);
  const m = (id) => (audits[id] && audits[id].displayValue) || null;
  const shot = audits['final-screenshot'] && audits['final-screenshot'].details && audits['final-screenshot'].details.data;
  return {
    ok: true, site: host, url: lr.finalDisplayedUrl || lr.finalUrl || `https://${host}/`, checkedAt: lr.fetchTime || new Date().toISOString(),
    scores, issues: issues.slice(0, 6).map(({ weight, ...i }) => i), issueCount: issues.length,
    metrics: { lcp: m('largest-contentful-paint'), cls: m('cumulative-layout-shift'), tbt: m('total-blocking-time') },
    shot: typeof shot === 'string' && shot.startsWith('data:image/') && shot.length < 400000 ? shot : null,
  };
}

export async function handleScan(request, env, fetcher = fetch, cache = typeof caches !== 'undefined' ? caches.default : null, ctx = null) {
  if (request.method !== 'GET') return json({ ok: false, error: 'Use the form on /tools.' }, 405);
  const host = normalizeSite(new URL(request.url).searchParams.get('site'));
  if (!host) return json({ ok: false, error: 'Please enter a website address, like yourbusiness.com.' }, 400);

  if (!env || !env.PSI_KEY) return json({ ok: false, fallback: true, site: host, error: "The free check isn't switched on yet. Send your address and David will run it and email you the results." }, 503);

  const key = new Request(`https://davidzatara.com/api/scan-cache/${host}`);
  if (cache) { const hit = await cache.match(key); if (hit) return hit; }

  const q = new URLSearchParams({ url: `https://${host}/`, strategy: 'mobile' });
  for (const c of Object.keys(CATS)) q.append('category', c);
  q.set('key', env.PSI_KEY);
  let r;
  try { r = await fetcher(`${PSI}?${q}`, { headers: { Accept: 'application/json' } }); } catch { r = null; }
  if (!r) return json({ ok: false, error: 'The check could not run just now. Please try again in a minute.' }, 502);
  const data = await r.json().catch(() => null);
  if (!r.ok) {
    const quota = r.status === 429 || /quota/i.test(JSON.stringify((data && data.error) || ''));
    return json({ ok: false, error: quota ? 'A lot of sites are being checked right now. Please try again in a few minutes.' : `We couldn't load ${host}. Check the address and that the site is live, then try again.` }, quota ? 429 : 422);
  }
  const out = summarize(host, data);
  if (!out) return json({ ok: false, error: `We couldn't finish checking ${host}. Please try again.` }, 502);
  const res = json(out, 200, DAY);
  if (cache) { const put = cache.put(key, res.clone()); if (ctx && ctx.waitUntil) ctx.waitUntil(put); else await put; }
  return res;
}
