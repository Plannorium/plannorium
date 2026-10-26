"use client";

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { Mail, FileText, MessageSquareText, Table2, FileSignature, Fingerprint, BookOpen, ChevronRight, Check, ListChecks, Users, ShieldCheck } from 'lucide-react';
import HealthcareIcon from '@/components/brand/HealthcareIcon';
import { useLanguage } from '@/contexts/LanguageContext';

function ConnectVisual() {
  const { t, language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const labels = t('story.pillars.ui.sources') as string[];
  const icons = [Mail, FileText, MessageSquareText, Table2];
  return <div className="pillar-connect">
    <svg viewBox="0 0 300 210" preserveAspectRatio="none" className="pillar-connect-lines" aria-hidden="true">
      <g transform={language === 'ar' ? 'translate(300 0) scale(-1 1)' : undefined}>
        {labels.map((label, i) => <motion.path key={`${label}-${selected === i}`} initial={reducedMotion || selected !== i ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .5 }} d={`M130 ${25 + i * 53} C185 ${25 + i * 53},185 105,300 105`} fill="none" stroke={selected === i ? '#10B981' : '#ffffff20'} strokeWidth={selected === i ? 2 : 1} className="pillar-line" />)}
      </g>
    </svg>
    <div className="pillar-connect-sources">
      {labels.map((label, i) => { const Icon = icons[i]; return <button key={label} type="button" aria-pressed={selected === i} className="pillar-option" onClick={() => setSelected(i)}><Icon size={16} /><span>{label}</span></button>; })}
    </div>
    <div className="pillar-connect-hub"><Image src="/plannorium-mark.svg" alt="" aria-hidden="true" width={30} height={43} /></div>
    <p className="pillar-connect-caption" aria-live="polite">{labels[selected]}<span aria-hidden="true"> · </span>{t('story.pillars.ui.connected')}</p>
  </div>;
}

type Workflow = { name: string; detail: string };
function WorkflowsVisual() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const workflows = t('story.pillars.ui.workflows') as Workflow[];
  const icons = [HealthcareIcon, FileSignature, Fingerprint, BookOpen];
  return <div className="pillar-workflows">
    <div className="space-y-1">
      {workflows.map((item, i) => { const Icon = icons[i]; return <button type="button" key={item.name} className="pillar-option w-full" aria-pressed={selected === i} onClick={() => setSelected(i)}>
        <span className="pillar-option-icon"><Icon size={17} /></span><span className="grow text-start">{item.name}</span><ChevronRight size={15} className="shrink-0 rtl:rotate-180" />
      </button>; })}
    </div>
    <p className="pillar-workflow-detail" aria-live="polite">{workflows[selected].detail}</p>
  </div>;
}

function IntelligenceVisual() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const actions = t('story.pillars.ui.actions') as string[];
  const states = t('story.pillars.ui.actionStates') as string[];
  const icons = [Mail, ListChecks, Users, ShieldCheck];
  return <div className="w-full">
    <div className="pillar-action-result">
      <span className="pillar-action-check"><Check size={16} /></span>
      <p className="text-sm text-white leading-relaxed" aria-live="polite">{states[selected]}</p>
      <div className="pillar-action-track" aria-hidden="true">{actions.map((action, i) => <span key={action} className={i <= selected ? 'is-complete' : ''} />)}</div>
    </div>
    <div className="grid grid-cols-2 gap-2 mt-4">
      {actions.map((action, i) => { const Icon = icons[i]; return <button type="button" key={action} className="pillar-option" aria-pressed={selected === i} onClick={() => setSelected(i)}><Icon size={15} /><span>{action}</span></button>; })}
    </div>
  </div>;
}

function TimeVisual() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(2);
  const days = t('story.pillars.ui.days') as string[];
  const times = ['08:00', '09:00', '10:00', '11:00'];
  return <div className="pillar-calendar">
    <div className="grid grid-cols-5 gap-1 mb-4">
      {days.map((day, i) => <button type="button" key={day} aria-pressed={selected === i} className="pillar-day" onClick={() => setSelected(i)}>{day}</button>)}
    </div>
    <div className="space-y-2">
      {times.map((time, i) => <div key={time} className="flex items-center gap-3">
        <span className="w-8 text-[10px] text-mercury/60 shrink-0" dir="ltr">{time}</span>
        {i === 1 ? <div className="pillar-focus-block" aria-live="polite"><span className="pillar-focus-marker" /><span>{days[selected]} · {t('story.pillars.ui.focus')}</span></div> : <div className={`h-8 rounded-md bg-white/5 ${i === 3 ? 'w-1/2' : 'flex-1'}`} />}
      </div>)}
    </div>
  </div>;
}

export default function FourPillars() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const items = t('story.pillars.items') as { title: string; desc: string }[];
  const steps = t('story.pillars.ui.steps') as string[];
  const visuals = [<ConnectVisual key="connect" />, <WorkflowsVisual key="workflows" />, <IntelligenceVisual key="intelligence" />, <TimeVisual key="time" />];
  return <section id="how-it-works" className="relative py-24 md:py-32 bg-obsidian overflow-hidden border-t border-white/10">
    <div className="container relative z-10 px-6 mx-auto">
      <div className="max-w-3xl mb-12 md:mb-16">
        <span className="brand-eyebrow inline-block mb-6">{t('story.pillars.tagline')}</span>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">{t('story.pillars.title')} <span className="text-brand">{t('story.pillars.titleAccent')}</span></h2>
        <p className="mt-6 text-sm text-mercury/70 leading-relaxed">{t('story.pillars.ui.explore')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-6">
        {items.map((item, i) => <motion.article key={item.title} initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45, delay: i * .06 }} className="pillar-card">
          <div className="pillar-card-step"><span dir="ltr">0{i + 1}</span><span>{steps[i]}</span><span className="pillar-step-bars" aria-hidden="true"><i /><i /><i /></span></div>
          <div className="pillar-visual">{visuals[i]}</div>
          <h3 className="text-xl lg:text-2xl font-display font-semibold text-white leading-snug mb-3">{item.title}</h3>
          <p className="text-sm text-mercury/70 leading-relaxed">{item.desc}</p>
        </motion.article>)}
      </div>
    </div>
  </section>;
}
