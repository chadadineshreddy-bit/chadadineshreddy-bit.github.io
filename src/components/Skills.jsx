import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SkillIcon } from './SkillIcon';
import { Tilt3DCard } from './Tilt3DCard';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function Skills() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { skills } = profile;

  const headerAnim = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-[#E2E8F0] bg-white px-5 py-16 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#020024] sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <motion.div {...headerAnim} className="mb-10 max-w-[640px] sm:mb-12">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#FDBF05]">
            {skills.label}
          </p>
          <h2
            id="skills-heading"
            className="text-[28px] font-bold leading-[1.22] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[36px] lg:text-[42px]"
          >
            {skills.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#475569] dark:text-[#CBD5E1] sm:text-[16px]">
            {skills.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.categories.map((category, idx) => (
            <motion.div
              key={category.id}
              {...(prefersReducedMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.15 },
                    transition: {
                      duration: 0.45,
                      delay: Math.min(idx * 0.06, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    },
                  })}
              className="h-full"
            >
              <Tilt3DCard
                maxTilt={4}
                className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 hover:border-[#93C5FD] hover:shadow-[0_16px_34px_-14px_rgba(37,99,235,0.2)] dark:border-white/10 dark:bg-[#020019] dark:hover:border-[#FDBF05]/45"
              >
                <h3 className="mb-4 text-[17px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {category.title}
                </h3>

                <ul className="flex flex-wrap gap-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-[13.5px] font-medium text-[#0F172A] transition-colors duration-200 hover:border-[#2563EB]/50 dark:border-white/10 dark:bg-[#020024] dark:text-[#E2E8F0] dark:hover:border-[#FDBF05]/60 sm:text-[14px]"
                    >
                      <SkillIcon iconKey={item.iconKey} />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
