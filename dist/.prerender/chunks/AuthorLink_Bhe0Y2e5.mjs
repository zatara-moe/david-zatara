import { c as createComponent } from './consts_Brcob_We.mjs';
import 'piccolore';
import { m as maybeRenderHead, b as addAttribute, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import 'clsx';

const authorsData = [
	{
		id: "david-zatara",
		name: "David Zatara",
		title: "Data & Business Analyst",
		role: "Principal",
		bio: "David works with operations-heavy businesses to find what their data is actually telling them. His background is in operations and marketing before analytics, which shapes how he approaches a dataset: looking for the decision hiding inside it rather than the chart. He publishes applied research using public datasets, with methods and limitations stated openly.",
		avatar: "/david-zatara.jpg",
		email: "hello@example.com",
		linkedin: "https://www.linkedin.com/",
		sortOrder: 0,
		alumni: false
	}
];

const $$AuthorLink = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$AuthorLink;
  const { nameOrSlug } = Astro2.props;
  const normalize = (s) => {
    if (!s) return "";
    return s.toLowerCase().replace(/[^a-z0-9]/g, "");
  };
  const target = normalize(nameOrSlug);
  let author = authorsData.find((a) => a.id === nameOrSlug);
  if (!author && target) {
    author = authorsData.find((a) => {
      const dbName = normalize(a.name);
      return dbName.includes(target) || target.includes(dbName);
    });
  }
  return renderTemplate`${author ? renderTemplate`${maybeRenderHead()}<span class="author-link author-modal-trigger"${addAttribute(JSON.stringify(author), "data-member")} style="cursor: pointer;">${author.name}</span>` : renderTemplate`<span>${nameOrSlug.replace(/[{}]/g, "")}</span>`}`;
}, "/home/claude/zatara-research/src/components/AuthorLink.astro", void 0);

export { $$AuthorLink as $ };
