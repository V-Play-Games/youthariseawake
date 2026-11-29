import { motion } from 'framer-motion';
import { YUVA_EASE, YUVA_VIEWPORT } from '../../lib/motion';
import type { SubthemeItem } from '../../types';

interface SubthemeCardProps {
  subtheme: SubthemeItem;
}

export function SubthemeCard({ subtheme }: SubthemeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={YUVA_VIEWPORT}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: YUVA_EASE }}
      className="bg-white rounded-[12px] p-9 shadow-yuva-sm hover:shadow-yuva-md border-l-[5px] border-l-navy hover:border-l-saffron transition-colors duration-200"
    >
      <span className="block text-[2.5rem] font-display font-bold text-[rgba(16,28,54,0.1)] leading-none mb-2">
        {subtheme.number}
      </span>
      <h4 className="text-[1.2rem] text-navy mb-3">{subtheme.title}</h4>
      <p className="text-[0.95rem] text-gray-dark m-0 leading-[1.6]">
        {subtheme.description}
      </p>
    </motion.div>
  );
}
