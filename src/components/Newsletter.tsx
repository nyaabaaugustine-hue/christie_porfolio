import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Newsletter() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section ref={ref} className="relative py-16 lg:py-20 bg-[rgb(var(--c-paper))] grain border-y border-[rgb(var(--c-line))]">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative bg-[rgb(var(--c-cream))] border border-[rgb(var(--c-line))] p-7 sm:p-10 lg:p-12 overflow-hidden"
        >
          <div className="absolute left-0 top-0 w-1 h-full bg-[rgb(var(--c-gold))]" aria-hidden="true" />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <p className="eyebrow mb-4">{t("newsletter.label")}</p>
              <h3 className="text-2xl lg:text-[2rem] font-serif text-[rgb(var(--c-ink))] mb-3 leading-snug">
                {t("newsletter.title")}
              </h3>
              <p className="text-[rgb(var(--c-muted))] text-sm leading-relaxed">
                {t("newsletter.description")}
              </p>
            </div>

            <div className="flex-shrink-0 w-full lg:w-auto">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-[rgb(var(--c-ink))] border border-[rgb(var(--c-line))] bg-[rgb(var(--c-paper))] px-5 py-4"
                >
                  <CheckCircle size={18} className="text-[rgb(var(--c-gold-deep))]" />
                  <span className="text-sm font-medium">{t("newsletter.thanks")}</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("newsletter.placeholder")}
                    required
                    aria-label={t("newsletter.placeholder")}
                    className="px-4 py-3.5 bg-[rgb(var(--c-paper))] border border-[rgb(var(--c-line))] text-sm text-[rgb(var(--c-ink))] placeholder:text-[rgb(var(--c-muted))]/70 focus:outline-none focus:border-[rgb(var(--c-gold))] transition-colors w-full sm:w-72"
                  />
                  <button
                    type="submit"
                    className="btn btn-ink"
                  >
                    {t("newsletter.subscribe")}
                    <Send size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
