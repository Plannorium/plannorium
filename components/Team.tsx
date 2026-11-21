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
  image?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
};

const leadershipImages = [
  "/team-mustapha.png",
  "/asif.png",
  "/usman.png",
];

const qaImages = ["/Ahmed-guettaf-upscaled.png", "/gavin-duffy.png"];
const supportImages = ["/gavin-duffy.png"];

export default function Team() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const leadership = (t("team.leadership") as TeamMember[]) || [];
  const qaTeam = (t("team.qa") as TeamMember[]) || [];
  const supportTeam = (t("team.support") as TeamMember[]) || [];

  // QA and Support share one gallery row; each member keeps its team label and photo.
  const crewGroups = [
    {
      label: (t("team.qaHeading") as string) || "Quality Assurance",
      members: qaTeam.map((m, i) => ({
        ...m,
        image: qaImages[i] || "/placeholder.png",
        imagePosition: i === 0 ? "object-top" : "object-center",
      })),
    },
    {
      label: (t("team.supportHeading") as string) || "Support Engineering",
      members: supportTeam.map((m, i) => ({
        ...m,
        image: supportImages[i] || "/placeholder.png",
        imagePosition: "object-center",
      })),
    },
  ].filter((group) => group.members.length > 0);
  const crew = crewGroups.flatMap((group) =>
    group.members.map((member) => ({ ...member, team: group.label }))
  );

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

        {/* Quality Assurance + Support: one gallery row, same card size for every member.
            Phones and tablets swipe (snap per card); large screens show one aligned row
            with each team's label above its own columns. */}
        {crewGroups.length > 0 && (
          <div className="mt-16 md:mt-24">
            <div className="flex items-center justify-center gap-4 mb-8 md:mb-10 lg:hidden">
              <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-white/15" />
              <h3 className="text-white/50 font-bold uppercase tracking-[0.25em] text-xs text-center">
                {t("team.crewHeading")}
              </h3>
              <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-white/15" />
            </div>

            <div
              className="hidden lg:grid gap-8 mb-8"
              style={{ gridTemplateColumns: `repeat(${crew.length}, minmax(0, 1fr))` }}
            >
              {crewGroups.map((group) => (
                <div
                  key={group.label}
                  className="flex items-center gap-4"
                  style={{ gridColumn: `span ${group.members.length}` }}
                >
                  <h3 className="shrink-0 text-white/50 font-bold uppercase tracking-[0.25em] text-xs">
                    {group.label}
                  </h3>
                  <div className="h-px grow bg-gradient-to-r from-white/15 to-transparent rtl:bg-gradient-to-l" />
                </div>
              ))}
            </div>

            <div
              className="-mx-6 flex snap-x snap-mandatory touch-pan-x gap-4 overflow-x-auto overscroll-x-contain px-6 pb-3 scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6 lg:mx-0 lg:grid lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0"
              style={{ gridTemplateColumns: `repeat(${crew.length}, minmax(0, 1fr))` }}
            >
              {crew.map((member, index) => (
                <article
                  key={member.name}
                  aria-label={`${member.name}, ${member.role}`}
                  className="member-card group relative w-[80%] min-w-0 shrink-0 snap-start will-change-transform sm:w-[60%] md:w-[44%] lg:w-auto"
                >
                  <div className="team-portrait relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.32)] transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_90px_rgba(0,0,0,0.45)] motion-reduce:transform-none motion-reduce:transition-none">
                    <div className="absolute inset-0 bg-zinc-950">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 44vw, 80vw"
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none ${member.imagePosition}`}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/20 to-transparent opacity-95" />
                    </div>

                    {/* Team tag: the gallery has no column labels below large screens */}
                    <span className="absolute top-5 start-5 rounded-full border border-white/15 bg-obsidian/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur-md lg:hidden">
                      {member.team}
                    </span>
                    <span className="absolute top-5 end-5 rounded-full bg-obsidian/60 px-2.5 py-1 text-[10px] font-bold tabular-nums text-white/60 backdrop-blur-md lg:hidden" dir="ltr">
                      {index + 1} / {crew.length}
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                      <h4 className="mb-2 text-2xl lg:text-3xl font-display font-bold leading-tight tracking-tight text-white">
                        {member.name}
                      </h4>
                      <p className="text-xs lg:text-sm font-bold uppercase leading-relaxed tracking-[0.12em] text-brand/90">
                        {member.role}
                      </p>

                      {/* Always reserve the social row so every name and role sit at the same height */}
                      <div className="flex gap-3 mt-5 h-11">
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
                      </div>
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
