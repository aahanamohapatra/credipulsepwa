import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'emerald' | 'indigo' | 'glow';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'glass',
  hoverEffect = false,
  ...props
}) => {
  const baseStyles = 'rounded-2xl transition-all duration-200';

  const variants = {
    default: 'bg-slate-900/90 border border-slate-800 text-slate-100 shadow-xl',
    glass: 'glass-panel text-slate-100',
    emerald: 'glass-panel-emerald text-slate-100',
    indigo: 'glass-panel-indigo text-slate-100',
    glow: 'glass-panel border-indigo-500/30 shadow-glow-indigo text-slate-100',
  };

  return (
    <div
      className={twMerge(
        clsx(baseStyles, variants[variant], hoverEffect && 'card-hover', className))
      }
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}) => (
  <div className={twMerge(clsx('p-5 sm:p-6 pb-2 sm:pb-3', className))} {...props}>
    {children}
  </div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className,
  ...props
}) => (
  <h3
    className={twMerge(
      clsx('text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2', className)
    )}
    {...props}
  >
    {children}
  </h3>
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className,
  ...props
}) => (
  <p className={twMerge(clsx('text-xs sm:text-sm text-slate-400 mt-1', className))} {...props}>
    {children}
  </p>
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}) => (
  <div className={twMerge(clsx('p-5 sm:p-6 pt-2 sm:pt-3', className))} {...props}>
    {children}
  </div>
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}) => (
  <div
    className={twMerge(
      clsx('p-5 sm:p-6 pt-0 border-t border-slate-800/60 mt-4 flex items-center justify-between', className)
    )}
    {...props}
  >
    {children}
  </div>
);
