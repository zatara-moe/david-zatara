import { c as createComponent, a as SITE_DESCRIPTION, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, b as addAttribute, F as Fragment, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { $ as $$Image } from './_astro_assets_pnZmhhSw.mjs';
import { g as getCollection } from './_astro_content_D49uqt2M.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';
import { $ as $$FormattedDate } from './FormattedDate_DT04TREv.mjs';
import { $ as $$AuthorLink } from './AuthorLink_Bhe0Y2e5.mjs';

async function getStaticPaths() {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const pageSize = 4;
  const totalPages = Math.ceil(posts.length / pageSize);
  const paths = [];
  for (let i = 1; i <= totalPages; i++) {
    paths.push({
      params: { page: i === 1 ? void 0 : String(i) },
      props: {
        posts: posts.slice((i - 1) * pageSize, i * pageSize),
        currentPage: i,
        totalPages,
        nextPage: i < totalPages ? i + 1 : null,
        prevPage: i > 1 ? i - 1 : null
      }
    });
  }
  return paths;
}
const $$ = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$;
  const { posts, currentPage, totalPages, nextPage, prevPage } = Astro2.props;
  return renderTemplate`<html lang="en" data-astro-cid-a7wiyce3> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": SITE_TITLE, "description": SITE_DESCRIPTION, "data-astro-cid-a7wiyce3": true })}${renderHead()}</head> <body data-astro-cid-a7wiyce3> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-a7wiyce3": true })} <main data-astro-cid-a7wiyce3> <h1 data-astro-cid-a7wiyce3>Lab News & Updates</h1> <p style="margin-bottom: 2rem; max-width: 700px; color: var(--color-text-muted);" data-astro-cid-a7wiyce3>
Explore our latest research highlights, tutorials, and announcements.
</p> <div class="blog-list" data-astro-cid-a7wiyce3> ${posts.map((post) => renderTemplate`<article class="blog-post-card" data-astro-cid-a7wiyce3> <div class="blog-content" data-astro-cid-a7wiyce3> <h2 class="blog-title" data-astro-cid-a7wiyce3> <a${addAttribute(url(`/blog/${post.id}/`), "href")} data-astro-cid-a7wiyce3>${post.data.title}</a> </h2> <div class="blog-meta" data-astro-cid-a7wiyce3> ${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": post.data.pubDate, "data-astro-cid-a7wiyce3": true })} ${post.data.authors && post.data.authors.length > 0 && renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-a7wiyce3": true }, { "default": async ($$result2) => renderTemplate` <span class="meta-divider" data-astro-cid-a7wiyce3>&bull;</span> ${post.data.authors.map((authorId, i) => renderTemplate`<span data-astro-cid-a7wiyce3> ${renderComponent($$result2, "AuthorLink", $$AuthorLink, { "nameOrSlug": authorId, "data-astro-cid-a7wiyce3": true })} ${i < post.data.authors.length - 1 ? ", " : ""} </span>`)}` })}`} ${post.data.tags && post.data.tags.length > 0 && renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-a7wiyce3": true }, { "default": async ($$result2) => renderTemplate` <span class="meta-divider" data-astro-cid-a7wiyce3>&bull;</span> <span class="blog-tags" style="display: inline-flex; gap: 0.25rem;" data-astro-cid-a7wiyce3> ${post.data.tags.map((tag) => renderTemplate`<a${addAttribute(url(`/tags/${tag}`), "href")} style="text-decoration: none; color: var(--color-accent); font-weight: 600;" data-astro-cid-a7wiyce3>#${tag}</a>`)} </span> ` })}`} </div> <p class="blog-desc" data-astro-cid-a7wiyce3> ${post.data.description} </p> <a${addAttribute(url(`/blog/${post.id}/`), "href")} class="read-more" data-astro-cid-a7wiyce3>Read Article &rarr;</a> </div> <a${addAttribute(url(`/blog/${post.id}/`), "href")} class="blog-thumb" data-astro-cid-a7wiyce3> ${post.data.heroImage ? renderTemplate`${renderComponent($$result, "Image", $$Image, { "width": 560, "height": 315, "src": post.data.heroImage, "alt": post.data.title, "data-astro-cid-a7wiyce3": true })}` : renderTemplate`<img${addAttribute(url(`/blog/${post.id}.png`), "src")}${addAttribute(post.data.title, "alt")} data-astro-cid-a7wiyce3>`} </a> </article>`)} ${posts.length === 0 && renderTemplate`<p style="text-align: center; color: var(--color-text-muted);" data-astro-cid-a7wiyce3>
No blog posts found.
</p>`} </div> ${totalPages > 1 && renderTemplate`<div style="display: flex; justify-content: center; gap: 1rem; margin-top: 3rem;" data-astro-cid-a7wiyce3> ${prevPage ? renderTemplate`<a${addAttribute(url(prevPage === 1 ? "/blog" : `/blog/${prevPage}`), "href")} style="padding: 0.5rem 1rem; border: 1px solid var(--color-border); border-radius: 8px; text-decoration: none; color: var(--color-text-main); font-weight: 500;" data-astro-cid-a7wiyce3>&larr; Previous</a>` : renderTemplate`<span style="padding: 0.5rem 1rem; border: 1px solid var(--color-border); border-radius: 8px; color: var(--color-text-muted); opacity: 0.5; cursor: not-allowed; font-weight: 500;" data-astro-cid-a7wiyce3>&larr; Previous</span>`} <span style="display: flex; align-items: center; font-weight: 600; color: var(--color-text-muted);" data-astro-cid-a7wiyce3>
Page ${currentPage} of ${totalPages} </span> ${nextPage ? renderTemplate`<a${addAttribute(url(`/blog/${nextPage}`), "href")} style="padding: 0.5rem 1rem; border: 1px solid var(--color-border); border-radius: 8px; text-decoration: none; color: var(--color-text-main); font-weight: 500;" data-astro-cid-a7wiyce3>Next &rarr;</a>` : renderTemplate`<span style="padding: 0.5rem 1rem; border: 1px solid var(--color-border); border-radius: 8px; color: var(--color-text-muted); opacity: 0.5; cursor: not-allowed; font-weight: 500;" data-astro-cid-a7wiyce3>Next &rarr;</span>`} </div>`} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-a7wiyce3": true })} </body></html>`;
}, "/home/claude/zatara-research/src/pages/blog/[...page].astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/blog/[...page].astro";
const $$url = "/blog/[...page]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$,
    file: $$file,
    getStaticPaths,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
