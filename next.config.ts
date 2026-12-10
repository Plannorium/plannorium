import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" }],
  },
  /*
    Curenium's mark changed (Oct 2026) and now lives under new file names, so
    no browser or CDN cache can keep serving the old cross. Anything still
    linking the old files (emails, other sites) gets the new mark.
  */
  async redirects() {
    return [
      { source: "/curenium-logo.png", destination: "/curenium-mark.png", permanent: true },
      { source: "/curemium-d.svg", destination: "/curenium-mark.svg", permanent: true },
      { source: "/blog/best-hipaa-compliant-embedded-e-signature-api-healthcare-saas", destination: "/blog/patient-consent-e-signature-healthcare-software", permanent: true },
    ];
  },
};

export default nextConfig;
