import { ArrowRight } from "lucide-react";

type Page = "home" | "about" | "leadership" | "board" | "speaking" | "contact" | "insights" | "transformation" | "industries" | "blog" | "podcast" | "videos" | "investors" | "reports";

interface NotFoundPageProps {
  onNavigate: (page: Page) => void;
}

const helpfulLinks: { label: string; page: Page }[] = [
  { label: "About", page: "about" },
  { label: "Leadership", page: "leadership" },
  { label: "Insights", page: "insights" },
  { label: "Contact", page: "contact" },
];

export default function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <main id="main-content" className="min-h-screen bg-[#07182B] text-[#F4EFE6] flex items-center justify-center px-6 pt-28 pb-20">
      <div className="max-w-2xl text-center">
        <p className="flex items-center justify-center gap-3 text-[#EACF95] text-[11px] uppercase tracking-[0.28em] font-medium mb-6">
          <span className="h-px w-8 bg-[#CDA65C]" aria-hidden="true" />
          Error 404
          <span className="h-px w-8 bg-[#CDA65C]" aria-hidden="true" />
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-[#F4EFE6] mb-6">
          This page has <span className="italic text-[#EACF95]">moved on.</span>
        </h1>
        <p className="text-[#B2BDCA] text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-9">
          The page you are looking for is not here. Use the links below to find your way around.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <button
            onClick={() => onNavigate("home")}
            className="px-7 py-4 rounded-full bg-[#CDA65C] text-[#07182B] font-semibold text-sm tracking-wide hover:bg-[#EACF95] transition-colors flex items-center justify-center gap-2"
          >
            Back to home
            <ArrowRight size={17} />
          </button>
          <button
            onClick={() => onNavigate("contact")}
            className="px-7 py-4 rounded-full border border-[#EACF95]/35 text-[#F4EFE6] font-semibold text-sm tracking-wide hover:bg-[#EACF95]/10 hover:border-[#EACF95]/60 transition-colors"
          >
            Start a conversation
          </button>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {helpfulLinks.map((link) => (
            <li key={link.page}>
              <button
                onClick={() => onNavigate(link.page)}
                className="text-sm text-[#B2BDCA] hover:text-[#EACF95] transition-colors"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
