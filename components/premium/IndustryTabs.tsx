"use client";

import PlannoriumWordmark from "@/components/brand/PlannoriumWordmark";
import { SignWordmark } from "@/components/brand/SignMark";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";
import { productMeta, productInfographics } from './infographics';

interface ProductCopy {
  label: string;
  product: string;
  audience: string;
  headline: string;
  problem: string;
  solution: string;
}

// Plannorium ID has its own section on the homepage, so it is not a tab here.
const tabs = productMeta.filter((p) => p.key !== 'id');

export default function IndustryTabs() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const meta = tabs[active];
  const copy = t(`story.products.${meta.key}`) as ProductCopy;
  const Infographic = productInfographics[meta.key];

  return (
    <section id="products" className="relative py-28 md:py-36 bg-obsidian border-t border-white/5">
      <div className="container px-6 mx-auto">
        <motion.div
          className="max-w-3xl mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-brand font-bold tracking-[0.3em] uppercase text-xs mb-6">
            {t("story.industries.tagline")}
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-6">
            {t("story.industries.title")} <span className="text-gradient-brand">{t("story.industries.titleAccent")}</span>
          </h2>
          <p className="text-xl text-mercury/60 leading-relaxed">
            {t("story.industries.subtitle")}
          </p>
        </motion.div>

        {/* Tabs */}
        <div role="tablist" className="flex gap-2 overflow-x-auto pb-2 mb-8 -mx-6 px-6 md:mx-0 md:px-0 [scrollbar-width:none]">
          {tabs.map((tab, i) => {
            const Icon = tab.icon;
            const isActive = i === active;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={`relative shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-bold border transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? 'text-obsidian border-brand'
                    : 'text-mercury/60 border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="industry-tab-pill"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <Icon size={16} className="relative" />
                <span className="relative">{t(`story.products.${tab.key}.label`)}</span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <AnimatePresence mode="wait">
          {copy && (
            <motion.div
              key={meta.key}
              role="tabpanel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="relative glass-island rounded-[2.5rem] p-6 md:p-10 overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand/10 blur-[100px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div hidden={meta.key === "id" || meta.key === "sign"} className={meta.key === "id" || meta.key === "sign" ? "hidden" : "w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10"}>
                      <img src={meta.logo} alt={copy.product} className={meta.logoClass ?? "w-6 h-6 object-contain"} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-bold text-white">{meta.key === "id" ? <PlannoriumWordmark suffix="ID" /> : meta.key === "sign" ? <SignWordmark /> : copy.product}</h3>
                      <p className="text-sm text-mercury/50">{copy.audience}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${
                    meta.status === 'active' ? 'text-mercury/40' : 'bg-brand/20 text-brand'
                  }`}>
                    {t(`story.industries.status.${meta.status}`)}
                  </span>
                </div>

                <h4 className="text-3xl md:text-4xl font-display font-bold text-white mb-8 max-w-3xl">
                  {copy.headline}
                </h4>

                <div className="grid md:grid-cols-2 gap-4 mb-10">
                  <div className="rounded-3xl border border-white/5 bg-white/2 p-6">
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-mercury/40 mb-3">
                      {t("story.industries.today")}
                    </span>
                    <p className="text-mercury/60 leading-relaxed">{copy.problem}</p>
                  </div>
                  <div className="rounded-3xl border border-brand/20 bg-brand/5 p-6">
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-brand mb-3">
                      {t("story.industries.withPlannorium")}
                    </span>
                    <p className="text-mercury/90 leading-relaxed">{copy.solution}</p>
                  </div>
                </div>

                <Infographic />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-16 flex justify-center">
          <Link
            href="/ecosystem"
            className="group relative px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg overflow-hidden transition-all hover:border-brand/40"
          >
            <div className="absolute inset-0 bg-linear-to-r from-brand/10 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            <div className="relative flex items-center gap-3">
              {t("products.ctaExploreMore")}
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300 rtl:rotate-180" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
