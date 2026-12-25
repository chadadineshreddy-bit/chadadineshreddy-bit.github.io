import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CursorGlow } from './components/CursorGlow';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectDetails } from './components/ProjectDetails';
import { ProjectGrid } from './components/ProjectGrid';
import { Skills } from './components/Skills';
import { useResumeAvailability } from './components/useResumeAvailability';
import { useTheme } from './components/useTheme';
import { getProjectBySlug } from './data/projects';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'education', 'contact'];

function normalizePath(pathname) {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const [activeSection, setActiveSection] = useState('home');
  const [pendingSection, setPendingSection] = useState('');
  const [notice, setNotice] = useState('');
  const resumeAvailable = useResumeAvailability();
  const [theme, toggleTheme] = useTheme();

  const isCaseStudyPage = currentPath.startsWith('/projects/');
  const caseStudySlug = isCaseStudyPage ? currentPath.slice('/projects/'.length) : '';
  const activeProject = isCaseStudyPage ? getProjectBySlug(caseStudySlug) : null;

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title per route
  useEffect(() => {
    if (isCaseStudyPage && activeProject) {
      document.title = `${activeProject.title} | Dinesh Reddy Chada`;
    } else if (isCaseStudyPage) {
      document.title = 'Case Study Not Found | Dinesh Reddy Chada';
    } else {
      document.title = 'Dinesh Reddy Chada | Data Analyst Portfolio';
    }
  }, [isCaseStudyPage, activeProject]);

  // Dismiss notices automatically
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 4800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // Highlight Projects in navbar while viewing a case study
  useEffect(() => {
    if (isCaseStudyPage) {
      setActiveSection('projects');
    }
  }, [isCaseStudyPage]);

  // Scroll to target section after returning from a case study route or loading with a hash
  useEffect(() => {
    if (isCaseStudyPage) return;
    const hashTarget = window.location.hash ? window.location.hash.slice(1) : '';
    const targetId = pendingSection || hashTarget;
    if (!targetId) return;

    if (pendingSection) {
      setPendingSection('');
    }

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduced ? 'auto' : 'smooth';

    const raf = requestAnimationFrame(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior });
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [isCaseStudyPage, pendingSection]);

  // Active section scroll spy on home page
  useEffect(() => {
    if (isCaseStudyPage) return;

    const updateActiveOnScroll = () => {
      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atPageBottom) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      const scrollMarker = window.scrollY + 140;
      let current = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveOnScroll);
  }, [isCaseStudyPage]);

  const openCaseStudy = useCallback((slug) => {
    const nextPath = `/projects/${slug}`;
    if (normalizePath(window.location.pathname) !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setCurrentPath(nextPath);
    }
  }, []);

  const navigateToHomeSection = useCallback((sectionId) => {
    const hash = sectionId === 'home' ? '' : `#${sectionId}`;
    window.history.pushState({}, '', `/${hash}`);
    setCurrentPath('/');
    setActiveSection(sectionId);
    setPendingSection(sectionId);
  }, []);

  return (
    <div className="relative min-h-screen bg-white text-[#0F172A] transition-colors duration-300 dark:bg-[#020024] dark:text-[#F8FAFC]">
      <CursorGlow />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-white dark:focus:bg-[#FDBF05] dark:focus:text-[#020019]"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        isCaseStudyPage={isCaseStudyPage}
        resumeAvailable={resumeAvailable}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectSection={setActiveSection}
        onNavigateToSection={navigateToHomeSection}
        onNotice={setNotice}
      />

      {isCaseStudyPage ? (
        <ProjectDetails
          project={activeProject}
          onBackToProjects={() => navigateToHomeSection('projects')}
        />
      ) : (
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Hero
            resumeAvailable={resumeAvailable}
            onNavigateSection={setActiveSection}
            onNotice={setNotice}
          />
          <About />
          <Skills />
          <ProjectGrid onOpenCaseStudy={openCaseStudy} />
          <Education />
          <Contact resumeAvailable={resumeAvailable} onNotice={setNotice} />
        </main>
      )}

      <Footer
        isCaseStudyPage={isCaseStudyPage}
        onNavigateHome={navigateToHomeSection}
      />

      {/* Non-intrusive notice (e.g. when resume PDF hasn't been uploaded yet) */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-2.5 rounded-xl border border-[#CBD5E1] bg-white/95 px-4 py-3 text-[13px] text-[#0F172A] shadow-lg backdrop-blur-md dark:border-[#FDBF05]/40 dark:bg-[#020019]/95 dark:text-[#F8FAFC]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
            <span className="leading-relaxed text-[#334155] dark:text-[#CBD5E1]">{notice}</span>
            <button
              type="button"
              onClick={() => setNotice('')}
              aria-label="Dismiss notice"
              className="ml-1 rounded p-0.5 text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#FFD13B]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
