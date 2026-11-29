import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { YUVA_EASE, YUVA_VIEWPORT } from '../../lib/motion';
import type { ActionLinkItem } from '../../types';
import { ActionButton } from '../common/ActionButton';
import { ThemeBox } from '../common/ThemeBox';

interface FlagshipEventCardProps {
  variant: 'manthan' | 'udbhav';
  tag: string;
  title: string;
  date: string;
  themeLabel: string;
  themeQuote: string;
  themeAccent: 'navy' | 'saffron';
  actions: ActionLinkItem[];
  children: ReactNode;
}

export function FlagshipEventCard({
  variant,
  tag,
  title,
  date,
  themeLabel,
  themeQuote,
  themeAccent,
  actions,
  children,
}: FlagshipEventCardProps) {
  const headerGradient =
    variant === 'manthan'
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
          {tag}
        </span>
        <h3 className="text-white text-[1.85rem] mb-2">{title}</h3>
        <div className="text-base text-gold font-semibold flex items-center gap-2">
          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
          {date}
        </div>
      </div>

      <div className="p-9 flex flex-col flex-1">
        <p className="text-[1.02rem] text-gray-dark mb-6 flex-1">{children}</p>

        <ThemeBox
          label={themeLabel}
          quote={themeQuote}
          accent={themeAccent}
        />

        <div className="flex flex-wrap gap-4">
          {actions.map((action) => (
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
