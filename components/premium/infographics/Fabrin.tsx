"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Check, Package, Send, Scissors, Shirt, PackageCheck, Truck, Store, Factory, Tag, Warehouse } from 'lucide-react';
import { Avatar, Bar, HighlightGrid, Surface, useProductCopy } from "./shared";

/* 1. Orders: a chat message becomes a tracked order */
const OrderVisual = ({ message, order }: { message: string; order: string }) => (
  <div className="w-full max-w-[260px] mx-auto">
    <div className="flex items-end gap-2 mb-2">
      <Avatar initials="RS" tone="bg-white/10 text-mercury" />
      <div className="rounded-2xl rounded-es-md bg-obsidian-light border border-white/10 px-3 py-2 shadow-premium">
        <p className="text-[11px] text-mercury/90 leading-snug">{message}</p>
      </div>
    </div>
    <div className="flex justify-center my-1">
      <ArrowDown size={14} className="text-brand" />
    </div>
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Surface className="flex items-center gap-3 p-3 border-brand/40">
        <span className="w-8 h-8 rounded-lg bg-brand/15 flex items-center justify-center shrink-0">
          <Package size={15} className="text-brand" />
        </span>
        <div className="min-w-0 grow">
          <p className="text-[11px] font-bold text-white truncate">{order}</p>
          <Bar w="60%" className="mt-1.5" />
        </div>
        <Check size={14} strokeWidth={3} className="text-brand shrink-0" />
      </Surface>
    </motion.div>
  </div>
);

/* 2. Catalog: product tiles shared in one tap */
const CatalogVisual = ({ catalog, sent }: { catalog: string; sent: string }) => {
  const tiles = [Shirt, Tag, Shirt, Tag];
  return (
    <Surface className="w-full max-w-[250px] mx-auto p-3">
      <div className="flex items-center justify-between mb-3 gap-2">
        <span className="text-xs font-bold text-white truncate">{catalog}</span>
        <span className="inline-flex items-center gap-1 text-[9px] font-bold text-obsidian bg-brand rounded-full px-2 py-1 shrink-0">
          <Send size={9} className="rtl:-scale-x-100" /> {sent}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {tiles.map((Icon, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.2 + i * 0.1 }}
            className="rounded-xl bg-white/5 border border-white/5 p-1.5"
          >
            <div className={`h-8 rounded-lg mb-1.5 flex items-center justify-center ${i % 3 === 0 ? 'bg-brand/15' : 'bg-white/5'}`}>
              <Icon size={16} className={i % 3 === 0 ? 'text-brand' : 'text-mercury/40'} />
            </div>
            <Bar w="80%" className="mb-1" />
            <Bar w="45%" className="bg-brand/30" />
          </motion.div>
        ))}
      </div>
    </Surface>
  );
};

/* 3. Production: stage-by-stage tracker */
const ProductionVisual = ({ stages }: { stages: string[] }) => {
  const icons = [Scissors, Shirt, PackageCheck, Truck];
  const current = 1;
  return (
    <Surface className="w-full max-w-[270px] mx-auto p-4">
      <div className="flex items-start justify-between relative" dir="ltr">
        <span className="absolute top-4 left-4 right-4 h-px bg-white/10" />
        <motion.span
          className="absolute top-4 left-4 h-px bg-brand origin-left"
          initial={{ width: 0 }}
          whileInView={{ width: '33%' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        />
        {stages.map((stage, i) => {
          const Icon = icons[i % icons.length];
          const done = i < current;
          const active = i === current;
          return (
            <div key={stage} className="relative flex flex-col items-center gap-2 w-1/4">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center ${
                done ? 'bg-brand text-obsidian' : active ? 'bg-brand/15 border border-brand text-brand' : 'bg-obsidian-light border border-white/10 text-mercury/40'
              }`}>
                {done ? <Check size={14} strokeWidth={3} /> : <Icon size={14} />}
              </span>
              <span className={`text-[9px] text-center leading-tight ${active ? 'text-white font-bold' : 'text-mercury/50'}`}>{stage}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 rounded-xl bg-white/5 p-3 space-y-1.5">
        <Bar w="75%" /><Bar w="50%" />
      </div>
    </Surface>
  );
};

/* 4. Parties: brand → maker → distributor → retailer chain */
const PartiesVisual = ({ parties }: { parties: string[] }) => {
  const icons = [Tag, Factory, Warehouse, Store];
  return (
    <div className="w-full max-w-[220px] mx-auto space-y-1.5">
      {parties.map((party, i) => {
        const Icon = icons[i % icons.length];
        return (
          <React.Fragment key={party}>
            <motion.div
              initial={{ opacity: 0, x: i % 2 ? 10 : -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.2 + i * 0.15 }}
            >
              <Surface className={`flex items-center gap-2.5 px-3 py-2 ${i === 0 ? 'border-brand/40' : ''}`}>
                <Icon size={13} className="text-brand shrink-0" />
                <span className="text-[11px] text-white truncate">{party}</span>
              </Surface>
            </motion.div>
            {i < parties.length - 1 && <span className="block w-px h-1.5 mx-auto bg-brand/40" />}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default function FabrinInfographic() {
  const { items, str, list } = useProductCopy('fabrin');

  const visuals = [
    <OrderVisual key="order" message={str('message')} order={str('order')} />,
    <CatalogVisual key="catalog" catalog={str('catalog')} sent={str('sent')} />,
    <ProductionVisual key="production" stages={list('stages')} />,
    <PartiesVisual key="parties" parties={list('parties')} />,
  ];

  return <HighlightGrid items={items} visuals={visuals} />;
}
