"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function PremiumNavbar() {
  const { t, language, setLanguage } = useLanguage();
  const navRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Scroll animation for morphing effect
    const animation = gsap.to(nav, {
      top: "1rem",
      backgroundColor: "rgba(10, 10, 11, 0.8)",
      backdropFilter: "blur(16px)",
      paddingLeft: "1.5rem",
      paddingRight: "1.5rem",
      maxWidth: "1200px",
      borderRadius: "9999px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
      duration: 0.3,
      scrollTrigger: {
        trigger: "body",
        start: "50px top",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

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
        ref={navRef}
        className={`fixed top-0 left-1/2 -translate-x-1/2 w-full transition-all duration-500 ease-out px-6 py-6 flex items-center justify-between ${isMenuOpen ? "z-[300]" : "z-[100]"}`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <img
            src="/logo.png"
            alt="Plannorium"
            className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-500"
          />
          <span className="text-xl font-display font-bold tracking-tight text-white uppercase">
            {t("navigation.brand")}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-mercury/60 hover:text-brand transition-colors duration-300"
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
            className="text-xs font-bold tracking-widest text-mercury/40 hover:text-brand transition-colors px-2 py-1 border border-white/5 hover:border-brand/30 rounded"
          >
            {language === "en" ? "AR" : "EN"}
          </button>

          {/* CTA */}
          <Link
            href="/ecosystem"
            className="hidden sm:flex items-center gap-2 bg-brand hover:bg-brand-light text-obsidian px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 shadow-brand hover:scale-105 active:scale-95 cursor-pointer"
          >
            {language === "en" ? "Explore Ecosystem" : "استكشاف المنظومة"}
            <ArrowUpRight size={16} />
          </Link>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white relative z-[310]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-obsidian/98 backdrop-blur-2xl z-[200] md:hidden overflow-y-auto">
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
              <Link
                href="/ecosystem"
                onClick={() => setIsMenuOpen(false)}
                className="mt-4 bg-brand text-obsidian px-8 py-4 rounded-full text-lg font-bold cursor-pointer"
              >
                {language === "en" ? "Explore Ecosystem" : "استكشاف المنظومة"}
              </Link>
            </motion.div>
          </div>
        </div>
      )}
    </>
  );
}
