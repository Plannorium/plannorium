"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Mail, Phone, IdCard, FileText, Clock } from 'lucide-react';
import { Avatar, Bar, HighlightGrid, Surface, useProductCopy } from "./shared";

/* 1. Verification: signer identity checked step by step */
const VerifyVisual = ({ verified, checks }: { verified: string; checks: string[] }) => {
  const icons = [Mail, Phone, IdCard];
  return (
    <Surface className="w-full max-w-[260px] mx-auto p-4">
      <div className="flex items-center gap-3 mb-4">
        <Avatar initials="JO" tone="bg-brand/20 text-brand-light" />
        <div className="min-w-0 grow">
          <Bar w="70%" className="mb-1.5" />
          <Bar w="45%" />
        </div>
        <ShieldCheck size={20} className="text-brand shrink-0" />
      </div>
      <div className="space-y-2 mb-3">
        {checks.map((check, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={check}
              initial={{ opacity: 0.3 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.3 }}
              className="flex items-center gap-2.5"
            >
              <Icon size={13} className="text-mercury/50 shrink-0" />
              <span className="text-[11px] text-mercury/80 grow truncate">{check}</span>
              <span className="w-4 h-4 rounded-full bg-brand flex items-center justify-center shrink-0">
                <Check size={9} strokeWidth={4} className="text-obsidian" />
              </span>
            </motion.div>
          );
        })}
      </div>
      <p className="text-[11px] font-bold text-brand-light border-t border-white/5 pt-3">{verified}</p>
    </Surface>
  );
};

/* 2. Signing: a document with a signature drawn on the line */
const SignatureVisual = ({ document, signHere }: { document: string; signHere: string }) => (
  <Surface className="w-full max-w-[260px] mx-auto p-4">
    <div className="flex items-center gap-2 mb-3">
      <FileText size={14} className="text-brand shrink-0" />
      <span className="text-[11px] text-white font-medium truncate" dir="auto">{document}</span>
    </div>
    <div className="space-y-1.5 mb-4">
      <Bar w="100%" /><Bar w="92%" /><Bar w="70%" />
    </div>
    <div className="relative rounded-xl border border-dashed border-brand/40 bg-brand/5 h-16 px-3">
      <span className="absolute -top-2 start-3 px-1.5 text-[9px] font-bold uppercase tracking-wider text-obsidian bg-brand rounded">
        {signHere}
      </span>
      <svg viewBox="0 0 200 50" className="w-full h-full" aria-hidden>
        <motion.path
          d="M10 34 C 25 10, 35 10, 38 30 S 52 44, 60 24 S 78 8, 84 28 C 88 40, 98 38, 108 22 S 128 18, 132 30 C 138 40, 150 30, 160 26 L 190 24"
          fill="none"
          stroke="#E5E7EB"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, delay: 0.4, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  </Surface>
);

/* 3. Signing order: each person in sequence */
const OrderVisual = ({ signers, done, waiting }: { signers: string[]; done: string; waiting: string }) => {
  const initials = ['YO', 'LT', 'CL'];
  return (
    <Surface className="w-full max-w-[270px] mx-auto p-3">
      {signers.map((signer, i) => {
        const isDone = i < 2;
        return (
          <div key={signer} className="relative flex items-center gap-3 py-2">
            {i < signers.length - 1 && (
              <span className={`absolute start-[26px] top-[38px] w-px h-[calc(100%-22px)] ${isDone ? 'bg-brand/50' : 'bg-white/10'}`} />
            )}
            <span className="w-5 text-[10px] font-bold text-mercury/40 text-center shrink-0">{i + 1}</span>
            <Avatar initials={initials[i] ?? '··'} tone={isDone ? 'bg-brand/20 text-brand-light' : 'bg-white/5 text-mercury/50'} />
            <span className="text-xs text-white grow truncate">{signer}</span>
            <span className={`inline-flex items-center gap-1 text-[9px] font-bold rounded-full px-2 py-1 shrink-0 ${
              isDone ? 'bg-brand/15 text-brand-light' : 'bg-white/5 text-mercury/50'
            }`}>
              {isDone ? <Check size={9} strokeWidth={4} /> : <Clock size={9} />}
              {isDone ? done : waiting}
            </span>
          </div>
        );
      })}
    </Surface>
  );
};

/* 4. Audit trail: timestamped record of every step */
const TrailVisual = ({ trail }: { trail: string[] }) => {
  const times = ['09:02', '09:15', '09:21', '09:22'];
  return (
    <Surface className="w-full max-w-[250px] mx-auto p-4">
      {trail.map((step, i) => {
        const last = i === trail.length - 1;
        return (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.2 + i * 0.2 }}
            className="relative flex items-center gap-3 pb-3 last:pb-0"
          >
            {!last && <span className="absolute start-[5px] top-3 w-px h-full bg-brand/30" />}
            <span className={`relative w-[11px] h-[11px] rounded-full shrink-0 ${last ? 'bg-brand shadow-brand' : 'border-2 border-brand bg-obsidian-light'}`} />
            <span className={`text-xs grow ${last ? 'text-white font-bold' : 'text-mercury/70'}`}>{step}</span>
            <span className="text-[10px] text-mercury/40" dir="ltr">{times[i]}</span>
          </motion.div>
        );
      })}
    </Surface>
  );
};

export default function SignInfographic() {
  const { items, str, list } = useProductCopy('sign');

  const visuals = [
    <VerifyVisual key="verify" verified={str('verified')} checks={list('checks')} />,
    <SignatureVisual key="signature" document={str('document')} signHere={str('signHere')} />,
    <OrderVisual key="order" signers={list('signers')} done={str('done')} waiting={str('waiting')} />,
    <TrailVisual key="trail" trail={list('trail')} />,
  ];

  return <HighlightGrid items={items} visuals={visuals} />;
}
