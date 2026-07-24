import { c as createComponent, U as UMAMI_WEBSITE_ID, S as SITE_TITLE, C as CV_URL, a as SITE_DESCRIPTION, b as CONTACT, F as FOOTER_CREDIT, d as SOCIAL_LINKS } from './consts_Brcob_We.mjs';
import 'piccolore';
import { f as createRenderInstruction, c as renderTemplate, b as addAttribute, u as unescapeHTML, m as maybeRenderHead, r as renderComponent, F as Fragment, s as spreadAttributes, d as renderSlot } from './prerender_Dvi041MW.mjs';
import 'clsx';

async function renderScript(result, id) {
  const inlined = result.inlinedScripts.get(id);
  let content = "";
  if (inlined != null) {
    if (inlined) {
      content = `<script type="module">${inlined}</script>`;
    }
  } else {
    const resolved = await result.resolve(id);
    content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"></script>`;
  }
  return createRenderInstruction({ type: "script", id, content });
}

const base = "/".replace(/\/+$/, "");
const url = (path) => {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _b;
const $$BaseHead = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$BaseHead;
  const canonicalURL = new URL(Astro2.url.pathname, Astro2.site);
  let defaultImg = "/og.png";
  const basePath = "/".replace(/\/$/, "");
  let currentPath = Astro2.url.pathname;
  if (currentPath.startsWith(basePath)) {
    currentPath = currentPath.substring(basePath.length);
  }
  currentPath = currentPath.replace(/^\/|\/$/g, "");
  if (currentPath === "") {
    defaultImg = "/og.png";
  } else {
    defaultImg = `/${currentPath}.png`;
  }
  const { title, description, image = defaultImg } = Astro2.props;
  const atkinsonRegular = url("/fonts/atkinson-regular.woff");
  const atkinsonBold = url("/fonts/atkinson-bold.woff");
  const resolveImage = (img) => {
    if (img.startsWith("http")) return img;
    const base = "/".replace(/\/$/, "") + "/";
    if (img.startsWith(base)) return img;
    return `${base}${img.replace(/^\//, "")}`;
  };
  const imageUrl = typeof image === "string" ? new URL(resolveImage(image), Astro2.url) : new URL(image.src, Astro2.url);
  return renderTemplate(_b || (_b = __template([`<meta charset="utf-8"><script data-cfasync="false">
	(() => {
		const root = document.documentElement;
		const paintTheme = (theme) => {
			const dark = theme === 'dark';
			root.setAttribute('data-theme', dark ? 'dark' : 'light');
			root.style.setProperty('background-color', 'var(--color-bg)');
			root.style.colorScheme = dark ? 'dark' : 'light';
		};
		let theme = 'light';
		try {
			const s = localStorage.getItem('theme');
			if (s === 'dark' || s === 'light') theme = s;
			else if (matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
		} catch {
			if (matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
		}
		paintTheme(theme);
		window.addEventListener('load', () => root.setAttribute('data-theme-ready', 'true'), { once: true });
		window.__setPreferredTheme = paintTheme;
	})();
</script><style>
	/* CSS variables inline — available immediately in all modes (dev + prod), before any external CSS */
	:root {
		--color-bg: #ffffff;
		--color-bg-offset: #ffffff;
		--color-bg-header: rgba(255, 255, 255, 0.85);
		--color-text-main: #1a1a1a;
		--color-text-muted: #555555;
		--color-accent: #003366;
		--color-border: #eaeaea;
	}
	[data-theme='dark'] {
		--color-bg: #0f172a;
		--color-bg-offset: #0f172a;
		--color-bg-header: rgba(15, 23, 42, 0.8);
		--color-text-main: #e2e8f0;
		--color-text-muted: #94a3b8;
		--color-accent: #60a5fa;
		--color-border: #334155;
	}
	html, body { min-height: 100%; background-color: var(--color-bg); }
	@media (prefers-color-scheme: dark) {
		html:not([data-theme='light']), html:not([data-theme='light']) body { background-color: var(--color-bg); }
	}
	html[data-theme='dark'], html[data-theme='dark'] body { background-color: var(--color-bg); color-scheme: dark; }
	html[data-theme='light'], html[data-theme='light'] body { background-color: var(--color-bg); color-scheme: light; }
	/* Critical header layout — prevents FOUC before component CSS loads */
	header {
		position: sticky;
		top: 0;
		z-index: 100;
		padding: 0 1em;
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}
	header nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: 960px;
		margin: 0 auto;
		height: 4.5rem;
	}
	header { background-color: var(--color-bg-header); }
	/* Critical card backgrounds — prevents white flash in dark mode */
	.project-card, .interactive-card, .pi-card, .collab-card, .team-card {
		background-color: var(--color-bg-offset);
		border-color: var(--color-border);
	}
	.team-hero h1 { color: var(--color-text-main); }
	.team-hero p { color: var(--color-text-muted); }
	body {
		background-color: var(--color-bg);
		color: var(--color-text-main);
		margin: 0;
	}
	/* Suppress all transitions until page is fully styled */
	html:not([data-theme-ready]) *, html:not([data-theme-ready]) *::before, html:not([data-theme-ready]) *::after {
		transition: none !important;
		animation: none !important;
	}
</style><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/svg+xml"`, '><link rel="sitemap"', '><link rel="alternate" type="application/rss+xml"', "", '><meta name="generator"', '><meta name="color-scheme" content="light dark"><style>', '</style><link rel="canonical"', '><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css"><title>', '</title><meta name="title"', '><meta name="description"', '><meta property="og:type" content="website"><meta property="og:url"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:image"', '><meta property="twitter:card" content="summary_large_image"><meta property="twitter:url"', '><meta property="twitter:title"', '><meta property="twitter:description"', '><meta property="twitter:image"', "><!-- Umami Analytics -->", ""])), addAttribute(url("/favicon.svg"), "href"), addAttribute(url("/sitemap-index.xml"), "href"), addAttribute(SITE_TITLE, "title"), addAttribute(new URL("rss.xml", Astro2.site), "href"), addAttribute(Astro2.generator, "content"), unescapeHTML(`
		@font-face {
			font-family: "Atkinson";
			src: url("${atkinsonRegular}") format("woff");
			font-weight: 400;
			font-style: normal;
			font-display: swap;
		}

		@font-face {
			font-family: "Atkinson";
			src: url("${atkinsonBold}") format("woff");
			font-weight: 700;
			font-style: normal;
			font-display: swap;
		}
	`), addAttribute(canonicalURL, "href"), title, addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(Astro2.url, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(imageUrl, "content"), addAttribute(Astro2.url, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(imageUrl, "content"), UMAMI_WEBSITE_ID);
}, "/home/claude/zatara-research/src/components/BaseHead.astro", void 0);

const $$Search = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div id="search-overlay" class="search-overlay hidden" data-astro-cid-otpdt6jm> <div id="search-backdrop" class="search-backdrop" data-astro-cid-otpdt6jm></div> <div class="search-panel-wrapper" data-astro-cid-otpdt6jm> <div id="search-panel" class="search-panel" data-astro-cid-otpdt6jm> <div class="search-panel-header" data-astro-cid-otpdt6jm> <span class="search-title" data-astro-cid-otpdt6jm>Search</span> <button id="search-close-btn" class="search-close-btn" data-astro-cid-otpdt6jm>Esc</button> </div> <div class="search-panel-content" data-astro-cid-otpdt6jm> ${renderTemplate`<div id="pagefind__search" data-astro-cid-otpdt6jm></div>`} </div> </div> </div> </div> ${renderScript($$result, "/home/claude/zatara-research/src/components/Search.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/claude/zatara-research/src/components/Search.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const today = /* @__PURE__ */ new Date();
  const cvHref = url(CV_URL) ;
  return renderTemplate`${maybeRenderHead()}<footer class="site-footer" data-astro-cid-sz7xmlte> <div class="footer-content" data-astro-cid-sz7xmlte> <div class="footer-col brand-col" data-astro-cid-sz7xmlte> <h3 data-astro-cid-sz7xmlte>${SITE_TITLE}</h3> <p data-astro-cid-sz7xmlte> ${SITE_DESCRIPTION} </p> <div class="copyright" data-astro-cid-sz7xmlte>
&copy; ${today.getFullYear()} ${SITE_TITLE}.<br data-astro-cid-sz7xmlte>All rights reserved.
</div> </div> <div class="footer-col" data-astro-cid-sz7xmlte> <h4 data-astro-cid-sz7xmlte>Quick Links</h4> <ul data-astro-cid-sz7xmlte> <li data-astro-cid-sz7xmlte><a${addAttribute(url("/"), "href")} data-astro-cid-sz7xmlte>Home</a></li> <li data-astro-cid-sz7xmlte><a${addAttribute(url("/research"), "href")} data-astro-cid-sz7xmlte>Research</a></li> <li data-astro-cid-sz7xmlte><a${addAttribute(url("/projects"), "href")} data-astro-cid-sz7xmlte>Projects</a></li> <li data-astro-cid-sz7xmlte><a${addAttribute(url("/casestudies"), "href")} data-astro-cid-sz7xmlte>Case Studies</a></li> <li data-astro-cid-sz7xmlte><a${addAttribute(url("/about"), "href")} data-astro-cid-sz7xmlte>About</a></li> ${cvHref && renderTemplate`<li data-astro-cid-sz7xmlte><a${addAttribute(cvHref, "href")} target="_blank" data-astro-cid-sz7xmlte>Download CV</a></li>`} </ul> </div> <div class="footer-col" data-astro-cid-sz7xmlte> <h4 data-astro-cid-sz7xmlte>Contact</h4> <address data-astro-cid-sz7xmlte> ${CONTACT.organization}<br data-astro-cid-sz7xmlte> ${CONTACT.addressLines.map((line) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-sz7xmlte": true }, { "default": ($$result2) => renderTemplate`${line}<br data-astro-cid-sz7xmlte> ` })}`)} </address> <p style="margin-top: 1rem;" data-astro-cid-sz7xmlte> ${CONTACT.emails.map((email) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-sz7xmlte": true }, { "default": ($$result2) => renderTemplate` <a${addAttribute(`mailto:${email}`, "href")} style="text-decoration: underline;" data-astro-cid-sz7xmlte>${email}</a><br data-astro-cid-sz7xmlte> ` })}`)} </p> </div> <div class="footer-col" data-astro-cid-sz7xmlte> <h4 data-astro-cid-sz7xmlte>Connect</h4> <div class="social-links" data-astro-cid-sz7xmlte> ${SOCIAL_LINKS.map((link) => renderTemplate`<a${addAttribute(link.href, "href")}${addAttribute(link.href.startsWith("mailto:") ? void 0 : "_blank", "target")}${addAttribute(link.href.startsWith("mailto:") ? void 0 : "noopener noreferrer", "rel")}${addAttribute(link.label, "aria-label")} data-astro-cid-sz7xmlte> ${link.icon === "scholar" && renderTemplate`<svg fill="currentColor" viewBox="0 0 32 32" width="24" height="24" xmlns="http://www.w3.org/2000/svg" data-astro-cid-sz7xmlte><path d="M14.573 2.729c-0.729 0.484-4.292 2.849-7.917 5.255s-6.589 4.396-6.589 4.422c0 0.026 0.182 0.146 0.406 0.266 0.224 0.13 3.797 2.109 7.953 4.411l7.542 4.193 0.193-0.099c0.109-0.052 2.891-1.641 6.188-3.521l5.99-3.427 0.036 10.599h3.557v-12.401l-4.615-3.094c-6.219-4.167-11.188-7.448-11.307-7.474-0.063-0.010-0.703 0.38-1.438 0.87zM7.141 22.177l0.016 2.672 8.828 5.292 8.891-5.339v-2.641c0-1.458-0.016-2.646-0.031-2.646-0.021 0-1.76 1.042-3.87 2.323l-4.406 2.661-0.578 0.339-1.755-1.052c-1.464-0.875-2.927-1.755-4.385-2.641l-2.672-1.615c-0.031-0.010-0.042 1.177-0.036 2.646z" data-astro-cid-sz7xmlte></path></svg>`} ${link.icon === "email" && renderTemplate`<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" data-astro-cid-sz7xmlte></path><polyline points="22,6 12,13 2,6" data-astro-cid-sz7xmlte></polyline></svg>`} ${link.icon === "website" && renderTemplate`<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte><circle cx="12" cy="12" r="10" data-astro-cid-sz7xmlte></circle><line x1="2" y1="12" x2="22" y2="12" data-astro-cid-sz7xmlte></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" data-astro-cid-sz7xmlte></path></svg>`} ${link.icon === "github" && renderTemplate`<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" data-astro-cid-sz7xmlte></path></svg>`} ${link.icon === "linkedin" && renderTemplate`<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" data-astro-cid-sz7xmlte></path><rect x="2" y="9" width="4" height="12" data-astro-cid-sz7xmlte></rect><circle cx="4" cy="4" r="2" data-astro-cid-sz7xmlte></circle></svg>`} ${link.icon === "twitter" && renderTemplate`<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" data-astro-cid-sz7xmlte></path></svg>`} </a>`)} </div> </div> </div> <div class="footer-credit" data-astro-cid-sz7xmlte>
Designed & Created by <a${addAttribute(FOOTER_CREDIT.designerUrl, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-sz7xmlte>${FOOTER_CREDIT.designerName}</a> | <a${addAttribute(FOOTER_CREDIT.sourceUrl, "href")} target="_blank" rel="noopener noreferrer" data-astro-cid-sz7xmlte>${FOOTER_CREDIT.sourceLabel}</a> </div> </footer> ${renderComponent($$result, "Search", $$Search, { "data-astro-cid-sz7xmlte": true })} <dialog id="author-modal" class="author-modal" data-astro-cid-sz7xmlte> <button id="close-modal" class="close-btn" aria-label="Close modal" data-astro-cid-sz7xmlte>&times;</button> <div class="modal-flex" data-astro-cid-sz7xmlte> <img id="modal-avatar" src="" alt="Avatar" class="modal-avatar" data-astro-cid-sz7xmlte> <div data-astro-cid-sz7xmlte> <h3 id="modal-name" data-astro-cid-sz7xmlte></h3> <span id="modal-title" data-astro-cid-sz7xmlte></span> <span id="modal-role" data-astro-cid-sz7xmlte></span> </div> </div> <p id="modal-bio" data-astro-cid-sz7xmlte></p> <div id="modal-socials" data-astro-cid-sz7xmlte></div> </dialog> ${renderScript($$result, "/home/claude/zatara-research/src/components/Footer.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/claude/zatara-research/src/components/Footer.astro", void 0);

const $$HeaderLink = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$HeaderLink;
  const { href, class: className, ...props } = Astro2.props;
  const basePath = "/".replace(/\/$/, "");
  const normalizePath = (path) => {
    const withoutBase = path.replace(basePath, "") || "/";
    if (withoutBase === "/") return "/";
    return withoutBase.replace(/\/+$/, "") || "/";
  };
  const pathname = normalizePath(Astro2.url.pathname);
  const hrefValue = typeof href === "string" ? href : href?.toString() || "/";
  const isExternal = /^(https?:|mailto:|tel:)/.test(hrefValue);
  const normalizedHref = isExternal ? hrefValue : normalizePath(hrefValue);
  const subpath = pathname.match(/[^\/]+/g);
  const isActive = !isExternal && (normalizedHref === pathname || normalizedHref === "/" + (subpath?.[0] || ""));
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")}${addAttribute([className, { active: isActive }], "class:list")}${spreadAttributes(props)} data-astro-cid-eimmu3lg> ${renderSlot($$result, $$slots["default"])} </a>`;
}, "/home/claude/zatara-research/src/components/HeaderLink.astro", void 0);

const $$Header = createComponent(($$result, $$props, $$slots) => {
  const cvHref = url(CV_URL) ;
  return renderTemplate`${maybeRenderHead()}<header data-astro-cid-3ef6ksr2> <nav data-astro-cid-3ef6ksr2> <h2 data-astro-cid-3ef6ksr2><a${addAttribute(url("/"), "href")} data-astro-cid-3ef6ksr2>${SITE_TITLE}</a></h2> <div class="internal-links" data-astro-cid-3ef6ksr2> ${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": url("/"), "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`Home` })} ${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": url("/research"), "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`Research` })} ${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": url("/casestudies"), "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`Case Studies` })} ${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": url("/projects"), "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`Projects` })} ${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": url("/about"), "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`About` })} <div class="dropdown" data-astro-cid-3ef6ksr2> <button class="dropbtn" data-astro-cid-3ef6ksr2>Notes</button> <div class="dropdown-content" data-astro-cid-3ef6ksr2> ${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": url("/blog"), "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`Notes` })} ${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": url("/tags"), "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`Tags` })} </div> </div> ${cvHref && renderTemplate`${renderComponent($$result, "HeaderLink", $$HeaderLink, { "href": cvHref, "target": "_blank", "data-astro-cid-3ef6ksr2": true }, { "default": ($$result2) => renderTemplate`CV` })}`} </div> <div class="header-actions" data-astro-cid-3ef6ksr2> <button id="search-toggle-desktop" class="search-toggle" aria-label="Search site" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2><circle cx="11" cy="11" r="8" data-astro-cid-3ef6ksr2></circle><line x1="21" y1="21" x2="16.65" y2="16.65" data-astro-cid-3ef6ksr2></line></svg> </button> <button id="theme-toggle" aria-label="Toggle Dark Mode" data-astro-cid-3ef6ksr2> <svg class="sun-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2><circle cx="12" cy="12" r="5" data-astro-cid-3ef6ksr2></circle><line x1="12" y1="1" x2="12" y2="3" data-astro-cid-3ef6ksr2></line><line x1="12" y1="21" x2="12" y2="23" data-astro-cid-3ef6ksr2></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" data-astro-cid-3ef6ksr2></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" data-astro-cid-3ef6ksr2></line><line x1="1" y1="12" x2="3" y2="12" data-astro-cid-3ef6ksr2></line><line x1="21" y1="12" x2="23" y2="12" data-astro-cid-3ef6ksr2></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" data-astro-cid-3ef6ksr2></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" data-astro-cid-3ef6ksr2></line></svg> <svg class="moon-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" data-astro-cid-3ef6ksr2></path></svg> </button> <button id="menu-toggle" aria-label="Toggle Menu" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2><line x1="3" y1="12" x2="21" y2="12" data-astro-cid-3ef6ksr2></line><line x1="3" y1="6" x2="21" y2="6" data-astro-cid-3ef6ksr2></line><line x1="3" y1="18" x2="21" y2="18" data-astro-cid-3ef6ksr2></line></svg> </button> </div> </nav> <div id="mobile-menu" class="mobile-menu hidden" data-astro-cid-3ef6ksr2> <div class="mobile-menu-header" data-astro-cid-3ef6ksr2> <span class="mobile-menu-title" data-astro-cid-3ef6ksr2>Menu</span> <button id="search-toggle-mobile" class="search-toggle" aria-label="Search site" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2><circle cx="11" cy="11" r="8" data-astro-cid-3ef6ksr2></circle><line x1="21" y1="21" x2="16.65" y2="16.65" data-astro-cid-3ef6ksr2></line></svg> </button> </div> <a${addAttribute(url("/"), "href")} data-astro-cid-3ef6ksr2>Home</a> <a${addAttribute(url("/research"), "href")} data-astro-cid-3ef6ksr2>Research</a> <a${addAttribute(url("/casestudies"), "href")} data-astro-cid-3ef6ksr2>Case Studies</a> <a${addAttribute(url("/projects"), "href")} data-astro-cid-3ef6ksr2>Projects</a> <a${addAttribute(url("/about"), "href")} data-astro-cid-3ef6ksr2>About</a> <span class="mobile-menu-section" data-astro-cid-3ef6ksr2>Notes</span> <div class="mobile-submenu" data-astro-cid-3ef6ksr2> <a${addAttribute(url("/blog"), "href")} data-astro-cid-3ef6ksr2>Notes</a> <a${addAttribute(url("/tags"), "href")} data-astro-cid-3ef6ksr2>Tags</a> </div> ${cvHref && renderTemplate`<a${addAttribute(cvHref, "href")} target="_blank" data-astro-cid-3ef6ksr2>CV</a>`} </div> </header> ${renderScript($$result, "/home/claude/zatara-research/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/claude/zatara-research/src/components/Header.astro", void 0);

export { $$BaseHead as $, $$Header as a, $$Footer as b, renderScript as r, url as u };
