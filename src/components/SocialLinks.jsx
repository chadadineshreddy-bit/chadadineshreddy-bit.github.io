import { Github, Mail } from 'lucide-react';
import { profile } from '../data/profile';

function LinkedInBrandIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const ICON_MAP = {
  github: Github,
  linkedin: LinkedInBrandIcon,
  email: Mail,
};

export function SocialLinks({ showEmail = true, size = 'md' }) {
  const items = [
    {
      id: 'github',
      label: `${profile.personal.fullName} on GitHub`,
      href: profile.socials.github,
      icon: ICON_MAP.github,
      external: true,
    },
    {
      id: 'linkedin',
      label: `${profile.personal.fullName} on LinkedIn`,
      href: profile.socials.linkedin,
      icon: ICON_MAP.linkedin,
      external: true,
    },
    ...(showEmail
      ? [
          {
            id: 'email',
            label: `Email ${profile.personal.fullName}`,
            href: profile.socials.email,
            icon: ICON_MAP.email,
            external: false,
          },
        ]
      : []),
  ].filter((item) => Boolean(item.href && item.href.trim().length > 0));

  const sizeClasses = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11';
  const iconClasses = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]';

  return (
    <div className="flex items-center gap-3" aria-label="Social links">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={item.label}
            className={`inline-flex ${sizeClasses} items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#334155] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:border-white/15 dark:bg-[#020019] dark:text-[#CBD5E1] dark:hover:border-[#FDBF05] dark:hover:bg-[#FDBF05]/15 dark:hover:text-[#FFD13B]`}
          >
            <Icon className={iconClasses} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
