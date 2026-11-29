import type { CompetitionItem } from '../../types';

interface CompetitionNavPillsProps {
  competitions: CompetitionItem[];
}

export function CompetitionNavPills({
  competitions,
}: CompetitionNavPillsProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mt-8 mb-14">
      {competitions.map((comp) => (
        <a
          key={comp.id}
          href={`#${comp.id}`}
          className="px-5.5 py-2.5 bg-white border border-gray-light rounded-[30px] text-navy font-semibold text-[0.92rem] shadow-yuva-sm transition-all duration-200 inline-flex items-center gap-2 no-underline hover:bg-navy hover:text-white hover:border-navy hover:-translate-y-0.5 hover:shadow-yuva-md"
        >
          <span className="w-2 h-2 rounded-full bg-saffron" />
          {comp.pillLabel}
        </a>
      ))}
    </div>
  );
}
