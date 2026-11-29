import { Reveal } from '../common/Reveal';

interface DebateMotionCardProps {
  label: string;
  english: string;
  hindi: string;
}

export function DebateMotionCard({
  label,
  english,
  hindi,
}: DebateMotionCardProps) {
  return (
    <Reveal className="bg-white rounded-[12px] p-8 md:p-10 shadow-yuva-md border-t-[5px] border-t-saffron text-center mb-14">
      <span className="inline-block text-[0.85rem] font-bold uppercase tracking-[1.5px] text-saffron mb-3">
        {label}
      </span>
      <div className="text-[1.35rem] md:text-[1.5rem] text-navy font-bold leading-[1.45] mb-6 font-display">
        {english}
      </div>
      <div className="text-[1.25rem] md:text-[1.5rem] font-sans font-semibold text-gray-dark leading-[1.6] m-0">
        {hindi}
      </div>
    </Reveal>
  );
}
