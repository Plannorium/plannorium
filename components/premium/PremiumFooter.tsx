"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Mail,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Globe,
  MapPin,
} from "lucide-react";

export default function PremiumFooter() {
  const { t, language } = useLanguage();

  const productLinks = [
    { name: "Curenium", href: "https://curenium.plannorium.com" },
    { name: "Aenex", href: "https://aenex.plannorium.com" },
    { name: "Plannorium ID", href: "https://id.plannorium.com" },
    { name: "Plannorium Sign", href: "https://sign.plannorium.com" },
    { name: "Fabrin", href: "https://fabrin.plannorium.com" },
  ];

  const legalLinks = [
    { name: t("footer.legalLinks.privacy"), href: "/privacy" },
    { name: t("footer.legalLinks.terms"), href: "/terms" },
    { name: t("footer.legalLinks.compliance"), href: "/compliance" },
    { name: t("footer.legalLinks.security"), href: "/security" },
  ];

  const companyLinks = [
    { name: t("footer.companyLinks.vision"), href: "/vision" },
    { name: t("footer.companyLinks.manifesto"), href: "/manifesto" },
    { name: t("footer.companyLinks.ecosystem"), href: "/ecosystem" },
    { name: t("footer.companyLinks.careers"), href: "/careers" },
    { name: t("footer.companyLinks.blog"), href: "/blog" },
  ];

  return (
    <footer className="bg-obsidian pt-20 pb-10 border-t border-white/5">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <img src="/logo.png" alt="P" className="w-8 h-8 object-contain" />
              <span className="text-2xl font-display font-bold text-white tracking-tight">
                {t("footer.brand")}
              </span>
            </Link>
            <p className="text-mercury/40 text-sm leading-relaxed mb-8 max-w-xs">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://x.com/plannorium"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-mercury/40 hover:text-brand hover:border-brand transition-all"
              >
                <Twitter size={18} />
              </Link>
              <Link
                href="https://www.linkedin.com/company/plannorium/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-mercury/40 hover:text-brand hover:border-brand transition-all"
              >
                <Linkedin size={18} />
              </Link>
              <Link
                href="https://www.instagram.com/plannorium/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-mercury/40 hover:text-brand hover:border-brand transition-all"
              >
                <Instagram size={18} />
              </Link>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              {t("footer.sections.products")}
            </h4>
            <ul className="space-y-4">
              {productLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-mercury/40 hover:text-brand transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              {t("footer.sections.company")}
            </h4>
            <ul className="space-y-4">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-mercury/40 hover:text-brand transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              {t("footer.sections.legal")}
            </h4>
            <ul className="space-y-4">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-mercury/40 hover:text-brand transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              {t("footer.contactTitle")}
            </h4>
            <div className="space-y-3 mb-6">
              <a
                href="mailto:support@plannorium.com"
                className="flex items-center gap-3 text-mercury/70 hover:text-brand transition-colors text-sm"
              >
                <Mail size={16} className="text-brand shrink-0" />
                <span>support@plannorium.com</span>
              </a>
              <a
                href="mailto:info@plannorium.com"
                className="flex items-center gap-3 text-mercury/70 hover:text-brand transition-colors text-sm"
              >
                <Mail size={16} className="text-brand/70 shrink-0" />
                <span>info@plannorium.com</span>
              </a>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-1.5">
              <div className="flex items-start gap-2.5 text-mercury/50 text-xs leading-relaxed">
                <MapPin size={15} className="text-brand/70 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white/90">Plannorium Ltd</p>
                  <p>71-75 Shelton Street</p>
                  <p>London, WC2H 9JQ</p>
                  <p>United Kingdom</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 text-center">
          <div className="text-mercury/20 text-xs">{t("footer.copyright")}</div>
        </div>
      </div>
    </footer>
  );
}
