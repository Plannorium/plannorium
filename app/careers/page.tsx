"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Rocket, Brain, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Careers() {
  const { t } = useLanguage();
  const careersT = (key: string) => t(`careers.${key}`);

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 text-left"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-brand font-bold mb-12 hover:text-white transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            {careersT("backToEcosystem")}
          </Link>
          <span className="text-brand font-bold tracking-[0.4em] uppercase text-xs mb-6 block">{careersT("tagline")}</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white tracking-tighter mb-8 leading-none">
            {careersT("title")} <br />
            <span className="text-gradient-brand">{careersT("titleAccent")}</span>
          </h1>
          <p className="text-xl text-mercury/40 max-w-2xl leading-relaxed">
            {careersT("description")}
          </p>
        </motion.div>

        <div className="space-y-32">
          {/* Engineering Culture */}
          <div className="grid md:grid-cols-2 gap-8">
             <div className="glass-island p-12 rounded-[3.5rem] border border-white/5">
                <Brain className="text-brand mb-8" size={40} />
                <h3 className="text-3xl font-display font-bold text-white mb-6">{t("careers.culture.brain.title")}</h3>
                <p className="text-mercury/60 leading-relaxed text-lg italic border-l-2 border-brand/20 pl-6">
                   "{t("careers.culture.brain.text")}"
                </p>
             </div>
             <div className="glass-island p-12 rounded-[3.5rem] border border-white/5 bg-linear-to-br from-brand/5 to-transparent">
                <Compass className="text-brand mb-8" size={40} />
                <h3 className="text-3xl font-display font-bold text-white mb-6">{t("careers.culture.rocket.title")}</h3>
                <p className="text-mercury/60 leading-relaxed text-lg">
                   {t("careers.culture.rocket.text")}
                </p>
             </div>
          </div>

          {/* Coming Soon Section */}
          <section className="relative glass-island p-20 rounded-[4rem] border border-white/10 text-center overflow-hidden">
             <div className="absolute inset-0 bg-linear-to-b from-brand/5 to-transparent" />
             <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-6 py-2 bg-brand/10 border border-brand/20 rounded-full text-brand text-xs font-black uppercase tracking-widest mb-10">
                   <Rocket size={14} className="animate-pulse" />
                   {t("careers.pipeline.tagline")}
                </div>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">{t("careers.pipeline.title")} <br /> <span className="text-mercury/20 italic">{t("careers.pipeline.titleAccent")}</span></h2>
                <p className="text-mercury/40 max-w-xl mx-auto leading-relaxed mb-12">
                   {t("careers.pipeline.description")}
                </p>
                <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                   <div className="flex -space-x-4">
                      {[
                        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=85",
                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=85",
                        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=80&h=80&q=85",
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=85"
                      ].map((url, i) => (
                        <img 
                          key={i} 
                          src={url} 
                          alt={`Member ${i+1}`} 
                          className="w-12 h-12 rounded-full border-2 border-obsidian object-cover" 
                        />
                      ))}
                      <div className="w-12 h-12 rounded-full border-2 border-obsidian bg-brand text-obsidian flex items-center justify-center font-bold">
                        +
                      </div>
                   </div>
                   <p className="text-sm text-mercury/60 font-medium">{t("careers.pipeline.cta")}</p>
                </div>
             </div>
          </section>

          <footer className="text-center py-20 border-t border-white/5">
             <h4 className="text-white font-bold mb-4">{careersT("footerText")}</h4>
             <a href={`mailto:${careersT("footerEmail")}`} className="text-2xl md:text-4xl font-display font-black text-brand hover:scale-105 transition-transform inline-block">
                {careersT("footerEmail")}
             </a>
          </footer>
        </div>
      </div>
    </div>

  );
}
