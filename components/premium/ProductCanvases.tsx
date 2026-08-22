"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

import { CureniumCanvas, IdentityCanvas, FabrinCanvas, EsignCanvas, AenexCanvas } from './Canvases';

export default function ProductCanvases() {
  const { t, language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      id: 'curenium',
      name: t("products.items.1.title"),
      tagline: t("products.items.1.subtitle"),
      description: t("products.items.1.subtitle"), // Reusing as tagline/desc are similar in current schema
      icon: <img src="/curenium-logo.png" alt="Curenium" className="w-6 h-6 object-contain" />,
      color: 'from-brand/20',
      mockup: <CureniumCanvas />,
      fullWidth: true,
      status: "Pilot",
      link: 'https://curenium.plannorium.com'
    },
    {
      id: 'esign',
      name: 'Plannorium Sign',
      tagline: t("landing.esign.drawDesc"),
      description: t("landing.esign.verifyDesc"),
      icon: <img src="/logo.png" alt="Plannorium Sign" className="w-6 h-6 object-contain" />,
      color: 'from-brand/20',
      mockup: <EsignCanvas />,
      fullWidth: true,
      status: "September",
      link: 'https://sign.plannorium.com'
    },
    {
      id: 'aenex',
      name: 'Aenex',
      tagline: t("landing.aenex.workspaceTitle"),
      description: t("landing.aenex.workspaceDesc"),
      icon: <img src="/Aenex--white.png" alt="Aenex" className="w-6 h-6 object-contain" />,
      color: 'from-brand/20',
      mockup: <AenexCanvas />,
      fullWidth: true,
      status: "Coming Soon",
      link: 'https://aenex.plannorium.com'
    },
    {
      id: 'id',
      name: 'Plannorium ID',
      tagline: t("landing.dashboardCanvas.globalIdentity"),
      description: t("landing.dashboardCanvas.passkeyDesc"),
      icon: <img src="/logo.png" alt="Plannorium ID" className="w-6 h-6 object-contain" />,
      color: 'from-brand/20',
      mockup: <IdentityCanvas />,
      fullWidth: true,
      status: "Active",
      link: 'https://id.plannorium.com'
    },
    {
      id: 'fabrin',
      name: t("products.items.0.title").replace(" (Coming Soon)", ""), // Handle previous edit
      tagline: t("products.items.0.subtitle"),
      description: t("products.items.0.subtitle"),
      icon: <img src="/fabrin-logo.png" alt="Fabrin" className="w-6 h-6 object-contain" />,
      color: 'from-brand/20',
      mockup: <FabrinCanvas />,
      fullWidth: true,
      status: "Coming Soon",
      link: 'https://fabrin.plannorium.com'
    }
  ];

  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>('.product-card');
    
    cards.forEach((card) => {
      gsap.fromTo(card,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <section id="products" ref={containerRef} className="py-24 bg-obsidian">
      <div className="container px-6 mx-auto">
        <div className="mb-20 max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            {t("products.title").split(' ')[0]} <span className="text-gradient-brand">{t("products.title").split(' ')[1]}.</span>
          </h2>
          <p className="text-xl text-mercury/60">
            {t("products.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className={`product-card group relative p-8 glass-island rounded-[2.5rem] overflow-hidden hover:border-brand/30 transition-all duration-500 ${product.fullWidth ? 'md:col-span-2' : ''}`}
            >
              {/* Background Glow */}
              <div className={`absolute -top-24 -right-24 w-64 h-64 bg-linear-to-br ${product.color} blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
                    {product.icon}
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${
                    product.status !== "Active" ? "bg-brand/20 text-brand" : "text-mercury/40"
                  }`}>
                    {product.status === "Coming Soon"
                      ? (language === 'ar' ? 'قريباً' : 'Coming Soon')
                      : product.status === "Pilot"
                        ? (language === 'ar' ? 'البرنامج التجريبي في سبتمبر' : 'Pilot starts in September')
                        : product.status === "September"
                          ? (language === 'ar' ? 'الإطلاق في سبتمبر' : 'Launching in September')
                          : (language === 'ar' ? 'نشط' : 'Active')}
                  </span>
                </div>

                <h3 className="text-3xl font-display font-bold text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-brand/80 font-bold text-sm mb-4">
                  {product.tagline}
                </p>
                <p className="text-mercury/60 text-sm leading-relaxed mb-8 grow max-w-2xl">
                  {product.description}
                </p>

                <div className="mb-8">
                  {product.mockup}
                </div>

                {product.status === "Active" && <div className="mt-auto">
                   <a href={product.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white font-bold text-sm group/btn">
                     {t("products.learnMore")} {product.name}
                     <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                   </a>
                </div>}
              </div>
            </div>
          ))}
        </div>

        {/* Explore More CTA */}
        <div className="mt-20 flex justify-center">
           <Link 
             href="/ecosystem" 
             className="group relative px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg overflow-hidden transition-all hover:border-brand/40"
           >
              <div className="absolute inset-0 bg-linear-to-r from-brand/10 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <div className="relative flex items-center gap-3">
                 {t("products.ctaExploreMore")}
                 <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
              </div>
           </Link>
        </div>

      </div>
    </section>
  );
}
