import type { GuidelinesCta, RichTextContent } from '../../types';
import { ActionButton } from './ActionButton';
import { Reveal } from './Reveal';
import { RichText } from './RichText';

interface GuidelinesBoxProps {
  id?: string;
  title: string;
  items: RichTextContent[];
  ordered?: boolean;
  cta?: GuidelinesCta;
  className?: string;
}

export function GuidelinesBox({
  id,
  title,
  items,
  ordered = false,
  cta,
  className = '',
}: GuidelinesBoxProps) {
  const ListTag = ordered ? 'ol' : 'ul';

  return (
    <Reveal
      id={id}
      className={`bg-white rounded-xl p-8 md:p-12 shadow-yuva-md mt-8 scroll-mt-24 ${className}`.trim()}
    >
      <h3 className="text-[1.6rem] mb-6 border-b-2 border-saffron pb-2">
        {title}
      </h3>

      <ListTag
        className={`pl-6 space-y-3 ${cta ? 'mb-8' : 'mb-0'} ${
          ordered ? 'list-decimal' : 'list-disc'
        }`}
      >
        {items.map((item, idx) => (
          <li key={idx} className="text-[1.05rem] text-gray-dark">
            <RichText segments={item} />
          </li>
        ))}
      </ListTag>

      {cta && (
        <div
          className={`bg-gray-light rounded-xl ${
            cta.centered
              ? 'text-center p-8 mt-8'
              : 'flex flex-wrap gap-6 items-center justify-between px-8 py-6'
          }`}
        >
          {cta.centered ? (
            <>
              <h4 className="mb-4 font-sans font-bold text-navy text-[1.35rem]">
                {cta.heading}
              </h4>
              <div className="flex flex-wrap justify-center gap-4">
                {cta.actions.map((action) => (
                  <ActionButton
                    key={action.label}
                    label={action.label}
                    href={action.href}
                    to={action.to}
                    variant={action.variant}
                    size="lg"
                    external
                    download={action.download}
                  />
                ))}
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="mb-1 font-sans font-bold text-navy text-[1.35rem]">
                  {cta.heading}
                </h4>
                {cta.subheading && (
                  <p className="m-0 text-[0.95rem] text-gray-dark">
                    {cta.subheading}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-4">
                {cta.actions.map((action) => (
                  <ActionButton
                    key={action.label}
                    label={action.label}
                    href={action.href}
                    to={action.to}
                    variant={action.variant}
                    external={!action.download}
                    download={action.download}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </Reveal>
  );
}
