import { motion } from "framer-motion";
import { Newspaper, ArrowRight, Calendar } from "lucide-react";
import { linkedinPosts } from "../data/linkedinPosts";

type Page = "home" | "about" | "leadership" | "transformation" | "industries" | "board" | "speaking" | "contact" | "insights" | "blog";

interface Props {
  onNavigate: (page: Page) => void;
}

export default function PremiumNewsCard({ onNavigate }: Props) {
  const items = linkedinPosts.map((p) => ({ title: p.title, date: p.date }));
  const loop = [...items, ...items];

  return (
    <section className="py-10 lg:py-14 bg-[#F4EFE6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.button
          onClick={() => onNavigate("insights")}
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          className="group w-full text-left rounded-2xl overflow-hidden border border-[#CDA65C]/30 bg-[#07182B] shadow-xl shadow-[#07182B]/15 hover:border-[#CDA65C]/70 transition-colors"
        >
          <div className="flex items-center gap-4 px-6 lg:px-8 py-4 border-b border-[#EACF95]/15">
            <div className="w-10 h-10 rounded-xl bg-[#CDA65C]/15 flex items-center justify-center">
              <Newspaper size={18} className="text-[#CDA65C]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#EACF95] font-semibold">Latest News</p>
              <h3 className="text-lg lg:text-xl font-serif text-[#F4EFE6]">From the work, in motion</h3>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#EACF95] group-hover:text-[#F6E7C8]">
              Open posts
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>

          <div className="relative overflow-hidden py-5">
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#07182B] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#07182B] to-transparent z-10 pointer-events-none" />
            <motion.div
              className="flex gap-10 whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            >
              {loop.map((item, i) => (
                <span key={i} className="inline-flex items-center gap-3 text-sm text-[#B2BDCA]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CDA65C]" />
                  <span className="text-[#F4EFE6] font-medium">{item.title}</span>
                  <span className="inline-flex items-center gap-1 text-[#7D8DA0] text-xs">
                    <Calendar size={11} />
                    {item.date}
                  </span>
                </span>
              ))}
            </motion.div>
          </div>
        </motion.button>
      </div>
    </section>
  );
}