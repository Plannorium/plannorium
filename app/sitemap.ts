import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://plannorium.com';
  const staticPages = [
    '',
    '/ecosystem',
    '/vision',
    '/manifesto',
    '/careers',
    '/blog',
    '/security',
    '/compliance',
    '/privacy',
    '/terms',
  ];
  const blogPosts = [
    'why-hospitals-stuck-fragmented-systems-2026',
    'dtac-readiness-checklist',
    'best-hipaa-compliant-embedded-e-signature-api-healthcare-saas',
    'plannorium-sign-vs-docusign-vs-dropbox-sign-vs-pandadoc-2026-comparison',
    'multi-party-consent-gcc',
  ];

  return [
    ...staticPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: path === '' ? 'monthly' as const : 'yearly' as const,
      priority: path === '' ? 1 : path === '/ecosystem' ? 0.9 : 0.7,
    })),
    ...blogPosts.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
