import type { FlagshipEvent } from '../../types';
import { ActionButton } from '../common/ActionButton';
import { CalendarIcon } from '../common/Icons';
import { RichText } from '../common/RichText';
import { ThemeBox } from '../common/ThemeBox';

interface FlagshipEventCardProps {
  event: FlagshipEvent;
}

export function FlagshipEventCard({ event }: FlagshipEventCardProps) {
  const headerGradient =
    event.variant === 'manthan'
      ? 'bg-gradient-to-br from-navy to-[#1e3a8a]'
      : 'bg-gradient-to-br from-saffron to-[#e04f00]';

  return (
    <div className="bg-white rounded-[12px] overflow-hidden shadow-yuva-md transition-all duration-300 flex flex-col hover:-translate-y-2 hover:shadow-yuva-lg">
      <div className={`p-9 text-white relative ${headerGradient}`}>
        <span className="inline-block text-[0.8rem] font-bold bg-white/20 px-3 py-1 rounded-[20px] uppercase tracking-[1px] mb-3">
          {event.tag}
        </span>
        <h3 className="text-white text-[1.85rem] mb-2">{event.title}</h3>
        <div className="text-base text-gold font-semibold flex items-center gap-2">
          <CalendarIcon />
          {event.date}
        </div>
      </div>

      <div className="p-9 flex flex-col flex-1">
        <p className="text-[1.02rem] text-gray-dark mb-6 flex-1">
          <RichText segments={event.description} />
        </p>

        <ThemeBox
          label={event.themeLabel}
          quote={event.themeQuote}
          accent={event.themeAccent}
        />

        <div className="flex flex-wrap gap-4">
          {event.actions.map((action) => (
            <ActionButton
              key={action.label}
              label={action.label}
              to={action.to}
              href={action.href}
              external={action.external}
              variant={action.variant}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
