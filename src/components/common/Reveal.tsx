import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { YUVA_EASE, YUVA_VIEWPORT } from '../../lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  id?: string;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  id,
}: RevealProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={YUVA_VIEWPORT}
      transition={{ duration: 0.6, delay, ease: YUVA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
