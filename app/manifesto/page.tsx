"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Quote, Feather, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import PremiumNavbar from "@/components/premium/PremiumNavbar";
import { DarkPageFooter } from "@/components/premium/QuietChrome";

export default function Manifesto() {
  const { t, language } = useLanguage();
  const isRtl = language === "ar";
  const manifestoT = (key: string) => t(`manifesto.${key}`);

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand overflow-x-hidden">
      <PremiumNavbar />
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-12 md:pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-brand font-bold mb-12 hover:text-white transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            {manifestoT("backToEcosystem")}
          </Link>
          <h1 className="text-6xl md:text-9xl font-display font-bold text-white tracking-tighter mb-12 leading-[0.8] mix-blend-difference">
            {manifestoT("title")} <br />
            <span className="text-gradient-brand">{manifestoT("titleAccent")}</span>
          </h1>
        </motion.div>

        <div className="space-y-32">
          <section className="relative">
             <Quote className="absolute -left-12 -top-12 w-24 h-24 text-brand/5 rotate-12" />
             <div className="glass-island p-12 md:p-20 rounded-[3rem] border border-white/5 bg-linear-to-br from-brand/5 to-transparent relative z-10">
                <p className="text-2xl md:text-4xl font-display font-medium text-white leading-tight mb-12">
                   {manifestoT("quote")}
                </p>
                <div className="space-y-8 text-lg text-mercury/60 leading-relaxed">
                   <p>
                      {manifestoT("text1")}
                   </p>
                   <p>
                      {manifestoT("text2")}
                   </p>
                </div>
             </div>
          </section>

          <div className="grid md:grid-cols-3 gap-8">
             {((t("manifesto.values")) || []).map((value, i) => {
               const icons = [Feather, ShieldCheck, Zap];
               const Icon = icons[i] || Feather;
               return (
                <div key={i} className="space-y-6">
                   <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand">
                     <Icon size={24} />
                   </div>
                   <h3 className="text-xl font-display font-bold text-white">{value.title}</h3>
                   <p className="text-sm text-mercury/40 leading-relaxed">{value.desc}</p>
                </div>
               );
             })}
          </div>

          <section className="text-center py-20 border-t border-white/5">
            <p className="text-3xl font-display font-bold text-white mb-8 italic">
              &ldquo;{manifestoT("footerQuote")}&rdquo;
            </p>
            <div className="w-24 h-1 bg-brand mx-auto rounded-full" />
          </section>
        </div>
      </div>
      <DarkPageFooter />
    </div>
  );
}
