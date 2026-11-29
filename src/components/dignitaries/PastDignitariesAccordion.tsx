import { useState } from 'react';
import type { DignitaryItem } from '../../types';
import { DignitaryCard } from './DignitaryCard';

interface PastDignitariesAccordionProps {
  dignitaries: DignitaryItem[];
}

export function PastDignitariesAccordion({
  dignitaries,
}: PastDignitariesAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full text-left flex justify-between items-center bg-navy text-white px-8 py-6 rounded-[12px] cursor-pointer mt-16 border-0 transition-colors duration-200 hover:bg-navy-hover"
      >
        <h3 className="text-white m-0 text-[1.25rem] md:text-[1.5rem]">
          Earlier Guests of Honour (Past Festivals)
        </h3>
        <span
          className={`text-[1.5rem] transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      {isOpen && (
        <div
          className="pt-8 pb-12"
          style={{ animation: 'slideDown 0.4s ease-out both' }}
        >
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 mt-8">
            {dignitaries.map((person) => (
              <DignitaryCard key={person.name} dignitary={person} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
