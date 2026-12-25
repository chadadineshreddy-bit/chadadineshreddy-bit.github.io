export function ProjectTags({ technologies = [], limit }) {
  const visibleTags = typeof limit === 'number' ? technologies.slice(0, limit) : technologies;
  const remaining = typeof limit === 'number' ? Math.max(0, technologies.length - limit) : 0;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {visibleTags.map((tech) => (
        <li
          key={tech}
          className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 text-[12px] font-medium text-[#1D4ED8] dark:border-[#38BDF8]/35 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]"
        >
          {tech}
        </li>
      ))}
      {remaining > 0 && (
        <li className="rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] px-2.5 py-1 text-[12px] font-medium text-[#475569] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#CBD5E1]">
          +{remaining}
        </li>
      )}
    </ul>
  );
}
