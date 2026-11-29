import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { YUVA_EASE } from '../../lib/motion';
import type { ButtonSize, ButtonVariant } from '../../types';

const MotionLink = motion.create(Link);

interface ActionButtonProps {
  label?: string;
  children?: ReactNode;
  to?: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-saffron text-white shadow-[0_4px_15px_rgba(249,115,22,0.3)] hover:bg-saffron-hover hover:text-white hover:shadow-[0_6px_20px_rgba(249,115,22,0.4)]',
  secondary:
    'bg-navy text-white shadow-[0_4px_15px_rgba(16,28,54,0.2)] hover:bg-navy-hover hover:text-white hover:shadow-[0_6px_20px_rgba(16,28,54,0.3)]',
  outline:
    'bg-transparent border-2 border-saffron text-saffron hover:bg-saffron hover:text-white',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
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
}: ActionButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-sans font-semibold rounded-[30px] cursor-pointer gap-2 no-underline transition-colors duration-200';
  const combinedClasses =
    `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();
  const content = children ?? label;
  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2, ease: YUVA_EASE },
  };

  if (to) {
    return (
      <MotionLink
        to={to}
        className={combinedClasses}
        onClick={onClick}
        {...motionProps}
      >
        {content}
      </MotionLink>
    );
  }

  if (href) {
    const isNewTab = external || !download;
    return (
      <motion.a
        href={href}
        target={isNewTab ? '_blank' : undefined}
        rel={isNewTab ? 'noopener noreferrer' : undefined}
        download={download || undefined}
        className={combinedClasses}
        onClick={onClick}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
