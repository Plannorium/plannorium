"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Check, FlaskConical, Pill, Receipt, ChevronRight, CalendarDays, UserRound, Plus, PenLine } from 'lucide-react';
import { Avatar, Bar, HighlightGrid, useProductCopy } from "./shared";

/* 1. Team in sync: stacked message cards */
const SyncVisual = ({ messages }: { messages: string[] }) => {
  const people = [
    { initials: 'AO', tone: 'bg-brand/20 text-brand-light' },
    { initials: 'KM', tone: 'bg-white/10 text-mercury' },
    { initials: 'FB', tone: 'bg-brand-dark/40 text-white' },
  ];
  return (
    <div className="relative w-full max-w-[260px] mx-auto h-full">
      {people.map((p, i) => (
        <motion.div
          key={p.initials}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 + i * 0.15 }}
          className={`absolute flex items-center gap-3 p-3 rounded-2xl border shadow-premium ${
            i === 0 ? 'bg-obsidian-light border-white/15 z-30' : i === 1 ? 'bg-obsidian-light/90 border-white/10 z-20' : 'bg-obsidian-light/80 border-white/5 z-10'
          }`}
          style={{ top: `${8 + i * 30}%`, insetInlineStart: `${i * 8}%`, width: '86%' }}
        >
          <Avatar initials={p.initials} tone={p.tone} />
          <div className="min-w-0 grow">
            <p className="text-[11px] text-mercury/80 truncate">{messages[i]}</p>
            <Bar w="55%" className="mt-1.5" />
          </div>
          {i === 0 && (
            <div className="flex flex-col items-end gap-1 shrink-0">
              <span className="text-[9px] text-mercury/40" dir="ltr">10:24</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            </div>
          )}
        </motion.div>
      ))}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.8 }}
        className="absolute z-40 w-7 h-7 rounded-full bg-brand text-obsidian text-xs font-bold flex items-center justify-center shadow-brand"
        style={{ top: '62%', insetInlineEnd: '0%' }}
      >
        3
      </motion.span>
    </div>
  );
};

/* 2. Documentation: patient record with tabs and a note being written */
const NotesVisual = ({ tabs, status, patient }: { tabs: string[]; status: string; patient: string }) => (
  <div className="w-full max-w-[270px] mx-auto rounded-2xl border border-white/10 bg-obsidian-light p-4 shadow-premium">
    <div className="flex items-center gap-3 mb-4">
      <Avatar initials="AY" tone="bg-white/10 text-mercury" />
      <div className="min-w-0">
        <p className="text-xs font-bold text-white truncate">{patient}</p>
        <Bar w="70px" className="mt-1.5" />
      </div>
    </div>
    <div className="flex gap-1 mb-3 overflow-hidden">
      {tabs.map((tab, i) => (
        <span
          key={tab}
          className={`text-[9px] px-2 py-1 rounded-md whitespace-nowrap ${i === 0 ? 'bg-brand/15 text-brand-light font-bold' : 'text-mercury/50'}`}
        >
          {tab}
        </span>
      ))}
    </div>
    <div className="rounded-xl border border-brand/20 bg-brand/5 p-3">
      <div className="flex items-center gap-2 mb-2.5">
        <PenLine size={12} className="text-brand shrink-0" />
        <span className="text-[10px] text-brand-light truncate">{status}</span>
        <Check size={12} className="text-brand ms-auto shrink-0" strokeWidth={3} />
      </div>
      <div className="space-y-1.5">
        {['100%', '85%', '60%'].map((w, i) => (
          <motion.span
            key={i}
            className="block h-1.5 rounded-full bg-white/15"
            initial={{ width: 0 }}
            whileInView={{ width: w }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.35, ease: 'easeOut' }}
          />
        ))}
      </div>
    </div>
  </div>
);

/* 3. Operations: bed status and connected departments */
const OpsVisual = ({ bed, available, depts }: { bed: string; available: string; depts: string[] }) => {
  const icons = [FlaskConical, Pill, Receipt];
  return (
    <div className="w-full max-w-[280px] mx-auto flex items-center gap-3">
      {/* Simple bed illustration */}
      <svg viewBox="0 0 120 90" className="w-[42%] shrink-0" aria-hidden>
        <rect x="8" y="22" width="10" height="50" rx="4" fill="#1f1f21" stroke="rgba(255,255,255,0.12)" />
        <rect x="14" y="44" width="96" height="16" rx="5" fill="#1f1f21" stroke="rgba(255,255,255,0.12)" />
        <rect x="40" y="36" width="70" height="12" rx="5" fill="#059669" />
        <rect x="20" y="34" width="22" height="12" rx="5" fill="#34D399" />
        <rect x="102" y="38" width="8" height="30" rx="3" fill="#1f1f21" stroke="rgba(255,255,255,0.12)" />
        <circle cx="26" cy="76" r="6" fill="#141415" stroke="rgba(255,255,255,0.2)" />
        <circle cx="96" cy="76" r="6" fill="#141415" stroke="rgba(255,255,255,0.2)" />
      </svg>
      <div className="grow min-w-0 space-y-2">
        <div className="rounded-xl border border-white/10 bg-obsidian-light px-3 py-2.5">
          <p className="text-[11px] text-mercury/70">{bed}</p>
          <p className="flex items-center gap-1.5 text-xs font-bold text-brand-light">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            {available}
          </p>
        </div>
        {depts.map((dept, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={dept}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.12 }}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-obsidian-light px-3 py-2"
            >
              <Icon size={13} className="text-brand shrink-0" />
              <span className="text-[11px] text-mercury/80 grow truncate">{dept}</span>
              <ChevronRight size={12} className="text-mercury/40 shrink-0 rtl:rotate-180" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

/* 4. Patient access: phone booking flow */
const BookingVisual = ({ str }: { str: (key: string) => string }) => (
  <div className="relative w-full max-w-[260px] mx-auto h-full flex justify-center">
    <div className="relative w-[150px] h-full rounded-t-[1.75rem] border-[5px] border-b-0 border-[#26262a] bg-obsidian-light px-3 pt-6 overflow-hidden">
      <span className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-full bg-[#26262a]" />
      <div className="w-8 h-8 mx-auto rounded-lg bg-brand flex items-center justify-center mb-2">
        <Plus size={18} className="text-obsidian" strokeWidth={3} />
      </div>
      <p className="text-[10px] font-bold text-white text-center mb-3">{str('book')}</p>
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1.5">
          <CalendarDays size={10} className="text-mercury/50 shrink-0" />
          <span className="text-[8px] text-mercury/60 truncate">{str('chooseDate')}</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1.5">
          <UserRound size={10} className="text-mercury/50 shrink-0" />
          <span className="text-[8px] text-mercury/60 truncate">{str('chooseDoctor')}</span>
        </div>
      </div>
      <div className="rounded-md bg-white text-obsidian text-[9px] font-bold text-center py-1.5">{str('bookNow')}</div>
    </div>

    {/* Confirmation tile */}
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="absolute bottom-3 end-0 w-[92px] rounded-xl border border-brand/30 bg-[#0f1f19] p-2 shadow-premium"
    >
      <div className="grid grid-cols-4 gap-1 mb-1.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={`h-2.5 rounded-sm ${i === 5 ? 'bg-brand' : 'bg-brand/15'}`} />
        ))}
      </div>
      <p className="flex items-center gap-1 text-[9px] font-bold text-brand-light">
        <Check size={10} strokeWidth={3} /> {str('confirmed')}
      </p>
    </motion.div>
  </div>
);

export default function CureniumInfographic() {
  const { items, str, list } = useProductCopy('curenium');

  const visuals = [
    <SyncVisual key="sync" messages={list('messages')} />,
    <NotesVisual key="notes" tabs={list('noteTabs')} status={str('noteStatus')} patient={str('patient')} />,
    <OpsVisual key="ops" bed={str('bed')} available={str('available')} depts={list('depts')} />,
    <BookingVisual key="booking" str={str} />,
  ];

  return <HighlightGrid items={items} visuals={visuals} />;
}
