// components/Team.tsx
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Team() {
  const { t } = useLanguage();

  const imageMap = [
    '/planner.jpeg', // CEO
    '/samer.jpeg', // Samer
    '/Mulouk.png', // Mulouk
    '/Mohamed Shata Pic.jpg', // Mohamed Shata
    '/kazeem.png' // Kazeem
  ];

  return (
    <section
      id="team"
      className="
        min-h-screen
        flex flex-col justify-center
        bg-gradient-to-br from-slate-50 via-white to-slate-100
        dark:from-slate-900 dark:via-slate-800 dark:to-slate-900
        relative overflow-hidden pt-6
      "
    >
      {/* Ambient light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.06),transparent_55%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Header */}
        <motion.div
          className="mb-12 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="
            text-4xl md:text-5xl lg:text-6xl font-bold mb-4
            bg-gradient-to-r from-slate-900 via-indigo-800 to-slate-900
            dark:from-white dark:via-indigo-200 dark:to-white
            bg-clip-text text-transparent
          ">
            {t('team.title')}
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
            {t('team.supporting')}
          </p>
        </motion.div>

        {/* Grid Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* CEO — Dominant */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <div className="
              relative overflow-hidden
              rounded-3xl
              bg-white/90 dark:bg-slate-800/90
              backdrop-blur-xl
              border border-white/30 dark:border-slate-700/60
              shadow-3xl hover:cursor-pointer hover:scale-105
            ">
              {/* Image */}
              <img
                src={imageMap[0]}
                alt={t('team.members')[0].name}
                className="w-full aspect-square object-cover"
              />

              {/* Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <h3 className="text-2xl md:text-3xl font-semibold text-white">
                  {t('team.members')[0].name}
                </h3>
                <p className="text-lg text-white/80 mt-1">
                  {t('team.members')[0].role}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Other Founders — Editorial Stack */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">

            {t('team.members').slice(1).map(
              (member: { name: string; role: string }, index: number) => (
                <motion.div
                  key={index}
                  className="
                    relative overflow-hidden
                    rounded-2xl
                    bg-white/80 dark:bg-slate-800/80
                    backdrop-blur-xl
                    border border-white/20 dark:border-slate-700/50
                    shadow-2xl hover:cursor-pointer hover:scale-105
                  "
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  {/* Image */}
                  <img
                    src={imageMap[index + 1]}
                    alt={member.name}
                    className="w-full aspect-[3/2] object-cover"
                  />

                  {/* Meta */}
                  <div className="p-6">
                    <h4 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {member.name}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      {member.role}
                    </p>
                  </div>
                </motion.div>
              )
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
