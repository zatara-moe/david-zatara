import { c as createComponent, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, c as renderTemplate, b as addAttribute } from './prerender_Dvi041MW.mjs';
import { g as getCollection } from './_astro_content_D49uqt2M.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';
import { $ as $$FormattedDate } from './FormattedDate_DT04TREv.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const entries = (await getCollection("research")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const DATA_BADGE = {
    public: "Real public data",
    synthetic: "Illustrative data",
    "client-anonymized": "Client data (anonymized)",
    mixed: "Real + illustrative"
  };
  const sectors = [...new Set(entries.map((e) => e.data.sector).filter(Boolean))];
  return renderTemplate`<html lang="en" data-astro-cid-ynj567il> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `Research | ${SITE_TITLE}`, "description": "Applied data research using public datasets. Methods, findings, and limitations stated openly.", "data-astro-cid-ynj567il": true })}${renderHead()}</head> <body data-astro-cid-ynj567il> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-ynj567il": true })} <main data-astro-cid-ynj567il> <section class="intro" data-astro-cid-ynj567il> <h1 data-astro-cid-ynj567il>Research</h1> <p data-astro-cid-ynj567il>
Applied analysis of real datasets, written up so the method is visible and the
          limitations are stated. Every piece is labeled with where its data came from.
          Where a study includes an interactive dashboard, you can open and explore it directly.
</p> ${sectors.length > 0 && renderTemplate`<ul class="sector-list" data-astro-cid-ynj567il> ${sectors.map((s) => renderTemplate`<li data-astro-cid-ynj567il>${s}</li>`)} </ul>`} </section> ${entries.length === 0 ? renderTemplate`<p class="empty" data-astro-cid-ynj567il>
No research published yet. Studies in progress will appear here.
</p>` : renderTemplate`<ul class="research-list" data-astro-cid-ynj567il> ${entries.map((entry) => renderTemplate`<li class="research-card" data-astro-cid-ynj567il> <a${addAttribute(url(`/research/${entry.id}/`), "href")} data-astro-cid-ynj567il> <div class="card-top" data-astro-cid-ynj567il> <span${addAttribute(`badge badge--${entry.data.dataType}`, "class")} data-astro-cid-ynj567il> ${DATA_BADGE[entry.data.dataType]} </span> ${entry.data.hasDashboard && renderTemplate`<span class="badge badge--dash" data-astro-cid-ynj567il>Interactive dashboard</span>`} ${entry.data.sector && renderTemplate`<span class="sector" data-astro-cid-ynj567il>${entry.data.sector}</span>`} </div> <h2 data-astro-cid-ynj567il>${entry.data.title}</h2> ${entry.data.keyFinding && renderTemplate`<p class="finding" data-astro-cid-ynj567il>${entry.data.keyFinding}</p>`} <p class="desc" data-astro-cid-ynj567il>${entry.data.description}</p> <span class="date" data-astro-cid-ynj567il>${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": entry.data.pubDate, "data-astro-cid-ynj567il": true })}</span> </a> </li>`)} </ul>`} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-ynj567il": true })} </body> </html>`;
}, "/home/claude/zatara-research/src/pages/research/index.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/research/index.astro";
const $$url = "/research";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
