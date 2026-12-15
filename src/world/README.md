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

## Second experience concept (`/world/v2/`)

A compact, explorable version built beside the first slice, which stays at `/world/` as the baseline.

- `src/world/campus.ts`: campus destinations. Hit outlines and label pins in the current map art's pixels, plus the agreed
  production slots for the building layers (desktop base plate 3840×1920, mobile 1600×2800).
- `src/components/world/v2/`: `Arrival` (text in the art's quiet area; on phones, on a sky band running into the painted sky),
  `Campus` (interactive directory), `Finder` (Welcome Pavilion service finder), `Terrace` (closing scene), `Studio` (interactive
  objects in the design studio, interchangeable demos), `Art`.
- `src/components/world/demos/`: studio demos (`WireframeDemo`, `DashboardDemo`, `MobileFlowDemo`, `SketchDemo`, each with a
  `preview` and a `full` mode) and interactive case studies on `DemoShell` (`ChurpieDemo`). Register case-study demos in `src/world/demos.ts`.
- Temporary art: A01 (campus map), A02/A01 crops (building postcards), A03 dusk study (terrace), cut by `scripts/world-art.mjs`.
  The reference boards themselves are not changed.
