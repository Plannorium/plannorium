"use client";

import PlannoriumWordmark from "@/components/brand/PlannoriumWordmark";
import { SignWordmark } from "@/components/brand/SignMark";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";
import PremiumNavbar from '@/components/premium/PremiumNavbar';
import PremiumFooter from '@/components/premium/PremiumFooter';
import { productMeta, productInfographics, type ProductStatus } from '@/components/premium/infographics';

interface ProductCopy {
  label: string;
  product: string;
  audience: string;
  headline: string;
  problem: string;
  solution: string;
}

const StatusPill = ({ status, label }: { status: ProductStatus; label: string }) => (
  <span className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border ${
    status === 'active'
      ? 'border-brand/40 text-brand-light'
      : 'border-brand/20 bg-brand/10 text-brand'
  }`}>
    {status === 'active' && <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />}
    {label}
  </span>
);

export default function EcosystemPage() {
  const { t } = useLanguage();

  return (
    <main className="bg-obsidian min-h-screen overflow-x-hidden">
      <PremiumNavbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand/5 blur-[120px] rounded-full opacity-50 pointer-events-none" />

        <div className="container relative z-10 px-6 mx-auto">
          {/* Return Home Navigation */}
          <div className="mb-8 md:mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-brand/40 hover:bg-brand/[0.08] text-xs font-medium text-mercury/70 hover:text-white transition-[border-color,background-color,color,transform] duration-200 ease-out active:scale-[0.97] group"
            >
              <ArrowLeft size={13} className="text-brand transition-transform duration-200 ease-out group-hover:-translate-x-0.5 rtl:rotate-180" />
              <span>{t("ecosystem.backToHome")}</span>
            </Link>
          </div>

          <div className="max-w-4xl mb-14">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-8 tracking-tight md:tracking-[-0.03em] leading-[1.04]">
              {t("ecosystem.title")} <br />
              <span className="text-gradient-brand">{t("ecosystem.titleAccent")}</span>
            </h1>
            <p className="text-lg md:text-2xl text-mercury/60 max-w-2xl leading-relaxed">
              {t("ecosystem.description")}
            </p>
          </div>

          {/* Jump-to strip */}
          <p className="text-[10px] uppercase tracking-widest font-bold text-mercury/40 mb-4">{t("ecosystem.jumpTo")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {productMeta.map((meta) => (
              <a
                key={meta.key}
                href={`#${meta.key}`}
                className="group flex items-center gap-3 p-3 rounded-2xl glass-island hover:border-brand/40 transition-colors min-w-0"
              >
                <span className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <img src={meta.logo} alt="" className={meta.logoClass ?? "w-5 h-5 object-contain"} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-white truncate">{t(`story.products.${meta.key}.product`)}</span>
                  <span className="block text-[11px] text-mercury/50 truncate">{t(`story.industries.status.${meta.status}`)}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      {productMeta.map((meta) => {
        const copy = t(`story.products.${meta.key}`) as ProductCopy;
        const Infographic = productInfographics[meta.key];
        return (
          <section key={meta.key} id={meta.key} className="relative py-20 md:py-28 border-t border-white/5 scroll-mt-24">
            <div className="container px-6 mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-end mb-12"
              >
                <div className="min-w-0">
                  <StatusPill status={meta.status} label={t(`story.industries.status.${meta.status}`)} />
                  <div className="flex items-center gap-4 mt-6 mb-3">
                    <span className={meta.key === "id" || meta.key === "sign" ? "hidden" : "w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0"}>
                      <img src={meta.logo} alt={copy.product} className={meta.logoClass ?? "w-6 h-6 object-contain"} />
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white truncate">{meta.key === "id" ? <PlannoriumWordmark suffix="ID" /> : meta.key === "sign" ? <SignWordmark /> : copy.product}</h2>
                  </div>
                  <p className="text-sm text-mercury/50 mb-6">{copy.audience}</p>
                  <h3 className="text-2xl md:text-4xl font-display font-bold text-white leading-tight">
                    {copy.headline}
                  </h3>
                  {meta.status === 'active' && (
                    <a
                      href={meta.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-brand text-obsidian font-bold hover:bg-brand-light transition-all shadow-brand"
                    >
                      {t("story.industries.visit")} {copy.product}
                      <ArrowRight size={18} className="rtl:rotate-180" />
                    </a>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 min-w-0">
                  <div className="rounded-3xl border border-white/5 bg-white/2 p-6">
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-mercury/40 mb-3">
                      {t("ecosystem.today")}
                    </span>
                    <p className="text-mercury/60 leading-relaxed text-sm md:text-base">{copy.problem}</p>
                  </div>
                  <div className="rounded-3xl border border-brand/20 bg-brand/5 p-6">
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-brand mb-3">
                      {t("ecosystem.withPlannorium")}
                    </span>
                    <p className="text-mercury/90 leading-relaxed text-sm md:text-base">{copy.solution}</p>
                  </div>
                </div>
              </motion.div>

              <Infographic />
            </div>
          </section>
        );
      })}

      {/* What comes next */}
      <section className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.1),transparent_60%)] pointer-events-none" />
        <div className="container relative z-10 px-6 mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand mb-8 mx-auto">
            <Layers size={28} />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            {t("ecosystem.incomingModules")}
          </h2>
          <p className="text-mercury/50 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            {t("ecosystem.incomingModulesDesc")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#journey"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand text-obsidian font-bold hover:bg-brand-light transition-all shadow-brand"
            >
              {t("ecosystem.ctaRoadmap")}
              <ArrowRight size={18} className="rtl:rotate-180" />
            </Link>
            <a
              href="mailto:info@plannorium.com"
              className="px-8 py-4 rounded-full border border-white/10 text-mercury font-bold hover:border-brand/40 hover:text-brand transition-colors"
            >
              {t("ecosystem.ctaContact")}
            </a>
          </div>
        </div>
      </section>

      <PremiumFooter />
    </main>
  );
}
