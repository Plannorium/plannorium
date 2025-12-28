// components/Testimonials.tsx
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section
      className="
        min-h-screen flex flex-col justify-center
        bg-gradient-to-br
        from-emerald-50 via-teal-50 to-cyan-50
        dark:from-slate-900 dark:via-emerald-900/20 dark:to-teal-900/30
        relative overflow-hidden
      "
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(6,182,212,0.06),transparent_50%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white mb-6">
            {t('testimonials.title')}
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {t('testimonials.items').map((testimonial: { quote: string; author: string }, index: number) => (
            <motion.div
              key={index}
              className="
                bg-white/90 dark:bg-slate-800/90
                backdrop-blur-xl
                rounded-3xl
                p-8
                border border-white/40 dark:border-slate-700/60
                shadow-xl hover:shadow-2xl
                transition-all duration-300 hover:scale-105
              "
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <blockquote className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>
              <cite className="text-sm font-semibold text-slate-900 dark:text-white">
                — {testimonial.author}
              </cite>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}