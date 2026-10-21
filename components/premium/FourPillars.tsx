"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, FileText, MessageSquareText, Table2,
  HeartPulse, Box, BarChart3, Building2, ChevronRight,
  Check, Zap, ListChecks, Users, ShieldCheck,
} from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";

/* ---------- Visual 1: fragmented tools converging into one system ---------- */
const ConnectVisual = () => {
  const sources = [
    { Icon: Mail, y: 30 },
    { Icon: FileText, y: 80 },
    { Icon: MessageSquareText, y: 130 },
    { Icon: Table2, y: 180 },
  ];

  return (
    <svg viewBox="0 0 300 210" className="w-full h-full overflow-visible" aria-hidden>
      {sources.map(({ y }, i) => {
        const d = `M 72 ${y} C 150 ${y}, 150 105, 206 105`;
        return (
          <g key={i}>
            <motion.path
              d={d}
              fill="none"
              stroke="rgba(229,231,235,0.22)"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease: "easeInOut" }}
            />
            {/* Signal travelling into the hub */}
            <circle r="2.5" fill="#34D399">
              <animateMotion dur="2.6s" begin={`${1.4 + i * 0.45}s`} repeatCount="indefinite" path={d} />
              <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" begin={`${1.4 + i * 0.45}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
      {sources.map(({ Icon, y }, i) => (
        <g key={i}>
          <rect x="22" y={y - 20} width="40" height="40" rx="10" fill="#141415" stroke="rgba(255,255,255,0.1)" />
          <Icon x={32} y={y - 10} width={20} height={20} color="rgba(229,231,235,0.7)" strokeWidth={1.6} />
          <circle cx="70" cy={y} r="4" fill="#34D399" />
        </g>
      ))}
      {/* Hub */}
      <circle cx="248" cy="105" r="52" fill="rgba(16,185,129,0.06)">
        <animate attributeName="r" values="44;54;44" dur="3.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0.3;0.9" dur="3.2s" repeatCount="indefinite" />
      </circle>
      <rect x="206" y="63" width="84" height="84" rx="22" fill="#0f1f19" stroke="rgba(16,185,129,0.45)" />
      <image href="/plannorium-icon.png" x="226" y="83" width="44" height="44" />
    </svg>
  );
};

/* ---------- Visual 2: industries, starting with healthcare ---------- */
const IndustriesVisual = ({ labels, now, next }: { labels: string[]; now: string; next: string }) => {
  const icons = [HeartPulse, Box, BarChart3, Building2];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute w-[78%] h-[80%] rounded-2xl border border-white/5 bg-white/2 -translate-x-6 rtl:translate-x-6" />
      <div className="absolute w-[82%] h-[86%] rounded-2xl border border-white/5 bg-white/3 -translate-x-3 rtl:translate-x-3" />
      <div className="relative w-[88%] rounded-2xl border border-white/10 bg-obsidian-light p-2 space-y-1 shadow-premium">
        {labels.map((label, i) => {
          const Icon = icons[i % icons.length];
          const isActive = i === 0;
          return (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border ${
                isActive ? 'bg-brand/10 border-brand/40' : 'border-transparent'
              }`}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                isActive ? 'bg-brand text-obsidian' : 'bg-white/5 text-mercury/40'
              }`}>
                <Icon size={15} />
              </span>
              <span className={`text-sm font-medium grow truncate ${isActive ? 'text-white' : 'text-mercury/50'}`}>{label}</span>
              <span className={`text-[9px] uppercase tracking-wider font-bold shrink-0 ${isActive ? 'text-brand' : 'text-mercury/30'}`}>
                {isActive ? now : next}
              </span>
              <ChevronRight size={14} className={`shrink-0 rtl:rotate-180 ${isActive ? 'text-brand' : 'text-mercury/20'}`} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Visual 3: one task branching into intelligent actions ---------- */
const IntelligenceVisual = ({ progress, actions }: { progress: string; actions: string[] }) => {
  const icons = [Zap, ListChecks, Users, ShieldCheck];
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setLit((l) => (l + 1) % icons.length), 1600);
    return () => clearInterval(id);
  }, [icons.length]);

  return (
    <div className="w-full flex flex-col items-stretch">
      <div className="relative rounded-2xl border border-white/10 bg-obsidian-light p-4 shadow-premium">
        <div className="flex items-center justify-between gap-3 mb-3">
          <p className="text-sm text-white font-medium leading-snug">{progress}</p>
          <span className="w-6 h-6 rounded-full bg-brand flex items-center justify-center text-obsidian shadow-brand shrink-0">
            <Check size={13} strokeWidth={3} />
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-brand"
            initial={{ width: '10%' }}
            whileInView={{ width: '78%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Connector */}
      <div className="relative h-5 mx-[25%] border-x border-b border-white/10 rounded-b-lg">
        <span className="absolute left-1/2 -top-px -translate-x-1/2 w-px h-full bg-white/10" />
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2">
        {actions.map((action, i) => {
          const Icon = icons[i % icons.length];
          const isLit = i === lit;
          return (
            <div
              key={action}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-colors duration-500 ${
                isLit ? 'border-brand/40 bg-brand/10' : 'border-white/10 bg-obsidian-light'
              }`}
            >
              <Icon size={13} className={`shrink-0 transition-colors duration-500 ${isLit ? 'text-brand' : 'text-mercury/60'}`} />
              <span className={`text-xs truncate transition-colors duration-500 ${isLit ? 'text-white' : 'text-mercury/70'}`}>{action}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Visual 4: calendar with protected focus time ---------- */
const TimeVisual = ({ days, focus }: { days: string[]; focus: string }) => {
  const times = ['08:00', '09:00', '10:00', '11:00'];

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-obsidian-light p-4 shadow-premium">
      <div className="grid grid-cols-5 gap-1 mb-4 ps-11">
        {days.map((day, i) => (
          <span
            key={day}
            className={`text-[10px] text-center py-1 rounded-md truncate ${
              i === 2 ? 'bg-brand text-obsidian font-bold' : 'text-mercury/50'
            }`}
          >
            {day}
          </span>
        ))}
      </div>
      <div className="space-y-2">
        {times.map((time, i) => (
          <div key={time} className="flex items-center gap-3">
            <span className="w-8 text-[10px] text-mercury/40 shrink-0" dir="ltr">{time}</span>
            {i === 1 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-lg bg-brand/10 border border-brand/40"
              >
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse shrink-0" />
                <span className="text-xs text-white truncate">{focus}</span>
              </motion.div>
            ) : (
              <div className={`h-8 rounded-lg bg-white/5 ${i === 3 ? 'w-1/2' : 'flex-1'}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function FourPillars() {
  const { t } = useLanguage();
  const items = (t("story.pillars.items") as { title: string; desc: string }[]) || [];

  const visuals = [
    <ConnectVisual key="connect" />,
    <IndustriesVisual
      key="industries"
      labels={(t("story.pillars.ui.industries") as string[]) || []}
      now={t("story.pillars.ui.now")}
      next={t("story.pillars.ui.next")}
    />,
    <IntelligenceVisual
      key="intelligence"
      progress={t("story.pillars.ui.progress")}
      actions={(t("story.pillars.ui.actions") as string[]) || []}
    />,
    <TimeVisual key="time" days={(t("story.pillars.ui.days") as string[]) || []} focus={t("story.pillars.ui.focus")} />,
  ];

  return (
    <section id="how-it-works" className="relative py-28 md:py-36 bg-obsidian overflow-hidden border-t border-white/5">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60%] h-80 bg-brand/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="container relative z-10 px-6 mx-auto">
        <motion.div
          className="max-w-3xl mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-brand font-bold tracking-[0.3em] uppercase text-xs mb-6">
            {t("story.pillars.tagline")}
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
            {t("story.pillars.title")} <span className="text-gradient-brand">{t("story.pillars.titleAccent")}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative glass-island rounded-[2.5rem] p-7 flex flex-col hover:border-brand/30 transition-colors duration-500"
            >
              <div className="h-56 flex items-center justify-center mb-8">
                {visuals[i]}
              </div>
              <h3 className="text-2xl font-display font-bold text-white leading-snug mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-mercury/60 leading-relaxed">
                {item.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
