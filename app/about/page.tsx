"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  ArrowUpRight, 
  Bot, 
  ShieldCheck, 
  Layers, 
  Activity, 
  Cpu, 
  FileCheck, 
  CheckCircle2, 
  Eye, 
  HelpCircle,
  Stethoscope,
  Network
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import PremiumNavbar from "@/components/premium/PremiumNavbar";
import PremiumFooter from "@/components/premium/PremiumFooter";

export default function AboutPage() {
  const { t, language } = useLanguage();
  const isRtl = language === "ar";

  const stats = (t("about.stats")) || [];
  const problemPoints = (t("about.problem.points")) || [];
  const cureniumFacets = (t("about.curenium.items") as string[]) || [];
  const aiItems = (t("about.ai.items")) || [];
  const ecosystemProducts = (t("about.ecosystem.products")) || [];
  const filterQuestions = (t("about.ecosystem.questions") as string[]) || [];
  const commitments = (t("about.commitments.items")) || [];
  const threeActs = (t("about.threeActs.acts")) || [];
  const closingPillars = (t("about.closing.pillars") as string[]) || [];

  const productIcons: Record<string, string> = {
    "Curenium": "/curenium-mark.svg",
    "كورينيوم": "/curenium-mark.svg",
    "Plannorium Sign": "/sign-mark.svg",
    "بلانوريوم ساين": "/sign-mark.svg",
    "Plannorium Identity": "/plannorium-icon.png",
    "بلانوريوم آيدنتيتي": "/plannorium-icon.png",
    "Aenex": "/Aenex--white.png",
    "أينكس": "/Aenex--white.png",
    "Fabrin": "/fabrin-logo.png",
    "فابرين": "/fabrin-logo.png",
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-mercury selection:bg-brand selection:text-obsidian overflow-x-hidden">
      <div className="noise-overlay" />
      <PremiumNavbar />
      <div className="container mx-auto px-6 pt-28"><Link href="/team" className="brand-link brand-link-secondary brand-link-compact">{t("refresh.teamLink")}</Link></div>

      <main className="relative pt-32 pb-24">
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden z-0">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-brand/10 blur-[140px] rounded-full" />
          <div className="absolute top-64 -left-20 w-[400px] h-[400px] bg-brand/5 blur-[120px] rounded-full" />
        </div>

        {/* HERO SECTION */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto pt-8 md:pt-16 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-brand font-bold text-sm mb-8 hover:text-white transition-colors group"
            >
              <ArrowLeft
                size={16}
                className={`${isRtl ? "rotate-180 group-hover:translate-x-1" : "group-hover:-translate-x-1"} transition-transform`}
              />
              {t("about.backToHome")}
            </Link>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white tracking-tight leading-[1.02] mb-8">
              {t("about.hero.title")} <br />
              <span className="text-gradient-brand">{t("about.hero.titleAccent")}</span>
            </h1>

            <p className="text-lg md:text-2xl text-mercury/70 max-w-3xl leading-relaxed font-light mb-12">
              {t("about.hero.subtext")}
            </p>

            {/* Quick Metrics / Guiding Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass-island p-6 rounded-2xl border border-white/5 bg-linear-to-br from-white/5 to-transparent"
                >
                  <div className="text-2xl md:text-3xl font-display font-bold text-brand mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-mercury/50 font-medium leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 01 — THE PROBLEM */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-20 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-mercury/60">
                {t("about.problem.number")}
              </span>
              <span className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                {t("about.problem.title")}
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
              {t("about.problem.headline")}
            </h2>

            <div className="grid md:grid-cols-2 gap-8 text-mercury/70 leading-relaxed text-base md:text-lg">
              <p>{t("about.problem.desc1")}</p>
              <p>{t("about.problem.desc2")}</p>
            </div>

            {/* Problem Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {problemPoints.map((point, i) => (
                <div
                  key={i}
                  className="glass-island p-8 rounded-3xl border border-white/10 hover:border-brand/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-mercury/40 group-hover:text-brand group-hover:bg-brand/10 transition-colors mb-6 font-mono text-sm font-bold">
                    0{i + 1}
                  </div>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-mercury/50 leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 02 — WHAT WE BELIEVE */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-20 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-island p-10 md:p-16 rounded-[2.5rem] border border-brand/20 bg-linear-to-br from-brand/10 via-obsidian/80 to-transparent relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-brand/20 border border-brand/30 text-brand">
                {t("about.belief.number")}
              </span>
              <span className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                {t("about.belief.title")}
              </span>
            </div>

            <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
              {t("about.belief.headline")}
            </h3>

            <p className="text-xl md:text-2xl text-mercury/80 leading-relaxed font-light mb-8">
              {t("about.belief.desc")}
            </p>

            <div className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-brand">
              <CheckCircle2 size={16} />
              {t("about.belief.standard")}
            </div>
          </motion.div>
        </section>

        {/* 03 & 04 — HEALTHCARE & CURENIUM */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-20 border-t border-white/5">
          <div className="space-y-16">
            {/* Act 03: Where It Begins */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-mercury/60">
                  {t("about.healthcare.number")}
                </span>
                <span className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                  {t("about.healthcare.title")}
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
                {t("about.healthcare.headline")}
              </h2>

              <div className="grid md:grid-cols-2 gap-8 text-mercury/70 leading-relaxed text-base md:text-lg">
                <p>{t("about.healthcare.desc1")}</p>
                <p>{t("about.healthcare.desc2")}</p>
              </div>
            </motion.div>

            {/* Act 04: Curenium Spotlight */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-island p-8 md:p-14 rounded-3xl border border-white/10 bg-linear-to-b from-white/5 to-transparent relative"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-8 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 p-3 flex items-center justify-center">
                    <img
                      src="/curenium-mark.svg"
                      alt="Curenium"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-brand uppercase tracking-widest">
                      {t("about.curenium.badge")}
                    </div>
                    <div className="text-2xl font-display font-bold text-white">
                      Curenium
                    </div>
                  </div>
                </div>

                <a
                  href="https://curenium.plannorium.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-light transition-colors"
                >
                  curenium.plannorium.com
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="space-y-6 mb-10">
                <h3 className="text-2xl md:text-4xl font-display font-bold text-white">
                  &ldquo;{t("about.curenium.headline")}&rdquo;
                </h3>
                <p className="text-lg text-mercury/70 leading-relaxed max-w-3xl">
                  {t("about.curenium.subtext")}
                </p>
                <p className="text-base text-brand font-medium italic">
                  {t("about.curenium.callout")}
                </p>
              </div>

              {/* Six Facets Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {cureniumFacets.map((facet, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-xl bg-obsidian/70 border border-white/5 text-sm font-medium text-mercury/80"
                  >
                    <div className="w-2 h-2 rounded-full bg-brand shrink-0" />
                    <span>{facet}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 05 — AI THAT WORKS WITH YOU */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-20 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-mercury/60">
                {t("about.ai.number")}
              </span>
              <span className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                {t("about.ai.title")}
              </span>
            </div>

            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
                {t("about.ai.headline")}
              </h2>
              <p className="text-lg text-mercury/60 leading-relaxed">
                {t("about.ai.subtext")}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-4">
              {aiItems.map((item, i) => {
                const icons = [Bot, Cpu, Eye];
                const Icon = icons[i] || Bot;
                return (
                  <div
                    key={i}
                    className="glass-island p-8 rounded-3xl border border-white/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand mb-6">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-xl font-display font-bold text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-mercury/60 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* 06 & 07 — ONE COMPANY, ONE PHILOSOPHY & ECOSYSTEM */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-20 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-12"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-mercury/60">
                {t("about.ecosystem.number")}
              </span>
              <span className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                {t("about.ecosystem.title")}
              </span>
            </div>

            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
                {t("about.ecosystem.headline")}
              </h2>
              <p className="text-lg text-mercury/60 leading-relaxed">
                {t("about.ecosystem.subtext")}
              </p>
            </div>

            {/* Ecosystem Products List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {ecosystemProducts.map((p, i) => {
                const logoSrc = productIcons[p.name] || "/plannorium-icon.png";
                return (
                  <div
                    key={i}
                    className="glass-island p-6 rounded-2xl border border-white/10 hover:border-brand/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 p-2 flex items-center justify-center">
                          <img
                            src={logoSrc}
                            alt={p.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand/10 text-brand border border-brand/20">
                          {p.tag}
                        </span>
                      </div>
                      <h4 className="text-lg font-display font-bold text-white mb-2">
                        {p.name}
                      </h4>
                      <p className="text-xs text-mercury/50 leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* The Plannorium Filter */}
            <div className="glass-island p-8 md:p-12 rounded-3xl border border-brand/20 bg-linear-to-br from-brand/5 to-transparent mt-12">
              <div className="max-w-2xl mb-8">
                <span className="text-xs font-bold text-brand uppercase tracking-widest block mb-2">
                  {t("about.ecosystem.filterTitle")}
                </span>
                <p className="text-base text-mercury/70 leading-relaxed">
                  {t("about.ecosystem.filterDesc")}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {filterQuestions.map((q, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-xl bg-obsidian/80 border border-white/5"
                  >
                    <div className="w-6 h-6 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center text-brand text-xs font-bold shrink-0">
                      ?
                    </div>
                    <span className="text-sm font-semibold text-white">{q}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-brand/10 border border-brand/20 text-brand font-bold text-sm text-center">
                {t("about.ecosystem.filterVerdict")}
              </div>
            </div>
          </motion.div>
        </section>

        {/* 08 — THE PLANNORIUM WAY */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-20 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-mercury/60">
                {t("about.commitments.number")}
              </span>
              <span className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                {t("about.commitments.title")}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {commitments.map((c, i) => (
                <div
                  key={i}
                  className="glass-island p-8 rounded-3xl border border-white/10 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold font-mono text-brand">
                      0{i + 1}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-mercury/40 font-bold">
                      {c.rule}
                    </span>
                  </div>
                  <p className="text-lg font-display font-medium text-white leading-relaxed">
                    &ldquo;{c.desc}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 09 — THE STORY IN THREE ACTS */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-20 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-12"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-mercury/60">
                {t("about.threeActs.number")}
              </span>
              <span className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                {t("about.threeActs.title")}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {threeActs.map((act, i) => (
                <div
                  key={i}
                  className="glass-island p-8 rounded-3xl border border-white/10 relative group hover:border-brand/30 transition-all flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="text-5xl font-display font-bold text-brand/20 mb-6">
                      {act.act}
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-4 min-h-[3.75rem] flex flex-col justify-start">
                      <span>{act.titleLine1 || act.title}</span>
                      {act.titleLine2 && <span>{act.titleLine2}</span>}
                    </h3>
                    <p className="text-sm text-mercury/60 leading-relaxed min-h-[4.5rem]">
                      {act.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 10 — THE CLOSING & CTA */}
        <section className="relative z-10 container max-w-5xl px-6 mx-auto py-24 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-brand">
              {t("about.closing.tagline")}
            </span>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white tracking-tight leading-tight">
              {t("about.closing.headline")}
            </h2>

            <p className="text-lg md:text-xl text-mercury/60 max-w-2xl mx-auto leading-relaxed font-light">
              {t("about.closing.subtext")}
            </p>

            {/* Three Pillars */}
            <div className="flex flex-wrap justify-center gap-4 py-4">
              {closingPillars.map((pillar, i) => (
                <div
                  key={i}
                  className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-display font-bold text-base tracking-wide"
                >
                  {pillar}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link
                href="/ecosystem"
                className="w-full sm:w-auto bg-brand hover:bg-brand-light text-obsidian px-8 py-4 rounded-full text-base font-bold transition-all duration-300 shadow-brand flex items-center justify-center gap-2 cursor-pointer"
              >
                {t("about.closing.ctaEcosystem")}
                <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/#journey"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 hover:border-brand/40 text-mercury hover:text-white transition-all text-base font-bold flex items-center justify-center gap-2"
              >
                {t("about.closing.ctaRoadmap")}
              </Link>
              <Link
                href="/manifesto"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 hover:border-brand/40 text-mercury hover:text-white transition-all text-base font-bold flex items-center justify-center gap-2"
              >
                {t("about.closing.ctaManifesto")}
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <PremiumFooter />
    </div>
  );
}
