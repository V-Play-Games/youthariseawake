import type { SubthemeItem } from '../../types';

interface SubthemeCardProps {
  subtheme: SubthemeItem;
}

export function SubthemeCard({ subtheme }: SubthemeCardProps) {
  return (
    <div className="bg-white rounded-[12px] p-9 shadow-yuva-sm border-l-[5px] border-l-navy transition-all duration-300 hover:-translate-y-1 hover:shadow-yuva-md hover:border-l-saffron">
      <span className="block text-[2.5rem] font-display font-bold text-[rgba(16,28,54,0.1)] leading-none mb-2">
        {subtheme.number}
      </span>
      <h4 className="text-[1.2rem] text-navy mb-3">{subtheme.title}</h4>
      <p className="text-[0.95rem] text-gray-dark m-0 leading-[1.6]">
        {subtheme.description}
      </p>
    </div>
  );
}
