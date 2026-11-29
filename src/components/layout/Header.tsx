import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { YUVA_EASE } from '../../lib/motion';
import { Navbar } from './Navbar';

export function Header() {
  const isScrolled = useScrollPosition(50);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 left-0 w-full h-[70px] md:h-[80px] backdrop-blur-[10px] z-[1000] transition-colors duration-200 ${
        isScrolled
          ? 'bg-white shadow-yuva-md'
          : 'bg-[rgba(251,251,248,0.95)] shadow-none'
      }`}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 flex items-center justify-between h-full">
        <Link
          to="/"
          className="block shrink-0"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            src={SITE_CONFIG.logo.src}
            alt={SITE_CONFIG.logo.alt}
            className="h-[55px] block"
          />
        </Link>

        <motion.button
          type="button"
          aria-label="Toggle Navigation"
          aria-expanded={mobileMenuOpen}
          whileTap={{ scale: 0.92 }}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden bg-transparent border-0 cursor-pointer z-[1010] p-1 text-navy flex items-center justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileMenuOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.18, ease: YUVA_EASE }}
                className="flex items-center justify-center"
              >
                <X className="w-7 h-7" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.18, ease: YUVA_EASE }}
                className="flex items-center justify-center"
              >
                <Menu className="w-7 h-7" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <Navbar
          mobileMenuOpen={mobileMenuOpen}
          onCloseMenu={() => setMobileMenuOpen(false)}
        />
      </div>
    </header>
  );
}
