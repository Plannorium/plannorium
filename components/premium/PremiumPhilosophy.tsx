"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function PremiumPhilosophy() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const lines = textRef.current.querySelectorAll('.philosophy-line');
    
    gsap.fromTo(lines, 
      { 
        y: 40, 
        opacity: 0,
        filter: 'blur(10px)'
      },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        stagger: 0.3,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const manifesto = [
    { text: t("landing.philosophy.line1"), accent: false },
    { text: t("landing.philosophy.line1Accent"), accent: true },
    { text: t("landing.philosophy.line2"), accent: false },
    { text: t("landing.philosophy.line2Accent"), accent: true },
    { text: t("landing.philosophy.line3"), accent: false },
    { text: t("landing.philosophy.line3Accent"), accent: true }
  ];

  return (
    <section 
      id="philosophy"
      ref={containerRef}
      className="relative py-40 bg-obsidian overflow-hidden"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url("/manifesto-bg.png")' }}
        />
        <div className="absolute inset-0 bg-obsidian/80" />
      </div>

      <div className="container relative z-10 px-6 mx-auto">
        <div ref={textRef} className="max-w-4xl">
          <span className="inline-block text-brand font-bold tracking-[0.3em] uppercase text-xs mb-10 philosophy-line">
            {t("landing.philosophy.tagline")}
          </span>
          
          <div className="space-y-4">
            {manifesto.map((line, i) => (
              <div 
                key={i} 
                className={`philosophy-line text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight ${
                  line.accent ? 'text-gradient-brand' : 'text-white'
                }`}
              >
                {line.text}
              </div>
            ))}
          </div>


          <div className="mt-20 philosophy-line">
             <p className="text-xl text-mercury/40 max-w-xl leading-relaxed">
               {t("landing.philosophy.subtext")}
             </p>
          </div>
        </div>
      </div>
    </section>
  );
}

