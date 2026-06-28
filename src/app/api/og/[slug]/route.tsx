// /api/og/[slug]/route.tsx — Dynamic OG image generation via next/og ImageResponse.
// Edge runtime. Generates a 1200x630 branded OG image per article with the
// title, category, author, and BoatGuider branding.
// Supports ?theme=dark (default) and ?theme=light query param for theme variant.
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

// Theme palettes for the OG image
const THEMES = {
  dark: {
    bg: "linear-gradient(135deg, #0a3540 0%, #0f4c5c 50%, #072530 100%)",
    logoBg: "#0f4c5c",
    titleColor: "#ffffff",
    textColor: "#ffffff",
    subtextColor: "rgba(255,255,255,0.6)",
    borderColor: "rgba(244, 162, 97, 0.25)",
    accent: "#f4a261",
    accentBg: "rgba(244, 162, 97, 0.15)",
    accentBorder: "rgba(244, 162, 97, 0.4)",
    ringBorder: "rgba(244, 162, 97, 0.12)",
    ringBorderInner: "rgba(244, 162, 97, 0.08)",
    authorBg: "rgba(244, 162, 97, 0.2)",
  },
  light: {
    bg: "linear-gradient(135deg, #fcefd7 0%, #f4a261 40%, #fcefd7 100%)",
    logoBg: "#0f4c5c",
    titleColor: "#0a3540",
    textColor: "#0a3540",
    subtextColor: "rgba(10, 53, 64, 0.65)",
    borderColor: "rgba(15, 76, 92, 0.2)",
    accent: "#0f4c5c",
    accentBg: "rgba(15, 76, 92, 0.1)",
    accentBorder: "rgba(15, 76, 92, 0.3)",
    ringBorder: "rgba(15, 76, 92, 0.1)",
    ringBorderInner: "rgba(15, 76, 92, 0.06)",
    authorBg: "rgba(15, 76, 92, 0.15)",
  },
} as const;

type Theme = keyof typeof THEMES;

export async function GET(request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return new Response("Not found", { status: 404 });
  }

  // Detect theme from query param (?theme=light or ?theme=dark)
  const url = new URL(request.url);
  const themeParam = url.searchParams.get("theme");
  const theme: Theme = themeParam === "light" ? "light" : "dark";
  const t = THEMES[theme];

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
          background: t.bg,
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
            border: `3px solid ${t.ringBorder}`,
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
              border: `2px solid ${t.ringBorderInner}`,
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
                background: t.logoBg,
                border: `2px solid ${t.accent}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                color: t.accent,
                fontWeight: 700,
              }}
            >
              BG
            </div>
            <div style={{ fontSize: "28px", fontWeight: 700, color: t.textColor }}>
              {siteConfig.brand.name}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 20px",
              borderRadius: "999px",
              background: t.accentBg,
              border: `1px solid ${t.accentBorder}`,
              fontSize: "18px",
              fontWeight: 600,
              color: t.accent,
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
              color: t.titleColor,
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
            borderTop: `1px solid ${t.borderColor}`,
            paddingTop: "30px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: t.authorBg,
                border: `2px solid ${t.accent}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: 700,
                color: t.accent,
              }}
            >
              {authorName.split(" ").map((p) => p[0]).join("").slice(0, 2)}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: "20px", fontWeight: 600, color: t.textColor }}>
                {authorName}
              </div>
              <div style={{ fontSize: "16px", color: t.subtextColor }}>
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
              color: t.subtextColor,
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
