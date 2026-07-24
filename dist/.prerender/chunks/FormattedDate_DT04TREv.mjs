import { c as createComponent } from './consts_Brcob_We.mjs';
import 'piccolore';
import { m as maybeRenderHead, b as addAttribute, c as renderTemplate } from './prerender_Dvi041MW.mjs';
import 'clsx';

const $$FormattedDate = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$FormattedDate;
  const { date } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<time${addAttribute(date.toISOString(), "datetime")}> ${date.toLocaleDateString("en-us", {
    year: "numeric",
    month: "short",
    day: "numeric"
  })} </time>`;
}, "/home/claude/zatara-research/src/components/FormattedDate.astro", void 0);

export { $$FormattedDate as $ };
