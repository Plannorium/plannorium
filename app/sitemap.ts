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

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/ecosystem", "/vision", "/manifesto", "/careers", "/blog", "/security", "/compliance", "/privacy", "/terms"];
  return [
    ...pages.map(path => ({ url: SITE_URL + path })),
    ...getAllPosts().map(post => {
      const lastModified = isoDate(post.date);
      return { url: `${SITE_URL}/blog/${post.slug}`, ...(lastModified ? { lastModified } : {}) };
    }),
  ];
}
