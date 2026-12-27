import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

const articleKeys = [
  { titleKey: "insights.preview1Title", excerptKey: "insights.preview1Excerpt", categoryKey: "insights.preview1Category", readTimeKey: "insights.preview1ReadTime" },
  { titleKey: "insights.preview2Title", excerptKey: "insights.preview2Excerpt", categoryKey: "insights.preview2Category", readTimeKey: "insights.preview2ReadTime" },
  { titleKey: "insights.preview3Title", excerptKey: "insights.preview3Excerpt", categoryKey: "insights.preview3Category", readTimeKey: "insights.preview3ReadTime" },
];

type Page = "home" | "about" | "leadership" | "transformation" | "industries" | "board" | "speaking" | "contact" | "insights" | "blog";

interface Props {
  onNavigate: (page: Page) => void;
}

export default function ThoughtLeadershipPreview({ onNavigate }: Props) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 lg:py-28 bg-[rgb(var(--c-paper))] grain border-b border-[rgb(var(--c-line))]">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-14"
        >
          <div>
            <p className="eyebrow mb-5">{t("insights.label")}</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-[rgb(var(--c-ink))] leading-[1.05] tracking-[-0.02em]">
              {t("insights.title")}
            </h2>
          </div>
          <button
            onClick={() => onNavigate("insights")}
            className="link-more shrink-0 group"
          >
            {t("insights.viewAll")}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        <div className="grid md:grid-cols-3 border-t border-[rgb(var(--c-line))]">
          {articleKeys.map((article, index) => (
            <motion.article
              key={article.titleKey}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className={`group cursor-pointer py-8 md:py-10 md:px-8 border-b border-[rgb(var(--c-line))] md:border-b-0 ${
                index > 0 ? "md:border-l md:border-l-[rgb(var(--c-line))]" : "md:pl-0"
              } ${index === articleKeys.length - 1 ? "md:pr-0" : ""}`}
              onClick={() => onNavigate("insights")}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] tracking-[0.24em] text-[rgb(var(--c-gold-deep))]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[rgb(var(--c-muted))] border border-[rgb(var(--c-line))] px-2.5 py-1">
                  {t(article.categoryKey)}
                </span>
              </div>
              <h3 className="text-xl lg:text-[1.4rem] font-serif text-[rgb(var(--c-ink))] mb-3 leading-snug group-hover:text-[rgb(var(--c-gold-deep))] transition-colors duration-300 text-balance">
                {t(article.titleKey)}
              </h3>
              <p className="text-[rgb(var(--c-muted))] text-sm mb-6 leading-relaxed">
                {t(article.excerptKey)}
              </p>
              <div className="flex items-center gap-2 text-[rgb(var(--c-muted))] font-mono text-[10px] tracking-[0.16em] uppercase">
                <Clock size={12} />
                {t(article.readTimeKey)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
