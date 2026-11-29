import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { YUVA_EASE, YUVA_VIEWPORT } from '../../lib/motion';

interface ContactInfoCardProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}

export function ContactInfoCard({
  icon,
  title,
  children,
}: ContactInfoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={YUVA_VIEWPORT}
      whileHover={{ x: 5 }}
      transition={{ duration: 0.25, ease: YUVA_EASE }}
      className="bg-white rounded-[12px] px-8 py-6 shadow-yuva-sm flex items-start gap-6 border-l-4 border-l-navy hover:border-l-saffron transition-colors duration-200 group"
    >
      <div className="w-12 h-12 bg-navy-light rounded-full flex items-center justify-center shrink-0 text-navy transition-colors duration-200 group-hover:bg-saffron-light group-hover:text-saffron">
        {icon}
      </div>
      <div>
        <h4 className="text-[1.1rem] mb-1">{title}</h4>
        <div className="text-[0.95rem] text-gray-dark">{children}</div>
      </div>
    </motion.div>
  );
}
