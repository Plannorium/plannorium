"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";

export default function ClosingCTA() {
  const { t } = useLanguage();

  return (
    <section className="relative py-32 md:py-44 bg-obsidian overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.12),transparent_60%)] pointer-events-none" />

      <motion.div
        className="container relative z-10 px-6 mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white tracking-tighter leading-[0.95] mb-8">
          {t("story.closing.title")} <br />
          <span className="text-brand">{t("story.closing.titleAccent")}</span>
        </h2>
        <p className="max-w-xl mx-auto text-lg md:text-xl text-mercury/60 leading-relaxed mb-12">
          {t("story.closing.subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/#products"
            className="group bg-brand hover:bg-brand-light text-obsidian px-10 py-5 rounded-full text-lg font-bold transition-all duration-300 shadow-brand flex items-center gap-3 cursor-pointer"
          >
            {t("story.closing.ctaPrimary")}
            <span className="w-8 h-8 rounded-full bg-obsidian/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowRight size={15} className="rtl:rotate-180" />
            </span>
          </Link>
          <a
            href="mailto:info@plannorium.com"
            className="px-10 py-5 rounded-full border border-white/10 text-mercury font-bold text-lg hover:border-brand/40 hover:text-brand transition-colors duration-300"
          >
            {t("story.closing.ctaSecondary")}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
