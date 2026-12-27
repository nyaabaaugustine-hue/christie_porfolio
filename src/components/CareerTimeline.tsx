import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { useTranslation } from "react-i18next";

const careerStageKeys = [
  { phaseKey: "timeline.milestones.creative.phase", titleKey: "timeline.milestones.creative.title", periodKey: "timeline.milestones.creative.period", descKey: "timeline.milestones.creative.desc" },
  { phaseKey: "timeline.milestones.entrepreneur.phase", titleKey: "timeline.milestones.entrepreneur.title", periodKey: "timeline.milestones.entrepreneur.period", descKey: "timeline.milestones.entrepreneur.desc" },
  { phaseKey: "timeline.milestones.executive.phase", titleKey: "timeline.milestones.executive.title", periodKey: "timeline.milestones.executive.period", descKey: "timeline.milestones.executive.desc" },
  { phaseKey: "timeline.milestones.strategist.phase", titleKey: "timeline.milestones.strategist.title", periodKey: "timeline.milestones.strategist.period", descKey: "timeline.milestones.strategist.desc" },
];

export default function CareerTimeline() {
  const { t } = useTranslation();
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="section-deep relative py-20 lg:py-28 xl:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 blueprint" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full border border-[#EACF95]/[0.07]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[980px] h-[980px] rounded-full border border-[#EACF95]/[0.04]" />
      </div>

      <div className="relative wrap-narrow">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 lg:mb-20 text-center"
        >
          <span className="inline-block w-1.5 h-1.5 bg-[#EACF95] rotate-45 mb-5" aria-hidden="true" />
          <h2 className="text-4xl lg:text-5xl font-serif text-[#F4EFE6] tracking-[-0.02em] leading-[1.06] mb-6 text-balance">
            {t("timeline.subtitle")}
          </h2>
          <p className="text-white/65 max-w-2xl mx-auto mb-4 text-[15px] leading-relaxed">
            {t("timeline.description")}
          </p>
          <p className="font-serif italic text-white/45 max-w-xl mx-auto text-[15px] leading-relaxed">
            {t("timeline.footer")}
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[7px] lg:left-1/2 lg:-translate-x-1/2 top-1 bottom-1 w-px bg-gradient-to-b from-[#EACF95]/50 via-white/10 to-transparent" aria-hidden="true" />

          <div className="space-y-14 lg:space-y-20">
            {careerStageKeys.map((stage, index) => {
              const isLast = index === careerStageKeys.length - 1;
              return (
                <motion.div
                  key={stage.titleKey}
                  initial={{ opacity: 0, y: 26 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.08 + index * 0.1 }}
                  className="relative grid lg:grid-cols-2 lg:gap-16 items-start"
                >
                  <div
                    className={`pl-10 lg:pl-0 ${
                      index % 2 === 0
                        ? "lg:col-start-1 lg:text-right lg:pr-10"
                        : "lg:col-start-2 lg:text-left lg:pl-10"
                    }`}
                  >
                    <p className="font-mono text-[#EACF95] text-[10px] tracking-[0.24em] uppercase mb-2.5">
                      {t(stage.phaseKey)}
                    </p>
                    <h3 className="text-2xl lg:text-[2rem] font-serif text-[#F4EFE6] mb-2 leading-[1.15]">
                      {t(stage.titleKey)}
                    </h3>
                    <p className="font-mono text-[#EACF95]/85 text-[11px] tracking-[0.18em] uppercase mb-4">
                      {t(stage.periodKey)}
                    </p>
                    <p className={`leading-relaxed text-[15px] ${isLast ? "text-white/75" : "text-white/55"} ${index % 2 === 0 ? "lg:ml-auto" : ""} max-w-md`}>
                      {t(stage.descKey)}
                    </p>
                  </div>

                  <div className="absolute left-0 top-1 flex items-center justify-center z-10 lg:left-1/2 lg:-translate-x-1/2">
                    <div className={`w-[14px] h-[14px] rotate-45 border ${isLast ? "border-[#EACF95] bg-[#EACF95] shadow-[0_0_0_4px_rgba(214,178,108,0.15)]" : "border-[#EACF95]/70 bg-[#07182B]"}`} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
