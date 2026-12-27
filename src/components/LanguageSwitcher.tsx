import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const languages = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const current = languages.find((l) => l.code === i18n.language) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.18em] text-white/60 hover:text-[#EACF95] transition-colors py-1.5 px-2 hover:bg-white/[0.04]"
        aria-label="Language"
        aria-expanded={open}
      >
        <Globe size={13} strokeWidth={1.7} />
        {current.label}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1.5 z-50 bg-[#07182B] border border-[#EACF95]/25 overflow-hidden shadow-2xl min-w-[112px]">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  i18n.changeLanguage(lang.code);
                  setOpen(false);
                }}
                className={`block w-full text-left px-4 py-2.5 font-mono text-[10px] font-medium tracking-[0.18em] transition-colors border-b border-white/[0.05] last:border-b-0 ${
                  i18n.language === lang.code
                    ? "text-[#EACF95] bg-[#EACF95]/10"
                    : "text-white/60 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
