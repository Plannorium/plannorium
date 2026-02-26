"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Book, Scale, AlertCircle, FileCheck, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";


export default function TermsOfService() {
  const { t } = useLanguage();
  const termsT = (key: string) => t(`terms.${key}`);

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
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
            {termsT("backToEcosystem")}
          </Link>
          <div className="flex items-center gap-6 mb-6">
             <div className="p-4 bg-brand/10 border border-brand/20 rounded-2xl">
                <Scale className="w-10 h-10 text-brand" />
             </div>
             <div>
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
                  {termsT("title")} <span className="text-gradient-brand">{termsT("titleAccent")}</span>
                </h1>
                <p className="text-mercury/40 font-mono text-sm mt-2 uppercase tracking-widest">
                  {termsT("effectiveDate")}
                </p>
             </div>
          </div>
        </motion.div>

        <div className="space-y-20">
          {/* Covered Section */}
          <section className="glass-island p-8 md:p-12 rounded-[2.5rem] border border-white/5 bg-linear-to-br from-white/2 to-transparent">
              <h2 className="text-2xl font-display font-bold text-white mb-6">{t("terms.covered.title")}</h2>
              <p className="text-mercury/60 leading-relaxed mb-6 text-lg">
                  {t("terms.covered.text1")}
              </p>
              <p className="text-mercury/60 leading-relaxed mb-10 text-lg">
                  {t("terms.covered.text2")}
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                  <Link href="#commitment" className="p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-brand/30 transition-all block text-left">
                      <h3 className="font-bold text-white mb-2 flex items-center gap-2 text-sm uppercase tracking-wide group-hover:text-brand transition-colors">
                        <FileCheck size={16} className="text-brand" />
                        {t("terms.covered.commitmentTitle")}
                      </h3>
                      <p className="text-sm text-mercury/40">{t("terms.covered.commitmentDesc")}</p>
                  </Link>
                  <Link href="#responsibility" className="p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-brand/30 transition-all block text-left">
                      <h3 className="font-bold text-white mb-2 flex items-center gap-2 text-sm uppercase tracking-wide group-hover:text-brand transition-colors">
                        <ShieldAlert size={16} className="text-brand" />
                        {t("terms.covered.responsibilityTitle")}
                      </h3>
                      <p className="text-sm text-mercury/40">{t("terms.covered.responsibilityDesc")}</p>
                  </Link>
              </div>
          </section>

          {/* Our Commitment Section */}
          <section id="commitment" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-10">
                  <div className="w-1.5 h-6 bg-brand rounded-full" />
                  <h2 className="text-3xl font-display font-bold text-white">{t("terms.commitment.title")}</h2>
              </div>
              <div className="space-y-8">
                <div className="glass-island p-8 rounded-[2rem] border border-white/5">
                   <h4 className="text-white font-bold mb-4">{t("terms.commitment.reliabilityTitle")}</h4>
                   <p className="text-mercury/60 leading-relaxed">
                      {t("terms.commitment.reliabilityDesc")}
                   </p>
                </div>
                <div className="glass-island p-8 rounded-[2rem] border border-white/5">
                   <h4 className="text-white font-bold mb-4">{t("terms.commitment.innovationTitle")}</h4>
                   <p className="text-mercury/60 leading-relaxed">
                      {t("terms.commitment.innovationDesc")}
                   </p>
                </div>
              </div>
          </section>

          {/* Your Responsibility Section */}
          <section id="responsibility" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-10">
                  <div className="w-1.5 h-6 bg-brand rounded-full" />
                  <h2 className="text-3xl font-display font-bold text-white">{t("terms.responsibility.title")}</h2>
              </div>
              <div className="space-y-6">
                 <p className="text-mercury/60 leading-relaxed text-lg">
                    {t("terms.responsibility.text")}
                 </p>
                 <ul className="grid md:grid-cols-2 gap-4">
                    {((t("terms.responsibility.rules") as string[]) || []).map((rule, i) => (
                      <li key={i} className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5 text-sm text-mercury/40">
                         <span className="text-brand font-black">0{i+1}.</span>
                         {rule}
                      </li>
                    ))}
                 </ul>
              </div>
          </section>


          {/* Service Provider */}
          <section>
              <div className="flex items-center gap-3 mb-10">
                  <Book className="w-8 h-8 text-brand/40" />
                  <h2 className="text-3xl font-display font-bold text-white">{t("terms.provider.title")}</h2>
              </div>
              <p className="text-mercury/60 leading-relaxed mb-8 text-lg">
                  {t("terms.provider.text1")}
              </p>
              <div className="glass-island border border-white/10 p-10 rounded-[2.5rem] relative overflow-hidden">
                  <div className="relative z-10">
                    <p className="text-3xl font-display font-bold text-white mb-2">{t("terms.provider.company")}</p>
                    <p className="text-brand font-bold text-sm mb-4">{t("terms.provider.jurisdiction")}</p>
                    <p className="text-mercury/60 text-sm leading-relaxed mb-6">
                        {t("terms.provider.text2").split(t("terms.provider.menaRegion")).map((part: string, i: number, arr: string[]) => (
                          <React.Fragment key={i}>
                            {part}
                            {i < arr.length - 1 && <span className="text-white font-bold border-b border-brand/30 pb-0.5">{t("terms.provider.menaRegion")}</span>}
                          </React.Fragment>
                        ))}
                    </p>

                    <div className="space-y-1 text-mercury/40 font-mono text-xs leading-relaxed opacity-50">
                        <p>{t("terms.provider.address")}</p>
                        <p>{t("terms.provider.reg")}</p>
                    </div>
                  </div>
                  <div className="absolute right-0 top-0 h-full w-48 bg-linear-to-l from-brand/5 to-transparent pointer-events-none" />
              </div>
          </section>


          {/* User Content */}
          <section className="relative">
              <h2 className="text-3xl font-display font-bold text-white mb-6">{t("terms.content.title")}</h2>
              <p className="text-mercury/60 leading-relaxed mb-8 text-lg">
                  {t("terms.content.text1")}
              </p>
              <div className="p-10 bg-white/2 border border-white/10 rounded-[2.5rem] relative">
                  <div className="absolute -left-1 top-8 bottom-8 w-1 bg-brand rounded-full" />
                  <h3 className="font-display font-bold text-2xl text-white mb-4">{t("terms.content.licenseTitle")}</h3>
                  <p className="text-mercury/60 leading-relaxed">
                      {t("terms.content.licenseDesc")}
                  </p>
              </div>
          </section>

          {/* Liabilities */}
          <section>
              <div className="flex items-center gap-4 mb-10">
                  <div className="p-3 bg-red-500/10 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-red-500" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-white">{t("terms.liabilities.title")}</h2>
              </div>
              <p className="text-mercury/60 leading-relaxed mb-8 text-lg">
                  {t("terms.liabilities.text")}
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                 {((t("terms.liabilities.items") as string[]) || []).map((liability, i) => (
                   <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-red-500/20 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-red-500/40" />
                      <span className="text-sm text-mercury/60">{liability}</span>
                   </div>
                 ))}
              </div>
          </section>
        </div>

        {/* Footer Link */}
        <div className="mt-32 pt-10 border-t border-white/5 text-center">
          <p className="text-mercury/40 text-sm mb-6">
            {t("terms.footer.text")}
          </p>
          <a href="mailto:support@plannorium.com" className="inline-flex py-4 px-8 bg-brand text-obsidian font-bold rounded-full hover:scale-105 transition-transform">
            {t("terms.footer.button")}
          </a>
        </div>
      </div>
    </div>
  );
}
