import type { RequestHandler } from "@sveltejs/kit";

export const GET: RequestHandler = async () => {
    const pages = [
        "",
        "/menu",
        "/about",
        "/contact-us",
        "/reservation",
        "/gallery",
        "/events",
        "/offers",
        "/faq",
        "/insights",
    ];
    const base = "https://eato.restaurant";
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
    .map(
        (p) => `  <url>
    <loc>${base}${p}</loc>
    <changefreq>weekly</changefreq>
    <priority>${p === "" ? "1.0" : "0.8"}</priority>
  </url>`,
    )
    .join("\n")}
</urlset>`;
    return new Response(xml, {
        headers: { "Content-Type": "application/xml" },
    });
};
