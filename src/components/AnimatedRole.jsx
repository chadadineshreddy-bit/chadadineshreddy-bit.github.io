import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './useMotionAndWebGL';

export function AnimatedRole({
  roles,
  typingSpeed = 80,
  deletingSpeed = 46,
  pauseDuration = 1600,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !roles.length) {
      setDisplayed(roles[0] ?? '');
      return;
    }

    const currentRole = roles[roleIndex % roles.length];

    if (!isDeleting && displayed === currentRole) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = window.setTimeout(
      () => {
        const nextLen = isDeleting ? displayed.length - 1 : displayed.length + 1;
        setDisplayed(currentRole.slice(0, nextLen));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex, roles, typingSpeed, deletingSpeed, pauseDuration, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <span className="text-[#2563EB] dark:text-[#FDBF05]">{roles[0]}</span>;
  }

  return (
    <span className="inline-flex items-center text-[#2563EB] dark:text-[#FDBF05]">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="typewriter-cursor ml-0.5 inline-block h-[1.05em] w-[2px] bg-[#2563EB] dark:bg-[#FDBF05]"
      />
    </span>
  );
}
