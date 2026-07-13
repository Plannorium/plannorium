"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Lock, Eye, FileText, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";


export default function PrivacyPolicy() {
  const { t } = useLanguage();
  const privacyT = (key: string) => t(`privacy.${key}`);

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 md:py-24">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-brand font-bold mb-8 hover:text-white transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            {privacyT("backToEcosystem")}
          </Link>
          <div className="flex items-center gap-6 mb-6">
             <div className="p-4 bg-brand/10 border border-brand/20 rounded-2xl">
                <Shield className="w-10 h-10 text-brand" />
             </div>
             <div>
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
                  {privacyT("title")} <span className="text-gradient-brand">{privacyT("titleAccent")}</span>
                </h1>
                <p className="text-mercury/40 font-mono text-sm mt-2 uppercase tracking-widest">
                  {privacyT("lastUpdated")}
                </p>
             </div>
          </div>
        </motion.div>

        <div className="space-y-20">
          {/* Introduction */}
          <section className="glass-island p-8 md:p-12 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-2 h-full bg-brand/20 group-hover:bg-brand transition-colors" />
              <h2 className="text-2xl font-display font-bold text-white mb-6">{t("privacy.introduction.title")}</h2>
              <p className="text-mercury/60 leading-relaxed mb-6 text-lg">
                  {t("privacy.introduction.text1")}
              </p>
              <p className="text-mercury/60 leading-relaxed text-lg italic border-l-2 border-brand/20 pl-6">
                  {t("privacy.introduction.text2")}
              </p>
          </section>

          {/* Data We Collect */}
          <section>
              <div className="flex items-center gap-3 mb-10">
                  <div className="w-1.5 h-6 bg-brand rounded-full" />
                  <h2 className="text-3xl font-display font-bold text-white">{t("privacy.collection.title")}</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-island p-8 rounded-3xl border border-white/5 hover:border-brand/20 transition-colors">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                      <FileText className="w-6 h-6 text-brand" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{t("privacy.collection.createsTitle")}</h3>
                    <p className="text-mercury/40 leading-relaxed mb-6">
                        {t("privacy.collection.createsDesc")}
                    </p>
                    <ul className="space-y-3">
                        {((t("privacy.collection.createsItems") as string[]) || []).map(item => (
                          <li key={item} className="flex items-center gap-3 text-sm text-mercury/60">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                            {item}
                          </li>
                        ))}
                    </ul>
                </div>

                <div className="glass-island p-8 rounded-3xl border border-white/5 hover:border-brand/20 transition-colors">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                      <Eye className="w-6 h-6 text-brand" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{t("privacy.collection.usageTitle")}</h3>
                    <p className="text-mercury/40 leading-relaxed mb-6">
                         {t("privacy.collection.usageDesc")}
                    </p>
                    <ul className="space-y-3">
                        {((t("privacy.collection.usageItems") as string[]) || []).map(item => (
                          <li key={item} className="flex items-center gap-3 text-sm text-mercury/60">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                            {item}
                          </li>
                        ))}
                    </ul>
                </div>
              </div>
          </section>

          {/* Why We Collect Data */}
          <section className="glass-island p-8 md:p-12 rounded-[2.5rem] border border-white/5">
              <div className="flex items-center gap-4 mb-10">
                  <div className="p-3 bg-brand/10 rounded-xl">
                    <Lock className="w-6 h-6 text-brand" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-white">{t("privacy.whyCollect.title")}</h2>
              </div>
              
              <p className="text-mercury/60 leading-relaxed mb-10 text-lg">
                  {t("privacy.whyCollect.text")}
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {((t("privacy.whyCollect.items") as any[]) || []).map((item, i) => (
                    <div key={i} className="p-6 bg-white/2 rounded-2xl border border-white/5">
                      <h4 className="text-brand font-bold text-sm mb-2">{item.title}</h4>
                      <p className="text-xs text-mercury/40 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
              </div>
          </section>

          {/* Privacy Controls */}
          <section className="relative py-10">
             <div className="absolute inset-0 bg-brand/5 blur-3xl rounded-full" />
             <div className="relative flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1">
                   <h2 className="text-3xl font-display font-bold text-white mb-6">{t("privacy.controls.title")}</h2>
                   <p className="text-mercury/60 leading-relaxed mb-8">
                     {t("privacy.controls.text")}
                   </p>
                   <div className="space-y-4">
                      {((t("privacy.controls.items") as any[]) || []).map((item, i) => (
                        <div key={i} className="flex items-start gap-4">
                           <div className="w-6 h-6 rounded-full bg-brand/20 flex items-center justify-center text-brand text-xs font-black mt-1">✓</div>
                           <div>
                               <h4 className="text-white font-bold text-sm">{item.title}</h4>
                               <p className="text-xs text-mercury/40">{item.text}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="w-full md:w-64 aspect-square bg-linear-to-br from-brand/20 to-transparent border border-brand/20 rounded-[3rem] p-1 flex items-center justify-center relative group overflow-hidden">
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_70%)] group-hover:opacity-100 opacity-50 transition-opacity" />
                   <Shield className="w-24 h-24 text-brand/30" strokeWidth={1} />
                </div>
             </div>
          </section>

          {/* Compliance */}
          <section className="pt-20 border-t border-white/5">
               <h2 className="text-2xl font-display font-bold text-white mb-6">{t("privacy.compliance.title")}</h2>
               <div className="p-8 bg-linear-to-r from-brand/10 to-transparent border border-brand/20 rounded-3xl">
                  <h4 className="font-bold text-brand mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    {t("privacy.compliance.subtitle")}
                  </h4>
                  <p className="text-mercury/60 text-sm leading-relaxed">
                      {t("privacy.compliance.text").split(t("privacy.compliance.globalReach")).map((part: string, i: number, arr: string[]) => (
                        <React.Fragment key={i}>
                          {part}
                          {i < arr.length - 1 && <span className="text-white font-bold border-b border-brand/30 pb-0.5">{t("privacy.compliance.globalReach")}</span>}
                        </React.Fragment>
                      ))}
                  </p>

               </div>
          </section>

        </div>

        {/* Footer Link */}
        <div className="mt-32 pt-10 border-t border-white/5 text-center">
          <p className="text-mercury/20 text-xs">
            {privacyT("footer")}
          </p>
        </div>
      </div>
    </div>
  );
}


