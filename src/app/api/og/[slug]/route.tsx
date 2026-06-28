// /api/og/[slug]/route.ts — Dynamic OG image generation via next/og ImageResponse.
// Edge runtime. Generates a 1200x630 branded OG image per article with the
// title, category, author, and BoatGuider branding.
import { ImageResponse } from "next/og";
import { getPost } from "@/lib/mdx";
import { getAuthor } from "@/lib/authors";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";

// Cache for 1 hour at the edge, 1 day in the CDN
export const revalidate = 3600;

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return new Response("Not found", { status: 404 });
  }

  let authorName = post.author;
  try {
    authorName = getAuthor(post.author).name;
  } catch {
    /* fall back to id */
  }

  const title = post.title.length > 90 ? post.title.slice(0, 87) + "…" : post.title;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #0a3540 0%, #0f4c5c 50%, #072530 100%)",
          padding: "60px",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Decorative compass rose (top-right) */}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            border: "3px solid rgba(244, 162, 97, 0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              border: "2px solid rgba(244, 162, 97, 0.08)",
            }}
          />
        </div>

        {/* Top bar: brand + category */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "40px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Logo mark */}
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "#0f4c5c",
                border: "2px solid #f4a261",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                color: "#f4a261",
                fontWeight: 700,
              }}
            >
              BG
            </div>
            <div style={{ fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>
              {siteConfig.brand.name}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 20px",
              borderRadius: "999px",
              background: "rgba(244, 162, 97, 0.15)",
              border: "1px solid rgba(244, 162, 97, 0.4)",
              fontSize: "18px",
              fontWeight: 600,
              color: "#f4a261",
            }}
          >
            {post.category}
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: "60px",
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#ffffff",
              maxWidth: "1000px",
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom bar: author + reading time */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 162, 97, 0.25)",
            paddingTop: "30px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "rgba(244, 162, 97, 0.2)",
                border: "2px solid #f4a261",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: 700,
                color: "#f4a261",
              }}
            >
              {authorName.split(" ").map((p) => p[0]).join("").slice(0, 2)}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: "20px", fontWeight: 600, color: "#ffffff" }}>
                {authorName}
              </div>
              <div style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)" }}>
                {siteConfig.brand.url.replace("https://", "")}
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "18px",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <span>{post.readingTime} min read</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "cache-control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "content-type": "image/png",
      },
    },
  );
}
