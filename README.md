# davidzatara.com

Personal site for David Zatara — process analysis and improvement.

Built on [Astro Scholar](https://github.com/shravanngoswamii/astro-scholar) by Shravan Goswami (MIT).

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Where content lives

| What | Where |
|---|---|
| Research / methods notes | `src/data/publications.bib` |
| Case studies | `src/data/projects.json` |
| Notes (blog) | `src/content/blog/*.md` |
| Bio, contact, social links | `src/consts.ts` |
| Author record | `src/data/authors.json` |
| Services page | `src/pages/services.astro` |
| About page | `src/pages/about.astro` |

## Adding a note

Create `src/content/blog/some-slug.md`:

```yaml
---
title: 'Title'
description: 'One or two sentences.'
pubDate: '2026-01-15'
authors: ['david-zatara']
tags: ['methods']
toc: true
---
```

Tags generate their own pages automatically. The archive and RSS feed pick
new posts up with no further wiring.

## Adding a case study

Append an object to `src/data/projects.json`. `id`, `title`, `description`,
`year`, and `status` are required. OG images are generated per project at
`/projects/{id}.png`.

## Notes

- `CV_URL` in `src/consts.ts` is empty, which hides the CV link in the header
  and footer. Set it to a PDF path to show it.
- Search is built by Pagefind during `npm run build`; it does not work in
  `astro dev`.
- Site URL and base path are set in `astro.config.mjs`.
