import React, { useState, useEffect, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DarkModeProvider } from "./contexts/DarkModeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import VideoInterview from "./components/VideoInterview";
import LeadershipPhilosophy from "./components/LeadershipPhilosophy";
import AreasOfExpertise from "./components/AreasOfExpertise";
import CareerTimeline from "./components/CareerTimeline";
import ExecutiveCTA from "./components/ExecutiveCTA";
import Footer from "./components/Footer";
import FloatingSocial from "./components/FloatingSocial";
import WhatsAppButton from "./components/WhatsAppButton";

import ThoughtLeadershipPreview from "./components/ThoughtLeadershipPreview";
import MediaSpeakingPreview from "./components/MediaSpeakingPreview";
import SpeakingPreview from "./components/SpeakingPreview";
import Newsletter from "./components/Newsletter";
import FeaturedQuote from "./components/FeaturedQuote";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const LeadershipPage = lazy(() => import("./pages/LeadershipPage"));
const BoardAdvisoryPage = lazy(() => import("./pages/BoardAdvisoryPage"));
const SpeakingPage = lazy(() => import("./pages/SpeakingPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const InsightsPage = lazy(() => import("./pages/InsightsPage"));
const TransformationProjectsPage = lazy(() => import("./pages/TransformationProjectsPage"));
const IndustriesPage = lazy(() => import("./pages/IndustriesPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const PodcastPage = lazy(() => import("./pages/PodcastPage"));
const VideoLibraryPage = lazy(() => import("./pages/VideoLibraryPage"));
const InvestorRelationsPage = lazy(() => import("./pages/InvestorRelationsPage"));
const ImpactReportsPage = lazy(() => import("./pages/ImpactReportsPage"));
const InsightDetailPage = lazy(() => import("./pages/InsightDetailPage"));

import "./fonts.css";

/** Several legacy Cloudinary assets are no longer published.
 *  Flag failed <img> elements so their wrapper renders as a branded plate
 *  instead of a broken-image icon. */
function markMissingImage(img: HTMLImageElement) {
  if (img.dataset.fallbackDone === "1") return;
  const parent = img.parentElement;
  if (!parent) return;
  img.dataset.fallbackDone = "1";
  img.classList.add("img-missing");
  const rect = parent.getBoundingClientRect();
  const imgRect = img.getBoundingClientRect();
  const w = Math.max(rect.width, imgRect.width);
  const h = Math.max(rect.height, imgRect.height);
  // Full-width inline images can collapse vertically before failing, so treat
  // wide fluid images as plates too (their wrapper grows to the plate height).
  const fluid = img.classList.contains("w-full");
  const wide = w >= 140 && (h >= 90 || (fluid && w >= 260));
  if (wide) {
    parent.classList.add("img-missing-wrap");
  } else {
    parent.classList.add("img-missing-mini");
  }
}

function sweepImages() {
  document.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
      markMissingImage(img);
    }
  });
}

// Error Boundary Component
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_error: any) {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#07182B] text-white">
          <div className="text-center p-8 max-w-md">
            <div className="brand-monogram mx-auto mb-6">CO</div>
            <h1 className="text-2xl font-serif mb-4">Something went wrong</h1>
            <p className="text-white/60 mb-6 text-sm leading-relaxed">We're sorry for the inconvenience. Please try refreshing the page.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-gold"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

type Page = 'home' | 'about' | 'leadership' | 'transformation' | 'industries' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'podcast' | 'videos' | 'investors' | 'reports';

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function PageLoader() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[rgb(var(--c-paper))]">
      <div className="flex flex-col items-center gap-5">
        <div className="brand-monogram" aria-hidden="true">CO</div>
        <div className="w-40 h-px bg-[rgb(var(--c-line))] overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-[#CDA65C] animate-pulse" />
        </div>
        <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-[rgb(var(--c-muted))]">Loading</p>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!(window as any).YT && !(window as any).__ytApiLoading) {
      (window as any).__ytApiLoading = true;
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  // Global image fallback handling
  useEffect(() => {
    const onError = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target && target.tagName === "IMG") {
        markMissingImage(target as HTMLImageElement);
      }
    };
    document.addEventListener("error", onError, true);
    const t1 = setTimeout(sweepImages, 500);
    const t2 = setTimeout(sweepImages, 1500);
    const t3 = setTimeout(sweepImages, 3500);
    return () => {
      document.removeEventListener("error", onError, true);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [currentPage, isLoading]);

  const [viewingPostId, setViewingPostId] = useState<number | null>(null);
  const [viewingInsight, setViewingInsight] = useState<any>(null);

  const handleNavigate = (page: Page) => {
    setViewingPostId(null);
    setViewingInsight(null);
    setCurrentPage(page);
  };

  const handleViewInsight = (article: any) => {
    setViewingInsight(article);
    setCurrentPage('insights');
  };

  const handleBackToInsights = () => {
    setViewingInsight(null);
  };

  useEffect(() => {
    if (currentPage === 'contact') {
      const timer = setTimeout(() => {
        document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(timer);
    }
    const isDetailView = viewingPostId || viewingInsight;
    if (isDetailView) {
      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 50);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentPage, viewingPostId, viewingInsight]);

  const handleViewPost = (id: number) => {
    setViewingPostId(id);
  };

  const handleBackToBlog = () => {
    setViewingPostId(null);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#07182B] flex items-center justify-center overflow-hidden blueprint">
        <div className="absolute inset-0 adinkra opacity-[0.06] mix-blend-screen" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center px-6"
        >
          <div className="brand-monogram !w-14 !h-14 !text-xl mb-7" aria-hidden="true">CO</div>
          <div className="w-48 h-[1px] bg-white/10 overflow-hidden relative">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-[#EACF95]"
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="font-mono text-white/50 text-[10px] tracking-[0.34em] uppercase mt-5"
          >
            Loading
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <DarkModeProvider>
      <ErrorBoundary>
        <div className="min-h-screen bg-[rgb(var(--c-paper))] text-[rgb(var(--c-ink))] font-sans transition-colors duration-300">
          <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
          
          <AnimatePresence mode="wait">
            {currentPage === 'home' && (
              <PageTransition key="home">
                <main role="main">
                  <Hero onNavigate={handleNavigate} />
                  <VideoInterview />
                  <LeadershipPhilosophy />
                  <AreasOfExpertise />
                  <CareerTimeline />
                  <ThoughtLeadershipPreview onNavigate={handleNavigate} />
                  <MediaSpeakingPreview onNavigate={handleNavigate} />
                  <SpeakingPreview onNavigate={handleNavigate} />
                  <FeaturedQuote />
                  <Newsletter />
                  <ExecutiveCTA onNavigate={handleNavigate} />
                </main>
              </PageTransition>
            )}
            
            <Suspense fallback={<PageLoader />}>
              {currentPage === 'about' && (
                <PageTransition key="about">
                  <AboutPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {currentPage === 'leadership' && (
                <PageTransition key="leadership">
                  <LeadershipPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {currentPage === 'board' && (
                <PageTransition key="board">
                  <BoardAdvisoryPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {currentPage === 'speaking' && (
                <PageTransition key="speaking">
                  <SpeakingPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {currentPage === 'contact' && (
                <PageTransition key="contact">
                  <ContactPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {currentPage === 'insights' && !viewingInsight && (
                <PageTransition key="insights">
                  <InsightsPage onViewArticle={handleViewInsight} />
                </PageTransition>
              )}

              {currentPage === 'insights' && viewingInsight && (
                <PageTransition key="insightDetail">
                  <InsightDetailPage article={viewingInsight} onBack={handleBackToInsights} />
                </PageTransition>
              )}

              {currentPage === 'transformation' && (
                <PageTransition key="transformation">
                  <TransformationProjectsPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {currentPage === 'industries' && (
                <PageTransition key="industries">
                  <IndustriesPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {currentPage === 'blog' && !viewingPostId && (
                <PageTransition key="blog">
                  <BlogPage onNavigate={handleNavigate} onViewPost={handleViewPost} />
                </PageTransition>
              )}

              {currentPage === 'blog' && viewingPostId && (
                <PageTransition key="blogPost">
                  <BlogPostPage postId={viewingPostId} onBack={handleBackToBlog} onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {currentPage === 'podcast' && (
                <PageTransition key="podcast">
                  <PodcastPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {currentPage === 'videos' && (
                <PageTransition key="videos">
                  <VideoLibraryPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {currentPage === 'investors' && (
                <PageTransition key="investors">
                  <InvestorRelationsPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {currentPage === 'reports' && (
                <PageTransition key="reports">
                  <ImpactReportsPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
            </Suspense>
          </AnimatePresence>
          
          <FloatingSocial />
          <WhatsAppButton />
          
          <Footer onNavigate={handleNavigate} />
        </div>
      </ErrorBoundary>
    </DarkModeProvider>
  );
}
