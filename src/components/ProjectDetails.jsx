import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Info,
  Layers,
} from 'lucide-react';
import { ProjectTags } from './ProjectTags';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function ProjectDetails({ project, onBackToProjects }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project?.slug]);

  if (!project) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex min-h-[calc(100vh-80px)] max-w-[900px] flex-col items-start justify-center bg-white px-5 py-16 focus:outline-none dark:bg-[#020024] sm:px-8"
      >
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#FDBF05]">
          CASE STUDY
        </p>
        <h1 className="mt-2 text-[32px] font-bold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[40px]">
          Project not found
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          The requested case study could not be found or has not been published yet.
        </p>
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault();
            onBackToProjects?.();
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-[#2563EB] transition-colors hover:bg-[#EFF6FF] dark:border-[#FDBF05] dark:text-[#FDBF05] dark:hover:bg-[#FDBF05]/15"
        >
          <ArrowLeft className="h-4 w-4 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
          <span>Back to Projects</span>
        </a>
      </main>
    );
  }

  const hasGithub = Boolean(project.links?.github && project.links.github.trim().length > 0);
  const hasDataset = Boolean(project.links?.dataset && project.links.dataset.trim().length > 0);
  const hasLive = Boolean(project.links?.live && project.links.live.trim().length > 0);
  const hasVisualizations = Array.isArray(project.visualizations) && project.visualizations.length > 0;

  const enterAnim = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-white px-5 py-10 transition-colors duration-300 focus:outline-none dark:bg-[#020024] sm:px-8 sm:py-14 lg:py-16"
    >
      <article className="mx-auto max-w-[920px]">
        {/* Back link */}
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault();
            onBackToProjects?.();
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-[13.5px] font-medium text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] dark:border-white/15 dark:bg-[#020019] dark:text-[#F8FAFC] dark:hover:border-[#FDBF05] dark:hover:text-[#FFD13B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </a>

        {/* Editorial Header */}
        <motion.header {...enterAnim} className="mt-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#FDBF05] sm:text-[13px]">
            {project.category}
          </p>

          <h1 className="mt-2.5 text-[28px] font-bold leading-[1.2] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[38px] lg:text-[44px]">
            {project.title}
          </h1>

          <p className="mt-4 text-[16px] leading-[1.75] text-[#475569] dark:text-[#CBD5E1] sm:text-[17px]">
            {project.shortDescription}
          </p>

          <div className="mt-5">
            <ProjectTags technologies={project.technologies} />
          </div>

          {(hasGithub || hasDataset || hasLive) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {hasGithub && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#FDBF05] dark:text-[#020019] dark:hover:bg-[#FFD13B]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}

              {hasDataset && (
                <a
                  href={project.links.dataset}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] px-5 py-2.5 text-[14px] font-medium text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:text-[#F8FAFC] dark:hover:border-[#FDBF05] dark:hover:text-[#FFD13B]"
                >
                  <Database className="h-4 w-4" aria-hidden="true" />
                  <span>Dataset</span>
                </a>
              )}

              {hasLive && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] px-5 py-2.5 text-[14px] font-medium text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:text-[#F8FAFC] dark:hover:border-[#FDBF05] dark:hover:text-[#FFD13B]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Preview</span>
                </a>
              )}
            </div>
          )}
        </motion.header>

        {/* Cover Image */}
        {project.coverImage?.src && (
          <figure className="mt-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-sm dark:border-white/10 dark:bg-[#020019]">
            {project.coverImage.fit === 'contain' ? (
              <div className="w-full overflow-hidden bg-[#020019] p-3 sm:p-5">
                <img
                  src={project.coverImage.src}
                  alt={project.coverImage.alt || project.title}
                  className="block h-auto w-full rounded-xl border border-white/10 object-contain shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F172A]">
                <img
                  src={project.coverImage.src}
                  alt={project.coverImage.alt || project.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            {project.coverImage.caption && (
              <figcaption className="border-t border-[#E2E8F0] px-5 py-3 text-[12.5px] leading-relaxed text-[#475569] dark:border-white/[0.08] dark:text-[#CBD5E1]">
                {project.coverImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Quick Project Snapshot */}
        {project.snapshot?.length > 0 && (
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.snapshot.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5 dark:border-white/10 dark:bg-[#020019]"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Editorial Body Sections */}
        <div className="mt-12 space-y-11 border-t border-[#E2E8F0] pt-10 dark:border-white/[0.08]">
          {/* Overview */}
          <section aria-labelledby="cs-overview">
            <h2 id="cs-overview" className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]">
              Project Overview
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.8] text-[#475569] dark:text-[#CBD5E1]">{project.overview}</p>
          </section>

          {/* Problem Statement */}
          <section aria-labelledby="cs-problem">
            <h2 id="cs-problem" className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]">
              Problem Statement
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.8] text-[#475569] dark:text-[#CBD5E1]">
              {project.problemStatement}
            </p>
          </section>

          {/* Objectives */}
          {project.objectives?.length > 0 && (
            <section aria-labelledby="cs-objectives">
              <h2
                id="cs-objectives"
                className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]"
              >
                Objectives
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.objectives.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 text-[15px] leading-[1.7] text-[#475569] dark:text-[#CBD5E1]"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#FDBF05]"
                      aria-hidden="true"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Methodology */}
          {project.methodology?.length > 0 && (
            <section aria-labelledby="cs-methodology">
              <h2
                id="cs-methodology"
                className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]"
              >
                Methodology
              </h2>
              <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.methodology.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-white/10 dark:bg-[#020019]"
                  >
                    <span className="text-[11.5px] font-semibold tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-1 text-[16px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-[#475569] dark:text-[#CBD5E1]">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Data Preparation */}
          {project.dataPreparation?.summary && (
            <section aria-labelledby="cs-data">
              <h2 id="cs-data" className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]">
                Data Preparation
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.8] text-[#475569] dark:text-[#CBD5E1]">
                {project.dataPreparation.summary}
              </p>
              {project.dataPreparation.parameters?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {project.dataPreparation.parameters.map((param) => (
                    <span
                      key={param}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-[13.5px] font-medium text-[#0F172A] dark:border-white/10 dark:bg-[#020019] dark:text-[#E2E8F0]"
                    >
                      {param}
                    </span>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Model Development */}
          {project.modelDevelopment?.summary && (
            <section aria-labelledby="cs-models">
              <h2 id="cs-models" className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]">
                Model Development
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.8] text-[#475569] dark:text-[#CBD5E1]">
                {project.modelDevelopment.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {project.modelDevelopment.models?.length > 0 && (
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-white/10 dark:bg-[#020019]">
                    <h3 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-[#FDBF05]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      <span>Models Explored</span>
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.modelDevelopment.models.map((model) => (
                        <li
                          key={model}
                          className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1.5 text-[13.5px] font-medium text-[#1D4ED8] dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]"
                        >
                          {model}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.modelDevelopment.highlights?.length > 0 && (
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-white/10 dark:bg-[#020019] sm:col-span-1">
                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-[#FDBF05]">
                      {project.modelDevelopment.highlightsLabel || 'Key Focus Areas'}
                    </h3>
                    <ul className="mt-3 space-y-2 text-[14px] text-[#475569] dark:text-[#CBD5E1]">
                      {project.modelDevelopment.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#FDBF05]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Actual Visualizations */}
          <section aria-labelledby="cs-visuals">
            <h2 id="cs-visuals" className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]">
              Actual Visualizations &amp; Outputs
            </h2>
            {hasVisualizations ? (
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {project.visualizations.map((vis) => (
                  <figure
                    key={vis.src}
                    className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/10 dark:bg-[#020019]"
                  >
                    <img
                      src={vis.src}
                      alt={vis.alt || project.title}
                      loading="lazy"
                      className="w-full object-cover"
                    />
                    {vis.caption && (
                      <figcaption className="px-4 py-2.5 text-[12.5px] text-[#475569] dark:text-[#CBD5E1]">
                        {vis.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-[14px] leading-relaxed text-[#475569] dark:border-white/10 dark:bg-[#020019] dark:text-[#CBD5E1]">
                <ImageIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
                <p>
                  Actual project screenshots and model output comparisons have not been uploaded yet.
                  The cover visual above is purely illustrative and is not presented as an experimental
                  result.
                </p>
              </div>
            )}
          </section>

          {/* Results and Limitations */}
          <section aria-labelledby="cs-results">
            <h2 id="cs-results" className="text-[20px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-[22px]">
              Results &amp; Limitations
            </h2>
            <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-white/10 dark:bg-[#020019] sm:p-6">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
                <p className="text-[14.5px] leading-[1.75] text-[#0F172A] dark:text-[#E2E8F0]">
                  {project.results?.summary}
                </p>
              </div>

              {project.results?.limitations?.length > 0 && (
                <div className="mt-5 border-t border-[#E2E8F0] pt-4 dark:border-white/[0.08]">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#475569] dark:text-[#CBD5E1]">
                    Scope &amp; Limitations
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.7] text-[#475569] dark:text-[#CBD5E1]">
                    {project.results.limitations.map((limitation) => (
                      <li key={limitation} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#FDBF05]"
                        />
                        <span>{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
