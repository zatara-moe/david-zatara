import { c as createComponent, a as SITE_DESCRIPTION, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, b as addAttribute, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { g as getCollection } from './_astro_content_D49uqt2M.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const posts = await getCollection("blog");
  const tags = [...new Set(posts.flatMap((post) => post.data.tags || []))].sort();
  return renderTemplate`<html lang="en" data-astro-cid-os4i7owy> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `Tags | ${SITE_TITLE}`, "description": SITE_DESCRIPTION, "data-astro-cid-os4i7owy": true })}${renderHead()}</head> <body data-astro-cid-os4i7owy> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-os4i7owy": true })} <main data-astro-cid-os4i7owy> <h1 data-astro-cid-os4i7owy>Tags</h1> <p style="margin-bottom: 2rem; color: var(--color-text-muted);" data-astro-cid-os4i7owy>
Browse articles by topic.
</p> <div class="tags-container" data-astro-cid-os4i7owy> ${tags.map((tag) => renderTemplate`<a${addAttribute(url(`/tags/${tag}`), "href")} class="tag-card" data-astro-cid-os4i7owy>
#${tag} </a>`)} ${tags.length === 0 && renderTemplate`<p style="color: var(--color-text-muted);" data-astro-cid-os4i7owy>No tags found.</p>`} </div> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-os4i7owy": true })} </body></html>`;
}, "/home/claude/zatara-research/src/pages/tags/index.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/tags/index.astro";
const $$url = "/tags";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
        __proto__: null,
        default: $$Index,
        file: $$file,
        url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
