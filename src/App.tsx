import React, { useState, useEffect, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DarkModeProvider } from "./contexts/DarkModeContext";
import { pagePaths, pathToPage, pageMeta, notFoundMeta } from "./routes";
import NotFoundPage from "./pages/NotFoundPage";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PremiumNewsCard from "./components/PremiumNewsCard";
import VideoInterview from "./components/VideoInterview";
import LeadershipPhilosophy from "./components/LeadershipPhilosophy";
import AreasOfExpertise from "./components/AreasOfExpertise";
import CareerTimeline from "./components/CareerTimeline";
import ExecutiveCTA from "./components/ExecutiveCTA";
import Partners from "./components/Partners";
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
const LegalPage = lazy(() => import("./pages/LegalPage"));

import "./fonts.css";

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
          <div className="text-center p-8">
            <h1 className="text-2xl font-serif mb-4">Something went wrong</h1>
            <p className="text-white/60 mb-6">We're sorry for the inconvenience. Please try refreshing the page.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#CDA65C] text-[#07182B] rounded-lg font-semibold hover:bg-[#B88B45] transition-colors"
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

type Page = 'home' | 'about' | 'leadership' | 'transformation' | 'industries' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog' | 'podcast' | 'videos' | 'investors' | 'reports' | 'privacy' | 'terms';

function readPageFromPath(): Page | null {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return pathToPage[path] ?? null;
}

function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
      style={{ 
        x: position.x - 8, 
        y: position.y - 8,
        backgroundColor: isHovering ? '#CDA65C' : 'white',
      }}
      animate={{
        scale: isHovering ? 2 : 1,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
    />
  );
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="w-12 h-12 border-2 border-[#CDA65C]/20 border-t-[#CDA65C] rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-[#CDA65C] rounded-full animate-pulse" />
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400 text-xs tracking-widest uppercase">Loading</p>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-[#CDA65C]/30 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-1 h-1 bg-[#CDA65C]/30 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-1 h-1 bg-[#CDA65C]/30 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [initialPage] = useState<Page | null>(() => readPageFromPath());
  const [currentPage, setCurrentPage] = useState<Page>(initialPage ?? 'home');
  const [notFound, setNotFound] = useState<boolean>(initialPage === null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!(window as any).YT && !(window as any).__ytApiLoading) {
      (window as any).__ytApiLoading = true;
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  const [viewingPostId, setViewingPostId] = useState<number | null>(null);
  const [viewingInsight, setViewingInsight] = useState<any>(null);

  const handleNavigate = (page: Page) => {
    setViewingPostId(null);
    setViewingInsight(null);
    setNotFound(false);
    const path = pagePaths[page];
    if (window.location.pathname !== path) {
      window.history.pushState({ page }, "", path);
    }
    setCurrentPage(page);
  };

  // Keep the page in step with the browser Back and Forward buttons.
  useEffect(() => {
    const onPopState = () => {
      const page = readPageFromPath();
      setViewingPostId(null);
      setViewingInsight(null);
      if (page) {
        setNotFound(false);
        setCurrentPage(page);
      } else {
        setNotFound(true);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Give each page its own tab title and search description.
  useEffect(() => {
    const meta = notFound ? notFoundMeta : pageMeta[currentPage];
    document.title = meta.title;
    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute("content", meta.description);
  }, [currentPage, notFound]);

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
        window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      }, 50);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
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
      <div className="fixed inset-0 bg-[#07182B] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #CDA65C 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 1] }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute w-[300px] h-[300px] rounded-full bg-[#CDA65C]/5 blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center relative z-10"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-16 h-[1px] bg-[#CDA65C] mx-auto mb-8 origin-center"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-serif text-5xl sm:text-6xl text-[#F4EFE6] tracking-wide mb-8"
          >
            Christiana (Akua Feyie)
          </motion.p>

          <div className="flex flex-col items-center gap-3">
            <div className="w-48 h-[1px] bg-white/10 overflow-hidden relative">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#CDA65C]"
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.5, 1] }}
              transition={{ duration: 1.5, delay: 0.8, repeat: Infinity, repeatDelay: 0.5 }}
              className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-medium"
            >
              Loading
            </motion.p>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="w-16 h-[1px] bg-[#CDA65C] mx-auto mt-8 origin-center"
          />
        </motion.div>
      </div>
    );
  }

  const activePage: Page | null = notFound ? null : currentPage;

  return (
    <DarkModeProvider>
      <ErrorBoundary>
        <div className="min-h-screen bg-[#F4EFE6] font-sans dark:bg-[#07182B] dark:text-[#F4EFE6] transition-colors duration-300">
          <CustomCursor />
          <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
          
          <AnimatePresence mode="sync">
            {notFound && (
              <PageTransition key="not-found">
                <NotFoundPage onNavigate={handleNavigate} />
              </PageTransition>
            )}
            {activePage === 'home' && (
              <PageTransition key="home">
                <main role="main" id="main-content">
                  <Hero onNavigate={handleNavigate} />
                  <PremiumNewsCard onNavigate={handleNavigate} />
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
                  <Partners />
                </main>
              </PageTransition>
            )}
            
            <Suspense fallback={<PageLoader />}>
              {activePage === 'about' && (
                <PageTransition key="about">
                  <AboutPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {activePage === 'leadership' && (
                <PageTransition key="leadership">
                  <LeadershipPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {activePage === 'board' && (
                <PageTransition key="board">
                  <BoardAdvisoryPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {activePage === 'speaking' && (
                <PageTransition key="speaking">
                  <SpeakingPage onNavigate={handleNavigate} />
                </PageTransition>
              )}
              
              {activePage === 'contact' && (
                <PageTransition key="contact">
                  <ContactPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'insights' && !viewingInsight && (
                <PageTransition key="insights">
                  <InsightsPage onViewArticle={handleViewInsight} />
                </PageTransition>
              )}

              {activePage === 'insights' && viewingInsight && (
                <PageTransition key="insightDetail">
                  <InsightDetailPage article={viewingInsight} onBack={handleBackToInsights} />
                </PageTransition>
              )}

              {activePage === 'transformation' && (
                <PageTransition key="transformation">
                  <TransformationProjectsPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'industries' && (
                <PageTransition key="industries">
                  <IndustriesPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'blog' && !viewingPostId && (
                <PageTransition key="blog">
                  <BlogPage onNavigate={handleNavigate} onViewPost={handleViewPost} />
                </PageTransition>
              )}

              {activePage === 'blog' && viewingPostId && (
                <PageTransition key="blogPost">
                  <BlogPostPage postId={viewingPostId} onBack={handleBackToBlog} onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'podcast' && (
                <PageTransition key="podcast">
                  <PodcastPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'videos' && (
                <PageTransition key="videos">
                  <VideoLibraryPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'investors' && (
                <PageTransition key="investors">
                  <InvestorRelationsPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'reports' && (
                <PageTransition key="reports">
                  <ImpactReportsPage onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'privacy' && (
                <PageTransition key="privacy">
                  <LegalPage kind="privacy" onNavigate={handleNavigate} />
                </PageTransition>
              )}

              {activePage === 'terms' && (
                <PageTransition key="terms">
                  <LegalPage kind="terms" onNavigate={handleNavigate} />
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
