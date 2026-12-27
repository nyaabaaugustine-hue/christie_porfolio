import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Mic, Users, Award, Globe } from "lucide-react";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog';

interface SpeakingPageProps {
  onNavigate: (page: Page) => void;
}

const speakingTopics = [
  {
    title: "Leadership in Times of Change",
    description: "Navigating uncertainty and leading organizations through transformation with confidence and clarity.",
    icon: Users,
  },
  {
    title: "Building Sustainable Growth",
    description: "Creating lasting value through strategic planning, operational excellence, and stakeholder alignment.",
    icon: Award,
  },
  {
    title: "Entrepreneurship and Value Creation",
    description: "From venture creation to scaling businesses—lessons from two decades of entrepreneurial leadership.",
    icon: Globe,
  },
  {
    title: "Women in Leadership",
    description: "Breaking barriers and navigating the path to executive leadership as a woman in African business.",
    icon: Users,
  },
  {
    title: "Governance and Organizational Effectiveness",
    description: "Building boards and organizations that drive value, ensure accountability, and deliver results.",
    icon: Award,
  },
  {
    title: "Turning Strategy into Execution",
    description: "Practical frameworks for bridging the gap between strategic vision and operational reality.",
    icon: Mic,
  },
];

export default function SpeakingPage({ onNavigate }: SpeakingPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <main className="page pt-20">
      {/* Hero */}
      <section className="relative h-[360px] lg:h-[440px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1782008714/send_s1v3hw.png"
            alt="Speaking background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07182B]/90 via-[#07182B]/60 to-[#07182B]/40" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(200,161,74,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(200,161,74,0.04)_1px,transparent_1px)] bg-[length:48px_48px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 h-full flex items-center">
          <div>
            <p className="text-[#CDA65C] text-sm tracking-widest uppercase mb-2 font-medium">
              Speaking
            </p>
            <h1 className="text-4xl lg:text-5xl font-serif text-white tracking-tight">Speaking</h1>
            <div className="w-24 h-px bg-[#CDA65C]/70 mt-4" />
          </div>
        </div>
      </section>

      {/* Peeking Cards Section */}
      <section className="relative py-16 lg:py-20 xl:py-24 bg-[#F5F6F7]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="relative">
            {/* Back card — peeking from behind */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: 20 }}
              whileInView={{ opacity: 1, x: 40, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute top-0 right-0 w-full md:w-[420px] lg:w-[460px] h-[300px] lg:h-[340px] rounded-2xl bg-[#CDA65C] shadow-xl shadow-[#CDA65C]/20 z-0 hidden sm:block"
            />

            {/* Front card — main speaking info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative z-10 w-full md:w-[70%] lg:w-[65%] rounded-2xl bg-[#07182B] shadow-2xl shadow-black/15 p-10 lg:p-14"
            >
              <p className="text-[#CDA65C] text-sm uppercase tracking-widest mb-4 font-semibold">
                Speaking
              </p>
              <p className="text-white/70 text-lg leading-relaxed mb-4">
                Christiana speaks on leadership, entrepreneurship, business growth, transformation, governance, and the future of African enterprise.
              </p>
              <p className="text-white/70 text-lg leading-relaxed">
                Her presentations combine practical experience, strategic insight, and real-world lessons from leadership and entrepreneurship.
              </p>
            </motion.div>

            {/* Available For — peeking card overlapping the front */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="relative z-20 mt-6 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 lg:right-8 w-full sm:w-[320px] lg:w-[340px] rounded-2xl bg-white border border-gray-100 shadow-2xl shadow-black/10 p-7 lg:p-8"
            >
              <p className="text-[#CDA65C] uppercase tracking-[0.18em] text-xs font-semibold mb-4">
                Available For
              </p>
              <ul className="space-y-3 text-gray-600 text-sm leading-relaxed">
                {[
                  "Conferences",
                  "Executive Forums",
                  "Leadership Retreats",
                  "Corporate Events",
                  "Industry Panels",
                  "University Engagements",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CDA65C] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Speaking Topics */}
      <section ref={ref} className="py-16 lg:py-20 xl:py-24 bg-[#F5F6F7] relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1781390223/bacck_jtcnfj.png"
            alt="Topics background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.15)]" />
          <div className="absolute inset-0 bg-[#F5F6F7]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#CDA65C] text-sm tracking-widest uppercase mb-4 font-medium">
              Topics
            </p>
            <h2 className="text-3xl lg:text-4xl font-serif text-[#07182B]">
              What I Speak About
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {speakingTopics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#CDA65C]/10 flex items-center justify-center mb-4">
                    <Icon className="text-[#CDA65C]" size={28} />
                  </div>
                  <h3 className="font-semibold text-[#07182B] mb-2">{topic.title}</h3>
                  <p className="text-gray-600 text-sm">{topic.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Speaker Kit & CTA */}
      <section className="py-16 lg:py-20 xl:py-24 bg-[#07182B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#CDA65C] text-sm tracking-widest uppercase mb-4 font-medium">
                Resources
              </p>
              <h2 className="text-3xl lg:text-4xl font-serif text-white mb-6">
                Speaker Kit
              </h2>
              <p className="text-white/60 mb-8">
                Download Christiana's executive speaker kit for high-resolution photos, bio, keynote topics, and event requirements.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#CDA65C] text-[#07182B] font-semibold rounded-lg hover:bg-[#B88B45] transition-colors"
              >
                <Download size={18} />
                Download Speaker Kit
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative bg-white/[0.04] backdrop-blur-sm rounded-2xl p-8 border border-white/10 before:content-[''] before:absolute before:top-0 before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#CDA65C]/70 before:to-transparent"
            >
              <h3 className="font-serif text-2xl text-white mb-4">Book Christiana</h3>
              <p className="text-white/60 mb-7 leading-relaxed">
                For speaking inquiries, please share event details and Christiana's team will respond within 48 hours.
              </p>
              <motion.button
                onClick={() => onNavigate("contact")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-[#CDA65C] text-[#07182B] font-semibold rounded-lg hover:bg-[#B88B45] transition-colors"
              >
                Submit Speaking Inquiry
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
