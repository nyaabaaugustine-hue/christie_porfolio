import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'transformation' | 'industries' | 'blog';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

function AnimatedRole({ text }: { text: string }) {
  const parts = text
    .split("·")
    .map((part) => part.trim())
    .filter(Boolean);
  const items = parts.length > 0 ? parts : [text];

  return (
    <span className="inline-flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5">
      {items.map((part, index) => (
        <span key={`${part}-${index}`} className="inline-flex items-center gap-x-1.5">
          {index > 0 && (
            <motion.span
              aria-hidden="true"
              className="inline-block h-1 w-1 rounded-full bg-[#CDA65C]"
              animate={{ scale: [1, 1.7, 1], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
            />
          )}
          <motion.span
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.55 + index * 0.22, duration: 0.7, ease }}
            className="inline-block"
          >
            <span className="role-shimmer bg-[linear-gradient(100deg,#9FB0C4_0%,#F6E7C8_40%,#CDA65C_55%,#F6E7C8_70%,#9FB0C4_100%)] bg-clip-text text-transparent">
              {part}
            </span>
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ onNavigate }: HeroProps) {
  const { t } = useTranslation();

  const sliderImages = [
    "/images/hero-banner.jpg",
    "/images/background-pattern.jpg",
    "/images/send-quote.jpg",
    "/images/partners.jpg",
    "/images/covers/cover-1.jpg",
    "/images/covers/cover-2.jpg",
    "/images/covers/cover-3.jpg",
    "/images/linkedin/delegation.jpg",
    "/images/linkedin/saltforum-1.jpg",
    "/images/linkedin/saltforum-2.jpg",
    "/images/linkedin/saltforum-3.jpg",
    "/images/linkedin/saltforum-4.jpg",
    "/images/linkedin/ai-learning.jpg",
    "/images/linkedin/leadership-order.jpg",
    "/images/portrait-christiana.webp",
  ];

  const [slideIndex, setSlideIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % sliderImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#07182B] text-[#F4EFE6]">
      {/* Modern image slider background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={slideIndex}
            src={sliderImages[slideIndex]}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ opacity: { duration: 1.1, ease: "easeInOut" }, scale: { duration: 6, ease: "linear" } }}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </AnimatePresence>
        {/* Readability overlays */}
        <div className="absolute inset-0 bg-[#07182B]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07182B]/90 via-[#07182B]/70 to-[#07182B]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07182B]/85 via-transparent to-[#07182B]/50" />
      </div>

      {/* Soft gold glow, like the maintenance page */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 78% 45%, rgba(205,166,92,0.20), transparent 65%), radial-gradient(ellipse 45% 50% at 10% 90%, rgba(205,166,92,0.08), transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-[90rem] mx-auto px-6 lg:px-14 pt-32 pb-36 sm:pb-28 lg:pt-36 lg:pb-24">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="flex items-center gap-3 text-[#EACF95] text-[11px] sm:text-xs uppercase tracking-[0.28em] font-medium mb-6">
              <span className="h-px w-8 bg-[#CDA65C]" aria-hidden="true" />
              {t("hero.tagline")}
            </p>

            <h1 className="font-serif text-[2.35rem] leading-[1.05] sm:text-6xl xl:text-7xl font-medium text-[#F4EFE6] mb-6 text-balance">
              <span className="block">{t("hero.headline1")}</span>
              <span className="block">{t("hero.headline2")}</span>
              <span className="block italic text-[#EACF95]">{t("hero.headline3")}</span>
            </h1>

            <p className="text-[#F4EFE6]/85 text-base sm:text-lg leading-relaxed max-w-xl mb-4">
              <span className="font-semibold text-[#F4EFE6]">
                {t("hero.mission")}
              </span>
            </p>

            <p className="text-[#B2BDCA] text-sm sm:text-base leading-relaxed max-w-xl mb-9">
              {t("hero.description")}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease }}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4"
            >
              <motion.button
                onClick={() => onNavigate("contact")}
                className="px-7 py-4 rounded-full bg-[#CDA65C] text-[#07182B] font-semibold text-sm tracking-wide hover:bg-[#EACF95] transition-colors flex items-center justify-center gap-2 group"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                {t("hero.startConversation", "Start a conversation")}
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                onClick={() => onNavigate("about")}
                className="px-7 py-4 rounded-full border border-[#EACF95]/35 text-[#F4EFE6] font-semibold text-sm tracking-wide hover:bg-[#EACF95]/10 hover:border-[#EACF95]/60 transition-colors flex items-center justify-center gap-2"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                {t("hero.viewProfile")}
              </motion.button>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              onClick={() => onNavigate("transformation")}
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#EACF95] hover:text-[#F6E7C8] transition-colors group"
            >
              {t("hero.exploreProjects")}
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>

            {/* Slide indicators */}
            <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
              {sliderImages.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === slideIndex ? "w-6 bg-[#CDA65C]" : "w-1.5 bg-[#F4EFE6]/30"
                  }`}
                />
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#7D8DA0] tracking-wide"
            >
              <span>{t("hero.emailNote", "Replies by email or WhatsApp")}</span>
              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#CDA65C]" aria-hidden="true" />
              <span>christie@smic360.com</span>
            </motion.p>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="relative max-w-sm sm:max-w-md mx-auto lg:mx-0 lg:justify-self-end w-full"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-[#CDA65C]/20 blur-3xl"
            />
            <figure className="relative rounded-[1.5rem] overflow-hidden border border-[#EACF95]/25 shadow-2xl bg-[#0D2942]">
              <img
                src="/images/portrait-christiana.webp"
                alt="Portrait of Christiana (Akua Feyie), Group Chief Operating Officer"
                width={800}
                height={1000}
                decoding="async"
                className="w-full h-auto object-cover"
              />
              <figcaption className="flex items-baseline justify-between gap-3 px-5 py-4 bg-[#07182B]/95 border-t border-[#EACF95]/20">
                <span className="font-serif text-2xl text-[#F4EFE6]">Christiana (Akua Feyie)</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B2BDCA] text-right">
                  <AnimatedRole text={t("hero.portraitRole", "Group COO · Growth Strategist")} />
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
