import type { PrizeItem } from '../../types';

interface PrizeGridProps {
  prizes: PrizeItem[];
}

export function PrizeGrid({ prizes }: PrizeGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
      {prizes.map((prize) => (
        <div
          key={prize.title}
          className={`rounded-[12px] p-6 text-center border border-dashed ${
            prize.featured
              ? 'bg-saffron-light border-saffron'
              : 'bg-navy-light border-navy'
          }`}
        >
          <div className="text-[0.9rem] font-bold uppercase text-gray-dark mb-1">
            {prize.title}
          </div>
          <div
            className={`text-[1.85rem] font-extrabold font-sans ${
              prize.featured ? 'text-saffron' : 'text-navy'
            }`}
          >
            {prize.amount}
          </div>
        </div>
      ))}
    </div>
  );
}
