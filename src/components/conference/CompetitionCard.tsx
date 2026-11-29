import { motion } from 'framer-motion';
import { formatPhoneDisplay } from '../../lib/format';
import { YUVA_EASE, YUVA_VIEWPORT } from '../../lib/motion';
import type { CompetitionItem } from '../../types';
import { ActionButton } from '../common/ActionButton';
import { CompetitionSectionIcon } from '../common/Icons';
import { RichText } from '../common/RichText';

interface CompetitionCardProps {
  competition: CompetitionItem;
}

export function CompetitionCard({ competition }: CompetitionCardProps) {
  return (
    <motion.div
      id={competition.id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={YUVA_VIEWPORT}
      transition={{ duration: 0.6, ease: YUVA_EASE }}
      className="bg-white rounded-[12px] shadow-yuva-md hover:shadow-yuva-lg transition-shadow duration-300 border border-gray-light mb-14 overflow-hidden grid grid-cols-1 lg:grid-cols-[360px_1fr] scroll-mt-[100px]"
    >
      <div className="relative bg-white overflow-hidden flex flex-col justify-start items-center px-7 pt-8 pb-2 lg:py-8 border-b lg:border-b-0 lg:border-r border-gray-light">
        <a
          href={competition.poster}
          target="_blank"
          rel="noopener noreferrer"
          title="Click to view full poster"
          className="block w-full max-w-[280px] lg:max-w-[320px]"
        >
          <motion.img
            src={competition.poster}
            alt={competition.posterAlt}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25, ease: YUVA_EASE }}
            className="w-full h-auto rounded-[12px] shadow-yuva-sm hover:shadow-yuva-md transition-shadow duration-300 border border-[rgba(16,28,54,0.08)] block"
          />
        </a>
        <div className="mt-5 flex justify-center w-full pb-4 lg:pb-0">
          <ActionButton
            label="View Full Poster"
            href={competition.poster}
            variant="outline"
            size="sm"
            external
            className="w-full max-w-[320px] text-center"
          />
        </div>
      </div>

      <div className="p-8 md:p-10 flex flex-col">
        <div className="border-b border-gray-light pb-5 mb-6">
          <span className="inline-block text-[0.8rem] font-bold bg-[rgba(255,94,20,0.12)] text-saffron px-3.5 py-1.5 rounded-[20px] uppercase tracking-[0.75px] mb-3">
            {competition.tag}
          </span>
          <h3 className="text-[1.85rem] text-navy mb-1.5 font-display">
            {competition.title}
          </h3>
          <p className="text-base text-saffron font-semibold m-0">
            {competition.tagline}
          </p>
        </div>

        <p className="text-base text-gray-dark leading-[1.65] mb-6">
          {competition.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 bg-cream px-6 py-5 rounded-[12px] mb-7 border border-[rgba(16,28,54,0.08)]">
          {competition.meta.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-[0.75rem] uppercase tracking-[0.75px] font-bold text-gray-dark mb-1">
                {item.label}
              </span>
              <span
                className={`text-[0.95rem] font-semibold ${
                  item.highlight ? 'text-saffron' : 'text-navy'
                }`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {competition.sections.map((section) => (
          <div key={section.title}>
            <div className="text-[1.05rem] font-sans font-bold text-navy mt-4 mb-2 flex items-center gap-2">
              <CompetitionSectionIcon name={section.icon} />
              {section.title}
            </div>

            {section.type === 'categories' ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                {section.categories.map((cat) => (
                  <div
                    key={cat.title}
                    className="bg-gray-light rounded-[12px] p-4.5 border-t-[3px] border-t-saffron"
                  >
                    <h5 className="text-base text-navy mb-1.5 font-sans font-bold">
                      {cat.title}
                    </h5>
                    <p className="text-[0.88rem] text-gray-dark m-0 leading-[1.45]">
                      <RichText segments={cat.content} />
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="pl-5 mb-6 list-disc space-y-2">
                {section.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-[0.95rem] text-gray-dark leading-[1.55]"
                  >
                    <RichText segments={item} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div className="mt-auto pt-5 border-t border-gray-light flex flex-wrap items-center justify-between gap-5">
          <div className="text-[0.9rem] text-gray-dark">
            <strong className="text-navy block text-[0.85rem] uppercase tracking-[0.5px] mb-1">
              Event Coordinators
            </strong>
            {competition.coordinators.map((coord, idx) => (
              <span key={coord.phone}>
                {idx > 0 && ' \u00A0|\u00A0 '}
                {coord.name}:{' '}
                <a
                  href={`tel:${coord.phone}`}
                  className="text-navy font-semibold hover:text-saffron transition-colors"
                >
                  {formatPhoneDisplay(coord.phone)}
                </a>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <ActionButton
              label="Download Guidelines"
              href={competition.brochureHref}
              variant="secondary"
              size="sm"
              external
              download
            />
            <ActionButton
              label="Register Now"
              href={competition.registerHref}
              variant="primary"
              size="sm"
              external
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
