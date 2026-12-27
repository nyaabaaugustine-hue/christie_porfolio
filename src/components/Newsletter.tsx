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
    <section ref={ref} className="py-16 lg:py-20 bg-[#04111F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-[#0D2942] rounded-[1.5rem] p-8 lg:p-12 border border-[#EACF95]/20"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-lg">
              <p className="text-[#EACF95] text-xs tracking-[0.22em] uppercase mb-3 font-medium">
                {t("newsletter.label")}
              </p>
              <h3 className="text-3xl lg:text-4xl font-serif text-[#F4EFE6] mb-3">
                {t("newsletter.title")}
              </h3>
              <p className="text-[#B2BDCA] text-sm leading-relaxed">
                {t("newsletter.description")}
              </p>
            </div>

            <div className="flex-shrink-0 w-full lg:w-auto">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 text-[#F4EFE6]"
                >
                  <CheckCircle size={20} className="text-[#EACF95]" />
                  <span className="text-sm font-medium">{t("newsletter.thanks")}</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("newsletter.placeholder")}
                    aria-label={t("newsletter.placeholder")}
                    required
                    className="px-5 py-3.5 bg-[#07182B] border border-[#EACF95]/25 rounded-full text-sm text-[#F4EFE6] placeholder:text-[#7D8DA0] focus:outline-none focus:border-[#CDA65C] transition-colors w-full sm:w-72"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3.5 bg-[#CDA65C] text-[#07182B] font-semibold text-sm rounded-full hover:bg-[#EACF95] transition-colors flex items-center justify-center gap-2"
                  >
                    {t("newsletter.subscribe")}
                    <Send size={14} />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
