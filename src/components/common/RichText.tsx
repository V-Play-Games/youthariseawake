import type { RichTextContent } from '../../types';

interface RichTextProps {
  segments: RichTextContent;
}

export function RichText({ segments }: RichTextProps) {
  if (typeof segments === 'string') {
    return <>{segments}</>;
  }

  return (
    <>
      {segments.map((part, index) => {
        if (typeof part === 'string') {
          return <span key={index}>{part}</span>;
        }

        return (
          <strong key={index} className="font-bold text-navy">
            {part.strong}
          </strong>
        );
      })}
    </>
  );
}
