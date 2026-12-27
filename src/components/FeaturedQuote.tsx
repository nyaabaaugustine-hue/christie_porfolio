import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

export default function FeaturedQuote() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-deep on-deep relative py-20 lg:py-28 xl:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 blueprint" />
        <div className="absolute inset-0 adinkra opacity-[0.06] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-[#EACF95]/[0.08]" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] font-serif text-[24rem] lg:text-[34rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(214,178,108,0.12)] select-none pointer-events-none" aria-hidden="true">
          &ldquo;
        </span>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block w-1.5 h-1.5 bg-[#EACF95] rotate-45 mb-8" aria-hidden="true" />
          <blockquote className="font-serif italic text-[1.7rem] sm:text-3xl lg:text-[2.5rem] text-[#F4EFE6] leading-[1.35] mb-9 text-balance">
            {t("quote.text")}
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <span className="w-10 h-px bg-[#EACF95]/60" aria-hidden="true" />
            <p className="font-mono text-[#EACF95] text-[10px] sm:text-[11px] tracking-[0.24em] uppercase font-medium">
              {t("quote.author")}
            </p>
            <span className="w-10 h-px bg-[#EACF95]/60" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
