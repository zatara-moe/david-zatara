/* Interactive case-study demonstrations, by project slug.
   A project with an entry here gets a "Try it yourself" section on its case study.
   Each demo is an Astro component built on src/components/world/demos/DemoShell.astro. */
export const DEMOS: Record<string, { component: string; title: string; minutes: number }> = {
  churpie: { component: 'ChurpieDemo', title: 'Make a group video card in a minute', minutes: 1 },
};
