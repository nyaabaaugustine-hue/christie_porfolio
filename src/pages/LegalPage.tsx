import { motion } from "framer-motion";
import { ArrowLeft, Mail } from "lucide-react";

type Page = "home" | "contact" | "privacy" | "terms";

interface LegalPageProps {
  kind: "privacy" | "terms";
  onNavigate: (page: Page) => void;
}

const content = {
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro:
      "This website is the personal portfolio of Christiana Akua Feyie Yeboaa Okyere. This policy explains what happens to your information when you use the site.",
    sections: [
      {
        heading: "What this site collects",
        body: [
          "The site does not collect personal data on its own. It does not use tracking cookies or advertising tools.",
          "The site remembers your light or dark mode choice and your language in your browser. This information stays on your device and is not sent to us.",
        ],
      },
      {
        heading: "The contact form",
        body: [
          "When you use the contact form, your email app opens with your message ready to send. Your message reaches Christiana only when you press Send there.",
          "Your email address and message are used only to reply to your inquiry. We do not sell or share them.",
        ],
      },
      {
        heading: "Booking a call",
        body: [
          "If you book a call through a scheduling service, that service handles your name, email and chosen time under its own privacy policy.",
        ],
      },
      {
        heading: "Links to other websites",
        body: [
          "This site links to other services, such as LinkedIn, YouTube, Instagram, TikTok, WhatsApp and Gmail. Those services follow their own privacy rules.",
        ],
      },
      {
        heading: "Your questions",
        body: [
          "To ask about your data or request a change, email christie@smic360.com. You can also ask for a copy of any message you sent, or ask us to delete it.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms of Service",
    intro:
      "These terms apply when you use the website of Christiana Akua Feyie Yeboaa Okyere. By using the site, you agree to them.",
    sections: [
      {
        heading: "Use of content",
        body: [
          "The content on this website is provided for general information about Christiana Akua Feyie Yeboaa Okyere and her work.",
          "Please do not copy or reuse the text, images or logo without written permission. You may share links to pages on this site.",
        ],
      },
      {
        heading: "Information and advice",
        body: [
          "Information on this site may change at any time without notice. Check important details before you rely on them.",
          "Nothing on this site is a promise of results, an offer to sell securities, or professional advice.",
        ],
      },
      {
        heading: "Links to other websites",
        body: [
          "External links are provided for convenience. Christiana is not responsible for the content, security or privacy rules of other websites. If you book a call or send a message through another service, its own terms apply.",
        ],
      },
      {
        heading: "Questions",
        body: [
          "Questions about these terms can go to christie@smic360.com.",
        ],
      },
    ],
  },
} as const;

export default function LegalPage({ kind, onNavigate }: LegalPageProps) {
  const page = content[kind];

  return (
    <main id="main-content" className="pt-20">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#07182B] text-[#F4EFE6]">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/background-pattern.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top opacity-[0.07]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 70% at 80% 30%, rgba(205,166,92,0.16), transparent 65%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07182B]/60 via-[#07182B]/70 to-[#07182B]" />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 lg:px-12 pt-14 pb-14 lg:pt-20 lg:pb-20">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#EACF95]/25 bg-[#0D2942]/70 px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CDA65C]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#EACF95] font-medium">
              {page.eyebrow}
            </span>
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#F4EFE6] tracking-tight mb-4">
            {page.title}
          </h1>
          <p className="text-[#B2BDCA] text-base sm:text-lg leading-relaxed max-w-2xl">
            {page.intro}
          </p>
        </div>
        <div className="relative h-px bg-gradient-to-r from-transparent via-[#EACF95]/25 to-transparent" />
      </section>

      {/* Text */}
      <section className="py-16 lg:py-24 bg-[#F4EFE6]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="rounded-[1.5rem] border border-[#07182B]/10 bg-white p-7 sm:p-10 lg:p-12 shadow-xl shadow-black/5"
          >
            <div className="space-y-9">
              {page.sections.map((section) => (
                <div key={section.heading}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="h-px w-6 bg-[#CDA65C]" aria-hidden="true" />
                    <h2 className="font-serif text-2xl text-[#07182B]">{section.heading}</h2>
                  </div>
                  <div className="space-y-3 sm:pl-9">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-gray-700 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[#07182B]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <button
                onClick={() => onNavigate("home")}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#07182B] hover:text-[#8A6526] transition-colors"
              >
                <ArrowLeft size={16} />
                Back to home
              </button>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=christie%40smic360.com&su=Question%20about%20the%20website"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#CDA65C] text-[#07182B] px-5 py-2.5 text-sm font-semibold hover:bg-[#EACF95] transition-colors"
              >
                <Mail size={15} />
                Email a question
              </a>
            </div>
          </motion.article>

          <p className="text-center text-xs text-gray-500 mt-6">Last updated: December 2026</p>
        </div>
      </section>
    </main>
  );
}
