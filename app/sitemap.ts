import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllPosts } from "@/utils/markdown";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/ecosystem", "/vision", "/manifesto", "/careers", "/blog", "/security", "/compliance", "/privacy", "/terms"];
  return [...pages.map(path => ({ url: SITE_URL + path })), ...getAllPosts().map(post => ({ url: `${SITE_URL}/blog/${post.slug}`, ...(post.date ? { lastModified: post.date } : {}) }))];
}
