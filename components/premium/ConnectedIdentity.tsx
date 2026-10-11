"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";

const nodes: { name: string; logo: string; logoClass?: string; x: number; y: number }[] = [
  { name: 'Curenium', logo: '/curenium-mark.svg', x: 50, y: 10 },
  { name: 'Fabrin', logo: '/fabrin-logo.png', logoClass: 'h-4 w-auto my-1.5 brightness-0 invert', x: 85, y: 50 },
  { name: 'Aenex', logo: '/Aenex--white.png', x: 50, y: 90 },
  { name: 'Plannorium Sign', logo: '/logo.png', x: 15, y: 50 },
];

export default function ConnectedIdentity() {
  const { t } = useLanguage();
  const points = (t("story.connected.points") as string[]) || [];
  const roles = (t("story.connected.nodes") as string[]) || [];

  return (
    <section id="connected" className="relative py-28 md:py-36 bg-obsidian overflow-hidden border-t border-white/5">
      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-brand font-bold tracking-[0.3em] uppercase text-xs mb-6">
              {t("story.connected.tagline")}
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-6">
              {t("story.connected.title")} <br />
              <span className="text-gradient-brand">{t("story.connected.titleAccent")}</span>
            </h2>
            <p className="text-xl text-mercury/60 leading-relaxed mb-10 max-w-xl">
              {t("story.connected.subtitle")}
            </p>

            <ul className="space-y-4 mb-10">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-mercury/80">
                  <span className="w-6 h-6 rounded-full bg-brand/15 border border-brand/30 flex items-center justify-center text-brand shrink-0">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <a
              href="https://id.plannorium.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white font-bold group/btn"
            >
              {t("story.connected.cta")}
              <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform rtl:rotate-180" />
            </a>
          </motion.div>

          {/* Hub diagram */}
          <div className="relative w-full max-w-[520px] aspect-square mx-auto" dir="ltr">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
              <circle cx="50" cy="50" r="28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.3" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.3" />
              {nodes.map((node, i) => (
                <motion.line
                  key={node.name}
                  x1="50" y1="50" x2={node.x} y2={node.y}
                  stroke="rgba(16,185,129,0.45)"
                  strokeWidth="0.35"
                  strokeDasharray="1.2 1.2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.3 + i * 0.15 }}
                />
              ))}
            </svg>

            {/* Center: Plannorium ID */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="absolute inset-0 rounded-[1.75rem] bg-brand/20 blur-2xl animate-pulse" />
              <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-[1.75rem] bg-brand/10 border border-brand/40 flex flex-col items-center justify-center gap-2 shadow-brand">
                <img src="/logo.png" alt="Plannorium ID" className="w-11 h-11 object-contain" />
                <span className="text-xs font-bold text-white">Plannorium ID</span>
              </div>
            </div>

            {/* Product nodes */}
            {nodes.map((node, i) => (
              <motion.div
                key={node.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
              >
                <div className="flex flex-col items-center gap-2 px-3 py-3 md:px-4 rounded-2xl bg-obsidian-light border border-white/10 shadow-premium min-w-[92px]">
                  <img src={node.logo} alt={node.name} className={node.logoClass ?? "w-7 h-7 object-contain"} />
                  <span className="text-[11px] md:text-xs font-bold text-white whitespace-nowrap">{node.name}</span>
                  <span className="text-[10px] text-mercury/50 whitespace-nowrap" dir="auto">{roles[i]}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
