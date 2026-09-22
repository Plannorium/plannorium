"use client";

import React from 'react';
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Calendar, CheckCircle2, Circle } from "lucide-react";

export default function Roadmap() {
  const { t } = useLanguage();

  const roadmapItems = t("roadmap.items") || [];

  return (
    <section
      id="journey"
      className="relative py-32 bg-obsidian overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-brand/5 blur-[120px] rounded-full" />
      </div>

      <div className="container relative z-10 px-6 mx-auto">
        <motion.div
          className="max-w-3xl mb-24"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            {t("roadmap.tagline")}
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            {t("roadmap.title")} <br />
            <span className="text-gradient-brand">{t("roadmap.titleAccent")}</span>
          </h2>
          <p className="text-xl text-mercury/40 max-w-xl">
            {t("roadmap.description")}
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-linear-to-b from-brand/50 via-brand/10 to-transparent hidden md:block" />

          <div className="space-y-12">
            {roadmapItems.map((item: string, index: number) => (
              <motion.div
                key={index}
                className="relative flex flex-col md:flex-row gap-8 items-start group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Connector Node */}
                <div className="hidden md:flex absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-obsidian border-2 border-brand items-center justify-center z-10">
                   {index === 0 ? (
                     <div className="w-full h-full rounded-full bg-brand flex items-center justify-center">
                        <CheckCircle2 size={10} className="text-obsidian" />
                     </div>
                   ) : index <= 2 ? (
                     <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                   ) : (
                     <div className="w-1.5 h-1.5 rounded-full bg-brand/20" />
                   )}
                </div>

                {/* Content Card */}
                <div className="flex-1 md:pl-20">
                   <div className={`glass-island p-8 rounded-4xl border transition-all duration-500 ${
                     index === 1 || index === 2 ? 'border-brand/30 shadow-brand/10' : 'border-white/10 hover:border-brand/30'
                   }`}>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${index === 0 ? 'bg-brand text-obsidian' : 'bg-brand/10 text-brand'}`}>
                          {index === 0 ? <CheckCircle2 size={20} /> : <Calendar size={20} />}
                        </div>
                        <div className="text-xs font-bold tracking-widest text-mercury/40 uppercase">
                           {t("roadmap.phase")} 0{index + 1}
                        </div>
                      </div>
                      <div className="flex lg:hidden items-center gap-2 text-mercury/20 text-[10px] font-bold uppercase tracking-widest">
                         <Circle size={8} className={index <= 2 ? "text-brand/50" : "text-mercury/10"} />
                         {index === 0 ? t("roadmap.completed") : index <= 2 ? t("roadmap.active") : t("roadmap.upcoming")}
                      </div>
                    </div>
                    
                    <p className={`text-xl md:text-2xl leading-relaxed font-display font-medium ${index === 0 ? 'text-mercury/50 line-through decoration-brand/30' : 'text-mercury'}`}>
                      {item}
                    </p>
                    
                     <div className="mt-8 flex items-center gap-6">
                        <div className="flex -space-x-2.5">
                          {index === 0 ? (
                            <img 
                              src="/team-mustapha.png" 
                              alt="Mustapha Shuaibu" 
                              title="Mustapha Shuaibu"
                              className="w-10 h-10 rounded-full border-2 border-obsidian object-cover transition-all duration-300 grayscale hover:grayscale-0 relative z-10"
                            />
                          ) : (
                            [
                              { name: "Mustapha Shuaibu", image: "/team-mustapha.png" },
                              { name: "Gavin Hendriks", image: "/team-gavin.png" },
                              { name: "Bolu Oyewale", image: "/team-bolu.png" },
                            ].map((member, mIdx) => (
                              <img 
                                key={member.name}
                                src={member.image} 
                                alt={member.name} 
                                title={member.name}
                                className={`w-10 h-10 rounded-full border-2 border-obsidian object-cover transition-all duration-300 hover:scale-110 hover:z-30 relative ${
                                  index > 2 ? 'grayscale opacity-60' : 'grayscale hover:grayscale-0'
                                }`}
                                style={{ zIndex: 10 - mIdx }}
                              />
                            ))
                          )}
                        </div>
                       {(index === 1 || index === 2) && (
                         <span className="text-xs font-bold text-brand animate-pulse uppercase tracking-widest">
                            {t("roadmap.researching")}
                         </span>
                       )}
                       {index === 0 && (
                          <span className="text-xs font-bold text-brand/40 uppercase tracking-widest">
                             {t("roadmap.completed")}
                          </span>
                       )}
                    </div>
                  </div>
                </div>

                {/* Status Column */}
                <div className="md:w-48 pt-10 hidden lg:block overflow-hidden">
                   <div className={`flex items-center gap-2 transition-colors text-xs font-bold uppercase tracking-widest ${
                     index === 1 || index === 2 ? 'text-brand' : 'text-mercury/20'
                   }`}>
                      {index === 0 ? (
                        <CheckCircle2 size={12} className="text-brand" />
                      ) : (
                        <Circle size={12} className={index <= 2 ? "text-brand" : "text-mercury/10"} />
                      )}
                      {index === 0 ? t("roadmap.completed") : index <= 2 ? t("roadmap.active") : t("roadmap.upcoming")}
                   </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
