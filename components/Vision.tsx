// components/Vision.tsx
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Vision() {
  const { t } = useLanguage();

  return (
    <section
      id="vision"
      className="
        min-h-screen flex flex-col justify-center
        bg-gradient-to-br
        from-indigo-50 via-purple-50 to-pink-50
        dark:from-slate-900 dark:via-indigo-900/20 dark:to-purple-900/30
        relative overflow-hidden
      "
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(99,102,241,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(168,85,247,0.06),transparent_50%)] pointer-events-none" />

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
            {t("vision.title")}
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto">
            {t("vision.subtitle")}
          </p>
        </motion.div>

        {/* Vision Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Vision Text */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl p-8 border border-white/40 dark:border-slate-700/60 shadow-xl">
              <h3 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
                {t("vision.industryTitle")}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {t("vision.industryText")}
              </p>
            </div>

            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl p-8 border border-white/40 dark:border-slate-700/60 shadow-xl">
              <h3 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
                {t("vision.futureTitle")}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {t("vision.futureText")}
              </p>
            </div>
          </motion.div>

          {/* Right: Advanced Visual Element (Blue System) */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Ambient Blue Glow */}
            <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-blue-400/25 via-sky-400/20 to-indigo-400/20 blur-3xl" />

            {/* Main Glass Card */}
            <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-2xl rounded-3xl p-10 border border-white/40 dark:border-slate-700/60 shadow-2xl w-full max-w-md">
              {/* Holographic Frame */}
              <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-blue-100/70 via-sky-100/60 to-indigo-100/60 dark:from-blue-900/30 dark:via-sky-900/20 dark:to-indigo-900/20 flex items-center justify-center overflow-hidden">
                {/* Orbital Rings */}
                <motion.div
                  className="absolute inset-0 rounded-full border border-blue-400/30"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 42,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <motion.div
                  className="absolute inset-6 rounded-full border border-sky-400/25"
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Floating Data Nodes */}
                <motion.div
                  className="absolute top-8 left-10 w-3 h-3 rounded-full bg-blue-500"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-10 right-12 w-2.5 h-2.5 rounded-full bg-sky-500"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />

                {/* Intelligence Core */}
                <div className="relative z-10 text-center px-6">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl">
                    <svg
                      className="w-12 h-12 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>

                  <h4 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                    {t("vision.innovationTitle")}
                  </h4>

                  <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {t("vision.innovationText")}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
