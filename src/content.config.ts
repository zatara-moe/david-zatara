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

const work = defineCollection({
	loader: glob({ base: './src/content/work', pattern: '**/*.{md,mdx}' }),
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

			// Distinguishes an applied study from an engagement write-up
			// within the single unified collection.
			kind: z.enum(['study', 'case-study']).default('study'),
			status: z.enum(['published', 'in-progress']).default('published'),
			outcome: z.string().optional(),
			...researchMeta,
		}),
});

export const collections = { work };
