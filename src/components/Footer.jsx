import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { SocialLinks } from './SocialLinks';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function Footer({ isCaseStudyPage = false, onNavigateHome }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    if (isCaseStudyPage && onNavigateHome) {
      onNavigateHome('home');
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-[#2563EB]/20 bg-white px-5 py-8 transition-colors duration-300 dark:border-[#FDBF05]/25 dark:bg-[#020024] sm:px-8">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-6">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          {/* Identity & DR Monogram */}
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[13px] font-bold tracking-wider text-[#1D4ED8] dark:border-[#FDBF05]/45 dark:bg-[#FDBF05]/15 dark:text-[#FDBF05]">
              {profile.personal.monogram}
            </span>
            <div>
              <p className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {profile.personal.fullName}
              </p>
              <p className="text-[13px] text-[#475569] dark:text-[#CBD5E1]">
                {profile.personal.primaryRole}
              </p>
            </div>
          </div>

          {/* Socials + Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            <SocialLinks size="sm" />

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 text-[13px] font-medium text-[#334155] transition-all duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] dark:border-white/15 dark:bg-[#020019] dark:text-[#CBD5E1] dark:hover:border-[#FDBF05] dark:hover:bg-[#FDBF05]/15 dark:hover:text-[#FFD13B]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B] dark:border-white/[0.08] dark:text-[#94A3B8]">
          &copy; {currentYear} {profile.personal.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
