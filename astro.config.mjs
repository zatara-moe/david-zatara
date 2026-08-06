// @ts-check

import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

// https://astro.build/config
export default defineConfig({
	site: 'https://davidzatara.com',
	base: process.env.BASE_PATH || '/',
	redirects: {
		'/projects': '/cv',
	},
	integrations: [
		mdx(),
		sitemap({
			// Dashboards are static HTML in public/, not Astro pages, so the
			// sitemap integration never sees them on its own. The ecommerce
			// demo stays out on purpose: noindex is still set in that file,
			// and this list should match that decision.
			customPages: [
				'https://davidzatara.com/work/staffing-compliance/',
			],
		})
	],
	markdown: {
		shikiConfig: {
			themes: {
				light: 'github-light',
				dark: 'github-dark',
			},
		},
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [rehypeKatex],
		}),
	},
	build: {
		inlineStylesheets: 'always',
	},
});
