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
    <section ref={ref} className="relative py-28 lg:py-36 overflow-hidden bg-[#07182B]">
      <div className="absolute inset-0">
        <img
          src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1781386861/1_tkjgte.png"
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          className="w-full h-full object-cover object-top opacity-25"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.15)]" />
        <div className="absolute inset-0 bg-[#07182B]/80" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(205,166,92,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(205,166,92,0.03)_1px,transparent_1px)] bg-[length:64px_64px]" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] aspect-square rounded-full bg-[#CDA65C]/[0.04] blur-3xl" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] aspect-square rounded-full bg-[#CDA65C]/[0.04] blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#CDA65C]/[0.06] rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#CDA65C]/[0.04] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 border border-[#CDA65C]/30 text-[#CDA65C] text-xs tracking-widest uppercase mb-6 font-medium rounded-full">
            {t("cta.label")}
          </span>
          <p className="text-white/70 max-w-3xl mx-auto text-base lg:text-lg leading-relaxed mb-6">
            {t("cta.title")}
          </p>
          <div className="w-12 h-[1px] bg-[#CDA65C]/50 mx-auto mb-6" />
          <p className="text-white/50 max-w-2xl mx-auto text-base lg:text-lg">
            {t("cta.description")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {ctaOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.button
                key={option.titleKey}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => onNavigate(option.action)}
                className="group relative text-left"
              >
                <div className="relative h-full bg-white/[0.03] backdrop-blur-sm rounded-2xl p-7 lg:p-8 border border-white/[0.06] hover:border-[#CDA65C]/40 transition-all duration-500 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#CDA65C]/0 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-[#CDA65C]/10 flex items-center justify-center mb-6 group-hover:bg-[#CDA65C] transition-all duration-500 group-hover:shadow-lg group-hover:shadow-[#CDA65C]/20">
                      <Icon className="text-[#CDA65C] group-hover:text-[#07182B] transition-colors duration-500" size={22} />
                    </div>
                    <h3 className="text-lg lg:text-xl font-serif text-white mb-2 group-hover:text-[#CDA65C] transition-colors duration-300">
                      {t(option.titleKey)}
                    </h3>
                    <p className="text-white/40 text-sm mb-6 leading-relaxed">{t(option.descKey)}</p>
                    <span className="inline-flex items-center gap-2 text-[#CDA65C] text-sm font-medium group-hover:gap-3 transition-all duration-300">
                      {t("cta.button")}
                      <ArrowRight size={14} className="transition-transform duration-300" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
