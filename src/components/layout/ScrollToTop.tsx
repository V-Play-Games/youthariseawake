import type { MouseEvent } from 'react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { ArrowUpIcon } from '../common/Icons';

export function ScrollToTop() {
  const isVisible = useScrollPosition(50);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to top"
      className={`fixed bottom-[30px] right-[30px] w-[45px] h-[45px] bg-saffron text-white rounded-full flex items-center justify-center shadow-yuva-md z-[999] cursor-pointer border-0 transition-all duration-300 hover:bg-saffron-hover hover:-translate-y-1 ${
        isVisible ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      <ArrowUpIcon />
    </button>
  );
}
