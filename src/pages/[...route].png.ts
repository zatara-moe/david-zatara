import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { generateOgImage } from "../utils/generateOgImage";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";
import projectsData from "../data/projects.json";

export async function getStaticPaths() {
    const posts = await getCollection('blog');

    // Base static pages
    const staticPages = [
        { params: { route: 'og' }, props: { title: SITE_TITLE, subtitle: SITE_DESCRIPTION } },
        { params: { route: 'about' }, props: { title: 'About', subtitle: SITE_TITLE } },
        { params: { route: 'projects' }, props: { title: 'Case Studies', subtitle: SITE_TITLE } },
        { params: { route: 'publications' }, props: { title: 'Research', subtitle: SITE_TITLE } },
        { params: { route: 'services' }, props: { title: 'Services', subtitle: SITE_TITLE } },
        { params: { route: 'blog' }, props: { title: 'Notes', subtitle: SITE_TITLE } },
    ];

    // Dynamic blog posts
    const blogPages = posts.map((post) => ({
        params: { route: `blog/${post.id}` },
        props: { title: post.data.title, subtitle: 'Note' },
    }));

    const projectPages = projectsData.map((project) => ({
        params: { route: `projects/${project.id}` },
        props: { title: project.title, subtitle: 'Case Study' },
    }));

    return [...staticPages, ...blogPages, ...projectPages];
}

export const GET: APIRoute = async ({ props }) => {
    const safeTitle = (props.title as string).replace(/&/g, 'and');
    try {
        return new Response(await generateOgImage(safeTitle, props.subtitle as string), {
            headers: { "Content-Type": "image/png" },
        });
    } catch (error) {
        // OG generation needs a font fetched over the network at build time. If
        // that is unavailable (offline build, firewalled CI, rate limit), warn
        // and emit a 1x1 transparent PNG rather than aborting the entire build
        // and losing every other asset along with it.
        console.warn(`[og] Skipped OG image for "${safeTitle}": ${error instanceof Error ? error.message : error}`);
        const blank = Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
            'base64'
        );
        return new Response(blank, { headers: { "Content-Type": "image/png" } });
    }
};
