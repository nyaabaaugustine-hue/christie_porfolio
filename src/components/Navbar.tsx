import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { useDarkMode } from "../contexts/DarkModeContext";

type Page = 'home' | 'about' | 'leadership' | 'transformation' | 'industries' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'podcast' | 'videos' | 'investors' | 'reports' | 'privacy' | 'terms';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

interface NavLink {
  labelKey: string;
  page: Page;
  children?: NavLink[];
}

const navLinks: NavLink[] = [
  {
    labelKey: "nav.home",
    page: "home",
    children: [
      { labelKey: "nav.home", page: "home" },
      { labelKey: "nav.about", page: "about" },
      { labelKey: "nav.contact", page: "contact" },
    ],
  },
  { labelKey: "nav.leadership", page: "leadership" },
  { labelKey: "nav.board", page: "board" },
  { labelKey: "nav.speaking", page: "speaking" },
  { labelKey: "nav.insights", page: "insights" },
];

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHomeMenuOpen, setIsHomeMenuOpen] = useState(false);
  const homeMenuRef = useRef<HTMLDivElement>(null);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsHomeMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isHomeMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (homeMenuRef.current && !homeMenuRef.current.contains(e.target as Node)) {
        setIsHomeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isHomeMenuOpen]);

  useEffect(() => {
    setIsHomeMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomeSection = currentPage === "home" || currentPage === "about" || currentPage === "contact";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-[#CDA65C] focus:text-[#07182B] focus:px-4 focus:py-2 focus:rounded-md focus:font-semibold"
      >
        Skip to content
      </a>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-[#EACF95]/15 ${
          isScrolled
            ? "bg-[#07182B]/95 backdrop-blur-md shadow-lg py-3"
            : "bg-[#07182B] py-3 md:py-5"
        }`}
      >
        <div className="max-w-[90rem] mx-auto px-6 lg:px-14">
          <nav className="flex items-center justify-between" aria-label="Main">
            <motion.button
              onClick={() => onNavigate("home")}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Christiana — home"
            >
              <img
                src="/images/logo.png"
                alt=""
                aria-hidden="true"
                width={44}
                height={44}
                decoding="async"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover object-top ring-1 ring-[#EACF95]/50"
              />
              <span className="flex flex-col leading-none text-left">
                <span className="font-serif text-2xl sm:text-[1.7rem] text-[#F4EFE6] tracking-wide">Christiana - Akua Feyie</span>
                <span className="text-[9px] uppercase tracking-[0.16em] text-[#B2BDCA] mt-1 whitespace-nowrap">Executive · Entrepreneur · Strategist</span>
              </span>
            </motion.button>

            <div className="hidden lg:flex items-center gap-6 xl:gap-7">
              {navLinks.map((link) => {
                if (link.children) {
                  return (
                    <div
                      key={link.page}
                      ref={homeMenuRef}
                      className="relative"
                      onMouseEnter={() => setIsHomeMenuOpen(true)}
                      onMouseLeave={() => setIsHomeMenuOpen(false)}
                      onFocus={() => setIsHomeMenuOpen(true)}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                          setIsHomeMenuOpen(false);
                        }
                      }}
                    >
                      <motion.button
                        onClick={() => {
                          onNavigate(link.page);
                          setIsHomeMenuOpen(false);
                        }}
                        className={`relative inline-flex items-center gap-1 whitespace-nowrap text-[12px] uppercase tracking-[0.14em] font-medium transition-colors ${
                          isHomeSection
                            ? "text-[#EACF95]"
                            : "text-[#F4EFE6]/70 hover:text-[#EACF95]"
                        }`}
                        whileHover={{ y: -1 }}
                        whileTap={{ y: 0 }}
                        aria-haspopup="true"
                        aria-expanded={isHomeMenuOpen}
                      >
                        {t(link.labelKey)}
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${isHomeMenuOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                        {isHomeSection && (
                          <motion.div
                            layoutId="activeNav"
                            className="absolute -bottom-2 left-0 right-0 h-px bg-[#CDA65C]"
                          />
                        )}
                      </motion.button>

                      <AnimatePresence>
                        {isHomeMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute left-0 top-full pt-4"
                          >
                            <div className="min-w-[190px] rounded-xl border border-[#EACF95]/20 bg-[#0D2942] p-2 shadow-2xl shadow-black/40">
                              {link.children.map((child) => (
                                <button
                                  key={child.page}
                                  onClick={() => {
                                    onNavigate(child.page);
                                    setIsHomeMenuOpen(false);
                                  }}
                                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-[12px] uppercase tracking-[0.14em] font-medium whitespace-nowrap transition-colors ${
                                    currentPage === child.page
                                      ? "bg-[#EACF95]/10 text-[#EACF95]"
                                      : "text-[#F4EFE6]/75 hover:bg-[#EACF95]/10 hover:text-[#EACF95]"
                                  }`}
                                >
                                  {t(child.labelKey)}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <motion.button
                    key={link.page}
                    onClick={() => onNavigate(link.page)}
                    className={`relative whitespace-nowrap text-[12px] uppercase tracking-[0.14em] font-medium transition-colors ${
                      currentPage === link.page
                        ? "text-[#EACF95]"
                        : "text-[#F4EFE6]/70 hover:text-[#EACF95]"
                    }`}
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 0 }}
                  >
                    {t(link.labelKey)}
                    {currentPage === link.page && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-2 left-0 right-0 h-px bg-[#CDA65C]"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <LanguageSwitcher />
              <motion.button
                onClick={() => toggleDarkMode()}
                className="p-2 rounded-lg text-[#F4EFE6]/75 hover:text-[#EACF95] hover:bg-[#EACF95]/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
              <motion.button
                onClick={() => onNavigate("contact")}
                className="px-5 py-2.5 rounded-full font-semibold transition-colors text-[12px] tracking-wide whitespace-nowrap bg-[#CDA65C] text-[#07182B] hover:bg-[#EACF95]"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {t("nav.getInTouch")}
              </motion.button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 rounded-lg text-[#F4EFE6] hover:bg-[#EACF95]/10 transition-colors touch-manipulation"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed right-0 top-0 bottom-0 w-[320px] max-w-[88vw] z-50 bg-[#07182B] border-l border-[#EACF95]/15 overflow-y-auto shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-[#EACF95]/15">
                <span className="text-[#EACF95]/80 text-[11px] uppercase tracking-[0.25em] font-medium">Menu</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-[#F4EFE6] hover:bg-[#EACF95]/10 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              <div className="p-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.page}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => {
                        onNavigate(link.page);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`block w-full text-left py-3.5 px-4 rounded-lg font-serif text-xl transition-colors ${
                        currentPage === link.page
                          ? "bg-[#EACF95]/10 text-[#EACF95]"
                          : "text-[#F4EFE6]/80 hover:bg-[#EACF95]/5 hover:text-[#EACF95]"
                      }`}
                    >
                      {t(link.labelKey)}
                    </button>
                    {link.children && (
                      <div className="mt-1 ml-6 pl-4 border-l border-[#EACF95]/20 space-y-1">
                        {link.children
                          .filter((child) => child.page !== link.page)
                          .map((child) => (
                            <button
                              key={child.page}
                              onClick={() => {
                                onNavigate(child.page);
                                setIsMobileMenuOpen(false);
                              }}
                              className={`block w-full text-left py-2.5 px-3 rounded-lg text-[13px] uppercase tracking-[0.14em] font-medium transition-colors ${
                                currentPage === child.page
                                  ? "text-[#EACF95]"
                                  : "text-[#F4EFE6]/65 hover:text-[#EACF95]"
                              }`}
                            >
                              {t(child.labelKey)}
                            </button>
                          ))}
                      </div>
                    )}
                  </motion.div>
                ))}
                <hr className="border-[#EACF95]/15 my-4" />
                <LanguageSwitcher align="start" />
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (navLinks.length + 1) * 0.05 }}
                  onClick={() => {
                    toggleDarkMode();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 bg-[#EACF95]/10 rounded-lg font-semibold text-[#F4EFE6] hover:bg-[#EACF95]/15 transition-colors"
                >
                  {isDarkMode ? "Light Mode" : "Dark Mode"}
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (navLinks.length + 2) * 0.05 }}
                  onClick={() => {
                    onNavigate("contact");
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3.5 bg-[#CDA65C] text-[#07182B] rounded-full font-semibold hover:bg-[#EACF95] transition-colors"
                >
                  {t("nav.getInTouch")}
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
