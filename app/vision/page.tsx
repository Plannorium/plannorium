"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Target, Globe, Cpu, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import PremiumNavbar from "@/components/premium/PremiumNavbar";
import PremiumFooter from "@/components/premium/PremiumFooter";

export default function Vision() {
  const { t, language } = useLanguage();
  const isRtl = language === "ar";
  const visionT = (key: string) => t(`vision.${key}`);

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand overflow-x-hidden">
      <PremiumNavbar />
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-12 md:pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 text-left"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-brand font-bold mb-12 hover:text-white transition-colors group">
            <ArrowLeft size={16} className={`${isRtl ? "rotate-180 group-hover:translate-x-1" : "group-hover:-translate-x-1"} transition-transform`} />
            {visionT("backToEcosystem")}
          </Link>
          <span className="text-brand font-bold tracking-[0.4em] uppercase text-xs mb-6 block">{visionT("tagline")}</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white tracking-tighter mb-8 leading-[0.9]">
            {visionT("title")} <br />
            <span className="text-gradient-brand">{visionT("titleAccent")}</span> <br />
            {visionT("titleSuffix")}
          </h1>
          <p className="text-xl text-mercury/40 max-w-2xl leading-relaxed">
            {visionT("description")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <div className="glass-island p-12 rounded-[3rem] border border-white/5 bg-linear-to-br from-white/5 to-transparent">
             <Target className="w-12 h-12 text-brand mb-8" />
             <h2 className="text-3xl font-display font-bold text-white mb-6">{t("vision.northStar.title")}</h2>
             <p className="text-lg text-mercury/60 leading-relaxed mb-6">
                {t("vision.northStar.text1")}
             </p>
             <p className="text-mercury/40">
                {t("vision.northStar.text2")}
             </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
             {((t("vision.pillars") as any[]) || []).map((pillar, i) => {
               const icons = [Globe, Cpu, Users];
               const Icon = icons[i] || Globe;
               return (
                <div key={i} className="glass-island p-8 rounded-[2rem] border border-white/5 flex gap-6 items-start">
                   <div className="p-3 bg-brand/10 rounded-2xl text-brand shrink-0">
                     <Icon size={24} />
                   </div>
                   <div>
                     <h4 className="text-white font-bold mb-2">{pillar.title}</h4>
                     <p className="text-sm text-mercury/40 leading-relaxed">{pillar.desc}</p>
                   </div>
                </div>
               );
             })}
          </div>
        </div>

        <section className="text-center py-20 border-t border-white/5">
           <h2 className="text-4xl font-display font-bold text-white mb-8">{visionT("roadmapTitle")}</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {((t("vision.milestones") as any[]) || []).map((milestone, i) => (
                <div key={i} className="relative">
                   <div className="text-6xl font-display font-bold text-brand/10 mb-4">{milestone.year}</div>
                   <p className="text-sm text-mercury/60 leading-relaxed">{milestone.goal}</p>
                </div>
              ))}
           </div>
        </section>
      </div>
      <PremiumFooter />
    </div>
  );
}
