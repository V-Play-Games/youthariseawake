import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../data/siteConfig';
import type { NavChildLink } from '../../types';
import { ChevronDownIcon } from '../common/Icons';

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
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleClose = () => {
    setOpenDropdown(null);
    onCloseMenu();
  };

  const handleToggleDropdown = (
    e: MouseEvent<HTMLAnchorElement>,
    label: string,
  ) => {
    e.preventDefault();
    if (window.innerWidth <= 768) {
      setOpenDropdown((prev) => (prev === label ? null : label));
    }
  };

  return (
    <ul
      className={`list-none md:flex md:items-center md:gap-7 fixed md:static top-[70px] md:top-auto left-0 w-full md:w-auto h-[calc(100vh-70px)] md:h-auto bg-white md:bg-transparent flex flex-col md:flex-row px-6 py-12 md:p-0 gap-8 md:gap-7 shadow-yuva-lg md:shadow-none overflow-y-auto md:overflow-visible transition-all duration-500 ${
        mobileMenuOpen
          ? 'translate-y-0 opacity-100 visible'
          : '-translate-y-full md:translate-y-0 opacity-0 md:opacity-100 invisible md:visible'
      }`}
    >
      {SITE_CONFIG.navItems.map((item) => {
        const hasChildren = Boolean(item.children?.length);
        const isDropdownOpen = openDropdown === item.label;

        if (!hasChildren) {
          return (
            <li key={item.label} className="relative">
              <Link
                to={item.to ?? '/'}
                onClick={handleClose}
                className="relative font-sans text-[1.25rem] md:text-[0.95rem] font-semibold md:font-medium text-navy py-2 transition-colors duration-200 flex items-center gap-1 hover:text-saffron after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-saffron after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </Link>
            </li>
          );
        }

        return (
          <li key={item.label} className="relative group">
            <a
              href={`#${item.label.toLowerCase()}`}
              onClick={(e) => handleToggleDropdown(e, item.label)}
              aria-expanded={isDropdownOpen}
              className="relative font-sans text-[1.25rem] md:text-[0.95rem] font-semibold md:font-medium text-navy py-2 transition-colors duration-200 flex items-center gap-1.5 hover:text-saffron after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-saffron after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
              <ChevronDownIcon className="w-2.5 h-1.5" />
            </a>

            <ul
              className={`list-none md:absolute md:top-full md:left-1/2 md:-translate-x-1/2 md:translate-y-2.5 bg-white md:rounded-[12px] md:shadow-yuva-lg py-2 md:py-3 md:min-w-[220px] md:opacity-0 md:invisible md:transition-all md:duration-200 md:group-hover:opacity-100 md:group-hover:visible md:group-hover:translate-y-0 ml-6 md:ml-0 border-l-2 border-saffron-light md:border-l-0 ${
                isDropdownOpen ? 'block' : 'hidden md:block'
              }`}
            >
              {item.children?.map((child) => (
                <li key={child.label}>
                  <DropdownLink item={child} onNavigate={handleClose} />
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
