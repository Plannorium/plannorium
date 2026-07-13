"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ArrowDown, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from "@/contexts/LanguageContext";

const TypewriterText = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);

  const colors = [
    "text-brand",
    "text-emerald-400",
    "text-teal-400",
    "text-white"
  ];

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentWord = words[index];
    
    if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(prev => prev.slice(0, -1));
        if (displayText === "") {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % words.length);
          setColorIndex((prev) => (prev + 1) % colors.length);
        }
      }, 30);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
        if (displayText === currentWord) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }, 80);
    }
    
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, index, words]);

  return (
    <span className={`${colors[colorIndex]} transition-colors duration-1000`}>
      {displayText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-[2px] h-[0.8em] bg-current ml-1 align-middle"
      />
    </span>
  );
};

export default function PremiumHero() {
  const { t, language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(titleRef.current, 
      { y: 100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1.2, delay: 0.5 }
    )
    .fromTo(subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
      "-=0.8"
    )
    .fromTo(ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      "-=0.6"
    );

    // Parallax effect on scroll
    gsap.to(".hero-bg", {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  const headlineWords = language === 'en' 
    ? ["THE FUTURE.", "POSSIBILITIES.", "PROGRESS."]
    : ["المستقبل.", "الاحتمالات.", "التقدم."];

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-obsidian pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="hero-bg absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{ backgroundImage: 'url("/hero-bg.png")' }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-obsidian/80 via-obsidian/40 to-obsidian" />
        <div className="absolute inset-0 bg-linear-to-r from-obsidian via-transparent to-obsidian/40" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 lg:px-6 mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-crimson-gold" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-mercury/60">
            {t("hero.ecosystem")}
          </span>
        </div>


        <h1 
          ref={titleRef}
          className="text-[2.75rem] md:text-8xl lg:text-9xl font-display font-bold text-white mb-8 tracking-tighter leading-[0.9]"
        >
          {t("hero.headline")} <br />
          <TypewriterText words={headlineWords} />
        </h1>

        <p 
          ref={subtitleRef}
          className="max-w-2xl mx-auto text-lg md:text-xl text-mercury/60 mb-12 leading-relaxed"
        >
          {t("hero.subtext")}
        </p>

        <div 
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/#products" className="group relative bg-brand hover:bg-brand-light text-obsidian px-10 py-5 rounded-full text-lg font-bold transition-all duration-300 shadow-brand flex items-center gap-3 cursor-pointer">
            {t("hero.ctaExplore")}
            <div className="w-8 h-8 rounded-full bg-obsidian/10 flex items-center justify-center group-hover:scale-110 transition-transform">
               <Play size={14} fill="currentColor" />
            </div>
          </Link>

          
          <Link href="/#journey" className="text-mercury font-bold flex items-center gap-3 hover:text-brand transition-colors duration-300 cursor-pointer">
            <span className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
              <ArrowDown size={20} />
            </span>
            {t("hero.ctaShowcase")}
          </Link>


        </div>
      </div>

      {/* Product Hint Cards (Floating) */}
      <div className="absolute bottom-20 left-10 hidden xl:block">
         <div className="glass-island p-4 rounded-2xl w-64 -rotate-6 animate-float opacity-50">
            <div className="w-full h-32 bg-white/5 rounded-lg mb-3" />
            <div className="h-2 w-20 bg-brand/40 rounded mb-2" />
            <div className="h-2 w-full bg-white/10 rounded" />
         </div>
      </div>

      <div className="absolute top-40 right-10 hidden xl:block">
         <div className="glass-island p-4 rounded-2xl w-64 rotate-12 animate-float-delayed opacity-50">
            <div className="w-full h-32 bg-white/5 rounded-lg mb-3" />
            <div className="h-2 w-20 bg-brand/40 rounded mb-2" />
            <div className="h-2 w-full bg-white/10 rounded" />
         </div>
      </div>

    </section>
  );
}
