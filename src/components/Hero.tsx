import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import portraitImg from "../assets/portrait.webp";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'transformation' | 'industries' | 'blog';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const videoIds = ["56ZbiZGh0SM", "TecSq4QvwZs", "kcQ0scOBfvY"];

export default function Hero({ onNavigate }: HeroProps) {
  const { t } = useTranslation();
  const [apiReady, setApiReady] = useState(false);

  useEffect(() => {
    if ((window as any).YT) {
      setApiReady(true);
      return;
    }

    const loadYouTubeAPI = () => {
      if (!(window as any).__ytApiLoading) {
        (window as any).__ytApiLoading = true;
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.onload = () => setApiReady(true);
        document.head.appendChild(tag);
      }
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      (window as any).requestIdleCallback(loadYouTubeAPI);
    } else {
      setTimeout(loadYouTubeAPI, 1);
    }
  }, []);

  useEffect(() => {
    if (!apiReady) return;
    let player: any;
    let retries = 0;
    const interval = setInterval(() => {
      if ((window as any).YT && (window as any).YT.Player) {
        clearInterval(interval);
        player = new (window as any).YT.Player("yt-bg-player", {
          videoId: videoIds[0],
          playerVars: {
            autoplay: 1,
            mute: 1,
            loop: 1,
            controls: 0,
            disablekb: 1,
            playsinline: 1,
            modestbranding: 1,
            rel: 0,
            playlist: videoIds.join(","),
          },
          events: {
            onReady: (e: any) => e.target.playVideo(),
          },
        });
      }
      retries++;
      if (retries > 20) clearInterval(interval);
    }, 500);
    return () => {
      clearInterval(interval);
      if (player) player.destroy();
    };
  }, [apiReady]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#07182B] pt-[68px] on-deep">
      {/* Ambient background: muted video, navy radial light, blueprint + adinkra grain */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-20">
          <div id="yt-bg-player" className="w-full h-full pointer-events-none" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(110%_85%_at_10%_6%,rgba(16,48,77,0.92)_0%,rgba(7,24,43,0)_58%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07182B] via-[#07182B]/[0.9] to-[#0D2942]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07182B] via-transparent to-[#07182B]/70" />
        <div className="absolute inset-0 blueprint" />
        <div className="absolute inset-0 adinkra opacity-[0.06] mix-blend-screen" />
        <div className="absolute inset-0 grain opacity-60 mix-blend-soft-light pointer-events-none" />
        <div className="absolute -top-32 left-[-12%] w-[560px] h-[560px] rounded-full bg-[#CDA65C]/[0.12] blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[10%] w-[460px] h-[460px] rounded-full bg-[#CDA65C]/[0.05] blur-3xl pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-serif text-[#f4efe6] text-[clamp(2.9rem,6.6vw,6.1rem)] font-medium leading-[0.92] tracking-[-0.022em] mb-6 sm:mb-7 break-words">
                <span className="block">Christiana</span>
                <span className="block">Akua Feyie</span>
                <span className="block">
                  Yeboaa <em className="italic font-medium gold-gradient-text">Okyere</em>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="eyebrow mb-7 sm:mb-8 max-w-xl !text-[0.62rem] sm:!text-[0.66rem] !tracking-[0.2em] sm:!tracking-[0.25em] leading-relaxed"
              >
                {t("hero.tagline")}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="font-serif text-[#f4efe6] text-[1.5rem] sm:text-[1.8rem] lg:text-[2.1rem] leading-[1.24] mb-5 max-w-xl text-balance"
              >
                {t("hero.mission")}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-[#b2bdca] text-sm sm:text-[15px] mb-9 sm:mb-10 max-w-xl leading-[1.78] tracking-[0.004em] border-l border-[#eacf95]/25 pl-5"
              >
                {t("hero.description")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-5"
              >
                <button
                  onClick={() => onNavigate("about")}
                  className="btn btn-gold group"
                >
                  {t("hero.viewProfile")}
                  <ArrowRight size={16} className="arrow" />
                </button>
                <button
                  onClick={() => onNavigate("transformation")}
                  className="btn btn-line-light"
                >
                  {t("hero.exploreProjects")}
                </button>
                <button
                  onClick={() => onNavigate("contact")}
                  className="group inline-flex items-center justify-center gap-2 py-3 text-[#dad4c8] hover:text-[#f6e7c8] text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  {t("hero.connect")}
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Executive Portrait — live-site panel with a soft gold frame */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[430px] mx-auto lg:ml-auto lg:mr-0"
          >
            <div className="relative">
              <div className="absolute -inset-3 sm:-inset-4 rounded-[36px] border border-[#eacf95]/20 pointer-events-none" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#c9c2b7] ring-1 ring-[#eacf95]/30 shadow-[0_44px_90px_-42px_rgba(0,0,0,0.85)]">
                <img
                  src={portraitImg}
                  alt="Portrait of Christiana Akua Feyie Yeboaa Okyere, Group Chief Operating Officer"
                  className="absolute inset-0 w-full h-full object-cover object-[22%_14%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07182B]/75 via-transparent to-[#07182B]/10 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#eacf95]/20 bg-gradient-to-b from-[#07182B]/90 to-[#07182B] px-5 py-4">
                  <span className="w-6 h-px bg-[#eacf95] flex-none" aria-hidden="true" />
                  <span className="font-serif italic text-[#f4efe6] text-2xl leading-none">Christiana</span>
                  <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.17em] text-[#eacf95]">
                    Group COO · Growth Strategist
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-[#eacf95]/20 overflow-hidden relative">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2 bg-[#eacf95]"
          />
        </div>
      </motion.div>
    </section>
  );
}
