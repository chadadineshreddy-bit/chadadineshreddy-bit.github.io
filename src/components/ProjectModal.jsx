import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { ProjectTags } from './ProjectTags';

export function ProjectModal({
  project,
  initialTab = 'overview',
  onClose,
  onOpenCaseStudy,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, project?.slug]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasGithub = Boolean(project.links?.github && project.links.github.trim().length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="notable-projects fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="relative flex max-h-[88vh] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-[#2563EB]/30 bg-white text-[#0F172A] shadow-2xl dark:border-[#FDBF05]/40 dark:bg-[#020024] dark:text-[#F8FAFC]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4 dark:border-white/10 sm:px-7 sm:py-5">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
              {project.number} · {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 text-[19px] font-extrabold leading-snug text-[#0F172A] dark:text-white sm:text-[22px]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:text-[#CBD5E1] dark:hover:border-[#FDBF05] dark:hover:text-[#FDBF05]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 dark:border-white/10 dark:bg-[#020019] sm:px-7">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
              activeTab === 'overview'
                ? 'bg-[#2563EB] text-white dark:bg-[#FDBF05] dark:text-[#020019]'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            Project Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pipeline')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
              activeTab === 'pipeline'
                ? 'bg-[#2563EB] text-white dark:bg-[#FDBF05] dark:text-[#020019]'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            Pipeline / Architecture
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {activeTab === 'overview' ? (
            <>
              <div>
                <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                  Overview
                </h4>
                <p className="mt-2 text-[14.5px] leading-[1.75] text-[#475569] dark:text-[#CBD5E1]">
                  {project.overview}
                </p>
              </div>

              <div>
                <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                  Problem Statement
                </h4>
                <p className="mt-2 text-[14.5px] leading-[1.75] text-[#475569] dark:text-[#CBD5E1]">
                  {project.problemStatement}
                </p>
              </div>

              {project.objectives?.length > 0 && (
                <div>
                  <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                    Key Objectives
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.objectives.map((goal) => (
                      <li
                        key={goal}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#475569] dark:text-[#CBD5E1]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#FDBF05]"
                          aria-hidden="true"
                        />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                  Technologies
                </h4>
                <ProjectTags technologies={project.technologies} />
              </div>
            </>
          ) : (
            <>
              {project.dataPreparation?.summary && (
                <div>
                  <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                    Data Preparation &amp; Features
                  </h4>
                  <p className="mt-2 text-[14.5px] leading-[1.75] text-[#475569] dark:text-[#CBD5E1]">
                    {project.dataPreparation.summary}
                  </p>
                  {project.dataPreparation.parameters?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.dataPreparation.parameters.map((param) => (
                        <span
                          key={param}
                          className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-[12.5px] font-semibold text-[#0F172A] dark:border-white/10 dark:bg-[#020019] dark:text-[#F8FAFC]"
                        >
                          {param}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {project.methodology?.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>Workflow Steps</span>
                  </h4>
                  <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.methodology.map((item) => (
                      <li
                        key={item.step}
                        className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-white/10 dark:bg-[#020019]"
                      >
                        <span className="text-[11px] font-bold tracking-[0.14em] text-[#2563EB] dark:text-[#FDBF05]">
                          STEP {item.step}
                        </span>
                        <p className="mt-0.5 text-[14px] font-bold text-[#0F172A] dark:text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {project.results?.summary && (
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-[13.5px] leading-relaxed text-[#475569] dark:border-white/10 dark:bg-[#020019] dark:text-[#CBD5E1]">
                  {project.results.summary}
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 dark:border-white/10 dark:bg-[#020019] sm:px-7">
          <button
            type="button"
            onClick={() => {
              onClose?.();
              onOpenCaseStudy?.(project.slug);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#FDBF05] dark:text-[#020019] dark:hover:bg-[#FFD13B]"
          >
            <span>Open Full Case Study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {hasGithub && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] px-4 py-2 text-[13.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:text-white dark:hover:border-[#FDBF05] dark:hover:text-[#FDBF05]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
