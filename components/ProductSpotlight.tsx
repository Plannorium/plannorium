import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ProductSpotlight() {
  const { t } = useLanguage();

  return (
  <section
      id="products"
      className="
        min-h-screen flex flex-col justify-center
        bg-gradient-to-br
        from-blue-50 via-indigo-50 to-purple-50
        dark:from-slate-900 dark:via-blue-900/20 dark:to-indigo-900/30
        relative overflow-hidden
      "
    >
      {/* Enhanced ambient glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.06),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.04),transparent_70%)] pointer-events-none" />

      {/* Floating geometric elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-32 right-16 w-24 h-24 bg-gradient-to-br from-purple-200/25 to-pink-200/25 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-indigo-300/20 to-blue-300/20 rounded-full blur-md animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-gradient-to-br from-violet-200/30 to-purple-200/30 rounded-full blur-lg animate-pulse" style={{ animationDelay: '3s' }} />

      {/* Additional floating elements */}
      <div className="absolute top-40 right-20 w-12 h-12 bg-gradient-to-br from-cyan-200/40 to-blue-200/40 rounded-full blur-sm animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3s' }} />
      <div className="absolute bottom-40 left-20 w-8 h-8 bg-gradient-to-br from-violet-200/35 to-purple-200/35 rounded-full blur-sm animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4s' }} />
      <div className="absolute top-60 left-1/2 w-6 h-6 bg-gradient-to-br from-indigo-300/30 to-blue-300/30 rounded-full blur-sm animate-bounce" style={{ animationDelay: '2.5s', animationDuration: '5s' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section Header */}
        <motion.div
          className="max-w-3xl mx-auto text-center mb-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white mb-6">
            {t('products.title')}
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {t('products.subtitle')}
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 gap-12">
          {t('products.items').map((product: { title: string; subtitle: string; cta: string }, index: number) => (
            <motion.div
              key={index}
              className="
                relative
                rounded-3xl
                bg-white/80 dark:bg-neutral-900/70
                backdrop-blur-xl
                border border-neutral-200/60 dark:border-neutral-800
                p-8 md:p-10
              "
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">

                {/* Left: Product Description */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={product.title === 'Fabrin' ? '/fabrin.svg' : '/curemium-d.svg'}
                      alt={`${product.title} logo`}
                      className="w-12 h-12"
                    />
                    <h3 className="text-2xl md:text-3xl font-semibold text-neutral-900 dark:text-white">
                      {product.title}
                    </h3>
                  </div>
                  <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
                    {product.subtitle}
                  </p>

                  <a
                    href={product.title === 'Fabrin' ? 'https://fabrin.plannorium.com' : 'https://curenium.plannorium.com'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex items-center
                      px-6 py-3
                      rounded-full
                      text-sm font-medium
                      text-white
                      bg-blue-600
                      hover:bg-blue-500
                      transition-colors cursor-pointer
                    "
                  >
                    {product.cta}
                  </a>
                </div>

                {/* Right: Abstract SVG Infographic */}
                <div className="relative h-48 md:h-56 flex items-center justify-center">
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
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
