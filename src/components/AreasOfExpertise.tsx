import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

const expertiseKeys = [
  { titleKey: "expertise.items.corporate", descKey: "expertise.items.corporateDesc" },
  { titleKey: "expertise.items.strategy", descKey: "expertise.items.strategyDesc" },
  { titleKey: "expertise.items.orgTransformation", descKey: "expertise.items.orgTransformationDesc" },
  { titleKey: "expertise.items.entrepreneurship", descKey: "expertise.items.entrepreneurshipDesc" },
  { titleKey: "expertise.items.governance", descKey: "expertise.items.governanceDesc" },
  { titleKey: "expertise.items.growth", descKey: "expertise.items.growthDesc" },
];

export default function AreasOfExpertise() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 lg:py-28 bg-[rgb(var(--c-cream))] grain border-b border-[rgb(var(--c-line))] overflow-hidden">
      <div className="relative wrap">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-16"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">{t("expertise.label")}</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-[rgb(var(--c-ink))] leading-[1.05] tracking-[-0.02em]">
              {t("expertise.title")}
            </h2>
          </div>
          <p className="lg:col-span-5 text-[rgb(var(--c-muted))] text-[15px] leading-relaxed lg:border-l lg:border-[rgb(var(--c-line))] lg:pl-6">
            {t("expertise.description")}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-0">
          {expertiseKeys.map((item, index) => (
            <motion.div
              key={item.titleKey}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.06 }}
              className="group border-t border-[rgb(var(--c-line))] hover:border-[rgb(var(--c-gold))] transition-colors duration-500 py-7 lg:py-8 cursor-default"
            >
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-mono text-[11px] tracking-[0.24em] text-[rgb(var(--c-gold-deep))]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="w-6 h-px bg-[rgb(var(--c-line))] group-hover:w-10 group-hover:bg-[rgb(var(--c-gold))] transition-all duration-500" aria-hidden="true" />
              </div>
              <h3 className="text-xl lg:text-2xl font-serif text-[rgb(var(--c-ink))] leading-snug mb-2.5 group-hover:text-[rgb(var(--c-gold-deep))] transition-colors duration-300">
                {t(item.titleKey)}
              </h3>
              <p className="text-[rgb(var(--c-muted))] text-sm leading-relaxed max-w-sm">
                {t(item.descKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
