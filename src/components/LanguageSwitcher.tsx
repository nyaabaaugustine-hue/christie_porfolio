import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export const LANGUAGES = [
  { code: "en", name: "English", flag: "gb" },
  { code: "fr", name: "Français", flag: "fr" },
  { code: "es", name: "Español", flag: "es" },
  { code: "de", name: "Deutsch", flag: "de" },
  { code: "ar", name: "العربية", flag: "sa" },
] as const;

interface LanguageSwitcherProps {
  /** Side the dropdown lines up with. "end" follows the reading direction. */
  align?: "start" | "end";
}

export default function LanguageSwitcher({ align = "end" }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentCode = (i18n.resolvedLanguage || i18n.language || "en").slice(0, 2);
  const current = LANGUAGES.find((l) => l.code === currentCode) ?? LANGUAGES[0];

  const close = (refocus = false) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };

  const openMenu = () => {
    setActiveIndex(Math.max(0, LANGUAGES.findIndex((l) => l.code === current.code)));
    setOpen(true);
  };

  const select = (code: string) => {
    i18n.changeLanguage(code);
    close(true);
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) optionRefs.current[activeIndex]?.focus();
  }, [open, activeIndex]);

  const onButtonKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openMenu();
    }
  };

  const onListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % LANGUAGES.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + LANGUAGES.length) % LANGUAGES.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(LANGUAGES.length - 1);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative inline-flex">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={onButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${t("language.label", "Language")}: ${current.name}`}
        className="inline-flex items-center gap-2 rounded-full border border-[#EACF95]/25 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-[#F4EFE6]/85 transition-colors hover:border-[#CDA65C]/60 hover:bg-[#EACF95]/10 hover:text-[#F4EFE6]"
      >
        <span aria-hidden="true" className={`fi fi-${current.flag} rounded-[2px] text-[15px]`} />
        <span>{current.name}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="language-menu"
            id="language-menu"
            role="listbox"
            aria-label={t("language.label", "Language")}
            onKeyDown={onListKeyDown}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`absolute ${
              align === "end" ? "end-0" : "start-0"
            } top-full z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-[#EACF95]/20 bg-[#0D2942] p-1.5 shadow-2xl shadow-black/40`}
          >
            {LANGUAGES.map((lang, index) => {
              const selected = lang.code === current.code;
              return (
                <button
                  key={lang.code}
                  ref={(el) => {
                    optionRefs.current[index] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  tabIndex={activeIndex === index ? 0 : -1}
                  lang={lang.code}
                  dir={lang.code === "ar" ? "rtl" : "ltr"}
                  onClick={() => select(lang.code)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm font-medium transition-colors ${
                    selected
                      ? "bg-[#EACF95]/[0.12] text-[#EACF95]"
                      : "text-[#F4EFE6]/85 hover:bg-white/[0.07] hover:text-[#F4EFE6]"
                  }`}
                >
                  <span aria-hidden="true" className={`fi fi-${lang.flag} rounded-[2px] text-[15px]`} />
                  <span className="flex-1">{lang.name}</span>
                  {selected && <Check size={14} aria-hidden="true" className="shrink-0 text-[#EACF95]" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
