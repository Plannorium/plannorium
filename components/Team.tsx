// components/Team.tsx
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Team() {
  const { t } = useLanguage();

  const imageMap = [
    "/planner.jpeg", // CEO
    "/Mulouk_ups_mn.png", // Mulouk
  ];

  return (
    <section
      id="team"
      className="
        min-h-screen
        flex flex-col justify-center
        bg-black
        relative overflow-hidden py-24 md:py-32
      "
    >
      {/* Cinematic Background Loop (Abstract) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
           animate={{ 
             scale: [1, 1.2, 1],
             rotate: [0, 5, 0],
             opacity: [0.3, 0.5, 0.3]
           }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute -top-[20%] -left-[20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,1)_0%,rgba(0,0,0,1)_100%)]"
        />
        <motion.div
           animate={{ 
             x: ["-10%", "10%", "-10%"],
             y: ["-10%", "10%", "-10%"],
           }}
           transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.05),transparent_50%)] blur-[100px]"
        />
        <motion.div
           animate={{ 
             x: ["10%", "-10%", "10%"],
             y: ["10%", "-10%", "10%"],
           }}
           transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_70%,rgba(147,51,234,0.05),transparent_50%)] blur-[100px]"
        />
      </div>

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
            bg-linear-to-r from-white dark:via-indigo-200 dark:to-white
            bg-clip-text text-transparent
          ">
            {t("team.title")}
          </h2>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
            {t("team.supporting")}
          </p>
        </motion.div>

        {/* Grid Collage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start max-w-5xl mx-auto">
          {t("team.members").map(
            (member: { name: string; role: string }, index: number) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div
                  className="
                  relative overflow-hidden
                  rounded-3xl
                  bg-slate-800/90
                  backdrop-blur-xl
                  border border-slate-700/60
                  shadow-3xl hover:scale-[1.02] transition-transform duration-300
                "
                >
                  {/* Image */}
                  <img
                    src={imageMap[index]}
                    alt={member.name}
                    className={`
                      w-full aspect-square object-cover
                      ${index === 1 ? 'scale-125 -translate-y-4' : ''}
                    `}
                  />

                  {/* Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/60 to-transparent">
                    <h3 className="text-2xl md:text-3xl font-semibold text-white">
                      {member.name}
                    </h3>
                    <p className="text-lg text-white/90 mt-1 font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
