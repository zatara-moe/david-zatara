import { c as createComponent, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, F as Fragment, c as renderTemplate, b as addAttribute } from './prerender_Dvi041MW.mjs';
import { $ as $$BaseHead, a as $$Header, b as $$Footer, r as renderScript } from './Header_B69QVhQd.mjs';
import { $ as $$AuthorLink } from './AuthorLink_Bhe0Y2e5.mjs';

const bibFileRaw = "% Publications and external writing.\n% Add entries here as work is published. The Publications page reads this file.\n%\n% Example format:\n% @article{key2026,\n%   title   = {Title of the piece},\n%   author  = {Zatara, David},\n%   journal = {Where it appeared},\n%   year    = {2026},\n%   url     = {https://example.com}\n% }\n";

const $$Publications = createComponent(async ($$result, $$props, $$slots) => {
  function parseBibTeX(input) {
    const entries = [];
    const rawEntries = input.split(/@(\w+)\s*\{/g).slice(1);
    for (let i = 0; i < rawEntries.length; i += 2) {
      const type = rawEntries[i].trim();
      const body = rawEntries[i + 1];
      if (!body) continue;
      const keyMatch = body.match(/^\s*([^,]+),/);
      const key = keyMatch ? keyMatch[1].trim() : "unknown";
      const fields = { title: "Untitled", year: "0000" };
      const fieldRegex = /(\w+)\s*=\s*(?:\{((?:[^{}]|{[^{}]*})*)\}|"((?:[^"]|\\")*)"|(\d+))/g;
      let match;
      while ((match = fieldRegex.exec(body)) !== null) {
        const fieldKey = match[1].toLowerCase();
        const val = match[2] || match[3] || match[4] || "";
        fields[fieldKey] = val.replace(/\s+/g, " ").trim();
      }
      let authors = [];
      if (fields.author) {
        authors = fields.author.split(/\s+and\s+/i).map((str) => {
          const parts = str.split(",");
          if (parts.length > 1) {
            return { first: parts[1].trim(), last: parts[0].trim() };
          } else {
            const names = str.trim().split(" ");
            const last = names.pop() || "";
            const first = names.join(" ");
            return { first, last };
          }
        });
      }
      entries.push({ type, key, fields, authors });
    }
    return entries;
  }
  const publications = parseBibTeX(bibFileRaw).sort((a, b) => {
    return (parseInt(b.fields.year) || 0) - (parseInt(a.fields.year) || 0);
  });
  const formatAuthor = (auth) => {
    return auth.first ? `${auth.first} ${auth.last}` : auth.last;
  };
  return renderTemplate`<html lang="en"> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `Publications | ${SITE_TITLE}`, "description": "Academic Publications" })}${renderHead()}</head> <body> ${renderComponent($$result, "Header", $$Header, {})} <main> <h1>Publications</h1> <p>Selected peer-reviewed publications.</p> <div class="publication-list"> ${publications.map((entry) => renderTemplate`<article class="publication-item"> <span class="pub-title"> ${entry.fields.title.replace(/[{}]/g, "")} </span> <div class="pub-authors"> ${entry.authors && entry.authors.map((auth, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "AuthorLink", $$AuthorLink, { "nameOrSlug": formatAuthor(auth) })} ${i < entry.authors.length - 1 ? ", " : ""}` })}`)} </div> <div class="pub-venue"> ${(entry.fields.journal || entry.fields.booktitle || entry.fields.publisher || entry.fields.school || "Preprint").replace(/[{}]/g, "")} ${entry.fields.year && renderTemplate`<span> (${entry.fields.year})</span>`} </div> <div class="pub-links" style="margin-top: 0.5rem; font-size: 0.9rem;"> ${entry.fields.pdf ? renderTemplate`<a${addAttribute(entry.fields.pdf, "href")} target="_blank" class="btn-outline" style="padding: 2px 6px; font-size: 0.8rem;">
PDF
</a>` : entry.fields.url ? renderTemplate`<a${addAttribute(entry.fields.url, "href")} target="_blank" class="btn-outline" style="padding: 2px 6px; font-size: 0.8rem;">
URL
</a>` : null} ${entry.fields.doi && renderTemplate`<a${addAttribute(`https://doi.org/${entry.fields.doi}`, "href")} target="_blank" style="margin-left: 0.5rem;">DOI</a>`} <details name="bibtex" style="display: inline-block; margin-left: 0.5rem;"> <summary style="font-size: 0.8rem; cursor: pointer; color: var(--color-accent);">BibTeX</summary> <div class="bibtex-panel" style="position: absolute; background-color: var(--color-bg-offset); border: 1px solid var(--color-border); color: var(--color-text-main); padding: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border-radius: 8px; z-index: 10; width: 300px; max-height: 250px; overflow-y: auto; overflow-x: auto; margin-top: 0.5rem;"> <div style="display: flex; justify-content: flex-end; margin-bottom: 8px;"> <button class="copy-bibtex-btn"${addAttribute(`@${entry.type}{${entry.key},
  title={${entry.fields.title}},
  author={${entry.fields.author || ""}},
  year={${entry.fields.year}}
}`, "data-bibtex")} style="background: none; border: none; cursor: pointer; color: var(--color-text-muted); font-size: 0.75rem; display: flex; align-items: center; gap: 4px; padding: 0;"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> <span class="copy-text">Copy</span> </button> </div> <pre style="margin: 0; font-size: 0.7rem; white-space: pre-wrap; word-break: break-all;">${`@${entry.type}{${entry.key},
  title={${entry.fields.title}},
  author={${entry.fields.author || ""}},
  year={${entry.fields.year}}
}`}</pre> </div> </details> </div> </article>`)} ${publications.length === 0 && renderTemplate`<p>No publications found.</p>`} </div> </main> ${renderComponent($$result, "Footer", $$Footer, {})} ${renderScript($$result, "/home/claude/zatara-research/src/pages/publications.astro?astro&type=script&index=0&lang.ts")} </body> </html>`;
}, "/home/claude/zatara-research/src/pages/publications.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/publications.astro";
const $$url = "/publications";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Publications,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
