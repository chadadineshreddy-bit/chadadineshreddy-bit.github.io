import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

/**
 * Full-viewport cursor-following 3D moving glow layer.
 * Updates CSS variables directly in rAF to avoid React re-renders.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function CursorGlow() {
  const glowRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    if (window.matchMedia?.('(pointer: coarse)').matches) return;

    const node = glowRef.current;
    if (!node) return;

    let targetX = window.innerWidth * 0.55;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let isActive = false;
    let isHoveringInteractive = false;
    let rafId = 0;

    const onPointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isActive) {
        isActive = true;
        node.style.opacity = '1';
      }
      const interactive = Boolean(e.target?.closest?.('a, button, [role="button"]'));
      if (interactive !== isHoveringInteractive) {
        isHoveringInteractive = interactive;
        node.style.setProperty('--glow-scale', interactive ? '1.18' : '1');
      }
    };

    const onPointerLeave = () => {
      isActive = false;
      node.style.opacity = '0';
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      node.style.setProperty('--cursor-x', `${currentX.toFixed(1)}px`);
      node.style.setProperty('--cursor-y', `${currentY.toFixed(1)}px`);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-glow-layer pointer-events-none fixed inset-0 z-30 overflow-hidden opacity-0 transition-opacity duration-500"
      style={{
        '--cursor-x': '50vw',
        '--cursor-y': '35vh',
        '--glow-scale': '1',
      }}
    >
      {/* Large soft multi-tone ambient 3D light following pointer */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(calc(540px * var(--glow-scale)) circle at var(--cursor-x) var(--cursor-y), var(--cursor-glow-outer), var(--cursor-glow-mid) 38%, rgba(99, 102, 241, 0.04) 58%, transparent 74%)',
        }}
      />
      {/* Crisp inner luminous halo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(calc(150px * var(--glow-scale)) circle at var(--cursor-x) var(--cursor-y), var(--cursor-glow-inner), var(--cursor-glow-mid) 50%, transparent 75%)',
        }}
      />
    </div>
  );
}
