import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

const pillarKeys = [
  { titleKey: "philosophy.strategic.title", descKey: "philosophy.strategic.desc" },
  { titleKey: "philosophy.operational.title", descKey: "philosophy.operational.desc" },
  { titleKey: "philosophy.people.title", descKey: "philosophy.people.desc" },
  { titleKey: "philosophy.value.title", descKey: "philosophy.value.desc" },
  { titleKey: "philosophy.legacy.title", descKey: "philosophy.legacy.desc" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LeadershipPhilosophy() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={sectionRef} className="relative py-16 lg:py-24 xl:py-36 overflow-hidden bg-[#07182B]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#07182B]">
          <motion.img
            src="https://res.cloudinary.com/dx1nrew3h/image/upload/v1798368019/Akua-Feyie_azfbyy.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            style={{ y: bgY }}
            className="w-full h-full object-cover object-top opacity-40"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#07182B] via-[#07182B]/75 to-[#07182B]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(205,166,92,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(205,166,92,0.04)_1px,transparent_1px)] bg-[length:48px_48px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 border border-[#CDA65C]/30 text-[#CDA65C] text-xs tracking-widest uppercase mb-6 font-medium rounded-full">
            {t("philosophy.label")}
          </span>
          <h2 className="text-3xl lg:text-5xl font-serif text-white tracking-tight leading-tight">
            {t("philosophy.title")}
          </h2>
          <div className="w-12 h-[1px] bg-[#CDA65C]/50 mx-auto mt-6" />
          <p className="text-white/50 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto mt-6">
            {t("philosophy.intro")}
          </p>
          <p className="text-white/40 text-sm mt-4">
            {t("philosophy.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          {pillarKeys.map((pillar, index) => (
            <motion.div
              key={pillar.titleKey}
              variants={cardVariants}
              className={`group relative ${
                index === 3 ? "lg:col-start-1" : ""
              } ${
                index === 4 ? "md:col-start-1 lg:col-start-2" : ""
              }`}
            >
              <div className="relative h-full p-7 lg:p-8 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] hover:bg-white/[0.07] transition-all duration-500 overflow-hidden">
                <div className="absolute -top-4 -right-4 text-[8rem] lg:text-[10rem] font-serif text-white/[0.03] leading-none pointer-events-none select-none">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#CDA65C]/10 text-[#CDA65C] text-sm font-semibold border border-[#CDA65C]/20">
                      {index + 1}
                    </span>
                    <div className="h-[1px] flex-1 bg-white/[0.06]" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-serif text-white mb-3 group-hover:text-[#CDA65C] transition-colors duration-300">
                    {t(pillar.titleKey)}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {t(pillar.descKey)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
