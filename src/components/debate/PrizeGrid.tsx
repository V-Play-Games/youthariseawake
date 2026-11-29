import { motion } from 'framer-motion';
import {
  staggerGridVariants,
  staggerItemVariants,
  YUVA_VIEWPORT,
} from '../../lib/motion';
import type { PrizeItem } from '../../types';

interface PrizeGridProps {
  prizes: PrizeItem[];
}

export function PrizeGrid({ prizes }: PrizeGridProps) {
  return (
    <motion.div
      variants={staggerGridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={YUVA_VIEWPORT}
      className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8"
    >
      {prizes.map((prize) => (
        <motion.div
          key={prize.title}
          variants={staggerItemVariants}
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
        </motion.div>
      ))}
    </motion.div>
  );
}
