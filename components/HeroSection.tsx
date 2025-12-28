// components/HeroSection.tsx
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function HeroSection() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    hidden: { y: shouldReduceMotion ? 0 : 50, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-black dark:to-gray-900 text-gray-900 dark:text-white relative overflow-hidden px-6 md:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,119,198,0.1),transparent_50%)] pointer-events-none"></div>
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight mb-6 md:mb-8 leading-tight"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
            {t('hero.headline')}
          </span>
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl lg:text-2xl font-light max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed opacity-90"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
        >
          {t('hero.subtext')}
        </motion.p>
        <motion.p
          className="text-base md:text-lg font-light max-w-2xl mx-auto mb-10 md:mb-12 opacity-75"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          {t('hero.supporting')}
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        >
          <a href="#products" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-full hover:from-blue-500 hover:to-blue-400 transition-all duration-300 font-medium text-lg shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer">
            {t('hero.ctaExplore')}
          </a>
          <a href="#vision" className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-medium text-lg backdrop-blur-sm cursor-pointer">
            {t('hero.ctaVision')}
          </a>
        </motion.div>
      </div>
      {/* Elegant background elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/5 to-transparent"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-indigo-500/3 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
    </section>
  );
}