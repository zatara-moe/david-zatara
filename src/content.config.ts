import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

type SchemaContext = { image: () => any };

/**
 * Shared research metadata.
 *
 * `dataType` is deliberately required on every research piece. It renders as a
 * visible badge so a reader always knows whether they are looking at real
 * public data, anonymized client data, or an illustrative model. Stating this
 * up front is what makes the analysis credible rather than decorative.
 */
const researchMeta = {
	dataSource: z.string().optional(),
	dataSourceUrl: z.string().url().optional(),

	// REQUIRED: honesty badge. Never omit this.
	dataType: z.enum(['public', 'synthetic', 'client-anonymized', 'mixed']),

	methods: z.array(z.string()).optional(),
	lastAnalyzed: z.coerce.date().optional(),
	limitations: z.string().optional(),
	reproducibleUrl: z.string().url().optional(),
	keyFinding: z.string().optional(),
};

const research = defineCollection({
	loader: glob({ base: './src/content/research', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }: SchemaContext) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			authors: z.array(z.string()).optional(),
			toc: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			sector: z.string().optional(),
			hasDashboard: z.boolean().optional(),
			...researchMeta,
		}),
});

const casestudies = defineCollection({
	loader: glob({ base: './src/content/casestudies', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }: SchemaContext) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			authors: z.array(z.string()).optional(),
			toc: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			sector: z.string().optional(),
			outcome: z.string().optional(),
			hasDashboard: z.boolean().optional(),
			...researchMeta,
		}),
});

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }: SchemaContext) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			authors: z.array(z.string()).optional(),
			toc: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
		}),
});

export const collections = { research, casestudies, blog };
