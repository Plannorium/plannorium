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
import { ThemeProvider } from '@/contexts/ThemeContext';
import { PHProvider, PostHogPageview } from './providers';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata: Metadata = {
  metadataBase: new URL("https://plannorium.com"),
  title: { default: "Plannorium", template: "%s | Plannorium" },
  applicationName: "Plannorium",
};
export { publicViewport as viewport } from '@/lib/seo';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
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
              logo: "https://plannorium.com/plannorium-icon.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "71-75 Shelton Street, Covent Garden",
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
            __html: `(function(){try{var t=localStorage.getItem('plannorium-theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');document.documentElement.setAttribute('data-theme','light');}else{document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}}catch(e){document.documentElement.classList.add('dark');}})();`,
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
            <ThemeProvider>
              <SmoothScroll>
                {children}
              </SmoothScroll>
            </ThemeProvider>
          </LanguageProvider>
        </PHProvider>
        <Script src="https://cdn.botpress.cloud/webchat/v3.5/inject.js" defer />
        <Script src="https://files.bpcontent.cloud/2025/12/28/10/20251228103649-54N2J17W.js" defer />
      </body>
    </html>
  );
}
