"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, FileSearch, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";


export default function Compliance() {
  const { t } = useLanguage();
  const complianceT = (key: string) => t(`compliance.${key}`);

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-brand font-bold mb-12 hover:text-white transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            {complianceT("backToEcosystem")}
          </Link>
          <span className="text-brand font-bold tracking-[0.4em] uppercase text-xs mb-6 block">{complianceT("tagline")}</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white tracking-tighter mb-8 leading-none">
            {complianceT("title")} <br />
            <span className="text-gradient-brand">{complianceT("titleAccent")}</span>
          </h1>
          <p className="text-xl text-mercury/40 max-w-2xl leading-relaxed">
            {complianceT("description").split(complianceT("globalReach")).map((part: string, i: number, arr: string[]) => (
              <React.Fragment key={i}>
                {part}
                {i < arr.length - 1 && <span className="text-white font-bold border-b border-brand/30 pb-0.5">{complianceT("globalReach")}</span>}
              </React.Fragment>
            ))}
          </p>

        </motion.div>

        <div className="space-y-32">
          {/* Main Compliance Grid */}
          <div className="grid md:grid-cols-2 gap-8">
             {((t("compliance.items") as any[]) || []).map((cert, i) => (
               <div key={i} className="glass-island p-10 rounded-[2.5rem] border border-white/5 relative group hover:border-brand/20 transition-all">
                  <div className="flex justify-between items-start mb-8">
                     <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-brand">
                        <ShieldCheck size={28} />
                     </div>
                     <span className="px-3 py-1 bg-brand/10 border border-brand/20 rounded-full text-[10px] font-black text-brand uppercase tracking-widest">
                        {cert.status}
                     </span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{cert.title}</h3>
                  <p className="text-brand font-bold text-xs uppercase tracking-[0.2em] mb-4">{cert.org}</p>
                  <p className="text-sm text-mercury/40 leading-relaxed">{cert.desc}</p>
               </div>
             ))}
          </div>

          {/* Detailed Protocols */}
          <section className="glass-island p-12 md:p-16 rounded-[3rem] border border-white/5">
             <div className="grid md:grid-cols-3 gap-12">
                {((t("compliance.protocols") as any[]) || []).map((protocol, i) => {
                  const icons = [Globe, FileSearch, CheckCircle2];
                  const Icon = icons[i] || Globe;
                  return (
                    <div key={i} className="space-y-6">
                       <Icon className="text-brand" size={32} />
                       <h4 className="text-xl font-bold text-white">{protocol.title}</h4>
                       <p className="text-sm text-mercury/40 leading-relaxed">
                          {protocol.desc}
                       </p>
                    </div>
                  );
                })}
             </div>
          </section>

          <footer className="text-center py-20 border-t border-white/5">
             <p className="text-mercury/40 text-sm mb-6">{complianceT("footerText")}</p>
             <a href={`mailto:${complianceT("footerEmail")}`} className="text-brand font-bold border-b border-brand/20 hover:border-brand transition-all pb-1">
                {complianceT("footerEmail")}
             </a>
          </footer>
        </div>
      </div>
    </div>

  );
}
