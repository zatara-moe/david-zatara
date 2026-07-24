import { c as createComponent, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, c as renderTemplate, b as addAttribute } from './prerender_Dvi041MW.mjs';
import { g as getCollection } from './_astro_content_D49uqt2M.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';
import { $ as $$FormattedDate } from './FormattedDate_DT04TREv.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const entries = (await getCollection("casestudies")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  return renderTemplate`<html lang="en" data-astro-cid-pkn3y5uz> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `Case Studies | ${SITE_TITLE}`, "description": "Client engagements: the problem, the approach, and what changed.", "data-astro-cid-pkn3y5uz": true })}${renderHead()}</head> <body data-astro-cid-pkn3y5uz> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-pkn3y5uz": true })} <main data-astro-cid-pkn3y5uz> <section class="intro" data-astro-cid-pkn3y5uz> <h1 data-astro-cid-pkn3y5uz>Case Studies</h1> <p data-astro-cid-pkn3y5uz>
Engagement write-ups: what the problem was, how it was approached, and what
          actually changed. Client details are anonymized unless permission was given.
</p> </section> ${entries.length === 0 ? renderTemplate`<p class="empty" data-astro-cid-pkn3y5uz>No case studies published yet.</p>` : renderTemplate`<ul class="cs-list" data-astro-cid-pkn3y5uz> ${entries.map((entry) => renderTemplate`<li class="cs-card" data-astro-cid-pkn3y5uz> <a${addAttribute(url(`/casestudies/${entry.id}/`), "href")} data-astro-cid-pkn3y5uz> ${entry.data.sector && renderTemplate`<span class="sector" data-astro-cid-pkn3y5uz>${entry.data.sector}</span>`} <h2 data-astro-cid-pkn3y5uz>${entry.data.title}</h2> ${entry.data.outcome && renderTemplate`<p class="outcome" data-astro-cid-pkn3y5uz>${entry.data.outcome}</p>`} <p class="desc" data-astro-cid-pkn3y5uz>${entry.data.description}</p> <span class="date" data-astro-cid-pkn3y5uz>${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": entry.data.pubDate, "data-astro-cid-pkn3y5uz": true })}</span> </a> </li>`)} </ul>`} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-pkn3y5uz": true })} </body> </html>`;
}, "/home/claude/zatara-research/src/pages/casestudies/index.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/casestudies/index.astro";
const $$url = "/casestudies";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
