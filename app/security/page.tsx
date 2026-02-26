"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock, ShieldAlert, Fingerprint, EyeOff, Server } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";


export default function Security() {
  const { t } = useLanguage();
  const securityT = (key: string) => t(`security.${key}`);

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-brand/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-brand font-bold mb-12 hover:text-white transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            {securityT("backToEcosystem")}
          </Link>
          <span className="text-brand font-bold tracking-[0.4em] uppercase text-xs mb-6 block">{securityT("tagline")}</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white tracking-tighter mb-8 leading-none">
            {securityT("title")} <br />
            <span className="text-gradient-brand">{securityT("titleAccent")}</span>
          </h1>
          <p className="text-xl text-mercury/40 max-w-2xl leading-relaxed">
            {securityT("description")}
          </p>
        </motion.div>

        <div className="space-y-32">
          {/* Security Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
             {((t("security.features") as any[]) || []).map((feature, i) => {
               const icons = [Lock, Fingerprint, EyeOff, ShieldAlert, Server, Lock];
               const Icon = icons[i] || Lock;
               return (
                <div key={i} className="glass-island p-8 rounded-[2rem] border border-white/5 bg-linear-to-b from-white/2 to-transparent">
                   <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand mb-6">
                     <Icon size={20} />
                   </div>
                   <h4 className="text-white font-bold mb-2">{feature.title}</h4>
                   <p className="text-xs text-mercury/40 leading-relaxed">{feature.desc}</p>
                </div>
               );
             })}
          </div>

          {/* Infrastructure Section */}
          <section className="relative glass-island p-12 md:p-20 rounded-[3rem] border border-white/5 overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-brand/10 blur-[100px] pointer-events-none" />
             <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl font-display font-bold text-white mb-8">{t("security.infrastructure.title")}</h2>
                <div className="space-y-8">
                   <div className="flex gap-6">
                      <div className="w-1.5 h-auto bg-brand rounded-full shrink-0" />
                      <div>
                         <h4 className="text-white font-bold text-lg mb-2">{t("security.infrastructure.logsTitle")}</h4>
                         <p className="text-mercury/60">{t("security.infrastructure.logsDesc")}</p>
                      </div>
                   </div>
                   <div className="flex gap-6">
                      <div className="w-1.5 h-auto bg-brand rounded-full shrink-0 opacity-50" />
                      <div>
                         <h4 className="text-white font-bold text-lg mb-2">{t("security.infrastructure.permsTitle")}</h4>
                         <p className="text-mercury/60">{t("security.infrastructure.permsDesc")}</p>
                      </div>
                   </div>
                </div>
             </div>
          </section>

          <footer className="text-center py-20 border-t border-white/5">
             <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-4 border-brand/20 border-t-brand animate-spin mb-8" />
                <h3 className="text-white font-bold mb-2">{t("security.footer.monitoring")}</h3>
                <p className="text-mercury/40 text-sm">{t("security.footer.systemsStatus")}</p>
             </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
