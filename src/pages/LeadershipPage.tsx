import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Briefcase, TrendingUp, RefreshCw, Lightbulb, Shield } from "lucide-react";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog';

interface LeadershipPageProps {
  onNavigate: (page: Page) => void;
}

const leadershipThemes = [
  {
    icon: Briefcase,
    title: "Executive Leadership",
    description: "Providing strategic direction and organizational leadership.",
  },
  {
    icon: TrendingUp,
    title: "Growth Strategy",
    description: "Creating pathways for sustainable business expansion.",
  },
  {
    icon: RefreshCw,
    title: "Transformation",
    description: "Driving organizational improvement and performance enhancement.",
  },
  {
    icon: Lightbulb,
    title: "Entrepreneurship",
    description: "Building ventures and creating opportunities.",
  },
  {
    icon: Shield,
    title: "Governance",
    description: "Strengthening accountability and long-term value creation.",
  },
];

export default function LeadershipPage({ onNavigate }: LeadershipPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <main id="main-content" className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[400px] lg:h-[500px] overflow-hidden bg-[#07182B]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={900}
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#07182B]/80 via-[#07182B]/60 to-[#07182B]/90" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(205,166,92,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(205,166,92,0.05)_1px,transparent_1px)] bg-[length:60px_60px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-[#CDA65C]" />
              <p className="text-[#CDA65C] text-sm tracking-[0.25em] uppercase font-medium">
                Leadership Portfolio
              </p>
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif text-white tracking-tight leading-tight">
              Leadership
            </h1>
            <p className="text-white/50 text-lg mt-6 max-w-xl">
              Driving transformation and building sustainable enterprises across Africa.
            </p>
          </motion.div>
        </div>

        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F4EFE6] dark:from-[#04111F] to-transparent" />
      </section>

      {/* Leadership Overview */}
      <section ref={ref} className="relative py-16 lg:py-24 bg-[#F4EFE6]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left — Description */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="sticky top-32">
                <p className="text-[#CDA65C] text-sm tracking-[0.2em] uppercase mb-4 font-medium">
                  About Her Leadership
                </p>
                <h2 className="text-3xl lg:text-4xl font-serif text-[#07182B] mb-6 leading-snug">
                  A Legacy of Growth & Transformation
                </h2>
                <div className="w-16 h-[2px] bg-[#CDA65C]/50 mb-8" />
                <p className="text-gray-600 text-lg leading-relaxed mb-4">
                  Throughout her career, Christiana has led organizations through periods of growth, change, and transformation.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Her leadership experience spans private enterprise, entrepreneurship, strategic projects, and executive management across multiple industries.
                </p>

                <figure className="group relative rounded-2xl overflow-hidden border border-[#CDA65C]/25 shadow-[0_18px_50px_-18px_rgba(7,24,43,0.35)] bg-[#0D2942]">
                  <img
                    src="https://res.cloudinary.com/dx1nrew3h/image/upload/v1798374128/1795105549364_qcclnj.jpg"
                    alt="Christiana - Akua Feyie at Salt Forum 2026 in Cannes, France"
                    width={1000}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#07182B]/75 via-transparent to-transparent pointer-events-none"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 flex items-center gap-3 px-5 py-4">
                    <span className="h-px w-6 bg-[#CDA65C]" aria-hidden="true" />
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#F4EFE6] font-medium">
                      Salt Forum 2026 · Cannes, France
                    </span>
                  </figcaption>
                </figure>
              </div>
            </motion.div>

            {/* Right — Leadership Themes */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-[#CDA65C] text-sm tracking-[0.2em] uppercase mb-6 font-medium">
                Leadership Themes
              </p>
              <div className="space-y-4">
                {leadershipThemes.map((theme, index) => {
                  const Icon = theme.icon;
                  return (
                    <motion.div
                      key={theme.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-[#CDA65C]/30"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#CDA65C]/10 to-[#CDA65C]/5 flex items-center justify-center flex-shrink-0 group-hover:from-[#CDA65C]/20 group-hover:to-[#CDA65C]/10 transition-colors">
                          <Icon className="text-[#CDA65C]" size={22} strokeWidth={1.8} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#07182B] mb-1">{theme.title}</h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{theme.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 bg-[#07182B] overflow-hidden">
        <img
          src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1781386861/1_tkjgte.png"
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07182B]/80 via-[#07182B]/70 to-[#07182B]/90" />
        {/* Background effects */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(205,166,92,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(205,166,92,0.03)_1px,transparent_1px)] bg-[length:48px_48px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-[#CDA65C]/[0.06] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-[#CDA65C]/[0.08] rounded-full" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="w-16 h-[2px] bg-[#CDA65C] mx-auto mb-8" />
            <h2 className="text-3xl lg:text-5xl font-serif text-white mb-6 leading-tight">
              Let's Connect
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Interested in board opportunities, speaking engagements, strategic conversations, or executive leadership collaborations?
            </p>
            <motion.button
              onClick={() => onNavigate('contact')}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(205,166,92,0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#CDA65C] text-[#07182B] font-semibold rounded-xl hover:bg-[#EACF95] transition-colors text-lg"
            >
              Get in Touch
              <ArrowRight size={20} strokeWidth={2} />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
