import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { Tilt3DCard } from './Tilt3DCard';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function About() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { about } = profile;

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-16 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#020019] sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <motion.div {...revealProps} className="mb-10 sm:mb-12">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#FDBF05]">
            {about.label}
          </p>
          <h2
            id="about-heading"
            className="text-[28px] font-bold leading-[1.22] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[36px] lg:text-[42px]"
          >
            {about.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.25fr_0.85fr] lg:gap-12">
          {/* Left: Narrative Introduction */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] },
                })}
            className="space-y-4 text-[15px] leading-[1.8] text-[#475569] dark:text-[#CBD5E1] sm:text-[16px]"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          {/* Right: Compact Profile Information Panel */}
          <motion.aside
            aria-label="Profile overview"
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            <Tilt3DCard
              maxTilt={4}
              className="rounded-2xl border border-[#E2E8F0] border-l-4 border-l-[#2563EB] bg-white p-6 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.08)] hover:border-[#93C5FD] hover:shadow-[0_18px_36px_-14px_rgba(37,99,235,0.2)] dark:border-white/10 dark:border-l-[#FDBF05] dark:bg-[#020024] dark:hover:border-[#FDBF05]/55 sm:p-7"
            >
              <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                Profile Snapshot
              </h3>
              <dl className="divide-y divide-[#E2E8F0] dark:divide-white/[0.07]">
                {about.details.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8] sm:text-[14px]">
                      {item.label}
                    </dt>
                    <dd
                      className={
                        item.highlight
                          ? 'rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[14px] font-semibold text-[#1D4ED8] dark:border-[#FDBF05]/45 dark:bg-[#FDBF05]/15 dark:text-[#FFD13B]'
                          : 'text-right text-[14px] font-medium text-[#0F172A] dark:text-[#F8FAFC] sm:text-[15px]'
                      }
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Tilt3DCard>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
