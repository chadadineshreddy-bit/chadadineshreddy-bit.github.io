import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectTags } from './ProjectTags';
import { Tilt3DCard } from './Tilt3DCard';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function ProjectCard({ project, index = 0, onOpenCaseStudy }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasGithub = Boolean(project.links?.github && project.links.github.trim().length > 0);
  const hasCover = Boolean(project.coverImage?.src);
  const isContainCover = project.coverImage?.fit === 'contain';
  const coverBadge =
    project.coverImage?.badge ||
    (project.coverImage?.isIllustrative ? 'Illustrative Cover' : '');

  return (
    <motion.article
      {...(prefersReducedMotion
        ? {}
        : {
            initial: { opacity: 0, y: 22 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.15 },
            transition: {
              duration: 0.48,
              delay: Math.min(index * 0.08, 0.2),
              ease: [0.22, 1, 0.36, 1],
            },
          })}
      className="h-full"
    >
      <Tilt3DCard
        maxTilt={4}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] hover:border-[#93C5FD] hover:shadow-[0_20px_40px_-14px_rgba(37,99,235,0.22)] dark:border-white/10 dark:bg-[#020024] dark:hover:border-[#FDBF05]/50 dark:hover:shadow-[0_20px_40px_-14px_rgba(253,191,5,0.2)]"
      >
        {/* Cover Visual */}
        <a
          href={`/projects/${project.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpenCaseStudy?.(project.slug);
          }}
          className={`relative block aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] dark:border-white/[0.08] ${
            isContainCover
              ? 'flex items-center justify-center bg-[#020019] p-3 sm:p-4'
              : 'bg-[#0F172A]'
          }`}
          aria-label={`View case study for ${project.title}`}
        >
          {isContainCover && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 22% 35%, rgba(253,191,5,0.16), transparent 55%), radial-gradient(circle at 82% 72%, rgba(56,189,248,0.14), transparent 55%)',
              }}
            />
          )}

          {hasCover ? (
            <img
              src={project.coverImage.src}
              alt={project.coverImage.alt || project.title}
              loading="lazy"
              className={`${
                isContainCover
                  ? 'relative z-10 max-h-full w-full rounded-xl border border-white/15 object-contain shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                  : 'h-full w-full object-cover'
              } ${
                prefersReducedMotion
                  ? ''
                  : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#F1F5F9] text-[13px] text-[#475569]">
              Cover visual pending
            </div>
          )}

          {!isContainCover && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent"
            />
          )}

          {coverBadge && (
            <span className="absolute right-3 top-3 z-20 rounded-full border border-white/20 bg-[#020019]/80 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#F8FAFC] backdrop-blur-sm">
              {coverBadge}
            </span>
          )}
        </a>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-[#FDBF05]">
            {project.category}
          </p>

          <h3 className="mt-2 text-[20px] font-bold leading-snug text-[#0F172A] transition-colors duration-200 group-hover:text-[#1D4ED8] dark:text-[#F8FAFC] dark:group-hover:text-[#FFD13B] sm:text-[22px]">
            {project.title}
          </h3>

          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#475569] dark:text-[#CBD5E1] sm:text-[15px]">
            {project.shortDescription}
          </p>

          {project.snapshot?.length > 0 && (
            <dl className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-white/[0.08] dark:bg-[#020019] sm:grid-cols-3 sm:gap-3">
              {project.snapshot.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#64748B] dark:text-[#94A3B8]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 truncate text-[12.5px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-5">
            <ProjectTags technologies={project.technologies} />
          </div>

          {/* Actions */}
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            <a
              href={`/projects/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenCaseStudy?.(project.slug);
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] dark:bg-[#FDBF05] dark:text-[#020019] dark:hover:bg-[#FFD13B]"
            >
              <span>View Case Study</span>
              <ArrowUpRight
                className={`h-4 w-4 ${
                  prefersReducedMotion
                    ? ''
                    : 'transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                }`}
                aria-hidden="true"
              />
            </a>

            {hasGithub && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14px] font-medium text-[#0F172A] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] dark:border-white/15 dark:bg-[#020019] dark:text-[#F8FAFC] dark:hover:border-[#FDBF05] dark:hover:text-[#FFD13B]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </Tilt3DCard>
    </motion.article>
  );
}
