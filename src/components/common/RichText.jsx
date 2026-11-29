export function RichText({ segments }) {
  if (typeof segments === 'string') {
    return segments;
  }

  return segments.map((part, index) => {
    if (typeof part === 'string') {
      return <span key={index}>{part}</span>;
    }

    if (part.strong) {
      return (
        <strong key={index} className="font-bold text-navy">
          {part.strong}
        </strong>
      );
    }

    return null;
  });
}
