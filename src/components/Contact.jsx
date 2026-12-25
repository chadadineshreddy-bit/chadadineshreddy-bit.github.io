import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { SocialLinks } from './SocialLinks';
import { Tilt3DCard } from './Tilt3DCard';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

function OrbitalNetworkGraphic({ reducedMotion }) {
  return (
    <Tilt3DCard
      maxTilt={5}
      className="relative flex h-[230px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.08)] hover:border-[#93C5FD] hover:shadow-[0_18px_36px_-14px_rgba(37,99,235,0.2)] dark:border-white/10 dark:bg-[#020024] dark:hover:border-[#FDBF05]/45 sm:h-[300px] lg:h-[340px]"
    >
      <svg
        viewBox="0 0 360 300"
        className="h-full w-full max-w-[340px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="orbitalCenterGlowLight" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="orbitalCenterGlowDark" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDBF05" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FDBF05" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient radial */}
        <circle cx="180" cy="150" r="120" fill="url(#orbitalCenterGlowLight)" className="dark:hidden" />
        <circle cx="180" cy="150" r="120" fill="url(#orbitalCenterGlowDark)" className="hidden dark:block" />

        {/* Network connection lines */}
        <g className="stroke-[#2563EB] dark:stroke-[#FDBF05]" strokeOpacity="0.25" strokeWidth="1">
          <line x1="180" y1="150" x2="92" y2="86" />
          <line x1="180" y1="150" x2="274" y2="96" />
          <line x1="180" y1="150" x2="262" y2="218" />
          <line x1="180" y1="150" x2="98" y2="214" />
          <line x1="92" y1="86" x2="274" y2="96" strokeDasharray="3 4" />
          <line x1="98" y1="214" x2="262" y2="218" strokeDasharray="3 4" />
        </g>

        {/* Outer orbital ring */}
        <g>
          <circle
            cx="180"
            cy="150"
            r="112"
            className="stroke-[#2563EB] dark:stroke-[#FDBF05]"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="5 6"
          />
          {!reducedMotion && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 180 150"
              to="360 180 150"
              dur="36s"
              repeatCount="indefinite"
            />
          )}
          <circle cx="292" cy="150" r="4" className="fill-[#2563EB] dark:fill-[#FDBF05]" />
          <circle cx="68" cy="150" r="3" fill="#38BDF8" fillOpacity="0.92" />
        </g>

        {/* Inner tilted orbital ellipse */}
        <g transform="rotate(-18 180 150)">
          <ellipse
            cx="180"
            cy="150"
            rx="84"
            ry="44"
            className="stroke-[#2563EB] dark:stroke-[#38BDF8]"
            strokeOpacity="0.42"
            strokeWidth="1.2"
          />
          {!reducedMotion && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="-18 180 150"
              to="-378 180 150"
              dur="24s"
              repeatCount="indefinite"
            />
          )}
          <circle cx="264" cy="150" r="3.5" className="fill-[#1D4ED8] dark:fill-[#FFD13B]" />
        </g>

        {/* Static data network vertices */}
        <circle cx="92" cy="86" r="4" className="fill-white stroke-[#2563EB] dark:fill-[#020019] dark:stroke-[#FDBF05]" strokeWidth="1.8" />
        <circle cx="274" cy="96" r="4" className="fill-white stroke-[#0EA5E9] dark:fill-[#020019] dark:stroke-[#38BDF8]" strokeWidth="1.8" />
        <circle cx="262" cy="218" r="4" className="fill-white stroke-[#2563EB] dark:fill-[#020019] dark:stroke-[#FDBF05]" strokeWidth="1.8" />
        <circle cx="98" cy="214" r="4" className="fill-white stroke-[#2563EB] dark:fill-[#020019] dark:stroke-[#38BDF8]" strokeWidth="1.8" />

        {/* Central Monogram Hub */}
        <circle
          cx="180"
          cy="150"
          r="28"
          className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#020019] dark:stroke-[#FDBF05]"
          strokeOpacity="0.85"
          strokeWidth="1.6"
        />
        <text
          x="180"
          y="155"
          textAnchor="middle"
          className="fill-[#1D4ED8] dark:fill-[#FDBF05]"
          fontSize="15"
          fontWeight="700"
          letterSpacing="1.5"
        >
          {profile.personal.monogram}
        </text>
      </svg>

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-[#64748B] dark:text-[#CBD5E1]">
        <span>{profile.personal.primaryRole}</span>
        <span>{profile.personal.location}</span>
      </div>
    </Tilt3DCard>
  );
}

export function Contact({ resumeAvailable, onNotice }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [showEmailOptions, setShowEmailOptions] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { contact, personal, resume } = profile;

  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      onNotice?.(`Copied ${personal.email} to clipboard.`);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      onNotice?.(`Email: ${personal.email}`);
    }
  };

  const handleEmailClick = () => {
    setShowEmailOptions(true);
  };

  const handleResumeClick = (e) => {
    if (!resumeAvailable) {
      e.preventDefault();
      onNotice?.(resume.missingNotice);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-16 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#020019] sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left Column: Contact Info & Actions */}
          <motion.div {...reveal}>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#FDBF05]">
              {contact.label}
            </p>
            <h2
              id="contact-heading"
              className="text-[28px] font-bold leading-[1.22] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[36px] lg:text-[42px]"
            >
              {contact.heading}
            </h2>

            <p className="mt-4 max-w-[540px] text-[15px] leading-[1.75] text-[#475569] dark:text-[#CBD5E1] sm:text-[16px]">
              {contact.description}
            </p>

            {/* Email & Location */}
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-[14.5px] text-[#0F172A] dark:text-[#F8FAFC] sm:text-[15px]">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] dark:border-[#FDBF05]/40 dark:bg-[#FDBF05]/15 dark:text-[#FDBF05]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <a
                  href={personal.mailtoHref}
                  onClick={handleEmailClick}
                  className="break-all font-medium text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:text-[#FFD13B]"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:bg-[#020024] dark:text-[#CBD5E1] dark:hover:border-[#FDBF05] dark:hover:text-[#FFD13B]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 text-[14.5px] text-[#475569] dark:text-[#CBD5E1] sm:text-[15px]">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB] dark:border-white/15 dark:bg-[#020024] dark:text-[#38BDF8]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{personal.location}</span>
              </div>
            </div>

            {/* Primary & Secondary Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={personal.mailtoHref}
                onClick={handleEmailClick}
                className="btn-reference-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold text-white"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{contact.primaryCtaLabel}</span>
              </a>

              <a
                href={resumeAvailable ? resume.url : '#resume-unavailable'}
                download={resumeAvailable ? resume.fileName : undefined}
                onClick={handleResumeClick}
                aria-disabled={!resumeAvailable}
                className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border px-6 py-3 text-[15px] font-semibold transition-all duration-300 ${
                  resumeAvailable
                    ? 'border-[#2563EB] bg-white text-[#2563EB] hover:bg-[#EFF6FF] dark:border-[#FDBF05] dark:bg-[#020024] dark:text-[#FDBF05] dark:hover:bg-[#FDBF05]/15'
                    : 'border-[#CBD5E1] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/20 dark:bg-[#020024] dark:text-[#CBD5E1] dark:hover:border-[#FDBF05] dark:hover:text-[#FFD13B]'
                }`}
              >
                <Download className="h-4 w-4 text-[#2563EB] dark:text-[#FDBF05]" aria-hidden="true" />
                <span>{contact.secondaryCtaLabel}</span>
              </a>

              {resumeAvailable && (
                <a
                  href={resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 px-2 text-[14px] font-medium text-[#475569] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#FFD13B]"
                >
                  <span>{contact.viewResumeLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {showEmailOptions && (
              <div
                role="region"
                aria-label="Email quick options"
                className="mt-4 flex flex-wrap items-center gap-2.5 rounded-xl border border-[#BFDBFE] bg-white px-4 py-3 text-[13px] text-[#334155] shadow-sm dark:border-[#FDBF05]/35 dark:bg-[#020024] dark:text-[#CBD5E1]"
              >
                <span className="font-medium">
                  Email app didn&apos;t open?
                </span>
                <a
                  href={personal.gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3.5 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#FDBF05] dark:text-[#020019] dark:hover:bg-[#FFD13B]"
                >
                  <span>Open in Gmail</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/20 dark:text-[#F8FAFC] dark:hover:border-[#FDBF05] dark:hover:text-[#FFD13B]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Social Links */}
            <div className="mt-7">
              <SocialLinks />
            </div>
          </motion.div>

          {/* Right Column: Subtle Orbital / Data-Network Graphic */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            <OrbitalNetworkGraphic reducedMotion={prefersReducedMotion} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
