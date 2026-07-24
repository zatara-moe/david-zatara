import { c as createComponent, S as SITE_TITLE } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, a as renderHead, c as renderTemplate, b as addAttribute } from './prerender_Dvi041MW.mjs';
import { $ as $$BaseHead, a as $$Header, u as url, b as $$Footer } from './Header_B69QVhQd.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  const principles = [
    {
      title: "The problem is usually smaller than it looks",
      body: "Most operational problems concentrate in a narrow place. Finding where they live is most of the work, and it is usually more useful than building better reporting around a problem nobody has located yet."
    },
    {
      title: "A finding you cannot act on is trivia",
      body: "Analysis that does not change a decision is decoration. I would rather return three findings you can do something about than thirty you cannot."
    },
    {
      title: "Say what the data cannot tell you",
      body: "Every dataset has gaps, and every method has limits. Stating them is not hedging. It is the difference between an analyst you can rely on and one who will hand you a confident answer that happens to be wrong."
    },
    {
      title: "Use the simplest tool that works",
      body: "Half the time a request for complex analysis turns out to be one number that nobody is tracking properly. I will tell you when that is the case rather than bill for complexity you do not need."
    }
  ];
  const stack = [
    "Excel and Google Sheets",
    "SQL",
    "Power BI",
    "Looker Studio",
    "Python",
    "CRM and platform exports"
  ];
  const sectors = [
    "Healthcare operations and multi-location practices",
    "E-commerce and inventory",
    "Professional services and agencies",
    "Nonprofit and multi-region programs"
  ];
  return renderTemplate`<html lang="en" data-astro-cid-kh7btl4r> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": `About | ${SITE_TITLE}`, "description": "Applied data analysis for operations-heavy businesses. Background, approach, and how the research on this site is published.", "data-astro-cid-kh7btl4r": true })}${renderHead()}</head> <body data-astro-cid-kh7btl4r> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-kh7btl4r": true })} <main data-astro-cid-kh7btl4r> <section class="intro" data-astro-cid-kh7btl4r> <p class="eyebrow" data-astro-cid-kh7btl4r>About</p> <h1 data-astro-cid-kh7btl4r>An analyst who came from operations</h1> <p class="lede" data-astro-cid-kh7btl4r>
I read business data as someone who has had to decide where the budget goes,
					not as a technician who has never had to make that call. That shapes what I
					look for in a dataset and what I hand back at the end.
</p> </section> <section class="prose-block" data-astro-cid-kh7btl4r> <h2 data-astro-cid-kh7btl4r>Background</h2> <p data-astro-cid-kh7btl4r>
My route into analytics ran through operations and marketing rather than a
					pure technical track. Before analysis was the job, the job was running the
					processes the analysis is about: workflows, inventory, campaign spend,
					staffing, and the reporting that was supposed to explain all of it.
</p> <p data-astro-cid-kh7btl4r>
That background is the reason I tend to look past the dashboard toward the
					decision underneath it. It also means I am reasonably hard to impress with
					a chart. A report that looks thorough but changes nothing is a familiar
					object to anyone who has run an operation, and avoiding that outcome is
					most of what I am doing on an engagement.
</p> <p data-astro-cid-kh7btl4r>
Formal training in the technical side came later and deliberately: the IBM
					data science sequence covering SQL, Python, and analysis methodology. The
					engineering degree that preceded all of it is probably the more relevant
					credential, since it is where the habit of checking assumptions came from.
</p> </section> <section class="prose-block" data-astro-cid-kh7btl4r> <h2 data-astro-cid-kh7btl4r>How I work</h2> <div class="principles" data-astro-cid-kh7btl4r> ${principles.map((p) => renderTemplate`<div class="principle" data-astro-cid-kh7btl4r> <h3 data-astro-cid-kh7btl4r>${p.title}</h3> <p data-astro-cid-kh7btl4r>${p.body}</p> </div>`)} </div> </section> <section class="prose-block" data-astro-cid-kh7btl4r> <h2 data-astro-cid-kh7btl4r>Why this site publishes research</h2> <p data-astro-cid-kh7btl4r>
Most analysts ask you to take their competence on faith, or on the strength
					of logos you cannot verify. The studies published here are meant to replace
					that with something you can inspect: real datasets, stated methods, and
					findings you can check against the source.
</p> <p data-astro-cid-kh7btl4r>
Each piece carries a label showing whether its figures come from public data,
					anonymized client data, or an illustrative model. Anything I cannot support,
					I say I cannot support. If the analysis on this site is useful to you, that
					is the sample. If the caveats are more interesting than the conclusions, that
					tells you something useful too.
</p> </section> <div class="two-col" data-astro-cid-kh7btl4r> <section data-astro-cid-kh7btl4r> <h2 data-astro-cid-kh7btl4r>Tools</h2> <ul class="tag-list" data-astro-cid-kh7btl4r> ${stack.map((s) => renderTemplate`<li data-astro-cid-kh7btl4r>${s}</li>`)} </ul> </section> <section data-astro-cid-kh7btl4r> <h2 data-astro-cid-kh7btl4r>Sectors</h2> <ul class="plain-list" data-astro-cid-kh7btl4r> ${sectors.map((s) => renderTemplate`<li data-astro-cid-kh7btl4r>${s}</li>`)} </ul> </section> </div> <section class="cta" data-astro-cid-kh7btl4r> <h2 data-astro-cid-kh7btl4r>Working together</h2> <p data-astro-cid-kh7btl4r>
The easiest way to start is small. Send a sample of your data and the question
					you are stuck on, and I will tell you what I see before either of us commits
					to anything. You get a sense of how I think, and I get a sense of whether I
					can actually help.
</p> <a${addAttribute(url("/research"), "href")} class="btn" data-astro-cid-kh7btl4r>Read the research</a> </section> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-kh7btl4r": true })} </body> </html>`;
}, "/home/claude/zatara-research/src/pages/about.astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
