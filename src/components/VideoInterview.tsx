import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { useTranslation } from "react-i18next";
import { Play, X, Clock } from "lucide-react";

const videos = [
  {
    id: "nZt5BiNLN8w",
    titleKey: "media.video1Title",
    descKey: "media.video1Desc",
  },
  {
    id: "ZiVR6JLNCXc",
    titleKey: "media.video2Title",
    descKey: "media.video2Desc",
  },
];

export default function VideoInterview() {
  const { t } = useTranslation();
  const [sectionRef, isInView] = useInView({ threshold: 0.1 });
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 bg-[rgb(var(--c-paper))] grain overflow-hidden border-b border-[rgb(var(--c-line))]">
      <div className="relative wrap">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-16"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">{t("media.label")}</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-[rgb(var(--c-ink))] leading-[1.05] tracking-[-0.02em]">
              {t("media.title")}
            </h2>
          </div>
          <p className="lg:col-span-5 text-[rgb(var(--c-muted))] text-[15px] leading-relaxed lg:border-l lg:border-[rgb(var(--c-line))] lg:pl-6">
            Hear directly from Christiana on leadership, transformation, and building sustainable enterprises across Africa.
          </p>
        </motion.div>

        {/* Video grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {videos.map((video, index) => {
            const isPlaying = playingVideo === video.id;
            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.12 }}
                className="group/plate"
              >
                <div className="crop relative aspect-video overflow-hidden bg-[#07182B] border border-[rgb(var(--c-line))] shadow-[0_28px_60px_-38px_rgba(7,20,34,0.55)]">
                  <AnimatePresence initial={false}>
                    {isPlaying ? (
                      <motion.div
                        key="player"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                      >
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&showinfo=0`}
                          title={t(video.titleKey)}
                          className="absolute inset-0 w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                        <button
                          onClick={() => setPlayingVideo(null)}
                          className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/70 backdrop-blur-sm flex items-center justify-center hover:bg-black/90 transition-colors"
                          aria-label="Close"
                        >
                          <X size={15} className="text-white" />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="thumb"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setPlayingVideo(video.id)}
                        className="absolute inset-0 w-full h-full group"
                        aria-label={t(video.titleKey)}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#07182B] via-[#0D2942] to-[#07182B]" />
                        <img
                          src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                          alt={t(video.titleKey)}
                          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07182B] via-[#07182B]/25 to-[#07182B]/35 group-hover:via-[#07182B]/10 transition-all duration-500" />

                        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.24em] text-white/70 border border-white/20 bg-black/25 backdrop-blur-sm px-2.5 py-1.5">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="absolute inset-0 flex items-center justify-center pb-10">
                          <div className="w-14 h-14 lg:w-16 lg:h-16 bg-[#CDA65C] text-[#07182B] flex items-center justify-center shadow-xl shadow-black/30 group-hover:scale-110 group-hover:bg-[#EACF95] transition-all duration-500">
                            <Play size={22} className="ml-1" fill="currentColor" />
                          </div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
                          <p className="text-white font-serif text-lg lg:text-xl leading-snug">{t(video.titleKey)}</p>
                          <p className="text-white/55 text-xs mt-1.5 leading-relaxed line-clamp-2">{t(video.descKey)}</p>
                        </div>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex items-center gap-3 text-[rgb(var(--c-muted))] font-mono text-[10px] tracking-[0.18em] uppercase">
                  <Clock size={12} />
                  <span>Watch interview</span>
                  <span className="w-1 h-1 bg-[rgb(var(--c-muted))]/50" />
                  <span className="text-[rgb(var(--c-gold-deep))]">{isPlaying ? "Now playing" : "Click to play"}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom accent */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-5 mt-16 lg:mt-20"
        >
          <div className="h-px flex-1 max-w-[120px] bg-[rgb(var(--c-line))]" />
          <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-[rgb(var(--c-gold-deep))]">
            In The Spotlight
          </p>
          <div className="h-px flex-1 max-w-[120px] bg-[rgb(var(--c-line))]" />
        </motion.div>
      </div>
    </section>
  );
}
