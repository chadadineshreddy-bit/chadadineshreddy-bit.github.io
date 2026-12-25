import { motion } from 'framer-motion';
import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { Tilt3DCard } from './Tilt3DCard';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function Education() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { education } = profile;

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
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-t border-[#E2E8F0] bg-white px-5 py-16 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#020024] sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <motion.div {...headerAnim} className="mb-10 sm:mb-12">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#FDBF05]">
            {education.label}
          </p>
          <h2
            id="education-heading"
            className="text-[28px] font-bold leading-[1.22] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[36px] lg:text-[42px]"
          >
            {education.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Academic Timeline / Card */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            <h3 className="mb-4 flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.14em] text-[#475569] dark:text-[#CBD5E1]">
              <GraduationCap className="h-4 w-4 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
              <span>Academic Background</span>
            </h3>

            <div className="relative space-y-5 border-l-2 border-[#BFDBFE] pl-6 dark:border-[#FDBF05]/40">
              {education.academic.map((edu) => (
                <article key={edu.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 z-20 h-3.5 w-3.5 rounded-full border-2 border-[#2563EB] bg-white dark:border-[#FDBF05] dark:bg-[#020024]"
                  />
                  <Tilt3DCard
                    maxTilt={3.5}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 hover:border-[#93C5FD] hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.2)] dark:border-white/10 dark:bg-[#020019] dark:hover:border-[#FDBF05]/50"
                  >
                    <h4 className="text-[18px] font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC] sm:text-[19px]">
                      {edu.degree}
                    </h4>

                    <p className="mt-1.5 text-[14px] font-medium text-[#2563EB] dark:text-[#38BDF8] sm:text-[15px]">
                      Specialization: {edu.specialization}
                    </p>

                    <p className="mt-2 text-[14px] text-[#475569] dark:text-[#CBD5E1] sm:text-[15px]">
                      {edu.college}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      {edu.graduation && (
                        <span className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-1 text-[13px] font-medium text-[#0F172A] dark:border-white/15 dark:bg-[#020024] dark:text-[#E2E8F0]">
                          Graduation: {edu.graduation}
                        </span>
                      )}
                      <span className="inline-flex items-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-[13px] font-semibold text-[#1D4ED8] dark:border-[#FDBF05]/45 dark:bg-[#FDBF05]/15 dark:text-[#FFD13B]">
                        CGPA: {edu.cgpa}
                      </span>
                    </div>
                  </Tilt3DCard>
                </article>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            <h3 className="mb-4 flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.14em] text-[#475569] dark:text-[#CBD5E1]">
              <Award className="h-4 w-4 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
              <span>Certifications</span>
            </h3>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {education.certifications.map((cert) => {
                const hasLink = Boolean(
                  cert.verificationUrl && cert.verificationUrl.trim().length > 0
                );
                return (
                  <Tilt3DCard
                    key={cert.id}
                    maxTilt={3.5}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 hover:border-[#93C5FD] hover:shadow-[0_12px_28px_-14px_rgba(37,99,235,0.18)] dark:border-white/10 dark:bg-[#020019] dark:hover:border-[#FDBF05]/45"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] dark:border-[#FDBF05]/40 dark:bg-[#FDBF05]/15 dark:text-[#FDBF05]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[15px] font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                        {cert.issuer}
                      </span>
                    </div>

                    {hasLink && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF] dark:border-[#FDBF05]/40 dark:bg-[#020024] dark:text-[#FFD13B]"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
                      </a>
                    )}
                  </Tilt3DCard>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
