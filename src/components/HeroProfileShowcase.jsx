import { useRef } from 'react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function HeroProfileShowcase() {
  const stageRef = useRef(null);
  const circleRef = useRef(null);
  const haloRef = useRef(null);
  const topBadgeRef = useRef(null);
  const bottomBadgeRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * 18;
    const rotateX = (0.5 - relY) * 18;
    const shiftX = (relX - 0.5) * 18;
    const shiftY = (relY - 0.5) * 18;

    if (circleRef.current) {
      circleRef.current.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`;
    }
    if (haloRef.current) {
      haloRef.current.style.transform = `translate3d(${(-shiftX * 0.65).toFixed(1)}px, ${(-shiftY * 0.65).toFixed(1)}px, -30px)`;
    }
    if (topBadgeRef.current) {
      topBadgeRef.current.style.transform = `translate3d(${(shiftX * 0.95).toFixed(1)}px, ${(shiftY * 0.95).toFixed(1)}px, 48px)`;
    }
    if (bottomBadgeRef.current) {
      bottomBadgeRef.current.style.transform = `translate3d(${(-shiftX * 0.85).toFixed(1)}px, ${(-shiftY * 0.85).toFixed(1)}px, 48px)`;
    }

    stage.style.setProperty('--spot-x', `${(relX * 100).toFixed(1)}%`);
    stage.style.setProperty('--spot-y', `${(relY * 100).toFixed(1)}%`);
    stage.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    const stage = stageRef.current;
    if (!stage) return;

    if (circleRef.current) {
      circleRef.current.style.transform =
        'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (haloRef.current) {
      haloRef.current.style.transform = 'translate3d(0px, 0px, -30px)';
    }
    if (topBadgeRef.current) {
      topBadgeRef.current.style.transform = 'translate3d(0px, 0px, 48px)';
    }
    if (bottomBadgeRef.current) {
      bottomBadgeRef.current.style.transform = 'translate3d(0px, 0px, 48px)';
    }
    stage.style.setProperty('--spot-opacity', '0');
  };

  const hasAvatar = Boolean(
    profile.hero.avatar?.url && profile.hero.avatar.url.trim().length > 0
  );

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hero-3d-stage relative flex h-[245px] w-full max-w-[300px] select-none items-center justify-center sm:h-[340px] sm:max-w-[390px] lg:h-[400px] lg:max-w-[430px]"
      style={{
        '--spot-x': '50%',
        '--spot-y': '50%',
        '--spot-opacity': '0',
      }}
      role="img"
      aria-label="Interactive 3D portrait stage of Dinesh Reddy Chada with ML & Data Science and Power BI, Python, SQL badges"
    >
      {/* Pulsing Multi-Layer Depth Halo */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
        style={{ transform: 'translate3d(0px, 0px, -30px)' }}
      >
        <div className="hero-depth-halo h-[78%] w-[78%] rounded-full bg-gradient-to-tr from-[#2563EB]/30 via-[#38BDF8]/20 to-[#6366F1]/25 blur-[44px] dark:from-[#FDBF05]/25 dark:via-[#38BDF8]/20 dark:to-[#FFD13B]/20" />
      </div>

      {/* Mouse-Tracking Specular Spotlight */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
          style={{
            opacity: 'var(--spot-opacity)',
            background:
              'radial-gradient(250px circle at var(--spot-x) var(--spot-y), var(--card-spot-primary), var(--card-spot-secondary) 45%, transparent 72%)',
          }}
        />
      )}

      {/* 3D Tilting Avatar Sphere & Seamlessly Connected Back/Front Orbital Rings */}
      <div
        ref={circleRef}
        className="relative flex h-[205px] w-[205px] items-center justify-center transition-transform duration-300 ease-out sm:h-[286px] sm:w-[286px] lg:h-[330px] lg:w-[330px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Back Layer (z-0, translateZ(11.9px)): Upper/back half of continuous ellipses */}
        <svg
          viewBox="0 0 440 440"
          className="pointer-events-none absolute -inset-8 z-0 h-[calc(100%+64px)] w-[calc(100%+64px)] overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: 'translateZ(11.9px)' }}
          aria-hidden="true"
        >
          <defs>
            <clipPath id="orbitBackClip">
              <rect x="0" y="0" width="440" height="220" />
            </clipPath>
          </defs>

          {/* Orbit 1 Back Half (-24 deg) */}
          <g transform="rotate(-24 220 220)" clipPath="url(#orbitBackClip)">
            <ellipse
              cx="220"
              cy="220"
              rx="210"
              ry="78"
              className="stroke-[#2563EB] dark:stroke-[#FDBF05]"
              strokeOpacity="0.58"
              strokeWidth="1.7"
              strokeDasharray="4 5"
            />
            {!prefersReducedMotion && (
              <circle r="4.5" className="fill-[#2563EB] dark:fill-[#FDBF05]">
                <animateMotion
                  dur="10s"
                  repeatCount="indefinite"
                  calcMode="linear"
                  keyPoints="0;1;1"
                  keyTimes="0;0.5;1"
                  path="M 10 220 A 210 78 0 0 1 430 220"
                />
                <animate
                  attributeName="opacity"
                  dur="10s"
                  repeatCount="indefinite"
                  values="1;1;0;0"
                  keyTimes="0;0.49;0.5;1"
                />
              </circle>
            )}
          </g>

          {/* Orbit 2 Back Half (+24 deg) */}
          <g transform="rotate(24 220 220)" clipPath="url(#orbitBackClip)">
            <ellipse
              cx="220"
              cy="220"
              rx="204"
              ry="70"
              className="stroke-[#0EA5E9] dark:stroke-[#38BDF8]"
              strokeOpacity="0.52"
              strokeWidth="1.6"
              strokeDasharray="3 5"
            />
            {!prefersReducedMotion && (
              <circle r="4" className="fill-[#0EA5E9] dark:fill-[#38BDF8]">
                <animateMotion
                  dur="12s"
                  repeatCount="indefinite"
                  calcMode="linear"
                  keyPoints="0;0;1"
                  keyTimes="0;0.5;1"
                  path="M 424 220 A 204 70 0 0 0 16 220"
                />
                <animate
                  attributeName="opacity"
                  dur="12s"
                  repeatCount="indefinite"
                  values="0;0;1;1"
                  keyTimes="0;0.49;0.5;1"
                />
              </circle>
            )}
          </g>
        </svg>

        {/* Circular Avatar Emblem (z-10, translateZ(12px)) */}
        <div
          className="relative z-10 h-full w-full overflow-hidden rounded-full border-[4px] border-white bg-[#020024] shadow-[0_24px_56px_-12px_rgba(37,99,235,0.45),0_0_0_1px_rgba(37,99,235,0.2)] transition-colors duration-300 dark:border-[#FDBF05]/85 dark:bg-[#020024] dark:shadow-[0_24px_60px_-10px_rgba(253,191,5,0.38),0_0_32px_rgba(56,189,248,0.18)]"
          style={{ transform: 'translateZ(12px)' }}
        >
          {hasAvatar ? (
            <>
              <img
                src={profile.hero.avatar.url}
                alt={profile.hero.avatar.alt || profile.personal.fullName}
                loading="eager"
                decoding="async"
                className="h-full w-full scale-[1.04] object-cover object-[50%_18%]"
              />
              {/* Subtle studio rim light & glass depth vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25 dark:ring-[#FDBF05]/30"
                style={{
                  background:
                    'radial-gradient(circle at 28% 18%, rgba(255,255,255,0.14), transparent 50%), radial-gradient(circle at 50% 54%, transparent 62%, rgba(2,0,25,0.44) 100%)',
                }}
              />
            </>
          ) : (
            <svg
              viewBox="0 0 320 320"
              className="h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="emblemGlow" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#020019" stopOpacity="0.22" />
                </radialGradient>
              </defs>

              <circle cx="160" cy="160" r="160" fill="url(#emblemGlow)" />

              {/* Subtle Data Analytics Bar Silhouettes */}
              <g className="fill-white/20 dark:fill-[#020024]/20">
                <rect x="44" y="132" width="10" height="38" rx="5" />
                <rect x="60" y="114" width="10" height="56" rx="5" />
                <rect x="250" y="122" width="10" height="48" rx="5" />
                <rect x="266" y="106" width="10" height="64" rx="5" />
              </g>

              {/* Stylized Head Badge with DRC Initials */}
              <circle cx="160" cy="108" r="40" className="fill-[#0F172A] dark:fill-[#020024]" />
              <text
                x="160"
                y="117"
                textAnchor="middle"
                className="fill-white dark:fill-[#FDBF05]"
                fontFamily="Poppins, sans-serif"
                fontSize="26"
                fontWeight="800"
                letterSpacing="1.5"
              >
                DRC
              </text>

              {/* Professional Suit Shoulders, Collar & Tie */}
              <path
                d="M72 288 C74 218 112 184 160 184 C208 184 246 218 248 288 Z"
                className="fill-[#0F172A] dark:fill-[#020024]"
              />
              <polygon points="134,185 186,185 160,218" fill="#FFFFFF" />
              <polygon
                points="154,194 166,194 162,254 160,262 158,254"
                className="fill-[#38BDF8] dark:fill-[#FDBF05]"
              />
            </svg>
          )}
        </div>

        {/* Front Layer (z-20, translateZ(12.1px)): Lower/front half seamlessly joined at y=220 */}
        <svg
          viewBox="0 0 440 440"
          className="pointer-events-none absolute -inset-8 z-20 h-[calc(100%+64px)] w-[calc(100%+64px)] overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: 'translateZ(12.1px)' }}
          aria-hidden="true"
        >
          <defs>
            <clipPath id="orbitFrontClip">
              <rect x="0" y="220" width="440" height="220" />
            </clipPath>
          </defs>

          {/* Orbit 1 Front Half (-24 deg) */}
          <g transform="rotate(-24 220 220)" clipPath="url(#orbitFrontClip)">
            <ellipse
              cx="220"
              cy="220"
              rx="210"
              ry="78"
              className="stroke-[#93C5FD] dark:stroke-[#FFD13B]"
              strokeOpacity="0.72"
              strokeWidth="1.7"
              strokeDasharray="4 5"
            />
            {prefersReducedMotion ? (
              <circle cx="320" cy="288" r="4.5" className="fill-[#60A5FA] dark:fill-[#FFD13B]" />
            ) : (
              <circle r="4.8" className="fill-[#60A5FA] dark:fill-[#FFD13B]">
                <animateMotion
                  dur="10s"
                  repeatCount="indefinite"
                  calcMode="linear"
                  keyPoints="0;0;1"
                  keyTimes="0;0.5;1"
                  path="M 430 220 A 210 78 0 0 1 10 220"
                />
                <animate
                  attributeName="opacity"
                  dur="10s"
                  repeatCount="indefinite"
                  values="0;0;1;1"
                  keyTimes="0;0.49;0.5;1"
                />
              </circle>
            )}
          </g>

          {/* Orbit 2 Front Half (+24 deg) */}
          <g transform="rotate(24 220 220)" clipPath="url(#orbitFrontClip)">
            <ellipse
              cx="220"
              cy="220"
              rx="204"
              ry="70"
              className="stroke-[#38BDF8] dark:stroke-[#38BDF8]"
              strokeOpacity="0.68"
              strokeWidth="1.6"
              strokeDasharray="3 5"
            />
            {prefersReducedMotion ? (
              <circle cx="120" cy="280" r="4" fill="#38BDF8" />
            ) : (
              <circle r="4.2" fill="#38BDF8">
                <animateMotion
                  dur="12s"
                  repeatCount="indefinite"
                  calcMode="linear"
                  keyPoints="0;1;1"
                  keyTimes="0;0.5;1"
                  path="M 16 220 A 204 70 0 0 0 424 220"
                />
                <animate
                  attributeName="opacity"
                  dur="12s"
                  repeatCount="indefinite"
                  values="1;1;0;0"
                  keyTimes="0;0.49;0.5;1"
                />
              </circle>
            )}
          </g>
        </svg>
      </div>

      {/* Floating 3D Badge 1 (Top-Right): ML & Data Science */}
      <div
        ref={topBadgeRef}
        className="absolute right-0 top-2 z-30 transition-transform duration-300 ease-out sm:right-1 sm:top-4"
        style={{ transform: 'translate3d(0px, 0px, 48px)' }}
      >
        <div className="hero-badge-float-a rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1 text-[11.5px] font-semibold text-[#0F172A] shadow-[0_12px_26px_-6px_rgba(37,99,235,0.3)] backdrop-blur-md dark:border-[#FDBF05]/45 dark:bg-[#020019]/95 dark:text-[#F8FAFC] dark:shadow-[0_12px_26px_-6px_rgba(253,191,5,0.25)] sm:px-4.5 sm:py-2 sm:text-[13px]">
          ML &amp; Data Science
        </div>
      </div>

      {/* Floating 3D Badge 2 (Bottom-Left): Power BI · Python · SQL */}
      <div
        ref={bottomBadgeRef}
        className="absolute bottom-2 left-0 z-30 transition-transform duration-300 ease-out sm:bottom-5 sm:left-0"
        style={{ transform: 'translate3d(0px, 0px, 48px)' }}
      >
        <div className="hero-badge-float-b rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1 text-[11.5px] font-semibold text-[#0F172A] shadow-[0_12px_26px_-6px_rgba(37,99,235,0.3)] backdrop-blur-md dark:border-[#38BDF8]/45 dark:bg-[#020019]/95 dark:text-[#F8FAFC] dark:shadow-[0_12px_26px_-6px_rgba(56,189,248,0.25)] sm:px-4.5 sm:py-2 sm:text-[13px]">
          Power BI · Python · SQL
        </div>
      </div>
    </div>
  );
}
