"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Lock, Fingerprint, Key, Globe, Layout, User, Code, 
  Terminal, Copy, Check, Bed, Clock, MousePointer2, Layers,
  Calendar, PenTool, Share2, LayoutDashboard, Activity,
  Pen, CheckCircle, Smartphone, Camera, FileText
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const EsignCanvas = () => {
  const { t, language } = useLanguage();
  const esignT = (key: string) => t(`landing.esign.${key}`);

  return (
    <div className="flex flex-col gap-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Verification Flow */}
        <div className="space-y-6">
          <div className="glass-island p-6 rounded-3xl border border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand">
                <Smartphone size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm tracking-tight">{esignT("verifyTitle")}</h4>
                <p className="text-[10px] text-mercury/40">{esignT("verifyDesc")}</p>
              </div>
            </div>
            
            <div className="space-y-2">
               <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                     <Camera size={14} className="text-brand/60" />
                     <span className="text-[10px] text-white/60">FaceID Scanning...</span>
                  </div>
                  <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-full bg-brand"
                     />
                  </div>
               </div>
               <div className="flex items-center gap-2 p-3 rounded-xl bg-brand/10 border border-brand/20 text-brand text-[10px] font-bold">
                  <CheckCircle size={14} />
                  {esignT("statusVerified")}
               </div>
            </div>
          </div>

          <div className="glass-island p-6 rounded-3xl border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand">
                <Pen size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm tracking-tight">{esignT("drawTitle")}</h4>
                <p className="text-[10px] text-mercury/40">{esignT("drawDesc")}</p>
              </div>
            </div>

            <div className="relative h-24 bg-zinc-950 rounded-xl border border-white/5 flex items-center justify-center cursor-crosshair group">
               <svg className="absolute inset-0 w-full h-full pointer-events-none">
                 <motion.path 
                    d="M30 60 Q 60 40, 100 60 T 170 50 T 250 70" 
                    fill="none" 
                    stroke="var(--color-brand)" 
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
                 />
               </svg>
               <span className="text-[8px] font-bold text-white/10 group-hover:text-white/20 transition-colors uppercase tracking-widest">
                  Draw Signature Here
               </span>
               <div className="absolute bottom-2 right-2 flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-brand/40" />
                  <div className="w-1 h-1 rounded-full bg-brand/40" />
                  <div className="w-1 h-1 rounded-full bg-brand/40" />
               </div>
            </div>
          </div>
        </div>

        {/* Final Execution Card */}
        <div className="relative">
           <motion.div 
              initial={{ rotateY: -10, opacity: 0 }}
              whileInView={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="glass-island p-8 rounded-[2.5rem] border border-brand/20 shadow-2xl bg-linear-to-br from-brand/5 to-transparent relative overflow-hidden"
           >
              <div className="flex justify-between items-start mb-8">
                 <div>
                    <div className="text-[8px] font-black text-brand uppercase tracking-tighter mb-1">Contract #XJ-819</div>
                    <h3 className="text-xl font-display font-black text-white">Service Agreement</h3>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-brand text-obsidian flex items-center justify-center">
                    <CheckCircle size={20} />
                 </div>
              </div>

              <div className="space-y-4 mb-8">
                 <div className="h-2 w-full bg-white/5 rounded-full" />
                 <div className="h-2 w-2/3 bg-white/5 rounded-full" />
                 <div className="h-2 w-full bg-white/5 rounded-full" />
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-white/5">
                 <img 
                   src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=64&h=64&q=85" 
                   alt="Ahmed Al-Rashid"
                   className="w-8 h-8 rounded-full border border-white/10 object-cover"
                 />
                 <div className="flex-1">
                    <div className="text-[10px] font-bold text-white">Ahmed Al-Rashid</div>
                    <div className="text-[8px] text-brand font-black uppercase">{esignT("statusVerified")}</div>
                 </div>
                 <div className="font-mono text-[10px] text-brand/60">26/02/2026</div>
              </div>
              
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 blur-3xl pointer-events-none" />
           </motion.div>
        </div>
      </div>
    </div>
  );
};

export const IdentityCanvas = () => {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);
  
  const dashboardT = (key: string) => t(`landing.dashboardCanvas.${key}`);
  const identityT = (key: string) => t(`landing.identity.${key}`);
  const codeText = "plannorium.id.authorize({\n  scope: ['profile', 'security'],\n  factor: 'BIOMETRIC_HARDWARE',\n  redirect: 'https://fabrin.plannorium.com'\n});";

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const apps = [
    { name: "Curenium", color: "blue" },
    { name: "Fabrin", color: "emerald" },
    { name: "Plannorium Sign", color: "amber" },
    { name: "Aenex", color: "white" },
    { name: "ID", color: "purple" }
  ];

  return (
    <div className="flex flex-col gap-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-left max-w-lg mx-auto lg:mx-0">
          {[
            { icon: Layers, title: identityT("portableTitle"), desc: identityT("portableDesc") },
            { icon: Shield, title: identityT("securityTitle"), desc: identityT("securityDesc") }
          ].map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand shrink-0 shadow-sm">
                <item.icon size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-1 text-white">{item.title}</h4>
                <p className="text-sm text-mercury/40">{item.desc}</p>
              </div>
            </div>
          ))}

          {/* Moved Code SDK to Identity */}
          <div className="relative rounded-2xl border border-white/10 bg-black p-1 shadow-2xl max-w-2xl w-full mt-8">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/5 rounded-t-[14px]">
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                <div className="w-2 h-2 rounded-full bg-brand/50" />
              </div>
              <div className="flex items-center gap-2 text-[8px] font-bold text-gray-500 uppercase tracking-widest">
                <Terminal size={10} />
                <span>id-sdk.js</span>
              </div>
              <button onClick={handleCopy} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-gray-500 cursor-pointer">

                {copied ? <Check size={12} className="text-brand" /> : <Copy size={12} />}
              </button>
            </div>
            <div className="p-4 font-mono text-[10px] sm:text-xs leading-relaxed bg-zinc-950 rounded-b-[14px]">
              <pre className="text-brand/80">
                {codeText}
              </pre>
            </div>
          </div>
        </div>

        <div className="relative w-full aspect-square max-w-[320px] sm:max-w-md mx-auto">
          {/* Central ID Icon */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-[32px] sm:rounded-[40px] bg-linear-to-br from-brand to-brand-dark flex items-center justify-center text-white relative z-20 shadow-[0_20px_50px_rgba(16,185,129,0.3)] border border-white/20"
            >
               <motion.div
                 animate={{ opacity: [0.8, 1, 0.8] }}
                 transition={{ duration: 2, repeat: Infinity }}
               >
                 <Fingerprint size={48} className="w-10 h-10 sm:w-12 sm:h-12" />
               </motion.div>
            </motion.div>
            
            {/* Orbiting Apps */}
            {apps.map((app, i) => (
              <motion.div
                key={i}
                animate={{ rotate: 360 }}
                transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 pointer-events-none"
              >
                <motion.div
                  style={{ 
                    left: "50%",
                    top: "0",
                    x: "-50%",
                    y: "-50%" 
                  }}
                  className="absolute w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 shadow-lg flex items-center justify-center pointer-events-auto"
                >
                   <div className={`w-8 h-8 rounded-lg bg-white/5 text-brand flex items-center justify-center font-black text-sm`}>
                     {app.name[0]}
                   </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
          
          {/* Circles */}
          <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
          <div className="absolute inset-8 rounded-full border border-white/5" />
        </div>
      </div>
    </div>
  );
};

export const CureniumCanvas = () => {
  const { t, language } = useLanguage();
  const howItWorksT = (key: string) => t(`landing.howItWorks.${key}`);
  const bedDemoT = (key: string) => t(`landing.howItWorks.bedDemo.${key}`);
  const aiT = (key: string) => t(`landing.howItWorks.aiAssistant.${key}`);

  return (
    <div className="flex flex-col gap-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Roster / Scheduling Section */}
        <div className="relative">
          <div className="relative glass-island border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Calendar size={18} className="text-brand" />
                {bedDemoT("title")}
              </h3>
              <span className="text-[10px] font-bold text-brand bg-brand/10 px-2 py-1 rounded-full uppercase">
                {bedDemoT("ward")}
              </span>
            </div>

            <div className="space-y-3">
              {[
                { name: "Dr. Sarah Ahmed", role: "Cardiology", status: bedDemoT("occupied"), avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=64&h=64&q=85" },
                { name: "Dr. Omar Khalid", role: "Neurology", status: bedDemoT("available"), avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=64&h=64&q=85" },
                { name: "Expiring Shift", role: "General", status: bedDemoT("cleaning"), avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=64&h=64&q=85" },
              ].map((staff, i) => (
                <motion.div 
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  animate={{ 
                    y: [0, -4, 0],
                    scale: [1, 1.01, 1]
                  }}
                  transition={{ 
                    delay: i * 0.15,
                    y: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 group hover:border-brand/30 transition-all cursor-grab active:cursor-grabbing"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={staff.avatar} 
                      alt={staff.name} 
                      className="w-8 h-8 rounded-full border border-white/10 object-cover" 
                    />
                    <div>
                      <div className="text-xs font-bold text-white">{staff.name}</div>
                      <div className="text-[10px] text-mercury/40">{staff.role}</div>
                    </div>
                  </div>
                  <div className={`text-[8px] font-bold px-2 py-1 rounded fill-current ${
                    staff.status === bedDemoT("available") ? "bg-brand/10 text-brand" : "bg-white/10 text-white/40"
                  }`}>
                    {staff.status}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Moving Drag Simulation */}
            <motion.div 
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
               animate={{
                 x: ["-50%", "0%", "-50%"],
                 y: ["50%", "-100%", "50%"],
                 opacity: [0, 1, 0]
               }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
               <div className="px-4 py-2 bg-brand text-obsidian rounded-full text-[10px] font-bold flex items-center gap-2 shadow-2xl scale-75">
                  <MousePointer2 size={12} fill="currentColor" />
                  Updating Shift Plan
               </div>
            </motion.div>

            
            <div className="mt-6 flex justify-center">
               <div className="text-[10px] font-bold text-mercury/20 flex items-center gap-2 border-t border-white/5 pt-4 w-full justify-center italic">
                 <MousePointer2 size={12} />
                 {bedDemoT("dropHere")}
               </div>
            </div>
          </div>
        </div>

        {/* Clinical assistant */}
        <div className="relative">
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative glass-island border border-brand/30 rounded-[2.5rem] p-8 shadow-[0_0_50px_rgba(16,185,129,0.1)] bg-linear-to-b from-brand/5 to-transparent"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-brand blur-md opacity-20 animate-pulse" />
                <div className="relative w-12 h-12 rounded-2xl bg-brand text-obsidian flex items-center justify-center shadow-lg">
                  <Activity size={24} fill="currentColor" />
                </div>

              </div>
              <div>
                <h4 className="text-xl font-display font-black text-white">{aiT("title")}</h4>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                  <span className="text-[10px] font-bold text-brand uppercase tracking-widest">{aiT("status")}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <motion.div 
                 className="p-4 rounded-2xl bg-brand/10 border border-brand/20"
                 animate={{ scale: [1, 1.02, 1] }}
                 transition={{ duration: 2, repeat: Infinity }}
               >
                 <div className="flex items-center gap-2 mb-2 text-brand">
                    <Shield size={14} />
                    <span className="text-[10px] font-black uppercase">{aiT("suggestion")}</span>
                 </div>
                 <p className="text-xs text-white/80 leading-relaxed">
                   Ward B has a sustained change in recorded vitals. Review the patient chart and follow the facility escalation protocol.
                 </p>
               </motion.div>

               <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all cursor-pointer">

                    <PenTool size={14} className="text-brand" />
                    <span className="text-[10px] font-bold">{aiT("action")}</span>
                  </button>
                  <button className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all cursor-pointer">

                    <Share2 size={14} className="text-white/40" />
                    <span className="text-[10px] font-bold">{aiT("referral")}</span>
                  </button>
               </div>
            </div>

            {/* Diagnosis / Prescription Looming Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 glass-island rounded-full border border-brand/20 flex items-center justify-center text-center p-4 rotate-12 shadow-2xl">
               <div>
                  <div className="text-[10px] font-black text-brand uppercase leading-tight mb-1">Rx</div>
                  <div className="text-[8px] text-white/40 font-bold uppercase tracking-tighter">
                    {aiT("prescriptions")}
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export const FabrinCanvas = () => {
  const { t } = useLanguage();
  const fabrinT = (key: string) => t(`landing.fabrin.${key}`);
  const [isRotating, setIsRotating] = useState(false);

  const circles = [
    { label: t("landing.fabrin.circles.brand"), icon: Globe },
    { label: t("landing.fabrin.circles.production"), icon: Layers },
    { label: t("landing.fabrin.circles.distribution"), icon: Share2 },
    { label: t("landing.fabrin.circles.retail"), icon: Layout },
    { label: t("landing.fabrin.circles.customer"), icon: User }
  ];

  return (
    <div className="flex flex-col gap-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Connected Ecosystem Circles */}
        <div 
          className="relative aspect-square max-w-sm mx-auto w-full group cursor-pointer"
          onMouseEnter={() => setIsRotating(true)}
          onMouseLeave={() => setIsRotating(false)}
        >
           <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
             <motion.circle 
                cx="200" cy="200" r="140" fill="none" 
                stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" strokeDasharray="5 5"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
             />
           </svg>

           <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={isRotating ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 10, repeat: isRotating ? Infinity : 0, ease: "linear" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {circles.map((circle, i) => {
                  const angle = (i * (360 / circles.length)) * (Math.PI / 180);
                  const x = Number((Math.cos(angle) * 140).toFixed(3));
                  const y = Number((Math.sin(angle) * 140).toFixed(3));
                  
                  return (
                    <motion.div 
                      key={i}
                      style={{ 
                        x, 
                        y,
                        rotate: isRotating ? -360 : 0 
                      }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ 
                        rotate: { duration: 10, repeat: isRotating ? Infinity : 0, ease: "linear" } 
                      }}
                      className="absolute w-12 h-12 rounded-2xl glass-island border border-white/10 flex items-center justify-center text-brand"
                    >
                      <circle.icon size={20} />
                      <motion.div 
                        animate={{ opacity: isRotating ? 0 : 1 }}
                        className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-black uppercase text-mercury/40 tracking-widest leading-none"
                      >
                        {circle.label}
                      </motion.div>
                    </motion.div>

                  );
                })}
              </motion.div>

              <div className="w-20 h-20 rounded-3xl bg-brand text-obsidian flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.4)] relative z-10 group-hover:scale-110 transition-transform">
                 <LayoutDashboard size={32} fill="currentColor" />
              </div>
           </div>
        </div>


        {/* CRM + WhatsApp Automation */}
        <div className="space-y-6">
           <div className="glass-island p-6 rounded-3xl border border-white/10 bg-linear-to-br from-white/5 to-transparent">
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-10 h-10 rounded-xl bg-green-500/20 text-green-500 flex items-center justify-center">
                   <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                   </svg>
                 </div>
                 <div>
                    <h4 className="text-white font-bold">{fabrinT("whatsapp")}</h4>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest leading-none mt-1">{t("landing.fabrin.activityStatus")}</p>
                 </div>
              </div>

              <div className="space-y-2">
                 {[
                   { msg: fabrinT("whatsappStatus"), type: "system" },
                   { msg: fabrinT("whatsappConnecting"), type: "system" },
                   { msg: fabrinT("whatsappCatalog"), type: "user" }
                 ].map((chat, i) => (
                   <div key={i} className={`text-[10px] p-2 rounded-lg ${chat.type === 'system' ? 'bg-white/5 text-brand/60' : 'bg-brand/10 text-brand text-right'}`}>
                      {chat.msg}
                   </div>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div className="glass-island p-4 rounded-2xl border border-white/10">
                 <div className="text-[8px] font-black text-white/20 uppercase mb-2">{fabrinT("crmStatus")}</div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand" />
                    <span className="text-sm font-bold text-white">1,240 {fabrinT("crmCycles")}</span>
                 </div>
              </div>
              <div className="glass-island p-4 rounded-2xl border border-white/10">
                 <div className="text-[8px] font-black text-white/20 uppercase mb-2">{fabrinT("partiesLinked")}</div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-sm font-bold text-white">{t("landing.fabrin.circles.retail")}. {t("landing.fabrin.circles.production")}.</span>
                 </div>
              </div>
            </div>
         </div>

      </div>
    </div>
  );
};

export const AenexCanvas = () => {
  const { t } = useLanguage();
  const aenexT = (key: string) => t(`landing.aenex.${key}`);

  return (
    <div className="flex flex-col gap-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
        {/* Editor Showcase */}
        <div className="space-y-6">
          <div className="glass-island p-6 rounded-3xl border border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand">
                <FileText size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm tracking-tight">{aenexT("canvasTitle")}</h4>
                <p className="text-[10px] text-mercury/40">{aenexT("canvasDesc")}</p>
              </div>
            </div>
            
            <div className="space-y-3 p-4 bg-zinc-950 rounded-xl border border-white/5 font-sans text-xs">
              <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-[10px] text-white/40">
                <span className="font-bold text-white/60">aenex.md</span>
                <span>•</span>
                <span>Saved to cloud</span>
              </div>
              <div className="space-y-2">
                <h1 className="text-lg font-bold text-white"># Q3 Launch Plan</h1>
                <p className="text-white/60 leading-relaxed text-[11px]">
                  Welcome to the Aenex collaborative canvas. Organize everything you need in one place.
                </p>
                <div className="flex items-center gap-2 text-brand">
                  <span className="animate-pulse">|</span>
                  <span className="text-[11px] text-white/40">{aenexT("editorPlaceholder")}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-island p-6 rounded-3xl border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand">
                <Layers size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm tracking-tight">{aenexT("workspaceTitle")}</h4>
                <p className="text-[10px] text-mercury/40">{aenexT("workspaceDesc")}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {['Documents', 'Databases', 'Workflows'].map((tab, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-center hover:border-brand/40 transition-colors">
                  <div className="text-[10px] font-bold text-white">{tab}</div>
                  <div className="text-[8px] text-brand/60 font-medium mt-1">Live Sync</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Showcase Card */}
        <div className="relative">
          <motion.div 
            initial={{ rotateY: 10, opacity: 0 }}
            whileInView={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="glass-island p-8 rounded-[2.5rem] border border-brand/20 shadow-2xl bg-linear-to-br from-brand/5 to-transparent relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="text-[8px] font-black text-brand uppercase tracking-tighter mb-1">WORKSPACE #AX-920</div>
                <h3 className="text-xl font-display font-black text-white">Team Knowledge</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center">
                <Share2 size={16} />
              </div>
            </div>

            <div className="space-y-2 mb-6">
              {['Product Requirements', 'Design System', 'API Documentation'].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                    <span className="text-[10px] text-white/80">{item}</span>
                  </div>
                  <span className="text-[8px] text-mercury/40 font-mono">Updated</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-[8px] font-bold text-mercury/40 uppercase tracking-widest">Collaborators</span>
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64&q=85",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64&q=85",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64&q=85"
                ].map((url, i) => (
                  <img 
                    key={i} 
                    src={url} 
                    alt={`Collaborator ${i+1}`} 
                    className="w-6 h-6 rounded-full border border-obsidian object-cover" 
                  />
                ))}
              </div>
            </div>
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 blur-3xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
