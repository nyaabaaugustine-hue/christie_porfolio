import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const pillarKeys = [
  { titleKey: "philosophy.strategic.title", descKey: "philosophy.strategic.desc" },
  { titleKey: "philosophy.operational.title", descKey: "philosophy.operational.desc" },
  { titleKey: "philosophy.people.title", descKey: "philosophy.people.desc" },
  { titleKey: "philosophy.value.title", descKey: "philosophy.value.desc" },
  { titleKey: "philosophy.legacy.title", descKey: "philosophy.legacy.desc" },
];

const spanClasses = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function LeadershipPhilosophy() {
  const { t } = useTranslation();

  return (
    <section className="section-deep on-deep relative py-20 lg:py-28 xl:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 blueprint" />
        <div className="absolute inset-0 adinkra opacity-[0.06] mix-blend-screen" />
        <div className="absolute top-[-30%] right-[-10%] w-[560px] h-[560px] rounded-full bg-[#CDA65C]/[0.09] blur-3xl" />
        <div className="absolute bottom-[-30%] left-[-15%] w-[520px] h-[520px] rounded-full bg-[#CDA65C]/[0.05] blur-3xl" />
      </div>

      <div className="relative wrap">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="eyebrow eyebrow-light mb-5">{t("philosophy.label")}</p>
            <h2 className="text-4xl lg:text-5xl xl:text-[3.4rem] font-serif text-[#F4EFE6] tracking-[-0.02em] leading-[1.06] text-balance">
              {t("philosophy.title")}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-7"
          >
            <p className="text-white/70 text-base lg:text-[17px] leading-relaxed">
              {t("philosophy.intro")}
            </p>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#EACF95]/80 mt-5">
              {t("philosophy.subtitle")}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ staggerChildren: 0.08 }}
          className="grid md:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-10 lg:gap-y-12"
        >
          {pillarKeys.map((pillar, index) => (
            <motion.div
              key={pillar.titleKey}
              variants={cardVariants}
              className={`group relative border-t border-white/10 pt-7 lg:pt-8 hover:border-[#EACF95]/60 transition-colors duration-500 ${
                spanClasses[index]
              } ${index === 3 ? "md:col-span-1" : ""}`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] tracking-[0.24em] text-[#EACF95]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="w-8 h-px bg-white/15 group-hover:bg-[#EACF95]/70 group-hover:w-12 transition-all duration-500" aria-hidden="true" />
              </div>
              <h3 className="text-xl lg:text-[1.4rem] font-serif text-[#F4EFE6] mb-3 leading-snug group-hover:text-[#EACF95] transition-colors duration-300">
                {t(pillar.titleKey)}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed max-w-xs">
                {t(pillar.descKey)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
