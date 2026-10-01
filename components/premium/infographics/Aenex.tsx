"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Table2, StickyNote, Search, Check, Flag, ChevronRight, Folder } from 'lucide-react';
import { Bar, HighlightGrid, Surface, useProductCopy } from "./shared";

/* 1. Workspace: sidebar of pages with mixed content types */
const WorkspaceVisual = ({ workspace, pages }: { workspace: string; pages: string[] }) => {
  const icons = [FileText, Table2, FileText, StickyNote];
  return (
    <Surface className="w-full max-w-[280px] mx-auto flex overflow-hidden">
      <div className="w-[52%] border-e border-white/5 p-3 space-y-1">
        <p className="flex items-center gap-1.5 text-[10px] font-bold text-white mb-2 truncate">
          <Folder size={11} className="text-brand shrink-0" /> {workspace}
        </p>
        {pages.map((page, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={page} className={`flex items-center gap-1.5 px-2 py-1.5 rounded-md ${i === 1 ? 'bg-brand/10 text-white' : 'text-mercury/60'}`}>
              <Icon size={11} className={i === 1 ? 'text-brand shrink-0' : 'shrink-0'} />
              <span className="text-[10px] truncate">{page}</span>
            </div>
          );
        })}
      </div>
      <div className="grow p-3 space-y-2">
        <Bar w="70%" className="h-2 bg-white/20" />
        <Bar w="100%" /><Bar w="85%" />
        <div className="grid grid-cols-3 gap-1 pt-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className={`h-3 rounded-sm ${i < 3 ? 'bg-white/15' : 'bg-white/5'}`} />
          ))}
        </div>
        <Bar w="60%" />
      </div>
    </Surface>
  );
};

/* 2. Search: query with instant results */
const SearchVisual = ({ query, results }: { query: string; results: string[] }) => (
  <div className="w-full max-w-[270px] mx-auto">
    <Surface className="flex items-center gap-2 px-3 py-2.5 mb-2 border-brand/40">
      <Search size={14} className="text-brand shrink-0" />
      <span className="text-xs text-white truncate">{query}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="w-px h-3.5 bg-brand"
      />
    </Surface>
    <Surface className="p-2 space-y-1">
      {results.map((result, i) => (
        <motion.div
          key={result}
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.4 + i * 0.15 }}
          className={`flex items-center gap-2 px-2.5 py-2 rounded-lg ${i === 0 ? 'bg-white/5' : ''}`}
        >
          <FileText size={12} className="text-mercury/50 shrink-0" />
          <span className="text-[11px] text-mercury/80 grow truncate">{result}</span>
          <ChevronRight size={11} className="text-mercury/30 shrink-0 rtl:rotate-180" />
        </motion.div>
      ))}
    </Surface>
  </div>
);

/* 3. Checklist: a process turned into ticked steps */
const ChecklistVisual = ({ title, tasks }: { title: string; tasks: string[] }) => (
  <Surface className="w-full max-w-[250px] mx-auto p-4">
    <p className="text-xs font-bold text-white mb-1 truncate">{title}</p>
    <div className="h-1 rounded-full bg-white/10 mb-4 overflow-hidden">
      <motion.div
        className="h-full bg-brand"
        initial={{ width: 0 }}
        whileInView={{ width: '66%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />
    </div>
    <div className="space-y-2.5">
      {tasks.map((task, i) => {
        const done = i < 2;
        return (
          <motion.div
            key={task}
            initial={{ opacity: 0.4 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.25 }}
            className="flex items-center gap-2.5"
          >
            <span className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 ${done ? 'bg-brand' : 'border border-white/20'}`}>
              {done && <Check size={10} strokeWidth={4} className="text-obsidian" />}
            </span>
            <span className={`text-[11px] truncate ${done ? 'text-mercury/50 line-through' : 'text-white'}`}>{task}</span>
          </motion.div>
        );
      })}
    </div>
  </Surface>
);

/* 4. Onboarding: a "start here" page for new hires */
const OnboardingVisual = ({ title, steps }: { title: string; steps: string[] }) => (
  <Surface className="w-full max-w-[260px] mx-auto p-4">
    <div className="flex items-center gap-2 mb-4">
      <span className="w-7 h-7 rounded-lg bg-brand/15 flex items-center justify-center shrink-0">
        <Flag size={13} className="text-brand" />
      </span>
      <span className="text-xs font-bold text-white truncate">{title}</span>
    </div>
    <div className="space-y-2">
      {steps.map((step, i) => (
        <div
          key={step}
          className={`flex items-center gap-2.5 rounded-xl px-3 py-2 ${i === 0 ? 'bg-brand/10 border border-brand/30' : 'border border-white/5'}`}
        >
          <span className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
            i === 0 ? 'bg-brand text-obsidian' : 'bg-white/5 text-mercury/50'
          }`}>
            {i + 1}
          </span>
          <span className={`text-[11px] truncate ${i === 0 ? 'text-white' : 'text-mercury/60'}`}>{step}</span>
        </div>
      ))}
    </div>
  </Surface>
);

export default function AenexInfographic() {
  const { items, str, list } = useProductCopy('aenex');

  const visuals = [
    <WorkspaceVisual key="workspace" workspace={str('workspace')} pages={list('pages')} />,
    <SearchVisual key="search" query={str('search')} results={list('results')} />,
    <ChecklistVisual key="checklist" title={str('checklist')} tasks={list('tasks')} />,
    <OnboardingVisual key="onboarding" title={str('startHere')} steps={list('welcome')} />,
  ];

  return <HighlightGrid items={items} visuals={visuals} />;
}
