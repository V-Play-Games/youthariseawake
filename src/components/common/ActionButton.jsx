import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-saffron text-white shadow-[0_4px_15px_rgba(249,115,22,0.3)] hover:bg-saffron-hover hover:text-white hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(249,115,22,0.4)]',
  secondary:
    'bg-navy text-white shadow-[0_4px_15px_rgba(16,28,54,0.2)] hover:bg-navy-hover hover:text-white hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(16,28,54,0.3)]',
  outline:
    'bg-transparent border-2 border-saffron text-saffron hover:bg-saffron hover:text-white hover:-translate-y-0.5',
};

const SIZE_CLASSES = {
  sm: 'px-4.5 py-2 text-[0.85rem]',
  md: 'px-7 py-3 text-[0.95rem]',
  lg: 'px-8 py-3.5 text-base',
};

export function ActionButton({
  label,
  children,
  to,
  href,
  external = false,
  download = false,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-sans font-semibold rounded-[30px] cursor-pointer transition-all duration-300 gap-2 no-underline';
  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`.trim();
  const content = children || label;

  if (to) {
    return (
      <Link to={to} className={combinedClasses} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    const isNewTab = external || !download;
    return (
      <a
        href={href}
        target={isNewTab ? '_blank' : undefined}
        rel={isNewTab ? 'noopener noreferrer' : undefined}
        download={download || undefined}
        className={combinedClasses}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClasses} onClick={onClick}>
      {content}
    </button>
  );
}
