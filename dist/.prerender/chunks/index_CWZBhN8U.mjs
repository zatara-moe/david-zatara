import { c as createComponent, a as SITE_DESCRIPTION, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, b as addAttribute, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';
import { $ as $$FormattedDate } from './FormattedDate_DT04TREv.mjs';
import { g as getCollection } from './_astro_content_D49uqt2M.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const research = (await getCollection("research")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  ).slice(0, 3);
  const cases = (await getCollection("casestudies")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  ).slice(0, 2);
  const DATA_BADGE = {
    public: "Real public data",
    synthetic: "Illustrative data",
    "client-anonymized": "Client data (anonymized)",
    mixed: "Real + illustrative"
  };
  const capabilities = [
    {
      n: "01",
      title: "Analysis & reporting",
      body: "Consolidating data that lives in scattered places, finding the specific problem inside it, and reporting it in terms someone can act on."
    },
    {
      n: "02",
      title: "Dashboards",
      body: "Reporting you keep using after the project ends. Built in Power BI, Looker Studio, Excel, or Google Sheets depending on where your data already lives."
    },
    {
      n: "03",
      title: "Benchmarking",
      body: "A number on its own means nothing. I read your figures against what is normal for your industry and your size, so you know whether something is a problem."
    },
    {
      n: "04",
      title: "Applied research",
      body: "Studies on public datasets, published openly with methods and limitations stated. The work on this site is the sample."
    }
  ];
  return renderTemplate`<html lang="en" data-astro-cid-j7pv25f6> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": SITE_TITLE, "description": SITE_DESCRIPTION, "data-astro-cid-j7pv25f6": true })}${renderHead()}</head> <body data-astro-cid-j7pv25f6> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-j7pv25f6": true })} <main data-astro-cid-j7pv25f6> <!-- ============ DARK HERO ============ --> <section class="hero-dark" data-astro-cid-j7pv25f6> <div class="hero-inner" data-astro-cid-j7pv25f6> <div class="hero-text" data-astro-cid-j7pv25f6> <p class="eyebrow" data-astro-cid-j7pv25f6>Data &amp; Business Analysis</p> <h1 data-astro-cid-j7pv25f6>What is your data<br data-astro-cid-j7pv25f6>actually telling you?</h1> <p class="lede" data-astro-cid-j7pv25f6>
I work with operations-heavy businesses to find the decision hiding
							inside their numbers. Not a chart that restates what you already know,
							but the two or three things worth acting on and the reasoning for why
							they matter.
</p> <div class="hero-buttons" data-astro-cid-j7pv25f6> <a${addAttribute(url("/research"), "href")} class="btn-solid" data-astro-cid-j7pv25f6>Read the research</a> <a${addAttribute(url("/about"), "href")} class="btn-ghost" data-astro-cid-j7pv25f6>About this practice</a> </div> </div> <div class="hero-portrait" data-astro-cid-j7pv25f6> <img${addAttribute(url("/david-zatara.jpg"), "src")} alt="David Zatara" width="320" height="320" data-astro-cid-j7pv25f6> </div> </div> </section> <!-- ============ LIGHT: CAPABILITIES ============ --> <section class="band band-light" data-astro-cid-j7pv25f6> <div class="band-inner" data-astro-cid-j7pv25f6> <h2 class="section-title" data-astro-cid-j7pv25f6>What I do</h2> <div class="cap-grid" data-astro-cid-j7pv25f6> ${capabilities.map((c) => renderTemplate`<div class="cap" data-astro-cid-j7pv25f6> <span class="cap-num" data-astro-cid-j7pv25f6>${c.n}</span> <h3 data-astro-cid-j7pv25f6>${c.title}</h3> <p data-astro-cid-j7pv25f6>${c.body}</p> </div>`)} </div> </div> </section> <!-- ============ DARK: APPROACH / TRUST ============ --> <section class="band band-dark" data-astro-cid-j7pv25f6> <div class="band-inner approach-inner" data-astro-cid-j7pv25f6> <h2 class="section-title" data-astro-cid-j7pv25f6>How the work is published</h2> <div class="approach-cols" data-astro-cid-j7pv25f6> <p data-astro-cid-j7pv25f6>
Every study on this site states where its data came from, what was done
							to it, and what it cannot tell you. Findings computed from public datasets
							are labeled as such. Figures that are illustrative are labeled as
							illustrative. Nothing is presented as a result unless it is one.
</p> <p data-astro-cid-j7pv25f6>
That is partly a matter of doing the work honestly. It is also the most
							useful thing an analyst can show you before you hire them, because it
							tells you how they will handle your data when the answer is inconvenient.
</p> </div> </div> </section> <!-- ============ LIGHT: RECENT WORK ============ --> <section class="band band-light" data-astro-cid-j7pv25f6> <div class="band-inner" data-astro-cid-j7pv25f6> <div class="grid-2" data-astro-cid-j7pv25f6> <section data-astro-cid-j7pv25f6> <h2 class="section-title" data-astro-cid-j7pv25f6>Recent research</h2> ${research.length > 0 ? renderTemplate`<ul class="mini-list" data-astro-cid-j7pv25f6> ${research.map((entry) => renderTemplate`<li data-astro-cid-j7pv25f6> <span${addAttribute(`badge badge--${entry.data.dataType}`, "class")} data-astro-cid-j7pv25f6> ${DATA_BADGE[entry.data.dataType]} </span> <a${addAttribute(url(`/research/${entry.id}/`), "href")} data-astro-cid-j7pv25f6>${entry.data.title}</a> <small data-astro-cid-j7pv25f6>${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": entry.data.pubDate, "data-astro-cid-j7pv25f6": true })}</small> </li>`)} </ul>` : renderTemplate`<p class="muted" data-astro-cid-j7pv25f6>Studies in progress. First publications coming shortly.</p>`} <a class="more"${addAttribute(url("/research"), "href")} data-astro-cid-j7pv25f6>All research &rarr;</a> </section> <section data-astro-cid-j7pv25f6> <h2 class="section-title" data-astro-cid-j7pv25f6>Case studies</h2> ${cases.length > 0 ? renderTemplate`<ul class="mini-list" data-astro-cid-j7pv25f6> ${cases.map((entry) => renderTemplate`<li data-astro-cid-j7pv25f6> ${entry.data.sector && renderTemplate`<span class="sector" data-astro-cid-j7pv25f6>${entry.data.sector}</span>`} <a${addAttribute(url(`/casestudies/${entry.id}/`), "href")} data-astro-cid-j7pv25f6>${entry.data.title}</a> ${entry.data.outcome && renderTemplate`<small data-astro-cid-j7pv25f6>${entry.data.outcome}</small>`} </li>`)} </ul>` : renderTemplate`<p class="muted" data-astro-cid-j7pv25f6>Engagement write-ups coming shortly.</p>`} <a class="more"${addAttribute(url("/casestudies"), "href")} data-astro-cid-j7pv25f6>All case studies &rarr;</a> </section> </div> </div> </section> <!-- ============ DARK: CTA ============ --> <section class="band band-dark cta-band" data-astro-cid-j7pv25f6> <div class="band-inner cta-inner" data-astro-cid-j7pv25f6> <h2 data-astro-cid-j7pv25f6>Start small</h2> <p data-astro-cid-j7pv25f6>
Send a sample of your data and the question you are stuck on. I will tell
						you what I see before either of us commits to anything.
</p> <a${addAttribute(url("/about"), "href")} class="btn-solid" data-astro-cid-j7pv25f6>How I work</a> </div> </section> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-j7pv25f6": true })} </body> </html>`;
}, "/home/claude/zatara-research/src/pages/index.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
