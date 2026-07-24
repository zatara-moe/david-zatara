import { m as maybeRenderHead, b as addAttribute, c as renderTemplate, G as createVNode, F as Fragment, _ as __astro_tag_component__ } from './prerender_Dvi041MW.mjs';
import { c as createComponent } from './consts_Brcob_We.mjs';
import 'piccolore';
import 'clsx';

const $$Dashboard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Dashboard;
  const { src, title, height = 820, caption } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<figure class="dashboard-embed" data-astro-cid-muti6tv6> <div class="dashboard-bar" data-astro-cid-muti6tv6> <span class="dashboard-title" data-astro-cid-muti6tv6>${title}</span> <a${addAttribute(src, "href")} target="_blank" rel="noopener noreferrer" class="dashboard-expand" data-astro-cid-muti6tv6>
Open full screen
</a> </div> <iframe${addAttribute(src, "src")}${addAttribute(title, "title")} loading="lazy"${addAttribute(`height:${height}px`, "style")} sandbox="allow-scripts allow-same-origin allow-popups" data-astro-cid-muti6tv6></iframe> ${caption && renderTemplate`<figcaption data-astro-cid-muti6tv6>${caption}</figcaption>`} </figure>`;
}, "/home/claude/zatara-research/src/components/Dashboard.astro", void 0);

/*<Dashboard
src="/dashboards/example.html"
title="Example Dashboard"
height={820}
caption="Figure 1. Caption explaining what the reader is looking at and how to read it."
/>*/
const frontmatter = {
  "title": "Template: How to Structure a Research Piece",
  "description": "A working template showing the IMRaD structure, research metadata, and dashboard embedding. Duplicate this file to start a new study.",
  "pubDate": "2026-07-23T00:00:00.000Z",
  "authors": ["david-zatara"],
  "tags": ["methods", "template"],
  "sector": "Methods",
  "toc": true,
  "dataType": "synthetic",
  "dataSource": "No real dataset. This file demonstrates structure only.",
  "methods": ["Template", "IMRaD"],
  "lastAnalyzed": "2026-07-23T00:00:00.000Z",
  "keyFinding": "This is the one-sentence answer a skimming reader should get in five seconds. Lead with the conclusion, not the setup.",
  "limitations": "This template contains no real analysis. It exists to demonstrate the article structure and metadata fields. Delete it once real studies are published."
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "introduction",
    "text": "Introduction"
  }, {
    "depth": 2,
    "slug": "methods",
    "text": "Methods"
  }, {
    "depth": 2,
    "slug": "results",
    "text": "Results"
  }, {
    "depth": 2,
    "slug": "discussion",
    "text": "Discussion"
  }, {
    "depth": 3,
    "slug": "limitations",
    "text": "Limitations"
  }, {
    "depth": 3,
    "slug": "what-this-means-in-practice",
    "text": "What this means in practice"
  }, {
    "depth": 2,
    "slug": "references",
    "text": "References"
  }];
}
function _createMdxContent(props) {
  const _components = {
    h2: "h2",
    h3: "h3",
    li: "li",
    p: "p",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...props.components
  };
  return createVNode(Fragment, {
    children: [createVNode(_components.h2, {
      id: "introduction",
      children: "Introduction"
    }), "\n", createVNode(_components.p, {
      children: "State the question and why it matters to someone running a business. Two or three\nparagraphs at most. A reader should understand what is being asked and why they\nshould care before they hit the first heading."
    }), "\n", createVNode(_components.p, {
      children: "Name the gap. What do people currently assume, and what is actually unknown or\npoorly measured? This is where the value of the piece is established."
    }), "\n", createVNode(_components.h2, {
      id: "methods",
      children: "Methods"
    }), "\n", createVNode(_components.p, {
      children: "Describe the data and what was done to it, in enough detail that someone could\nrepeat it. This section is what separates research from content marketing."
    }), "\n", createVNode(_components.p, {
      children: "Cover:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Data source."
        }), " Where it came from, which release or version, and the date pulled."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Scope."
        }), " How many records, which time period, which filters were applied."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Cleaning."
        }), " What was removed or corrected, and why."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Analysis."
        }), " The actual technique. Name it plainly."]
      }), "\n"]
    }), "\n", createVNode("div", {
      class: "callout",
      "data-callout": "note",
      children: createVNode(_components.p, {
        children: "Be specific about exclusions. “Facilities with incomplete staffing data were\nexcluded (n = 412)” is far more credible than silence about it."
      })
    }), "\n", createVNode(_components.h2, {
      id: "results",
      children: "Results"
    }), "\n", createVNode(_components.p, {
      children: "Report what the data shows. No interpretation yet, just findings."
    }), "\n", createVNode(_components.p, {
      children: "This is where charts and dashboards belong. An embedded dashboard looks like this:"
    }), "\n", "\n", createVNode(_components.p, {
      children: "Every figure gets a caption that explains how to read it. A chart without a caption\nassumes the reader will do interpretive work they will not do."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Metric"
          }), createVNode(_components.th, {
            children: "Group A"
          }), createVNode(_components.th, {
            children: "Group B"
          }), createVNode(_components.th, {
            children: "Difference"
          })]
        })
      }), createVNode(_components.tbody, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Example"
          }), createVNode(_components.td, {
            children: "00.0"
          }), createVNode(_components.td, {
            children: "00.0"
          }), createVNode(_components.td, {
            children: "00.0"
          })]
        })
      })]
    }), "\n", createVNode(_components.h2, {
      id: "discussion",
      children: "Discussion"
    }), "\n", createVNode(_components.p, {
      children: "Now interpret. What do the results mean, and what should someone do differently\nbecause of them?"
    }), "\n", createVNode(_components.p, {
      children: "Separate what the data supports from what it merely suggests. Being explicit about\nthis distinction is the strongest credibility signal in the whole piece."
    }), "\n", createVNode(_components.h3, {
      id: "limitations",
      children: "Limitations"
    }), "\n", createVNode(_components.p, {
      children: "State plainly what this analysis cannot tell you. Correlation without causation,\nmissing variables, self-reported data, sample restrictions. Every study has these.\nNaming them is not a weakness; concealing them is."
    }), "\n", createVNode(_components.h3, {
      id: "what-this-means-in-practice",
      children: "What this means in practice"
    }), "\n", createVNode(_components.p, {
      children: "Close with the operational takeaway. If someone runs a business in this sector,\nwhat should they check on Monday morning?"
    }), "\n", createVNode(_components.h2, {
      id: "references",
      children: "References"
    }), "\n", createVNode(_components.p, {
      children: "Cite sources properly. Link to the dataset, the documentation, and any prior work\nthe analysis builds on."
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}

const url = "src/content/research/imrad-template.mdx";
const file = "/home/claude/zatara-research/src/content/research/imrad-template.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/claude/zatara-research/src/content/research/imrad-template.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
