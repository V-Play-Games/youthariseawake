import { Reveal } from './Reveal';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  className = '',
}: SectionTitleProps) {
  return (
    <Reveal className={`text-center mb-14 relative ${className}`.trim()}>
      <h2 className="text-[1.85rem] md:text-[2.5rem] text-navy mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-dark text-[1.05rem] mb-0">{subtitle}</p>
      )}
      <span
        aria-hidden="true"
        className="block w-20 h-1 bg-saffron mx-auto mt-4 rounded-[2px]"
      />
    </Reveal>
  );
}
