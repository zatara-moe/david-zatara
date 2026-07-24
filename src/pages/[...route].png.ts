import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { generateOgImage } from "../utils/generateOgImage";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";

export async function getStaticPaths() {
    const posts = await getCollection('work');

    // Base static pages
    const staticPages = [
        { params: { route: 'og' }, props: { title: SITE_TITLE, subtitle: SITE_DESCRIPTION } },
        { params: { route: 'about' }, props: { title: 'About', subtitle: SITE_TITLE } },
        { params: { route: 'work' }, props: { title: 'Work', subtitle: SITE_TITLE } },
    ];

    // Dynamic blog posts
    const workPages = posts.map((post) => ({
        params: { route: `work/${post.id}` },
        props: { title: post.data.title, subtitle: SITE_TITLE },
    }));

    return [...staticPages, ...workPages];
}

export const GET: APIRoute = async ({ props }) => {
    const safeTitle = (props.title as string).replace(/&/g, 'and');
    return new Response(await generateOgImage(safeTitle, props.subtitle as string), {
        headers: { "Content-Type": "image/png" },
    });
};
