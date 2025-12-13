import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Zap, Shield, Cpu } from 'lucide-react';

export default function WhyPlannorium() {
  const { t } = useLanguage();

  const icons = [Zap, Shield, Cpu];

  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-slate-900 dark:text-white relative overflow-hidden">
      
      {/* Ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.04),transparent_55%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Title */}
        <motion.h2
          className="
            text-5xl md:text-6xl lg:text-7xl
            font-semibold
            text-center
            mb-20
            tracking-tight
            bg-gradient-to-r from-white via-blue-100 to-white
            bg-clip-text text-transparent
          "
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          {t('why.title')}
        </motion.h2>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {t('why.pillars').map((pillar: string, index: number) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={index}
                className="
                  relative
                  rounded-2xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-10
                  hover:bg-white/8
                  transition-colors
                "
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.7, ease: 'easeOut' }}
                viewport={{ once: true }}
              >
                {/* Icon + divider */}
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="
                      flex items-center justify-center
                      w-12 h-12
                      rounded-lg
                      border border-white/15
                      bg-white/5
                    "
                  >
                    <Icon size={22} className="text-blue-300" />
                  </div>

                  <div className="h-px flex-1 bg-gradient-to-r from-blue-400/40 to-transparent" />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
                  {pillar}
                </h3>

                {/* Supporting copy (optional, future-ready) */}
                <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                  {t(`why.descriptions.${index}`)}
                </p>

                {/* Subtle corner accent */}
                <span className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
