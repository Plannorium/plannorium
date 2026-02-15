import { motion, useAnimation } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMagnetic } from '@/lib/hooks/useMagnetic';
import { useState, useEffect } from 'react';

export default function ProductSpotlight() {
  const { t } = useLanguage();
  const magneticButton0 = useMagnetic();
  const magneticButton1 = useMagnetic();
  const controls = [useAnimation(), useAnimation()];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
        id="products"
        className="
          min-h-screen flex flex-col justify-center
          bg-linear-to-br
  from-slate-900 via-green-800 to-emerald-900 relative overflow-hidden py-14 lg:py-4
        "
      >
      {/* Enhanced ambient glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.06),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.04),transparent_70%)] pointer-events-none" />

      {/* Elegant background elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white/5 to-transparent"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-linear-to-br from-blue-200/30 to-indigo-200/30 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-32 right-16 w-24 h-24 bg-linear-to-br from-purple-200/25 to-pink-200/25 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-linear-to-br from-indigo-300/20 to-blue-300/20 rounded-full blur-md animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-linear-to-br from-violet-200/30 to-purple-200/30 rounded-full blur-lg animate-pulse" style={{ animationDelay: '3s' }} />

      {/* Additional floating elements */}
      <div className="absolute top-40 right-20 w-12 h-12 bg-linear-to-br from-cyan-200/40 to-blue-200/40 rounded-full blur-sm animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3s' }} />
      <div className="absolute bottom-40 left-20 w-8 h-8 bg-linear-to-br from-violet-200/35 to-purple-200/35 rounded-full blur-sm animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4s' }} />
      <div className="absolute top-60 left-1/2 w-6 h-6 bg-linear-to-br from-indigo-300/30 to-blue-300/30 rounded-full blur-sm animate-bounce" style={{ animationDelay: '2.5s', animationDuration: '5s' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section Header */}
        <motion.div
          className="max-w-3xl mx-auto text-center mb-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-6">
            {t('products.title')}
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 leading-relaxed">
            {t('products.subtitle')}
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 gap-12">
          {t('products.items').map((product: { title: string; subtitle: string; cta: string }, index: number) => (
            <motion.div
              key={index}
              className={`
                relative
                rounded-3xl
                bg-neutral-900/40
                backdrop-blur-2xl
                border border-neutral-800/50
                p-8 md:p-10
                overflow-hidden
                transition-all duration-700
                ${hoveredIndex === index ? 'border-blue-500/50 shadow-[0_0_50px_rgba(59,130,246,0.15)]' : ''}
              `}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Specialized Hover Backgrounds */}
              {index === 0 && (
                <motion.div
                  className="absolute inset-0 z-0 pointer-events-none opacity-0"
                  animate={{ opacity: hoveredIndex === 0 ? 1 : 0 }}
                >
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(59,130,246,0.2),transparent_70%)]" />
                   <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                </motion.div>
              )}
              {index === 1 && (
                <motion.div
                  className="absolute inset-0 z-0 pointer-events-none opacity-0"
                  animate={{ 
                    opacity: hoveredIndex === 1 ? 1 : 0,
                    scale: hoveredIndex === 1 ? [1, 1.05, 1] : 1
                  }}
                  transition={{ repeat: Infinity, duration: 3 }}
                >
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.15),transparent_70%)]" />
                </motion.div>
              )}

              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">

                {/* Left: Product Description */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={index === 0 ? '/fabrin.svg' : '/curemium-d.svg'}
                      alt={`${product.title} logo`}
                      className="w-12 h-12"
                    />
                    <h3 className="text-2xl md:text-3xl font-semibold text-white">
                      {product.title}
                    </h3>
                  </div>
                  <p className="text-base md:text-lg text-neutral-400 leading-relaxed mb-8">
                    {product.subtitle}
                  </p>

                  <div ref={index === 0 ? magneticButton0 : magneticButton1}>
                    <a
                      href={index === 0 ? 'https://fabrin.plannorium.com' : 'https://curenium.plannorium.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center
                        px-8 py-3
                        rounded-full
                        text-sm font-semibold
                        text-black
                        bg-white
                        hover:bg-blue-50
                        transition-colors cursor-pointer
                        shadow-lg
                      "
                    >
                      {product.cta}
                    </a>
                  </div>
                </div>

                {/* Right: Abstract SVG Infographic */}
                <div className="relative h-48 md:h-56 flex items-center justify-center">
                  <motion.div
                    animate={hoveredIndex === index ? {
                      scale: [1, 1.02, 1],
                      rotate: [0, 1, 0, -1, 0],
                    } : {}}
                    transition={{ repeat: Infinity, duration: 4 }}
                  >
                    <svg
                      viewBox="0 0 400 300"
                      className="w-full h-full"
                      fill="none"
                    >
                      {/* Nodes */}
                      <circle cx="200" cy="150" r="36" className="fill-blue-600/90" />
                      <circle cx="80" cy="80" r="20" className="fill-neutral-300 dark:fill-neutral-700" />
                      <circle cx="320" cy="90" r="20" className="fill-neutral-300 dark:fill-neutral-700" />
                      <circle cx="100" cy="230" r="20" className="fill-neutral-300 dark:fill-neutral-700" />
                      <circle cx="300" cy="230" r="20" className="fill-neutral-300 dark:fill-neutral-700" />

                      {/* Connections */}
                      <line x1="200" y1="150" x2="80" y2="80" className="stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="2" />
                      <line x1="200" y1="150" x2="320" y2="90" className="stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="2" />
                      <line x1="200" y1="150" x2="100" y2="230" className="stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="2" />
                      <line x1="200" y1="150" x2="300" y2="230" className="stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="2" />
                    </svg>
                  </motion.div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
