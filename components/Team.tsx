"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/contexts/LanguageContext";
import { Linkedin, Twitter, Instagram } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type TeamMember = {
  name: string;
  role: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
};

const leadershipImages = [
  "/team-mustapha.png",
  "/team-gavin.png",
];

const qaImages = ["/Ahmed-guettaf-upscaled.png", "/lesedi.jpg"];

export default function Team() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const leadership = (t("team.leadership") as TeamMember[]) || [];
  const qaTeam = (t("team.qa") as TeamMember[]) || [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (shouldReduceMotion) {
        gsap.set(".member-card", { y: 0, opacity: 1 });
        return;
      }

      gsap.from(".member-card", {
        y: 48,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center+=200",
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="team"
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center bg-obsidian relative overflow-hidden pt-14 md:pt-20 pb-32 md:pb-48"
    >
      {/* Advanced Atmospheric Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.03)_0%,transparent_70%)]" />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1],
                }
          }
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-brand/10 blur-[150px] rounded-full will-change-transform"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["-10%", "10%", "-10%"],
                  y: ["-10%", "10%", "-10%"],
                }
          }
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.05),transparent_50%)] blur-[120px] will-change-transform"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 w-full">
        {/* Header Section */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-14 md:mb-16">
          <motion.div
            className="lg:col-span-7"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.08]">
              {t("team.headline")} <br />
              <span className="text-gradient-brand">
                {t("team.titleAccent")}
              </span>
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-5 lg:pt-3"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-lg md:text-xl text-mercury/60 max-w-lg leading-relaxed font-normal">
              {t("team.supporting")}
            </p>
          </motion.div>
        </div>

        {/* Leadership Section */}
        <div className="mb-20">
          <div className="flex items-center justify-center gap-4 mb-8 md:mb-10">
            <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-white/15" />
            <h3 className="text-white/50 font-bold uppercase tracking-[0.25em] text-xs text-center">
              {t("team.leadershipHeading") || "Leadership"}
            </h3>
            <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-white/15" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {leadership.map((member, index) => (
              <article
                key={member.name}
                className="member-card group relative min-w-0 will-change-transform"
              >
                <div className="team-portrait relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.32)] transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_90px_rgba(0,0,0,0.45)] motion-reduce:transform-none motion-reduce:transition-none">
                  <div className="absolute inset-0 bg-zinc-950">
                    <Image
                      src={leadershipImages[index]}
                      alt={member.name}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/20 to-transparent opacity-95" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                    <div className="mb-2">
                      <h4 className="text-2xl lg:text-3xl font-display font-bold leading-tight tracking-tight text-white">
                        {member.name}
                      </h4>
                    </div>
                    <div>
                      <p className="text-xs lg:text-sm font-bold uppercase leading-relaxed tracking-[0.12em] text-brand/90">
                        {member.role}
                      </p>
                    </div>

                    <div className="flex gap-3 mt-5">
                      {member.social?.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn`}
                          className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 hover:bg-brand hover:border-brand hover:text-obsidian active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian transition-[transform,background-color,border-color,color] duration-160 ease-out motion-reduce:transition-none"
                        >
                          <Linkedin size={20} />
                        </a>
                      )}
                      {member.social?.twitter && (
                        <a
                          href={member.social.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on X`}
                          className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 hover:bg-brand hover:border-brand hover:text-obsidian active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian transition-[transform,background-color,border-color,color] duration-160 ease-out motion-reduce:transition-none"
                        >
                          <Twitter size={20} />
                        </a>
                      )}
                      {member.social?.instagram && (
                        <a
                          href={member.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on Instagram`}
                          className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 hover:bg-brand hover:border-brand hover:text-obsidian active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian transition-[transform,background-color,border-color,color] duration-160 ease-out motion-reduce:transition-none"
                        >
                          <Instagram size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Quality Assurance Section */}
        {qaTeam.length > 0 && (
          <div className="mt-16 md:mt-24">
            <div className="flex items-center justify-center gap-4 mb-8 md:mb-10">
              <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-white/15" />
              <h3 className="text-white/50 font-bold uppercase tracking-[0.25em] text-xs text-center">
                {t("team.qaHeading") || "Quality Assurance"}
              </h3>
              <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-white/15" />
            </div>

            {/* Each QA card is 90% of a leadership card's width (leadership: 3 columns, same gaps) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mx-auto w-[90%] md:w-[calc((100%_-_3rem)/3*1.8_+_1.5rem)] lg:w-[calc((100%_-_4rem)/3*1.8_+_2rem)]">
              {qaTeam.map((member, index) => (
                <article
                  key={member.name}
                  className="member-card group relative min-w-0 will-change-transform"
                >
                  <div className="team-portrait relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.32)] transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_90px_rgba(0,0,0,0.45)] motion-reduce:transform-none motion-reduce:transition-none">
                    <div className="absolute inset-0 bg-zinc-950">
                      <Image
                        src={qaImages[index] || "/placeholder.png"}
                        alt={member.name}
                        fill
                        sizes="(min-width: 768px) 30vw, 90vw"
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none ${
                          index === 0 ? "object-top" : "object-center"
                        }`}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/20 to-transparent opacity-95" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                      <div className="mb-2">
                        <h4 className="text-2xl lg:text-3xl font-display font-bold leading-tight tracking-tight text-white">
                          {member.name}
                        </h4>
                      </div>
                      <div>
                        <p className="text-xs lg:text-sm font-bold uppercase leading-relaxed tracking-[0.12em] text-brand/90">
                          {member.role}
                        </p>
                      </div>

                      {member.social && (
                        <div className="flex gap-3 mt-5">
                          {member.social.linkedin && (
                            <a
                              href={member.social.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member.name} on LinkedIn`}
                              className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 hover:bg-brand hover:border-brand hover:text-obsidian active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian transition-[transform,background-color,border-color,color] duration-160 ease-out motion-reduce:transition-none"
                            >
                              <Linkedin size={20} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
