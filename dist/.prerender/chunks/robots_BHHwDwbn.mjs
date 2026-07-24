const GET = ({ site, url }) => {
  const robots = `
User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap-index.xml", site || url).href}
  `.trim();
  return new Response(robots, {
    headers: { "Content-Type": "text/plain" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
