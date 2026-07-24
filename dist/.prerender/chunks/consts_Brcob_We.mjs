import { A as AstroError, l as InvalidComponentArgs } from './prerender_Dvi041MW.mjs';

function validateArgs(args) {
  if (args.length !== 3) return false;
  if (!args[0] || typeof args[0] !== "object") return false;
  return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
  const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
  const fn = (...args) => {
    if (!validateArgs(args)) {
      throw new AstroError({
        ...InvalidComponentArgs,
        message: InvalidComponentArgs.message(name)
      });
    }
    return cb(...args);
  };
  Object.defineProperty(fn, "name", { value: name, writable: false });
  fn.isAstroComponentFactory = true;
  fn.moduleId = moduleId;
  fn.propagation = propagation;
  return fn;
}
function createComponentWithOptions(opts) {
  const cb = baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
  return cb;
}
function createComponent(arg1, moduleId, propagation) {
  if (typeof arg1 === "function") {
    return baseCreateComponent(arg1, moduleId, propagation);
  } else {
    return createComponentWithOptions(arg1);
  }
}

const SITE_TITLE = "David Zatara";
const SITE_DESCRIPTION = "Applied data research and analysis for operations-heavy businesses. Public-data studies, methods, and interactive dashboards.";
const CV_URL = "/cv.pdf";
const CONTACT = {
  organization: "David Zatara",
  addressLines: [
    "Data & Business Analysis",
    "Los Angeles, California"
  ],
  emails: [
    "hello@example.com"
  ]
};
const SOCIAL_LINKS = [
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: "email"
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "linkedin"
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: "github"
  }
];
const FOOTER_CREDIT = {
  designerName: "Astro Scholar",
  designerUrl: "https://github.com/shravanngoswamii/astro-scholar",
  sourceLabel: "Theme",
  sourceUrl: "https://github.com/shravanngoswamii/astro-scholar"
};
const UMAMI_WEBSITE_ID = "";

export { CV_URL as C, FOOTER_CREDIT as F, SITE_TITLE as S, UMAMI_WEBSITE_ID as U, SITE_DESCRIPTION as a, CONTACT as b, createComponent as c, SOCIAL_LINKS as d };
