import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { YUVA_EASE, YUVA_VIEWPORT } from '../../lib/motion';
import type { FlagshipEvent } from '../../types';
import { ActionButton } from '../common/ActionButton';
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
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={YUVA_VIEWPORT}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: YUVA_EASE }}
      className="bg-white rounded-[12px] overflow-hidden shadow-yuva-md hover:shadow-yuva-lg transition-shadow duration-300 flex flex-col"
    >
      <div className={`p-9 text-white relative ${headerGradient}`}>
        <span className="inline-block text-[0.8rem] font-bold bg-white/20 px-3 py-1 rounded-[20px] uppercase tracking-[1px] mb-3">
          {event.tag}
        </span>
        <h3 className="text-white text-[1.85rem] mb-2">{event.title}</h3>
        <div className="text-base text-gold font-semibold flex items-center gap-2">
          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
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
    </motion.div>
  );
}
