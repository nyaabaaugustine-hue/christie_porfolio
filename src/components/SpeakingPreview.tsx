import { motion } from "framer-motion";
import { ArrowRight, Users, Award, Globe } from "lucide-react";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'transformation' | 'industries';

interface SpeakingPreviewProps {
  onNavigate: (page: Page) => void;
}

const topics = [
  {
    title: "Leadership in Times of Change",
    description: "Navigating uncertainty and leading organizations through transformation.",
    icon: Users,
  },
  {
    title: "Building Sustainable Growth",
    description: "Creating lasting value through strategic planning and operational excellence.",
    icon: Award,
  },
  {
    title: "Entrepreneurship and Value Creation",
    description: "Lessons from two decades of entrepreneurial leadership across Africa.",
    icon: Globe,
  },
];

export default function SpeakingPreview({ onNavigate }: SpeakingPreviewProps) {
  return (
    <section className="relative py-20 lg:py-28 bg-[rgb(var(--c-cream))] grain overflow-hidden border-b border-[rgb(var(--c-line))]">
      <div className="relative wrap">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="eyebrow mb-5">Speaking</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-[rgb(var(--c-ink))] leading-[1.05] tracking-[-0.02em] mb-3">
              Speaking &amp; Media
            </h2>
            <p className="text-[rgb(var(--c-muted))] text-[15px] mb-9">
              View Speaking Portfolio
            </p>

            <div className="border-t border-[rgb(var(--c-line))]">
              {topics.map((topic, index) => {
                const Icon = topic.icon;
                return (
                  <div
                    key={topic.title}
                    className="group flex items-start gap-4 lg:gap-5 py-5 border-b border-[rgb(var(--c-line))]"
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[rgb(var(--c-gold-deep))] pt-1.5 w-6 flex-shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="w-10 h-10 border border-[rgb(var(--c-line))] bg-[rgb(var(--c-paper))] flex items-center justify-center flex-shrink-0 group-hover:border-[rgb(var(--c-gold))] group-hover:text-[rgb(var(--c-gold-deep))] transition-colors duration-300">
                      <Icon className="text-[rgb(var(--c-gold-deep))]" size={18} strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg text-[rgb(var(--c-ink))] leading-snug mb-1">{topic.title}</h3>
                      <p className="text-[rgb(var(--c-muted))] text-sm leading-relaxed">{topic.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => onNavigate("speaking")}
              className="btn btn-ink mt-9 group"
            >
              View Speaking Portfolio
              <ArrowRight size={15} className="arrow" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="crop relative bg-[#07182B] text-[#F4EFE6] p-8 sm:p-10 lg:p-12 overflow-hidden shadow-[0_36px_80px_-44px_rgba(7,20,34,0.6)]">
              <div className="absolute inset-0 blueprint opacity-70 pointer-events-none" />
              <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full bg-[#CDA65C]/10 blur-3xl pointer-events-none" />
              <div className="relative">
                <span className="block font-serif text-[#EACF95] text-7xl lg:text-8xl leading-[0.7] mb-4 select-none" aria-hidden="true">&ldquo;</span>
                <p className="text-white/90 text-2xl lg:text-[1.8rem] leading-[1.45] font-serif mb-9 text-balance">
                  Growth does not happen by chance. It happens when vision, leadership, discipline, and execution come together.
                </p>
                <div className="w-10 h-px bg-[#EACF95]/60 mb-6" aria-hidden="true" />
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 border border-[#EACF95]/50 flex items-center justify-center">
                    <span className="text-[#EACF95] font-serif text-sm">CO</span>
                  </div>
                  <p className="text-white/85 font-serif text-[15px] leading-snug">
                    Christiana Akua Feyie Yeboaa Okyere
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
