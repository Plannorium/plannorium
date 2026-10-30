"use client";

import type { ProductKey } from './products';
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from "@/contexts/LanguageContext";

export type ProductUi = Record<string, string | string[] | undefined>;

/** Reads a product's four card titles and its mock-UI strings from translations. */
export function useProductCopy(product: ProductKey) {
  const { t } = useLanguage();
  const items = (t(`story.products.${product}.items`) as string[]) || [];
  const ui = (t(`story.products.${product}.ui`) as ProductUi) || {};
  const str = (key: string) => String(ui[key] ?? '');
  const list = (key: string) => (Array.isArray(ui[key]) ? (ui[key] as string[]) : []);
  return { items, str, list };
}

export const Avatar = ({ initials, tone = 'bg-white/10 text-mercury' }: { initials: string; tone?: string }) => (
  <span className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${tone}`}>
    {initials}
  </span>
);

export const Bar = ({ w, className = "" }: { w: string; className?: string }) => (
  <span className={`block h-1.5 rounded-full bg-white/10 ${className}`} style={{ width: w }} />
);

/** The raised mock-UI panel used inside every infographic card. */
export const Surface = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-white/10 bg-obsidian-light shadow-premium ${className}`}>
    {children}
  </div>
);

/** Four titled cards, each with a visual on top, matching the brand infographic layout. */
export function HighlightGrid({ items, visuals }: { items: string[]; visuals: React.ReactNode[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4">
      {items.map((title, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.08 }}
          className="rounded-[2rem] border border-white/5 bg-white/2 p-5 md:p-6 flex flex-col"
        >
          <div className="h-52 mb-6 flex items-center">{visuals[i]}</div>
          <h5 className="text-xl font-display font-bold text-white leading-snug">{title}</h5>
        </motion.div>
      ))}
    </div>
  );
}
