"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Share2, Layers, ShieldCheck, Activity } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function EcosystemProtocol() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const protocolLogos = [
    "/curenium-logo.png",
    "/logo.png",
    "/Aenex--white.png",
    "/logo.png",
    "/fabrin-logo.png"
  ];

  const protocolItems = (t("landing.protocol.items") as any[]) || [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      // Stacking animation with unified block sizing
      cards.forEach((card: any, i) => {
        if (i === 0) return; // Skip first card
        
        gsap.fromTo(card,
          { 
            y: '100%',
            opacity: 0
          },
          {
            y: '0%',
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: triggerRef.current,
              start: () => `top+=${(i - 1) * 100}% top`,
              end: () => `top+=${i * 100}% top`,
              scrub: true,
            }
          }
        );
      });

      // Pinning the section
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: () => `+=${protocolItems.length * 100}%`,
        pin: true,
        pinSpacing: true,
        scrub: true,
      });
    }, triggerRef);

    return () => ctx.revert();
  }, [protocolItems.length]);

  return (
    <div id="protocol" ref={triggerRef} className="relative bg-obsidian border-t border-white/5 overflow-hidden">
      <div 
        ref={containerRef}
        className="min-h-[700px] max-h-[1000px] h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6"
      >
        <div className="absolute top-16 md:top-20 left-1/2 -translate-x-1/2 text-center w-full z-20 px-6">
           <span className="text-brand font-bold tracking-[0.3em] uppercase text-xs">
              {t("landing.protocol.tagline")}
           </span>
           <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-4">
              {t("landing.protocol.title")} <span className="text-gradient-brand">{t("landing.protocol.titleAccent")}</span>
           </h2>
        </div>

        <div className="relative w-full max-w-4xl h-[480px] md:h-[440px] mt-24">
          {protocolItems.map((protocol, i) => (
            <div 
              key={i}
              className="protocol-card absolute inset-0 glass-island rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row gap-8 md:gap-12 items-center border border-white/10 shadow-2xl will-change-transform transform-gpu"
              style={{ zIndex: i + 1 }}
            >
              <div className="flex-1 text-center md:text-left flex flex-col justify-center h-full">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-5 mx-auto md:mx-0 border border-white/10 p-2.5">
                   <img src={protocolLogos[i]} alt={protocol.product} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-brand font-bold text-xs uppercase tracking-widest mb-2">
                   {protocol.product}
                </h3>
                <h4 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                   {protocol.title}
                </h4>
                <p className="text-mercury/60 text-base leading-relaxed mb-6">
                   {protocol.desc}
                </p>
                <div>
                  <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-brand/10 border border-brand/20 rounded-full text-brand text-xs font-bold">
                     <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                     {protocol.feature}
                  </div>
                </div>
              </div>

              <div className="hidden md:flex flex-1 items-center justify-center p-8 bg-black/40 rounded-3xl border border-white/5 h-full">
                 <div className="text-center">
                    <div className="text-5xl font-display font-bold text-white/10 mb-2">0{i+1}</div>
                    <div className="w-20 h-1 bg-brand/30 mx-auto rounded-full" />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


