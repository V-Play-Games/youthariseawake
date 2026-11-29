import { motion } from 'framer-motion';
import {
  staggerGridVariants,
  staggerItemVariants,
  YUVA_EASE,
  YUVA_VIEWPORT,
} from '../../lib/motion';
import type { CompetitionItem } from '../../types';

interface CompetitionNavPillsProps {
  competitions: CompetitionItem[];
}

export function CompetitionNavPills({
  competitions,
}: CompetitionNavPillsProps) {
  return (
    <motion.div
      variants={staggerGridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={YUVA_VIEWPORT}
      className="flex flex-wrap gap-3 justify-center mt-8 mb-14"
    >
      {competitions.map((comp) => (
        <motion.a
          key={comp.id}
          variants={staggerItemVariants}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: YUVA_EASE }}
          href={`#${comp.id}`}
          className="px-5.5 py-2.5 bg-white border border-gray-light rounded-[30px] text-navy font-semibold text-[0.92rem] shadow-yuva-sm hover:shadow-yuva-md transition-colors duration-200 inline-flex items-center gap-2 no-underline hover:bg-navy hover:text-white hover:border-navy"
        >
          <span className="w-2 h-2 rounded-full bg-saffron" />
          {comp.pillLabel}
        </motion.a>
      ))}
    </motion.div>
  );
}
