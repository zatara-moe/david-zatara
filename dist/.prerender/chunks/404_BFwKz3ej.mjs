import { c as createComponent, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, b as addAttribute, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en" data-astro-cid-zetdm5md> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `404 | ${SITE_TITLE}`, "description": "The page you requested could not be found.", "data-astro-cid-zetdm5md": true })}${renderHead()}</head> <body data-astro-cid-zetdm5md> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-zetdm5md": true })} <main data-astro-cid-zetdm5md> <section class="not-found-wrap" data-astro-cid-zetdm5md> <div class="not-found-chip" data-astro-cid-zetdm5md>Page Not Found</div> <div class="not-found-grid" data-astro-cid-zetdm5md> <div data-astro-cid-zetdm5md> <p class="code" data-astro-cid-zetdm5md>404</p> <h1 class="title" data-astro-cid-zetdm5md>You have wandered off the syllabus.</h1> <p class="desc" data-astro-cid-zetdm5md>
The page you requested does not exist, may have been moved, or the link is outdated.
              Use one of the shortcuts below to continue exploring.
</p> <div class="actions" data-astro-cid-zetdm5md> <a class="btn"${addAttribute(url("/"), "href")} data-astro-cid-zetdm5md>Return Home</a> <a class="btn btn-outline"${addAttribute(url("/blog"), "href")} data-astro-cid-zetdm5md>Read the Blog</a> </div> </div> <aside class="suggest" data-astro-cid-zetdm5md> <h3 data-astro-cid-zetdm5md>Quick Destinations</h3> <ul data-astro-cid-zetdm5md> <li data-astro-cid-zetdm5md><a${addAttribute(url("/publications"), "href")} data-astro-cid-zetdm5md>Publications</a></li> <li data-astro-cid-zetdm5md><a${addAttribute(url("/projects"), "href")} data-astro-cid-zetdm5md>Projects</a></li> <li data-astro-cid-zetdm5md><a${addAttribute(url("/research"), "href")} data-astro-cid-zetdm5md>Research</a></li> <li data-astro-cid-zetdm5md><a${addAttribute(url("/blog"), "href")} data-astro-cid-zetdm5md>News</a></li> <li data-astro-cid-zetdm5md><a${addAttribute(url("/about"), "href")} data-astro-cid-zetdm5md>About</a></li> </ul> </aside> </div> </section> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-zetdm5md": true })} </body></html>`;
}, "/home/claude/zatara-research/src/pages/404.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$404,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
