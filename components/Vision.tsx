import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRef } from "react";

export default function Vision() {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      id="vision"
      ref={containerRef}
      className="
        min-h-screen flex flex-col justify-center
        bg-black
        relative overflow-hidden py-24 md:py-32
      "
    >
      {/* Cinematic Deep Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,1)_0%,rgba(0,0,0,1)_100%)]" />
      
      {/* Ambient glows */}
      <motion.div 
        style={{ y: y2, opacity }}
        className="absolute inset-x-0 top-0 h-screen bg-[radial-gradient(circle_at_30%_40%,rgba(99,102,241,0.12),transparent_50%)] pointer-events-none" 
      />
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute inset-x-0 bottom-0 h-screen bg-[radial-gradient(circle_at_70%_60%,rgba(168,85,247,0.1),transparent_50%)] pointer-events-none" 
      />
      
      {/* Floating Innovation Graphics (Foreground Parallax) */}
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        style={{ y: y1 }}
        className="absolute bottom-1/4 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          style={{ y: y1, opacity }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8">
            <span className="bg-linear-to-b from-white to-white/60 bg-clip-text text-transparent">
              {t("vision.title")}
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-neutral-400 leading-relaxed max-w-3xl mx-auto font-light">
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
            <div className="bg-slate-800/90 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/60 shadow-xl">
              <h3 className="text-2xl font-semibold text-white mb-4">
                {t("vision.industryTitle")}
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                {t("vision.industryText")}
              </p>
            </div>

            <div className="bg-slate-800/90 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/60 shadow-xl">
              <h3 className="text-2xl font-semibold text-white mb-4">
                {t("vision.futureTitle")}
              </h3>
              <p className="text-neutral-400 leading-relaxed">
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
            <div className="absolute -inset-6 rounded-full bg-linear-to-br from-blue-400/25 via-sky-400/20 to-indigo-400/20 blur-3xl" />

            {/* Main Glass Card */}
            <div className="relative bg-slate-800/80 backdrop-blur-2xl rounded-3xl p-10 border border-slate-700/60 shadow-2xl w-full max-w-md">
              
              {/* Holographic Image Frame */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 group mb-8">
                <img
                  src="/vision-realistic.png"
                  alt={t("vision.innovationTitle")}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Intelligence Core Text */}
              <div className="relative z-10 text-center px-2">
                <h4 className="text-xl font-semibold text-white mb-2">
                  {t("vision.innovationTitle")}
                </h4>

                <p className="text-sm md:text-base text-neutral-400 leading-relaxed">
                  {t("vision.innovationText")}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
