import { motion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { AnimatedRole } from './AnimatedRole';
import { HeroProfileShowcase } from './HeroProfileShowcase';
import { SocialLinks } from './SocialLinks';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

function HeroBackdropGeometry({ reducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      <svg
        className="h-[116%] w-[116%] max-w-none opacity-80"
        viewBox="0 0 602 602"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g opacity="0.22">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M201.337 87.437C193.474 79.5738 180.725 79.5738 172.862 87.437L87.437 172.862C79.5739 180.725 79.5739 193.474 87.437 201.337L400.663 514.563C408.526 522.426 421.275 522.426 429.138 514.563L514.563 429.138C522.426 421.275 522.426 408.526 514.563 400.663L201.337 87.437Z"
            stroke="url(#bg_rad_1)"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M321.174 52.874C310.054 41.7538 292.025 41.7538 280.905 52.874L52.8741 280.905C41.7539 292.025 41.7539 310.054 52.8741 321.174L280.905 549.205C292.025 560.325 310.054 560.325 321.174 549.205L549.205 321.174C560.325 310.054 560.325 292.025 549.205 280.905L321.174 52.874Z"
            stroke="url(#bg_rad_2)"
          />
        </g>

        {!reducedMotion && (
          <g>
            <path d="M170 432L206 396" stroke="url(#streak_b)" strokeWidth="1.5" strokeLinecap="round">
              <animateMotion dur="12s" repeatCount="indefinite" path="M0,0 L180,-180" />
            </path>
            <path d="M420 130L392 158" stroke="url(#streak_s)" strokeWidth="1.5" strokeLinecap="round">
              <animateMotion dur="15s" repeatCount="indefinite" path="M0,0 L-160,160" />
            </path>
          </g>
        )}

        <defs>
          <radialGradient
            id="bg_rad_1"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(301 301) rotate(90) scale(301)"
          >
            <stop stopColor="#64748B" />
            <stop offset="1" stopColor="#64748B" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="bg_rad_2"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(301 301) rotate(90) scale(301)"
          >
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="streak_b" x1="170" y1="432" x2="206" y2="396">
            <stop stopColor="#2563EB" stopOpacity="0" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="streak_s" x1="420" y1="130" x2="392" y2="158">
            <stop stopColor="#0EA5E9" stopOpacity="0" />
            <stop offset="1" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Hero({ resumeAvailable = false, onNavigateSection, onNotice }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { hero, resume } = profile;

  const staggerParent = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const staggerItem = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const handleViewProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById(hero.primaryCta.targetId);
    if (target) {
      onNavigateSection?.(hero.primaryCta.targetId);
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleDownloadResume = (e) => {
    if (!resumeAvailable) {
      e.preventDefault();
      onNotice?.(resume.missingNotice);
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="hero-clip scroll-mt-20 relative flex min-h-[calc(100svh-80px)] items-start overflow-hidden bg-white px-5 pt-3 pb-10 transition-colors duration-300 dark:bg-[#020024] sm:px-8 sm:pt-8 sm:pb-12 lg:min-h-[calc(100vh-80px)] lg:items-center lg:py-16"
    >
      {/* Subtle 3D dot-grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Subtle floating 3D ambient glow orbs */}
      <div
        aria-hidden="true"
        className="animate-float-orb pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#3B82F6]/15 blur-[70px] dark:bg-[#FDBF05]/10"
      />
      <div
        aria-hidden="true"
        className="animate-float-orb pointer-events-none absolute right-[8%] top-[18%] h-80 w-80 rounded-full bg-[#0EA5E9]/15 blur-[80px] dark:bg-[#38BDF8]/15"
        style={{ animationDelay: '-5s' }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center justify-between gap-4 sm:gap-6 lg:flex-row lg:gap-10">
        {/* Left Side: Staggered Introduction */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="visible"
          className="order-2 flex w-full flex-col items-center text-center lg:order-1 lg:max-w-[560px] lg:items-start lg:text-left"
        >
          <motion.p
            variants={staggerItem}
            className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05] min-[400px]:text-[12px] sm:mb-2.5 sm:text-[13px] lg:text-[14px]"
          >
            {hero.greeting}
          </motion.p>

          <motion.h1
            variants={staggerItem}
            className="text-[28px] font-bold leading-[1.2] text-[#0F172A] dark:text-[#F8FAFC] min-[390px]:text-[30px] min-[420px]:text-[33px] sm:text-[42px] lg:text-[50px] lg:leading-[64px]"
          >
            {hero.heading}
          </motion.h1>

          <motion.div
            variants={staggerItem}
            className="mt-1.5 flex min-h-[54px] w-full flex-wrap content-start items-baseline justify-center gap-x-2 gap-y-0.5 text-[16px] font-semibold leading-[1.45] text-[#0F172A] dark:text-[#F8FAFC] min-[400px]:text-[17px] sm:mt-2 sm:min-h-[64px] sm:text-[23px] lg:mt-2.5 lg:min-h-[54px] lg:flex-nowrap lg:items-center lg:justify-start lg:whitespace-nowrap lg:text-[26px] lg:leading-[54px]"
          >
            <span className="shrink-0">{hero.rolePrefix}</span>
            <AnimatedRole roles={hero.animatedRoles} />
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="mt-1.5 mb-6 max-w-[520px] text-[14.5px] leading-[24px] text-[#475569] dark:text-[#CBD5E1] min-[400px]:text-[15px] min-[400px]:leading-[25px] sm:mt-2.5 sm:mb-7 sm:text-[18px] sm:leading-[30px] lg:mt-3 lg:mb-9 lg:text-[20px] lg:leading-[32px]"
          >
            {hero.description}
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="grid w-full max-w-[360px] grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-row sm:gap-4"
          >
            <a
              href={`#${hero.primaryCta.targetId}`}
              onClick={handleViewProjects}
              className="btn-reference-primary inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full px-3.5 py-3 text-[13px] font-semibold text-white min-[400px]:text-[14px] sm:px-8 sm:py-4 sm:text-[17px]"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
            </a>

            <a
              href={resumeAvailable ? resume.url : '#resume-unavailable'}
              download={resumeAvailable ? resume.fileName : undefined}
              onClick={handleDownloadResume}
              aria-disabled={!resumeAvailable}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 py-3 text-[13px] font-semibold text-[#0F172A] transition-all duration-300 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] dark:border-white/20 dark:bg-[#020019] dark:text-[#F8FAFC] dark:hover:border-[#FDBF05] dark:hover:bg-[#FDBF05]/10 dark:hover:text-[#FFD13B] min-[400px]:text-[14px] sm:px-7 sm:py-4 sm:text-[17px]"
            >
              <Download className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#FDBF05] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{hero.secondaryCta.label}</span>
            </a>
          </motion.div>

          <motion.div variants={staggerItem} className="mt-5 sm:mt-6 lg:mt-7">
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* Right Side: Interactive 3D Profile & Skills Showcase */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative order-1 flex w-full items-center justify-center lg:order-2 lg:max-w-[450px]"
        >
          <HeroBackdropGeometry reducedMotion={prefersReducedMotion} />
          <HeroProfileShowcase />
        </motion.div>
      </div>
    </section>
  );
}
