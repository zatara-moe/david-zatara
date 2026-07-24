import { c as createComponent, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, b as addAttribute, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';
import { $ as $$AuthorLink } from './AuthorLink_Bhe0Y2e5.mjs';
import { p as projectsData } from './projects_6KI95FFI.mjs';

const $$Projects = createComponent(($$result, $$props, $$slots) => {
  const projects = projectsData.sort((a, b) => b.year - a.year);
  return renderTemplate`<html lang="en" data-astro-cid-aid3sr62> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `Projects | ${SITE_TITLE}`, "description": "Research Projects", "data-astro-cid-aid3sr62": true })}${renderHead()}</head> <body data-astro-cid-aid3sr62> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-aid3sr62": true })} <main class="projects-section" data-astro-cid-aid3sr62> <div class="projects-hero" data-astro-cid-aid3sr62> <h1 data-astro-cid-aid3sr62>Research Projects</h1> <p data-astro-cid-aid3sr62>Landmark philosophical investigations that have fundamentally shaped the course of Western intellectual history.</p> </div> <div class="projects-grid" data-astro-cid-aid3sr62> ${projects.length > 0 ? projects.map((project) => renderTemplate`<article class="project-card" data-astro-cid-aid3sr62> <div class="project-image" data-astro-cid-aid3sr62> <img${addAttribute(url(`/projects/${project.id}.png`), "src")}${addAttribute(project.title, "alt")} data-astro-cid-aid3sr62> <span class="project-badge" data-astro-cid-aid3sr62>${project.status}</span> </div> <div class="project-content-wrapper" data-astro-cid-aid3sr62> <div class="project-header" data-astro-cid-aid3sr62> <span class="project-year" data-astro-cid-aid3sr62>${project.year > 0 ? project.year : "Classical"}</span> <h3 data-astro-cid-aid3sr62> ${project.link ? renderTemplate`<a${addAttribute(project.link, "href")} target="_blank" data-astro-cid-aid3sr62>${project.title}</a>` : project.title} </h3> </div> <p class="project-description" data-astro-cid-aid3sr62>${project.description}</p> ${project.authors && project.authors.length > 0 && renderTemplate`<div class="project-meta" data-astro-cid-aid3sr62> <span class="meta-label" data-astro-cid-aid3sr62>By:</span> <span class="author-names" data-astro-cid-aid3sr62> ${project.authors.map((authorId, i) => renderTemplate`<span data-astro-cid-aid3sr62> ${renderComponent($$result, "AuthorLink", $$AuthorLink, { "nameOrSlug": authorId, "data-astro-cid-aid3sr62": true })} ${i < project.authors.length - 1 ? ", " : ""} </span>`)} </span> </div>`} ${project.link && renderTemplate`<a${addAttribute(project.link, "href")} target="_blank" class="read-more" data-astro-cid-aid3sr62>
Read More &rarr;
</a>`} </div> </article>`) : renderTemplate`<p data-astro-cid-aid3sr62>No projects found in <code data-astro-cid-aid3sr62>src/data/projects.json</code>.</p>`} </div> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-aid3sr62": true })} </body></html>`;
}, "/home/claude/zatara-research/src/pages/projects.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/projects.astro";
const $$url = "/projects";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Projects,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
