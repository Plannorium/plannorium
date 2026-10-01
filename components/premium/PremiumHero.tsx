"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";

export default function PremiumHero() {
  const { t } = useLanguage();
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
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[680px] lg:min-h-screen max-h-[1200px] 2xl:max-h-[1400px] w-full flex items-center justify-center overflow-hidden bg-obsidian pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-global-landscape.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-bg object-cover object-center scale-125"
        />
        <div className="absolute inset-0 bg-linear-to-b from-obsidian/75 via-obsidian/45 to-obsidian" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,11,0.3),rgba(10,10,11,0.72))]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-obsidian via-obsidian/80 to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 lg:px-6 mx-auto text-center">
        <h1 
          ref={titleRef}
          className="text-[2.75rem] md:text-7xl lg:text-8xl xl:text-[7rem] font-display font-bold text-white mb-8 tracking-tighter leading-[0.9]"
        >
          {t("hero.headline")} <br />
          <span className="text-brand">{t("hero.headlineAccent")}</span>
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
               <ArrowRight size={15} className="rtl:rotate-180" />
            </div>
          </Link>

          
          <Link href="/#how-it-works" className="text-mercury font-bold flex items-center gap-3 hover:text-brand transition-colors duration-300 cursor-pointer">
            <span className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
              <ArrowDown size={20} />
            </span>
            {t("hero.ctaShowcase")}
          </Link>


        </div>
      </div>

    </section>
  );
}
