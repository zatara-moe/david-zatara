# davidzatara.com

**What it is:** The portfolio site of David Zatara, product developer.

**Who it's for:** Clients and partners who want to see what's been built before reaching out: case studies, live sites and interactive demos instead of a list of skills.

**Live:** [davidzatara.com](https://davidzatara.com)

Built by [David Zatara](https://davidzatara.com).

---

*The notes below are for maintaining the project.*

The personal site of David Zatara: engineer, data scientist and product designer.

## Where to change things

| What | File |
|---|---|
| All words on the site (projects, case studies, habits, bios, questions) | `src/data/site.ts` |
| Screenshots of each site, shown in the slider, galleries and mosaic | `public/shots/` |
| Colors, fonts and spacing | `src/styles/global.css` |
| Header, footer and page tags for search | `src/layouts/Base.astro` |
| Search titles, descriptions and the three questions on each case study | `src/data/seo.ts` |
| Pages on other sites about David (his profile links, `sameAs`) | `SITE.sameAs` in `src/data/site.ts` |
| Which crawlers may read the site | `public/robots.txt` |
| Website logos | `public/icons/` |
| David's photo | `public/david-zatara.jpg` |
| Old links that now point somewhere new | `public/_redirects` |
| Cloudflare hosting settings (keep this file, or the deploy breaks) | `wrangler.jsonc` |
| Summary for AI tools | `public/llms.txt` |

## Pages

- `/` home
- `/work/` featured work, and one case study per featured project, such as `/work/neighbor-radio/` (the list is `FEATURED` in `src/data/site.ts`; other sites link to hopeforamericans.net)
- `/story/`
- `/how-he-works/` the four habits and the skills, with the work that proves each
- `/press/` bio in three lengths, headshot, logos, how to cite

Vercel builds the site on its own after every change on GitHub. No terminal needed.

## The project brief form (/start)

The planner on /start sends each brief to `hello@davidzatara.com` through a small Cloudflare Worker (`worker/index.js`, route `POST /api/brief`). Every other address is still a plain static file.

Spam is filtered before anything is sent: a hidden field bots fill in, a minimum of 4 seconds on the page, Cloudflare Turnstile (once set up), and strict checks on every answer. Budget, name and email are required. Nothing is stored, and the visitor never gets an email from the site, so it can't be used to spam anyone.

**One-time setup**

1. **Resend:** add and verify `davidzatara.com` in Resend (the same way neighbortable.org is), create an API key, then run `npx wrangler secret put RESEND_API_KEY` and paste the key. Briefs come from `briefs@davidzatara.com`; change `EMAIL_FROM` or `BRIEF_TO` in `wrangler.jsonc` if you like.
2. **Turnstile (recommended):** in Cloudflare, go to Turnstile → Add widget, hostname `davidzatara.com`, mode Managed. Put the **site key** in `src/data/site.ts` (`turnstileSiteKey`) and run `npx wrangler secret put TURNSTILE_SECRET` with the **secret key**.
3. Push from GitHub Desktop as usual.

Until step 1 is done, the Send button tells visitors that sending isn't set up yet and offers to open the brief in their email instead, so no brief is lost.

**Test it:** `npm test` runs the Worker tests (good brief, spam trap, too fast, robot check, bad answers, email failures).
