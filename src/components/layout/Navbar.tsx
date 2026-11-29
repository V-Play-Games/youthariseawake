import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { YUVA_EASE } from '../../lib/motion';
import type { NavChildLink } from '../../types';

interface DropdownLinkProps {
  item: NavChildLink;
  onNavigate: () => void;
}

function DropdownLink({ item, onNavigate }: DropdownLinkProps) {
  const baseClass =
    'block px-6 py-2.5 text-text-dark font-medium text-[0.9rem] transition-colors duration-200 hover:bg-gray-light hover:text-saffron';

  if (item.external && item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
        onClick={onNavigate}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link to={item.to ?? '/'} className={baseClass} onClick={onNavigate}>
      {item.label}
    </Link>
  );
}

interface NavbarProps {
  mobileMenuOpen: boolean;
  onCloseMenu: () => void;
}

export function Navbar({ mobileMenuOpen, onCloseMenu }: NavbarProps) {
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const [hoveredDesktopDropdown, setHoveredDesktopDropdown] = useState<string | null>(null);

  const handleClose = () => {
    setOpenMobileDropdown(null);
    setHoveredDesktopDropdown(null);
    onCloseMenu();
  };

  const handleToggleMobileDropdown = (
    e: MouseEvent<HTMLAnchorElement>,
    label: string,
  ) => {
    e.preventDefault();
    setOpenMobileDropdown((prev) => (prev === label ? null : label));
  };

  const linkClass =
    "relative font-sans text-[1.25rem] md:text-[0.95rem] font-semibold md:font-medium text-navy py-2 transition-colors duration-200 flex items-center gap-1.5 hover:text-saffron after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-saffron after:transition-all after:duration-200 hover:after:w-full";

  return (
    <>
      {/* Desktop navigation */}
      <ul className="hidden md:flex md:items-center md:gap-7 list-none">
        {SITE_CONFIG.navItems.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const isHovered = hoveredDesktopDropdown === item.label;

          if (!hasChildren) {
            return (
              <li key={item.label} className="relative">
                <Link to={item.to ?? '/'} onClick={handleClose} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            );
          }

          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => setHoveredDesktopDropdown(item.label)}
              onMouseLeave={() => setHoveredDesktopDropdown(null)}
            >
              <a
                href={`#${item.label.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                aria-expanded={isHovered}
                className={linkClass}
              >
                {item.label}
                <motion.span
                  animate={{ rotate: isHovered ? 180 : 0 }}
                  transition={{ duration: 0.2, ease: YUVA_EASE }}
                  className="inline-flex items-center"
                >
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.span>
              </a>

              <AnimatePresence>
                {isHovered && (
                  <motion.ul
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.18, ease: YUVA_EASE }}
                    className="list-none absolute top-full left-1/2 -translate-x-1/2 bg-white rounded-[12px] shadow-yuva-lg py-3 min-w-[220px]"
                  >
                    {item.children?.map((child) => (
                      <li key={child.label}>
                        <DropdownLink item={child} onNavigate={handleClose} />
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: YUVA_EASE }}
            className="md:hidden list-none fixed top-[70px] left-0 w-full h-[calc(100vh-70px)] bg-white flex flex-col px-6 py-12 gap-8 shadow-yuva-lg overflow-y-auto z-[999]"
          >
            {SITE_CONFIG.navItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isDropdownOpen = openMobileDropdown === item.label;

              if (!hasChildren) {
                return (
                  <li key={item.label} className="relative">
                    <Link
                      to={item.to ?? '/'}
                      onClick={handleClose}
                      className={linkClass}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.label} className="relative">
                  <a
                    href={`#${item.label.toLowerCase()}`}
                    onClick={(e) => handleToggleMobileDropdown(e, item.label)}
                    aria-expanded={isDropdownOpen}
                    className={linkClass}
                  >
                    {item.label}
                    <motion.span
                      animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: YUVA_EASE }}
                      className="inline-flex items-center"
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </motion.span>
                  </a>

                  <AnimatePresence initial={false}>
                    {isDropdownOpen && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: YUVA_EASE }}
                        className="list-none overflow-hidden py-2 ml-6 border-l-2 border-saffron-light"
                      >
                        {item.children?.map((child) => (
                          <li key={child.label}>
                            <DropdownLink item={child} onNavigate={handleClose} />
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}
