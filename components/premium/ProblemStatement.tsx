"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Sheet, MessagesSquare, FileText, Server, FolderOpen } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";

const toolIcons = [Mail, Sheet, MessagesSquare, FileText, Server, FolderOpen];

// Scattered positions for the "tool sprawl" cluster (percent of container)
const scatter = [
  { top: '6%', left: '8%', rotate: -6 },
  { top: '14%', left: '56%', rotate: 5 },
  { top: '40%', left: '28%', rotate: -3 },
  { top: '46%', left: '68%', rotate: 8 },
  { top: '72%', left: '4%', rotate: 4 },
  { top: '76%', left: '50%', rotate: -7 },
];

export default function ProblemStatement() {
  const { t, language } = useLanguage();
  const symptoms = (t("story.problem.symptoms") as string[]) || [];
  const tools = (t("story.problem.tools") as string[]) || [];

  return (
    <section id="problem" className="relative py-28 md:py-36 bg-obsidian overflow-hidden">
      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-brand font-bold tracking-[0.3em] uppercase text-xs mb-8">
              {t("story.problem.tagline")}
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-8">
              {t("story.problem.title")} <br />
              <span className="text-gradient-brand">{t("story.problem.titleAccent")}</span>
            </h2>
            <p className="text-lg md:text-xl text-mercury/60 leading-relaxed max-w-xl mb-10">
              {t("story.problem.body")}
            </p>

            <ul className="flex flex-wrap gap-3">
              {symptoms.map((symptom, i) => (
                <motion.li
                  key={symptom}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-mercury/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-mercury/40" />
                  {symptom}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Tool sprawl cluster */}
          <div className="relative h-[360px] md:h-[420px] glass-island rounded-[2.5rem] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_70%)]" />
            {tools.map((tool, i) => {
              const Icon = toolIcons[i % toolIcons.length];
              const pos = scatter[i % scatter.length];
              return (
                <motion.div
                  key={tool}
                  className="absolute"
                  style={{ top: pos.top, insetInlineStart: pos.left }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
                    style={{ rotate: language === "ar" ? -pos.rotate : pos.rotate }}
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-obsidian-light border border-white/10 shadow-premium whitespace-nowrap"
                  >
                    <Icon size={18} className="text-mercury/50" />
                    <span className="text-sm font-medium text-mercury/70">{tool}</span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
