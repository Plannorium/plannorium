"use client";

import { QuietFooter } from "./QuietChrome";

import PlannoriumWordmark from "@/components/brand/PlannoriumWordmark";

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

function StandardFooter() {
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
    {
      name:
        t("footer.companyLinks.about") ||
        (language === "en" ? "About Us" : "من نحن"),
      href: "/about",
    },
    { name: t("footer.companyLinks.vision"), href: "/vision" },
    { name: t("footer.companyLinks.manifesto"), href: "/manifesto" },
    // { name: t("footer.companyLinks.ecosystem"), href: "/ecosystem" },
    { name: t("footer.companyLinks.careers"), href: "/careers" },
    // { name: t("footer.companyLinks.blog"), href: "/blog" },
  ];

  return (
    <footer className="bg-obsidian pt-20 pb-12 border-t border-white/5">
      <div className="container max-w-7xl px-6 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <PlannoriumWordmark className="text-2xl font-display font-bold text-white tracking-tight" />
            </Link>
            <p className="text-mercury/40 text-sm leading-relaxed mb-6 max-w-xs">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="https://x.com/plannorium"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-mercury/40 hover:text-brand hover:border-brand hover:bg-brand/5 transition-all"
                aria-label="X (Twitter)"
              >
                <Twitter size={16} />
              </Link>
              <Link
                href="https://www.linkedin.com/company/plannorium/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-mercury/40 hover:text-brand hover:border-brand hover:bg-brand/5 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </Link>
              <Link
                href="https://www.instagram.com/plannorium/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-mercury/40 hover:text-brand hover:border-brand hover:bg-brand/5 transition-all"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </Link>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em]">
              {t("footer.sections.products")}
            </h4>
            <ul className="space-y-3.5">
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
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em]">
              {t("footer.sections.company")}
            </h4>
            <ul className="space-y-3.5">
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
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em]">
              {t("footer.sections.legal")}
            </h4>
            <ul className="space-y-3.5">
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
          <div>
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em]">
              {t("footer.contactTitle")}
            </h4>
            <div className="space-y-3 mb-6">
              <a
                href="mailto:support@plannorium.com"
                className="flex items-center gap-2.5 text-mercury/60 hover:text-brand transition-colors text-xs"
              >
                <Mail size={14} className="text-brand shrink-0" />
                <span className="truncate" dir="ltr">support@plannorium.com</span>
              </a>
              <a
                href="mailto:info@plannorium.com"
                className="flex items-center gap-2.5 text-mercury/60 hover:text-brand transition-colors text-xs"
              >
                <Mail size={14} className="text-brand/70 shrink-0" />
                <span className="truncate" dir="ltr">info@plannorium.com</span>
              </a>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-1.5">
              <div className="flex items-start gap-2.5 text-mercury/40 text-xs leading-relaxed">
                <MapPin size={14} className="text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white/80">
                    {t("footer.legalName")}
                  </p>
                  {((t("footer.addressLines") as string[]) || []).map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 text-center">
          <div className="text-mercury/30 text-xs">{t("footer.copyright")}</div>
        </div>
      </div>
    </footer>
  );
}

export default function PremiumFooter({ quiet = false }: { quiet?: boolean }) {
  return quiet ? <QuietFooter /> : <StandardFooter />;
}
