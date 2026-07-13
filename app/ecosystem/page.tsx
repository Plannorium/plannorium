"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Shield, Activity, LayoutDashboard, Fingerprint, PenTool, Globe, Zap, Layers, Cpu, Database, FileText } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";
import PremiumNavbar from '@/components/premium/PremiumNavbar';
import PremiumFooter from '@/components/premium/PremiumFooter';
import { CureniumCanvas, IdentityCanvas, FabrinCanvas, EsignCanvas, AenexCanvas } from '@/components/premium/Canvases';

export default function EcosystemPage() {
  const { t } = useLanguage();

  const products = [
    {
      id: 'curenium',
      name: 'Curenium',
      tagline: t("products.items.1.subtitle"),
      description: t("landing.howItWorks.step1Desc"),
      icon: <img src="/curenium-logo.png" alt="Curenium" className="w-6 h-6 object-contain" />,
      mockup: <CureniumCanvas />,
      status: t("roadmap.completed"),
      link: 'https://curenium.plannorium.com'
    },
    {
      id: 'esign',
      name: 'Plannorium Sign',
      tagline: t("landing.esign.drawDesc"),
      description: t("landing.esign.verifyDesc"),
      icon: <img src="/logo.png" alt="Plannorium Sign" className="w-6 h-6 object-contain" />,
      mockup: <EsignCanvas />,
      status: t("roadmap.active"),
      link: 'https://sign.plannorium.com'
    },
    {
      id: 'aenex',
      name: 'Aenex',
      tagline: t("landing.aenex.workspaceTitle"),
      description: t("landing.aenex.workspaceDesc"),
      icon: <img src="/Aenex--white.png" alt="Aenex" className="w-6 h-6 object-contain" />,
      mockup: <AenexCanvas />,
      status: t("roadmap.active"),
      link: 'https://aenex.plannorium.com'
    },
    {
      id: 'id',
      name: 'Plannorium ID',
      tagline: t("landing.dashboardCanvas.globalIdentity"),
      description: t("landing.dashboardCanvas.passkeyDesc"),
      icon: <img src="/logo.png" alt="Plannorium ID" className="w-6 h-6 object-contain" />,
      mockup: <IdentityCanvas />,
      status: t("roadmap.active"),
      link: 'https://id.plannorium.com'
    },
    {
      id: 'fabrin',
      name: 'Fabrin',
      tagline: t("products.items.0.subtitle"),
      description: t("landing.fabrin.description"),
      icon: <img src="/fabrin-logo.png" alt="Fabrin" className="w-6 h-6 object-contain" />,
      mockup: <FabrinCanvas />,
      status: t("roadmap.researching"),
      link: 'https://fabrin.plannorium.com'
    }
  ];

  return (
    <main className="bg-obsidian min-h-screen">
      <PremiumNavbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand/5 blur-[120px] rounded-full opacity-50" />
        
        <div className="container relative z-10 px-6 mx-auto">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-mercury/40 hover:text-brand transition-colors mb-12 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            {t("ecosystem.backToHome")}
          </Link>

          <div className="max-w-4xl">
            <span className="text-brand font-bold tracking-[0.3em] uppercase text-xs mb-6 block">
              {t("ecosystem.tagline")}
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-8 tracking-tighter">
              {t("ecosystem.title")} <br />
              <span className="text-gradient-brand">{t("ecosystem.titleAccent")}</span>
            </h1>
            <p className="text-xl md:text-2xl text-mercury/60 max-w-2xl leading-relaxed">
              {t("ecosystem.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Product List */}
      <section className="py-20 relative pointer-events-none">
        <div className="container relative z-10 px-6 mx-auto pointer-events-auto">
          <div className="flex flex-col gap-32">
            {products.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-20 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 mb-8">
                     <div className={`w-2 h-2 rounded-full ${product.status === t("roadmap.completed") ? 'bg-brand' : 'bg-brand animate-pulse'}`} />
                     <span className="text-[10px] font-bold text-brand uppercase tracking-widest">{product.status}</span>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-3">
                      {product.icon}
                    </div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
                      {product.name}
                    </h2>
                  </div>
                  <p className="text-xl text-brand/80 font-bold mb-6">
                    {product.tagline}
                  </p>
                  <p className="text-mercury/40 text-lg leading-relaxed mb-10 max-w-xl">
                    {product.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                     <a 
                       href={product.link} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="px-8 py-4 rounded-full bg-brand text-obsidian font-bold flex items-center gap-3 hover:bg-brand-light transition-all shadow-brand"
                     >
                        Launch Module
                        <ArrowRight size={18} />
                     </a>
                  </div>
                </div>

                 <div className={`relative ${index % 2 !== 0 ? 'lg:order-1' : ''} w-full`}>
                    <div className="relative min-h-[400px] flex items-center justify-center p-6 md:p-10 overflow-hidden rounded-[3rem] bg-zinc-900 border border-white/5 transition-all duration-700 group-hover:border-brand/50 group-hover:shadow-[0_40px_100px_rgba(0,0,0,0.8)] transform-gpu w-full">

                      <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl -z-10" />
                      {product.mockup}
                   </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Future Modules Placeholder */}
          <div className="mt-48 text-center border-t border-white/5 pt-48 pb-32">
             <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-brand mb-10 mx-auto">

                <Layers size={32} />
             </div>
             <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
                {t("ecosystem.incomingModules")}
             </h3>
             <p className="text-mercury/40 text-lg max-w-xl mx-auto mb-12">
                {t("ecosystem.incomingModulesDesc")}
             </p>

             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {[1, 2, 3].map(i => (
                  <div key={i} className="glass-island p-8 rounded-3xl border border-white/5 opacity-40 grayscale">
                     <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 mb-6 mx-auto animate-pulse" />
                     <div className="h-4 w-3/4 bg-white/10 rounded mx-auto mb-3" />
                     <div className="h-3 w-full bg-white/5 rounded mx-auto" />
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      <PremiumFooter />
    </main>
  );
}
