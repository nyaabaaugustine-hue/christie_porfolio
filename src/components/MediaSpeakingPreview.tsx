import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mic, Users, Award } from "lucide-react";
import { useTranslation } from "react-i18next";

const topicKeys = [
  { titleKey: "speaking.previewTopic1Title", descKey: "speaking.previewTopic1Desc", icon: Users },
  { titleKey: "speaking.previewTopic2Title", descKey: "speaking.previewTopic2Desc", icon: Award },
  { titleKey: "speaking.previewTopic3Title", descKey: "speaking.previewTopic3Desc", icon: Mic },
];

type Page = "home" | "about" | "leadership" | "transformation" | "industries" | "board" | "speaking" | "contact" | "insights" | "blog";

interface Props {
  onNavigate: (page: Page) => void;
}

export default function MediaSpeakingPreview({ onNavigate }: Props) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-deep on-deep relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 blueprint" />
        <div className="absolute bottom-[-25%] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#CDA65C]/[0.08] blur-3xl" />
      </div>

      <div className="relative wrap">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16"
        >
          <div>
            <p className="eyebrow eyebrow-light mb-5">{t("speaking.label")}</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-[#F4EFE6] leading-[1.05] tracking-[-0.02em]">
              {t("speaking.title")}
            </h2>
          </div>
          <button
            onClick={() => onNavigate("speaking")}
            className="link-more link-more-light shrink-0 group"
          >
            {t("speaking.viewPortfolio")}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        <div className="border-t border-white/10">
          {topicKeys.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={topic.titleKey}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group grid lg:grid-cols-12 gap-3 lg:gap-8 items-baseline border-b border-white/10 py-7 lg:py-8 hover:border-[#EACF95]/40 transition-colors duration-500"
              >
                <div className="lg:col-span-1 flex items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.24em] text-[#EACF95]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="lg:col-span-5 text-2xl lg:text-[1.75rem] font-serif text-[#F4EFE6] leading-snug group-hover:text-[#EACF95] transition-colors duration-300 text-balance">
                  {t(topic.titleKey)}
                </h3>
                <p className="lg:col-span-5 text-white/55 text-sm lg:text-[15px] leading-relaxed">
                  {t(topic.descKey)}
                </p>
                <div className="lg:col-span-1 flex lg:justify-end">
                  <span className="w-10 h-10 border border-white/10 text-[#EACF95] flex items-center justify-center group-hover:border-[#EACF95]/50 group-hover:bg-[#EACF95]/10 transition-colors duration-500">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
