import { c as createComponent } from './consts_Brcob_We.mjs';
import 'piccolore';
import { r as renderComponent, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import { g as getCollection, r as renderEntry } from './_astro_content_D49uqt2M.mjs';
import { $ as $$BlogPost } from './BlogPost_D71x7HnT.mjs';

async function getStaticPaths() {
  const entries = await getCollection("casestudies");
  return entries.map((entry) => ({
    params: { slug: entry.id },
    props: entry
  }));
}
const $$ = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$;
  const entry = Astro2.props;
  const { Content, headings } = await renderEntry(entry);
  return renderTemplate`${renderComponent($$result, "BlogPost", $$BlogPost, { ...entry.data, "id": entry.id, "headings": headings }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Content", Content, {})} ` })}`;
}, "/home/claude/zatara-research/src/pages/casestudies/[...slug].astro", void 0);

const $$file = "/home/claude/zatara-research/src/pages/casestudies/[...slug].astro";
const $$url = "/casestudies/[...slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$,
	file: $$file,
	getStaticPaths,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
