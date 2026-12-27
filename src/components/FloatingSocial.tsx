import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, X } from "lucide-react";
import { socialLinks } from "../data/social";

export default function FloatingSocial() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[10.25rem] right-0 flex flex-col gap-2.5 rounded-2xl border border-[#EACF95]/20 bg-[#07182B]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-md max-h-[calc(100dvh-12.5rem)] overflow-y-auto"
            style={{ gap: "clamp(8px, 1.6vh, 14px)" }}
            role="menu"
            aria-label="Social links"
          >
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ delay: index * 0.03 }}
                  className="flex items-center justify-between gap-6 min-h-[44px] px-4 py-2.5 rounded-full bg-[#0D2942] text-[#F4EFE6] border border-[#EACF95]/15 hover:border-[#CDA65C]/60 hover:text-[#EACF95] transition-colors"
                  aria-label={link.label}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-xs font-medium whitespace-nowrap tracking-wide">{link.label}</span>
                  <Icon size={16} strokeWidth={1.8} />
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.92 }}
        className="w-14 h-14 rounded-full bg-[#CDA65C] text-[#07182B] flex items-center justify-center shadow-xl shadow-black/30 ring-1 ring-[#EACF95]/40 hover:bg-[#EACF95] transition-colors"
        aria-label={isOpen ? "Close social links" : "Open social links"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={22} /> : <Share2 size={22} />}
      </motion.button>
    </div>
  );
}
