import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, X } from "lucide-react";
import { socialLinks } from "../data/social";

export default function FloatingSocial() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop: vertical sidebar */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col rounded-l-2xl overflow-hidden border-l border-y border-[#eacf95]/20 bg-[#07182B]/90 backdrop-blur-md shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)]">
        {socialLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
              className="group relative flex items-center justify-center w-11 h-11 text-[#dad4c8] hover:text-[#07182B] hover:bg-[#cda65c] transition-colors duration-300 border-b border-[#eacf95]/10 last:border-0"
              aria-label={link.label}
            >
              <Icon size={15} strokeWidth={1.8} />
              <span className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#07182B] border border-white/10 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.2em] uppercase text-[#EACF95] opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                {link.label}
              </span>
            </motion.a>
          );
        })}
      </div>

      {/* Mobile: floating toggle button + expandable social tray */}
      <div className="fixed bottom-5 right-5 z-50 lg:hidden">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              className="absolute bottom-16 right-0 flex flex-col-reverse items-end gap-2.5"
            >
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    className="flex items-center gap-3 rounded-full px-4 py-3 bg-[#07182B]/95 backdrop-blur-md text-white shadow-lg border border-[#eacf95]/25 active:bg-[#cda65c]/20 transition-colors"
                    aria-label={link.label}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase whitespace-nowrap">{link.label}</span>
                    <Icon size={15} strokeWidth={1.8} />
                  </motion.a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.92 }}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f3dcab] via-[#d5ae67] to-[#bb914d] text-[#07182B] flex items-center justify-center ring-1 ring-[#eacf95]/50 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.65)] active:brightness-105 transition-all"
          aria-label={isOpen ? "Close social links" : "Open social links"}
        >
          {isOpen ? <X size={20} /> : <Share2 size={19} />}
        </motion.button>
      </div>
    </>
  );
}
