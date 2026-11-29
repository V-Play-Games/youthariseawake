import type { DignitaryItem } from '../../types';

interface DignitaryCardProps {
  dignitary: DignitaryItem;
}

export function DignitaryCard({ dignitary }: DignitaryCardProps) {
  return (
    <div className="bg-white rounded-[12px] overflow-hidden shadow-yuva-sm border border-gray-light transition-all duration-300 flex flex-col text-center hover:-translate-y-1.5 hover:shadow-yuva-md hover:border-saffron group">
      <div className="h-[320px] overflow-hidden bg-navy-light relative">
        <img
          src={dignitary.image}
          alt={dignitary.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-center">
        <h4 className="text-[1.2rem] text-navy mb-2 font-display">
          {dignitary.name}
        </h4>
        <div className="text-[0.85rem] font-bold text-saffron uppercase tracking-[1px] leading-[1.4]">
          {dignitary.role}
        </div>
        {dignitary.bio && (
          <p className="text-[0.9rem] text-gray-dark mt-3 mb-0 leading-[1.5] border-t border-gray-light pt-3">
            {dignitary.bio}
          </p>
        )}
      </div>
    </div>
  );
}
