# Plannorium company branding and SEO review

Branch: `brand/plannorium-mark`; base: `safe`. Company landing stage only. People and Sign repositories remain untouched.

## Changes

- Ported the approved Keystone Bars component and geometry from Curenium. The mark replaces the P in the wordmark.
- Replaced navbar, footer and ID section branding; Sign product sections use Bar Nib with transparent mask cut-outs.
- Generated square company icons, apple icon, multi-size ICO, 1200 × 630 share card, and SVG Tiny PS BIMI.
- Canonical metadata for all 16 public pages, article dates for blogs, dynamic blog sitemap, robots exclusions, and public pinch zoom.
- Organization schema uses the new icon; removed obsolete root metadata, false Arabic alternate route, placeholder verification and keyword list.
- Aenex and Fabrin retain existing marks and remain open for future brand work. Curenium mark is unchanged. There is no People product card in the existing landing content.

## Claims changed (English and Arabic equivalents)

| Old | New |
| --- | --- |
| Draw or upload your legal signature with biometric binding. | Draw or upload your signature with a clear record of each step. |
| Your digital identity is secured with biometric hardware level protection. | Protect your digital identity with passkey sign-in. |
| Protected with end-to-end encryption and multi-factor biometric authentication. | Encrypted in transit and at rest. Passkey sign-in. |
| Biometric Binding / Multi-factor authentication is integrated directly into document signing and clinical access. | Passkey sign-in / Passkey sign-in protects access across Plannorium products. |
| Biometric Signing | Recorded signatures |
| Registration: UK-PLN-OS-2026 | Data hosted in the EU and UK; UK GDPR is our primary framework |
| llms-full.txt: biometric binding / biometric and passkey-based protection | audit records of administrative actions / passkey sign-in |

No certification claim was present in the UI copy. Existing blog discussion of healthcare compliance is retained.

## Deleted files

- `public/plannorium logo.png`
- `public/plannorium.png`
- `public/plannorium-peach.png`
- `public/Plannorium-dark.png`
- `public/logo.png`
- `public/robots.txt` (superseded by the app route)

## Validation

- Production build: exit 0.
- `npx tsc --noEmit`: exit 0.
- `node --test tests/seo.test.mjs`: exit 0; three tests check every public route, canonical host, metadata, article dates, zoom, robots and sitemap.
- Lint: exit 1. Baseline has the same 26 errors (existing explicit-any, React hooks and require-import issues); no new lint errors.
- Raw metadata verified against local production server at `http://127.0.0.1:3011`; remote preview deployment remains unverified.
- Share image inspected at 1200 × 630. Icons generated without baked-in corners; apple icon is opaque.
- Desktop and phone screenshots are in `docs/brand/`. The existing site has a dark presentation only; no light theme was added.
- BIMI geometry and profile inspected locally; external BIMI validator/mail-client behavior remains unverified.

## Canonicals (local production HTML)

| Page | Title | Canonical |
| --- | --- | --- |
| / | Software that makes complex work simple &#124; Plannorium | https://plannorium.com |
| /about | About us &#124; Plannorium | https://plannorium.com/about |
| /blog | Insights and engineering &#124; Plannorium | https://plannorium.com/blog |
| /careers | Careers &#124; Plannorium | https://plannorium.com/careers |
| /compliance | Compliance &#124; Plannorium | https://plannorium.com/compliance |
| /ecosystem | Our ecosystem &#124; Plannorium | https://plannorium.com/ecosystem |
| /manifesto | Our manifesto &#124; Plannorium | https://plannorium.com/manifesto |
| /privacy | Privacy policy &#124; Plannorium | https://plannorium.com/privacy |
| /security | Security &#124; Plannorium | https://plannorium.com/security |
| /terms | Terms of service &#124; Plannorium | https://plannorium.com/terms |
| /vision | Our vision &#124; Plannorium | https://plannorium.com/vision |
| /blog/best-hipaa-compliant-embedded-e-signature-api-healthcare-saas | Best HIPAA-Compliant Embedded e-Signature API for Healthcare SaaS (2026) &#124; Plannorium | https://plannorium.com/blog/best-hipaa-compliant-embedded-e-signature-api-healthcare-saas |
| /blog/dtac-readiness-checklist | The DTAC Readiness Checklist: Deploying SaaS in the NHS &#124; Plannorium | https://plannorium.com/blog/dtac-readiness-checklist |
| /blog/multi-party-consent-gcc | Multi-Party Consent Architecture for GCC Healthcare Regulations &#124; Plannorium | https://plannorium.com/blog/multi-party-consent-gcc |
| /blog/plannorium-sign-vs-docusign-vs-dropbox-sign-vs-pandadoc-2026-comparison | Plannorium Sign vs DocuSign vs Dropbox Sign vs PandaDoc (2026 Comparison) &#124; Plannorium | https://plannorium.com/blog/plannorium-sign-vs-docusign-vs-dropbox-sign-vs-pandadoc-2026-comparison |
| /blog/why-hospitals-stuck-fragmented-systems-2026 | Why Hospitals Still Struggle with Fragmented EHR Systems in 2026: What Actually Helps &#124; Plannorium | https://plannorium.com/blog/why-hospitals-stuck-fragmented-systems-2026 |
