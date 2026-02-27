"use client";

import React, { useEffect, useRef } from 'react';
import { motion } from "framer-motion";
import { gsap } from 'gsap';
import { useLanguage } from "@/contexts/LanguageContext";
import { Linkedin, Twitter, ExternalLink, Instagram, Facebook } from "lucide-react";


export default function Team() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeMember, setActiveMember] = React.useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Card Entrance
      gsap.from(".member-card", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center+=200",
        }
      });

      // Individual Card Animation
      const cards = gsap.utils.toArray(".member-card");
      cards.forEach((card: any) => {
        const nameAndRole = card.querySelectorAll(".member-name, .member-role");
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        });

        tl.fromTo(nameAndRole, 
          { y: "120%", opacity: 0 },
          { 
            y: "0%", 
            opacity: 1, 
            duration: 0.8, 
            stagger: 0.1, 
            ease: "power3.out",
            delay: 0.3
          }
        )
        .to(nameAndRole, {
          y: "120%",
          opacity: 0,
          stagger: 0.05,
          duration: 0.6,
          ease: "power3.in",
          delay: 2, // Visible for 2s
          onComplete: () => {
            gsap.set(nameAndRole, { clearProps: "all" });
          }
        });
      });



    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="team"
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center bg-obsidian relative overflow-hidden py-32 md:py-48"
    >

      {/* Advanced Atmospheric Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.03)_0%,transparent_70%)]" />
        
        <motion.div
           animate={{ 
             scale: [1, 1.2, 1],
             opacity: [0.1, 0.2, 0.1],
           }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-brand/10 blur-[150px] rounded-full will-change-transform"
        />
        
        <motion.div
           animate={{ 
             x: ["-10%", "10%", "-10%"],
             y: ["-10%", "10%", "-10%"],
           }}
           transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.05),transparent_50%)] blur-[120px] will-change-transform"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 w-full">
        {/* Header Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-brand font-bold tracking-[0.3em] uppercase text-xs mb-6 block">
              {t("team.tagline")}
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              {t("team.headline")} <br />
              <span className="text-gradient-brand">{t("team.titleAccent")}</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:pb-4"
          >
            <p className="text-xl text-mercury/40 max-w-lg leading-relaxed">
              {t("team.supporting")}
            </p>
          </motion.div>
        </div>


        {/* Leadership Section */}
        <div className="mb-24">
           <h3 className="text-white/20 font-bold uppercase tracking-[0.4em] text-xs mb-12 text-center">Trustees & Founders</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
             {(t("team.leadership") as any[] || []).map((member, index) => (
               <div 
                 key={member.name}
                 onClick={() => setActiveMember(activeMember === member.name ? null : member.name)}
                 className={`member-card group relative will-change-transform cursor-pointer ${activeMember === member.name ? 'is-active' : ''}`}
               >
                 <div className="relative aspect-5/6 overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-white/5 transition-all duration-700 group-hover:border-brand/50 group-[.is-active]:border-brand/50 group-hover:shadow-[0_40px_100px_rgba(0,0,0,0.8)] group-[.is-active]:shadow-[0_40px_100px_rgba(0,0,0,0.8)] transform-gpu">
                <div className="absolute inset-0 bg-zinc-950">
                  <motion.img
                    src={["/planner.jpeg", "/Mulouk.png"][index]}
                    alt={member.name}
                    className={`
                      w-full h-full object-cover grayscale transition-all duration-1000 
                      group-hover:grayscale-0 group-[.is-active]:grayscale-0 
                      group-hover:scale-110 group-[.is-active]:scale-110
                      ${index === 1 ? 'object-top' : ''}
                      will-change-transform
                    `}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/20 to-transparent opacity-80 group-hover:opacity-40 group-[.is-active]:opacity-40 transition-opacity duration-700" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-8 group-hover:translate-y-0 group-[.is-active]:translate-y-0 transition-transform duration-700 pointer-events-none transform-gpu">
                  <div className="overflow-hidden mb-2">
                     <h3 className="member-name text-3xl md:text-5xl font-display font-bold text-white translate-y-[120%] opacity-0 group-hover:translate-y-0 group-[.is-active]:translate-y-0 group-hover:opacity-100 group-[.is-active]:opacity-100 transition-all duration-500 delay-100 will-change-transform">
                        {member.name}
                     </h3>
                  </div>
                  <div className="overflow-hidden">
                     <p className="member-role text-brand font-bold text-base uppercase tracking-widest translate-y-[120%] opacity-0 group-hover:translate-y-0 group-[.is-active]:translate-y-0 group-hover:opacity-100 group-[.is-active]:opacity-100 transition-all duration-500 delay-200 will-change-transform">
                        {member.role}
                     </p>
                  </div>

                  <div className="flex gap-4 mt-8 opacity-0 group-hover:opacity-100 group-[.is-active]:opacity-100 transition-opacity duration-500 delay-300 pointer-events-auto">
                     {member.social?.linkedin && (
                       <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-brand hover:text-obsidian transition-all">
                          <Linkedin size={20} />
                       </a>
                     )}
                     {member.social?.twitter && (
                       <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-brand hover:text-obsidian transition-all">
                          <Twitter size={20} />
                       </a>
                     )}
                     {member.social?.instagram && (
                        <a href={member.social.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-brand hover:text-obsidian transition-all">
                           <Instagram size={20} />
                        </a>
                     )}
                  </div>
                </div>
              </div>
            </div>
          ))}
           </div>
        </div>

        {/* Core Team Section */}
        <div className="pt-20 border-t border-white/5">
           <h3 className="text-white/20 font-bold uppercase tracking-[0.4em] text-xs mb-12 text-center">Core Protocol Team</h3>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {(t("team.core") as any[] || []).map((member, index) => (
                <div 
                  key={member.name}
                  onClick={() => setActiveMember(activeMember === member.name ? null : member.name)}
                  className={`member-card group relative cursor-pointer ${activeMember === member.name ? 'is-active' : ''}`}
                >
                  <div className="relative aspect-square overflow-hidden rounded-4xl bg-zinc-900 border border-white/5 transition-all duration-500 group-hover:border-brand/30 group-[.is-active]:border-brand/30">
                     <div className="absolute inset-0 bg-zinc-950">
                        <img 
                          src={["/Ahmad.jpeg"][index]} 
                          alt={member.name}
                          className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-[.is-active]:grayscale-0 group-hover:scale-105 group-[.is-active]:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent opacity-60" />
                     </div>
                     
                     <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 group-[.is-active]:translate-y-0 transition-transform">
                        <h4 className="text-white font-bold text-lg mb-1">{member.name}</h4>
                        <p className="text-brand/60 text-[10px] font-bold uppercase tracking-widest">{member.role}</p>
                        
                        <div className="flex gap-3 mt-4 opacity-0 group-hover:opacity-100 group-[.is-active]:opacity-100 transition-opacity">
                           {member.social?.linkedin && (
                             <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand transition-colors">
                                <Linkedin size={14} />
                             </a>
                           )}
                        </div>
                     </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
}


