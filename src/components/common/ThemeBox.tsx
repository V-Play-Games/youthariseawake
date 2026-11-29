import { Reveal } from './Reveal';

interface ThemeBoxProps {
  label: string;
  quote: string;
  accent?: 'navy' | 'saffron';
  large?: boolean;
  className?: string;
}

export function ThemeBox({
  label,
  quote,
  accent = 'saffron',
  large = false,
  className = '',
}: ThemeBoxProps) {
  const borderClass =
    accent === 'navy' ? 'border-l-navy' : 'border-l-saffron';

  return (
    <Reveal
      y={large ? 24 : 0}
      className={`bg-gray-light border-l-4 ${borderClass} rounded-r-[12px] ${
        large ? 'p-8 mb-16' : 'px-5 py-4 mb-7'
      } ${className}`.trim()}
    >
      <span
        className={`block font-bold uppercase text-gray-dark mb-1 ${
          large ? 'text-[0.95rem] tracking-[1px]' : 'text-[0.85rem]'
        }`}
      >
        {label}
      </span>
      <h4
        className={`font-sans leading-[1.4] text-navy ${
          large ? 'font-bold text-[1.5rem] mt-2' : 'font-semibold text-[1.05rem]'
        }`}
      >
        {quote}
      </h4>
    </Reveal>
  );
}
