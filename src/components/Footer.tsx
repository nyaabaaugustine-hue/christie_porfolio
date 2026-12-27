import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { socialLinks } from "../data/social";
import LanguageSwitcher from "./LanguageSwitcher";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'podcast' | 'videos' | 'investors' | 'reports' | 'transformation' | 'industries' | 'privacy' | 'terms';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const footerColumns = [
  {
    title: "About",
    links: [
      { label: "About Christiana", page: "about" as Page },
      { label: "Leadership Portfolio", page: "leadership" as Page },
      { label: "Board & Advisory", page: "board" as Page },
      { label: "Transformation Projects", page: "transformation" as Page },
      { label: "Industries", page: "industries" as Page },
    ],
  },
  {
    title: "Media & Content",
    links: [
      { label: "Speaking", page: "speaking" as Page },
      { label: "Podcast", page: "podcast" as Page },
      { label: "Video Library", page: "videos" as Page },
    ],
  },
  {
    title: "Thought Leadership",
    links: [
      { label: "Insights", page: "insights" as Page },
      { label: "Blog", page: "blog" as Page },
      { label: "Investor Relations", page: "investors" as Page },
      { label: "Impact Reports", page: "reports" as Page },
    ],
  },
];

export default function Footer({ onNavigate }: FooterProps) {
  const { t } = useTranslation();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#07182B] text-[#F4EFE6] relative border-t border-[#EACF95]/15">
      {/* Back to top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-[#CDA65C] text-[#07182B] flex items-center justify-center shadow-lg hover:bg-[#EACF95] transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Top decorative section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(205,166,92,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(205,166,92,0.02)_1px,transparent_1px)] bg-[length:40px_40px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[#CDA65C] text-[11px] tracking-[0.25em] uppercase font-semibold mb-2">
                Let's Work Together
              </p>
              <h3 className="text-2xl lg:text-3xl font-serif text-white text-balance max-w-2xl">
                Interested in Board Opportunities, Speaking Engagements, or Strategic Advisory?
              </h3>
            </div>
            <motion.button
              onClick={() => onNavigate("contact")}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#CDA65C] text-[#07182B] font-semibold text-sm tracking-wide rounded-full hover:bg-[#EACF95] transition-colors flex-shrink-0"
            >
              <Mail size={16} />
              Get in Touch
            </motion.button>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-[#CDA65C]/20 to-transparent" />
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <button onClick={() => onNavigate("home")} className="inline-flex items-center gap-3 mb-6 text-left">
              <img
                src="/images/logo.png"
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="w-12 h-12 rounded-full object-cover object-top ring-1 ring-[#EACF95]/50"
              />
              <span className="inline-flex flex-col items-start leading-none">
                <span className="font-serif text-3xl text-[#F4EFE6] tracking-wide">Christiana (Akua Feyie)</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#B2BDCA] mt-1.5">Executive · Entrepreneur · Strategist</span>
              </span>
            </button>
            <p className="text-[#B2BDCA] text-sm leading-relaxed mb-8 max-w-sm">
              Corporate Executive, Entrepreneur, and Growth Strategist — one of Ghana's emerging industrial and corporate leaders, driving business transformation and building sustainable enterprises across Africa.
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#EACF95]/[0.06] border border-[#EACF95]/15 flex items-center justify-center hover:bg-[#EACF95]/15 hover:border-[#CDA65C]/50 transition-all duration-300 text-[#B2BDCA] hover:text-[#EACF95]"
                    aria-label={link.label}
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h4 className="text-[10px] tracking-[0.25em] uppercase text-[#CDA65C] font-semibold mb-6">
                {col.title}
              </h4>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.page}>
                    <button
                      onClick={() => onNavigate(link.page)}
                      className="text-[#B2BDCA] hover:text-[#EACF95] text-sm transition-all duration-300 inline-flex items-center gap-1.5 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#CDA65C]/60 transition-all duration-300" />
                      {link.label}
                      <ArrowUpRight size={10} className="opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-[#CDA65C] font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-3.5 text-sm text-[#B2BDCA]">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CDA65C]/30 mt-1.5 flex-shrink-0" />
                Accra, Ghana
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CDA65C]/30 mt-1.5 flex-shrink-0" />
                +233 24 478 3099
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CDA65C]/30 mt-1.5 flex-shrink-0" />
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=christie%40smic360.com&su=Hello%20Christiana" target="_blank" rel="noopener noreferrer" className="hover:text-[#EACF95] transition-colors">
                  christie@smic360.com
                </a>
              </li>
            </ul>
            <div className="mt-8">
              <LanguageSwitcher align="start" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#EACF95]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-6 pb-28 lg:pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#7D8DA0] text-xs">
            &copy; {new Date().getFullYear()} Christiana (Akua Feyie). {t("footer.rights")}
          </p>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate("privacy")} className="text-[#7D8DA0] hover:text-[#EACF95] text-xs transition-colors">
              {t("footer.privacy")}
            </button>
            <span aria-hidden="true" className="text-[#7D8DA0] text-[10px]">|</span>
            <button onClick={() => onNavigate("terms")} className="text-[#7D8DA0] hover:text-[#EACF95] text-xs transition-colors">
              {t("footer.terms")}
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
