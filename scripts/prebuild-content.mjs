/**
 * BoatGuider — Prebuild content compiler
 *
 * Walks content/blog/*.mdx, extracts frontmatter via gray-matter, computes
 * reading time, extracts a table of contents from H2/H3 headings, and writes
 * a single JSON file to src/lib/posts-data.json. The Next.js app imports
 * this JSON as a static module — no filesystem access at runtime, fully
 * edge-safe.
 *
 * Run via: `node scripts/prebuild-content.mjs`
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import glob from "fast-glob";
import matter from "gray-matter";
import readingTime from "reading-time";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content", "blog");
const OUT_FILE = path.join(ROOT, "src", "lib", "posts-data.json");

/** Minimal slugify: lowercase, dashes, strip non-alphanumerics. */
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/<[^>]+>/g, "") // strip any inline HTML
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Extract H2/H3 headings from MDX source. Skips headings inside code fences
 * and frontmatter. Produces { id, text, level } items for the article TOC.
 */
function extractToc(content) {
  const lines = content.split("\n");
  const toc = [];
  let inFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line) || /^\s*~~~/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.*)$/.exec(line);
    if (m) {
      const level = m[1].length;
      const text = m[2]
        .replace(/<[^>]+>/g, "")
        .replace(/[`*_~]/g, "")
        .trim();
      if (text) {
        toc.push({ id: slugify(text), text, level });
      }
    }
  }
  return toc;
}

/**
 * Extract FAQ Q&A pairs from MDX source. Looks for a heading containing
 * "FAQ" or "Frequently Asked", then parses subsequent bold-question + answer
 * blocks until the next same-level heading.
 *
 * Supported question formats:
 *   **Q: What is ...?** or **What is ...?**
 *   ### What is ...?  (h3 questions under an h2 FAQ heading)
 *
 * Returns [{ question, answer }] or [] if no FAQ section found.
 */
function extractFaq(content) {
  const lines = content.split("\n");
  const faqs = [];
  let inFence = false;
  let inFaqSection = false;
  let faqHeadingLevel = null;
  let currentQuestion = null;
  let answerBuffer = [];

  const flushCurrent = () => {
    if (currentQuestion && answerBuffer.length > 0) {
      const answer = answerBuffer.join(" ").replace(/\s+/g, " ").trim();
      if (answer) {
        faqs.push({ question: currentQuestion, answer });
      }
    }
    currentQuestion = null;
    answerBuffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line) || /^\s*~~~/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    // Detect FAQ section heading
    const headingMatch = /^(#{1,4})\s+(.*)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].replace(/[`*_~]/g, "").trim();
      if (/faq|frequently asked/i.test(text)) {
        inFaqSection = true;
        faqHeadingLevel = level;
        flushCurrent();
        continue;
      }
      // Exit FAQ section if we hit a heading at same or higher level
      if (inFaqSection && level <= faqHeadingLevel) {
        flushCurrent();
        inFaqSection = false;
        faqHeadingLevel = null;
        continue;
      }
      // h3 questions under an h2 FAQ section
      if (inFaqSection && level === faqHeadingLevel + 1) {
        flushCurrent();
        currentQuestion = text;
        continue;
      }
    }

    if (!inFaqSection) continue;

    // Detect bold question: **Q: ...?** or **...?**
    const boldQ = /^\s*\*\*(?:Q:\s*)?(.+?\?)\*\*\s*$/.exec(line);
    if (boldQ) {
      flushCurrent();
      currentQuestion = boldQ[1].replace(/[`*_~]/g, "").trim();
      continue;
    }

    // Accumulate answer text
    if (currentQuestion) {
      const cleaned = line
        .replace(/<[^>]+>/g, "")
        .replace(/[`*_~]/g, "")
        .trim();
      if (cleaned) {
        answerBuffer.push(cleaned);
      }
    }
  }
  flushCurrent();
  return faqs;
}

async function main() {
  console.log("[prebuild] Scanning", CONTENT_DIR, "for *.mdx files...");
  const files = await glob("**/*.mdx", { cwd: CONTENT_DIR, absolute: true });
  if (files.length === 0) {
    console.warn("[prebuild] WARNING: no .mdx files found in", CONTENT_DIR);
  }

  const posts = [];
  for (const file of files) {
    const raw = await fs.readFile(file, "utf8");
    const { data, content } = matter(raw);
    const slug = data.slug ?? path.basename(file, ".mdx");
    const rt = readingTime(content);

    if (!data.title) {
      throw new Error(`[prebuild] ${file} is missing required "title" frontmatter`);
    }
    if (!data.date) {
      throw new Error(`[prebuild] ${file} is missing required "date" frontmatter`);
    }
    if (!data.category) {
      throw new Error(`[prebuild] ${file} is missing required "category" frontmatter`);
    }
    if (!data.author) {
      throw new Error(`[prebuild] ${file} is missing required "author" frontmatter`);
    }

    // SEO validation — warnings (not errors) for suboptimal lengths
    const titleLen = String(data.title).length;
    const descLen = String(data.description ?? "").length;
    if (titleLen > 65) {
      console.warn(`[prebuild] ⚠ ${slug}: title is ${titleLen} chars (recommended ≤60). May truncate in SERP.`);
    }
    if (descLen > 0 && (descLen < 120 || descLen > 160)) {
      console.warn(`[prebuild] ⚠ ${slug}: description is ${descLen} chars (recommended 120-160). May truncate or be too short for SERP.`);
    }
    if (descLen === 0) {
      console.warn(`[prebuild] ⚠ ${slug}: missing description — Google will auto-generate one (suboptimal for CTR).`);
    }
    if (!data.coverAlt) {
      console.warn(`[prebuild] ⚠ ${slug}: missing coverAlt — image alt text is important for SEO and accessibility.`);
    }
    // Check word count
    if (rt.words < 1000) {
      console.warn(`[prebuild] ⚠ ${slug}: only ${rt.words} words (recommended 1,200+ for competitive topics).`);
    }
    // Check internal link density
    const internalLinks = (content.match(/\]\(\/(?:blog|glossary|authors|about|contact|tags|compare|finder|quiz|calculator)/g) || []).length;
    const expectedLinks = Math.ceil(rt.words / 1000 * 3);
    if (internalLinks < expectedLinks) {
      console.warn(`[prebuild] ⚠ ${slug}: ${internalLinks} internal links (recommended ${expectedLinks}+ for ${rt.words} words).`);
    }
    // Check external link density
    const externalLinks = (content.match(/\]\(https?:\/\//g) || []).length;
    if (externalLinks < 2) {
      console.warn(`[prebuild] ⚠ ${slug}: ${externalLinks} external links (recommended 2-3 to authoritative sources).`);
    }

    const post = {
      slug,
      title: String(data.title),
      description: String(data.description ?? ""),
      date: new Date(data.date).toISOString(),
      updated: data.updated ? new Date(data.updated).toISOString() : undefined,
      category: String(data.category),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      author: String(data.author),
      featured: Boolean(data.featured ?? false),
      coverImage: data.coverImage ? String(data.coverImage) : undefined,
      coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
      readingTime: Math.max(1, Math.round(rt.minutes)),
      wordCount: rt.words,
      toc: extractToc(content),
      faq: extractFaq(content),
      content,
    };
    posts.push(post);
    const faqNote = post.faq.length > 0 ? `, ${post.faq.length} FAQ` : "";
    console.log(`[prebuild] ✓ ${post.slug} (${post.wordCount} words, ${post.readingTime} min${faqNote})`);
  }

  // Sort newest first so the runtime helpers can trust ordering.
  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(posts, null, 2), "utf8");
  console.log(`[prebuild] Wrote ${posts.length} posts → ${path.relative(ROOT, OUT_FILE)}`);
}

main().catch((err) => {
  console.error("[prebuild] FAILED:", err);
  process.exit(1);
});
