import type { MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { YUVA_EASE } from '../../lib/motion';

export function ScrollToTop() {
  const isVisible = useScrollPosition(50);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label="Scroll to top"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.22, ease: YUVA_EASE }}
          className="fixed bottom-[30px] right-[30px] w-[45px] h-[45px] bg-saffron hover:bg-saffron-hover text-white rounded-full flex items-center justify-center shadow-yuva-md z-[999] cursor-pointer border-0 transition-colors duration-200"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
