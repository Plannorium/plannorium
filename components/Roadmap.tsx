// components/Roadmap.tsx
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Roadmap() {
  const { t } = useLanguage();

  return (
    <section
      id="journey"
      className="
        min-h-screen flex flex-col justify-center
        bg-gradient-to-br
        from-violet-50 via-purple-50 to-indigo-50
        dark:from-slate-900 dark:via-violet-900/20 dark:to-purple-900/30
        relative overflow-hidden
      "
    >
      {/* Enhanced ambient glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(16,185,129,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(6,182,212,0.06),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.04),transparent_70%)] pointer-events-none" />

      {/* Floating geometric elements */}
      <div className="absolute top-24 right-12 w-28 h-28 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-36 left-16 w-20 h-20 bg-gradient-to-br from-cyan-200/25 to-blue-200/25 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1.2s' }} />
      <div className="absolute top-1/3 left-1/5 w-14 h-14 bg-gradient-to-br from-teal-300/20 to-emerald-300/20 rounded-full blur-md animate-pulse" style={{ animationDelay: '2.4s' }} />
      <div className="absolute bottom-24 right-1/4 w-18 h-18 bg-gradient-to-br from-green-200/30 to-emerald-200/30 rounded-full blur-lg animate-pulse" style={{ animationDelay: '3.6s' }} />

      {/* Additional floating elements */}
      <div className="absolute top-48 left-24 w-10 h-10 bg-gradient-to-br from-cyan-300/40 to-teal-300/40 rounded-full blur-sm animate-bounce" style={{ animationDelay: '0.8s', animationDuration: '3.5s' }} />
      <div className="absolute bottom-48 right-32 w-12 h-12 bg-gradient-to-br from-emerald-200/35 to-green-200/35 rounded-full blur-sm animate-bounce" style={{ animationDelay: '1.8s', animationDuration: '4.5s' }} />
      <div className="absolute top-2/3 right-1/3 w-8 h-8 bg-gradient-to-br from-teal-300/30 to-cyan-300/30 rounded-full blur-sm animate-bounce" style={{ animationDelay: '2.8s', animationDuration: '5.5s' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <h2
            className="
              text-5xl md:text-6xl lg:text-7xl
              font-semibold tracking-tight
              bg-gradient-to-r
              from-gray-900 via-blue-800 to-gray-900
              dark:from-white dark:via-blue-200 dark:to-white
              bg-clip-text text-transparent
            "
          >
            {t('roadmap.title')}
          </h2>
        </motion.div>

        {/* Timeline - Staggered Cards */}
        <div className="grid gap-8 md:gap-12">
          {t('roadmap.items').map((item: string, index: number) => (
            <motion.div
              key={index}
              className={`flex items-center gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
                ease: 'easeOut',
              }}
              viewport={{ once: true }}
            >
              {/* Step Indicator */}
              <div
                className="
                  flex-shrink-0
                  w-16 h-16
                  rounded-full
                  bg-white/80 dark:bg-neutral-900/70 
                  flex items-center justify-center
                  text-neutral-900 dark:text-white text-xl font-bold
                  shadow-lg
                  border border-gray-700
                "
              >
                {index + 1}
              </div>

              {/* Content Card */}
              <div
                className="
                  flex-1
                  bg-white/90 dark:bg-slate-800/90
                  backdrop-blur-xl
                  rounded-3xl
                  p-8 md:p-10
                  border border-white/40 dark:border-slate-700/60
                  shadow-xl hover:shadow-2xl
                  transition-all duration-300 hover:scale-[1.02]
                "
              >
                <p className="text-lg md:text-xl text-slate-700 dark:text-slate-200 leading-relaxed">
                  {item}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
