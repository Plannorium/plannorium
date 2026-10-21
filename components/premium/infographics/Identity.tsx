"use client";

import { PlannoriumBrandText } from "@/components/brand/PlannoriumWordmark";
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Fingerprint, Laptop, Smartphone, Monitor, LogOut } from 'lucide-react';
import { Bar, HighlightGrid, Surface, useProductCopy } from "./shared";

/* 1. One login: a sign-in card that unlocks every product */
const LoginVisual = ({ label }: { label: string }) => {
  const logos = ['/curenium-mark.svg', '/sign-mark.svg', '/Aenex--white.png'];
  return (
    <div className="w-full max-w-[270px] mx-auto">
      <Surface className="p-4">
        <img src="/plannorium-icon.png" alt="" className="w-8 h-8 mx-auto mb-3" />
        <Bar w="60%" className="mx-auto mb-1.5" />
        <Bar w="40%" className="mx-auto mb-4" />
        <div className="flex items-center justify-center gap-2 rounded-xl bg-brand text-obsidian text-[11px] font-bold px-3 py-2.5">

          <span className="truncate"><PlannoriumBrandText text={label} /></span>
        </div>
      </Surface>
      <div className="flex justify-center gap-3 mt-3">
        {logos.map((logo, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.12 }}
            className="relative w-10 h-10 rounded-xl border border-white/10 bg-obsidian-light flex items-center justify-center"
          >
            <img src={logo} alt="" className="w-5 h-5 object-contain" />
            <span className="absolute -top-1 -end-1 w-3.5 h-3.5 rounded-full bg-brand flex items-center justify-center">
              <Check size={8} strokeWidth={4} className="text-obsidian" />
            </span>
          </motion.span>
        ))}
      </div>
    </div>
  );
};

/* 2. Passkeys: biometric prompt instead of a password field */
const PasskeyVisual = ({ verified, hint }: { verified: string; hint: string }) => (
  <Surface className="w-full max-w-[250px] mx-auto p-5 flex flex-col items-center text-center">
    <div className="relative w-16 h-16 mb-4">
      <span className="absolute inset-0 rounded-full border border-brand/30 animate-ping [animation-duration:2.5s]" />
      <span className="relative w-16 h-16 rounded-full bg-brand/10 border border-brand/40 flex items-center justify-center">
        <Fingerprint size={30} className="text-brand" />
      </span>
    </div>
    <p className="text-[11px] text-mercury/50 mb-3">{hint}</p>
    <motion.p
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.9 }}
      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-light"
    >
      <Check size={13} strokeWidth={3} /> {verified}
    </motion.p>
  </Surface>
);

/* 3. Sessions: every signed-in device, with sign-out */
const SessionsVisual = ({ sessions, thisDevice, signOut }: { sessions: string[]; thisDevice: string; signOut: string }) => {
  const icons = [Laptop, Smartphone, Monitor];
  return (
    <Surface className="w-full max-w-[280px] mx-auto p-2 space-y-1">
      {sessions.map((session, i) => {
        const Icon = icons[i % icons.length];
        return (
          <motion.div
            key={session}
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.12 }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${i === 0 ? 'bg-brand/10 border border-brand/30' : 'border border-transparent'}`}
          >
            <Icon size={16} className={i === 0 ? 'text-brand shrink-0' : 'text-mercury/50 shrink-0'} />
            <div className="min-w-0 grow">
              <p className="text-[11px] text-white truncate" dir="auto">{session}</p>
              {i === 0 && <p className="text-[9px] text-brand-light">{thisDevice}</p>}
            </div>
            {i !== 0 && (
              <span className="flex items-center gap-1 text-[9px] text-mercury/50 border border-white/10 rounded-md px-1.5 py-1 shrink-0">
                <LogOut size={9} className="rtl:rotate-180" /> {signOut}
              </span>
            )}
          </motion.div>
        );
      })}
    </Surface>
  );
};

/* 4. Access: per-app switches */
const AccessVisual = ({ apps, access }: { apps: string[]; access: string }) => {
  const logos = ['/curenium-mark.svg', '/sign-mark.svg', '/Aenex--white.png'];
  return (
    <Surface className="w-full max-w-[270px] mx-auto p-4">
      <p className="text-[10px] uppercase tracking-widest font-bold text-mercury/40 mb-3">{access}</p>
      <div className="space-y-3">
        {apps.map((app, i) => {
          const on = i !== 2;
          return (
            <div key={app} className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                <img src={logos[i % logos.length]} alt="" className="w-4 h-4 object-contain" />
              </span>
              <span className="text-xs text-mercury/80 grow truncate">{app}</span>
              <motion.span
                initial={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileInView={{ backgroundColor: on ? '#10B981' : 'rgba(255,255,255,0.1)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.5 + i * 0.15 }}
                className="relative w-9 h-5 rounded-full shrink-0"
                dir="ltr"
              >
                <motion.span
                  initial={{ x: 2 }}
                  whileInView={{ x: on ? 18 : 2 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.15 }}
                  className="absolute top-0.5 w-4 h-4 rounded-full bg-white"
                />
              </motion.span>
            </div>
          );
        })}
      </div>
    </Surface>
  );
};

export default function IdentityInfographic() {
  const { items, str, list } = useProductCopy('id');

  const visuals = [
    <LoginVisual key="login" label={str('continueWith')} />,
    <PasskeyVisual key="passkey" verified={str('passkey')} hint={str('useBiometrics')} />,
    <SessionsVisual key="sessions" sessions={list('sessions')} thisDevice={str('thisDevice')} signOut={str('signOut')} />,
    <AccessVisual key="access" apps={list('apps')} access={str('access')} />,
  ];

  return <HighlightGrid items={items} visuals={visuals} />;
}
