import { c as createComponent } from './consts_Brcob_We.mjs';
import 'piccolore';
import { m as maybeRenderHead, b as addAttribute, c as renderTemplate, s as spreadAttributes, r as renderComponent, d as renderSlot, F as Fragment, a as renderHead } from './prerender_Dvi041MW.mjs';
import { $ as $$Image } from './_astro_assets_pnZmhhSw.mjs';
import { r as renderScript, u as url, b as $$Footer, a as $$Header, $ as $$BaseHead } from './Header_B69QVhQd.mjs';
import { $ as $$AuthorLink } from './AuthorLink_Bhe0Y2e5.mjs';
import { $ as $$FormattedDate } from './FormattedDate_DT04TREv.mjs';
import 'clsx';

const $$TableOfContents = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$TableOfContents;
  const { headings, mobile = false, open = false } = Astro2.props;
  const toc = headings.filter(
    (heading) => heading.depth > 1 && heading.depth < 4
  );
  return renderTemplate`${!mobile && toc.length > 0 && renderTemplate`${maybeRenderHead()}<nav class="toc-container" data-astro-cid-xvrfupwn><div class="toc-inner" data-astro-cid-xvrfupwn><h2 class="toc-title" data-astro-cid-xvrfupwn>Table of Contents</h2><ul class="toc-list" data-astro-cid-xvrfupwn>${toc.map((heading) => renderTemplate`<li${addAttribute(`toc-item depth-${heading.depth}`, "class")} data-astro-cid-xvrfupwn><a${addAttribute(`#${heading.slug}`, "href")} data-astro-cid-xvrfupwn>${heading.text}</a></li>`)}</ul></div></nav>`}${mobile && toc.length > 0 && renderTemplate`<details class="toc-mobile-details"${spreadAttributes(open ? { open: true } : {})} data-astro-cid-xvrfupwn><summary class="toc-mobile-summary" data-astro-cid-xvrfupwn>
Table of Contents
<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-chevron-down" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-xvrfupwn><path stroke="none" d="M0 0h24v24H0z" fill="none" data-astro-cid-xvrfupwn></path><polyline points="6 9 12 15 18 9" data-astro-cid-xvrfupwn></polyline></svg></summary><nav class="toc-mobile-content" data-astro-cid-xvrfupwn><ul class="toc-list-mobile" data-astro-cid-xvrfupwn>${toc.map((heading) => renderTemplate`<li${addAttribute(`toc-item-mobile depth-${heading.depth}`, "class")} data-astro-cid-xvrfupwn><a${addAttribute(`#${heading.slug}`, "href")} data-astro-cid-xvrfupwn>${heading.text}</a></li>`)}</ul></nav></details>`}${renderScript($$result, "/home/claude/zatara-research/src/components/TableOfContents.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/claude/zatara-research/src/components/TableOfContents.astro", void 0);

const $$ResearchMeta = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$ResearchMeta;
  const {
    dataType,
    dataSource,
    dataSourceUrl,
    methods = [],
    lastAnalyzed,
    limitations,
    reproducibleUrl,
    keyFinding
  } = Astro2.props;
  const DATA_TYPE_LABELS = {
    public: {
      label: "Real public data",
      note: "Findings are computed from publicly available datasets.",
      tone: "verified"
    },
    synthetic: {
      label: "Illustrative data",
      note: "Figures are synthetic and shown to demonstrate method, not to report real-world results.",
      tone: "caution"
    },
    "client-anonymized": {
      label: "Client data (anonymized)",
      note: "Based on real engagement data. Identifying details removed.",
      tone: "verified"
    },
    mixed: {
      label: "Mixed: real + illustrative",
      note: "Some figures come from public data; others are illustrative. Each is labeled in context.",
      tone: "mixed"
    }
  };
  const badge = DATA_TYPE_LABELS[dataType];
  return renderTemplate`${maybeRenderHead()}<aside class="research-meta" aria-label="Research metadata" data-astro-cid-sgm43s25> ${keyFinding && renderTemplate`<div class="key-finding" data-astro-cid-sgm43s25> <span class="key-finding__label" data-astro-cid-sgm43s25>Key finding</span> <p data-astro-cid-sgm43s25>${keyFinding}</p> </div>`} <div class="meta-grid" data-astro-cid-sgm43s25> <div${addAttribute(`meta-item meta-item--badge meta-item--${badge.tone}`, "class")} data-astro-cid-sgm43s25> <span class="meta-label" data-astro-cid-sgm43s25>Data</span> <span class="meta-value" data-astro-cid-sgm43s25>${badge.label}</span> <span class="meta-note" data-astro-cid-sgm43s25>${badge.note}</span> </div> ${dataSource && renderTemplate`<div class="meta-item" data-astro-cid-sgm43s25> <span class="meta-label" data-astro-cid-sgm43s25>Source</span> <span class="meta-value" data-astro-cid-sgm43s25> ${dataSourceUrl ? renderTemplate`<a${addAttribute(dataSourceUrl, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-sgm43s25>${dataSource}</a>` : dataSource} </span> </div>`} ${methods.length > 0 && renderTemplate`<div class="meta-item" data-astro-cid-sgm43s25> <span class="meta-label" data-astro-cid-sgm43s25>Methods</span> <span class="meta-value" data-astro-cid-sgm43s25>${methods.join(", ")}</span> </div>`} ${lastAnalyzed && renderTemplate`<div class="meta-item" data-astro-cid-sgm43s25> <span class="meta-label" data-astro-cid-sgm43s25>Analysis run</span> <span class="meta-value" data-astro-cid-sgm43s25>${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": lastAnalyzed, "data-astro-cid-sgm43s25": true })}</span> </div>`} ${reproducibleUrl && renderTemplate`<div class="meta-item" data-astro-cid-sgm43s25> <span class="meta-label" data-astro-cid-sgm43s25>Reproduce</span> <span class="meta-value" data-astro-cid-sgm43s25> <a${addAttribute(reproducibleUrl, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-sgm43s25>Code and queries</a> </span> </div>`} </div> ${limitations && renderTemplate`<details class="limitations" data-astro-cid-sgm43s25> <summary data-astro-cid-sgm43s25>What this analysis cannot tell you</summary> <p data-astro-cid-sgm43s25>${limitations}</p> </details>`} </aside>`;
}, "/home/claude/zatara-research/src/components/ResearchMeta.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$BlogPost = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$BlogPost;
  const {
    title,
    description,
    pubDate,
    updatedDate,
    heroImage,
    authors,
    tags,
    id,
    headings = [],
    toc,
    dataType,
    dataSource,
    dataSourceUrl,
    methods,
    lastAnalyzed,
    limitations,
    reproducibleUrl,
    keyFinding
  } = Astro2.props;
  const fallbackHero = id ? url(`/blog/${id}.png`) : url("/og.png");
  return renderTemplate(_a || (_a = __template(['<html lang="en" data-astro-cid-bvzihdzo> <head>', "", "</head> <body data-astro-cid-bvzihdzo> ", ' <main data-astro-cid-bvzihdzo> <article data-astro-cid-bvzihdzo> <div class="hero-image" data-astro-cid-bvzihdzo> ', ' </div> <div class="blog-container" style="position: relative;" data-astro-cid-bvzihdzo> <div class="prose-wrapper" data-astro-cid-bvzihdzo> <div class="prose" data-astro-cid-bvzihdzo> <div class="title" data-astro-cid-bvzihdzo> <div class="date" data-astro-cid-bvzihdzo> ', " ", " </div> <h1 data-astro-cid-bvzihdzo>", "</h1> ", " ", " <hr data-astro-cid-bvzihdzo> </div> ", " ", " ", " </div> </div> </div> </article> </main> ", ` <script data-astro-rerun>
			function getCodeBlockLabel(pre) {
				const explicitLabel =
					pre.getAttribute('data-file') ||
					pre.getAttribute('data-filename') ||
					pre.dataset.file ||
					pre.dataset.filename;
				if (explicitLabel) return explicitLabel;

				const code = pre.querySelector('code');
				const languageClass = code
					? Array.from(code.classList).find((className) => className.startsWith('language-'))
					: null;
				const language =
					pre.getAttribute('data-language') ||
					pre.dataset.language ||
					(languageClass ? languageClass.replace('language-', '') : '');
				const normalized = language.toLowerCase();

				const labels = {
					astro: 'Astro',
					bash: 'Bash',
					css: 'CSS',
					diff: 'Diff',
					html: 'HTML',
					js: 'JavaScript',
					json: 'JSON',
					md: 'Markdown',
					plaintext: 'Code',
					sh: 'Shell',
					shell: 'Shell',
					text: 'Code',
					toml: 'TOML',
					ts: 'TypeScript',
					tsx: 'TSX',
					yaml: 'YAML',
					yml: 'YAML',
				};

				if (!normalized) return 'Code';
				return labels[normalized] || normalized.toUpperCase();
			}

			async function writeToClipboard(text) {
				if (navigator.clipboard && navigator.clipboard.writeText) {
					await navigator.clipboard.writeText(text);
					return;
				}

				const textarea = document.createElement('textarea');
				textarea.value = text;
				textarea.setAttribute('readonly', 'true');
				textarea.style.position = 'absolute';
				textarea.style.left = '-9999px';
				document.body.appendChild(textarea);
				textarea.select();
				document.execCommand('copy');
				document.body.removeChild(textarea);
			}

			function enhanceCodeBlocks() {
				const codeBlocks = Array.from(document.querySelectorAll('.prose pre'));

				for (const pre of codeBlocks) {
					if (pre.dataset.enhancedCodeBlock === 'true') continue;

					const code = pre.querySelector('code');
					if (!code) continue;

					pre.dataset.enhancedCodeBlock = 'true';
					pre.setAttribute('tabindex', '0');

					const wrapper = document.createElement('div');
					wrapper.className = 'code-block-frame';

					pre.parentNode?.insertBefore(wrapper, pre);
					wrapper.appendChild(pre);

					const label = document.createElement('span');
					label.className = 'code-block-label';
					label.textContent = getCodeBlockLabel(pre);

					const copyButton = document.createElement('button');
					copyButton.type = 'button';
					copyButton.className = 'copy-code-button';
					copyButton.innerHTML =
						'<span class="copy-code-button__default">Copy</span><span class="copy-code-button__success">Copied</span>';
					copyButton.setAttribute('aria-label', \`Copy \${label.textContent} code\`);

					copyButton.addEventListener('click', async () => {
						try {
							await writeToClipboard(code.innerText || '');
							copyButton.dataset.copied = 'true';
							window.setTimeout(() => {
								copyButton.dataset.copied = 'false';
							}, 1200);
						} catch (error) {
							console.error('Failed to copy code block', error);
						}
					});

					wrapper.appendChild(label);
					wrapper.appendChild(copyButton);
				}
			}

			enhanceCodeBlocks();

			if (!window.__academicPortfolioCodeBlockListener) {
				document.addEventListener('astro:after-swap', enhanceCodeBlocks);
				window.__academicPortfolioCodeBlockListener = true;
			}
		<\/script> </body> </html>`], ['<html lang="en" data-astro-cid-bvzihdzo> <head>', "", "</head> <body data-astro-cid-bvzihdzo> ", ' <main data-astro-cid-bvzihdzo> <article data-astro-cid-bvzihdzo> <div class="hero-image" data-astro-cid-bvzihdzo> ', ' </div> <div class="blog-container" style="position: relative;" data-astro-cid-bvzihdzo> <div class="prose-wrapper" data-astro-cid-bvzihdzo> <div class="prose" data-astro-cid-bvzihdzo> <div class="title" data-astro-cid-bvzihdzo> <div class="date" data-astro-cid-bvzihdzo> ', " ", " </div> <h1 data-astro-cid-bvzihdzo>", "</h1> ", " ", " <hr data-astro-cid-bvzihdzo> </div> ", " ", " ", " </div> </div> </div> </article> </main> ", ` <script data-astro-rerun>
			function getCodeBlockLabel(pre) {
				const explicitLabel =
					pre.getAttribute('data-file') ||
					pre.getAttribute('data-filename') ||
					pre.dataset.file ||
					pre.dataset.filename;
				if (explicitLabel) return explicitLabel;

				const code = pre.querySelector('code');
				const languageClass = code
					? Array.from(code.classList).find((className) => className.startsWith('language-'))
					: null;
				const language =
					pre.getAttribute('data-language') ||
					pre.dataset.language ||
					(languageClass ? languageClass.replace('language-', '') : '');
				const normalized = language.toLowerCase();

				const labels = {
					astro: 'Astro',
					bash: 'Bash',
					css: 'CSS',
					diff: 'Diff',
					html: 'HTML',
					js: 'JavaScript',
					json: 'JSON',
					md: 'Markdown',
					plaintext: 'Code',
					sh: 'Shell',
					shell: 'Shell',
					text: 'Code',
					toml: 'TOML',
					ts: 'TypeScript',
					tsx: 'TSX',
					yaml: 'YAML',
					yml: 'YAML',
				};

				if (!normalized) return 'Code';
				return labels[normalized] || normalized.toUpperCase();
			}

			async function writeToClipboard(text) {
				if (navigator.clipboard && navigator.clipboard.writeText) {
					await navigator.clipboard.writeText(text);
					return;
				}

				const textarea = document.createElement('textarea');
				textarea.value = text;
				textarea.setAttribute('readonly', 'true');
				textarea.style.position = 'absolute';
				textarea.style.left = '-9999px';
				document.body.appendChild(textarea);
				textarea.select();
				document.execCommand('copy');
				document.body.removeChild(textarea);
			}

			function enhanceCodeBlocks() {
				const codeBlocks = Array.from(document.querySelectorAll('.prose pre'));

				for (const pre of codeBlocks) {
					if (pre.dataset.enhancedCodeBlock === 'true') continue;

					const code = pre.querySelector('code');
					if (!code) continue;

					pre.dataset.enhancedCodeBlock = 'true';
					pre.setAttribute('tabindex', '0');

					const wrapper = document.createElement('div');
					wrapper.className = 'code-block-frame';

					pre.parentNode?.insertBefore(wrapper, pre);
					wrapper.appendChild(pre);

					const label = document.createElement('span');
					label.className = 'code-block-label';
					label.textContent = getCodeBlockLabel(pre);

					const copyButton = document.createElement('button');
					copyButton.type = 'button';
					copyButton.className = 'copy-code-button';
					copyButton.innerHTML =
						'<span class="copy-code-button__default">Copy</span><span class="copy-code-button__success">Copied</span>';
					copyButton.setAttribute('aria-label', \\\`Copy \\\${label.textContent} code\\\`);

					copyButton.addEventListener('click', async () => {
						try {
							await writeToClipboard(code.innerText || '');
							copyButton.dataset.copied = 'true';
							window.setTimeout(() => {
								copyButton.dataset.copied = 'false';
							}, 1200);
						} catch (error) {
							console.error('Failed to copy code block', error);
						}
					});

					wrapper.appendChild(label);
					wrapper.appendChild(copyButton);
				}
			}

			enhanceCodeBlocks();

			if (!window.__academicPortfolioCodeBlockListener) {
				document.addEventListener('astro:after-swap', enhanceCodeBlocks);
				window.__academicPortfolioCodeBlockListener = true;
			}
		<\/script> </body> </html>`])), renderComponent($$result, "BaseHead", $$BaseHead, { "title": title, "description": description, "data-astro-cid-bvzihdzo": true }), renderHead(), renderComponent($$result, "Header", $$Header, { "data-astro-cid-bvzihdzo": true }), heroImage ? renderTemplate`${renderComponent($$result, "Image", $$Image, { "width": 1020, "height": 510, "src": heroImage, "alt": title, "data-astro-cid-bvzihdzo": true })}` : renderTemplate`<img${addAttribute(1020, "width")}${addAttribute(510, "height")}${addAttribute(fallbackHero, "src")}${addAttribute(title, "alt")} data-astro-cid-bvzihdzo>`, renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": pubDate, "data-astro-cid-bvzihdzo": true }), updatedDate && renderTemplate`<div class="last-updated-on" data-astro-cid-bvzihdzo>
Last updated on ${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": updatedDate, "data-astro-cid-bvzihdzo": true })} </div>`, title, authors && authors.length > 0 && renderTemplate`<div class="blog-authors" data-astro-cid-bvzihdzo> ${authors.map((authorId, i) => renderTemplate`<span data-astro-cid-bvzihdzo> ${renderComponent($$result, "AuthorLink", $$AuthorLink, { "nameOrSlug": authorId, "data-astro-cid-bvzihdzo": true })} ${i < authors.length - 1 ? ", " : ""} </span>`)} </div>`, tags && tags.length > 0 && renderTemplate`<div class="blog-tags" style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; margin-top: 0.75rem;" data-astro-cid-bvzihdzo> ${tags.map((tag) => renderTemplate`<a${addAttribute(url(`/tags/${tag}`), "href")} style="text-decoration: none; font-size: 0.85rem; font-weight: 600; color: var(--color-accent); background: var(--color-bg-offset); padding: 0.2rem 0.6rem; border-radius: 999px; border: 1px solid var(--color-border);" data-astro-cid-bvzihdzo>
#${tag} </a>`)} </div>`, dataType && renderTemplate`${renderComponent($$result, "ResearchMeta", $$ResearchMeta, { "dataType": dataType, "dataSource": dataSource, "dataSourceUrl": dataSourceUrl, "methods": methods, "lastAnalyzed": lastAnalyzed, "limitations": limitations, "reproducibleUrl": reproducibleUrl, "keyFinding": keyFinding, "data-astro-cid-bvzihdzo": true })}`, toc !== false && headings.length > 0 && renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-bvzihdzo": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "TableOfContents", $$TableOfContents, { "headings": headings, "mobile": true, "data-astro-cid-bvzihdzo": true })} ${renderComponent($$result2, "TableOfContents", $$TableOfContents, { "headings": headings, "mobile": false, "data-astro-cid-bvzihdzo": true })} ` })}`, renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-bvzihdzo": true }));
}, "/home/claude/zatara-research/src/layouts/BlogPost.astro", void 0);

export { $$BlogPost as $ };
