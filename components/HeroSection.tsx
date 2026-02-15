import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import HeroScene from './HeroScene';
import { useMagnetic } from '@/lib/hooks/useMagnetic';

export default function HeroSection() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const magneticExplore = useMagnetic();
  const magneticVision = useMagnetic();

  const variants = {
    hidden: { y: shouldReduceMotion ? 0 : 50, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-black text-white relative overflow-hidden px-6 md:px-10">
      <HeroScene />
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.15),transparent_70%)] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight mb-6 md:mb-8 leading-tight"
          initial={{ opacity: 0, filter: 'blur(20px)', y: 30 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="bg-linear-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        >
          <div ref={magneticExplore}>
            <a href="#products" className="px-10 py-5 bg-white text-black rounded-full hover:bg-gray-200 transition-all duration-500 font-semibold text-lg shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transform hover:scale-105 cursor-pointer block">
              {t('hero.ctaExplore')}
            </a>
          </div>
          <div ref={magneticVision}>
            <a href="#vision" className="px-10 py-5 bg-transparent border-2 border-white/20 text-white rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-500 font-semibold text-lg backdrop-blur-md cursor-pointer block">
              {t('hero.ctaVision')}
            </a>
          </div>
        </motion.div>
      </div>
      {/* Elegant background elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white/5 to-transparent"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-indigo-500/3 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
    </section>
  );
}