import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WhatsAppModal({ isOpen, onClose }: WhatsAppModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Focus management for modal
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;

      const timer = setTimeout(() => {
        const firstInput = modalRef.current?.querySelector('input[type="text"]');
        if (firstInput) {
          (firstInput as HTMLInputElement).focus();
        }
      }, 100);

      document.body.style.overflow = 'hidden';

      return () => {
        clearTimeout(timer);
        if (previousActiveElement.current) {
          previousActiveElement.current.focus();
        }
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscapeKey);
      return () => document.removeEventListener('keydown', handleEscapeKey);
    }
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello, I'm ${name}.\nPhone: ${phone}\nEmail: ${email}\n\nI'd like to connect with you.`
    );
    window.open(`https://wa.me/233244783099?text=${message}`, "_blank");
    setName("");
    setPhone("");
    setEmail("");
    onClose();
  };

  const inputClass = "w-full px-4 py-3 bg-white/[0.04] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-[#EACF95]/60 focus:ring-1 focus:ring-[#EACF95]/25 transition-all text-sm";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#04111F]/75 backdrop-blur-sm"
          />
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative w-full sm:max-w-md mx-0 sm:mx-4 bg-[#07182B] border border-[#EACF95]/25 shadow-2xl overflow-hidden blueprint"
            role="dialog"
            aria-modal="true"
            aria-label="Connect on WhatsApp"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#25D366] via-[#EACF95] to-[#25D366]" />
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 text-white/50 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3.5 mb-7">
                <span className="flex items-center justify-center w-11 h-11 bg-[#25D366]/15 border border-[#25D366]/30">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#25D366]" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.823 0 00-3.48-8.413z" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-serif text-white leading-snug">Connect on WhatsApp</h3>
                  <p className="text-white/45 text-xs mt-0.5">Share your details to start a conversation</p>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-white/55 font-mono text-[10px] tracking-[0.16em] uppercase mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-white/55 font-mono text-[10px] tracking-[0.16em] uppercase mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-white/55 font-mono text-[10px] tracking-[0.16em] uppercase mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-[#04210f] font-semibold text-[12px] uppercase tracking-[0.14em] transition-colors"
                >
                  Start Conversation
                </button>
              </form>
              <p className="text-white/30 text-[11px] text-center mt-4">
                You'll be redirected to WhatsApp Web to continue
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
