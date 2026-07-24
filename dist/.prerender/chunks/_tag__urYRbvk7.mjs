import { c as createComponent, a as SITE_DESCRIPTION, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, b as addAttribute, F as Fragment, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { $ as $$Image } from './_astro_assets_pnZmhhSw.mjs';
import { g as getCollection } from './_astro_content_D49uqt2M.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';
import { $ as $$FormattedDate } from './FormattedDate_DT04TREv.mjs';
import { $ as $$AuthorLink } from './AuthorLink_Bhe0Y2e5.mjs';

async function getStaticPaths() {
  const posts = await getCollection("blog");
  const tags = [...new Set(posts.flatMap((post) => post.data.tags || []))];
  return tags.map((tag) => ({
    params: { tag },
    props: {
      posts: posts.filter((post) => post.data.tags?.includes(tag)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    }
  }));
}
const $$tag = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$tag;
  const { tag } = Astro2.params;
  const { posts } = Astro2.props;
  return renderTemplate`<html lang="en" data-astro-cid-tge3q7ae> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `Posts tagged "${tag}" | ${SITE_TITLE}`, "description": SITE_DESCRIPTION, "data-astro-cid-tge3q7ae": true })}${renderHead()}</head> <body data-astro-cid-tge3q7ae> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-tge3q7ae": true })} <main data-astro-cid-tge3q7ae> <h1 data-astro-cid-tge3q7ae>Posts tagged "${tag}"</h1> <p style="margin-bottom: 2rem; max-width: 700px; color: var(--color-text-muted);" data-astro-cid-tge3q7ae> <a${addAttribute(url("/tags"), "href")} style="color: var(--color-accent); text-decoration: none;" data-astro-cid-tge3q7ae>&larr; Back to all tags</a> </p> <div class="blog-list" data-astro-cid-tge3q7ae> ${posts.map((post) => renderTemplate`<article class="blog-post-card" data-astro-cid-tge3q7ae> <div class="blog-content" data-astro-cid-tge3q7ae> <h2 class="blog-title" data-astro-cid-tge3q7ae> <a${addAttribute(url(`/blog/${post.id}/`), "href")} data-astro-cid-tge3q7ae>${post.data.title}</a> </h2> <div class="blog-meta" data-astro-cid-tge3q7ae> ${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": post.data.pubDate, "data-astro-cid-tge3q7ae": true })} ${post.data.authors && post.data.authors.length > 0 && renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-tge3q7ae": true }, { "default": async ($$result2) => renderTemplate` <span class="meta-divider" data-astro-cid-tge3q7ae>&bull;</span> ${post.data.authors.map((authorId, i) => renderTemplate`<span data-astro-cid-tge3q7ae> ${renderComponent($$result2, "AuthorLink", $$AuthorLink, { "nameOrSlug": authorId, "data-astro-cid-tge3q7ae": true })} ${i < post.data.authors.length - 1 ? ", " : ""} </span>`)}` })}`} ${post.data.tags && post.data.tags.length > 0 && renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-tge3q7ae": true }, { "default": async ($$result2) => renderTemplate` <span class="meta-divider" data-astro-cid-tge3q7ae>&bull;</span> <span class="blog-tags" style="display: inline-flex; gap: 0.25rem;" data-astro-cid-tge3q7ae> ${post.data.tags.map((t) => renderTemplate`<a${addAttribute(url(`/tags/${t}`), "href")} style="text-decoration: none; color: var(--color-accent); font-weight: 600;" data-astro-cid-tge3q7ae>#${t}</a>`)} </span> ` })}`} </div> <p class="blog-desc" data-astro-cid-tge3q7ae> ${post.data.description} </p> <a${addAttribute(url(`/blog/${post.id}/`), "href")} class="read-more" data-astro-cid-tge3q7ae>Read Article &rarr;</a> </div> <a${addAttribute(url(`/blog/${post.id}/`), "href")} class="blog-thumb" data-astro-cid-tge3q7ae> ${post.data.heroImage ? renderTemplate`${renderComponent($$result, "Image", $$Image, { "width": 560, "height": 315, "src": post.data.heroImage, "alt": post.data.title, "data-astro-cid-tge3q7ae": true })}` : renderTemplate`<img${addAttribute(url(`/blog/${post.id}.png`), "src")}${addAttribute(post.data.title, "alt")} data-astro-cid-tge3q7ae>`} </a> </article>`)} </div> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-tge3q7ae": true })} </body></html>`;
}, "/home/claude/zatara-research/src/pages/tags/[tag].astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/tags/[tag].astro";
const $$url = "/tags/[tag]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
        __proto__: null,
        default: $$tag,
        file: $$file,
        getStaticPaths,
        url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
