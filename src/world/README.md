# The illustrated world (preview at /world/)

The new DavidZatara.com experience, built beside the live site so nothing changes for visitors until launch.
Pages under `/world/` are `noindex` and left out of the sitemap.

| What | Where |
|---|---|
| Artwork registry: versions, approval stage, exact screen rectangles | `src/world/art.ts` |
| Optimized artwork files (AVIF and WebP) | `public/world/art/<id>/<version>/` |
| Make those files from the original PNGs | `node scripts/world-art.mjs <folder with the PNGs>` |
| Homepage chapters (text, actions, quiet areas, path anchors, screens) | `src/world/scenes.ts` |
| Categories | `src/world/categories.ts` |
| Projects for the world (reads `src/data/site.ts`, adds categories, kind, status) | `src/world/projects.ts` |
| Styles and tokens | `src/styles/world.css` |
| Layout, header, footer | `src/layouts/World.astro` |
| Components | `src/components/world/` |
| Pages | `src/pages/world/` |

**Swap in corrected artwork:** add the PNG to `scripts/world-art.mjs` with a new version name, run it, then change
`version` (and `screens`, if the rectangles moved) in `src/world/art.ts`. No component changes.

**Open a new category:** fill in its `intro` and `cta` in `categories.ts` and set `built: true`; add its scene to
`scenes.ts` when the artwork is ready. Its page, project list and case studies are generated.
