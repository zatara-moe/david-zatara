import satori from 'satori';
import { html } from 'satori-html';
import { Resvg } from '@resvg/resvg-js';
import { SITE_TITLE } from '../consts';

const OG_TAGLINE = 'Operations Data Analyst and Consultant';

async function loadGoogleFont(font: string, text: string) {
    const API = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`;

    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
        try {
            const cssRes = await fetch(API, {
                headers: { "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1" }
            });
            if (!cssRes.ok) throw new Error(`Font CSS request failed: ${cssRes.status}`);
            const css = await cssRes.text();
            const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/);
            if (!resource) throw new Error("Failed to parse font URL from Google Fonts response");
            const res = await fetch(resource[1]);
            if (!res.ok) throw new Error(`Font file request failed: ${res.status}`);
            return await res.arrayBuffer();
        } catch (error) {
            lastError = error;
            if (attempt < 2) await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
        }
    }
    throw lastError instanceof Error ? lastError : new Error("Failed to download dynamic font");
}

export async function generateOgImage(title: string, subtitle: string) {
    const textToLoad = title + subtitle + OG_TAGLINE + SITE_TITLE + "davidzatara.com ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,/:-–%";
    const fontDataRegular = await loadGoogleFont("Public+Sans", textToLoad);
    const fontDataBold = await loadGoogleFont("Public+Sans:wght@600", textToLoad);

    const markup = html`
        <div style="background-color: #ffffff; width: 100%; height: 100%; display: flex; flex-direction: column; font-family: 'Public Sans'; border-top: 12px solid #003366;">
            <div style="display: flex; flex-direction: column; justify-content: space-between; padding: 60px 72px 56px; width: 100%; height: 100%;">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 18px; font-weight: 600; color: #003366; text-transform: uppercase; letter-spacing: 0.1em;">${subtitle}</span>
                </div>
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <div style="color: #14161a; font-size: 68px; font-weight: 600; line-height: 1.1; letter-spacing: -0.025em; max-width: 960px; overflow: hidden; max-height: 300px;">
                        ${title}
                    </div>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid #e4e7ec; padding-top: 24px;">
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                        <span style="color: #5a6270; font-size: 22px; font-weight: 400;">${OG_TAGLINE}</span>
                        <span style="color: #14161a; font-size: 26px; font-weight: 600;">${SITE_TITLE}</span>
                    </div>
                    <span style="color: #5a6270; font-size: 20px;">davidzatara.com</span>
                </div>
            </div>
        </div>
    `;

    const svg = await satori(markup, {
        width: 1200,
        height: 630,
        fonts: [
            { name: "Public Sans", data: fontDataRegular, weight: 400, style: "normal" },
            { name: "Public Sans", data: fontDataBold, weight: 600, style: "normal" }
        ],
    });

    const resvg = new Resvg(svg);
    const pngData = resvg.render();
    return new Uint8Array(pngData.asPng());
}
