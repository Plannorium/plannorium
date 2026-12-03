import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllPosts } from "@/utils/markdown";
// Post dates are written for readers ("July 12, 2026"); sitemaps need ISO
// dates (YYYY-MM-DD), so convert, and leave the date out if it can't be read.
function isoDate(date?: string): string | undefined {
  if (!date) return undefined;
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return undefined;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// Public pages and the date their content last meaningfully changed (ISO).
// Update a page's date when its content changes, so search engines recrawl it.
const pages = [
  { path: "", lastModified: "2026-12-03" },
  { path: "/roadmap", lastModified: "2026-12-03" },
  { path: "/team", lastModified: "2026-10-30" },
  { path: "/industries", lastModified: "2026-12-03" },
  { path: "/brand", lastModified: "2026-12-03" },
  { path: "/about", lastModified: "2026-10-30" },
  { path: "/ecosystem", lastModified: "2026-12-03" },
  { path: "/vision", lastModified: "2026-10-30" },
  { path: "/manifesto", lastModified: "2026-10-21" },
  { path: "/careers", lastModified: "2026-10-21" },
  { path: "/blog", lastModified: "2026-10-21" },
  { path: "/security", lastModified: "2026-10-21" },
  { path: "/compliance", lastModified: "2026-10-21" },
  { path: "/privacy", lastModified: "2026-10-21" },
  { path: "/terms", lastModified: "2026-10-21" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map(({ path, lastModified }) => ({ url: SITE_URL + path, lastModified })),
    ...getAllPosts().map(post => {
      const lastModified = isoDate(post.date);
      return { url: `${SITE_URL}/blog/${post.slug}`, ...(lastModified ? { lastModified } : {}) };
    }),
  ];
}
