import { useRef } from 'react';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

/**
 * Interactive 3D perspective tilt + cursor spotlight glow wrapper.
 * Falls back to static layout on touch devices and prefers-reduced-motion.
 */
export function Tilt3DCard({ children, className = '', maxTilt = 5 }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - relY) * (maxTilt * 2);

    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px) scale3d(1.01, 1.01, 1.01)`;
    el.style.setProperty('--spot-x', `${(relX * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${(relY * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)';
    el.style.setProperty('--spot-opacity', '0');
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt-3d-card relative ${className}`}
      style={{
        '--spot-x': '50%',
        '--spot-y': '50%',
        '--spot-opacity': '0',
      }}
    >
      {/* Dynamic cursor-reactive glow sheen */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: 'var(--spot-opacity)',
            background:
              'radial-gradient(360px circle at var(--spot-x) var(--spot-y), var(--card-spot-primary), var(--card-spot-secondary) 45%, transparent 72%)',
          }}
        />
      )}
      {children}
    </div>
  );
}
