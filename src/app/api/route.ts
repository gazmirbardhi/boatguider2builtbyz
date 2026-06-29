// /api/route.ts — Edge runtime health check + site metadata endpoint.
// Declares edge runtime explicitly per Cloudflare deployment rules.
export const runtime = "edge";

export async function GET() {
  return Response.json(
    {
      status: "ok",
      service: "boatguider",
      time: new Date().toISOString(),
      endpoints: [
        "/api",
        "/api/contact",
        "/feed.xml",
        "/search-index.json",
        "/sitemap.xml",
        "/robots.txt",
      ],
    },
    {
      headers: {
        "cache-control": "public, max-age=60, s-maxage=300",
        "content-type": "application/json; charset=utf-8",
      },
    },
  );
}
