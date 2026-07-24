import { c as createComponent, a as SITE_DESCRIPTION, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, b as addAttribute, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { g as getCollection } from './_astro_content_D49uqt2M.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';
import { $ as $$FormattedDate } from './FormattedDate_DT04TREv.mjs';

const $$Archive = createComponent(async ($$result, $$props, $$slots) => {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const groupedPosts = posts.reduce((acc, post) => {
    const date = new Date(post.data.pubDate);
    const year = date.getFullYear();
    const month = date.toLocaleString("default", { month: "long" });
    if (!acc[year]) acc[year] = {};
    if (!acc[year][month]) acc[year][month] = [];
    acc[year][month].push(post);
    return acc;
  }, {});
  const years = Object.keys(groupedPosts).map(Number).sort((a, b) => b - a);
  return renderTemplate`<html lang="en" data-astro-cid-qma2cssl> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `Archive | ${SITE_TITLE}`, "description": SITE_DESCRIPTION, "data-astro-cid-qma2cssl": true })}${renderHead()}</head> <body data-astro-cid-qma2cssl> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-qma2cssl": true })} <main data-astro-cid-qma2cssl> <h1 data-astro-cid-qma2cssl>Archive</h1> <p style="margin-bottom: 2rem; color: var(--color-text-muted);" data-astro-cid-qma2cssl>
A chronological list of all published blog posts.
</p> <div class="archive-container" data-astro-cid-qma2cssl> ${years.map((year) => renderTemplate`<div class="year-section" data-astro-cid-qma2cssl> <h2 class="archive-year" data-astro-cid-qma2cssl>${year}</h2> ${Object.entries(groupedPosts[year]).map(([month, monthPosts]) => renderTemplate`<div class="month-section" data-astro-cid-qma2cssl> <h3 class="archive-month" data-astro-cid-qma2cssl>${month}</h3> <ul class="archive-list" data-astro-cid-qma2cssl> ${monthPosts.map((post) => renderTemplate`<li class="archive-item" data-astro-cid-qma2cssl> <span class="archive-date" data-astro-cid-qma2cssl> ${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": post.data.pubDate, "data-astro-cid-qma2cssl": true })} </span> <a${addAttribute(url(`/blog/${post.id}/`), "href")} class="archive-link" data-astro-cid-qma2cssl> ${post.data.title} </a> </li>`)} </ul> </div>`)} </div>`)} ${posts.length === 0 && renderTemplate`<p style="text-align: center; color: var(--color-text-muted);" data-astro-cid-qma2cssl>
No blog posts found.
</p>`} </div> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-qma2cssl": true })} </body></html>`;
}, "/home/claude/zatara-research/src/pages/archive.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/archive.astro";
const $$url = "/archive";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Archive,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
