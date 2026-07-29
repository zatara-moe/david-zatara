import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

type SchemaContext = { image: () => any };

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }: SchemaContext) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			authors: z.array(z.string()).optional(), // References 'id' in authors.json
			toc: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			// Routing field. 'working-paper' and 'note' render on /publications;
			// 'practice' pieces describe how engagements run and render on /projects.
			category: z.enum(['working-paper', 'note', 'practice']).default('note'),
			// Working-paper-only citation metadata. Optional so notes and practice
			// pieces are unaffected. When set on a working-paper entry, BlogPost
			// renders a ScholarlyArticle schema and a visible "Cite this paper"
			// block instead of the plain Article schema.
			formalTitle: z.string().optional(),
			paperNumber: z.number().optional(),
			paperSlug: z.string().optional(),
			// 'draft' marks a paper published with sections still in preparation.
			// Drives the visible status badge on the paper page and homepage.
			paperStatus: z.enum(['complete', 'draft']).optional(),
			// Optional stat cards for the homepage featured band. Reuse the same
			// numbers already stated in the paper's own TL;DR section — never
			// introduce a figure here that doesn't already appear on the paper page.
			featuredStats: z.array(z.object({
				num: z.string(),
				label: z.string(),
			})).optional(),
			repoUrl: z.string().optional(),
			datasetName: z.string().optional(),
			datasetSource: z.string().optional(),
			datasetRetrieved: z.string().optional(),
		}),
});

export const collections = { blog };
