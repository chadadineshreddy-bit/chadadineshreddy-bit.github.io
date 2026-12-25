import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { getPublishedProjects, projectsSection } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

function ShowcaseRightChart({ card }) {
  if (!card) return null;

  if (card.type === 'bars') {
    return (
      <div className="rounded-lg border border-[#E2E8F0] bg-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#0F172A]">
          {card.title}
        </p>
        <div className="mt-3 space-y-2.5">
          {card.items?.map((item) => (
            <div key={item.label} className="grid grid-cols-[76px_1fr] items-center gap-2">
              <span className="truncate text-[10.5px] font-semibold text-[#334155]">
                {item.label}
              </span>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${item.fillPercent}%`,
                    background: 'linear-gradient(90deg, #020024 0%, #B45309 62%, #FDBF05 100%)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (card.type === 'comparison') {
    return (
      <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#0F172A]">
          {card.title}
        </p>

        <svg
          viewBox="0 0 210 92"
          className="mt-2 h-[88px] w-full"
          role="img"
          aria-label="Model architecture comparison trend illustration"
        >
          {/* Axes */}
          <line x1="16" y1="10" x2="16" y2="76" stroke="#CBD5E1" strokeWidth="1.2" />
          <line x1="16" y1="76" x2="196" y2="76" stroke="#CBD5E1" strokeWidth="1.2" />
          {/* Secondary dashed curve (RNN / LSTM) */}
          <polyline
            fill="none"
            stroke="#D97706"
            strokeWidth="2.4"
            strokeDasharray="4 3"
            points="24,67 70,54 116,44 162,33 190,22"
          />
          {/* Primary solid curve (Random Forest) */}
          <polyline
            fill="none"
            stroke="#020024"
            strokeWidth="2.6"
            points="24,61 70,45 116,36 162,25 190,17"
          />
          {[
            [70, 45],
            [116, 36],
            [162, 25],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.4" fill="#020024" />
          ))}
          <circle cx="190" cy="17" r="4" fill="#FDBF05" stroke="#020024" strokeWidth="2" />
        </svg>

        <div className="mt-1 flex flex-wrap items-center gap-3 text-[10px] font-semibold text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#020024]" aria-hidden="true" />
            <span>{card.legendPrimary}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" aria-hidden="true" />
            <span>{card.legendSecondary}</span>
          </span>
        </div>
      </div>
    );
  }

  if (card.type === 'workflow') {
    return (
      <div className="rounded-lg border border-[#E2E8F0] bg-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#0F172A]">
          {card.title}
        </p>
        <ol className="mt-2.5 space-y-2">
          {card.steps?.map((step) => (
            <li
              key={step.num}
              className="flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#020024] text-[9.5px] font-bold text-[#FDBF05]">
                {step.num}
              </span>
              <span className="truncate text-[10.5px] font-semibold text-[#0F172A]">
                {step.label}
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
      <p className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#0F172A]">
        {card.title}
      </p>

      <svg
        viewBox="0 0 210 92"
        className="mt-2 h-[88px] w-full rounded bg-[#020019]"
        role="img"
        aria-label="Urban road network extraction topology illustration"
      >
        {/* Subtle satellite tile grid */}
        {[28, 56, 84, 112, 140, 168].map((x) => (
          <line key={`vx-${x}`} x1={x} y1="6" x2={x} y2="86" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
        ))}
        {[22, 46, 70].map((y) => (
          <line key={`hy-${y}`} x1="8" y1={y} x2="202" y2={y} stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
        ))}
        {/* Extracted arterial road network */}
        <path
          d="M12 66 L76 50 L142 54 L196 26"
          fill="none"
          stroke="#FDBF05"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M76 50 L92 14 M142 54 L154 84 M42 18 L76 50"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {[
          [76, 50],
          [142, 54],
        ].map(([cx, cy]) => (
          <circle key={`node-${cx}-${cy}`} cx={cx} cy={cy} r="3.4" fill="#FDBF05" />
        ))}
      </svg>

      <div className="mt-1 flex flex-wrap items-center gap-3 text-[10px] font-semibold text-[#334155]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          <span>{card.legendPrimary}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FDBF05]" aria-hidden="true" />
          <span>{card.legendSecondary}</span>
        </span>
      </div>
    </div>
  );
}

function NotableProjectBand({ project, index, onOpenModal, onOpenCaseStudy }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const frameRef = useRef(null);
  const [tiltTransform, setTiltTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg)');

  const isOddBand = index % 2 === 0;
  const hasGithub = Boolean(project.links?.github && project.links.github.trim().length > 0);
  const { showcase, footerMeta } = project;

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !frameRef.current) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

    const rect = frameRef.current.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateX = (-yRatio * 5).toFixed(2);
    const rotateY = (xRatio * 6).toFixed(2);
    setTiltTransform(`perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleMouseLeave = () => {
    setTiltTransform('perspective(1100px) rotateX(0deg) rotateY(0deg)');
  };

  const bandAnim = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div
      className={`relative overflow-hidden border-t transition-colors duration-300 ${
        isOddBand
          ? 'border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#020024]'
          : 'border-[#E2E8F0] bg-white dark:border-white/[0.08] dark:bg-[#020019]'
      }`}
    >
      {/* Subtle radial ambient glows in gold (#FDBF05) and sky blue (#38BDF8) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full opacity-25 blur-3xl dark:opacity-20"
        style={{
          background: isOddBand
            ? 'radial-gradient(circle, rgba(253,191,5,0.45), transparent 70%)'
            : 'radial-gradient(circle, rgba(56,189,248,0.42), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full opacity-20 blur-3xl dark:opacity-20"
        style={{
          background: isOddBand
            ? 'radial-gradient(circle, rgba(56,189,248,0.42), transparent 70%)'
            : 'radial-gradient(circle, rgba(253,191,5,0.42), transparent 70%)',
        }}
      />

      <motion.article
        {...bandAnim}
        className="relative z-10 mx-auto max-w-[1120px] px-5 py-16 sm:px-8"
      >
        {/* Top-left Pill Badge on the first project */}
        {index === 0 && (
          <div className="mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#2563EB] px-4 py-1.5 text-[13px] font-bold tracking-[0.06em] dark:border-[#FDBF05]">
              <span className="text-[#2563EB] dark:text-[#FDBF05]">{projectsSection.badgeHighlight}</span>
              <span className="text-[#0F172A] dark:text-white">{projectsSection.badgeRest}</span>
            </span>
          </div>
        )}

        {/* Numbered Header Row */}
        <header className="mb-7 flex flex-wrap items-baseline gap-5">
          <span
            className="font-black leading-none tracking-tight text-[#0F172A] dark:text-white"
            style={{ fontSize: 'clamp(2.8rem, 4.6vw, 4rem)' }}
          >
            {project.number}
          </span>
          <h2
            id={index === 0 ? 'projects-heading' : undefined}
            className="min-w-0 flex-1 font-extrabold uppercase leading-tight tracking-tight text-[#2563EB] dark:text-[#FDBF05]"
            style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.85rem)' }}
          >
            {project.title}
          </h2>
        </header>

        {/* 2-Panel Visual Showcase Banner (with 3D Tilt) */}
        <div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transform: prefersReducedMotion ? undefined : tiltTransform }}
          className="notable-showcase-frame"
        >
          {/* Left Panel: Clear Project Visual Card */}
          <div className="relative flex min-h-[265px] flex-col justify-between overflow-hidden rounded-[4px] border border-white/15 bg-[#020019] p-4">
            {/* Full-bleed crisp cover visual */}
            {project.coverImage?.src && (
              <img
                src={project.coverImage.src}
                alt={project.coverImage.alt || project.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center brightness-[1.08] contrast-[1.04]"
              />
            )}

            {/* Subtle bottom-edge gradient only so bottom pills stay legible without dimming the image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
              style={{
                background: 'linear-gradient(180deg, transparent 0%, rgba(2,0,25,0.86) 100%)',
              }}
            />

            {/* Top-left compact category kicker */}
            <div className="relative z-10">
              <span className="inline-flex items-center rounded-full border border-[#FDBF05]/55 bg-[#020024]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FDBF05] backdrop-blur-sm">
                {showcase.kicker}
              </span>
            </div>

            {/* Bottom Keyword Pills */}
            <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-4">
              {showcase.leftTags?.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#FDBF05]/55 bg-[#020024]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Panel: Light Analytics Dashboard Preview Card */}
          <div className="flex flex-col justify-between gap-3 rounded-[4px] bg-[#F8FAFC] p-4 text-[#0F172A]">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border border-[#020024] bg-[#10B981]"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0F172A] sm:text-[12px]">
                  {showcase.dashboardTitle}
                </span>
              </div>

              <span className="rounded-md bg-[#020024] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#FDBF05]">
                {showcase.dashboardBadge}
              </span>
            </div>

            {/* 3-Column KPI Strip */}
            <div className="notable-kpi-grid">
              {showcase.kpis?.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-[#E2E8F0] border-t-[3px] border-t-[#FDBF05] bg-white px-3 py-2.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]"
                >
                  <p className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                    {kpi.label}
                  </p>
                  <p className="mt-1 text-[14px] font-extrabold leading-tight text-[#0F172A] sm:text-[15px]">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 truncate text-[10.5px] font-medium text-[#475569]">
                    {kpi.subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* 2-Column Chart / Pipeline Area */}
            <div className="notable-charts-grid">
              <ShowcaseRightChart card={showcase.leftCard} />
              <ShowcaseRightChart card={showcase.rightCard} />
            </div>
          </div>
        </div>

        {/* Project Footer Row (Description + Action Buttons) */}
        <div className="notable-footer-grid mt-7">
          {/* Left Column */}
          <div>
            <p className="text-[15px] leading-[1.75] text-[#334155] dark:text-[#E2E8F0] sm:text-[15.5px]">
              {footerMeta.summarySegments?.map((segment, segIdx) =>
                segment.highlight ? (
                  <strong
                    key={segIdx}
                    className="font-bold text-[#2563EB] dark:text-[#FDBF05]"
                  >
                    {segment.text}
                  </strong>
                ) : (
                  <span key={segIdx}>{segment.text}</span>
                )
              )}
            </p>

            <div className="mt-4 space-y-1.5 text-[13.5px]">
              <p>
                <span className="font-bold text-[#2563EB] dark:text-[#FDBF05]">Tools : </span>
                <span className="font-medium text-[#475569] dark:text-[#CBD5E1]">
                  {footerMeta.tools}
                </span>
              </p>
              <p>
                <span className="font-bold text-[#2563EB] dark:text-[#FDBF05]">
                  {footerMeta.analysisLabel} :{' '}
                </span>
                <span className="font-medium text-[#475569] dark:text-[#CBD5E1]">
                  {footerMeta.analysisValue}
                </span>
              </p>
            </div>
          </div>

          {/* Right Column: Action Buttons */}
          <div className="notable-action-group">
            <button
              type="button"
              onClick={() => onOpenModal(project, 'overview')}
              className="notable-action-btn px-4 py-2.5 text-[13.5px] font-semibold"
            >
              Project Overview
            </button>

            <button
              type="button"
              onClick={() => onOpenModal(project, 'pipeline')}
              className="notable-action-btn px-4 py-2.5 text-[13.5px] font-semibold"
            >
              Pipeline / Architecture
            </button>

            <a
              href={`/projects/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenCaseStudy?.(project.slug);
              }}
              className="notable-action-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-[13.5px] font-semibold"
            >
              <span>Full Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {hasGithub && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="notable-action-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-[13.5px] font-semibold"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectGrid({ onOpenCaseStudy }) {
  const publishedProjects = getPublishedProjects();
  const [modalState, setModalState] = useState({ project: null, tab: 'overview' });

  const handleOpenModal = (project, tab) => {
    setModalState({ project, tab });
  };

  const handleCloseModal = () => {
    setModalState({ project: null, tab: 'overview' });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="notable-projects scroll-mt-20"
    >
      {publishedProjects.map((project, index) => (
        <NotableProjectBand
          key={project.slug}
          project={project}
          index={index}
          onOpenModal={handleOpenModal}
          onOpenCaseStudy={onOpenCaseStudy}
        />
      ))}

      <ProjectModal
        project={modalState.project}
        initialTab={modalState.tab}
        onClose={handleCloseModal}
        onOpenCaseStudy={onOpenCaseStudy}
      />
    </section>
  );
}
