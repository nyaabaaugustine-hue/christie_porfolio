import { motion } from "framer-motion";
import { BarChart3, Mail } from "lucide-react";
import { useState } from "react";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'podcast' | 'videos' | 'investors' | 'reports' | 'transformation' | 'industries';

interface ImpactReportsPageProps {
  onNavigate: (page: Page) => void;
}

export default function ImpactReportsPage({ onNavigate }: ImpactReportsPageProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <main id="main-content" className="pt-20">
      {/* Hero */}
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
                Impact Reports
              </p>
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif text-white tracking-tight leading-tight">
              Measuring <span className="text-[#CDA65C]">Impact</span>
            </h1>
            <p className="text-white/50 text-lg mt-6 max-w-xl">
              Transparency in leadership, transformation, and sustainable value creation across all portfolio companies.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F4EFE6] dark:from-[#04111F] to-transparent" />
      </section>

      {/* Coming Soon */}
      <section className="py-20 lg:py-32 bg-[#F4EFE6]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 rounded-full bg-[#CDA65C]/10 flex items-center justify-center mx-auto mb-8">
              <BarChart3 className="text-[#CDA65C]" size={36} />
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif text-[#07182B] mb-6">
              Reports Coming Soon
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Annual impact reports are currently being prepared. These reports will provide transparent data on leadership activities, transformation projects, and business impact across all portfolio companies.
            </p>

            {/* Subscribe for updates */}
            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm max-w-md mx-auto">
              <div className="flex items-center gap-3 justify-center mb-4">
                <Mail className="text-[#CDA65C]" size={20} />
                <p className="text-[#CDA65C] text-sm tracking-[0.15em] uppercase font-medium">
                  Get Notified
                </p>
              </div>
              <p className="text-gray-500 text-sm mb-6">
                Be the first to know when reports are published.
              </p>
              {subscribed ? (
                <div role="status" className="bg-[#CDA65C]/10 border border-[#CDA65C]/30 rounded-xl p-4 text-center">
                  <p className="text-[#07182B] font-medium text-sm">Thank you! We'll notify you when reports are available.</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address"
                    required
                    className="flex-1 px-4 py-3 bg-[#F4EFE6] rounded-lg border border-transparent focus:border-[#CDA65C] focus:outline-none transition-colors text-sm"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-[#CDA65C] text-[#07182B] font-semibold rounded-lg hover:bg-[#EACF95] transition-colors text-sm"
                  >
                    Notify Me
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-[#07182B] relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(205,166,92,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(205,166,92,0.03)_1px,transparent_1px)] bg-[length:48px_48px]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#CDA65C] text-sm tracking-widest uppercase mb-4 font-medium">
              In the Meantime
            </p>
            <h2 className="text-3xl lg:text-4xl font-serif text-white mb-6">
              Learn About Christiana's Portfolio
            </h2>
            <p className="text-white/50 text-lg mb-8 max-w-2xl mx-auto">
              Explore the organizations and transformation projects that demonstrate measurable impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => onNavigate("leadership")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-[#CDA65C] text-[#07182B] font-semibold rounded-lg hover:bg-[#EACF95] transition-colors"
              >
                View Profile
              </motion.button>
              <motion.button
                onClick={() => onNavigate("transformation")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
              >
                Transformation Projects
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
