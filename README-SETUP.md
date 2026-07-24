# David Zatara — Research Site

Astro Scholar theme adapted into an IMRaD research and case study platform.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Structure

```
src/content/research/      IMRaD research pieces (.md or .mdx)
src/content/casestudies/   Client engagement write-ups
src/content/blog/          Short notes / commentary (optional)
public/dashboards/         Standalone dashboard HTML files
src/components/
  ResearchMeta.astro       Renders the data-type badge + limitations
  Dashboard.astro          Embeds a dashboard inside an article
```

## Publishing a research piece

1. Copy `src/content/research/imrad-template.mdx` to a new file.
2. Fill in the frontmatter. `dataType` is **required** — it drives the honesty badge.
3. Write under the IMRaD headings: Introduction, Methods, Results, Discussion.
4. Drop dashboards into `public/dashboards/` and embed them.

### dataType values

| Value | Use when | Badge |
|---|---|---|
| `public` | Computed from public datasets | green |
| `client-anonymized` | Real client data, identifiers removed | green |
| `synthetic` | Illustrative figures, demonstrating method | amber |
| `mixed` | Some real, some illustrative | blue |

Never omit or misstate this. A reader who discovers that "findings" were invented
loses trust in everything else on the site, and it is the one failure mode that is
not recoverable.

## Embedding a dashboard

Put the self-contained HTML file in `public/dashboards/`, then in an `.mdx` file:

```mdx
import Dashboard from '../../components/Dashboard.astro';

<Dashboard
  src="/dashboards/senior-living-board-report.html"
  title="Senior Living Board Report"
  height={900}
  caption="Figure 1. Staffing hours per resident day against CMS star ratings."
/>
```

The dashboard is sandboxed in an iframe, breaks out of the prose column for width,
and always offers a full-screen link.

## Before going live

Theme placeholder content has already been removed. What remains is yours to fill:

- [ ] `astro.config.mjs` — set `site` to your real domain (currently `davidzatara.com`)
- [ ] `src/consts.ts` — real email, LinkedIn, GitHub (currently `hello@example.com`)
- [ ] `src/data/authors.json` — real headshot; replace `/avatar-placeholder.svg`
- [ ] `public/favicon.svg` — replace with your own
- [ ] Add `cv.pdf` to `public/` or remove `CV_URL` from `consts.ts`
- [ ] `src/data/publications.bib` — empty; add entries as you publish externally
- [ ] Delete both template files once real content exists

### Pages you may not need

`/projects`, `/publications`, `/archive`, `/tags`, and `/blog` are inherited from the
theme and still work. Keep the ones you will use and delete the rest from
`src/pages/` plus their nav links in `Header.astro` and `Footer.astro`.

## Deploy

Static output. Netlify or Vercel: connect the repo, build command `npm run build`,
publish directory `dist`. Both free for this.

Note: OG image generation fetches a Google font at build time. It fails in
restricted network sandboxes but works on normal hosts.
