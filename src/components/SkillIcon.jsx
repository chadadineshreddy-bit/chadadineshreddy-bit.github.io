import {
  Activity,
  BarChart3,
  Database,
  Filter,
  MessageSquare,
  Network,
  Presentation,
  Trees,
  TrendingUp,
  Users,
} from 'lucide-react';

export function SkillIcon({ iconKey }) {
  const iconClass = 'h-4 w-4 shrink-0';

  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9v2h4.2v.6H6.1S3 6.1 3 10.6c0 4.5 2.7 4.3 2.7 4.3h1.6v-2.1s-.1-2.7 2.6-2.7h4.3s2.5 0 2.5-2.4V4.5S17 2 11.9 2zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.4 3.1-4.1c0-4.5-2.7-4.3-2.7-4.3h-1.6v2.1s.1 2.7-2.6 2.7H9.8s-2.5 0-2.5 2.4v3.2S7 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="none" stroke="#00758F" strokeWidth="1.8" />
          <path
            d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
            fill="none"
            stroke="#00758F"
            strokeWidth="1.8"
          />
          <path
            d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
            fill="none"
            stroke="#F29111"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'powerbi':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="8" rx="1" fill="#F2C811" />
          <rect x="10.2" y="9" width="3.5" height="12" rx="1" fill="#E6AD10" />
          <rect x="16.5" y="4" width="3.5" height="17" rx="1" fill="#D4950A" />
        </svg>
      );

    case 'tableau':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
          <path stroke="#E97627" strokeWidth="2" strokeLinecap="round" d="M12 3v5M9.5 5.5h5" />
          <path stroke="#4E79A7" strokeWidth="2" strokeLinecap="round" d="M12 16v5M9.5 18.5h5" />
          <path stroke="#59A14F" strokeWidth="2" strokeLinecap="round" d="M5.5 9.5v5M3 12h5" />
          <path stroke="#E15759" strokeWidth="2" strokeLinecap="round" d="M18.5 9.5v5M16 12h5" />
          <path stroke="#F28E2B" strokeWidth="2.2" strokeLinecap="round" d="M12 9v6M9 12h6" />
        </svg>
      );

    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#1D6F42" />
          <path
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            d="M8.5 8.5l7 7m0-7l-7 7"
          />
        </svg>
      );

    case 'sql':
      return <Database className={`${iconClass} text-[#2563EB] dark:text-[#38BDF8]`} aria-hidden="true" />;
    case 'data-analysis':
      return <BarChart3 className={`${iconClass} text-[#2563EB] dark:text-[#FDBF05]`} aria-hidden="true" />;
    case 'preprocessing':
      return <Filter className={`${iconClass} text-[#2563EB] dark:text-[#38BDF8]`} aria-hidden="true" />;
    case 'predictive':
      return <TrendingUp className={`${iconClass} text-[#2563EB] dark:text-[#FDBF05]`} aria-hidden="true" />;
    case 'random-forest':
      return <Trees className={`${iconClass} text-[#2563EB] dark:text-[#FDBF05]`} aria-hidden="true" />;
    case 'rnn':
      return <Network className={`${iconClass} text-[#2563EB] dark:text-[#38BDF8]`} aria-hidden="true" />;
    case 'lstm':
      return <Activity className={`${iconClass} text-[#2563EB] dark:text-[#FDBF05]`} aria-hidden="true" />;
    case 'communication':
      return <MessageSquare className={`${iconClass} text-[#2563EB] dark:text-[#FDBF05]`} aria-hidden="true" />;
    case 'teamwork':
      return <Users className={`${iconClass} text-[#2563EB] dark:text-[#38BDF8]`} aria-hidden="true" />;
    case 'presentation':
      return <Presentation className={`${iconClass} text-[#2563EB] dark:text-[#FDBF05]`} aria-hidden="true" />;
    default:
      return <BarChart3 className={`${iconClass} text-[#2563EB] dark:text-[#FDBF05]`} aria-hidden="true" />;
  }
}
