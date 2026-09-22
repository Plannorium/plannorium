"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from 'framer-motion';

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

  const Typewriter = ({ text, delay = 0, className = "" }: { text: string, delay?: number, className?: string }) => {
    return (
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={className}
      >
        {text.split("").map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
            transition={{
              duration: 0.01,
              delay: delay + (i * 0.03)
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    );
  };

  const manifesto = [
    { text: t("landing.philosophy.line1"), accent: false, delay: 0.5 },
    { text: t("landing.philosophy.line1Accent"), accent: true, delay: 1.2 },
    { text: t("landing.philosophy.line2"), accent: false, delay: 2.0 },
    { text: t("landing.philosophy.line2Accent"), accent: true, delay: 2.8 },
    { text: t("landing.philosophy.line3"), accent: false, delay: 3.8 },
    { text: t("landing.philosophy.line3Accent"), accent: true, delay: 4.5 }
  ];

  return (
    <section 
      id="philosophy"
      ref={containerRef}
      className="relative py-28 md:py-36 2xl:py-44 bg-obsidian overflow-hidden"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url("/manifesto-bg.png")' }}
        />
        <div className="absolute inset-0 bg-obsidian/80" />
      </div>

      {/* Top transition blend from Hero */}
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-obsidian via-obsidian/60 to-transparent pointer-events-none" />

      <div className="container relative z-10 px-6 mx-auto">
        <div ref={textRef} className="max-w-4xl 2xl:max-w-5xl">
          <span className="inline-block text-brand font-bold tracking-[0.3em] uppercase text-xs mb-10 philosophy-line">
            {t("landing.philosophy.tagline")}
          </span>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {manifesto.map((line, i) => (
              <div 
                key={i} 
                className={`philosophy-line text-4xl md:text-6xl lg:text-7xl 2xl:text-8xl font-display font-bold leading-tight ${
                  line.accent ? 'text-gradient-brand' : 'text-white'
                }`}
              >
                {line.accent ? (
                  <Typewriter text={line.text} delay={line.delay} />
                ) : (
                  line.text
                )}
              </div>
            ))}
          </div>


          <div className="mt-16 md:mt-20 philosophy-line">
             <p className="text-xl 2xl:text-2xl text-mercury/40 max-w-2xl 2xl:max-w-3xl leading-relaxed">
               {(t("landing.philosophy.subtext") as string).split(" ").map((word: string, i: number) => (
                 <motion.span
                    key={i}
                    initial={{ opacity: 0, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.03 }}
                    className="inline-block mr-1.5"
                 >
                    {word}
                 </motion.span>
               ))}
             </p>
          </div>
        </div>
      </div>
    </section>
  );
}

