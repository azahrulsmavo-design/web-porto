import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/cn';

const variantStyles = {
  primary:
    'bg-[#238636] text-[#f0f6fc] border border-[#f0f6fc]/10 hover:bg-[#2ea043] active:bg-[#238636]',
  orange:
    'bg-[#f97316] text-[#0d1117] border border-[#fb923c]/30 hover:bg-[#fb923c] active:bg-[#ea580c]',
  outline:
    'bg-[#21262d] text-[#f0f6fc] border border-[#30363d] hover:bg-[#30363d] hover:border-[#8b949e]/60',
  ghost:
    'bg-transparent text-[#c9d1d9] border border-transparent hover:bg-[#21262d] hover:text-[#f0f6fc]',
};

const sizeStyles = {
  sm: 'px-3.5 py-1.5 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-sm gap-2',
};

const Button = ({
  href,
  children,
  className = '',
  onClick,
  variant = 'primary',
  size = 'md',
  target,
  rel,
  type = 'button',
  ...props
}) => {
  const classes = cn(
    'inline-flex items-center justify-center rounded-md font-semibold transition-colors duration-150 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316] disabled:opacity-50 disabled:cursor-not-allowed',
    variantStyles[variant] || variantStyles.primary,
    sizeStyles[size] || sizeStyles.md,
    className
  );

  const isInternalRoute =
    href &&
    href.startsWith('/') &&
    !href.endsWith('.pdf') &&
    !href.startsWith('/#') &&
    target !== '_blank';

  if (isInternalRoute) {
    return (
      <Link to={href} onClick={onClick} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    const safeRel = target === '_blank' ? rel || 'noopener noreferrer' : rel;
    return (
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={safeRel}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
