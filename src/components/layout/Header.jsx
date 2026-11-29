import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { Navbar } from './Navbar';

export function Header() {
  const isScrolled = useScrollPosition(50);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 left-0 w-full h-[70px] md:h-[80px] backdrop-blur-[10px] z-[1000] transition-all duration-200 ${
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

        <button
          type="button"
          aria-label="Toggle Navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden bg-transparent border-0 cursor-pointer z-[1010] p-1"
        >
          <span
            className={`block w-[25px] h-[3px] bg-navy my-[5px] rounded-[2px] transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-x-[5px] translate-y-[6px]' : ''
            }`}
          />
          <span
            className={`block w-[25px] h-[3px] bg-navy my-[5px] rounded-[2px] transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-[25px] h-[3px] bg-navy my-[5px] rounded-[2px] transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 translate-x-[6px] -translate-y-[7px]' : ''
            }`}
          />
        </button>

        <Navbar
          mobileMenuOpen={mobileMenuOpen}
          onCloseMenu={() => setMobileMenuOpen(false)}
        />
      </div>
    </header>
  );
}
