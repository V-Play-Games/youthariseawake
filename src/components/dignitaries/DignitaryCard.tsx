import { motion } from 'framer-motion';
import { YUVA_EASE, YUVA_VIEWPORT } from '../../lib/motion';
import type { DignitaryItem } from '../../types';

interface DignitaryCardProps {
  dignitary: DignitaryItem;
}

export function DignitaryCard({ dignitary }: DignitaryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={YUVA_VIEWPORT}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: YUVA_EASE }}
      className="bg-white rounded-[12px] overflow-hidden shadow-yuva-sm hover:shadow-yuva-md border border-gray-light hover:border-saffron transition-colors duration-200 flex flex-col text-center"
    >
      <div className="h-[320px] overflow-hidden bg-navy-light relative">
        <motion.img
          src={dignitary.image}
          alt={dignitary.name}
          loading="lazy"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.45, ease: YUVA_EASE }}
          className="w-full h-full object-cover"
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
    </motion.div>
  );
}
