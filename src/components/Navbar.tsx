import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { useDarkMode } from "../contexts/DarkModeContext";
import avatarImg from "../assets/avatar.png";

type Page = 'home' | 'about' | 'leadership' | 'transformation' | 'industries' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'podcast' | 'videos' | 'investors' | 'reports';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const navLinks = [
  { labelKey: "nav.home", page: "home" as Page },
  { labelKey: "nav.about", page: "about" as Page },
  { labelKey: "nav.leadership", page: "leadership" as Page },
  { labelKey: "nav.board", page: "board" as Page },
  { labelKey: "nav.speaking", page: "speaking" as Page },
  { labelKey: "nav.insights", page: "insights" as Page },
  { labelKey: "nav.contact", page: "contact" as Page },
];

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center transition-all duration-500 border-b ${
          isScrolled
            ? "bg-[#07182B]/95 backdrop-blur-md border-[#eacf95]/15 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.8)]"
            : "bg-[#07182B] border-[#eacf95]/10"
        }`}
      >
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <nav className="flex items-center justify-between gap-6">
            <button
              onClick={() => onNavigate("home")}
              className="brand-mark group shrink-0"
              aria-label="Christiana Okyere"
            >
              <span className="brand-avatar">
                <img src={avatarImg} alt="" />
              </span>
              <span className="brand-name text-white hidden sm:block">
                Christiana <span className="italic text-[#eacf95] font-medium">Okyere</span>
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-7 xl:gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => onNavigate(link.page)}
                  className={`relative py-2 text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors ${
                    currentPage === link.page
                      ? "text-[#eacf95]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {t(link.labelKey)}
                  {currentPage === link.page && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute left-0 right-0 -bottom-[3px] h-[1.5px] rounded-full bg-gradient-to-r from-[#eacf95] to-[#cda65c]"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <LanguageSwitcher />
              <span className="w-px h-5 bg-[#eacf95]/15" aria-hidden="true" />
              <button
                onClick={() => toggleDarkMode()}
                className="p-2 text-white/70 hover:text-[#eacf95] transition-colors"
                aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDarkMode ? <Sun size={17} strokeWidth={1.7} /> : <Moon size={17} strokeWidth={1.7} />}
              </button>
              <button
                onClick={() => onNavigate("contact")}
                className="btn btn-gold btn-sm ml-1"
              >
                {t("nav.getInTouch")}
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -mr-2 text-white hover:text-[#eacf95] transition-colors touch-manipulation"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.6} />}
            </button>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed right-0 top-0 bottom-0 w-[320px] max-w-[86vw] z-50 bg-[#07182B] border-l border-[#eacf95]/15 overflow-y-auto shadow-2xl lg:hidden blueprint"
            >
              <div className="flex items-center justify-between px-6 h-[68px] border-b border-[#eacf95]/15">
                <span className="font-mono text-[#eacf95] text-[10px] font-semibold uppercase tracking-[0.28em]">Menu</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 -mr-2 text-white/70 hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} strokeWidth={1.6} />
                </button>
              </div>
              <div className="px-6 py-7">
                <div className="border-t border-[#eacf95]/15">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.page}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + index * 0.04 }}
                      onClick={() => {
                        onNavigate(link.page);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-baseline gap-4 w-full text-left py-4 border-b border-[#eacf95]/15 transition-colors group ${
                        currentPage === link.page ? "text-[#eacf95]" : "text-white/80 hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#cda65c]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-2xl leading-none">{t(link.labelKey)}</span>
                    </motion.button>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <LanguageSwitcher />
                  <button
                    onClick={() => {
                      toggleDarkMode();
                      setIsMobileMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#eacf95]/20 text-white/75 text-[10px] font-semibold uppercase tracking-[0.14em] hover:border-[#eacf95]/50 hover:text-white transition-colors"
                  >
                    {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
                    {isDarkMode ? "Light Mode" : "Dark Mode"}
                  </button>
                </div>

                <button
                  onClick={() => {
                    onNavigate("contact");
                    setIsMobileMenuOpen(false);
                  }}
                  className="btn btn-gold w-full mt-5"
                >
                  {t("nav.getInTouch")}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
