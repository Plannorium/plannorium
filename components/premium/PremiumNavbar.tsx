"use client";

import { QuietNavbar } from "./QuietChrome";

import BrandLink from "@/components/brand/BrandLink";
import PlannoriumWordmark from "@/components/brand/PlannoriumWordmark";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";


function StandardNavbar() {
  const { t, language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", value => setIsScrolled(value > 50));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const navLinks = [
    { name: t("navigation.links.about") || "About", href: "/about" },
    { name: t("navigation.links.howItWorks"), href: "/#how-it-works" },
    { name: t("navigation.links.industries"), href: "/#products" },
    { name: t("navigation.links.roadmap"), href: "/#journey" },
    { name: t("navigation.links.team"), href: "/#team" },
    { name: t("navigation.links.blog") || "Blog", href: "/blog" },
  ];

  return (
    <>
      <nav
        aria-label={language === "en" ? "Main navigation" : "التنقل الرئيسي"}
        className={`brand-navbar ${isScrolled ? "brand-navbar-scrolled" : ""} ${isMenuOpen ? "z-[300]" : "z-[100]"}`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <PlannoriumWordmark className="text-2xl font-display font-bold text-white tracking-tight" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-mercury/75 hover:text-brand transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="text-xs font-bold tracking-widest text-mercury/80 hover:text-brand transition-colors px-3 min-h-11 border border-white/15 hover:border-brand/40 rounded"
          >
            {language === "en" ? "AR" : "EN"}
          </button>

          {/* CTA */}
          <BrandLink href="/ecosystem" compact className="hidden sm:inline-flex">
            {language === "en" ? "Explore Ecosystem" : "استكشاف المنظومة"}
          </BrandLink>

          {/* Mobile Toggle */}
          <button
            aria-label={isMenuOpen ? (language === "en" ? "Close menu" : "إغلاق القائمة") : (language === "en" ? "Open menu" : "فتح القائمة")}
            aria-expanded={isMenuOpen}
            aria-controls="company-menu"
            className="xl:hidden text-white relative z-[310] min-w-11 min-h-11 grid place-items-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div id="company-menu" className="fixed inset-0 bg-obsidian/98 backdrop-blur-2xl z-[200] xl:hidden overflow-y-auto">
          <div className="min-h-screen py-20 px-6 flex flex-col items-center justify-center gap-8 relative">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand/10 blur-[120px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand/10 blur-[120px] rounded-full" />
            </div>

            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10"
              >
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-display font-bold text-mercury hover:text-brand transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 }}
              className="relative z-10"
            >
              <BrandLink
                href="/ecosystem"
                onClick={() => setIsMenuOpen(false)}
                className="mt-4"
              >
                {language === "en" ? "Explore Ecosystem" : "استكشاف المنظومة"}
              </BrandLink>
            </motion.div>
          </div>
        </div>
      )}
    </>
  );
}

export default function PremiumNavbar({ quiet = false, light = false, toggleTheme = () => {} }: { quiet?: boolean; light?: boolean; toggleTheme?: () => void }) {
  return quiet ? <QuietNavbar light={light} toggleTheme={toggleTheme} /> : <StandardNavbar />;
}
