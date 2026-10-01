import type { Metadata } from 'next';
import Script from 'next/script';
import { Suspense } from 'react';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/sora';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { PHProvider, PostHogPageview } from './providers';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: {
    default: "Plannorium",
    template: `%s | Plannorium`,
  },
  description:
    "Plannorium is a technology company focused on building high quality software and SaaS products that improve how people work, communicate, and experience digital systems.",
  applicationName: "Plannorium",
  authors: [{ name: "Plannorium", url: "https://plannorium.com" }],
  generator: "Next.js",
  keywords: [
    "healthcare operations software",
    "clinical workflow software",
    "digital signature software",
    "document collaboration software",
    "fashion production software",
    "secure digital identity",
    "connected business software",
    "Curenium",
    "Plannorium Sign",
    "Aenex",
    "Fabrin",
    "Plannorium ID",
    "برمجيات عمليات الرعاية الصحية",
    "برمجيات التوقيع الرقمي",
    "برمجيات تعاون المستندات",
    "الهوية الرقمية الآمنة",
  ],
  referrer: "origin-when-cross-origin",
  creator: "Plannorium",
  publisher: "Plannorium",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Plannorium | Your Vision, Engineered.",
    description:
      "Plannorium is a technology company focused on building high quality software and SaaS products that improve how people work, communicate, and experience digital systems.",
    url: "https://plannorium.com",
    siteName: "Plannorium",
    images: [
      {
        url: "https://www.plannorium.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Plannorium - Software Development & Creative Design",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plannorium | Your Vision, Engineered.",
    description:
      "Plannorium is a technology company focused on building high quality software and SaaS products that improve how people work, communicate, and experience digital systems.",
    images: ["https://www.plannorium.com/logo.png"],
    creator: "@plannorium",
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://plannorium.com",
    languages: {
      "en-US": "https://plannorium.com",
      "ar-SA": "https://plannorium.com/ar",
    },
  },
};

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo.png" />
        <link rel="describedby" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Plannorium Ltd",
              legalName: "Plannorium Ltd",
              url: "https://plannorium.com",
              logo: "https://www.plannorium.com/logo.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "71-75 Shelton Street",
                addressLocality: "London",
                postalCode: "WC2H 9JQ",
                addressCountry: "GB",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  email: "support@plannorium.com",
                  contactType: "customer support",
                },
                {
                  "@type": "ContactPoint",
                  email: "info@plannorium.com",
                  contactType: "general inquiries",
                },
                {
                  "@type": "ContactPoint",
                  email: "team@plannorium.com",
                  contactType: "careers and recruitment",
                },
              ],
              sameAs: [
                "https://linkedin.com/company/plannorium",
                "https://www.instagram.com/plannorium?igsh=YW10NTU2cWU4c24z",
                "https://x.com/plannorium",
                "https://www.facebook.com/61579475379975",
              ],
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('dark');`,
          }}
        />
        <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`} />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
      </head>
      <body className="font-inter bg-obsidian text-mercury">
        <PHProvider>
          <Suspense>
            <PostHogPageview />
          </Suspense>
          <LanguageProvider>
            <SmoothScroll>
              {children}
            </SmoothScroll>
          </LanguageProvider>
        </PHProvider>
        <Script src="https://cdn.botpress.cloud/webchat/v3.5/inject.js" defer />
        <Script src="https://files.bpcontent.cloud/2025/12/28/10/20251228103649-54N2J17W.js" defer />
      </body>
    </html>
  );
}
