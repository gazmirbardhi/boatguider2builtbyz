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
      content,
    };
    posts.push(post);
    console.log(`[prebuild] ✓ ${post.slug} (${post.wordCount} words, ${post.readingTime} min)`);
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
