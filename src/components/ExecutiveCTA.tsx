import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Briefcase, Mic, Handshake } from "lucide-react";
import { useTranslation } from "react-i18next";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog';

interface ExecutiveCTAProps {
  onNavigate: (page: Page) => void;
}

export default function ExecutiveCTA({ onNavigate }: ExecutiveCTAProps) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const ctaOptions = [
    {
      icon: Briefcase,
      titleKey: "cta.board",
      descKey: "cta.boardDesc",
      action: "contact" as Page,
    },
    {
      icon: Mic,
      titleKey: "cta.speaking",
      descKey: "cta.speakingDesc",
      action: "speaking" as Page,
    },
    {
      icon: Handshake,
      titleKey: "cta.partnerships",
      descKey: "cta.partnershipsDesc",
      action: "contact" as Page,
    },
  ];

  return (
    <section ref={ref} className="section-deep on-deep relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778496968/xcz_o35zcw.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#07182B]/85" />
        <div className="absolute inset-0 blueprint" />
        <div className="absolute inset-0 adinkra opacity-[0.05] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full border border-[#EACF95]/[0.08]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-[#EACF95]/[0.05]" />
      </div>

      <div className="relative wrap">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 lg:mb-20 max-w-4xl mx-auto"
        >
          <p className="eyebrow eyebrow-center eyebrow-light mb-6">{t("cta.label")}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.6rem] font-serif text-[#F4EFE6] leading-[1.22] tracking-[-0.01em] mb-6 text-balance">
            {t("cta.title")}
          </h2>
          <div className="w-12 h-px bg-[#EACF95]/60 mx-auto mb-6" aria-hidden="true" />
          <p className="text-white/60 max-w-2xl mx-auto text-[15px] lg:text-base leading-relaxed">
            {t("cta.description")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {ctaOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.button
                key={option.titleKey}
                initial={{ opacity: 0, y: 26 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                onClick={() => onNavigate(option.action)}
                className="group relative text-left h-full"
              >
                <div className="relative h-full flex flex-col border border-white/10 border-t-[#EACF95]/50 bg-white/[0.025] hover:bg-white/[0.05] hover:border-[#EACF95]/40 transition-all duration-500 p-7 lg:p-8">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-[11px] tracking-[0.24em] text-[#EACF95]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="w-11 h-11 border border-white/10 bg-[#EACF95]/10 flex items-center justify-center text-[#EACF95] group-hover:bg-[#CDA65C] group-hover:text-[#07182B] group-hover:border-[#CDA65C] transition-all duration-500">
                      <Icon size={19} strokeWidth={1.7} />
                    </span>
                  </div>
                  <h3 className="text-xl lg:text-[1.45rem] font-serif text-[#F4EFE6] mb-2.5 leading-snug group-hover:text-[#EACF95] transition-colors duration-300">
                    {t(option.titleKey)}
                  </h3>
                  <p className="text-white/50 text-sm mb-8 leading-relaxed flex-1">{t(option.descKey)}</p>
                  <span className="inline-flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#EACF95] group-hover:gap-4 transition-all duration-300">
                    {t("cta.button")}
                    <ArrowRight size={13} />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
