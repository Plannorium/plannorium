import type { Metadata, Viewport } from "next";

/*
  Search metadata for public pages.

  Every public page states its own canonical URL, title and description.
  Before this, only the root layout set them, and Next.js passes a parent's
  `alternates.canonical` and `openGraph` down to every page that doesn't set
  its own: so /pricing, /features, /security and every guide page told
  search engines "I am the homepage" and carried the homepage's title, and
  only the homepage could rank.

  Titles and descriptions are English on purpose: the site has one URL per
  page and the language is switched inside the app, so English is what
  search engines read. Visible page text stays translated as before.
*/

export const SITE_URL = "https://plannorium.com";
export const SITE_NAME = "Plannorium";
export const SHARE_IMAGE = {
  url: "/plannorium-og.png",
  width: 1200,
  height: 630,
  alt: "Plannorium Keystone Bars wordmark in limestone and emerald on an obsidian background.",
};

type PageSeo = {
  /** Path of the page itself, e.g. "/pricing". */
  path: string;
  /** Page title without the brand; the root template adds " | Curenium". */
  title: string;
  description: string;
  /** Where search engines should treat this content as living, if not `path`. */
  canonical?: string;
  /** Keep the page out of search results (it stays reachable). */
  noindex?: boolean;
};

export function pageMetadata({ path, title, description, canonical, noindex }: PageSeo): Metadata {
  const url = `${SITE_URL}${canonical ?? path}`;
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [SHARE_IMAGE],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [SHARE_IMAGE.url],
      creator: "@plannorium",
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/*
  Public pages allow pinch-zoom (an accessibility requirement that search
  engines' mobile checks also look for). The signed-in app keeps the root
  viewport, which disables zoom so form fields don't jump on focus.
*/
export const publicViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Set explicitly: Next.js merges viewport settings with the root layout's,
  // so leaving these out would inherit its maximumScale: 1 / no-zoom.
  maximumScale: 5,
  userScalable: true,
  themeColor: "#000000",
  viewportFit: "cover",
};
