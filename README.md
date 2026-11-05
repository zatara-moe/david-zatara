# davidzatara.com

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
