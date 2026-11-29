import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { YUVA_EASE } from '../../lib/motion';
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
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: YUVA_EASE }}
          className="inline-flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: YUVA_EASE }}
            className="overflow-hidden"
          >
            <div className="pt-8 pb-12">
              <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 mt-8">
                {dignitaries.map((person) => (
                  <DignitaryCard key={person.name} dignitary={person} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
