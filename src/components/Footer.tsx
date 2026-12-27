import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { socialLinks } from "../data/social";
import LanguageSwitcher from "./LanguageSwitcher";
import avatarImg from "../assets/avatar.png";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'podcast' | 'videos' | 'investors' | 'reports' | 'transformation' | 'industries';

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
    <footer className="bg-[#04111F] text-white relative on-deep">
      {/* Back to top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed hidden lg:flex bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-[#f3dcab] via-[#d5ae67] to-[#bb914d] text-[#07182B] items-center justify-center shadow-[0_18px_36px_-12px_rgba(0,0,0,0.65)] ring-1 ring-[#eacf95]/50 hover:-translate-y-0.5 transition-all"
          >
            <ArrowUp size={17} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Top decorative section */}
      <div className="relative overflow-hidden border-b border-[#eacf95]/15">
        <div className="absolute inset-0 blueprint opacity-60 pointer-events-none" />
        <div className="absolute right-[-8%] top-[-60%] w-[420px] h-[420px] rounded-full bg-[#CDA65C]/[0.07] blur-3xl pointer-events-none" />
        <div className="relative wrap py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-light mb-5">
                Let's Work Together
              </p>
              <h3 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-serif text-[#F4EFE6] leading-[1.2] text-balance">
                Interested in Board Opportunities,<br className="hidden sm:block" />{" "}Speaking Engagements, or Strategic Advisory?
              </h3>
            </div>
            <button
              onClick={() => onNavigate("contact")}
              className="btn btn-gold shrink-0 group"
            >
              <Mail size={15} />
              Get in Touch
              <ArrowUpRight size={15} className="arrow" />
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="wrap py-14 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-3">
            <button onClick={() => onNavigate("home")} className="brand-mark mb-6" aria-label="Christiana Okyere">
              <span className="brand-avatar !w-11 !h-11">
                <img src={avatarImg} alt="" />
              </span>
              <span className="brand-name text-[#F4EFE6] !text-[1.85rem] leading-none">
                Christiana <span className="italic text-[#eacf95] font-medium">Okyere</span>
              </span>
            </button>
            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-sm">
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
                    aria-label={link.label}
                    className="w-10 h-10 rounded-full border border-[#eacf95]/20 bg-white/[0.03] flex items-center justify-center hover:border-[#eacf95]/60 hover:bg-[#cda65c] hover:text-[#07182B] transition-all duration-300 text-white/60"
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
              <h4 className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#EACF95] font-semibold mb-6">
                {col.title}
              </h4>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.page}>
                    <button
                      onClick={() => onNavigate(link.page)}
                      className="text-white/50 hover:text-[#F4EFE6] text-[13px] transition-colors duration-300 inline-flex items-center text-left gap-1.5 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#EACF95]/70 transition-all duration-300" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#EACF95] font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-3.5 text-sm text-white/50">
              <li className="flex items-start gap-2.5">
                <span className="w-1 h-1 bg-[#EACF95]/70 mt-2 flex-shrink-0" />
                Accra, Ghana
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1 h-1 bg-[#EACF95]/70 mt-2 flex-shrink-0" />
                +233 24 478 3099
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1 h-1 bg-[#EACF95]/70 mt-2 flex-shrink-0" />
                <a href="mailto:christie@smic360.com" className="hover:text-[#F4EFE6] transition-colors break-words min-w-0">
                  christie@smic360.com
                </a>
              </li>
            </ul>
            <div className="mt-8">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#eacf95]/10">
        <div className="wrap py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Christiana Akua Feyie Yeboaa Okyere. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-6">
            <button className="text-white/40 hover:text-[#EACF95] text-xs transition-colors">
              {t("footer.privacy")}
            </button>
            <span className="w-px h-3 bg-white/15" aria-hidden="true" />
            <button className="text-white/40 hover:text-[#EACF95] text-xs transition-colors">
              {t("footer.terms")}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
