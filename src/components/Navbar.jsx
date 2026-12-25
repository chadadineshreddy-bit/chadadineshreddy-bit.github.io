import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function Navbar({
  activeSection,
  isCaseStudyPage = false,
  resumeAvailable = false,
  theme = 'light',
  onToggleTheme,
  onSelectSection,
  onNavigateToSection,
  onNotice,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNavClick = (item) => {
    setIsOpen(false);

    if (!item.implemented) {
      onNotice?.(`${item.label} section will be added in a future phase.`);
      return;
    }

    onSelectSection(item.id);

    if (isCaseStudyPage && onNavigateToSection) {
      onNavigateToSection(item.id);
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleResumeClick = (e) => {
    if (!resumeAvailable) {
      e.preventDefault();
      setIsOpen(false);
      onNotice?.(profile.resume.missingNotice);
    }
  };

  const isDark = theme === 'dark';
  const themeButtonLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header
      className={`sticky top-0 z-50 h-20 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#E2E8F0]/60 bg-white/30 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#020024]/30'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Brand Name */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (isCaseStudyPage && onNavigateToSection) {
              onSelectSection('home');
              onNavigateToSection('home');
              return;
            }
            handleNavClick(profile.navigation.items[0]);
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }}
          className="inline-flex shrink-0 items-center whitespace-nowrap text-[16px] font-bold tracking-tight text-[#0F172A] transition-colors duration-200 hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:text-[#FFD13B] sm:text-[17px] lg:text-[19px]"
          aria-label={`${profile.personal.fullName} — Home`}
        >
          <span>{profile.personal.fullName}</span>
        </a>

        {/* Right: Navigation Links + Theme Toggle + Resume Button (Desktop & Tablet) */}
        <div className="hidden items-center gap-3 md:flex lg:gap-7">
          <nav aria-label="Primary Navigation" className="flex items-center gap-3 lg:gap-7">
            {profile.navigation.items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[14px] font-medium transition-colors duration-200 lg:text-[16px] ${
                    isActive
                      ? 'text-[#0F172A] dark:text-white'
                      : 'text-[#475569] hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#FFD13B]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'activeNavIndicator'}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#2563EB] dark:bg-[#FDBF05]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 lg:gap-2.5">
            {/* Theme Switcher Button */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeButtonLabel}
              aria-pressed={isDark}
              title={themeButtonLabel}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#334155] transition-all duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:border-white/15 dark:bg-[#020019] dark:text-[#FDBF05] dark:hover:border-[#FFD13B] dark:hover:bg-[#FDBF05]/15 dark:hover:text-[#FFD13B] lg:h-10 lg:w-10"
            >
              {isDark ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <a
              href={resumeAvailable ? profile.resume.url : '#resume-unavailable'}
              download={resumeAvailable ? profile.resume.fileName : undefined}
              onClick={handleResumeClick}
              aria-disabled={!resumeAvailable}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[20px] border-[1.6px] border-[#2563EB] px-3.5 py-1.5 text-[13.5px] font-medium text-[#2563EB] transition-all duration-300 hover:bg-[#2563EB] hover:text-white dark:border-[#FDBF05] dark:text-[#FDBF05] dark:hover:bg-[#FFD13B] dark:hover:text-[#020019] lg:px-5 lg:py-2 lg:text-[15px]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{profile.navigation.resumeLabel}</span>
            </a>
          </div>
        </div>

        {/* Mobile Actions: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeButtonLabel}
            aria-pressed={isDark}
            title={themeButtonLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:bg-[#020019] dark:text-[#FDBF05] dark:hover:border-[#FFD13B] dark:hover:text-[#FFD13B]"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#0F172A] transition-colors hover:bg-[#F1F5F9] hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:bg-white/10 dark:hover:text-[#FFD13B]"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="absolute inset-x-0 top-20 z-40 rounded-b-[20px] border-b border-[#E2E8F0] bg-white/95 px-8 pb-6 pt-4 shadow-[0_14px_30px_rgba(15,23,42,0.08)] backdrop-blur-lg dark:border-white/10 dark:bg-[#020019]/95 dark:shadow-[0_14px_30px_rgba(0,0,0,0.55)] md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {profile.navigation.items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-[16px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#FDBF05]/15 dark:text-[#FFD13B]'
                        : 'text-[#334155] hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#FFD13B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#FDBF05]"
                      />
                    )}
                  </a>
                );
              })}

              <a
                href={resumeAvailable ? profile.resume.url : '#resume-unavailable'}
                download={resumeAvailable ? profile.resume.fileName : undefined}
                onClick={handleResumeClick}
                aria-disabled={!resumeAvailable}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-[20px] bg-[#2563EB] px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#FDBF05] dark:font-semibold dark:text-[#020019] dark:hover:bg-[#FFD13B]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{profile.hero.secondaryCta.label}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
